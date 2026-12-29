#!/usr/bin/env python3
"""Install the same repository checks locally and on the Linux runner."""

import argparse
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--with-deps",
        action="store_true",
        help="install Chromium system dependencies too",
    )
    parser.add_argument(
        "--skip-browser",
        action="store_true",
        help="skip Chromium when only the source checks will run",
    )
    args = parser.parse_args()
    if sys.version_info < (3, 11):
        parser.error("Python 3.11 or later is required")
    version = subprocess.check_output(["node", "--version"], text=True).strip()
    major, minor, _ = version.removeprefix("v").split(".")
    if major != "24" or int(minor) < 11:
        parser.error(f"expected Node.js ^24.11.0, found {version}")

    subprocess.run([sys.executable, "-m", "venv", ".venv"], cwd=ROOT, check=True)
    subprocess.run(
        [
            ".venv/bin/python",
            "-m",
            "pip",
            "install",
            "--require-hashes",
            "-r",
            "scripts/requirements.txt",
        ],
        cwd=ROOT,
        check=True,
    )
    subprocess.run(["npm", "ci", "--no-audit"], cwd=ROOT, check=True)
    if args.skip_browser:
        return
    install = ["node_modules/.bin/playwright", "install"]
    if args.with_deps:
        install.append("--with-deps")
    subprocess.run([*install, "chromium"], cwd=ROOT, check=True)


if __name__ == "__main__":
    main()
