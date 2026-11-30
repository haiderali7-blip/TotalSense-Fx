import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              to="/"
              className="text-base font-bold tracking-tight text-slate-950 whitespace-nowrap"
            >
              TotalSense FX
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              AI-powered Forex sentiment intelligence turning real-time financial news,
              central bank transcripts, and market chatter into structured currency analysis.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4 text-sm text-slate-600">
            <Link to="/" className="whitespace-nowrap hover:text-slate-950 transition-colors">
              Home
            </Link>
            <Link to="/features" className="whitespace-nowrap hover:text-slate-950 transition-colors">
              Features
            </Link>
            <Link to="/docs" className="whitespace-nowrap hover:text-slate-950 transition-colors">
              Documents
            </Link>
            <Link to="/about" className="whitespace-nowrap hover:text-slate-950 transition-colors">
              About
            </Link>
            <Link to="/app" className="whitespace-nowrap font-medium text-[#074738] hover:text-[#05362a] transition-colors">
              Open Terminal
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} TotalSense FX. All rights reserved.</p>
          <p>Informational market research only. Not financial or investment advice.</p>
        </div>
      </div>
    </footer>
  );
}
