#!/bin/bash
set -eu
cd "$HOME/Project/trade-companion/.local/preview"
touch paused
dest="$HOME/Project/trade-companion/dist/preview/trade-companion"
prev=$(cat previous)
test -f "$prev/manifest.json"
rsync -ac --exclude preview.txt "$prev/" "$dest/"
if test -f "$prev/preview.txt";then cp "$prev/preview.txt" "$dest/preview.txt";else printf '%040d' 0 > "$dest/preview.txt";fi
echo "Restored $prev; preview updates paused"
