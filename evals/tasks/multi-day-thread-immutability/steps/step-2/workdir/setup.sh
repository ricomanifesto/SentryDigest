#!/usr/bin/env bash
set -euo pipefail

WORKSPACE="${EVAL_WORKSPACE_DIR:-/workspace}"
STEP_DIR="${EVAL_STEP_DIR:-$(cd "$(dirname "$0")/.." && pwd)}"

mkdir -p "$WORKSPACE/inputs"
cp "$STEP_DIR/workdir/day2-feed.json" "$WORKSPACE/inputs/day2-feed.json"
