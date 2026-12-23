# Eng4Kor Browser Testing

## Purpose

This repository uses Playwright with Chromium to check the deployed Eng4Kor website. Tests run against the public site after a successful GitHub Pages deployment.

## Environment

- Repository: `eng4kor/eng4kor.github.io`
- Production URL: `https://eng4kor.com`
- Browser: Chromium (Desktop Chrome profile)
- Tests: `tests/e2e/`
- Configuration: `playwright.config.js`
- CI workflow: `.github/workflows/playwright.yml`

## Run locally

1. Install Node.js 24 or a compatible current LTS release.
2. Open a terminal in the repository root.
3. Run `npm install` and `npx playwright install chromium`.
4. Run `npm run test:e2e`.

Set `ENG4KOR_BASE_URL` to test another deployment.

## Initial regression coverage

- Homepage title, main headline, and primary Start learning link.
- Learning Roadmap page and its four learning stages.
- Homepage Speaking & Conversation card navigation and destination content.

These checks reflect Eng4Kor's current information architecture. Add coverage for real learner interactions as those features become available; do not copy tests from other sites without verifying that the behavior exists here.

## CI behavior

The browser workflow starts after `Deploy Eng4Kor documentation` completes successfully on `main`. It checks out the exact deployed source revision, installs Chromium, waits for the production site, and runs tests against `https://eng4kor.com`. Manual runs are available on `main`.

Playwright reports, traces, screenshots, and videos are uploaded when generated and retained for 14 days.

## Verified production baseline

- Validation date: 2026-12-24 (Korea Standard Time)
- Deployed source commit: `00b4e784047490bb7dc411487d58992ee50779fe`
- Deployment workflow run: [`51402771592`](https://github.com/eng4kor/eng4kor.github.io/actions/runs/51402771592) — successful
- Playwright workflow run: [`51402954711`](https://github.com/eng4kor/eng4kor.github.io/actions/runs/51402954711) — successful
- Browser: Chromium
- Result: **3 passed (1.5s)**

The verified checks cover the homepage and primary learning entry point, all four Learning Roadmap stages, and navigation to the Speaking & Conversation page.

## Failure investigation

1. Identify the failing test and assertion in the Actions log.
2. Inspect the uploaded report and trace.
3. Determine whether the cause is a site defect, deployment/cache timing, or an incorrect test assumption.
4. Fix the root cause. Do not weaken meaningful assertions just to pass.
5. Rerun deployment and browser tests, then record the verified result here.

## Shared testing principles

- Validate the real deployed website, not only a local build.
- Keep site-specific URLs, selectors, content, and workflows in this repository.
- Reuse the general Playwright structure, not another site's assumptions.
- Keep test infrastructure changes separate from unrelated content or design changes.
