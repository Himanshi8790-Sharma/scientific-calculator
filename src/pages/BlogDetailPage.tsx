// import React, { useEffect, useState } from "react";
// import {
//   ArrowLeft,
//   Calendar,
//   ChevronRight,
//   Clock,
//   Home,
//   RefreshCw,
//   Tag,
//   User,
// } from "lucide-react";
// import { blogArticleData, posts } from "../data/blog";
// import { Page } from "../types";
// import { BlogTableOfContents } from "../components/blogPage/BlogTableOfContents";
// import { BlogArticleBody } from "../components/blogPage/BlogArticleBody";
// import { BlogCard } from "../components/blogPage/BlogCard";
// import { BlogCtaSection } from "../components/blogPage/BlogCtaSection";

// interface BlogDetailPageProps {
//   go: (p: Page) => void;
// }

// export function BlogDetailPage({ go }: BlogDetailPageProps) {
//   const [activeTitle, setActiveTitle] = useState<string>(() => {
//     return sessionStorage.getItem("selected_blog_title") || posts[0].title;
//   });

//   useEffect(() => {
//     const stored = sessionStorage.getItem("selected_blog_title");
//     if (stored && stored !== activeTitle) {
//       setActiveTitle(stored);
//     }
//   }, [activeTitle]);

//   const post = posts.find((p) => p.title === activeTitle) || posts[0];
//   const article = blogArticleData[post.title] || blogArticleData[posts[0].title];
//   const relatedPosts = posts.filter((p) => p.title !== post.title).slice(0, 3);

//   const handleOpenBlog = (title: string) => {
//     sessionStorage.setItem("selected_blog_title", title);
//     setActiveTitle(title);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <main className="min-h-screen bg-[#f8fbfe]">
//       {/* Article Header Band */}
//       <header className="border-b border-[#dce5ed] bg-gradient-to-b from-[#eff5fb] via-[#f7fbff] to-white pt-8 pb-10 sm:pt-10 sm:pb-12">
//         <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
//           {/* Top Navigation Bar: Back to Blogs + Breadcrumb */}
//           <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//             <button
//               type="button"
//               onClick={() => go("blog")}
//               className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-lg border border-[#d4e1ed] bg-white px-3.5 py-2 text-xs font-semibold text-[#174f84] shadow-2xs transition-all duration-200 hover:border-[#2f75bd] hover:bg-[#f4f8fc] hover:text-[#0a2b4b]"
//             >
//               <ArrowLeft className="h-3.5 w-3.5" />
//               <span>Back to Blogs</span>
//             </button>

//             <nav
//               aria-label="Breadcrumb"
//               className="flex flex-wrap items-center gap-1.5 text-xs text-[#546e87]"
//             >
//               <button
//                 type="button"
//                 onClick={() => go("home")}
//                 className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#35516c] transition-colors hover:text-[#174f84]"
//               >
//                 <Home className="h-3.5 w-3.5" />
//                 <span>Home</span>
//               </button>
//               <ChevronRight className="h-3.5 w-3.5 text-[#8aa0b5]" />
//               <button
//                 type="button"
//                 onClick={() => go("blog")}
//                 className="cursor-pointer font-medium text-[#35516c] transition-colors hover:text-[#174f84]"
//               >
//                 Blog
//               </button>
//               <ChevronRight className="h-3.5 w-3.5 text-[#8aa0b5]" />
//               <span className="max-w-[240px] truncate font-semibold text-[#0a2b4b] sm:max-w-[340px]">
//                 {post.title}
//               </span>
//             </nav>
//           </div>

//           {/* Hero Split: Title + Metadata + Featured Cover */}
//           <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
//             <div className="lg:col-span-7">
//               <div className="inline-flex items-center gap-1.5 rounded-full border border-[#cfe0f0] bg-white px-3 py-1 text-xs font-semibold text-[#185891] shadow-2xs">
//                 <Tag className="h-3.5 w-3.5 text-[#2f75bd]" />
//                 <span>{post.tag}</span>
//               </div>

//               <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-[2.5rem] lg:leading-[1.16]">
//                 {post.title}
//               </h1>

//               <p className="mt-4 text-base leading-relaxed text-[#425a70] sm:text-[1.0625rem]">
//                 {post.desc}
//               </p>

