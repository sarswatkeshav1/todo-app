#!/usr/bin/env bash
# Commit the verified patch once. Never forces, amends or backdates.
set -euo pipefail
patch=$1
bash .github/scripts/apply-change.sh "$patch"
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
subject=$(jq -r '.commit_subject' <<<"$RESULT" | head -n1 | cut -c1-70)
why=$(jq -r '.why' <<<"$RESULT")
sentence=$(jq -r '.interview_sentence' <<<"$RESULT")
git commit -q -m "$subject" -m "$why" -m "AI-assisted: proposed by Claude, verified by a fail-then-pass test."
git fetch -q origin "$BRANCH"
if [[ $(git rev-parse "origin/$BRANCH") != "$BASE_SHA" ]]; then
  echo "Skipped: $BRANCH moved during this run." >> "$GITHUB_STEP_SUMMARY"; exit 0
fi
if git push origin "HEAD:refs/heads/$BRANCH"; then
  link="$GITHUB_SERVER_URL/$GITHUB_REPOSITORY/commit/$(git rev-parse HEAD)"
else
  head="claude/daily-$GITHUB_RUN_ID"
  git push origin "HEAD:refs/heads/$head"
  link=$(gh pr create --base "$BRANCH" --head "$head" --title "$subject" --body "$why")
fi
{
  echo "## $subject"
  echo "**Why:** $why"
  echo "**Checks:** existing tests, new test fails before and passes after, syntax check"
  echo "**Link:** $link"
  echo "**Interview:** $sentence"
} >> "$GITHUB_STEP_SUMMARY"
