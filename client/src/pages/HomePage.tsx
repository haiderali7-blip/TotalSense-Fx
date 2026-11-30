import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { EditorialImage } from "../components/EditorialImage";
import { SAMPLE_PROMPTS } from "../data/sampleReports";
import heroFxDesk from "../assets/images/hero_fx_desk_1795975852032.jpg";

export function HomePage() {
  const navigate = useNavigate();
  const [selectedSampleId, setSelectedSampleId] = useState(SAMPLE_PROMPTS[0].id);
  const activeSample =
    SAMPLE_PROMPTS.find((item) => item.id === selectedSampleId) ?? SAMPLE_PROMPTS[0];

  function handleLaunchWithPrompt(promptText: string) {
    navigate(`/app?prompt=${encodeURIComponent(promptText)}&autorun=1`);
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-slate-500">
                Forex Sentiment Intelligence <span aria-hidden="true">·</span> Real-Time Macro Analysis
              </p>

              <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-slate-950 [text-wrap:balance]">
                Decode global market psychology before currencies move.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                TotalSense FX is an AI-powered sentiment analysis platform designed to give Forex
                traders a definitive edge. By scanning millions of real-time data points—from
                breaking financial news to social market chatter—TotalSense FX turns noise into
                actionable insights so you can anticipate currency movements before they happen.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to="/app"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#074738] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#05362a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074738]"
                >
                  <span>Open Analysis Terminal</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/docs"
                  className="inline-flex min-h-[44px] items-center px-2 py-2 text-sm font-medium text-slate-700 whitespace-nowrap shrink-0 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-950 hover:decoration-slate-900"
                >
                  Read Documentation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <EditorialImage
                  src={heroFxDesk}
                  alt="Minimalist institutional currency trading and macroeconomic research desk"
                  title="TotalSense FX Institutional Research Desk"
                  className="h-full w-full object-cover lg:h-full"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column quantitative specification strip */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/70 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            <div className="p-6">
              <p className="font-mono text-2xl font-semibold tracking-tight text-slate-950 tabular-nums">
                -1.00 to +1.00
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Continuous sentiment scoring scale from extreme bearish to bullish
              </p>
            </div>
            <div className="p-6 sm:border-t sm:border-slate-200 lg:border-t-0">
              <p className="font-mono text-2xl font-semibold tracking-tight text-slate-950 tabular-nums">
                28+ FX Pairs
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Relative pair coverage across G10 majors, crosses, and commodities
              </p>
            </div>
            <div className="p-6 sm:border-t sm:border-slate-200 lg:border-t-0">
              <p className="font-mono text-2xl font-semibold tracking-tight text-slate-950 tabular-nums">
                7 Dimensions
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Structured output from macro overview to next 24-hour scenarios
              </p>
            </div>
            <div className="p-6 sm:border-t sm:border-slate-200 lg:border-t-0">
              <p className="font-mono text-2xl font-semibold tracking-tight text-slate-950 tabular-nums">
                3 Impact Tiers
              </p>
              <p className="mt-1.5 text-sm text-slate-600">
                Low, Medium, and High volatility classification per catalyst
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Asymmetric Bento Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#074738]">Core Capabilities</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
            Built to separate monetary signal from headline noise.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Every query runs through a dedicated FX analytical framework calibrated for central bank
            divergence, relative yield expectations, and liquidity positioning.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <article className="rounded-xl border border-slate-200 bg-white p-7 md:col-span-2">
            <p className="font-mono text-xs font-medium text-slate-500 tabular-nums">
              01. Sentiment Scoring Engine
            </p>
            <h3 className="mt-3 text-xl font-semibold text-slate-950">
              Calibrated directional conviction across news and market chatter
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
              Disregards sensationalist commentary and isolates concrete macro catalysts. Each asset
              analysis assigns an objective sentiment score between -1.00 and +1.00 paired with an
              explicit volatility impact rating so traders know both direction and magnitude.
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-7 md:col-span-1">
            <p className="font-mono text-xs font-medium text-slate-500 tabular-nums">
              02. Pair Relativity
            </p>
            <h3 className="mt-3 text-xl font-semibold text-slate-950">
              Base vs. quote polarity
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Currencies trade in pairs. Hawkish US dollar catalysts automatically map to bearish
              pressure on EUR/USD and upside pressure on USD/JPY.
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-7 md:col-span-1">
            <p className="font-mono text-xs font-medium text-slate-500 tabular-nums">
              03. Policy & Flow Context
            </p>
            <h3 className="mt-3 text-xl font-semibold text-slate-950">
              Central bank transcript focus
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Synthesizes rate-path pricing, inflation expectations, and geopolitical risk shifts
              into plain-English macro narratives.
            </p>
          </article>

          <article className="rounded-xl border border-slate-200 bg-white p-7 md:col-span-2">
            <p className="font-mono text-xs font-medium text-slate-500 tabular-nums">
              04. Seven-Part Intelligence Report
            </p>
            <h3 className="mt-3 text-xl font-semibold text-slate-950">
              From technical structure to a 24-hour execution outlook in one query
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
              Ask for any currency pair or broad market scan—such as &ldquo;analyze EUR/USD&rdquo;
              or &ldquo;scan for bullish setups&rdquo;—and receive structured sections covering
              Overview, Market Conditions, Technical Analysis, Market Scenarios, Next 24 Hours, and
              a concise Bottom Line.
            </p>
          </article>
        </div>
      </section>

      {/* Interactive Report Preview (Claim-to-Proof Adjacent) */}
      <section className="border-y border-slate-200 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#074738]">Interactive Preview</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
                Inspect a live-format intelligence report before launching the tool.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
              {SAMPLE_PROMPTS.slice(0, 3).map((sample) => {
                const active = sample.id === activeSample.id;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => setSelectedSampleId(sample.id)}
                    className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074738] ${
                      active
                        ? "bg-white text-slate-950 shadow-xs"
                        : "text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    {sample.prompt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 text-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 px-6 py-4">
              <div className="flex items-center gap-3 font-mono text-xs text-slate-400">
                <span>Prompt: &ldquo;{activeSample.prompt}&rdquo;</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Score: {activeSample.sentimentScore}</span>
                <span aria-hidden="true">·</span>
                <span>Impact: {activeSample.impact}</span>
              </div>

              <button
                type="button"
                onClick={() => handleLaunchWithPrompt(activeSample.prompt)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#074738] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#095a47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Run Live in Terminal</span>
                <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 divide-y divide-slate-800 md:grid-cols-2 md:divide-y-0 md:divide-x">
              <div className="space-y-5 p-6">
                <div>
                  <p className="font-mono text-xs text-slate-400">target_asset</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-white">
                    {activeSample.preview.target_asset}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-400">overview</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {activeSample.preview.overview}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-400">market_conditions</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {activeSample.preview.market_conditions}
                  </p>
                </div>
              </div>

              <div className="space-y-5 p-6">
                <div>
                  <p className="font-mono text-xs text-slate-400">Technical_analysis</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {activeSample.preview.Technical_analysis}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-400">next24hours</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    {activeSample.preview.next24hours}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-400">bottomLine</p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-emerald-300">
                    {activeSample.preview.bottomLine}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Conversion Block */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
              Start analyzing any currency pair in seconds.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Open the TotalSense FX terminal to run custom prompts, inspect market scenarios, or
              review the command guide in our documentation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/app"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#074738] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#05362a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074738]"
            >
              <span>Launch Analysis Terminal</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/features"
              className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074738]"
            >
              Explore Features
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
