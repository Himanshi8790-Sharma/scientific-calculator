// import React, { useState } from "react";
// import {
//   ArrowRight,
//   Calculator,
//   Check,
//   CheckCircle2,
//   Clock,
//   Copy,
//   Info,
//   Mail,
//   Send,
// } from "lucide-react";
// import type { Page } from "../../types";

// interface ContactFormSectionProps {
//   go?: (p: Page) => void;
// }

// const topics = [
//   "General Question",
//   "Calculation Feedback",
//   "Rule Suggestion",
//   "Educator Support",
// ];

// export function ContactFormSection({ go }: ContactFormSectionProps) {
//   const [selectedTopic, setSelectedTopic] = useState(topics[0]);
//   const [firstName, setFirstName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");
//   const [sent, setSent] = useState(false);
//   const [copiedEmail, setCopiedEmail] = useState(false);

//   const handleCopyEmail = async () => {
//     try {
//       if (navigator.clipboard) {
//         await navigator.clipboard.writeText("hello@sigfiglab.com");
//         setCopiedEmail(true);
//         setTimeout(() => setCopiedEmail(false), 2000);
//       }
//     } catch {
//       // Clipboard API fallback
//     }
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     setSent(true);
//   };

//   const handleReset = () => {
//     setSent(false);
//     setMessage("");
//   };

//   return (
//     <section className="bg-white px-4 py-8 sm:px-6 lg:py-12">
//       <div className="mx-auto max-w-6xl">
//         <div className="grid items-start gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10">
//           {/* Left Column: Direct Support & Tips */}
//           <div className="space-y-5">
//             {/* Workspace Visual + Direct Email */}
//             <div className="overflow-hidden rounded-3xl border border-[#dce5ed] bg-white shadow-[0_8px_28px_rgba(16,46,80,0.05)]">
//               <div className="aspect-[16/9] w-full overflow-hidden bg-[#eaf3fc]">
//                 <img
//                   src="/images/about-contact.jpg"
//                   alt="SigFigLab support workspace"
//                   className="h-full w-full object-cover"
//                   loading="lazy"
//                 />
//               </div>

//               <div className="p-6">
//                 <div className="flex items-center justify-between gap-2">
//                   <div className="flex items-center gap-2.5">
//                     <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf5fc] text-[#174f84]">
//                       <Mail size={18} />
//                     </span>
//                     <div>
//                       <p className="text-[11px] font-semibold uppercase tracking-wider text-[#607184]">
//                         Direct Email
//                       </p>
//                       <h2 className="text-base font-bold text-[#0a2b4b]">
//                         Reach Our Team
//                       </h2>
//                     </div>
//                   </div>
//                 </div>

//                 <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#607184]">
//                   For inquiries, bug reports, or classroom resource requests,
//                   write directly to:
//                 </p>

//                 <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#dce5ed] bg-[#f8fbfe] px-3.5 py-2.5">
//                   <a
//                     href="mailto:hello@sigfiglab.com"
//                     className="font-mono text-xs sm:text-sm font-semibold text-[#174f84] hover:underline"
//                   >
//                     hello@sigfiglab.com
//                   </a>
//                   <button
//                     type="button"
//                     onClick={handleCopyEmail}
//                     className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-[#102e50] transition hover:bg-[#edf5fc]"
//                   >
//                     {copiedEmail ? (
//                       <Check size={12} className="text-[#159765]" />
//                     ) : (
//                       <Copy size={12} className="text-slate-400" />
//                     )}
//                     <span>{copiedEmail ? "Copied!" : "Copy"}</span>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Column: Modern Interactive Form */}
//           <div className="rounded-3xl border border-[#dce5ed] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_12px_36px_rgba(16,46,80,0.06)]">
//             {sent ? (
//               <div className="py-10 text-center">
//                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#c6f0d3] bg-[#effaf3] text-[#159765]">
//                   <CheckCircle2 size={32} />
//                 </div>

//                 <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#0a2b4b]">
//                   Message Sent Successfully!
//                 </h2>

//                 <p className="mx-auto mt-2.5 max-w-md text-xs sm:text-sm leading-relaxed text-[#607184]">
//                   Thank you{firstName ? `, ${firstName}` : ""}. We&apos;ve
//                   received your{" "}
//                   <strong className="font-semibold text-[#102e50]">
//                     {selectedTopic}
//                   </strong>{" "}
//                   inquiry and will get back to you shortly.
//                 </p>

//                 <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
//                   <button
//                     type="button"
//                     onClick={handleReset}
//                     className="rounded-xl border border-[#cfdce7] bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#102e50] transition hover:bg-[#f4f8fc]"
//                   >
//                     Send Another Message
//                   </button>

