// import React, { useMemo, useState } from "react";
// import { RotateCcw, SearchX } from "lucide-react";
// import { blogCategories, posts } from "../data/blog";
// import { Page } from "../types";
// import { BlogHeroFold } from "../components/blogPage/BlogHeroFold";
// import { BlogCard } from "../components/blogPage/BlogCard";
// import { BlogCtaSection } from "../components/blogPage/BlogCtaSection";

// interface BlogPageProps {
//   go: (p: Page) => void;
// }

// export function BlogPage({ go }: BlogPageProps) {
//   const [activeCategory, setActiveCategory] = useState<string>("All");
//   const [searchQuery, setSearchQuery] = useState<string>("");

//   const handleOpenBlog = (title: string) => {
//     sessionStorage.setItem("selected_blog_title", title);
//     go("blog-detail");
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const filteredPosts = useMemo(() => {
//     const query = searchQuery.trim().toLowerCase();
//     return posts.filter((post) => {
//       const matchesCategory =
//         activeCategory === "All" || post.tag === activeCategory;
//       const matchesQuery =
//         !query ||
//         post.title.toLowerCase().includes(query) ||
//         post.desc.toLowerCase().includes(query) ||
//         post.tag.toLowerCase().includes(query);
//       return matchesCategory && matchesQuery;
//     });
//   }, [activeCategory, searchQuery]);

//   const showFeaturedLayout =
//     activeCategory === "All" && !searchQuery.trim() && filteredPosts.length > 0;

//   const featuredPost = showFeaturedLayout
//     ? filteredPosts.find((p) => p.featured) || filteredPosts[0]
//     : null;

//   const gridPosts = featuredPost
//     ? filteredPosts.filter((p) => p.title !== featuredPost.title)
//     : filteredPosts;

//   return (
//     <main className="min-h-screen bg-[#f8fbfe]">
//       {/* <BlogHeroFold
//         categories={blogCategories}
//         activeCategory={activeCategory}
//         onCategoryChange={setActiveCategory}
//         searchQuery={searchQuery}
//         onSearchChange={setSearchQuery}
//         totalCount={filteredPosts.length}
//       /> */}

//       <BlogHeroFold
//   categories={blogCategories}
//   activeCategory={activeCategory}
//   onCategoryChange={setActiveCategory}
//   searchQuery={searchQuery}
//   onSearchChange={setSearchQuery}
//   totalCount={filteredPosts.length}
//   onHomeClick={() => go("home")}
// />

//       <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
//         {filteredPosts.length === 0 ? (
//           <div className="rounded-2xl border border-[#dce5ed] bg-white px-6 py-14 text-center shadow-xs">
//             <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eff5fb] text-[#185891]">
//               <SearchX className="h-6 w-6" />
//             </div>
//             <h2 className="mt-4 text-lg font-bold text-[#0a2b4b]">
//               No matching articles found
//             </h2>
//             <p className="mx-auto mt-2 max-w-md text-sm text-[#546e87]">
//               Try clearing your search term or switching back to all categories to view
//               every precision guide.
//             </p>
//             <button
//               type="button"
//               onClick={() => {
//                 setActiveCategory("All");
//                 setSearchQuery("");
//               }}
//               className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#174f84] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#103b64]"
//             >
//               <RotateCcw className="h-4 w-4" />
//               <span>Reset Filters</span>
//             </button>
//           </div>
//         ) : (
//           <div className="space-y-10">
//             {featuredPost && (
//               <div>
//                 <BlogCard
//                   post={featuredPost}
//                   variant="featured"
//                   onOpen={handleOpenBlog}
//                 />
//               </div>
//             )}

//             {gridPosts.length > 0 && (
//               <div>
//                 <div className="mb-6 flex items-center justify-between">
//                   <h2 className="text-xl font-bold tracking-tight text-[#0a2b4b] sm:text-2xl">
//                     {featuredPost ? "Latest Articles & Guides" : `${activeCategory} Articles`}
//                   </h2>
//                   <span className="text-xs font-medium text-[#5e768d]">
//                     {gridPosts.length} {gridPosts.length === 1 ? "post" : "posts"}
//                   </span>
//                 </div>

//                 <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
//                   {gridPosts.map((post) => (
//                     <BlogCard
//                       key={post.title}
//                       post={post}
//                       variant="grid"
//                       onOpen={handleOpenBlog}
//                     />
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         )}