//               {/* Author & Date Metadata Strip */}
//               <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#e2ebf3] pt-5 text-xs text-[#486178]">
//                 <div className="flex items-center gap-2">
//                   <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e6f0fa] text-[#174f84]">
//                     <User className="h-4 w-4" />
//                   </div>
//                   <div>
//                     <div className="font-bold text-[#0a2b4b]">{post.author}</div>
//                     <div className="text-[0.7rem] text-[#5e768d]">{post.authorRole}</div>
//                   </div>
//                 </div>

//                 <div className="h-5 w-px bg-[#dce5ed] max-sm:hidden" />

//                 <span className="inline-flex items-center gap-1.5 font-medium">
//                   <Clock className="h-3.5 w-3.5 text-[#2f75bd]" />
//                   {post.time}
//                 </span>

//                 <span className="inline-flex items-center gap-1.5 font-medium">
//                   <Calendar className="h-3.5 w-3.5 text-[#2f75bd]" />
//                   Published: {post.date}
//                 </span>

//                 <span className="inline-flex items-center gap-1.5 font-medium">
//                   <RefreshCw className="h-3.5 w-3.5 text-[#15803d]" />
//                   Updated: {post.updatedDate}
//                 </span>
//               </div>
//             </div>

//             <div className="lg:col-span-5">
//               <div className="overflow-hidden rounded-2xl border border-[#d6e2ed] bg-white shadow-sm">
//                 <img
//                   src={post.image}
//                   alt={post.title}
//                   className="aspect-[16/10] w-full object-cover"
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Main Content Layout: Sticky TOC + Structured Article */}
//       <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
//         <div className="grid grid-cols-1 gap-8 lg:grid-cols-[270px_1fr] lg:items-start">
//           <BlogTableOfContents
//             sections={article.sections}
//             readingTime={post.time}
//             publishedDate={post.date}
//             updatedDate={post.updatedDate}
//           />

//           <BlogArticleBody article={article} />
//         </div>

//         {/* Calculator CTA */}
//         <div className="mt-10">
//           <BlogCtaSection
//             go={go}
//             title="Practice With Our Significant Figures Calculator"
//             description="Enter any number or arithmetic problem to check significant figure counts, rounding steps, scientific notation, and E-notation automatically."
//           />
//         </div>

//         {/* Related Articles */}
//         <section className="mt-12 border-t border-[#dce5ed] pt-10">
//           <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
//             <div>
//               <h2 className="text-2xl font-bold tracking-tight text-[#0a2b4b]">
//                 Related Articles
//               </h2>
//               <p className="mt-1 text-sm text-[#546e87]">
//                 Continue exploring significant figures, rounding, and scientific precision.
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={() => go("blog")}
//               className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#d4e1ed] bg-white px-4 py-2.5 text-sm font-semibold text-[#174f84] shadow-2xs transition-all duration-200 hover:border-[#2f75bd] hover:bg-[#f4f8fc]"
//             >
//               <ArrowLeft className="h-4 w-4" />
//               <span>Back to Blogs</span>
//             </button>
//           </div>

//           <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
//             {relatedPosts.map((related) => (
//               <BlogCard
//                 key={related.title}
//                 post={related}
//                 variant="grid"
//                 onOpen={handleOpenBlog}
//               />
//             ))}
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }
import React, { useEffect, useState } from "react";
import type { Page, BlogPostItem } from "../types";
import { Icon } from "../components/common/Icons";
import { posts, blogArticleData } from "../data/blog";

interface BlogDetailPageProps {
  go: (p: Page) => void;
}

