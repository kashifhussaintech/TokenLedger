import { z } from "zod";
export const tasks = [
  "Chat",
  "Classification / extraction",
  "Summarisation",
  "Code generation",
  "RAG / Q&A",
  "Agentic / multi-step",
];
export const quality = [
  "Cheapest that works",
  "Good enough",
  "Must stay frontier",
];
type Rate = [string, number, number, string, number?, number?, boolean?];
const rates: Rate[] = [
  ["OpenAI · GPT-6.3 Astra", 8, 40, "333333", 0.4, 10, true],
  ["OpenAI · GPT-6.2 Sol", 2, 10, "323222", 0.1, 2.5, true],
  ["OpenAI · GPT-6.1 Terra", 1, 5, "222222", 0.05, 1.25, true],
  ["OpenAI · GPT-6 Luna", 0.1, 0.5, "121110", 0.01, 0.125, true],
  ["Anthropic · Claude Fable 5.2", 8, 40, "333333", 0.2, 10, true],
  ["Anthropic · Claude Sonnet 5.6", 2, 10, "222322", 0.1, 2.5, true],
  ["Anthropic · Claude Haiku 5.5", 0.1, 0.5, "121110", 0.01, 0.125, true],
  ["Google · Gemini Carbon", 4, 20, "333333", 0.2, undefined, true],
  ["Google · Gemini Neon", 3, 15, "222222", 0.15, undefined, true],
  ["Google · Gemini Hydrogen", 1.5, 7.5, "122111", 0.075, undefined, true],
  ["Mistral · Large 4", 0.7, 2.1, "222222", 0.07, undefined, true],
  ["Mistral · Small 4", 0.15, 0.6, "122111", undefined, undefined, true],
  ["Mistral · Ministral 3B", 0.1, 0.1, "111000", undefined, undefined, true],
  ["DeepSeek · V4 Pro (peak)", 1.32, 3.96, "222322", 0.044],
  ["DeepSeek · Flash (peak)", 0.3, 1.2, "122111", 0.006],
  ["Groq · GPT OSS 120B", 0.33, 0.71, "222222", undefined, undefined, true],
  ["Groq · Qwen3.8 27B (preview)", 0.8, 4, "122211"],
  ["Groq · GPT OSS 20B", 0.17, 0.36, "121111", undefined, undefined, true],
];
export const models = rates.map(
  ([name, input, output, tiers, read, write, batch], id) => ({
    id,
    name,
    input,
    output,
    tiers,
    read,
    write,
    batch,
  }),
);
const int = (max: number, min = 0) => z.number().int().min(min).max(max);
export const schema = z
  .object({
    model: int(models.length - 1),
    requests: int(1e9, 1),
    input: int(32000, 1),
    output: int(8000),
    task: int(5),
    quality: int(3, 1),
    prefix: int(100),
    batch: int(100),
    easy: int(100),
  })
  .strict();
