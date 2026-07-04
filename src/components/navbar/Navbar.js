"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { MORE_LINKS, NAV_LINKS } from "@/lib/constants";

const moreLinks = MORE_LINKS.map((link) => {
  const labels = {
    "Job Opportunity": "Job Opportunities",
    "Become Instructor": "Become an Instructor",
  };

  return {
    ...link,
    name: labels[link.name] || link.name,
  };
});

const desktopLinks = [
  ...NAV_LINKS.slice(0, 3),
  { name: "More", href: "#more", isDropdown: true },
  NAV_LINKS[3],
];

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

function AnimatedHamburger({ isOpen }) {
  return (
    <span
      aria-hidden="true"
      className="relative flex h-5 w-5 items-center justify-center"
    >
      <span
        className={`absolute block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
          isOpen ? "rotate-45" : "-translate-y-[6px]"
        }`}
      />
      <span
        className={`absolute block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
          isOpen ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
        }`}
      />
      <span
        className={`absolute block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
          isOpen ? "-rotate-45" : "translate-y-[6px]"
        }`}
      />
    </span>
  );
}

export default function Navbar() {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobileMoreOpen, setIsMobileMoreOpen] = useState(false);
  const moreRef = useRef(null);

  useEffect(() => {
    function handlePointerDown(event) {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setIsMoreOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsMoreOpen(false);
        setIsMobileOpen(false);
        setIsMobileMoreOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenus = () => {
    setIsMoreOpen(false);
    setIsMobileOpen(false);
    setIsMobileMoreOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5E7EB] bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[72px] w-full max-w-[1280px] items-center justify-between px-4 md:px-6"
      >
        <Link
          href="/"
          aria-label="Flux Campus home"
          className={`flex shrink-0 items-center gap-2 ${focusClasses}`}
          onClick={closeMenus}
        >
          <Image
            src="/logos/fluxcampuslogo.png"
            alt=""
            width={575}
            height={440}
            priority
            className="h-[22px] w-auto lg:h-[22px] lg:w-auto object-contain"
          />
          <span className="text-[18px] lg:text-[20px] font-bold leading-none tracking-normal sm:text-[28px]">
            <span className="text-[#111111]">Flux</span>
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
              Campus
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex xl:gap-10">
          {desktopLinks.map((link) =>
            link.isDropdown ? (
              <div key={link.name} ref={moreRef} className="relative">
                <button
                  type="button"
                  aria-expanded={isMoreOpen}
                  aria-controls="more-menu"
                  className={`flex h-10 items-center gap-1.5 text-base lg:text-[14px] font-medium text-[#4B5563] transition-colors duration-200 hover:text-[#111111] ${focusClasses}`}
                  onClick={() => setIsMoreOpen((current) => !current)}
                >
                  <span>{link.name}</span>
                  <ChevronDown
                    aria-hidden="true"
                    size={14}
                    strokeWidth={2}
                    className={`transition-transform duration-300 ${isMoreOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <div
                  id="more-menu"
                  className={`absolute left-1/2 top-[48px] w-[260px] -translate-x-1/2 rounded-xl bg-white p-3 shadow-[0_16px_40px_rgba(17,17,17,0.12)] ring-1 ring-black/5 transition-all duration-200 ease-out ${
                    isMoreOpen
                      ? "visible translate-y-0 opacity-100"
                      : "invisible -translate-y-2 opacity-0"
                  }`}
                >
                  <div className="flex flex-col">
                    {moreLinks.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={`flex h-11 items-center rounded-lg px-3 text-[14px] font-medium text-[#4B5563] transition-colors duration-200 hover:bg-[#F5F5F5] hover:text-[#111111] ${focusClasses}`}
                        onClick={closeMenus}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.name}
                href={link.href}
                className={`flex h-10 items-center text-base font-medium text-[#4B5563] transition-colors duration-200 hover:text-[#111111] ${focusClasses}`}
                onClick={closeMenus}
              >
                {link.name}
              </Link>
            ),
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/whatsapp-enrollment"
            className={`hidden h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] px-6 lg:text-[14px] text-[15px] font-semibold text-white shadow-sm transition duration-300 hover:scale-105 sm:flex ${focusClasses}`}
            onClick={closeMenus}
          >
            Enroll Now
          </Link>

          <button
            type="button"
            aria-label={
              isMobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-[#111111] transition-colors duration-200 hover:bg-[#F5F5F5] lg:hidden ${focusClasses}`}
            onClick={() => {
              setIsMobileOpen((current) => {
                if (current) {
                  setIsMobileMoreOpen(false);
                }

                return !current;
              });
            }}
          >
            <AnimatedHamburger isOpen={isMobileOpen} />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-[#E5E7EB] bg-white transition-[max-height,opacity] duration-300 ease-out lg:hidden ${
          isMobileOpen ? "max-h-[760px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col px-4 py-3">
          {NAV_LINKS.slice(0, 3).map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`flex h-11 items-center rounded-lg px-3 text-base font-medium text-[#4B5563] transition-colors duration-200 hover:bg-[#F5F5F5] hover:text-[#111111] ${focusClasses}`}
              onClick={closeMenus}
            >
              {link.name}
            </Link>
          ))}

          <button
            type="button"
            aria-expanded={isMobileMoreOpen}
            aria-controls="mobile-more-menu"
            className={`flex h-11 items-center justify-between rounded-lg px-3 text-base font-medium text-[#4B5563] transition-colors duration-200 hover:bg-[#F5F5F5] hover:text-[#111111] ${focusClasses}`}
            onClick={() => setIsMobileMoreOpen((current) => !current)}
          >
            <span>More</span>
            <ChevronDown
              aria-hidden="true"
              size={18}
              strokeWidth={2}
              className={`transition-transform duration-300 ${isMobileMoreOpen ? "rotate-180" : ""}`}
            />
          </button>

          <div
            id="mobile-more-menu"
            className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
              isMobileMoreOpen
                ? "max-h-[440px] opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="flex flex-col py-1 pl-3">
              {moreLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex h-11 items-center rounded-lg px-3 text-[16px] font-medium text-[#4B5563] transition-colors duration-200 hover:bg-[#F5F5F5] hover:text-[#111111] ${focusClasses}`}
                  onClick={closeMenus}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href={NAV_LINKS[3].href}
            className={`flex h-11 items-center rounded-lg px-3 text-base font-medium text-[#4B5563] transition-colors duration-200 hover:bg-[#F5F5F5] hover:text-[#111111] ${focusClasses}`}
            onClick={closeMenus}
          >
            {NAV_LINKS[3].name}
          </Link>

          <Link
            href="/whatsapp-enrollment"
            className={`mt-3 flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] px-6 text-[15px] font-semibold text-white shadow-sm transition duration-300 hover:scale-[1.02] ${focusClasses}`}
            onClick={closeMenus}
          >
            Enroll Now
          </Link>
        </div>
      </div>
    </header>
  );
}