export function BlogDetailPage({ go }: BlogDetailPageProps) {
  const [activeTitle, setActiveTitle] = useState<string>(() => {
    try {
      const saved = sessionStorage.getItem("selected_blog_title");
      if (saved && posts.some((p) => p.title === saved)) {
        return saved;
      }      
    } catch {
      // Fallback if sessionStorage is unavailable
    }
    return posts[0].title;
  });

  const [copiedLink, setCopiedLink] = useState(false);

  const post: BlogPostItem =
    posts.find((p) => p.title === activeTitle) || posts[0];
  const article =
    blogArticleData[post.title] ||
    blogArticleData["Why significant figures matter in real-world science"];

  // Related articles (excluding current post)
  const relatedPosts = posts.filter((p) => p.title !== post.title).slice(0, 2);

  const switchArticle = (title: string) => {
    try {
      sessionStorage.setItem("selected_blog_title", title);
    } catch {
      // Fallback
    }
    setActiveTitle(title);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      }
    } catch {
      // Ignore copy error
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTitle]);

  const getTagColor = (tag: string) => {
    switch (tag.toLowerCase()) {
      case "fundamentals":
        return "bg-blue-50 text-blue-700 border-blue-200/80";
      case "how-to":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/80";
      case "study guide":
        return "bg-indigo-50 text-indigo-700 border-indigo-200/80";
      case "common mistakes":
        return "bg-rose-50 text-rose-700 border-rose-200/80";
      case "scientific notation":
        return "bg-cyan-50 text-cyan-800 border-cyan-200/80";
      case "lab skills":
        return "bg-amber-50 text-amber-800 border-amber-200/80";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200/80";
    }
  };

  const getTagIcon = (tag: string) => {
    switch (tag.toLowerCase()) {
      case "fundamentals":
        return "spark";
      case "how-to":
        return "round";
      case "study guide":
        return "book";
      case "common mistakes":
        return "info";
      case "scientific notation":
        return "atom";
      case "lab skills":
        return "flask";
      default:
        return "book";
    }
  };

  return (
    <main className="min-h-screen bg-white  text-[#142c44]">
      {/* Top Header / Breadcrumb Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-[#f5f9fd] via-[#f8fbfe] to-white py-14 ">
        <div className="absolute inset-0 hero-grid opacity-25 pointer-events-none" />

        <div className="site-container relative z-10 max-w-4xl text-center">
          {/* Top Breadcrumb & Share Actions */}
          <div className="mb-6 flex items-center justify-between gap-3">
            <button
              onClick={() => go("blog")}
              className="group inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#174f84] shadow-2xs transition-all hover:border-blue-200 hover:bg-blue-50/50"
              aria-label="Back to Learning Center"
            >
              <span className="rotate-180 transition-transform duration-200 group-hover:-translate-x-1">
                <Icon name="arrow" size={13} />
              </span>
              <span>All guides</span>
            </button>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-2xs transition-all hover:border-slate-300 hover:text-slate-800"
              title="Copy guide link"
            >
              <Icon
                name={copiedLink ? "check" : "copy"}
                size={13}
                className={copiedLink ? "text-emerald-600" : "text-slate-400"}
              />
              <span>{copiedLink ? "Link copied!" : "Share"}</span>
            </button>
          </div>

          {/* Topic Badge */}
          <div className="mb-4 flex items-center justify-center">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wide uppercase ${getTagColor(
                post.tag,
              )}`}
            >
              <Icon name={getTagIcon(post.tag)} size={13} />
              <span>{post.tag}</span>
            </span>
          </div>

          {/* Article Title */}
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-[46px]">
            {post.title}
          </h1>

          {/* Subtitle / Description */}
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {post.desc}
          </p>

          {/* Metadata bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5 text-slate-700 font-semibold">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-blue-100 text-[10px] text-blue-700 font-bold">
                Sf
              </span>
              <span>SigFigLab Editorial</span>
            </span>

            <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block" />

            <span className="flex items-center gap-1 text-slate-600">
              <Icon name="shield" size={13} className="text-blue-600" />
              <span>Peer-Reviewed Science Guide</span>
            </span>

            <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block" />

            <span className="flex items-center gap-1 text-slate-600">
              <Icon name="clock" size={13} />
              <span>{post.time}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Article Body Content */}
      <article className="site-container max-w-3xl px-5 sm:px-6 pt-12 ">
        {/* Magazine Lead Excerpt */}
        <div className="relative rounded-2xl border-l-4 border-[#174f84] bg-gradient-to-r from-[#f0f6fc] via-[#f7faff] to-white p-6 sm:p-7 text-base sm:text-lg font-normal leading-relaxed text-slate-700 shadow-2xs">
          <p>{article.lead}</p>
        </div>

        {/* Dynamic Sections */}
        {article.sections.map((section, sIndex) => (
          <section key={sIndex} className="mt-12">
            {/* Section Heading */}
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0e2c4c]">
              {section.heading}
            </h2>

            {/* Paragraphs */}
            <div className="mt-4 space-y-4 text-sm sm:text-base leading-relaxed text-slate-600">
              {section.body.map((paragraph, pIndex) => (
                <p key={pIndex}>{paragraph}</p>
              ))}
            </div>

            {/* Scientific Principle Callout Box */}
            {section.callout && (
              <div className="my-8 overflow-hidden rounded-2xl border border-blue-200/80 bg-gradient-to-br from-[#f2f8fe] via-[#f8fbfe] to-white p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2.5 text-[#144f85]">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100/70 text-blue-700">
                    <Icon name="spark" size={15} />
                  </div>
                  <strong className="text-xs font-bold uppercase tracking-wider text-[#144f85]">
                    {section.callout.title}
                  </strong>
                </div>

                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-700 font-medium">
                  {section.callout.text}
                </p>
              </div>
            )}

            {/* Formatted Calculation Example Card */}
            {section.mathExample && (
              <div className="my-8 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs transition-colors hover:border-blue-200">
                <div className="mb-3 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <span className="flex items-center gap-1.5 text-blue-700 font-bold">
                    <Icon name="calculator" size={13} />
                    <span>Calculation Breakdown</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    Step-by-step
                  </span>
                </div>

                <div className="rounded-xl border border-slate-200/70 bg-[#f8fbfe] px-4 py-3 font-mono text-sm sm:text-base text-slate-700">
                  {section.mathExample.calculation}
                </div>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                    Reported result:
                  </span>
                  <span className="font-mono text-2xl font-bold text-[#102e50]">
                    {section.mathExample.result}
                  </span>
                </div>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-500 border-t border-slate-100 pt-3">
                  {section.mathExample.explanation}
                </p>
              </div>
            )}
          </section>
        ))}

        {/* Interactive Calculator Banner */}
        <section className="mt-14 rounded-3xl border border-blue-200/80 bg-gradient-to-br from-[#edf6ff] via-[#f5f9fd] to-white p-7 sm:p-9 shadow-xs">
          <div className="flex items-center gap-2 text-blue-700 font-semibold text-xs uppercase tracking-wider">
            <Icon name="calculator" size={16} />
            <span>Apply this rule in practice</span>
          </div>

          <h3 className="mt-2 text-xl sm:text-2xl font-bold text-[#102e50]">
            Check your next calculation now
          </h3>

          <p className="mt-2 text-sm text-slate-600 max-w-xl leading-relaxed">
            Use our interactive calculator to apply precision rules, verify
            significant figures, and inspect step-by-step reasoning in real time.
          </p>

          <button
            onClick={() => go("calculator")}
            className="button-primary mt-5 px-6 py-3 shadow-md"
          >
            <Icon name="calculator" size={17} />
            <span>Open interactive calculator</span>
            <Icon name="arrow" size={16} />
          </button>
        </section>

        {/* Related Guides Cross-Navigation */}
        {relatedPosts.length > 0 && (
          <section className="mt-16 border-t border-slate-200/80 pt-12">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#102e50]">
                  Continue Learning
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Explore related precision and measurement guides
                </p>
              </div>

              <button
                onClick={() => go("blog")}
                className="text-xs font-semibold text-[#185891] hover:underline"
              >
                All guides →
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {relatedPosts.map((related) => (
                <button
                  key={related.title}
                  onClick={() => switchArticle(related.title)}
                  className="group rounded-2xl border border-slate-200/90 bg-white p-5 text-left shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400">
                    <span className="text-blue-700 uppercase tracking-wider">
                      {related.tag}
                    </span>
                    <span>{related.time}</span>
                  </div>

                  <h4 className="mt-2 text-sm font-semibold text-[#102e50] group-hover:text-blue-700 transition-colors">
                    {related.title}
                  </h4>

                  <p className="mt-1.5 text-xs text-slate-500 line-clamp-2">
                    {related.desc}
                  </p>

                  <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-[#185891]">
                    <span>Read guide</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Back Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => go("blog")}
            className="button-secondary px-6 py-2.5 text-xs"
          >
            ← Back to all learning guides
          </button>
        </div>
      </article>
    </main>
  );
}