//                   {go && (
//                     <button
//                       type="button"
//                       onClick={() => go("home")}
//                       className="inline-flex items-center gap-2 rounded-xl bg-[#174f84] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#0d3c6a]"
//                     >
//                       <Calculator size={15} />
//                       <span>Back to Calculator</span>
//                     </button>
//                   )}
//                 </div>
//               </div>
//             ) : (
//               <form onSubmit={handleSubmit} className="space-y-5">
//                 <div>
//                   <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0a2b4b]">
//                     Send Us a Message
//                   </h2>
//                   <p className="mt-1 text-xs sm:text-sm text-[#607184]">
//                     Select a topic and fill out the form below.
//                   </p>
//                 </div>

//                 {/* Name Grid */}
//                 <div className="grid gap-4 sm:grid-cols-2">
//                   <div>
//                     <label
//                       htmlFor="contact-first-name"
//                       className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#607184]"
//                     >
//                       First Name
//                     </label>
//                     <input
//                       id="contact-first-name"
//                       type="text"
//                       value={firstName}
//                       onChange={(e) => setFirstName(e.target.value)}
//                       placeholder="Alex"
//                       required
//                       className="w-full rounded-xl border border-[#cfdce7] bg-[#f8fbfe] px-4 py-3 text-sm text-[#0a2b4b] outline-none transition focus:border-[#2f75bd] focus:bg-white focus:ring-4 focus:ring-blue-100"
//                     />
//                   </div>

//                   <div>
//                     <label
//                       htmlFor="contact-last-name"
//                       className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#607184]"
//                     >
//                       Last Name
//                     </label>
//                     <input
//                       id="contact-last-name"
//                       type="text"
//                       value={lastName}
//                       onChange={(e) => setLastName(e.target.value)}
//                       placeholder="Morgan"
//                       required
//                       className="w-full rounded-xl border border-[#cfdce7] bg-[#f8fbfe] px-4 py-3 text-sm text-[#0a2b4b] outline-none transition focus:border-[#2f75bd] focus:bg-white focus:ring-4 focus:ring-blue-100"
//                     />
//                   </div>
//                 </div>

//                 {/* Email */}
//                 <div>
//                   <label
//                     htmlFor="contact-email"
//                     className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#607184]"
//                   >
//                     Email Address
//                   </label>
//                   <input
//                     id="contact-email"
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="alex@example.com"
//                     required
//                     className="w-full rounded-xl border border-[#cfdce7] bg-[#f8fbfe] px-4 py-3 text-sm text-[#0a2b4b] outline-none transition focus:border-[#2f75bd] focus:bg-white focus:ring-4 focus:ring-blue-100"
//                   />
//                 </div>

//                 {/* Message */}
//                 <div>
//                   <label
//                     htmlFor="contact-message"
//                     className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#607184]"
//                   >
//                     Message
//                   </label>
//                   <textarea
//                     id="contact-message"
//                     value={message}
//                     onChange={(e) => setMessage(e.target.value)}
//                     placeholder="Share your question, calculation feedback, or suggestion..."
//                     required
//                     className="min-h-36 w-full resize-y rounded-xl border border-[#cfdce7] bg-[#f8fbfe] p-4 text-sm text-[#0a2b4b] outline-none transition focus:border-[#2f75bd] focus:bg-white focus:ring-4 focus:ring-blue-100"
//                   />
//                 </div>

