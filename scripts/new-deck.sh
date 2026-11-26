#!/usr/bin/env bash
# Create a new deck that uses the Casper theme.
# Usage: scripts/new-deck.sh <deck-folder> ["Deck title"]
set -euo pipefail

BRAND="$(cd "$(dirname "$0")/.." && pwd)"
DECK="${1:?usage: new-deck.sh <deck-folder> [title]}"
TITLE="${2:-Nieuwe presentatie}"

if [ -e "$DECK/slides.md" ]; then
  echo "error: $DECK/slides.md already exists" >&2
  exit 1
fi

mkdir -p "$DECK"
cp -R "$BRAND/template/." "$DECK/"
DECK_ABS="$(cd "$DECK" && pwd)"
THEME_REL="$(python3 -c "import os,sys; print(os.path.relpath(sys.argv[1], sys.argv[2]))" "$BRAND/theme" "$DECK_ABS")"

# Replace the showcase content with a minimal starter.
cat > "$DECK/slides.md" <<MD
---
theme: $THEME_REL
title: $TITLE
layout: cover
name: Casper Hildebrand
---

# $TITLE

---

# De headline is de zin die het publiek moet onthouden

Het bewijs staat hieronder: een foto, een getal of hoogstens vier korte punten.
MD

# Point the copy lint at this brand.
BRAND_REL="$(python3 -c "import os,sys; print(os.path.relpath(sys.argv[1], sys.argv[2]))" "$BRAND" "$DECK_ABS")"
sed -i.bak "s|__BRAND__|$BRAND_REL|" "$DECK/package.json" && rm "$DECK/package.json.bak"

if [ ! -d "$BRAND/theme/node_modules" ]; then
  (cd "$BRAND/theme" && npm install --no-audit --no-fund)
fi
(cd "$DECK" && npm install --no-audit --no-fund)
echo "Deck ready in $DECK (theme: $THEME_REL). Run: cd $DECK && npm run dev (and npm run lint:copy for the Dutch copy check)"
