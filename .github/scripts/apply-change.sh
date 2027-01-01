#!/usr/bin/env bash
# Apply the proposed patch and reject anything outside the allowed scope.
set -euo pipefail
git apply --index --whitespace=nowarn "$1"
tests=0 product=0
while IFS=$'\t' read -r meta path; do
  read -r _ mode _ _ status <<<"$meta"
  [[ $mode == 100644 ]] || { echo "Rejected mode $mode: $path"; exit 1; }
  if   [[ $status == M && $path =~ ^(index\.html|script\.js)$ ]]; then product=1
  elif [[ $status == A && $path =~ ^test/[A-Za-z0-9._-]+\.test\.js$ ]]; then tests=$((tests+1))
  elif [[ $status =~ ^[AM]$ && $path == README.md ]]; then :
  else echo "Rejected change: $status $path"; exit 1; fi
done < <(git diff --cached --raw --no-renames)
[[ $product == 1 && $tests == 1 ]] || { echo "Need a code fix plus one new test"; exit 1; }
lines=$(git diff --cached --numstat | awk '{n+=$1+$2} END {print n+0}')
(( lines <= 150 )) || { echo "Change too large: $lines lines"; exit 1; }
