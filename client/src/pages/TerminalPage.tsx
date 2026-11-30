import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { VscRunAll } from "react-icons/vsc";
import { FiCheck, FiCopy } from "react-icons/fi";
import { SAMPLE_PROMPTS } from "../data/sampleReports";

interface AnalysisReport {
  [key: string]: string;
}

const FIELD_LABELS: Record<string, string> = {
  target_asset: "Target Asset",
  overview: "Overview",
  market_conditions: "Market Conditions",
  Technical_analysis: "Technical Analysis",
  market_scenarios: "Market Scenarios",
  next24hours: "Next 24 Hours",
  bottomLine: "Bottom Line",
};

export function TerminalPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [promptInput, setPromptInput] = useState(() => searchParams.get("prompt") ?? "");
  const [lastQuery, setLastQuery] = useState("");
  const [analysisReport, setAnalysisReport] = useState<AnalysisReport>({});
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const autorunDoneRef = useRef(false);

  const runAnalysis = useCallback(async (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;

    if (trimmed.length > 255) {
      setErrorMsg("Prompt must be 255 characters or fewer.");
      return;
    }

    setIsLoading(true);
    setErrorMsg("");
    setAnalysisReport({});
    setLastQuery(trimmed);

    try {
      const response = await axios.post("https://totalsense-fx.onrender.com/api/v1/chat/", { prompt: trimmed });
      const report = response.data?.analyzed_report;
      if (report && typeof report === "object") {
        setAnalysisReport(report);
      } else {
        setErrorMsg("Unexpected response format received from analysis service.");
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const message =
          (err.response?.data as { error?: string } | undefined)?.error ||
          err.message ||
          "Unable to complete analysis request.";
        setErrorMsg(message);
      } else {
        setErrorMsg("Unable to complete analysis request.");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const urlPrompt = searchParams.get("prompt");
    const autorun = searchParams.get("autorun") === "1";

    if (urlPrompt && autorun && !autorunDoneRef.current) {
      autorunDoneRef.current = true;
      setPromptInput(urlPrompt);
      void runAnalysis(urlPrompt);
      setSearchParams({}, { replace: true });
    }
  }, [runAnalysis, searchParams, setSearchParams]);

  function handleSubmit() {
    if (!promptInput.trim() || isLoading) return;
    const query = promptInput;
    setPromptInput("");
    void runAnalysis(query);
  }

  function handlePresetClick(presetPrompt: string) {
    if (isLoading) return;
    setPromptInput("");
    void runAnalysis(presetPrompt);
  }

  async function handleCopyReport() {
    const keys = Object.keys(analysisReport);
    if (keys.length === 0) return;

    const text = keys
      .map((key) => `${FIELD_LABELS[key] ?? key}:\n${analysisReport[key]}`)
      .join("\n\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const reportKeys = Object.keys(analysisReport);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:py-12">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Main Terminal Workspace */}
        <div className="lg:col-span-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              TotalSense FX Terminal
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Turning global market noise into actionable Forex intelligence.
            </p>
          </div>

          {/* Search Command Input */}
          <div className="rounded-xl border border-slate-300 bg-white p-4 shadow-xs transition-colors focus-within:border-[#074738]">
            <label htmlFor="prompt" className="sr-only">
              Analyze any Forex instrument or prompt
            </label>
            <input
              id="prompt"
              type="text"
              maxLength={255}
              value={promptInput}
              onChange={(e) => setPromptInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSubmit();
                }
              }}
              placeholder="analyze any instrument (e.g. Analyze EUR/USD)"
              className="w-full border-0 bg-transparent px-2 py-2 text-base text-slate-950 placeholder:text-slate-400 focus:outline-none"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {promptInput.length}/255 chars
              </span>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={isLoading || !promptInput.trim()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-slate-950 px-5 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#074738] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074738]"
              >
                <span>{isLoading ? "Analyzing..." : "Run Ctrl"}</span>
                <VscRunAll className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Quick prompts:</span>
            {SAMPLE_PROMPTS.map((item) => (
              <button
                key={item.id}
                type="button"
                disabled={isLoading}
                onClick={() => handlePresetClick(item.prompt)}
                className="min-h-[34px] rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 whitespace-nowrap transition-colors hover:border-[#074738] hover:text-[#074738] disabled:opacity-50"
              >
                {item.prompt}
              </button>
            ))}
          </div>

          {/* Report Output Terminal */}
          <div className="mt-6 overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-3 w-3 rounded-full bg-rose-400/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                {lastQuery && (
                  <span className="truncate font-mono text-xs text-slate-400 max-w-[260px] sm:max-w-md">
                    {lastQuery}
                  </span>
                )}
              </div>

              {reportKeys.length > 0 && (
                <button
                  type="button"
                  onClick={handleCopyReport}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-slate-700 px-3 py-1 text-xs font-medium text-slate-300 whitespace-nowrap transition-colors hover:border-slate-500 hover:text-white"
                >
                  {copied ? (
                    <>
                      <FiCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Report</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="min-h-[420px] max-h-[640px] overflow-y-auto p-6">
              {isLoading && (
                <div className="space-y-3 py-8">
                  <p className="font-mono text-sm text-emerald-300">
                    Scanning macro headlines, central bank posture, and currency pair sentiment...
                  </p>
                  <p className="text-xs text-slate-400">
                    Building your seven-part structured report.
                  </p>
                </div>
              )}

              {!isLoading && errorMsg && (
                <div
                  role="alert"
                  className="rounded-lg border border-rose-500/40 bg-rose-950/50 p-4 text-sm text-rose-200"
                >
                  <p className="font-semibold text-rose-100">Analysis Error</p>
                  <p className="mt-1">{errorMsg}</p>
                </div>
              )}

              {!isLoading && !errorMsg && reportKeys.length === 0 && (
                <div className="py-12 text-center">
                  <p className="font-mono text-sm text-slate-300">
                    Ready for currency pair or macro query.
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    Enter a prompt above or select a quick prompt to generate a live sentiment report.
                  </p>
                </div>
              )}

              {!isLoading && reportKeys.length > 0 && (
                <div className="space-y-6">
                  {reportKeys.map((key) => (
                    <section key={key} className="border-b border-slate-800/80 pb-5 last:border-b-0 last:pb-0">
                      <h2 className="inline-block rounded-md bg-slate-800 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-300">
                        {FIELD_LABELS[key] ?? key}
                      </h2>
                      <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-slate-200">
                        {analysisReport[key]}
                      </p>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Guidance Rail */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-semibold text-slate-950">About TotalSense FX</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              TotalSense FX is an AI-powered sentiment analysis platform designed to give Forex
              traders a definitive edge by scanning real-time news, policy transcripts, and market
              chatter to decode global market psychology.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-semibold text-slate-950">How to Use</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              TotalSense FX understands commands like{" "}
              <span className="font-mono text-xs text-slate-900">
                &ldquo;scan for bullish setups&rdquo;
              </span>{" "}
              or{" "}
              <span className="font-mono text-xs text-slate-900">
                &ldquo;analyze EUR/USD&rdquo;
              </span>{" "}
              and delivers comprehensive structured analysis in seconds.
            </p>
            <div className="mt-4 border-t border-slate-100 pt-4">
              <Link
                to="/docs"
                className="text-xs font-medium text-[#074738] underline underline-offset-4 hover:text-[#05362a]"
              >
                View full prompt &amp; schema documentation
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
