import React from "react";
import { ArrowRight, Calendar, Clock, Sparkles, User } from "lucide-react";
import { BlogPostItem } from "../../types";

interface BlogCardProps {
  post: BlogPostItem;
  variant?: "featured" | "grid";
  onOpen: (title: string) => void;
}

export function BlogCard({ post, variant = "grid", onOpen }: BlogCardProps) {
  if (variant === "featured") {
    return (
      <article className="group overflow-hidden rounded-2xl border border-[#d6e2ed] bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b9cfe3] hover:shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Editorial Cover Image */}
          <div className="relative min-h-[240px] overflow-hidden bg-[#edf4fb] lg:col-span-6 lg:min-h-[340px]">
            <img
              src={post.image}
              alt={post.imageAlt || post.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#0a2b4b]/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#7cc4fa]" />
              <span>Featured Article</span>
            </div>
          </div>

          {/* Content Column */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#546e87]">
                <span className="rounded-full border border-[#d4e3f2] bg-[#f4f8fc] px-3 py-1 font-semibold text-[#185891]">
                  {post.tag}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#2f75bd]" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#2f75bd]" />
                  {post.time}
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0a2b4b] transition-colors duration-200 group-hover:text-[#185891] sm:text-[1.75rem] sm:leading-snug">
                {post.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#425a70] sm:text-[0.96875rem]">
                {post.desc}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#e8eff6] pt-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf2fa] text-[#174f84]">
                  <User className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#0a2b4b]">{post.author}</div>
                  <div className="text-[0.7rem] text-[#60788f]">{post.authorRole}</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpen(post.title)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#174f84] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#103b64]"
              >
                <span>Read More</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#dce5ed] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#b9cfe3] hover:shadow-md">
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#edf4fb]">
        <img
          src={post.image}
          alt={post.imageAlt || post.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute top-3.5 left-3.5 rounded-full border border-white/50 bg-white/95 px-3 py-1 text-[0.72rem] font-semibold text-[#174f84] shadow-xs backdrop-blur-xs">
          {post.tag}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#5d758c]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#2f75bd]" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#2f75bd]" />
              {post.time}
            </span>
          </div>

          <h3 className="mt-3 text-lg font-bold leading-snug text-[#0a2b4b] transition-colors duration-200 group-hover:text-[#185891]">
            {post.title}
          </h3>

          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#486178]">
            {post.desc}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#e8eff6] pt-4">
          <span className="text-xs font-medium text-[#546e87]">{post.author}</span>

          <button
            type="button"
            onClick={() => onOpen(post.title)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#185891] transition-colors duration-200 hover:text-[#0a2b4b]"
          >
            <span>Read More</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}
