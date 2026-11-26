#!/usr/bin/env bash
# Lint Dutch slide and script copy: Vale (vale/styles/CasperNL) for wording,
# slide-budget.mjs for words per slide. Slide-only rules apply to files named slides.md.
# Usage: scripts/lint-copy.sh [file.md ...]   (default: slides.md in the current folder)
set -uo pipefail

BRAND="$(cd "$(dirname "$0")/.." && pwd)"
[ $# -eq 0 ] && set -- slides.md

if ! command -v vale >/dev/null; then
  echo "vale is not installed. Run: brew install vale" >&2
  exit 2
fi

status=0
vale --config "$BRAND/vale/.vale.ini" "$@" || status=1

decks=()
for f in "$@"; do
  [ "$(basename "$f")" = "slides.md" ] && decks+=("$f")
done
if [ ${#decks[@]} -gt 0 ]; then
  node "$BRAND/scripts/slide-budget.mjs" "${decks[@]}" || status=1
fi
exit $status
