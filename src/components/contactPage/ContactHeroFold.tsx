// import React from "react";
// import {
//   Clock3,
//   Mail,
//   MessageSquare,
//   Sparkles,
//   ArrowUpRight,
//   Headphones,
// } from "lucide-react";

// export function ContactHeroFold() {
//   return (
//     <section className="relative overflow-hidden bg-[#f8fbfe] px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
//       {/* Background decoration */}
//       <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#dceaf7]/70" />
//       <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#dceaf7]/70" />
//       <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#eaf3fc]/70 blur-3xl" />

//       <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
//         {/* Left content */}
//         <div className="text-center lg:text-left">
//           <span className="inline-flex items-center gap-2 rounded-full border border-[#dce5ed] bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#185891] shadow-sm">
//             <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#eaf3fc]">
//               <Mail size={13} />
//             </span>
//             Contact & Support
//           </span>

//           <h1 className="mt-6 text-3xl font-bold leading-[1.2] tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-[48px]">
//             Let's Make
//             <span className="block text-[#2f75bd]">
//               Learning Easier.
//             </span>
//           </h1>

//           <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#607184] sm:text-base lg:mx-0">
//             Have a question about significant figures, found something that
//             needs improvement, or have an idea to share? We'd love to hear
//             from you. Get in touch with the SigFigLab team.
//           </p>

//           <div className="mt-7 flex flex-wrap justify-center gap-3 lg:justify-start">
//             <div className="flex items-center gap-2.5 rounded-xl border border-[#dce5ed] bg-white px-4 py-3 shadow-sm">
//               <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#eaf3fc] text-[#185891]">
//                 <Clock3 size={17} />
//               </div>
//               <div className="text-left">
//                 <p className="text-xs font-bold text-[#102e50]">
//                   Quick Response
//                 </p>
//                 <p className="mt-0.5 text-[11px] text-[#7890a8]">
//                   Typically within 24 hours
//                 </p>
//               </div>
//             </div>

//             <div className="flex items-center gap-2.5 rounded-xl border border-[#dce5ed] bg-white px-4 py-3 shadow-sm">
//               <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#eaf3fc] text-[#185891]">
//                 <MessageSquare size={17} />
//               </div>
//               <div className="text-left">
//                 <p className="text-xs font-bold text-[#102e50]">
//                   Helpful Support
//                 </p>
//                 <p className="mt-0.5 text-[11px] text-[#7890a8]">
//                   Questions & feedback
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right visual panel */}
//         <div className="relative mx-auto w-full max-w-md lg:max-w-none">
//           <div className="relative overflow-hidden rounded-[28px] border border-[#dce5ed] bg-white p-5 shadow-[0_20px_60px_rgba(16,46,80,0.09)] sm:p-7">
//             {/* Top bar */}
//             <div className="flex items-center justify-between border-b border-[#edf1f5] pb-4">
//               <div className="flex items-center gap-2.5">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf3fc] text-[#185891]">
//                   <Headphones size={20} />
//                 </div>
//                 <div>
//                   <p className="text-sm font-bold text-[#102e50]">
//                     We're Here to Help
//                   </p>
//                   <p className="mt-0.5 text-xs text-[#8a9aaa]">
//                     SigFigLab Support
//                   </p>
//                 </div>
//               </div>

//               <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1.5 text-[10px] font-semibold text-emerald-700">
//                 <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
//                 Here to help
//               </span>
//             </div>

//             {/* Message card */}
//             <div className="py-7">
//               <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-[#f1f6fb] p-4">
//                 <p className="text-xs font-semibold text-[#185891]">
//                   Hello there!
//                 </p>
//                 <p className="mt-2 text-sm leading-6 text-[#526a80]">
//                   Need help understanding a calculation or have feedback to
//                   share? Send us a message.
//                 </p>
//               </div>

//               <div className="ml-auto mt-4 flex max-w-[85%] items-center gap-2 rounded-2xl rounded-tr-sm bg-[#174f84] p-4 text-white">
//                 <Sparkles size={17} className="shrink-0 text-blue-200" />
//                 <p className="text-xs leading-5 text-blue-50">
//                   Every question helps us make learning better!
//                 </p>
//               </div>
//             </div>

//             {/* Bottom info */}
//             <div className="flex items-center justify-between border-t border-[#edf1f5] pt-4">
//               <div>
//                 <p className="text-xs font-semibold text-[#102e50]">
//                   Have something to ask?
//                 </p>
//                 <p className="mt-1 text-[11px] text-[#8a9aaa]">
//                   We'd love to hear from you.
//                 </p>
//               </div>

//               <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf3fc] text-[#185891]">
//                 <ArrowUpRight size={19} />
//               </div>
//             </div>
//           </div>

//           {/* Floating decoration */}
//           <div className="absolute -right-3 -top-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#dce5ed] bg-white text-[#2f75bd] shadow-md sm:-right-5 sm:-top-5">
//             <Sparkles size={21} />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import React from "react";
import { MessageCircle } from "lucide-react";

export function ContactHeroFold() {
  return (
    <section className="relative overflow-hidden bg-[#f4f8fc] px-4 py-10 sm:px-6 ">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#dce8f4]" />
      <div className="pointer-events-none absolute -right-8 -top-12 h-44 w-44 rounded-full border border-[#dce8f4]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-32 rounded-tr-full bg-[#eaf3fc]/70" />

      <div className="relative mx-auto max-w-6xl">

        <div className="max-w-3xl">

          {/* Badge */}
        {/* Badge + Heading */}
<div className="flex flex-wrap items-center gap-3 sm:gap-4">
  <div className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#e5f0fb] px-3 py-1.5 text-xs font-bold tracking-wide text-[#185891]">
    <MessageCircle size={14} />
    LET'S CONNECT
  </div>

  <h1 className="text-2xl font-bold leading-tight tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-[42px]">
    Your Thoughts.
    <span className="text-[#2f75bd]"> Our Improvement.</span>
  </h1>
</div>

          {/* Accent Line */}
          <div className="mt-3 h-1 w-16 rounded-full bg-[#2f75bd]" />

          {/* Description */}
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#607184] sm:text-base sm:leading-7">
            Have a question, suggestion, or feedback about SigFigLab?
            We'd love to hear from you. Your ideas help us create a
            better learning experience.
          </p>

        </div>

      </div>
    </section>
  );
}