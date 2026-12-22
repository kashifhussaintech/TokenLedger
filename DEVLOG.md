# Development notes

## 2026-12-22

Initialized a Next.js project with strict TypeScript, React, Tailwind and local variable fonts. The CSS loader interpreted the initial font URLs as paths under app. Changing them to explicit relative paths fixed the production build. Starting Next without a host failed while enumerating network interfaces in the workspace. Binding to 127.0.0.1 worked and the production page returned HTTP 200.

The production build, TypeScript check and both page tests passed locally. No GitHub Actions run yet.

The environment's Chromium launcher pointed at a missing binary. A separate Chromium installation in the QA workspace allowed browser checks on the production server at 1280, 390 and 320 pixels. The same interactions passed in a standalone HTML preview. Vercel declined the temporary deployment and requested sign-in.

Switched the deployment plan to Render after the Vercel sign-in prompt. Checked render.yaml against https://render.com/schema/render.yaml.json. In a separate clean copy, npm ci --include=dev, the production build, type checking and both page tests passed. Started the production service with PORT=3281 and a 0.0.0.0 binding. A local GET / returned HTTP 200. Remote deployment is pending.
The calculator and anonymous reports now run in the Pages build. Next.js additionally handles dynamic images and optional integrations. Local production report and image routes passed smoke checks.

## 2026-12-23 (IST)

Rechecked provider rates. Found missing batch coverage for Groq GPT OSS and Mistral. The original commitment comparison used the old bill even when a cheaper replacement was recommended. Added regression cases before revising the engine. A tie test originally chose a model with a cheaper eligible competitor, so the final fixture uses two equal-cost economy models. The calculator now evaluates separate routing segments, protects the reuse threshold and reports incremental commitment savings. Added reproducible Pages packaging and rate-card export scripts. The local build, type checks, lint and 25 automated tests passed. Verified the local production report image returned HTTP 200.
