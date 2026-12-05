// import React from "react";

// interface PageHeroProps {
//   eyebrow?: string;
//   title: string;
//   text: string;
//   icon?: React.ReactNode;
// }

// export function PageHero({ eyebrow, title, text, icon }: PageHeroProps) {
//   return (
//     <section className="subpage-hero">
//       <div className="site-container text-center">
//         {eyebrow && (
//           <div className="eyebrow mx-auto mb-4">
//             {icon}
//             <span>{eyebrow}</span>
//           </div>
//         )}

//        <h1 className="page-hero-title">
//   {title.split(" ").map((word, index) => (
//     <span
//       key={index}
//       className="page-hero-word"
//       style={{ animationDelay: `${index * 180}ms` }}
//     >
//       {word}
//     </span>
//   ))}
// </h1>

//         <p>{text}</p>
//       </div>
//     </section>
//   );
// }
import React from "react";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  text: string;
  icon?: React.ReactNode;
}

export function PageHero({ eyebrow, title, text, icon }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#edf5fc] to-white px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
      <div className="pointer-events-none absolute -left-20 -top-20 h-48 w-48 rounded-full bg-[#dcecf9] opacity-60 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-48 w-48 rounded-full bg-[#e2eef9] opacity-60 blur-3xl" />

      <div className="site-container relative z-10 mx-auto max-w-5xl text-center">
        {eyebrow && (
          <div className="mb-3 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d5e5f3] bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#174f84] shadow-sm">
              {icon && <span className="flex items-center">{icon}</span>}
              <span>{eyebrow}</span>
            </div>
          </div>
        )}

        <h1
          aria-label={title}
          className="mx-auto max-w-4xl text-3xl font-extrabold leading-tight tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-5xl"
        >
          {title.split(" ").map((word, index) => (
            <span
              key={`${word}-${index}`}
              aria-hidden="true"
              className="mr-[0.22em] inline-block animate-[fadeUp_0.5s_ease_both]"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {word}
            </span>
          ))}
        </h1>

        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-[#607184] sm:text-base">
          {text}
        </p>
      </div>

    </section>
  );
}
