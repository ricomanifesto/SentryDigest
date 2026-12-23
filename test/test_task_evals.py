"""Unit and integration tests for the zero-dependency evaluation task harness and tasks."""

from __future__ import annotations

from contextlib import redirect_stdout
import io
import json
import os
from pathlib import Path
import shutil
import stat
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest

from evals import (
    DEFAULT_CONTAINER_TESTS,
    DEFAULT_CONTAINER_VERIFIER_LOGS,
    DEFAULT_CONTAINER_WORKSPACE,
    ERROR_POLICY,
    TASK_SCHEMA_VERSION,
    REWARD_SCHEMA_VERSION,
    classify_trial_error,
    compare_assembly_ablation,
    copy_filtered_tree,
    evaluate_rubric_alignment,
    lint_task,
    load_evalignore,
    main as harness_main,
    prepare_pairwise_comparison,
    record_pairwise_preference,
    regrade_trial,
    run_oracle_trial,
    summarize_trials,
    transfer_sanitized_artifacts,
    validate_reward_payload,
)

REPO_ROOT = Path(__file__).resolve().parents[1]
TASKS_DIR = REPO_ROOT / "evals" / "tasks"
TRIAGE_TASK = TASKS_DIR / "digest-triage-and-lead-epistemics"
MULTIDAY_TASK = TASKS_DIR / "multi-day-thread-immutability"
ECHO_TASK = TASKS_DIR / "echo-collapse-vs-corroboration"
PINNED_IMAGE = "python:3.11-slim@sha256:" + "a" * 64


