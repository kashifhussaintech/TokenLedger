"use client";
import { useState, useEffect } from "react";
import {
  models,
  tasks,
  quality,
  sample,
  lines,
  summary,
  encode,
  type Line,
} from "../lib/engine";
import Results from "./results";
const fields = {
  requests: "Requests / month",
  input: "Input tokens / call",
  output: "Output tokens / call",
  prefix: "Shared prefix %",
  batch: "Can wait 24h %",
  easy: "Easy calls %",
};
const key = "tl-usage-2";
export default function Draft() {
  const [rows, set] = useState<Line[]>([sample]),
    [text, write] = useState(""),
    [report, show] = useState<Line[]>(),
    [msg, note] = useState(""),
    [link, url] = useState(""),
    [response, say] = useState("");
  useEffect(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        const v = JSON.parse(saved);
        set(lines.parse(v.rows));
        write(v.text);
        note("Draft restored");
      }
    } catch {
      note("Use the manual form below.");
    }
  }, []);
  function save(next: Line[], value = text, message = "Saved on this device") {
    set(next);
    write(value);
    show(undefined);
    say("");
    url("");
    try {
      localStorage.setItem(key, JSON.stringify({ rows: next, text: value }));
      note(message);
    } catch {
      note("Storage unavailable");
    }
  }
  async function extract() {
    note("Reading description…");
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        body: JSON.stringify({ text }),
      });
      if (!res.ok) throw Error();
      save(
        lines.parse(await res.json()),
        text,
        "AI suggestions · all fields are estimates. Review each before calculating.",
      );
    } catch {
      note(
        "AI unavailable or limit reached. Enter the details manually below.",
      );
    }
  }
  const result = report && summary(report);
  return (
    <>
      <section id="draft">
        <label htmlFor="usage">Describe your workload</label>
        <textarea
          id="usage"
          maxLength={2000}
          rows={3}
          value={text}
          placeholder="Example: 40,000 support chats a month, 800 input tokens and 150 output tokens each."
          onChange={(e) => save(rows, e.target.value)}
        />
        <div className="actions">
          {process.env.NEXT_PUBLIC_STATIC === "1" ? (
            <small>Manual mode · AI and email require the hosted server.</small>
          ) : (
            <button onClick={extract} disabled={!text.trim()}>
              Extract with AI
            </button>
          )}
          <button
            onClick={() =>
              save(
                [
                  sample,
                  {
                    ...sample,
                    requests: 200000,
                    task: 1,
                    batch: 100,
                    model: 5,
                  },
                ],
                "40,000 support chats and 200,000 nightly classifications.",
                "Example loaded · review the assumptions below.",
              )
            }
          >
            Try an example ↗
          </button>
          <button
            onClick={() => {
              save([sample], "", "Draft cleared");
              try {
                localStorage.removeItem(key);
              } catch {
                note("Storage unavailable");
              }
            }}
          >
            Clear draft
          </button>
        </div>
        <small>
          Only Extract sends your description to an AI provider. Omit sensitive
          information.
        </small>
        <p role="status">{msg}</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!lines.safeParse(rows).success) {
              note("Check the input ranges.");
              return;
            }
            show(rows);
            url("");
            setTimeout(
              () => document.getElementById("results")?.scrollIntoView(),
              50,
            );
          }}
        >
          {rows.map((row, i) => {
            function patch(change: Partial<Line>) {
              save(rows.map((x, j) => (i === j ? { ...x, ...change } : x)));
            }
            return (
              <article key={i}>
                <div className="actions">
                  <h3>Workload {i + 1}</h3>
                  {rows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => save(rows.filter((_, j) => j !== i))}
                    >
                      Remove
                    </button>
                  )}
                </div>
                <div className="gridform">
                  {(["model", "task", "quality"] as const).map((k, j) => (
                    <label key={k}>
                      {["Provider and model", "Task", "Quality"][j]}
                      <select
                        value={row[k]}
                        onChange={(e) => patch({ [k]: +e.target.value })}
                      >
                        {[models.map((m) => m.name), tasks, quality][j].map(
                          (s, n) => (
                            <option key={n} value={n + (j === 2 ? 1 : 0)}>
                              {s}
                            </option>
                          ),
                        )}
                      </select>
                    </label>
                  ))}
                  {(Object.keys(fields) as (keyof typeof fields)[]).map((k) => (
                    <label key={k}>
                      {fields[k]}
                      <input
                        type="number"
                        required
                        min={["input", "requests"].includes(k) ? 1 : 0}
                        max={
                          (
                            {
                              requests: 1e9,
                              input: 32000,
                              output: 8000,
                            } as Record<string, number>
                          )[k] ?? 100
                        }
                        value={Number.isNaN(row[k]) ? "" : row[k]}
                        onChange={(e) => patch({ [k]: e.target.valueAsNumber })}
                      />
                    </label>
                  ))}
                </div>
              </article>
            );
          })}
          <small>
            Starting values are illustrative. Only route calls you have
            validated on a small model. Frontier quality disables routing.
          </small>
          <div className="actions">
            <button className="primary">Calculate savings →</button>
            <button
              type="button"
              disabled={rows.length >= 8}
              onClick={() => save([...rows, sample])}
            >
              + Add workload
            </button>
          </div>
        </form>
      </section>
      {report && result && (
        <>
          <Results data={report} />
          <section className="follow">
            <button
              onClick={() =>
                url(
                  (process.env.NEXT_PUBLIC_STATIC === "1"
                    ? location.href.split("#")[0] + "#report="
                    : location.origin + "/report/") + encode(report),
                )
              }
            >
              Create public report link ↗
            </button>
            <p>
              Anyone with this link can see usage and savings. Contact details
              and free text are excluded.
            </p>
            {link && (
              <a href={link} style={{ overflowWrap: "anywhere" }}>
                {link}
              </a>
            )}
            {process.env.NEXT_PUBLIC_STATIC !== "1" && (
              <>
                <h2>
                  {result.saved > 1000
                    ? "Request a Meterline call"
                    : result.saved < 50
                      ? "Tell me when prices drop"
                      : "Email my report"}
                </h2>
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const form = Object.fromEntries(
                      new FormData(e.currentTarget),
                    );
                    say("Saving…");
                    try {
                      const res = await fetch("/api/lead", {
                        method: "POST",
                        body: JSON.stringify({ ...form, data: report }),
                      });
                      say(
                        res.ok
                          ? "Confirmation email accepted."
                          : res.status === 502
                            ? "Saved, but email failed. Copy the link above."
                            : "Email unavailable. Copy the report link instead.",
                      );
                    } catch {
                      say("Connection failed. Use the report link.");
                    }
                  }}
                >
                  <div className="gridform">
                    {["email", "company", "role", "spend"].map((n, i) => (
                      <label key={n}>
                        {
                          [
                            "Email",
                            "Company (optional)",
                            "Role (optional)",
                            "Spend band (optional)",
                          ][i]
                        }
                        <input
                          name={n}
                          type={i ? "text" : "email"}
                          maxLength={120}
                          required={!i}
                        />
                      </label>
                    ))}
                  </div>
                  <button className="primary">
                    Send report and register interest
                  </button>
                  <p role="status">{response}</p>
                </form>
              </>
            )}
          </section>
        </>
      )}
    </>
  );
}
