import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  Calendar,
  ChevronRight,
  Clock,
  Home,
  RefreshCw,
  Tag,
  User,
} from "lucide-react";
import { blogArticleData, posts } from "../data/blog";
import { Page } from "../types";
import { BlogTableOfContents } from "../components/blogPage/BlogTableOfContents";
import { BlogArticleBody } from "../components/blogPage/BlogArticleBody";
import { BlogCard } from "../components/blogPage/BlogCard";
import { BlogCtaSection } from "../components/blogPage/BlogCtaSection";

interface BlogDetailPageProps {
  go: (p: Page) => void;
}

export function BlogDetailPage({ go }: BlogDetailPageProps) {
  const [activeTitle, setActiveTitle] = useState<string>(() => {
    return sessionStorage.getItem("selected_blog_title") || posts[0].title;
  });

  useEffect(() => {
    const stored = sessionStorage.getItem("selected_blog_title");
    if (stored && stored !== activeTitle) {
      setActiveTitle(stored);
    }
  }, [activeTitle]);

  const post = posts.find((p) => p.title === activeTitle) || posts[0];
  const article = blogArticleData[post.title] || blogArticleData[posts[0].title];
  const relatedPosts = posts.filter((p) => p.title !== post.title).slice(0, 3);

  useEffect(() => {
    document.title = `${post.title} | SigFigLab`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", post.desc);
    }
  }, [post.title, post.desc]);

  const handleOpenBlog = (title: string) => {
    sessionStorage.setItem("selected_blog_title", title);
    setActiveTitle(title);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-[#f8fbfe]">
      {/* 1. Blog Hero Section */}
      <header className="border-b border-[#dce5ed] bg-white pt-7 pb-10 sm:pt-9 sm:pb-12">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
          {/* Top Navigation Row: Back to Blogs + Breadcrumb */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => go("blog")}
              className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-lg border border-[#dce5ed] bg-[#f8fbfe] px-3.5 py-2 text-xs font-semibold text-[#174f84] transition-colors duration-200 hover:border-[#2f75bd] hover:bg-white hover:text-[#0a2b4b]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Blogs</span>
            </button>

            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs text-[#546e87]"
            >
              <button
                type="button"
                onClick={() => go("home")}
                className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#174f84] transition-colors hover:text-[#0a2b4b]"
              >
                <Home className="h-3.5 w-3.5" />
                <span>Home</span>
              </button>
              <ChevronRight className="h-3.5 w-3.5 text-[#8aa0b5]" />
              <button
                type="button"
                onClick={() => go("blog")}
                className="cursor-pointer font-medium text-[#174f84] transition-colors hover:text-[#0a2b4b]"
              >
                Blog
              </button>
              <ChevronRight className="h-3.5 w-3.5 text-[#8aa0b5]" />
              <span className="max-w-[240px] truncate font-semibold text-[#0a2b4b] sm:max-w-[340px]">
                {post.title}
              </span>
            </nav>
          </div>

          {/* Hero Split Layout */}
          <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#dce5ed] bg-[#f8fbfe] px-3 py-1 text-xs font-semibold text-[#174f84]">
                <Tag className="h-3.5 w-3.5 text-[#2f75bd]" />
                <span>{post.tag}</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0a2b4b] sm:text-4xl lg:text-[2.45rem] lg:leading-[1.18]">
                {post.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#425a70] sm:text-[1.05rem]">
                {post.desc}
              </p>

              {/* Author, Reading Time & Dates */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#dce5ed] pt-5 text-xs text-[#425a70]">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#edf5fc] text-[#174f84]">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-bold text-[#0a2b4b]">{post.author}</div>
                    <div className="text-[0.72rem] text-[#5e768d]">
                      {post.authorRole}
                    </div>
                  </div>
                </div>

                <div className="hidden h-5 w-px bg-[#dce5ed] sm:block" />

               <span className="inline-flex items-center gap-1.5 font-bold">
  <Clock className="h-3.5 w-3.5 text-[#2f75bd]" />
  {post.time}
</span>

                <span className="inline-flex items-center gap-1.5 font-bold">
                  <Calendar className="h-3.5 w-3.5 text-[#2f75bd]" />
                  Published: {post.date}
                </span>

                <span className="inline-flex items-center gap-1.5 font-medium">
                  <RefreshCw className="h-3.5 w-3.5 text-[#15803d]" />
                  Updated: {post.updatedDate}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-2xl border border-[#dce5ed] bg-[#f8fbfe] shadow-xs">
                <img
                  src={post.image}
                  alt={post.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                />
              </figure>
            </div>
          </div>
        </div>
      </header>

      {/* 2 & 3. Main Content Layout: Sticky Left TOC + Detailed Article */}
      <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[270px_1fr] lg:items-start">
          <BlogTableOfContents
            article={article}
            readingTime={post.time}
            publishedDate={post.date}
            updatedDate={post.updatedDate}
          />

          <div className="min-w-0 space-y-6">
            <BlogArticleBody article={article} go={go} />

            {/* Relevant Tags */}
            <section
              aria-label="Article tags"
              className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#dce5ed] bg-white px-5 py-4"
            >
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#546e87] uppercase">
                <Tag className="h-3.5 w-3.5 text-[#2f75bd]" />
                Topics:
              </span>
              {post.tags.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-[#dce5ed] bg-[#f8fbfe] px-3 py-1 text-xs font-medium text-[#174f84]"
                >
                  {topic}
                </span>
              ))}
            </section>

            {/* Author Information / Author Bio */}
            <section
              aria-label="Author bio"
              className="flex flex-col gap-4 rounded-2xl border border-[#dce5ed] bg-white p-6 sm:flex-row sm:items-start"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#edf5fc] text-[#174f84]">
                <User className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-wider text-[#2f75bd] uppercase">
                  About the Author
                </p>
                <p className="mt-1 text-base font-bold text-[#0a2b4b]">
                  {post.author}
                </p>
                <p className="text-xs font-semibold text-[#174f84]">
                  {post.authorRole}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#425a70]">
                  {post.authorBio}
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Calculator CTA */}
        {/* <BlogCtaSection
          go={go}
          title="Practice With Our Significant Figures Calculator"
          description="Enter any number or arithmetic problem to check significant figure counts, rounding steps, scientific notation, and E-notation automatically."
        /> */}

        {/* Related Articles */}
        <section className="mt-12 border-t border-[#dce5ed] pt-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0a2b4b]">
                Related Articles
              </h2>
              <p className="mt-1 text-sm text-[#546e87]">
                Continue exploring significant figures, rounding, and scientific precision.
              </p>
            </div>

            <button
              type="button"
              onClick={() => go("blog")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#dce5ed] bg-white px-4 py-2.5 text-sm font-semibold text-[#174f84] transition-colors duration-200 hover:border-[#2f75bd] hover:bg-[#f8fbfe]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Blogs</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((related) => (
              <BlogCard
                key={related.title}
                post={related}
                variant="grid"
                onOpen={handleOpenBlog}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
