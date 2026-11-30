export interface SamplePromptItem {
  id: string;
  category: "Pair Analysis" | "Setup Scan" | "Macro Event";
  prompt: string;
  summary: string;
  sentimentScore: string;
  impact: "Low" | "Medium" | "High";
  preview: {
    target_asset: string;
    overview: string;
    market_conditions: string;
    Technical_analysis: string;
    market_scenarios: string;
    next24hours: string;
    bottomLine: string;
  };
}

export const SAMPLE_PROMPTS: SamplePromptItem[] = [
  {
    id: "eur-usd",
    category: "Pair Analysis",
    prompt: "Analyze EUR/USD",
    summary: "Evaluate Federal Reserve vs. ECB rate expectations and intraday positioning.",
    sentimentScore: "-0.38",
    impact: "High",
    preview: {
      target_asset: "EUR/USD",
      overview:
        "Sentiment Score: -0.38 (Moderately Bearish) | Impact Level: High. Recent US yield firming relative to German Bunds continues to weigh on EUR/USD upside attempts while European industrial prints remain soft.",
      market_conditions:
        "Dollar liquidity stays supported ahead of upcoming US inflation releases, keeping European credit spreads watched closely across London and New York overlap hours.",
      Technical_analysis:
        "Price action remains capped beneath short-term moving average resistance with liquidity resting just below prior weekly swing lows.",
      market_scenarios:
        "Bullish invalidation requires a sustained four-hour close above recent range highs; bearish continuation accelerates on hawkish Fed commentary.",
      next24hours:
        "Expect range compression through Asian hours followed by directional expansion during London-NY macro releases.",
      bottomLine:
        "Relative US yield advantage keeps EUR/USD tilted mildly bearish unless Eurozone data surprises sharply to the upside.",
    },
  },
  {
    id: "bullish-scan",
    category: "Setup Scan",
    prompt: "Scan for bullish setups",
    summary: "Identify currency pairs showing positive macro-sentiment divergence.",
    sentimentScore: "+0.62",
    impact: "Medium",
    preview: {
      target_asset: "AUD/JPY & USD/CHF",
      overview:
        "Sentiment Score: +0.62 (Bullish Bias) | Impact Level: Medium. Risk-sensitive carry crosses show constructive sentiment alignment supported by stable equity breadth and steady commodity demand.",
      market_conditions:
        "Low realized volatility in sovereign bond markets is encouraging selective carry accumulation against low-yielding funding currencies.",
      Technical_analysis:
        "Higher lows across daily structures align with steady momentum breakouts above multi-session consolidation bands.",
      market_scenarios:
        "Continuation holds while cross-asset volatility indices stay subdued; rapid risk-off headlines remain the primary invalidation trigger.",
      next24hours:
        "Watch Tokyo open bond auction flows and European equity sentiment for confirmation of carry follow-through.",
      bottomLine:
        "Constructive risk tone favors selective long carry pairs provided global equity volatility remains contained.",
    },
  },
  {
    id: "usd-jpy-boj",
    category: "Macro Event",
    prompt: "USD/JPY Bank of Japan policy outlook",
    summary: "Assess BoJ wage-inflation rhetoric against US Treasury yield spreads.",
    sentimentScore: "+0.24",
    impact: "High",
    preview: {
      target_asset: "USD/JPY",
      overview:
        "Sentiment Score: +0.24 (Cautiously Bullish) | Impact Level: High. Market chatter balances steady US-Japan yield differentials against heightened official verbal caution near key psychological levels.",
      market_conditions:
        "Options markets reflect elevated hedging demand for abrupt downside spikes while spot flows remain anchored to 10-year Treasury yields.",
      Technical_analysis:
        "Momentum sits near upper trend channels with tighter intraday ranges indicating hesitation ahead of central bank speeches.",
      market_scenarios:
        "Hawkish BoJ normalization signals could trigger swift yen short-covering; steady US yields preserve gradual upside drift.",
      next24hours:
        "Monitor Japanese Ministry of Finance commentary during Tokyo morning and US Treasury auction demand later in New York.",
      bottomLine:
        "Yield spreads support USD/JPY, though policy intervention sensitivity caps aggressive upside chasing.",
    },
  },
  {
    id: "gbp-usd",
    category: "Pair Analysis",
    prompt: "GBP/USD Bank of England sentiment",
    summary: "Track UK services inflation chatter and BoE Monetary Policy Committee splits.",
    sentimentScore: "+0.18",
    impact: "Medium",
    preview: {
      target_asset: "GBP/USD",
      overview:
        "Sentiment Score: +0.18 (Mildly Bullish) | Impact Level: Medium. Sticky UK services wage commentary keeps BoE rate-cut pricing more cautious than peer European central banks.",
      market_conditions:
        "Gilt yields offer modest relative support, though broad USD directional flows still dictate multi-day impulse moves.",
      Technical_analysis:
        "Pair trades inside a balanced ascending channel with buyers defending mid-range pivot support.",
      market_scenarios:
        "Softer UK labor metrics would compress sterling carry; resilient domestic prints preserve gradual upside pressure.",
      next24hours:
        "Focus rests on London session BoE policymaker remarks and US secondary labor indicators.",
      bottomLine:
        "Cautious BoE easing expectations lend mild support to GBP/USD within a USD-driven macro backdrop.",
    },
  },
];
