import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { EditorialImage } from "../components/EditorialImage";
import { SAMPLE_PROMPTS } from "../data/sampleReports";
import featuresMacroEngine from "../assets/images/features_macro_engine_1795975853572.jpg";

type CategoryFilter = "All" | "Pair Analysis" | "Setup Scan" | "Macro Event";

const FILTERS: CategoryFilter[] = ["All", "Pair Analysis", "Setup Scan", "Macro Event"];

const ARCHITECTURE_PILLARS = [
  {
    index: "01",
    title: "Multi-Source Sentiment Aggregation",
    description:
      "Continuously evaluates macroeconomic headlines, central bank transcripts, sovereign yield commentary, and high-signal social market chatter to establish prevailing institutional tone.",
    detail: "Filters sensationalism and unverified rumors before scoring.",
  },
  {
    index: "02",
    title: "Pair-Relative Polarity Modeling",
    description:
      "Understands base-versus-quote currency relationships automatically. A hawkish Federal Reserve signal maps directly to dollar strength and corresponding cross-pair pressure.",
    detail: "Supports majors, G10 crosses, and macro commodities like XAU/USD.",
  },
  {
    index: "03",
    title: "Technical & Scenario Alignment",
    description:
      "Connects macro sentiment directly with chart structure—identifying key support/resistance zones, invalidation levels, and conditional bull/bear market scenarios.",
    detail: "Includes dedicated Technical Analysis and Market Scenarios sections.",
  },
  {
    index: "04",
    title: "24-Hour Catalyst Horizon",
    description:
      "Distills upcoming session liquidity windows (Tokyo, London, New York) and scheduled data releases into an actionable next-24-hours briefing and single-sentence bottom line.",
    detail: "Designed for pre-session planning and active intraday execution.",
  },
];

export function FeaturesPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<CategoryFilter>("All");

  const visibleCommands =
    filter === "All"
      ? SAMPLE_PROMPTS
      : SAMPLE_PROMPTS.filter((item) => item.category === filter);

  return (
    <div>
      {/* Page Intro */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#074738]">Platform Capabilities</p>
              <h1 className="mt-3 text-[clamp(2rem,3.5vw,3rem)] font-bold leading-tight tracking-tight text-slate-950 [text-wrap:balance]">
                Structured currency intelligence built for active Forex workflows.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Instead of scrolling fragmented news feeds, TotalSense FX turns plain-language
                queries into standardized seven-part market reports—complete with sentiment scoring
                and volatility impact ratings.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  to="/app"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#074738] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#05362a]"
                >
                  <span>Open Terminal</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/docs"
                  className="inline-flex min-h-[44px] items-center px-2 py-2 text-sm font-medium text-slate-700 whitespace-nowrap underline decoration-slate-300 underline-offset-4 hover:text-slate-950"
                >
                  Inspect Output Schema
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <EditorialImage
                  src={featuresMacroEngine}
                  alt="Financial analyst desk with central bank policy reports and currency charts"
                  title="Macro Policy & Sentiment Modeling"
                  className="h-full w-full object-cover lg:h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Numbered Architecture Breakdown */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
            How the TotalSense FX engine transforms raw text into trade context.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ARCHITECTURE_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7"
            >
              <div>
                <p className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                  {pillar.index}. Engine Module
                </p>
                <h3 className="mt-3 text-xl font-semibold text-slate-950">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
              <p className="mt-6 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                {pillar.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Command Launcher */}
      <section className="border-t border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#074738]">Ready-to-Run Prompts</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
                Launch any analytical workflow directly in the terminal.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
              {FILTERS.map((item) => {
                const active = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074738] ${
                      active
                        ? "bg-white text-slate-950 shadow-xs"
                        : "text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleCommands.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">Sample Score {item.sentimentScore}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.impact} Impact</span>
                  </div>
                  <h3 className="mt-3 font-mono text-base font-semibold text-slate-950">
                    &ldquo;{item.prompt}&rdquo;
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/app?prompt=${encodeURIComponent(item.prompt)}&autorun=1`)
                    }
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-900 whitespace-nowrap transition-colors hover:border-[#074738] hover:text-[#074738] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074738]"
                  >
                    <span>Try in Terminal</span>
                    <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
