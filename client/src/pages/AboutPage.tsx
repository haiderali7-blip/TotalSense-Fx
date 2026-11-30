import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { EditorialImage } from "../components/EditorialImage";
import aboutResearchStudio from "../assets/images/about_research_studio_1795975852299.jpg";

const PRINCIPLES = [
  {
    index: "01",
    title: "Objectivity Over Market Noise",
    body: "Financial commentary is full of hyperbole and reactive narratives. TotalSense FX strips away sensationalism to isolate verifiable monetary policy, economic releases, and positioning shifts.",
  },
  {
    index: "02",
    title: "Pair-Relative Context",
    body: "A single headline rarely affects currencies symmetrically. Our analytical framework evaluates every catalyst relative to both base and quote currencies.",
  },
  {
    index: "03",
    title: "Clarity Under Time Pressure",
    body: "Active sessions move quickly. Every report follows a consistent seven-part structure so traders can scan conditions, key levels, and 24-hour risks without friction.",
  },
];

export function AboutPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Product Feedback");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError("");

    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      setFormError("Please enter your name.");
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setFormError("Please include at least 10 characters in your message.");
      return;
    }

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#074738]">About TotalSense FX</p>
            <h1 className="mt-3 text-[clamp(2rem,3.5vw,3rem)] font-bold leading-tight tracking-tight text-slate-950 [text-wrap:balance]">
              Institutional-grade sentiment clarity for independent and desk Forex traders.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              TotalSense FX is an AI-powered sentiment analysis platform designed to give Forex
              traders a definitive edge. By scanning millions of real-time data points—from breaking
              financial news to social market chatter—TotalSense FX decodes global market
              psychology, turning noise into actionable insights so you can anticipate currency
              movements before they happen.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            <EditorialImage
              src={aboutResearchStudio}
              alt="Modern quantitative finance research studio with natural daylight"
              title="TotalSense FX Research Methodology"
              className="aspect-video w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl [text-wrap:balance]">
            Analytical principles behind every report.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <article key={item.index} className="rounded-xl border border-slate-200 bg-white p-7">
              <p className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                {item.index}. Principle
              </p>
              <h3 className="mt-3 text-lg font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Contact / Inquiry Form + Direct CTA */}
      <section className="border-t border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 [text-wrap:balance]">
                Connect with the TotalSense FX team.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Have questions about API integration, pair coverage, or custom institutional
                workflows? Send a note or jump straight into the live terminal.
              </p>

              <div className="mt-8">
                <Link
                  to="/app"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#074738] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#05362a]"
                >
                  <span>Open Analysis Terminal</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 rounded-xl border border-slate-200 bg-slate-50/50 p-7"
              >
                {submitted && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                  >
                    <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#074738]" aria-hidden="true" />
                    <span>
                      Inquiry recorded. Thank you for reaching out to the TotalSense FX team.
                    </span>
                  </div>
                )}

                {formError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 outline-none transition-colors focus:border-[#074738]"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="trader@example.com"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 outline-none transition-colors focus:border-[#074738]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-800">
                    Inquiry Type
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 outline-none transition-colors focus:border-[#074738]"
                  >
                    <option value="Product Feedback">Product Feedback</option>
                    <option value="API & Integration">API & Integration</option>
                    <option value="Institutional Desk">Institutional Desk</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your workflow requirements or question..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-950 outline-none transition-colors focus:border-[#074738]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#074738] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#05362a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#074738]"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
