# TokenLedger architecture

## What runs today

The public Pages calculator saves reviewed numeric workload lines and the description under tl-usage-2 in browser storage. Clear draft removes the key. The static calculator and fragment reports run locally. In a configured Next.js deployment, extraction sends the description only on request and email sends numeric inputs with contact fields.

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

## Calculation order

Filter by the task-specific quality floor, then price each viable model. Compare that with keeping the original model and routing the explicitly validated easy fraction. A frontier requirement disables that split. Delay and prefix shares apply equally to both segments because the input contains no overlap data. The two segments have separate reuse counts.

For each segment, compare all synchronous processing, the maximum delayable share, and a smaller batch that preserves ten calls for caching. A cached prefix uses 90% reads and 10% writes or ordinary input. Below ten calls or 4,096 shared tokens the estimate assumes no cache benefit. The model change, routing, caching and batch savings reconcile to the ordinary bill. Prices are rounded only for display.

A separate commitment scenario considers the recommended mix. For synchronous usage it takes the better of the existing cache saving and 20% of list, then subtracts only the incremental benefit. Batch calls keep their 50% discount. This assumes Meterline can contract the synchronous share independently. No actual provider contract is implied.
