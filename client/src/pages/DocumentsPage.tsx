import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiCheck, FiCopy } from "react-icons/fi";
import { SAMPLE_PROMPTS } from "../data/sampleReports";

type DocSection = "quickstart" | "commands" | "schema" | "api";

const DOC_TABS: Array<{ id: DocSection; label: string }> = [
  { id: "quickstart", label: "Quickstart Guide" },
  { id: "commands", label: "Prompt Commands" },
  { id: "schema", label: "Report Schema" },
  { id: "api", label: "REST API Reference" },
];

const SCHEMA_FIELDS = [
  {
    field: "target_asset",
    type: "string",
    description: "Resolved currency pair, cross, or asset basket evaluated by the engine.",
  },
  {
    field: "overview",
    type: "string",
    description:
      "Executive synthesis including the Sentiment Score (-1.00 to +1.00) and Volatility Impact Level (Low, Medium, High).",
  },
  {
    field: "market_conditions",
    type: "string",
    description:
      "Current macroeconomic backdrop, central bank rate expectations, sovereign bond yields, and cross-asset liquidity tone.",
  },
  {
    field: "Technical_analysis",
    type: "string",
    description:
      "Key structural levels, trend alignment, momentum posture, and institutional liquidity zones.",
  },
  {
    field: "market_scenarios",
    type: "string",
    description:
      "Conditional bullish continuation and bearish invalidation scenarios tied to upcoming triggers.",
  },
  {
    field: "next24hours",
    type: "string",
    description:
      "Session-by-session outlook covering upcoming economic calendar releases and expected volatility windows.",
  },
  {
    field: "bottomLine",
    type: "string",
    description: "One-sentence summary distilling the net directional bias and primary risk.",
  },
];

const CURL_SNIPPET = `curl -X POST /api/v1/chat/ \\
  -H "Content-Type: application/json" \\
  -d '{"prompt": "Analyze EUR/USD"}'`;

