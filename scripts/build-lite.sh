#!/bin/bash
# Builds the LITE instruments: the views named in content/lite.ts and nothing else, exported as
# plain files that sit under /instruments on a host with no server.
#
#   scripts/build-lite.sh [OUT]      OUT defaults to ./out-lite
#
# The build is staged in a scratch copy that holds only the lite views, so a view that is not
# on the list cannot reach the output: no garden, no catalogue, no API, no proxy, no baked
# snapshot. Then the output itself is read for anything that should not be there, and the
# script refuses to hand it over if it finds any.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT="${1:-$PWD/out-lite}"
STAGE="$(mktemp -d)/niwa-lite"
mkdir -p "$STAGE/app"

VIEWS="$(node --experimental-strip-types -e 'import("./content/lite.ts").then((m) => console.log(m.LITE_VIEWS.map((v) => v.slug).join(" ")))')"
[ -n "$VIEWS" ] || { echo "REFUSING: content/lite.ts names no views" >&2; exit 1; }

echo "→ staging: $VIEWS"
cp -R components lib content "$STAGE/"
cp package.json pnpm-lock.yaml tsconfig.json postcss.config.mjs next.config.ts "$STAGE/"
cp app/layout.tsx "$STAGE/app/"
# The garden's body face is fetched from a font host. A lite page loads nothing from anywhere
# but its own files, so that line stays behind; the lite body face is one the build carries
# (app/layout.tsx, and `html[data-lite]` in globals.css).
grep -vE '^@import url\("https?://' app/globals.css > "$STAGE/app/globals.css"
for v in $VIEWS; do
  [ -f "app/$v/page.tsx" ] || { echo "REFUSING: content/lite.ts names $v but app/$v/page.tsx is not there" >&2; exit 1; }
  mkdir -p "$STAGE/app/$v"
  # the page alone: a view's second sheets (the provenance's stones) read the garden
  sed 's/ · niwa"/ · instruments"/' "app/$v/page.tsx" > "$STAGE/app/$v/page.tsx"
done

echo "→ building"
(
  cd "$STAGE"
  pnpm install --frozen-lockfile --offline >/dev/null
  NEXT_PUBLIC_NIWA_LITE=1 NEXT_TELEMETRY_DISABLED=1 pnpm exec next build
)
[ -d "$STAGE/out" ] || { echo "the build wrote no out/" >&2; exit 1; }

# the list the host draws its page from: each instrument's address and its five words
node --experimental-strip-types -e 'import("./content/lite.ts").then((m) => console.log(JSON.stringify(m.LITE_VIEWS.map((v) => ({ slug: v.slug, five: v.five })), null, 2)))' > "$STAGE/out/instruments.json"

echo "→ reading the output"
node scripts/check-lite.mjs "$STAGE/out"

node -e 'require("node:fs").rmSync(process.argv[1], { recursive: true, force: true })' "$OUT"
cp -R "$STAGE/out" "$OUT"
node -e 'require("node:fs").rmSync(process.argv[1], { recursive: true, force: true })' "$(dirname "$STAGE")"
echo "built $OUT"
