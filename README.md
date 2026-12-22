# TokenLedger

[Live manual calculator](https://kashifhussaintech.github.io/TokenLedger/) · [Screenshot walkthrough video](media/demo.mp4)

TokenLedger helps founders and engineers compare monthly API spending across several workloads. Review request volume, token counts and task quality, then compare alternative models and share an estimate.

![Workload entry](media/1.png)
![Editing inputs](media/2.png)
![Savings report](media/3.png)
![Public estimate](media/4.png)

## Decisions

1. Keep all pricing in TypeScript so an LLM failure cannot change arithmetic.
2. Use small numeric report links to avoid storing contact data in public reports. Links are readable and editable, and rates can change.
3. Separate batch and cache traffic to avoid overstating savings when stacking is uncertain.
4. Require users to choose their easy share because routing quality depends on their evaluation set.
5. Publish a static fallback for reliable access. Only the Next.js service has extraction, lead storage, email and dynamic previews.

## Server setup

Use Node 24. Execute db.sql with a private Postgres owner account. Set DATABASE_URL, IP_SECRET, GROQ_API_KEY, RESEND_API_KEY, FROM_EMAIL and APP_URL in server settings. Render supplies RENDER_EXTERNAL_URL. Use a verified sender and a dedicated API key. Only run behind a trusted proxy that sets the final forwarded address. Never commit credentials.

## Run on Windows

Install Node.js 24 and open PowerShell in the folder containing package.json.

```powershell
npm.cmd ci
npm.cmd run dev -- -H 127.0.0.1
```

Open http://127.0.0.1:3000 and click Try an example. Edit a number, refresh and check the edit remains. Clear the draft and refresh again. Stop with Ctrl+C. This phase needs no API keys.

## Verify a production build

```powershell
npm.cmd run build
npm.cmd run typecheck
npm.cmd test
npm.cmd run start -- -H 127.0.0.1
```

The two page tests read the built HTML, so build first. See TESTS.md. Open the same address for the production preview.

## Deploy on Render

After the tested project is pushed to GitHub, sign into https://dashboard.render.com and choose New, then Blueprint. Connect the repository and select the branch containing render.yaml. Confirm the service uses the free plan before applying. The Blueprint installs locked dependencies with development tools, builds, checks types, runs the page tests and binds Next.js to the assigned port. This phase needs no secrets.

When the service is live, open the assigned URL in a private window and test the example, reload and clear flow. A free service may need about a minute to wake after 15 idle minutes. Check the actual public URL before sharing. See https://render.com/docs/free and https://render.com/docs/deploy-nextjs-app.

## Rebuilding the public calculator

After npm ci and npm run build, run npm run pages to regenerate docs from standalone.tsx. Use Node 24 and run node pricing-doc.mjs to regenerate PRICING_SOURCES.md from the catalog. Only change the checked date after manually comparing each provider rate. The GitHub Pages URL uses the docs folder on main. The public report recalculates its numeric inputs with the latest catalog, so older links can show updated totals.
