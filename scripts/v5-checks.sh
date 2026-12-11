#!/usr/bin/env bash
# v5 test pass: every check in sequence against the local build (node scripts/serve.mjs --dist on 4173); one log per check
# in verification/v5/checks/, a summary line per check (exit code, last result line) in verification/v5/checks/summary.txt.
# Needs STELLARIS_PLAYWRIGHT_PATH (and STELLARIS_BROWSER_CHANNEL=chrome, STELLARIS_WINDOW_POSITION for headed runs).
#   bash scripts/v5-checks.sh [name ...]
cd "$(dirname "$0")/.."
OUT=verification/v5/checks
mkdir -p "$OUT"
PY="${STORY_PYTHON:-python}"
export STELLARIS_PREVIEW_URL="${STELLARIS_PREVIEW_URL:-http://127.0.0.1:4173/}"
export STELLARIS_TEST_URL="${STELLARIS_TEST_URL:-$STELLARIS_PREVIEW_URL}"
declare -A CMD=(
  [node-tests]="node --test tests/*.test.mjs"
  [python-tests]="$PY -m unittest discover -s tests -p test_*.py"
  [audit-content]="node scripts/audit-content.mjs --strict"
  [audit-guides]="node scripts/audit-guides.mjs --strict"
  [audit-categories]="node scripts/audit-categories.mjs"
  [audit-display]="node scripts/audit-display.mjs --json verification/v5/display-audit.json"
  [audit-sample-names]="node scripts/audit-sample-names.mjs --json verification/v5/sample-names-audit.json"
  [smoke]="node scripts/smoke.mjs"
  [smoke-webkit]="env STELLARIS_ENGINE=webkit node scripts/smoke.mjs"
  [map-follow]="env MAP_JSON=verification/v5/map-follow/after.json node scripts/verify-map-follow.mjs"
  [reading-journey]="env JOURNEY_JSON=verification/v5/journey.json node scripts/verify-reading-journey.mjs"
  [prewarm]="node scripts/verify-prewarm.mjs"
  [progress]="node scripts/verify-progress.mjs"
  [search]="node scripts/verify-search.mjs"
  [museum]="node scripts/verify-museum.mjs"
  [museum-viewer]="node scripts/verify-museum-viewer.mjs"
  [effects]="node scripts/verify-effects.mjs"
  [a11y]="node scripts/verify-a11y.mjs"
  [refine-reader]="node scripts/verify-refine-reader.mjs"
  [refine-chrome]="node scripts/verify-refine-chrome.mjs"
  [refine-audio]="node scripts/verify-refine-audio.mjs"
  [reader-v4]="node scripts/verify-reader-v4.mjs"
  [reading-walk]="node scripts/verify-reading-walk.mjs"
  [all-docs]="node scripts/verify-all-docs.mjs"
  [layout]="node scripts/verify-layout.mjs"
  [layout-sweep]="node scripts/verify-layout-sweep.mjs"
  [gpu]="node scripts/verify-gpu.mjs"
  [ui-perf]="node scripts/verify-ui-perf.mjs"
)
ORDER=(node-tests python-tests audit-content audit-guides audit-categories audit-display audit-sample-names smoke smoke-webkit map-follow reading-journey prewarm progress search museum museum-viewer effects a11y refine-reader refine-chrome refine-audio reader-v4 reading-walk all-docs layout layout-sweep gpu ui-perf)
[ $# -gt 0 ] && ORDER=("$@")
for name in "${ORDER[@]}"; do
  start=$(date +%s)
  timeout 3600 bash -c "${CMD[$name]}" > "$OUT/$name.log" 2>&1
  code=$?
  last=$(grep -v '^\s*$' "$OUT/$name.log" | grep -iE "pass|fail|✔|✘|ok|checks|tests|error|exit" | tail -2 | tr '\n' ' ' | cut -c1-220)
  line="$(date -u +%FT%TZ) $name exit=$code $(( $(date +%s) - start ))s :: $last"
  echo "$line" | tee -a "$OUT/summary.txt"
done
