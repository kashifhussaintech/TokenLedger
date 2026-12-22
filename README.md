# TokenLedger

TokenLedger is a workload planner for engineers and founders who want to understand LLM API costs. This first preview lets you write, edit and clear a local draft. Calculation, AI extraction, public reports and email are pending.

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