def _write(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8")


def _create_minimal_task(root: Path, *, multi_step: bool = False) -> Path:
    task = root / "sample-task"
    if not multi_step:
        _write(
            task / "task.toml",
            "schema_version = 1\n"
            'name = "sample-task"\n'
            'artifacts = ["/workspace/output/report.json"]\n'
            "[environment]\n"
            'network_mode = "no-network"\n'
            "[agent]\n"
            'user = "agent"\n'
            "[verifier]\n"
            'environment_mode = "separate"\n'
            "[verifier.environment]\n"
            'network_mode = "no-network"\n',
        )
        _write(task / "instruction.md", "# Sample\n")
        _write(
            task / "environment" / "Dockerfile", f"FROM {PINNED_IMAGE}\nUSER agent\n"
        )
        _write(
            task / "solution" / "solve.sh",
            "#!/usr/bin/env bash\n"
            "set -euo pipefail\n"
            'WS="${EVAL_WORKSPACE_DIR:-/workspace}"\n'
            'mkdir -p "$WS/output"\n'
            'echo \'{"ok": true}\' > "$WS/output/report.json"\n',
        )
        _write(task / "tests" / "Dockerfile", f"FROM {PINNED_IMAGE}\n")
        _write(
            task / "tests" / "test.sh",
            "#!/usr/bin/env bash\n"
            "set -euo pipefail\n"
            'LOGS="${EVAL_VERIFIER_LOGS_DIR:-/logs/verifier}"\n'
            'mkdir -p "$LOGS"\n'
            'cat > "$LOGS/reward.json" <<EOF\n'
            '{"schema_version": 1, "reward": 1, "blocking_failures": 0, "checks_passed": 1, "checks_total": 1, "failures": []}\n'
            "EOF\n",
        )
        return task

    _write(
        task / "task.toml",
        "schema_version = 1\n"
        'name = "sample-multistep"\n'
        'multi_step_reward_strategy = "mean"\n'
        'artifacts = ["/workspace/output/step1.txt", "/workspace/output/step2.txt"]\n'
        "[environment]\n"
        'network_mode = "no-network"\n'
        "[agent]\n"
        'user = "agent"\n'
        "[verifier]\n"
        'environment_mode = "separate"\n'
        "[verifier.environment]\n"
        'network_mode = "no-network"\n'
        "[[steps]]\n"
        'id = "step-1"\n'
        'path = "steps/step-1"\n'
        'artifacts = ["/workspace/output/step1.txt"]\n'
        "min_reward = { reward = 1.0, checks_passed = 1 }\n"
        "[[steps]]\n"
        'id = "step-2"\n'
        'path = "steps/step-2"\n'
        'artifacts = ["/workspace/output/step2.txt"]\n',
    )
    _write(task / "environment" / "Dockerfile", f"FROM {PINNED_IMAGE}\nUSER agent\n")
    for idx in (1, 2):
        step = task / "steps" / f"step-{idx}"
        _write(step / "instruction.md", f"# Step {idx}\n")
        _write(
            step / "solution" / "solve.sh",
            "#!/usr/bin/env bash\n"
            "set -euo pipefail\n"
            'WS="${EVAL_WORKSPACE_DIR:-/workspace}"\n'
            'mkdir -p "$WS/output"\n'
            f'echo "${{SOLUTION:-1}}" > "$WS/output/step{idx}.txt"\n',
        )
        _write(step / "tests" / "Dockerfile", f"FROM {PINNED_IMAGE}\n")
        _write(
            step / "tests" / "test.sh",
            "#!/usr/bin/env bash\n"
            "set -euo pipefail\n"
            'WS="${EVAL_WORKSPACE_DIR:-/workspace}"\n'
            'LOGS="${EVAL_VERIFIER_LOGS_DIR:-/logs/verifier}"\n'
            'mkdir -p "$LOGS"\n'
            f'VAL="$(cat "$WS/output/step{idx}.txt")"\n'
            'if [ "$VAL" = "fail" ]; then\n'
            '  echo \'{"schema_version": 1, "reward": 0, "blocking_failures": 1, "checks_passed": 0, "checks_total": 1, "failures": ["forced"]}\' > "$LOGS/reward.json"\n'
            "else\n"
            '  echo \'{"schema_version": 1, "reward": 1, "blocking_failures": 0, "checks_passed": 1, "checks_total": 1, "failures": []}\' > "$LOGS/reward.json"\n'
            "fi\n",
        )
    return task


class TaskEvalsTests(unittest.TestCase):
    def setUp(self) -> None:
        directory = TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name)

    def test_constants_and_canonical_tasks_pass_lint(self) -> None:
        self.assertEqual(TASK_SCHEMA_VERSION, 1)
        self.assertEqual(REWARD_SCHEMA_VERSION, 1)
        self.assertEqual(DEFAULT_CONTAINER_WORKSPACE, "/workspace")
        self.assertEqual(DEFAULT_CONTAINER_TESTS, "/tests")
        self.assertEqual(DEFAULT_CONTAINER_VERIFIER_LOGS, "/logs/verifier")
        for task_dir in (TRIAGE_TASK, MULTIDAY_TASK, ECHO_TASK):
            with self.subTest(task=task_dir.name):
                report = lint_task(task_dir)
                self.assertTrue(report.ok, report.to_dict())
                self.assertEqual(report.issues, ())

    def test_lint_detects_missing_and_invalid_toml_and_schema_errors(self) -> None:
        empty = self.root / "empty"
        empty.mkdir()
        self.assertFalse(lint_task(empty).ok)

        bad_toml = self.root / "bad-toml"
        _write(bad_toml / "task.toml", "schema_version = [unterminated\n")
        report = lint_task(bad_toml)
        self.assertFalse(report.ok)
        self.assertEqual(report.issues[0].rule, "schema-version")

        task = _create_minimal_task(self.root)
        _write(
            task / "task.toml",
            (task / "task.toml")
            .read_text(encoding="utf-8")
            .replace("schema_version = 1", "schema_version = 2"),
        )
        rules = {issue.rule for issue in lint_task(task).issues}
        self.assertIn("schema-version", rules)

    def test_lint_enforces_all_security_and_boundary_rules(self) -> None:
        task = _create_minimal_task(self.root)
        _write(
            task / "task.toml",
            "schema_version = 1\n"
            'artifacts = ["/workspace/output", "/workspace/output/sub", "/logs/verifier/x", "../escape"]\n'
            "[environment]\n"
            'network_mode = "bridge"\n'
            "[environment.env]\n"
            'MODEL = "openai/gpt-4o:online"\n'
            "[agent]\n"
            'user = "root"\n'
            "[agent.env]\n"
            'PRESET = "@preset/fast"\n'
            "[verifier]\n"
            'environment_mode = "shared"\n',
        )
        _write(
            task / "environment" / "Dockerfile",
            "FROM python:3.11-slim\n"
            "COPY tests/ /workspace/tests/\n"
            'ADD ["solution/solve.sh", "/workspace/"]\n',
        )
        _write(task / "tests" / "Dockerfile", "RUN echo missing-from\n")
        _write(task / ".evalignore", "secret.txt\n")
        _write(task / "environment" / "bundle" / "helper.py", "print(1)\n")
        _write(task / "environment" / "deploy-receipt.json", "{}\n")
        _write(task / "environment" / "claude.md", "private\n")
        _write(
            task / "environment" / "promo.txt",
            "&amp;#91;Virtual Event&amp;#93; Register Now\n",
        )
        (task / "instruction.md").unlink()

        report = lint_task(task)
        rules = {issue.rule for issue in report.issues}
        expected_rules = {
            "required-files",
            "separate-verifier",
            "verifier-no-network",
            "non-root-agent",
            "pinned-base-image",
            "agent-image-test-leak",
            "artifact-hygiene",
            "evalignore-scope",
            "zero-price-route-safety",
            "public-artifact-boundary",
        }
        self.assertTrue(
            expected_rules.issubset(rules), f"Missing rules: {expected_rules - rules}"
        )
        self.assertFalse(lint_task(task, contract_path=self.root / "missing.json").ok)

    def test_lint_supports_multistage_dockerfiles_and_catches_bad_multistep_strategy(
        self,
    ) -> None:
        task = _create_minimal_task(self.root, multi_step=True)
        _write(
            task / "environment" / "Dockerfile",
            f"FROM --platform=linux/amd64 {PINNED_IMAGE} AS builder\n"
            "FROM builder\n"
            "FROM scratch\n"
            "RUN echo ok \\\n"
            "  && echo done\n",
        )
        self.assertTrue(lint_task(task).ok)

        _write(
            task / "task.toml",
            (task / "task.toml")
            .read_text(encoding="utf-8")
            .replace(
                'multi_step_reward_strategy = "mean"',
                'multi_step_reward_strategy = "bad"',
            ),
        )
        rules = {issue.rule for issue in lint_task(task).issues}
        self.assertIn("schema-version", rules)

        _write(task / "task.toml", "schema_version = 1\n[agent]\n[verifier]\n")
        rules2 = {issue.rule for issue in lint_task(task).issues}
        self.assertIn("non-root-agent", rules2)
        self.assertIn("artifact-hygiene", rules2)

    def test_evalignore_filtering_excludes_selftest_files(self) -> None:
        patterns = load_evalignore(TRIAGE_TASK / "tests")
        self.assertIn("selftest_verifier.py", patterns)
        self.assertEqual(load_evalignore(self.root), [])

        dest = self.root / "copied-tests"
        copied = copy_filtered_tree(TRIAGE_TASK / "tests", dest)
        self.assertIn("grade.py", copied)
        self.assertIn("test.sh", copied)
        self.assertNotIn("selftest_verifier.py", copied)
        self.assertFalse((dest / "selftest_verifier.py").exists())
        self.assertFalse((dest / ".evalignore").exists())

    def test_sanitized_artifact_transfer_filters_symlinks_fifos_and_setuid(
        self,
    ) -> None:
        agent_ws = self.root / "agent-ws"
        verifier_ws = self.root / "verifier-ws"
        out_dir = agent_ws / "output"
        out_dir.mkdir(parents=True)

        good = out_dir / "report.json"
        good.write_text('{"ok": true}\n', encoding="utf-8")
        os.chmod(good, 0o6755)

        secret = self.root / "outside-secret.txt"
        secret.write_text("do-not-leak", encoding="utf-8")
        (out_dir / "escape-link").symlink_to(secret)
        (out_dir / "internal-link").symlink_to("report.json")
        os.mkfifo(out_dir / "named-pipe")

        report = transfer_sanitized_artifacts(
            agent_ws,
            ["/workspace/output", "/workspace/missing-file.json"],
            verifier_ws,
        )
        self.assertIn("output/report.json", report.transferred_files)
        self.assertIn("output/report.json", report.manifest)
        self.assertFalse((verifier_ws / "output" / "escape-link").exists())
        self.assertFalse((verifier_ws / "output" / "named-pipe").exists())

        extracted_mode = stat.S_IMODE(
            os.lstat(verifier_ws / "output" / "report.json").st_mode
        )
        self.assertEqual(extracted_mode & (stat.S_ISUID | stat.S_ISGID), 0)
        reasons = {entry["reason"] for entry in report.skipped_entries}
        self.assertIn("symlink_outside_root", reasons)
        self.assertIn("special_file", reasons)
        self.assertIn("missing", reasons)
        self.assertEqual(len(report.sanitized_modes), 1)
        self.assertIn("manifest", report.to_dict())

        with self.assertRaises(ValueError):
            transfer_sanitized_artifacts(agent_ws, ["/workspace"], verifier_ws)
        with self.assertRaises(ValueError):
            transfer_sanitized_artifacts(agent_ws, ["../escape"], verifier_ws)

    def test_validate_reward_payload_enforces_schema_and_blocking_semantics(
        self,
    ) -> None:
        valid = validate_reward_payload(
            {
                "schema_version": 1,
                "reward": 1,
                "blocking_failures": 0,
                "checks_passed": 3,
                "checks_total": 3,
                "diagnostics": {"latency_ms": 12.5},
                "failures": [],
            }
        )
        self.assertEqual(valid["reward"], 1)

        invalid_payloads: list[object] = [
            "not-a-dict",
            {"schema_version": 2, "reward": 1, "blocking_failures": 0},
            {"schema_version": True, "reward": 1, "blocking_failures": 0},
            {"schema_version": 1, "reward": 2, "blocking_failures": 0},
            {"schema_version": 1, "reward": 1, "blocking_failures": -1},
            {"schema_version": 1, "reward": 1, "blocking_failures": 1},
            {
                "schema_version": 1,
                "reward": 0,
                "blocking_failures": 0,
                "checks_passed": -1,
            },
            {
                "schema_version": 1,
                "reward": 1,
                "blocking_failures": 0,
                "checks_passed": 5,
                "checks_total": 3,
            },
            {
                "schema_version": 1,
                "reward": 1,
                "blocking_failures": 0,
                "diagnostics": {"bad": float("nan")},
            },
            {
                "schema_version": 1,
                "reward": 1,
                "blocking_failures": 0,
                "failures": [123],
            },
        ]
        for payload in invalid_payloads:
            with self.subTest(payload=payload), self.assertRaises(ValueError):
                validate_reward_payload(payload)

    def test_oracle_and_regrade_on_digest_triage_task_both_solutions(self) -> None:
        for sol_id in ("1", "2"):
            with self.subTest(solution_id=sol_id):
                trial_dir = self.root / f"triage-sol-{sol_id}"
                result = run_oracle_trial(TRIAGE_TASK, trial_dir, solution_id=sol_id)
                self.assertTrue(result.passed, result.to_dict())
                self.assertEqual(result.reward, 1.0)
                self.assertEqual(result.blocking_failures, 0)
                self.assertTrue((trial_dir / "result.json").is_file())
                self.assertTrue((trial_dir / "artifacts" / "manifest.json").is_file())

                with self.assertRaises(FileExistsError):
                    run_oracle_trial(TRIAGE_TASK, trial_dir, solution_id=sol_id)

                regrade_dir = self.root / f"triage-regrade-{sol_id}"
                regraded = regrade_trial(TRIAGE_TASK, trial_dir, regrade_dir)
                self.assertTrue(regraded.passed, regraded.to_dict())
                self.assertEqual(regraded.regraded_from, trial_dir.name)
                self.assertEqual(regraded.artifacts_manifest, result.artifacts_manifest)

        # Tampering with saved trial artifacts must be rejected during regrade.
        tampered = (
            self.root / "triage-sol-1" / "artifacts" / "output" / "triage-report.json"
        )
        tampered.write_text('{"tampered": true}\n', encoding="utf-8")
        with self.assertRaises(ValueError):
            regrade_trial(
                TRIAGE_TASK,
                self.root / "triage-sol-1",
                self.root / "triage-tampered-out",
            )

    def test_oracle_and_regrade_on_multiday_immutability_task_both_solutions(
        self,
    ) -> None:
        for sol_id in ("1", "2"):
            with self.subTest(solution_id=sol_id):
                trial_dir = self.root / f"multiday-sol-{sol_id}"
                result = run_oracle_trial(MULTIDAY_TASK, trial_dir, solution_id=sol_id)
                self.assertTrue(result.passed, result.to_dict())
                self.assertEqual(result.reward, 1.0)
                self.assertEqual(len(result.steps), 2)
                self.assertFalse(result.stopped_early)
                day1_sha_step1 = result.steps[0].artifacts_manifest[
                    "output/archive/2026-12-01/index.json"
                ]
                day1_sha_step2 = result.steps[1].artifacts_manifest[
                    "output/archive/2026-12-01/index.json"
                ]
                self.assertEqual(day1_sha_step1, day1_sha_step2)

                regrade_dir = self.root / f"multiday-regrade-{sol_id}"
                regraded = regrade_trial(MULTIDAY_TASK, trial_dir, regrade_dir)
                self.assertTrue(regraded.passed, regraded.to_dict())
                self.assertEqual(len(regraded.steps), 2)

    def test_oracle_and_regrade_on_echo_collapse_task_both_solutions(self) -> None:
        for sol_id in ("1", "2"):
            with self.subTest(solution_id=sol_id):
                trial_dir = self.root / f"echo-sol-{sol_id}"
                result = run_oracle_trial(ECHO_TASK, trial_dir, solution_id=sol_id)
                self.assertTrue(result.passed, result.to_dict())
                self.assertEqual(result.reward, 1.0)
                self.assertEqual(result.blocking_failures, 0)
                self.assertTrue((trial_dir / "result.json").is_file())
                self.assertTrue((trial_dir / "artifacts" / "manifest.json").is_file())

                regrade_dir = self.root / f"echo-regrade-{sol_id}"
                regraded = regrade_trial(ECHO_TASK, trial_dir, regrade_dir)
                self.assertTrue(regraded.passed, regraded.to_dict())
                self.assertEqual(regraded.regraded_from, trial_dir.name)
                self.assertEqual(regraded.artifacts_manifest, result.artifacts_manifest)

    def test_multistep_early_stopping_and_mean_strategy(self) -> None:
        task = _create_minimal_task(self.root, multi_step=True)
        out_early = self.root / "early-stop"
        res_early = run_oracle_trial(task, out_early, solution_id="fail")
        self.assertTrue(res_early.stopped_early)
        self.assertEqual(len(res_early.steps), 1)
        self.assertEqual(res_early.reward, 0.0)
        self.assertFalse(res_early.passed)

        out_pass = self.root / "multi-pass"
        res_pass = run_oracle_trial(task, out_pass, solution_id="1")
        self.assertFalse(res_pass.stopped_early)
        self.assertEqual(len(res_pass.steps), 2)
        self.assertEqual(res_pass.reward, 1.0)
        self.assertTrue(res_pass.passed)

    def test_negative_control_verifier_selftests_all_pass(self) -> None:
        selftests = [
            TRIAGE_TASK / "tests" / "selftest_verifier.py",
            MULTIDAY_TASK / "steps" / "step-1" / "tests" / "selftest_verifier.py",
            MULTIDAY_TASK / "steps" / "step-2" / "tests" / "selftest_verifier.py",
            ECHO_TASK / "tests" / "selftest_verifier.py",
        ]
        for script in selftests:
            with self.subTest(script=script.relative_to(REPO_ROOT).as_posix()):
                proc = subprocess.run(
                    [sys.executable, "-B", str(script)],
                    capture_output=True,
                    text=True,
                    check=False,
                )
                self.assertEqual(proc.returncode, 0, proc.stderr or proc.stdout)

    def test_error_classification_and_trial_summary_denominators(self) -> None:
        self.assertEqual(len(ERROR_POLICY), 6)
        for name in (
            "ApiRateLimitError",
            "ServiceUnavailableError",
            "SandboxBuildFailedError",
        ):
            info = classify_trial_error(name)
            self.assertTrue(info.should_retry)
            self.assertFalse(info.should_grade)
            self.assertFalse(info.has_valid_reward)
            self.assertEqual(info.to_dict()["error_type"], name)

        for name in (
            "AgentTimeoutError",
            "ContextLengthExceededError",
            "NonZeroAgentExitCodeError",
        ):
            info = classify_trial_error(name)
            self.assertFalse(info.should_retry)
            self.assertTrue(info.should_grade)
            self.assertTrue(info.has_valid_reward)

        unknown = classify_trial_error(RuntimeError("unexpected"))
        self.assertFalse(unknown.should_retry)
        self.assertFalse(unknown.has_valid_reward)

        summary = summarize_trials(
            [
                {"reward": 1, "passed": True},
                {"reward": 0, "error_type": "AgentTimeoutError"},
                {"reward": 0, "error_type": "ApiRateLimitError"},
                {"reward": None, "reward_valid": True},
                {
                    "reward": 1,
                    "reward_valid": False,
                    "error_type": "SandboxBuildFailedError",
                },
            ]
        )
        self.assertEqual(summary["planned_trials"], 5)
        self.assertEqual(summary["valid_trials"], 2)
        self.assertEqual(summary["invalid_trials"], 3)
        self.assertEqual(summary["retryable_trials"], 2)
        self.assertEqual(summary["mean_reward"], 0.5)
        self.assertEqual(summary["pass_rate"], 0.5)
        self.assertEqual(
            summary["error_counts"],
            {
                "AgentTimeoutError": 1,
                "ApiRateLimitError": 1,
                "SandboxBuildFailedError": 1,
            },
        )

        empty_summary = summarize_trials([])
        self.assertIsNone(empty_summary["mean_reward"])
        self.assertIsNone(empty_summary["pass_rate"])

    def test_cli_subcommands_lint_oracle_regrade(self) -> None:
        buf = io.StringIO()
        with redirect_stdout(buf):
            code = harness_main(["lint", str(TRIAGE_TASK), "--json"])
        self.assertEqual(code, 0)
        self.assertTrue(json.loads(buf.getvalue())["ok"])

        buf_text = io.StringIO()
        with redirect_stdout(buf_text):
            code_text = harness_main(["lint", str(MULTIDAY_TASK)])
        self.assertEqual(code_text, 0)
        self.assertIn("PASS:", buf_text.getvalue())

        bad_dir = self.root / "cli-bad"
        bad_dir.mkdir()
        buf_fail = io.StringIO()
        with redirect_stdout(buf_fail):
            code_fail = harness_main(["lint", str(bad_dir)])
        self.assertEqual(code_fail, 1)
        self.assertIn("FAIL:", buf_fail.getvalue())

        oracle_out = self.root / "cli-oracle"
        buf_oracle = io.StringIO()
        with redirect_stdout(buf_oracle):
            code_oracle = harness_main(
                ["oracle", str(TRIAGE_TASK), "--output", str(oracle_out), "--json"]
            )
        self.assertEqual(code_oracle, 0)
        self.assertTrue(json.loads(buf_oracle.getvalue())["passed"])

        regrade_out = self.root / "cli-regrade"
        buf_regrade = io.StringIO()
        with redirect_stdout(buf_regrade):
            code_regrade = harness_main(
                [
                    "regrade",
                    str(TRIAGE_TASK),
                    "--trial",
                    str(oracle_out),
                    "--output",
                    str(regrade_out),
                ]
            )
        self.assertEqual(code_regrade, 0)
        self.assertIn("PASS: regraded", buf_regrade.getvalue())

        # Also test non-JSON oracle text output and JSON regrade output.
        oracle_text_out = self.root / "cli-oracle-text"
        buf_oracle_text = io.StringIO()
        with redirect_stdout(buf_oracle_text):
            code_oracle_text = harness_main(
                ["oracle", str(TRIAGE_TASK), "--output", str(oracle_text_out)]
            )
        self.assertEqual(code_oracle_text, 0)
        self.assertIn("PASS:", buf_oracle_text.getvalue())

        regrade_json_out = self.root / "cli-regrade-json"
        buf_regrade_json = io.StringIO()
        with redirect_stdout(buf_regrade_json):
            code_regrade_json = harness_main(
                [
                    "regrade",
                    str(TRIAGE_TASK),
                    "--trial",
                    str(oracle_text_out),
                    "--output",
                    str(regrade_json_out),
                    "--json",
                ]
            )
        self.assertEqual(code_regrade_json, 0)
        self.assertTrue(json.loads(buf_regrade_json.getvalue())["passed"])

    def test_regrade_and_oracle_error_paths(self) -> None:
        bad_task = self.root / "bad-task"
        bad_task.mkdir()
        with self.assertRaises(ValueError):
            run_oracle_trial(bad_task, self.root / "out1")
        with self.assertRaises(ValueError):
            regrade_trial(bad_task, self.root / "missing-trial", self.root / "out2")

        with self.assertRaises(FileNotFoundError):
            regrade_trial(TRIAGE_TASK, self.root / "no-such-trial", self.root / "out3")

        # Missing reward.json from verifier raises RuntimeError.
        task = _create_minimal_task(self.root)
        _write(task / "tests" / "test.sh", "#!/usr/bin/env bash\nexit 0\n")
        with self.assertRaises(RuntimeError):
            run_oracle_trial(task, self.root / "missing-reward")

        # Copy task to ensure regrade rejects missing manifest.
        trial_dir = self.root / "incomplete-trial"
        _write(trial_dir / "result.json", '{"solution_id": "1"}\n')
        (trial_dir / "artifacts").mkdir(parents=True)
        with self.assertRaises(FileNotFoundError):
            regrade_trial(TRIAGE_TASK, trial_dir, self.root / "out4")

        # Reject unsafe manifest path during regrade.
        _write(
            trial_dir / "artifacts" / "manifest.json",
            '{"schema_version": 1, "files": {"../escape": "00"}}\n',
        )
        with self.assertRaises(ValueError):
            regrade_trial(TRIAGE_TASK, trial_dir, self.root / "out5")

        # Clean up extra dirs via shutil just to confirm no leftover locks.
        shutil.rmtree(trial_dir)

    def test_pairwise_comparison_preference_ledger_and_rubric_alignment_with_regrade(
        self,
    ) -> None:
        trial_a = self.root / "pair-sol-1"
        trial_b = self.root / "pair-sol-2"
        run_oracle_trial(TRIAGE_TASK, trial_a, solution_id="1")
        run_oracle_trial(TRIAGE_TASK, trial_b, solution_id="2")

        packet = prepare_pairwise_comparison(trial_a, trial_b, seed="seed-1")
        self.assertEqual(packet["schema_version"], 1)
        self.assertEqual(packet["task_name"], "digest-triage-and-lead-epistemics")
        self.assertEqual(packet["blocked_candidates"], [])
        reviewer_json = json.dumps(packet["reviewer_view"])
        self.assertNotIn("solution_id", reviewer_json)
        self.assertNotIn("pair-sol-1", reviewer_json)
        self.assertNotIn("pair-sol-2", reviewer_json)
        self.assertIn(
            "output/triage-report.json", packet["reviewer_view"]["left"]["artifacts"]
        )
        self.assertIn(
            "output/triage-report.json", packet["reviewer_view"]["right"]["artifacts"]
        )

        # Deterministic assignment for same seed and canonical winner mapping for both slots.
        packet_repeat = prepare_pairwise_comparison(trial_a, trial_b, seed="seed-1")
        self.assertEqual(packet["pair_id"], packet_repeat["pair_id"])
        self.assertEqual(packet["blind_mapping"], packet_repeat["blind_mapping"])

        shown_left = packet["blind_mapping"]["shown_left"]
        choice_for_a = "left" if shown_left == "a" else "right"
        choice_for_b = "right" if shown_left == "a" else "left"

        ledger = self.root / "preferences.jsonl"
        pref_a = record_pairwise_preference(
            ledger,
            packet,
            choice_for_a,
            rationale="Explicitly cites cisa_kev and epss_percentile in rationale",
        )
        self.assertEqual(pref_a["winner"], "a")
        pref_tie = record_pairwise_preference(
            ledger, packet, "tie", rationale="equivalent"
        )
        self.assertEqual(pref_tie["winner"], "tie")
        pref_b = record_pairwise_preference(
            ledger, packet, choice_for_b, rationale="concise"
        )
        self.assertEqual(pref_b["winner"], "b")
        pref_reject = record_pairwise_preference(ledger, packet, "both_reject")
        self.assertEqual(pref_reject["winner"], "both_reject")

        digest_a = packet["blind_mapping"]["trial_a_digest"]
        digest_b = packet["blind_mapping"]["trial_b_digest"]

        # Stage 1: Before minting the telemetry-citation criterion, both tie (unexplained tie).
        initial_rubric = {
            digest_a: {"blocking_clear": True, "leads_quarantined": 1},
            digest_b: {"blocking_clear": True, "leads_quarantined": 1},
        }
        before = evaluate_rubric_alignment(
            [pref_a, pref_tie, pref_reject], initial_rubric
        )
        self.assertEqual(before["total_pairs"], 3)
        self.assertEqual(before["decisive_pairs"], 1)
        self.assertEqual(before["agreement_count"], 0)
        self.assertEqual(before["reversal_count"], 0)
        self.assertEqual(len(before["unexplained_ties"]), 1)
        self.assertEqual(before["unexplained_ties"][0]["pair_id"], packet["pair_id"])
        self.assertIn("epss_percentile", before["unexplained_ties"][0]["rationale"])

        # Stage 2: Offline regrade (without rerunning models) + minted binary criterion resolves tie.
        regrade_a = regrade_trial(TRIAGE_TASK, trial_a, self.root / "regrade-pair-a")
        regrade_b = regrade_trial(TRIAGE_TASK, trial_b, self.root / "regrade-pair-b")
        self.assertTrue(regrade_a.passed and regrade_b.passed)
        report_a = json.loads(
            (
                self.root
                / "regrade-pair-a"
                / "artifacts"
                / "output"
                / "triage-report.json"
            ).read_text(encoding="utf-8")
        )
        report_b = json.loads(
            (
                self.root
                / "regrade-pair-b"
                / "artifacts"
                / "output"
                / "triage-report.json"
            ).read_text(encoding="utf-8")
        )
        cites_epss_a = any(
            "epss_percentile=" in item["rationale"]
            for item in report_a["cve_assessments"]
        )
        cites_epss_b = any(
            "epss_percentile=" in item["rationale"]
            for item in report_b["cve_assessments"]
        )
        updated_rubric = {
            digest_a: {
                "blocking_clear": True,
                "leads_quarantined": 1,
                "cites_epss": cites_epss_a,
            },
            digest_b: {
                "blocking_clear": True,
                "leads_quarantined": 1,
                "cites_epss": cites_epss_b,
            },
        }
        after = evaluate_rubric_alignment([pref_a, pref_b], updated_rubric)
        self.assertEqual(after["decisive_pairs"], 2)
        self.assertEqual(after["agreement_count"], 1)
        self.assertEqual(after["agreement_rate"], 0.5)
        self.assertEqual(after["reversal_count"], 1)
        self.assertEqual(after["reversal_rate"], 0.5)
        self.assertEqual(after["unexplained_ties"], [])

        # Empty decisive preferences return None rates.
        no_decisive = evaluate_rubric_alignment([pref_tie], updated_rubric)
        self.assertIsNone(no_decisive["agreement_rate"])
        self.assertIsNone(no_decisive["reversal_rate"])

        # CLI subcommands: pair, prefer, tune-rubric (JSON + text modes).
        packet_file = self.root / "cli-pair.json"
        cli_ledger = self.root / "cli-prefs.jsonl"
        rubric_file = self.root / "cli-rubric.json"
        rubric_file.write_text(json.dumps(updated_rubric), encoding="utf-8")

        buf = io.StringIO()
        with redirect_stdout(buf):
            code = harness_main(
                [
                    "pair",
                    str(trial_a),
                    str(trial_b),
                    "--seed",
                    "seed-1",
                    "--output",
                    str(packet_file),
                    "--json",
                ]
            )
        self.assertEqual(code, 0)
        self.assertEqual(json.loads(buf.getvalue())["pair_id"], packet["pair_id"])

        buf_pair_txt = io.StringIO()
        with redirect_stdout(buf_pair_txt):
            self.assertEqual(harness_main(["pair", str(trial_a), str(trial_b)]), 0)
        self.assertIn("PAIR:", buf_pair_txt.getvalue())

        buf_pref = io.StringIO()
        with redirect_stdout(buf_pref):
            code = harness_main(
                [
                    "prefer",
                    "--ledger",
                    str(cli_ledger),
                    "--packet",
                    str(packet_file),
                    "--choice",
                    choice_for_a,
                    "--rationale",
                    "better telemetry detail",
                    "--json",
                ]
            )
        self.assertEqual(code, 0)
        self.assertEqual(json.loads(buf_pref.getvalue())["winner"], "a")

        buf_pref_txt = io.StringIO()
        with redirect_stdout(buf_pref_txt):
            self.assertEqual(
                harness_main(
                    [
                        "prefer",
                        "--ledger",
                        str(cli_ledger),
                        "--packet",
                        str(packet_file),
                        "--choice",
                        "tie",
                    ]
                ),
                0,
            )
        self.assertIn("PREFER:", buf_pref_txt.getvalue())

        buf_tune = io.StringIO()
        with redirect_stdout(buf_tune):
            code = harness_main(
                [
                    "tune-rubric",
                    "--ledger",
                    str(cli_ledger),
                    "--rubric-scores",
                    str(rubric_file),
                    "--json",
                ]
            )
        self.assertEqual(code, 0)
        self.assertEqual(json.loads(buf_tune.getvalue())["agreement_rate"], 1.0)

        buf_tune_txt = io.StringIO()
        with redirect_stdout(buf_tune_txt):
            self.assertEqual(
                harness_main(
                    [
                        "tune-rubric",
                        "--ledger",
                        str(cli_ledger),
                        "--rubric-scores",
                        str(rubric_file),
                    ]
                ),
                0,
            )
        self.assertIn("RUBRIC:", buf_tune_txt.getvalue())

    def test_pairwise_and_rubric_validation_error_paths(self) -> None:
        trial_triage = self.root / "err-triage"
        trial_multiday = self.root / "err-multiday"
        run_oracle_trial(TRIAGE_TASK, trial_triage, solution_id="1")
        run_oracle_trial(MULTIDAY_TASK, trial_multiday, solution_id="1")

        # Missing result.json
        with self.assertRaises(FileNotFoundError):
            prepare_pairwise_comparison(self.root / "missing-a", trial_triage)

        # Mismatched task_name
        with self.assertRaises(ValueError):
            prepare_pairwise_comparison(trial_triage, trial_multiday)

        # Blocked candidate rejected unless allow_blocked=True
        blocked_b = self.root / "err-triage-blocked"
        shutil.copytree(trial_triage, blocked_b)
        res_b = json.loads((blocked_b / "result.json").read_text(encoding="utf-8"))
        res_b["blocking_failures"] = 1
        (blocked_b / "result.json").write_text(json.dumps(res_b), encoding="utf-8")
        with self.assertRaises(ValueError):
            prepare_pairwise_comparison(trial_triage, blocked_b)
        allowed = prepare_pairwise_comparison(
            trial_triage, blocked_b, allow_blocked=True
        )
        self.assertEqual(allowed["blocked_candidates"], ["b"])

        # Invalid preference choice or malformed packet
        with self.assertRaises(ValueError):
            record_pairwise_preference(self.root / "x.jsonl", allowed, "invalid")
        with self.assertRaises(ValueError):
            record_pairwise_preference(self.root / "x.jsonl", {}, "left")
        with self.assertRaises(ValueError):
            record_pairwise_preference(
                self.root / "x.jsonl", {"blind_mapping": {"shown_left": "z"}}, "left"
            )

        # Missing rubric score key or non-binary score value
        trial_sol2 = self.root / "err-triage-sol2"
        run_oracle_trial(TRIAGE_TASK, trial_sol2, solution_id="2")
        distinct_pair = prepare_pairwise_comparison(
            trial_triage, trial_sol2, seed="err"
        )
        pref = record_pairwise_preference(self.root / "ok.jsonl", distinct_pair, "left")
        with self.assertRaises(KeyError):
            evaluate_rubric_alignment([pref], {})
        with self.assertRaises(ValueError):
            evaluate_rubric_alignment(
                [pref],
                {
                    pref["trial_a_digest"]: {"bad_metric": 3},
                    pref["trial_b_digest"]: {"bad_metric": 1},
                },
            )

    def test_assembly_fingerprint_and_single_lever_ablation_check(self) -> None:
        base_dir = self.root / "ablate-base"
        cand_single_dir = self.root / "ablate-single"
        cand_confounded_dir = self.root / "ablate-confounded"

        res_base = run_oracle_trial(TRIAGE_TASK, base_dir, solution_id="1")
        self.assertEqual(len(res_base.verifier_sha256), 64)
        self.assertEqual(res_base.assembly["model_route"], "oracle:1")
        self.assertEqual(len(res_base.assembly["context_sha256"]), 64)
        self.assertEqual(len(res_base.assembly["tools_sha256"]), 64)

        # Clean single-lever change: only model_route varies.
        run_oracle_trial(TRIAGE_TASK, cand_single_dir, solution_id="2")
        single = compare_assembly_ablation(base_dir, cand_single_dir)
        self.assertEqual(single["varied_axes"], ["model_route"])
        self.assertFalse(single["confounded"])
        self.assertEqual(single["verifier_sha256"], res_base.verifier_sha256)
        self.assertEqual(single["deltas"]["reward"], 0.0)
        self.assertEqual(single["deltas"]["blocking_failures"], 0)
        self.assertEqual(single["deltas"]["checks_passed"], 0)

        # Confounded change: both context_sha256 and model_route vary simultaneously.
        run_oracle_trial(
            TRIAGE_TASK,
            cand_confounded_dir,
            solution_id="2",
            context_sha256="b" * 64,
            tools_sha256="c" * 64,
            model_route="candidate/model-b",
        )
        confounded = compare_assembly_ablation(base_dir, cand_confounded_dir)
        self.assertEqual(confounded["varied_axes"], ["context", "tools", "model_route"])
        self.assertTrue(confounded["confounded"])

        # CLI ablation subcommand in both JSON and text modes.
        buf_json = io.StringIO()
        with redirect_stdout(buf_json):
            self.assertEqual(
                harness_main(
                    ["ablation", str(base_dir), str(cand_single_dir), "--json"]
                ),
                0,
            )
        self.assertFalse(json.loads(buf_json.getvalue())["confounded"])

        buf_txt = io.StringIO()
        with redirect_stdout(buf_txt):
            self.assertEqual(
                harness_main(["ablation", str(base_dir), str(cand_confounded_dir)]),
                0,
            )
        self.assertIn("confounded=True", buf_txt.getvalue())

        # Mismatched verifier_sha256 must be refused.
        mismatch_dir = self.root / "ablate-mismatch"
        shutil.copytree(cand_single_dir, mismatch_dir)
        mismatched = json.loads(
            (mismatch_dir / "result.json").read_text(encoding="utf-8")
        )
        mismatched["verifier_sha256"] = "0" * 64
        (mismatch_dir / "result.json").write_text(
            json.dumps(mismatched), encoding="utf-8"
        )
        with self.assertRaises(ValueError):
            compare_assembly_ablation(base_dir, mismatch_dir)

        # Missing result.json, mismatched task_name, or missing assembly raise errors.
        with self.assertRaises(FileNotFoundError):
            compare_assembly_ablation(self.root / "absent", cand_single_dir)
        with self.assertRaises(FileNotFoundError):
            compare_assembly_ablation(base_dir, self.root / "absent")

        multiday_dir = self.root / "ablate-multiday"
        run_oracle_trial(MULTIDAY_TASK, multiday_dir, solution_id="1")
        with self.assertRaises(ValueError):
            compare_assembly_ablation(base_dir, multiday_dir)

        bad_asm_dir = self.root / "ablate-bad-asm"
        shutil.copytree(cand_single_dir, bad_asm_dir)
        bad_asm = json.loads((bad_asm_dir / "result.json").read_text(encoding="utf-8"))
        bad_asm.pop("assembly")
        (bad_asm_dir / "result.json").write_text(json.dumps(bad_asm), encoding="utf-8")
        with self.assertRaises(ValueError):
            compare_assembly_ablation(base_dir, bad_asm_dir)

        bad_asm["assembly"] = {"context_sha256": ""}
        (bad_asm_dir / "result.json").write_text(json.dumps(bad_asm), encoding="utf-8")
        with self.assertRaises(ValueError):
            compare_assembly_ablation(base_dir, bad_asm_dir)


if __name__ == "__main__":
    unittest.main()
