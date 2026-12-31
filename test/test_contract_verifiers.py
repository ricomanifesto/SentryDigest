"""Exercise the shared verifier CLIs without reaching the network."""

import hashlib
import json
import runpy
import sys
import unittest
from contextlib import redirect_stderr, redirect_stdout
from email.message import Message
from http.client import IncompleteRead
from io import StringIO
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

CONTRACTS = Path(__file__).resolve().parents[1] / "contracts"
VERIFIERS = sorted(CONTRACTS.glob("*-verifier-v*.py"))
KIT_VERIFIERS = (
    (CONTRACTS / "portfolio-primitives-verifier-v1.py", "portfolio-primitives-v1.json"),
    (CONTRACTS / "portfolio-primitives-verifier-v2.py", "portfolio-primitives-v2.json"),
    (CONTRACTS / "portfolio-primitives-verifier-v3.py", "portfolio-primitives-v3.json"),
    (CONTRACTS / "portfolio-primitives-verifier-v4.py", "portfolio-primitives-v4.json"),
    (CONTRACTS / "portfolio-primitives-verifier-v5.py", "portfolio-primitives-v5.json"),
    (CONTRACTS / "portfolio-primitives-verifier-v6.py", "portfolio-primitives-v6.json"),
)


class ContractVerifierTests(unittest.TestCase):
    def setUp(self) -> None:
        directory = TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name)

    def assert_cli(self, verifier: Path, expected: int, *args: str | Path) -> str:
        stdout, stderr = StringIO(), StringIO()
        argv = [str(verifier), *map(str, args)]
        with (
            patch.object(sys, "argv", argv),
            redirect_stdout(stdout),
            redirect_stderr(stderr),
            self.assertRaises(SystemExit) as exit_status,
        ):
            runpy.run_path(str(verifier), run_name="__main__")
        self.assertEqual(exit_status.exception.code, expected, stderr.getvalue())
        return stderr.getvalue() if expected else stdout.getvalue()

    def test_local_drift_and_unavailable_reference_are_distinct(self) -> None:
        for verifier in VERIFIERS:
            with self.subTest(verifier=verifier.name):
                reference = verifier.with_name(
                    verifier.name.replace("-verifier-", "-").removesuffix(".py")
                    + ".json"
                )
                local = self.root / reference.name
                command = (
                    "compare",
                    "--artifact",
                    "contract",
                    "--local-artifact",
                    local,
                    "--canonical-artifact",
                    reference,
                )
                self.assertIn("missing", self.assert_cli(verifier, 3, *command))
                local.write_bytes(reference.read_bytes())
                digest = hashlib.sha256(local.read_bytes()).hexdigest()
                self.assertIn(digest, self.assert_cli(verifier, 0, *command))
                local.write_bytes(local.read_bytes() + b"\n")
                self.assertIn("does not match", self.assert_cli(verifier, 3, *command))
                self.assertIn(
                    "unavailable",
                    self.assert_cli(verifier, 2, *command[:-1], self.root / "absent"),
                )

    def test_v3_refuses_interrupted_or_partial_responses(self) -> None:
        verifier = CONTRACTS / "portfolio-primitives-verifier-v3.py"
        target = self.root / "download"
        command = (
            "fetch",
            "--artifact",
            "contract",
            "--canonical-output",
            target,
            "--attempts",
            "1",
        )
        for status, headers, interrupted in [
            (200, [("Content-Length", "10")], False),
            (206, [("Content-Length", "3")], False),
            (200, [("Content-Range", "bytes 0-2/10")], False),
            (200, [("Content-Length", "3"), ("Content-Length", "4")], False),
            (200, [("Content-Length", "bad")], False),
            (200, [("Transfer-Encoding", "chunked"), ("Content-Length", "3")], False),
            (200, [("Transfer-Encoding", "gzip")], False),
            (
                200,
                [("Transfer-Encoding", "chunked"), ("Transfer-Encoding", "chunked")],
                False,
            ),
            (200, [("Transfer-Encoding", "chunked")], False),
            (200, [], True),
            (200, [("Content-Length", "3")], False),
        ]:
            with self.subTest(status=status, headers=headers, interrupted=interrupted):
                target.write_bytes(b"prior")
                with patch("urllib.request.urlopen") as opener:
                    response = opener.return_value.__enter__.return_value
                    response.status = status
                    response.headers = Message()
                    for key, value in headers:
                        response.headers[key] = value
                    if interrupted:
                        response.read.side_effect = IncompleteRead(b"new", 7)
                    else:
                        response.read.return_value = b"new"
                    good = status == 200 and headers in (
                        [("Content-Length", "3")],
                        [("Transfer-Encoding", "chunked")],
                    )
                    self.assert_cli(verifier, 0 if good else 2, *command)
                    self.assertEqual(target.read_bytes(), b"new" if good else b"prior")

    def test_fetch_preserves_previous_copy_on_oversize_or_missing_source(self) -> None:
        source = self.root / "source"
        target = self.root / "download"
        payload = b"\x00\xff\r\n"
        for verifier in VERIFIERS:
            with self.subTest(verifier=verifier.name):
                command = (
                    "fetch",
                    "--artifact",
                    "verifier",
                    "--canonical-url",
                    source.as_uri(),
                    "--canonical-output",
                    target,
                    "--attempts",
                    "1",
                )
                source.write_bytes(payload)
                self.assert_cli(verifier, 0, *command)
                self.assertEqual(target.read_bytes(), payload)
                source.write_bytes(b"x" * 1_000_001)
                self.assert_cli(verifier, 2, *command)
                self.assertEqual(target.read_bytes(), payload)
                source.unlink()
                self.assert_cli(verifier, 2, *command)
                self.assertEqual(target.read_bytes(), payload)

    def test_publication_kit_requires_a_valid_shared_manifest(self) -> None:
        for verifier, contract_name in KIT_VERIFIERS:
            with self.subTest(verifier=verifier.name):
                root = self.root / verifier.stem
                manifest = root / "contracts" / contract_name
                manifest.parent.mkdir(parents=True)
                command = ("verify-publication-kit", "--repo-root", root)
                self.assertIn("Could not read", self.assert_cli(verifier, 3, *command))
                manifest.write_text("{}")
                self.assertIn("non-empty", self.assert_cli(verifier, 3, *command))
                site_config = {"publication/site.json": "0" * 64}
                manifest.write_text(json.dumps({"publication_kit_files": site_config}))
                self.assertIn("Malformed", self.assert_cli(verifier, 3, *command))

    def test_publication_kit_rejects_drift_and_symlinks(self) -> None:
        for verifier, _ in KIT_VERIFIERS:
            with self.subTest(verifier=verifier.name):
                root = self.root / f"{verifier.stem}-drift"
                kit = root / "publication"
                kit.mkdir(parents=True)
                entry = kit / "cli.js"
                entry.write_bytes(b"fixture")
                (kit / "site.json").write_text("{}")
                manifest = root / "contract.json"
                digest = hashlib.sha256(entry.read_bytes()).hexdigest()
                manifest.write_text(
                    json.dumps(
                        {"publication_kit_files": {"publication/cli.js": digest}}
                    )
                )
                command = (
                    "verify-publication-kit",
                    "--repo-root",
                    root,
                    "--contract-path",
                    manifest,
                )
                self.assert_cli(verifier, 0, *command)
                entry.write_bytes(b"changed")
                (kit / "extra").touch()
                self.assertIn("modified files", self.assert_cli(verifier, 3, *command))
                entry.unlink()
                entry.symlink_to(manifest)
                failures = self.assert_cli(verifier, 3, *command)
                for message in (
                    "symlinks refused",
                    "missing files",
                    "unexpected files",
                ):
                    self.assertIn(message, failures)
