
import React, { useState } from "react";
import type { Page } from "../../types";
import { navItems, guideItems } from "../../data/navigation";
import { Logo } from "./Logo";
import { Icon } from "./Icons";
import { ChevronDown } from "lucide-react";

interface NavbarProps {
  page: Page;
  go: (page: Page) => void;
}

export function Navbar({ page, go }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [mobileGuideOpen, setMobileGuideOpen] = useState(false);

  const navigate = (targetPage: Page) => {
    go(targetPage);
    setOpen(false);
    setGuideOpen(false);
    setMobileGuideOpen(false);
  };

  return (
    <header className="sticky  top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <div className="site-container flex h-[72px] items-center justify-between">
        {/* Logo */}
        <div className="shrink-0">
          <Logo onClick={() => navigate("home")} />
        </div>

        {/* Desktop Navigation */}
        <nav
          className="hidden flex-1 items-center justify-center gap-2 lg:flex"
          aria-label="Main Navigation"
        >
          {navItems.map((item) => (
            // <div
            //   key={item.label}
            //   className="relative"
            //   onMouseEnter={() => item.hasDropdown && setGuideOpen(true)}
            //   onMouseLeave={() => item.hasDropdown && setGuideOpen(false)}
            // >
            //   <div className="flex items-center">
            //     {/* Main Navigation Button */}
            //     <button
            //       onClick={() => navigate(item.page)}
            //       className={`nav-link whitespace-nowrap ${
            //         page === item.page ? "active" : ""
            //       }`}
            //     >
            //       {item.label}
            //     </button>

            //     {/* Dropdown Arrow */}
            //     {item.hasDropdown && (
            //       <button
            //         onClick={() => setGuideOpen(!guideOpen)}
            //         className="ml-1 rounded-md p-1 text-slate-600 transition hover:bg-slate-100"
            //         aria-label="Toggle Guides dropdown"
            //       >
            //         <ChevronDown
            //           size={14}
            //           className={`transition-transform ${
            //             guideOpen ? "rotate-180" : ""
            //           }`}
            //         />
            //       </button>
            //     )}
            //   </div>

            //   {/* Guides Dropdown */}
            //   {item.hasDropdown && guideOpen && (
            //     <div className="absolute left-0 top-full z-50 w-72 pt-3">
            //       <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
            //         {guideItems.map((guide) => (
            //           <button
            //             key={guide.label}
            //             onClick={() => navigate(guide.page)}
            //             className={`w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition hover:bg-[#edf6ff] hover:text-[#174f84] ${
            //               page === guide.page
            //                 ? "bg-[#edf6ff] text-[#174f84]"
            //                 : "text-slate-700"
            //             }`}
            //           >
            //             {guide.label}
            //           </button>
            //         ))}
            //       </div>
            //     </div>
            //   )}
            // </div>
            <div
  key={item.label}
  className="relative"
  onMouseEnter={() => item.hasDropdown && setGuideOpen(true)}
  onMouseLeave={() => item.hasDropdown && setGuideOpen(false)}
>
  <button
    onClick={() => {
      if (item.hasDropdown) {
        go("examples");
        setGuideOpen(false);
      } else {
        navigate(item.page);
      }
    }}
    className={`nav-link whitespace-nowrap ${
      page === item.page || (item.hasDropdown && guideItems.some((g) => g.page === page))
        ? "active"
        : ""
    }`}
  >
    <span className="inline-flex items-center gap-1">
      {item.label}

      {item.hasDropdown && (
        <ChevronDown
          size={14}
          className={`transition-transform duration-200 ${
            guideOpen ? "rotate-180" : ""
          }`}
        />
      )}
    </span>
  </button>

  {item.hasDropdown && guideOpen && (
    <div className="absolute left-0 top-full z-50 w-72 pt-3">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
        {guideItems.map((guide) => (
          <button
            key={guide.label}
            onClick={() => navigate(guide.page)}
            className={`w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition hover:bg-[#edf6ff] hover:text-[#174f84] ${
              page === guide.page
                ? "bg-[#edf6ff] text-[#174f84] font-semibold"
                : "text-slate-700"
            }`}
          >
            {guide.label}
          </button>
        ))}
      </div>
    </div>
  )}
</div>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-50 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} size={18} />
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="animate-in fade-in border-t border-slate-100 bg-white px-5 py-4 shadow-lg duration-150 lg:hidden">
          <div className="mx-auto flex max-w-xl flex-col gap-1">
            {navItems.map((item) => (
              <div key={item.label}>
                <div className="flex items-center">
                  {/* Main Navigation */}
                  <button
                    onClick={() => navigate(item.page)}
                    className={`flex-1 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                      page === item.page
                        ? "bg-[#edf6ff] font-semibold text-[#174f84]"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </button>

                  {/* Mobile Dropdown Arrow */}
                  {item.hasDropdown && (
                    <button
                      onClick={() =>
                        setMobileGuideOpen(!mobileGuideOpen)
                      }
                      className="rounded-lg p-3 text-slate-600 hover:bg-slate-100"
                      aria-label="Toggle Guides dropdown"
                    >
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${
                          mobileGuideOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {/* Mobile Guides Submenu */}
                {item.hasDropdown && mobileGuideOpen && (
                  <div className="ml-4 mt-1 flex flex-col border-l-2 border-[#dceaf7] pl-3">
                    {guideItems.map((guide) => (
                      <button
                        key={guide.label}
                        onClick={() => navigate(guide.page)}
                        className="rounded-lg px-4 py-2.5 text-left text-sm text-slate-600 transition hover:bg-[#edf6ff] hover:text-[#174f84]"
                      >
                        {guide.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Mobile Calculator CTA */}
            <div className="pt-3">
              <button
                onClick={() => navigate("calculator")}
                className="button-primary w-full justify-center py-3"
              >
                <Icon name="calculator" size={17} />
                <span>Open calculator</span>
                <Icon name="arrow" size={15} />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}