export const lines = z.array(schema).min(1).max(8);
export type Line = z.infer<typeof schema>;
export const sample: Line = {
  model: 0,
  requests: 40000,
  input: 800,
  output: 150,
  task: 0,
  quality: 2,
  prefix: 50,
  batch: 0,
  easy: 0,
};
export const checked = "2026-12-23";
export const sources: Record<string, string> = {
  OpenAI: "https://developers.openai.com/api/docs/pricing/",
  Anthropic: "https://platform.claude.com/docs/en/about-claude/pricing",
  Google: "https://ai.google.dev/gemini-api/docs/pricing",
  "Mistral Large": "https://docs.mistral.ai/models/mistral-large-4-0",
  "Mistral Small": "https://docs.mistral.ai/models/mistral-small-4-0-26-03",
  Ministral: "https://docs.mistral.ai/models/ministral-3-3b-25-12",
  DeepSeek: "https://api-docs.deepseek.com/quick_start/pricing",
  Groq: "https://console.groq.com/docs/models",
  "Groq Batch": "https://console.groq.com/docs/batch",
  "Mistral Batch": "https://docs.mistral.ai/capabilities/batch",
};
export function source(id: number) {
  const provider = models[id].name.split(" · ")[0];
  return sources[
    (
      { 10: "Mistral Large", 11: "Mistral Small", 12: "Ministral" } as Record<
        number,
        string
      >
    )[id] ?? provider
  ];
}
type Model = (typeof models)[number];
function listCost(l: Line, m: Model) {
  return ((m.input * l.input + m.output * l.output) * l.requests) / 1e6;
}
// Partition the calls. A cache hit, a batch discount and a commitment
// are competing prices on the same token, never additive percentages.
function segment(l: Line, m: Model, share: number) {
  const base = listCost(l, m) * share;
  const count = l.requests * share;
  const prefix = Math.floor((l.input * l.prefix) / 100);
  const read = m.read ?? m.input;
  const write = m.write ?? m.input;
  const cachePerCall =
    prefix >= 4096
      ? (Math.max(0, m.input - 0.9 * read - 0.1 * write) * prefix) / 1e6
      : 0;
  const maxDelay = m.batch ? l.batch / 100 : 0;
  function partition(delay: number) {
    const residual = count * (1 - delay);
    const cache = residual >= 10 - 1e-9 ? cachePerCall * residual : 0;
    const batch = base * delay * 0.5;
    const extra = Math.max(0, base * (1 - delay) * 0.2 - cache);
    return { cache, batch, extra };
  }
  const options = [partition(0), partition(maxDelay)];
  // Preserve the ten-call reuse threshold when a partial batch is better.
  if (count > 10) options.push(partition(Math.min(maxDelay, 1 - 10 / count)));
  return options.sort((a, b) => b.cache + b.batch - (a.cache + a.batch))[0];
}
export function estimate(raw: Line) {
  const l = schema.parse(raw);
  const original = models[l.model];
  const current = listCost(l, original);
  const eligible = models.filter((m) => Number(m.tiers[l.task]) >= l.quality);
  const small = models
    .filter((m) => Number(m.tiers[l.task]) >= 1)
    .sort((a, b) => listCost(l, a) - listCost(l, b))[0];
  function plan(m: Model, split = 0) {
    const base = listCost(l, m);
    const routing = split * (base - listCost(l, small));
    const primary = segment(l, m, 1 - split);
    const easy = segment(l, small, split);
    const changes = [
      current - base,
      routing,
      primary.cache + easy.cache,
      primary.batch + easy.batch,
    ];
    const total = Math.max(0, base - routing - changes[2] - changes[3]);
    const extra = primary.extra + easy.extra;
    return { m, total, changes, routing, extra, committed: total - extra };
  }
  const alternatives = eligible.map((m) => plan(m));
  const candidates = [...alternatives];
  if (
    l.easy > 0 &&
    l.quality !== 3 &&
    eligible.includes(original) &&
    listCost(l, small) < current
  )
    candidates.push(plan(original, l.easy / 100));
  const best = candidates.sort(
    (a, b) =>
      a.total - b.total || Number(b.m === original) - Number(a.m === original),
  )[0];
  const options = [
    best,
    ...alternatives
      .filter((x) => x.m !== best.m)
      .sort((a, b) => a.total - b.total),
  ]
    .slice(0, 3)
    .map((x) => ({
      ...x.m,
      cost: listCost(l, x.m),
      estimated: x.total,
      tier: x.m.tiers[l.task],
    }));
  return { ...best, saved: current - best.total, current, options, small };
}
export function summary(data: Line[]) {
  const rows = lines.parse(data).map(estimate);
  const current = rows.reduce((a, r) => a + r.current, 0);
  const total = rows.reduce((a, r) => a + r.total, 0);
  return {
    rows,
    current,
    total,
    saved: current - total,
    annual: (current - total) * 12,
    commit: rows.reduce((a, r) => a + r.committed, 0),
    changes: rows[0].changes.map((_, i) =>
      rows.reduce((a, r) => a + r.changes[i], 0),
    ),
  };
}
export function encode(data: Line[]) {
  return btoa(JSON.stringify(lines.parse(data).map((l) => Object.values(l))))
    .replaceAll("=", "")
    .replaceAll("/", "_")
    .replaceAll("+", "-");
}
export function decode(data: string) {
  if (data.length > 1400) throw Error();
  const rows: unknown = JSON.parse(
    atob(data.replaceAll("_", "/").replaceAll("-", "+")),
  );
  return lines.parse(
    z
      .array(z.array(z.number()).length(9))
      .max(8)
      .parse(rows)
      .map((row) =>
        Object.fromEntries(
          Object.keys(schema.shape).map((key, i) => [key, row[i]]),
        ),
      ),
  );
}
