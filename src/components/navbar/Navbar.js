"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Contact", href: "/contact" },
];

const moreItems = [
  { label: "Live Sessions", href: "/live-sessions" },
  { label: "Certification", href: "/certification" },
  { label: "Job Opportunities", href: "/job-opportunity" },
  { label: "Flux Jobs", href: "/flux-jobs" },
  { label: "Community", href: "/community" },
  { label: "Student Projects", href: "/student-projects" },
  { label: "Blog", href: "/blog" },
  { label: "WhatsApp Enrollment", href: "/whatsapp-enrollment" },
  { label: "Become an Instructor", href: "/become-instructor" },
];

export default function Navbar() {
  const dropdownId = useId();
  const mobileDropdownId = useId();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileMoreOpen, setIsMobileMoreOpen] = useState(false);

  const dropdownBtnRef = useRef(null);
  const dropdownPanelRef = useRef(null);

  const closeDropdown = () => setIsDropdownOpen(false);
  const closeMobileMoreDropdown = () => setIsMobileMoreOpen(false);



  useEffect(() => {

    if (!isDropdownOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDropdown();
        dropdownBtnRef.current?.focus();
      }
    };

    const onPointerDown = (e) => {
      const btn = dropdownBtnRef.current;
      const panel = dropdownPanelRef.current;
      const target = e.target;
      if (!panel || !btn) return;
      if (panel.contains(target) || btn.contains(target)) return;
      closeDropdown();
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isDropdownOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  const brand = useMemo(() => {
    return (
      <div className="flex items-center gap-2.5">
        <img
          src="/logos/fluxcampuslogo.png"
          alt="FluxCampus"
          className="h-8 w-auto"
        />
        <div className="text-[18px] leading-none font-bold tracking-tight">
          <span className="text-[#111111]">Flux</span>
          <span
            className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent"
            aria-label="Campus"
          >
            Campus
          </span>
        </div>
      </div>
    );
  }, []);

  // Inline links to satisfy Next.js "static-components" linting.





  return (
    <header className="w-full bg-[#FFFFFF] border-b border-[#E5E7EB] h-[72px]">
      <div className="mx-auto max-w-[1230px] h-full px-6 md:px-6 sm:px-4">
        <div className="h-full flex items-center justify-between gap-4">
          {/* Left / Brand */}
          <Link href="/" className="flex items-center">{brand}</Link>

          {/* Center / Desktop nav */}
          <nav className="hidden lg:flex items-center">
            <div className="flex items-center gap-[40px]">
              <div className="flex items-center gap-[40px]">
                {navItems.slice(0, 3).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={
                      "text-[14px] font-medium text-[#4B5563] transition-colors hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/20 focus-visible:ring-offset-2 "
                    }
                  >
                    {item.label}
                  </Link>
                ))}

                {/* More dropdown */}

                <div className="relative">
                  <button
                    ref={dropdownBtnRef}
                    type="button"
                    aria-label="More"
                    aria-haspopup="menu"
                    aria-expanded={isDropdownOpen}
                    aria-controls={dropdownId}
                    onClick={() => setIsDropdownOpen((v) => !v)}
                    className={
                      "flex items-center gap-1 text-[13px] font-medium text-[#4B5563] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/20 focus-visible:ring-offset-2"
                    }
                  >
                    <span>More</span>
                    <ChevronDown
                      size={13}
                      className={
                        "transition-transform duration-300 " +
                        (isDropdownOpen ? "rotate-180" : "rotate-0")
                      }
                    />
                  </button>

                  <div
                    id={dropdownId}
                    ref={dropdownPanelRef}
                    role="menu"
                    aria-label="More menu"
                    className={
                      "absolute left-0 top-[calc(100%+12px)] w-[260px] rounded-xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-3 origin-top-left transition-all duration-200 ease-out " +
                      (isDropdownOpen
                        ? "opacity-100 scale-100 pointer-events-auto"
                        : "opacity-0 scale-95 pointer-events-none")
                    }
                  >
                    <div className="flex flex-col gap-1">
                      {moreItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-center h-11 px-3 rounded-lg text-[13px] font-medium text-[#4B5563] hover:bg-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/20 focus-visible:ring-offset-2"
                          onClick={() => {
                            // Close only the mobile menu + its dropdown.
                            setIsMobileMenuOpen(false);
                            closeMobileMoreDropdown();
                            // Do not close the desktop dropdown handler here.
                            closeDropdown();
                          }}
                        >
                          {item.label}
                        </Link>
                      ))}

                    </div>
                  </div>
                </div>


                <Link
                  href="/contact"
                  className={
                    "text-[14px] font-medium text-[#4B5563] transition-colors hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/20 focus-visible:ring-offset-2"
                  }
                >
                  Contact
                </Link>
              </div>
            </div>

          </nav>

          {/* Right / CTA desktop */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/become-instructor"
              className={
                "inline-flex items-center text-[14px] justify-center h-10 px-6 rounded-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] text-white font-semibold transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899]/40 focus-visible:ring-offset-2"
              }
            >
              Enroll Now
            </Link>
          </div>

          {/* Mobile: hamburger */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              type="button"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="inline-flex items-center justify-center h-10 w-10 rounded-full hover:bg-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/20 focus-visible:ring-offset-2"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        className={
          "lg:hidden border-b border-[#E5E7EB] bg-white transition-all duration-300 ease-out overflow-hidden " +
          (isMobileMenuOpen ? "max-h-[800px]" : "max-h-0")
        }
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-4">
          <div className="py-4 flex flex-col gap-3">
            <div className="flex flex-col gap-1 relative">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    "flex items-center h-11 px-3 rounded-lg text-[13px] font-medium text-[#4B5563] hover:bg-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/20 focus-visible:ring-offset-2"
                  }
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    closeMobileMoreDropdown();
                  }}
                >
                  {item.label}
                </Link>
              ))}

              {/* More dropdown (mobile) */}
              <div className="pt-2">
                <div className="relative">
                  <button
                    type="button"
                    aria-label="More"
                    aria-haspopup="menu"
                    aria-expanded={isMobileMoreOpen}
                    aria-controls={mobileDropdownId}
                    onClick={() => setIsMobileMoreOpen((v) => !v)}
                    className="w-full flex items-center justify-between px-3 h-11 rounded-lg hover:bg-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/20 focus-visible:ring-offset-2"
                  >
                    <span className="text-[13px] font-medium text-[#4B5563]">More</span>
                    <ChevronDown
                      size={13}
                      className={
                        "transition-transform duration-300 " +
                        (isMobileMoreOpen ? "rotate-180" : "rotate-0")
                      }
                    />
                  </button>

                  <div
                    id={mobileDropdownId}
                    role="menu"
                    className={
                      "absolute left-0 top-[calc(100%+8px)] w-full rounded-xl bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-2 origin-top-left transition-all duration-200 ease-out z-50 " +
                      (isMobileMoreOpen
                        ? "opacity-100 scale-100 pointer-events-auto"
                        : "opacity-0 scale-95 pointer-events-none")
                    }
                  >
                    <div className="flex flex-col gap-1">
                      {moreItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-center h-11 px-3 rounded-lg text-[13px] font-medium text-[#4B5563] hover:bg-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/20 focus-visible:ring-offset-2"
                          onClick={() => {
                            closeDropdown();
                            setIsMobileMenuOpen(false);
                            closeMobileMoreDropdown();
                          }}
                        >
                          {item.label}
                        </Link>
                      ))}

                    </div>

                  </div>
                </div>
              </div>
            </div>

            {/* CTA at the bottom of the mobile menu */}
            <Link
              href="/become-instructor"
              className={
                "inline-flex items-center justify-center h-10 px-6 rounded-full bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] text-white font-semibold transition-transform duration-300 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4899]/40 focus-visible:ring-offset-2"
              }
              onClick={() => {
                setIsMobileMenuOpen(false);
                closeMobileMoreDropdown();
              }}
            >
              Enroll Now
            </Link>
          </div>
        </div>
      </div>

    </header>
  );
}

