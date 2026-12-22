## Day 1 — 2026-12-22
**Hours worked:** Pending confirmation
**Shipped today:** Built a local Next.js preview with TypeScript and Tailwind. The workload draft saves in the browser, survives a refresh and can be cleared. Checked those interactions at 320, 390 and 1280 pixels. Added a Render Blueprint and tested the production commands locally.
**Learned:** The first build failed because the CSS loader looked for the font files inside the app folder. Explicit relative paths fixed the build. Two page tests passed, but checking draft recovery also required a browser.
**Stuck on:** Vercel required sign-in. Switched the deployment plan to Render. Its configuration passed schema validation and the local server returned HTTP 200. Public deployment is still pending.
**Tomorrow:** Verify model prices against official provider pages, record the dates and write a test that catches overlapping savings before adding the other cost calculations.

Day 1 session update. Added the deterministic calculator, manual form, report sharing, optional Groq and Resend routes, CI and a static fallback. The first page test ran before the build produced HTML. Repeating it after the build passed. The browser checked example recovery and public reports at three widths. Render requires sign-in. No live AI or email transaction has been verified.

## Day 2 — 2026-12-23
**Hours worked:** 6 (self-reported session total, no calendar-day split recorded)
**Shipped today:** Updated pricing references, batch eligibility, the commitment comparison and report breakdown. Added ten regression tests and checked the example in both builds.
**Learned:** I learned to check cache reuse after splitting traffic. If I send nine out of ten calls to a batch, the one remaining live call cannot justify a 90% cache hit rate. I also learned to compare the 20% commitment against the recommended plan so I only count the extra savings.
**Stuck on:** Nothing. I did not run into any blockers during this session.
**Tomorrow:** Validate the manual input flow with more real workloads and test failure handling before enabling AI extraction.
