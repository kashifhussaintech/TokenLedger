import {
  summary,
  tasks,
  models,
  checked,
  source,
  sources,
  type Line,
} from "../lib/engine";
const usd = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: Math.abs(n) < 1 ? 5 : 2,
  });
const labels = ["Model change", "Easy routing", "Cache", "Batch"];
function difference(amount: number) {
  return amount < 0
    ? usd(-amount) + " more per month"
    : amount === 0
      ? "No cost change"
      : usd(amount) + " saved per month";
}
export default function Results({ data }: { data: Line[] }) {
  const r = summary(data);
  const max = Math.max(...r.changes.map(Math.abs), 0.00001);
  return (
    <section id="results">
      <p className="tag">TOKENLEDGER / MONTHLY ESTIMATE</p>
      <h2>
        {r.saved < 0
          ? "Quality upgrade required"
          : r.saved < 50
            ? "Limited savings at this volume"
            : "Your savings report"}
      </h2>
      <div className="numbers">
        {[
          "Current",
          "Optimised",
          r.saved < 0 ? "Monthly increase" : "Monthly savings",
          r.saved < 0 ? "Annual increase" : "Annual savings",
        ].map((s, i) => (
          <div key={s}>
            {s}
            <strong>
              {usd(
                [r.current, r.total, Math.abs(r.saved), Math.abs(r.annual)][i],
              )}
            </strong>
          </div>
        ))}
      </div>
      {r.saved < 0 && (
        <p>
          Meeting your selected quality floor costs more. Review the individual
          workloads below.
        </p>
      )}
      <h3>What changes your bill</h3>
      {r.changes.map((v, i) => (
        <div key={i} className="bar">
          <b>{labels[i]}</b>
          <div>
            <div
              style={{
                width: (Math.abs(v) / max) * 100 + "%",
                background: v < 0 ? "#b04a17" : "#26815c",
              }}
            />
          </div>
          {usd(v)}
        </div>
      ))}
      <aside className="offer">
        <h3>With a Meterline commitment</h3>
        <p>
          <b>{usd(r.commit)}/month</b> · {usd(Math.max(0, r.total - r.commit))}{" "}
          extra savings on the recommended plan.
        </p>
        <small>
          Fictional 20% discount on list rates. We keep cheaper batch or cache
          prices and never apply both discounts to the same usage.
        </small>
      </aside>
      {r.rows.map((row, i) => (
        <article key={i}>
          <h3>
            {i + 1}. {tasks[data[i].task]} ·{" "}
            {data[i].requests.toLocaleString("en-US")} requests
          </h3>
          <small>
            {data[i].input} in / {data[i].output} out per request ·{" "}
            {data[i].prefix}% shared prefix · {data[i].batch}% delayable ·{" "}
            {data[i].easy}% easy
          </small>
          <p>
            <a href={source(data[i].model)}>{models[data[i].model].name}</a> (
            {usd(row.current)}) →{" "}
            <b>
              {row.m.name} ({usd(row.total)})
            </b>
          </p>
          <p>
            {difference(row.saved)}.{" "}
            {row.routing
              ? `Route the validated easy share (${data[i].easy}%) to ${row.small.name}. Keep the rest on the original model.`
              : `This is the lowest eligible estimate for the specified token mix${row.changes[2] ? " with repeated prefix reuse" : ""}${row.changes[3] ? " with delayed processing" : ""}.`}
          </p>
          <details>
            <summary>Compare three options and pricing sources</summary>
            {row.options.map((m) => (
              <div key={m.id} className="option">
                <a href={source(m.id)}>{m.name} ↗</a>
                <p>
                  List {usd(m.cost)} · Estimated {usd(m.estimated)}
                  {row.routing && m.id === row.m.id ? " including routing" : ""}
                </p>
                <small>
                  Tier {m.tier} ·{" "}
                  {m.tier === "3"
                    ? "Highest quality target, premium cost"
                    : m.tier === "2"
                      ? "Balanced, validate difficult tasks"
                      : "Economy, test edge cases"}{" "}
                  · {usd(m.input)} in / {usd(m.output)} out per million
                </small>
              </div>
            ))}
            <p>
              {labels
                .map((label, j) => label + " " + usd(row.changes[j]))
                .join(" · ")}{" "}
              · Commitment benefit {usd(row.extra)}
            </p>
          </details>
        </article>
      ))}
      <details>
        <summary>Assumptions and rate cards · {checked}</summary>
        <p>
          USD per million text tokens, short context. DeepSeek uses peak rates.
          Tiers are estimates. Validate accuracy and latency before switching.
        </p>
        <p>
          Easy calls use the same token lengths and batch eligibility as the
          full workload. The cache scenario assumes a 90% hit rate on prefixes
          of at least 4,096 tokens across ten or more calls per segment. Check
          actual reuse windows and fees. Batch completion times can vary.
        </p>
        <div className="actions">
          {Object.entries(sources).map(([label, url]) => (
            <a key={label} href={url}>
              {label} ↗
            </a>
          ))}
        </div>
      </details>
    </section>
  );
}