//                 <button
//                   type="submit"
//                   className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition hover:bg-[#0d3c6a] hover:-translate-y-0.5 hover:shadow-md"
//                 >
//                   <Send size={16} />
//                   <span>Send Message</span>
//                   <ArrowRight size={15} />
//                 </button>
//               </form>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import React, { useState } from "react";
import {
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
  Headphones,
} from "lucide-react";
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
      await navigator.clipboard.writeText("hello@sigfiglab.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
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

  const labelClass =
    "mb-2 block text-sm font-bold text-[#102e50]";

  const inputClass =
    "w-full rounded-xl border border-[#dce5ed] bg-[#f8fbfe] px-4 py-3 text-sm text-[#0a2b4b] placeholder:text-[#9aaaba] outline-none transition-all duration-200 focus:border-[#2f75bd] focus:bg-white focus:ring-4 focus:ring-blue-100";

  return (
    <section className="bg-white px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-6xl">

        {/* Equal Height Grid */}
        <div className="grid items-stretch gap-5 lg:grid-cols-2 lg:gap-7">

          {/* LEFT DARK PANEL */}
          <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a2b4b] via-[#103c63] to-[#174f84] p-6 text-white shadow-[0_12px_35px_rgba(10,43,75,0.13)] sm:p-8 lg:p-9">

            {/* Background Decoration */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-60 w-60 rounded-full bg-[#2f75bd]/20 blur-3xl" />

            <div className="relative flex flex-1 flex-col">

              {/* Top Icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-blue-100">
                <Headphones size={26} />
              </div>

              {/* Heading */}
              <h2 className="mt-7 text-2xl font-bold leading-tight sm:text-3xl">
                Let's Start a
                <span className="block text-[#8dc5ff]">
                  Conversation.
                </span>
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-7 text-blue-100/80">
                Have a question or something to share? We're here to
                listen, help, and make your SigFigLab experience better.
              </p>

              {/* Support Items */}
              <div className="mt-8 space-y-5">

                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#9bcfff]">
                    <MessageCircle size={20} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">
                      Questions & Support
                    </h3>
                    <p className="mt-1 text-xs text-blue-100/70">
                      Get help with your queries.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#9bcfff]">
                    <Sparkles size={20} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white">
                      Ideas & Feedback
                    </h3>
                    <p className="mt-1 text-xs text-blue-100/70">
                      Your ideas help us improve.
                    </p>
                  </div>
                </div>

              </div>

              {/* Email Card */}
              <div className="mt-auto pt-9">

                <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">

                  <div className="flex items-center gap-2">
                    <Mail size={17} className="text-[#9bcfff]" />
                    <span className="text-sm font-bold text-white">
                      Email Us Directly
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">

                    <a
                      href="mailto:hello@sigfiglab.com"
                      className="break-all text-sm font-semibold text-blue-100 hover:text-white hover:underline"
                    >
                      hello@sigfiglab.com
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                    >
                      {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                      {copiedEmail ? "Copied!" : "Copy"}
                    </button>

                  </div>
                </div>

                <p className="mt-5 text-xs text-blue-100/60">
                  <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  We're always happy to hear from you.
                </p>

              </div>
            </div>
          </div>

          {/* RIGHT FORM PANEL */}
          <div className="flex h-full flex-col rounded-2xl border border-[#dce5ed] bg-white p-5 shadow-[0_10px_35px_rgba(16,46,80,0.05)] sm:p-7 lg:p-8">

            {sent ? (

              <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#c6f0d3] bg-[#effaf3] text-[#159765]">
                  <CheckCircle2 size={32} />
                </div>

                <h2 className="mt-5 text-2xl font-bold text-[#0a2b4b]">
                  Message Sent Successfully!
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#607184]">
                  Thank you{firstName ? `, ${firstName}` : ""}.
                  We've received your{" "}
                  <strong className="font-bold text-[#102e50]">
                    {selectedTopic}
                  </strong>{" "}
                  inquiry.
                </p>

                <div className="mt-7 flex flex-wrap justify-center gap-3">

                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-xl border border-[#dce5ed] px-5 py-2.5 text-sm font-bold text-[#102e50] transition hover:bg-[#f4f8fc]"
                  >
                    Send Another Message
                  </button>

                  {go && (
                    <button
                      type="button"
                      onClick={() => go("home")}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#174f84] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0d3c6a]"
                    >
                      <Calculator size={16} />
                      Back to Calculator
                    </button>
                  )}

                </div>
              </div>

            ) : (

              <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-5">

                {/* Form Heading */}
                <div className="border-b border-[#edf1f5] pb-4">
                  <h2 className="text-xl font-bold tracking-tight text-[#0a2b4b] sm:text-2xl">
                    Send Us a Message
                  </h2>

                  <p className="mt-1.5 text-sm text-[#7890a8]">
                    Fill out the form and we'll be happy to help.
                  </p>
                </div>

                {/* Name */}
                <div className="grid gap-4 sm:grid-cols-2">

                  <div>
                    <label htmlFor="contact-first-name" className={labelClass}>
                      First Name <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="contact-first-name"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Enter first name"
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-last-name" className={labelClass}>
                      Last Name <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="contact-last-name"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Enter last name"
                      required
                      className={inputClass}
                    />
                  </div>

                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email Address <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className={inputClass}
                  />
                </div>

                {/* Topic */}
                <div>
                  <label htmlFor="contact-topic" className={labelClass}>
                    What Can We Help You With?
                  </label>

                  <select
                    id="contact-topic"
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                    className={`${inputClass} cursor-pointer`}
                  >
                    {topics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-1 flex-col">
                  <label htmlFor="contact-message" className={labelClass}>
                    Your Message <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how we can help you..."
                    required
                    className={`${inputClass} min-h-32 flex-1 resize-y`}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#174f84] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0d3c6a] hover:shadow-md focus:outline-none focus:ring-4 focus:ring-blue-100"
                >
                  <Send size={16} />
                  Send Message
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

              </form>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}