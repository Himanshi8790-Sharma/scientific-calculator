import React, { useState } from "react";

const testimonials = [
  {
    name: "Emily Carter",
    role: "Chemistry Student",
    initials: "EC",
    text: "I used to lose marks on lab reports for wrong rounding only until now, when the reasoning was included next to the answers did the rules make sense to me.",
  },
  {
    name: "Daniel Brooks",
    role: "Physics Student",
    initials: "DB",
    text: "I review my multiple-choice quizzes here before handing them in this way, the explanation of each answer is more than a mere answer checker.",
  },
  {
    name: "Sophia Williams",
    role: "Science Educator",
    initials: "SW",
    text: "When in class, I put this up on the projector and have the students follow along and ask more questions as to why the Zero counts.",
  },
  // {
  //   name: "James Miller",
  //   role: "University Student",
  //   initials: "JM",
  //   text: "Having significant figures, rounding, and scientific notation in one place saves time. Everything is easy to find and simple to use.",
  // },
  // {
  //   name: "Olivia Wilson",
  //   role: "Laboratory Student",
  //   initials: "OW",
  //   text: "The precision breakdown is my favorite feature. It helps me understand which digits matter when recording measurements and doing lab calculations.",
  // },
];

function TestimonialCard({ item }) {
  return (
    <div className="flex min-h-[300px] flex-col rounded-[26px] border border-[#e4ebf3] bg-white p-7 shadow-[0_8px_30px_rgba(16,46,80,0.05)] transition-shadow duration-300 hover:shadow-[0_12px_35px_rgba(16,46,80,0.09)]">
      {/* Quote & Stars */}
      <div className="mb-5 flex items-center justify-between">
        <span className="text-5xl font-bold leading-none text-[#dceafb]">
          “
        </span>

        <div className="flex gap-1 text-sm text-[#eab64b]">
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star}>★</span>
          ))}
        </div>
      </div>

      {/* Review */}
      <p className="flex-1 text-[15px] leading-7 text-[#53677c]">
        {item.text}
      </p>

      {/* User Info */}
      <div className="mt-7 flex items-center gap-4 border-t border-[#edf1f6] pt-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#eaf3fc] text-sm font-bold text-[#2f75bd]">
          {item.initials}
        </div>

        <div>
          <h3 className="font-semibold text-[#102e50]">{item.name}</h3>
          <p className="mt-1 text-sm text-[#7b8b9c]">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState("next");

  const next = () => {
    setDirection("next");
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection("prev");
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const goTo = (index) => {
    if (index === activeIndex) return;

    setDirection(index > activeIndex ? "next" : "prev");
    setActiveIndex(index);
  };

  // Desktop: 3 cards
  const visibleTestimonials = [
    testimonials[activeIndex],
    testimonials[(activeIndex + 1) % testimonials.length],
    testimonials[(activeIndex + 2) % testimonials.length],
  ];

  return (
    // <section className="relative overflow-hidden bg-[#f4f8fc] py-10">
    <section className="relative overflow-hidden bg-white py-10 sm:py-12">
      {/* Decorative circles */}
      <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full border border-[#dce8f3]" />
      <div className="absolute -top-12 -left-12 h-44 w-44 rounded-full border border-[#dce8f3]" />

      <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full border border-[#dce8f3]" />
      <div className="absolute -bottom-12 -right-12 h-44 w-44 rounded-full border border-[#dce8f3]" />

      <div className="relative mx-auto max-w-7xl px-5">
        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold tracking-[2px] text-[#2f75bd]">
            Reviews
          </span>

          <h2 className="mt-5 text-3xl font-bold text-[#102e50] md:text-4xl">
            Hear It from Our Learning Community
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[#607184]">
            Notes from students and teachers who use SigFigLab.
          </p>
        </div>

        {/* Cards */}
        <div className="overflow-hidden">
          <div
            key={activeIndex}
            className={`grid grid-cols-1 gap-6 xl:grid-cols-3 ${
              direction === "next" ? "animate-slide-next" : "animate-slide-prev"
            }`}
          >
            {/* Mobile & Tablet: Only 1 card */}
            <div className="xl:hidden">
              <TestimonialCard item={testimonials[activeIndex]} />
            </div>

            {/* Desktop: 3 cards */}
            <div className="hidden xl:contents">
              {visibleTestimonials.map((item, index) => (
                <TestimonialCard
                  key={`${item.name}-${index}`}
                  item={item}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Prev / Dots / Next */}
        <div className="mt-9 flex items-center justify-center gap-4">
          {/* Prev */}
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d8e4f0] bg-white text-[#174f84] transition-all duration-300 hover:bg-[#174f84] hover:text-white"
          >
            ←
          </button>

          {/* Small dots */}
          <div className="flex items-center gap-1.5">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goTo(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-5 bg-[#174f84]"
                    : "w-1.5 bg-[#cbd9e8] hover:bg-[#7ca6ce]"
                }`}
              />
            ))}
          </div>

          {/* Next */}
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d8e4f0] bg-white text-[#174f84] transition-all duration-300 hover:bg-[#174f84] hover:text-white"
          >
            →
          </button>
        </div>
      </div>

      {/* Slide Animation */}
      <style>{`
        @keyframes slideNext {
          from {
            opacity: 0.5;
            transform: translateX(25px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slidePrev {
          from {
            opacity: 0.5;
            transform: translateX(-25px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-slide-next {
          animation: slideNext 0.35s ease;
        }

        .animate-slide-prev {
          animation: slidePrev 0.35s ease;
        }
      `}</style>
    </section>
  );
}