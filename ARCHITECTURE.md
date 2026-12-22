# TokenLedger architecture

## What runs today

Next.js renders the page. A small React component saves the description under tokenledger:draft:v1 in browser storage. Clearing the draft removes that key. The browser sends no workload text to a server. Private browsing, clearing site data or disabling storage can prevent recovery. There is no pricing engine in this phase.

## Planned report flow

```mermaid
flowchart TD
  A[Plain English description] --> B[Server checks limits and reserves budget]
  B --> C[LLM extracts workload lines]
  C --> D[Validate schema and mark guesses]
  D --> E[User reviews fields]
  B -->|Limit reached| F[Manual form]
  C -->|Failure| F
  D -->|Invalid| F
  F --> E
  E --> G[Typed cost engine and dated prices]
  G --> H[Show results and alternatives]
  H --> I[Save public report with allowed fields]
  H --> J[Optional email signup]
  J --> K[Private lead record and email with report link]
  I --> K
```

## Decisions and trade-offs

Next.js keeps server routes and the interface in one TypeScript project, at the cost of a framework build step. Tailwind handles layout and CSS handles the illustration and typography. Local fonts avoid external browser requests. Browser storage avoids accounts but cannot sync drafts across devices. The calculator will be a separate pure module so the browser and server can reproduce the same result. The server must recompute shared totals and expose only approved report fields. Supabase Postgres can store public snapshots separately from restricted contact data. Resend would deliver email after results.

## Spending and latency plan

Keep AI optional. Validate input length, rate-limit both forms per IP, set output limits and enforce a short timeout. Before a provider call, atomically reserve its maximum possible charge against a shared daily budget of $5 using verified tariffs. Reject requests when prices or the ledger are unavailable. Retain the reservation on uncertain failures and reconcile confirmed usage. No automatic retries. Enforce a provider cap when available. Expose the manual editor on every failure.

## At 10,000 reports per day

Serve the page and versioned price catalog through a CDN. Index random report identifiers, cache preview images, queue email with deduplication and monitor peak throughput, extraction failures, spend and report latency. Load-test the budget transaction under bursts before adding replicas. Manual calculation must remain available when the AI allowance runs out.

## Hosting decision

Use a Render Node web service so future extraction and email endpoints can keep credentials on the server. The free instance can sleep after inactivity. Reports and leads will need durable storage outside the service filesystem. The current browser draft is local to each origin and will not transfer from localhost to the deployed domain.

## Implementation update

GitHub Pages serves docs with a client-side report fragment. The Next.js routes support server features when provisioned. Workload arrays contain only validated numeric fields. The report is an estimate recalculated at view time. For AI, reserve five cents per attempt in Postgres with a conditional upsert, limited to 100 per UTC day, no refund, no retry. At the dated Groq GPT OSS 20B rate, even 131,072 input tokens plus 1,500 output tokens cost under the reservation. Revalidate rates before enabling. Both endpoints cap each IP at ten attempts per UTC-aligned hour and bound request bodies to 12 KB. Missing services fail closed.
