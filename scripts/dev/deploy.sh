#!/bin/bash
set -euo pipefail
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin"
repo="$HOME/Project/trade-companion"
base="$repo/.local/preview"
dest="$repo/dist/preview/trade-companion"
branch=refs/heads/main
cd "$base"
[ ! -e paused ] || exit 0
rev=$(git -C "$repo" rev-parse --verify "$branch^{commit}")
[ "$(cat installed 2>/dev/null || :)" != "$rev" ] || exit 0
[ "$(cat failed 2>/dev/null || :)" != "$rev" ] || exit 0
mkdir -p "$dest"
work=$(mktemp -d "$base/build.XXXXXX")
trap 'rm -rf "$work"' EXIT
echo "$(date) checking $rev"
mkdir "$work/repo"
git -C "$repo" archive "$rev" | tar -xf - -C "$work/repo"
cd "$work/repo"
npm ci --offline --ignore-scripts --no-audit --no-fund
if ! (npm run build && npm test && npm run package:release);then echo "$rev" > "$base/failed";exit 1;fi
export EXTENSION_DIR="$work/repo/dist/release/trade-companion"
if ! npm run test:e2e;then echo "$rev" > "$base/failed";exit 1;fi
test -f "$EXTENSION_DIR/manifest.json"
cp scripts/dev/reload.js "$EXTENSION_DIR/preview.js"
node - "$EXTENSION_DIR" "$rev" <<'JS'
const fs=require('fs'),[, ,dir,rev]=process.argv;
process.chdir(dir);
const m=require('./manifest.json');
m.content_scripts[0].js.push('preview.js');
fs.writeFileSync('manifest.json',JSON.stringify(m,null,2));
fs.appendFileSync('src/background.js','\nconst PREVIEW_BUILD="'+rev+'";importScripts("/preview.js");\n');
fs.writeFileSync('preview.txt',rev);
JS
if ! npm run test:e2e;then echo "$rev" > "$base/failed";exit 1;fi
[ "$(git -C "$repo" rev-parse "$branch")" = "$rev" ] && [ ! -e "$base/paused" ] || exit 1
cd "$base"
mkdir -p backups
backup="$base/backups/$(date +%Y%m%d-%H%M%S)"
cp -R "$dest" "$backup"
# Publish the marker last, so tabs never see an incomplete build.
if ! (rsync -a --checksum --exclude preview.txt "$EXTENSION_DIR/" "$dest/" && cp "$EXTENSION_DIR/preview.txt" "$dest/.next" && mv "$dest/.next" "$dest/preview.txt");then
  cp -R "$backup/." "$dest/"
  exit 1
fi
cp "$work/repo/dist/trade-companion.zip" "$repo/dist/verified.next.zip"
mv "$repo/dist/verified.next.zip" "$repo/dist/trade-companion.zip"
echo "$backup" > previous
echo "$rev" > installed
echo "$(date) installed $rev"