export function DocumentsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<DocSection>("quickstart");
  const [copiedCurl, setCopiedCurl] = useState(false);

  async function handleCopyCurl() {
    try {
      await navigator.clipboard.writeText(CURL_SNIPPET);
      setCopiedCurl(true);
      window.setTimeout(() => setCopiedCurl(false), 1800);
    } catch {
      setCopiedCurl(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
      <div className="border-b border-slate-200 pb-8">
        <p className="text-sm font-medium text-[#074738]">Documentation</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl [text-wrap:balance]">
          Guides, prompt syntax, and API reference.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          Everything needed to query the TotalSense FX sentiment engine, interpret scoring metrics,
          and integrate structured reports into your trading workflow.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Navigation */}
        <aside className="lg:col-span-3">
          <nav aria-label="Documentation sections" className="flex flex-wrap gap-2 lg:flex-col">
            {DOC_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex min-h-[42px] items-center rounded-lg px-4 py-2 text-left text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074738] ${
                    active
                      ? "bg-[#074738] text-white"
                      : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:text-slate-950"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 hidden rounded-xl border border-slate-200 bg-white p-5 lg:block">
            <p className="text-sm font-semibold text-slate-950">Interactive Terminal</p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Test any documented prompt live in the TotalSense FX workspace.
            </p>
            <Link
              to="/app"
              className="mt-4 inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white whitespace-nowrap transition-colors hover:bg-slate-800"
            >
              <span>Open Terminal</span>
              <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>

        {/* Right Article Pane */}
        <div className="lg:col-span-9">
          {activeTab === "quickstart" && (
            <article className="space-y-8 rounded-xl border border-slate-200 bg-white p-7 sm:p-10">
              <div>
                <h2 className="text-2xl font-bold text-slate-950">Quickstart Guide</h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  TotalSense FX accepts concise natural-language Forex queries up to 255 characters
                  and returns a seven-part structured intelligence report.
                </p>
              </div>

              <div className="space-y-5 border-t border-slate-200 pt-6">
                <div>
                  <h3 className="text-base font-semibold text-slate-950">
                    1. Open the Analysis Terminal
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Navigate to the{" "}
                    <Link to="/app" className="font-medium text-[#074738] underline underline-offset-4">
                      Analysis Terminal
                    </Link>{" "}
                    from any page on the website. Enter a currency pair, central bank topic, or
                    setup scan into the command input.
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-950">
                    2. Submit with Run Ctrl or Enter
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Click <span className="font-medium text-slate-900">Run Ctrl</span> or press{" "}
                    <span className="font-mono text-xs">Enter</span>. The backend evaluates
                    macroeconomic posture, relative pair polarity, and volatility risk.
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-950">
                    3. Interpret Score & Impact
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Scores span from <span className="font-mono tabular-nums">-1.00</span>{" "}
                    (Extremely Bearish) to <span className="font-mono tabular-nums">+1.00</span>{" "}
                    (Extremely Bullish), where <span className="font-mono tabular-nums">0.00</span>{" "}
                    indicates balanced neutral tone. Impact levels (Low, Medium, High) indicate
                    expected short-term volatility around active catalysts.
                  </p>
                </div>
              </div>
            </article>
          )}

          {activeTab === "commands" && (
            <article className="space-y-6 rounded-xl border border-slate-200 bg-white p-7 sm:p-10">
              <div>
                <h2 className="text-2xl font-bold text-slate-950">Prompt Commands</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Combine a currency pair or asset class with a clear analytical focus. Select any
                  command below to run it immediately in the terminal.
                </p>
              </div>

              <div className="divide-y divide-slate-200 border-t border-slate-200">
                {SAMPLE_PROMPTS.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-xs text-slate-500">{item.category}</p>
                      <p className="mt-1 font-mono text-sm font-semibold text-slate-950">
                        {item.prompt}
                      </p>
                      <p className="mt-1 text-sm text-slate-600">{item.summary}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/app?prompt=${encodeURIComponent(item.prompt)}&autorun=1`)
                      }
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-900 whitespace-nowrap shrink-0 transition-colors hover:border-[#074738] hover:text-[#074738]"
                    >
                      <span>Run in Terminal</span>
                      <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </article>
          )}

          {activeTab === "schema" && (
            <article className="space-y-6 rounded-xl border border-slate-200 bg-white p-7 sm:p-10">
              <div>
                <h2 className="text-2xl font-bold text-slate-950">Report Schema</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Every analysis response returns a flat JSON object inside{" "}
                  <span className="font-mono text-xs text-slate-900">analyzed_report</span>{" "}
                  containing seven standardized fields.
                </p>
              </div>

              <div className="overflow-x-auto border-t border-slate-200 pt-4">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                      <th className="py-3 pr-4">Field</th>
                      <th className="py-3 pr-4">Type</th>
                      <th className="py-3">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {SCHEMA_FIELDS.map((row) => (
                      <tr key={row.field}>
                        <td className="py-3.5 pr-4 align-top font-mono text-xs font-semibold text-slate-950">
                          {row.field}
                        </td>
                        <td className="py-3.5 pr-4 align-top font-mono text-xs text-slate-500">
                          {row.type}
                        </td>
                        <td className="py-3.5 align-top text-slate-600">{row.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          )}

          {activeTab === "api" && (
            <article className="space-y-6 rounded-xl border border-slate-200 bg-white p-7 sm:p-10">
              <div>
                <h2 className="text-2xl font-bold text-slate-950">REST API Reference</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Programmatic access to the sentiment engine is exposed at{" "}
                  <span className="font-mono text-xs font-semibold text-slate-900">
                    POST /api/v1/chat/
                  </span>
                  .
                </p>
              </div>

              <div className="space-y-4 border-t border-slate-200 pt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-950">Example Request (cURL)</h3>
                  <button
                    type="button"
                    onClick={handleCopyCurl}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    {copiedCurl ? (
                      <>
                        <FiCheck className="h-3.5 w-3.5 text-[#074738]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <FiCopy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
                  <code>{CURL_SNIPPET}</code>
                </pre>

                <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 p-4">
                    <p className="font-mono text-xs font-semibold text-slate-950">200 OK</p>
                    <p className="mt-1 text-xs text-slate-600">
                      Returns <span className="font-mono">{"{ analyzed_report: { ... } }"}</span>{" "}
                      matching the 7-field report schema.
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 p-4">
                    <p className="font-mono text-xs font-semibold text-slate-950">
                      400 Bad Request
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Returned when <span className="font-mono">prompt</span> is empty or exceeds
                      255 characters.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