//         <div className="mt-6">
//           <BlogCtaSection go={go} />
//         </div>
//       </div>
//     </main>
//   );
// }
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  RotateCcw,
  SearchX,
  ChevronLeft,
  ChevronRight,
  MousePointer2,
} from "lucide-react";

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

  // Carousel States
  const [cardsPerPage, setCardsPerPage] = useState(3);
  const [currentPage, setCurrentPage] = useState(0);

  const touchStartX = useRef<number | null>(null);

  // Responsive Cards Per Slide
  useEffect(() => {
    const updateCardsPerPage = () => {
      if (window.innerWidth < 640) {
        setCardsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerPage(2);
      } else {
        setCardsPerPage(3);
      }
    };

    updateCardsPerPage();

    window.addEventListener("resize", updateCardsPerPage);

    return () => {
      window.removeEventListener("resize", updateCardsPerPage);
    };
  }, []);

  const handleOpenBlog = (title: string) => {
    sessionStorage.setItem("selected_blog_title", title);
    go("blog-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Filter Blogs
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

  // Featured Blog
  const showFeaturedLayout =
    activeCategory === "All" &&
    !searchQuery.trim() &&
    filteredPosts.length > 0;

  const featuredPost = showFeaturedLayout
    ? filteredPosts.find((p) => p.featured) || filteredPosts[0]
    : null;

  // Remaining Blogs
  const gridPosts = featuredPost
    ? filteredPosts.filter((p) => p.title !== featuredPost.title)
    : filteredPosts;

  // Reset Carousel When Filters Change
  useEffect(() => {
    setCurrentPage(0);
  }, [activeCategory, searchQuery]);

  // Calculate Slides
  const totalPages = Math.ceil(gridPosts.length / cardsPerPage);

  // Current Slide Blogs
  const visiblePosts = gridPosts.slice(
    currentPage * cardsPerPage,
    (currentPage + 1) * cardsPerPage
  );

  // Previous Slide
  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(0, prev - 1));
  };

  // Next Slide
  const handleNext = () => {
    setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1));
  };

  // Touch Swipe Support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;

    const touchEndX = e.changedTouches[0].clientX;
    const difference = touchStartX.current - touchEndX;

    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        handleNext();
      } else {
        handlePrevious();
      }
    }

    touchStartX.current = null;
  };

  return (
    <main className="min-h-screen bg-[#f8fbfe]">

      {/* Blog Hero */}
      <BlogHeroFold
        categories={blogCategories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalCount={filteredPosts.length}
        onHomeClick={() => go("home")}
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
              Try clearing your search term or switching back to all
              categories to view every precision guide.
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

            {/* Featured Blog */}
            {featuredPost && (
              <div>
                <BlogCard
                  post={featuredPost}
                  variant="featured"
                  onOpen={handleOpenBlog}
                />
              </div>
            )}

            {/* Blog Carousel */}
            {gridPosts.length > 0 && (
              <section>

                {/* Section Heading */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-[#0a2b4b] sm:text-2xl">
                      {featuredPost
                        ? "Latest Articles & Guides"
                        : `${activeCategory} Articles`}
                    </h2>

                    <p className="mt-1 text-sm text-[#607184]">
                      Explore more guides on significant figures and numerical precision.
                    </p>
                  </div>

                  <span className="text-xs font-semibold text-[#5e768d]">
                    {gridPosts.length}{" "}
                    {gridPosts.length === 1 ? "article" : "articles"}
                  </span>

                </div>

                {/* Carousel Cards */}
                <div
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  className="touch-pan-y"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {visiblePosts.map((post) => (
                      <BlogCard
                        key={post.title}
                        post={post}
                        variant="grid"
                        onOpen={handleOpenBlog}
                      />
                    ))}

                  </div>
                </div>

                {/* Carousel Navigation */}
                {totalPages > 1 && (
                  <div className="mt-10 flex justify-center">

                    <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-3 rounded-full border border-[#dce5ed] bg-white px-3 py-2.5 shadow-[0_5px_20px_rgba(16,46,80,0.06)] sm:gap-4 sm:px-4">

                      {/* Previous Button */}
                      <button
                        type="button"
                        onClick={handlePrevious}
                        disabled={currentPage === 0}
                        aria-label="Previous blogs"
                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e0e7ef] bg-white text-[#087eae] transition-all hover:border-[#2f75bd] hover:bg-[#eff7fc] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>

                      {/* Pagination Dots */}
                      <div className="flex items-center justify-center gap-2">

                        {Array.from({ length: totalPages }).map((_, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => setCurrentPage(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={
                              currentPage === index ? "page" : undefined
                            }
                            className={`h-3 cursor-pointer rounded-full transition-all duration-300 ${
                              currentPage === index
                                ? "w-9 bg-[#0785bd] shadow-[0_3px_8px_rgba(7,133,189,0.25)]"
                                : "w-3 bg-[#cbd5df] hover:bg-[#7daac8]"
                            }`}
                          />
                        ))}

                      </div>

                      {/* Next Button */}
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={currentPage === totalPages - 1}
                        aria-label="Next blogs"
                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e0e7ef] bg-white text-[#087eae] transition-all hover:border-[#2f75bd] hover:bg-[#eff7fc] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>

                      {/* Swipe Indicator */}
                      <div className="hidden items-center gap-2 rounded-full border border-[#d5e5f0] bg-[#eff7fc] px-4 py-2 text-xs font-bold text-[#1680ad] sm:inline-flex">
                        <MousePointer2 className="h-3.5 w-3.5" />
                        <span>More Blogs</span>
                      </div>

                    </div>
                  </div>
                )}

              </section>
            )}

          </div>
        )}

        {/* Existing Blog CTA - Keep Unchanged */}
        <div className="mt-6">
          <BlogCtaSection go={go} />
        </div>

      </div>
    </main>
  );
}