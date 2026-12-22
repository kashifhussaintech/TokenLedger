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
