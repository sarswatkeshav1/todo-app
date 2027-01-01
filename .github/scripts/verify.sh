#!/usr/bin/env bash
# The new test must fail without the fix and pass with it.
set -euo pipefail
patch=$1
npm ci --ignore-scripts
npm test
bash .github/scripts/apply-change.sh "$patch"
new_test=$(git diff --cached --name-only --diff-filter=A -- test)
git show HEAD:index.html > index.html
git show HEAD:script.js > script.js
if node --test "$new_test"; then echo "New test passes without the fix"; exit 1; fi
git checkout -- index.html script.js
node --check script.js
npm test
git diff --cached --check -- . ':!index.html' ':!script.js'
