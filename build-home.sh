#!/bin/sh
set -eu
umask 077
test -L .studio-build
export NEXT_TELEMETRY_DISABLED=1 NODE_PATH="$PWD/node_modules"
npm run build
test -f out/index.html
if find out -name '*.map' -o -type l | grep -q .; then exit 1; fi
mkdir -p .studio-build/public
test ! -L .studio-build/public
rsync -a --delete-after out/ .studio-build/public/
