#!/usr/bin/env bash
set -euo pipefail

WORKSPACE="${EVAL_WORKSPACE_DIR:-/workspace}"
TESTS_DIR="${EVAL_TESTS_DIR:-/tests}"
VERIFIER_LOGS="${EVAL_VERIFIER_LOGS_DIR:-/logs/verifier}"

mkdir -p "$VERIFIER_LOGS"
python3 "$TESTS_DIR/grade.py" --workspace "$WORKSPACE" --output "$VERIFIER_LOGS/reward.json"
