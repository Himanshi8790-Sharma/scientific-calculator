import React, { useMemo, useState } from "react";
import { RotateCcw, SearchX } from "lucide-react";
import { blogCategories, posts } from "../data/blog";
import { Page } from "../types";
import { BlogHeroFold } from "../components/blogPage/BlogHeroFold";
import { BlogCard } from "../components/blogPage/BlogCard";
import { BlogCtaSection } from "../components/blogPage/BlogCtaSection";

interface BlogPageProps {
  go: (p: Page) => void;
}

export function BlogPage({ go }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleOpenBlog = (title: string) => {
    sessionStorage.setItem("selected_blog_title", title);
    go("blog-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.tag === activeCategory;
      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.desc.toLowerCase().includes(query) ||
        post.tag.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const showFeaturedLayout =
    activeCategory === "All" && !searchQuery.trim() && filteredPosts.length > 0;

  const featuredPost = showFeaturedLayout
    ? filteredPosts.find((p) => p.featured) || filteredPosts[0]
    : null;

  const gridPosts = featuredPost
    ? filteredPosts.filter((p) => p.title !== featuredPost.title)
    : filteredPosts;

  return (
    <main className="min-h-screen bg-[#f8fbfe]">
      <BlogHeroFold
        categories={blogCategories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalCount={filteredPosts.length}
      />

      <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        {filteredPosts.length === 0 ? (
          <div className="rounded-2xl border border-[#dce5ed] bg-white px-6 py-14 text-center shadow-xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eff5fb] text-[#185891]">
              <SearchX className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#0a2b4b]">
              No matching articles found
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#546e87]">
              Try clearing your search term or switching back to all categories to view
              every precision guide.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#174f84] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103b64]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {featuredPost && (
              <div>
                <BlogCard
                  post={featuredPost}
                  variant="featured"
                  onOpen={handleOpenBlog}
                />
              </div>
            )}

            {gridPosts.length > 0 && (
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-xl font-bold tracking-tight text-[#0a2b4b] sm:text-2xl">
                    {featuredPost ? "Latest Articles & Guides" : `${activeCategory} Articles`}
                  </h2>
                  <span className="text-xs font-medium text-[#5e768d]">
                    {gridPosts.length} {gridPosts.length === 1 ? "post" : "posts"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {gridPosts.map((post) => (
                    <BlogCard
                      key={post.title}
                      post={post}
                      variant="grid"
                      onOpen={handleOpenBlog}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-6">
          <BlogCtaSection go={go} />
        </div>
      </div>
    </main>
  );
}
