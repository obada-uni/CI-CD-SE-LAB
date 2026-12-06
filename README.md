# grades-ci: CI/CD practice with GitHub Actions

A tiny grade calculator used in the Software Engineering Lab to practice CI/CD.

## Run locally
```bash
npm ci          # install (no dependencies, creates nothing big)
npm test        # run the 3 unit tests (node:test)
npm start       # prints: Average: 84  Grade: B
npm run build   # builds the static site into dist/
```

## Workflows
| File | When it runs | What it does |
|------|--------------|--------------|
| `.github/workflows/ci.yml` | push / pull request to `main` | runs tests on Node 22 and 24 |
| `.github/workflows/deploy.yml` | push to `main` or manual run | test → build → deploy to GitHub Pages |

## One-time setup for deploy
Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Try it
1. Push to `main` → open the **Actions** tab → watch CI turn green.
2. Break a test (e.g. change `'B'` to `'A'` in `test/grades.test.js`) → push → see the red ✗.
3. Fix it → push → green again, and the site is redeployed.
