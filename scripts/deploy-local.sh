#!/usr/bin/env bash
# Build locally and publish out/ to the gh-pages branch, which GitHub Pages serves
# (Pages source: gh-pages branch, build_type legacy). Use this while GitHub Actions
# is unavailable. To return to the Actions deploy:
#   gh api -X PUT repos/HaroutHarryAltunyan/harout-portfolio/pages -f build_type=workflow
set -euo pipefail
cd "$(dirname "$0")/.."
[ -z "$(git status --porcelain)" ] || { echo "Commit your changes first." >&2; exit 1; }
npm run -s typecheck && npm run -s lint && npm test -s
rm -rf out
BASE_PATH=/harout-portfolio NEXT_PUBLIC_CONTACT_ENDPOINT="${CONTACT_ENDPOINT:-}" npm run -s build
touch out/.nojekyll
rev=$(git rev-parse --short HEAD)
tmp=$(mktemp -d)
cp -R out/. "$tmp"
git -C "$tmp" init -q -b gh-pages
git -C "$tmp" add -A
git -C "$tmp" commit -qm "Static build of $rev (local build)"
git -C "$tmp" push -qf "$(git remote get-url origin)" gh-pages
rm -rf "$tmp"
gh api -X POST repos/HaroutHarryAltunyan/harout-portfolio/pages/builds >/dev/null
echo "Published $rev to gh-pages; Pages is building."
