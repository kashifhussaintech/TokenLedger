## Day 1 — 2026-12-22
**Hours worked:** Pending confirmation
**Shipped today:** Built a local Next.js preview with TypeScript and Tailwind. The workload draft saves in the browser, survives a refresh and can be cleared. Checked those interactions at 320, 390 and 1280 pixels. Added a Render Blueprint and tested the production commands locally.
**Learned:** The first build failed because the CSS loader looked for the font files inside the app folder. Explicit relative paths fixed the build. Two page tests passed, but checking draft recovery also required a browser.
**Stuck on:** Vercel required sign-in. Switched the deployment plan to Render. Its configuration passed schema validation and the local server returned HTTP 200. Public deployment is still pending.
**Tomorrow:** Verify model prices against official provider pages, record the dates and write a test that catches overlapping savings before adding the other cost calculations.

Day 1 session update. Added the deterministic calculator, manual form, report sharing, optional Groq and Resend routes, CI and a static fallback. The first page test ran before the build produced HTML. Repeating it after the build passed. The browser checked example recovery and public reports at three widths. Render requires sign-in. No live AI or email transaction has been verified.
