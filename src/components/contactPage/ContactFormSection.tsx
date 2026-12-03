import React, { useState } from "react";
import { ArrowRight, Calculator, Check, CheckCircle2, Clock, Copy, Info, Mail, Send } from "lucide-react";
import type { Page } from "../../types";

interface ContactFormSectionProps {
  go?: (p: Page) => void;
}

const topics = [
  "General Question",
  "Calculation Feedback",
  "Rule Suggestion",
  "Educator Support",
];

export function ContactFormSection({ go }: ContactFormSectionProps) {
  const [selectedTopic, setSelectedTopic] = useState(topics[0]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText("hello@sigfiglab.com");
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      }
    } catch {
      // Clipboard API fallback
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const handleReset = () => {
    setSent(false);
    setMessage("");
  };

  return (
    <section className="bg-white px-4 py-8 sm:px-6 lg:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-start gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10">
          {/* Left Column: Direct Support & Tips */}
          <div className="space-y-5">
            {/* Workspace Visual + Direct Email */}
            <div className="overflow-hidden rounded-3xl border border-[#dce5ed] bg-white shadow-[0_8px_28px_rgba(16,46,80,0.05)]">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#eaf3fc]">
                <img
                  src="/images/about-contact.jpg"
                  alt="SigFigLab support workspace"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf5fc] text-[#174f84]">
                      <Mail size={18} />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#607184]">
                        Direct Email
                      </p>
                      <h2 className="text-base font-bold text-[#0a2b4b]">
                        Reach Our Team
                      </h2>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#607184]">
                  For inquiries, bug reports, or classroom resource requests,
                  write directly to:
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#dce5ed] bg-[#f8fbfe] px-3.5 py-2.5">
                  <a
                    href="mailto:hello@sigfiglab.com"
                    className="font-mono text-xs sm:text-sm font-semibold text-[#174f84] hover:underline"
                  >
                    hello@sigfiglab.com
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-[#102e50] transition hover:bg-[#edf5fc]"
                  >
                    {copiedEmail ? (
                      <Check size={12} className="text-[#159765]" />
                    ) : (
                      <Copy size={12} className="text-slate-400" />
                    )}
                    <span>{copiedEmail ? "Copied!" : "Copy"}</span>
                  </button>
                </div>

                {/* <div className="mt-4 flex items-center gap-2 text-xs text-[#607184]">
                  <Clock size={14} className="text-[#2f75bd]" />
                  <span>We review messages Monday–Friday within 24 hours.</span>
                </div> */}
              </div>
            </div>

            {/* Reporting Checklist */}
            <div className="rounded-3xl border border-blue-100 bg-[#f8fbfe] p-6 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e2f0fc] text-[#174f84]">
                  <Info size={16} />
                </span>
                <h3 className="text-sm font-bold text-[#0a2b4b]">
                  Tips for Calculation Questions
                </h3>
              </div>

              <ul className="mt-3.5 space-y-2.5 text-xs sm:text-sm text-[#607184]">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f75bd]" />
                  <span>Include the exact numbers or scientific notation entered.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f75bd]" />
                  <span>Mention which mode you used (SigFig, Count, Round, Calculate, or Scientific).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2f75bd]" />
                  <span>Share your expected textbook convention if applicable.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Modern Interactive Form */}
          <div className="rounded-3xl border border-[#dce5ed] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_12px_36px_rgba(16,46,80,0.06)]">
            {sent ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#c6f0d3] bg-[#effaf3] text-[#159765]">
                  <CheckCircle2 size={32} />
                </div>

                <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#0a2b4b]">
                  Message Sent Successfully!
                </h2>

                <p className="mx-auto mt-2.5 max-w-md text-xs sm:text-sm leading-relaxed text-[#607184]">
                  Thank you{firstName ? `, ${firstName}` : ""}. We&apos;ve
                  received your{" "}
                  <strong className="font-semibold text-[#102e50]">
                    {selectedTopic}
                  </strong>{" "}
                  inquiry and will get back to you shortly.
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-xl border border-[#cfdce7] bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#102e50] transition hover:bg-[#f4f8fc]"
                  >
                    Send Another Message
                  </button>

                  {go && (
                    <button
                      type="button"
                      onClick={() => go("home")}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#174f84] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#0d3c6a]"
                    >
                      <Calculator size={15} />
                      <span>Back to Calculator</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0a2b4b]">
                    Send Us a Message
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#607184]">
                    Select a topic and fill out the form below.
                  </p>
                </div>

                {/* Topic Selector Chips */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#607184] mb-2">
                    Topic
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {topics.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                          selectedTopic === topic
                            ? "border-[#174f84] bg-[#174f84] text-white shadow-2xs"
                            : "border-[#dce5ed] bg-[#f8fbfe] text-[#102e50] hover:border-blue-200 hover:bg-[#edf5fc]"
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name Grid */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-first-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#607184]"
                    >
                      First Name
                    </label>
                    <input
                      id="contact-first-name"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Alex"
                      required
                      className="w-full rounded-xl border border-[#cfdce7] bg-[#f8fbfe] px-4 py-3 text-sm text-[#0a2b4b] outline-none transition focus:border-[#2f75bd] focus:bg-white focus:ring-4 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-last-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#607184]"
                    >
                      Last Name
                    </label>
                    <input
                      id="contact-last-name"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Morgan"
                      required
                      className="w-full rounded-xl border border-[#cfdce7] bg-[#f8fbfe] px-4 py-3 text-sm text-[#0a2b4b] outline-none transition focus:border-[#2f75bd] focus:bg-white focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#607184]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    required
                    className="w-full rounded-xl border border-[#cfdce7] bg-[#f8fbfe] px-4 py-3 text-sm text-[#0a2b4b] outline-none transition focus:border-[#2f75bd] focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#607184]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your question, calculation feedback, or suggestion..."
                    required
                    className="min-h-36 w-full resize-y rounded-xl border border-[#cfdce7] bg-[#f8fbfe] p-4 text-sm text-[#0a2b4b] outline-none transition focus:border-[#2f75bd] focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a] hover:-translate-y-0.5 hover:shadow-md"
                >
                  <Send size={16} />
                  <span>Send Message</span>
                  <ArrowRight size={15} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
