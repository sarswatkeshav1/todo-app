# To-Do List

A vanilla JavaScript to-do app that saves tasks in `localStorage`. Open `index.html` to use it.

## Tests

Requires Node.js 24 (24.15 or later).

```
npm ci
npm test
```

## Daily improvement workflow

`.github/workflows/daily-improvement.yml` runs at 7:00 p.m. IST, or from **Actions → Daily improvement → Run workflow**.
Claude proposes one small fix with a test. It is committed only if the test fails without the fix and passes with it.

Add one repository secret under **Settings → Secrets and variables → Actions**:
`ANTHROPIC_API_KEY`, or `CLAUDE_CODE_OAUTH_TOKEN` (from `claude setup-token`).
