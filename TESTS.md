# Phase 1 checks

Run npm run build before npm test. Both Node tests in tests/page.test.mjs read the generated HTML.

- The label test checks that the description field has an associated visible label.
- The preview test checks for the development notice and 2,000-character limit.

These are page tests. Engine and schema tests belong to later phases. Run npm run typecheck separately to check TypeScript.

The optional Python Playwright check in tests/browser.py opens the local production page at 1280, 390 and 320 pixels. It checks horizontal overflow, loading the sample, restoring an edit after refresh and clearing it across another refresh. The workspace run used an external Chromium executable. On Windows, run the production build first, then start the server with npm run start -- -H 127.0.0.1 -p 3177. In a second terminal run the following.

```powershell
py -m pip install playwright
py -m playwright install chromium
py tests/browser.py
```

## Calculator and intake

Run npm test after building with Node 24. tests/engine.test.mjs checks each case below.
- list price
- frontier routing disabled
- batch halves eligible list
- prefix too short
- cache on large prefix
- no double count on replacement, cache and batch
- commit uses eligible plan
- multi-line annualization
- routing can beat replacement
- invalid LLM volume
- LLM invented price disallowed
- reject invalid share
- share round trip
Local production checks passed on December 22. Fifteen tests passed. Live provider calls and Lighthouse are unverified.

## December 23 regression suite

Run npm run build and npm test. The ten additional tests in tests/day2.test.mjs cover the cases below.
- Groq 120B receives the published half price for overnight traffic
- commitment uses the replacement model and preserves the batch portion
- full cache savings beat batch and commitment on the same traffic
- never describe a required quality increase as negative savings on the original list
- retain existing model when two plans tie
- Mistral pricing covers all three catalog entries but excludes unverified preview batch rates
- cache reuse must be feasible after splitting traffic
- the same rules hold for every task, provider and quality floor
- multiple workloads reconcile including commitment
- LLM responses outside the allowed ranges are rejected

All 25 tests passed locally. The combination test iterates 18 models, six tasks and three quality floors. Separate browser checks exercised draft persistence, example calculations and shared report rendering at 1280, 390 and 320 pixels on the Next.js production build. The static version also reproduced the example in a new browser context. No real customer data was used.
