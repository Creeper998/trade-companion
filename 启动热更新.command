#!/bin/zsh
cd "$(dirname "$0")"
exec /usr/bin/env node scripts/dev-watch.cjs
