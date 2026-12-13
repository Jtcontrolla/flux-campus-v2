"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { MORE_LINKS, NAV_LINKS } from "@/lib/constants";
import { SOCIAL_LINKS } from "@/lib/site";
import BrandLockup from "@/components/brand/BrandMark";
import ThemeToggle from "@/components/theme/ThemeToggle";
import SocialIcon from "@/components/ui/SocialIcon";
import { gsap, useGSAP } from "@/lib/gsap";

const LABELS = {
  "Job Opportunity": "Job Opportunities",
  "Become Instructor": "Become an Instructor"
};
const moreLinks = MORE_LINKS.map((l) => ({ ...l, name: LABELS[l.name] || l.name }));

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Hamburger({ open }) {
  return (
    <span aria-hidden="true" className="relative flex h-4 w-5 flex-col justify-between">
      <span className={`h-[2px] w-5 rounded-full bg-current transition-transform duration-500 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
      <span className={`h-[2px] w-3.5 self-end rounded-full bg-current transition-all duration-300 ${open ? "scale-x-0 opacity-0" : ""}`} />
      <span className={`h-[2px] w-5 rounded-full bg-current transition-transform duration-500 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicator, setIndicator] = useState(null);
  const linksRef = useRef(null);
  const moreRef = useRef(null);
  const sheetRef = useRef(null);

  const moreActive = moreLinks.some((l) => isActive(pathname, l.href));

  // Close menus on route change (state adjusted during render, no effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMoreOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDown = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobileOpen]);

  // Sliding active indicator under desktop links.
  useLayoutEffect(() => {
    const measure = () => {
      const root = linksRef.current;
      if (!root) return;
      const active = root.querySelector("[data-active='true']");
      if (!active) return setIndicator(null);
      setIndicator({ left: active.offsetLeft, width: active.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pathname, scrolled]);

  useGSAP(
    () => {
      if (!mobileOpen || !sheetRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(sheetRef.current.querySelectorAll("[data-sheet-item]"), {
        y: 28,
        autoAlpha: 0,
        duration: 0.6,
        stagger: 0.035,
        ease: "power3.out"
      });
    },
    { dependencies: [mobileOpen] }
  );

  const linkBase =
    "relative z-10 inline-flex h-9 items-center rounded-full px-3.5 text-[0.9rem] font-medium transition-colors duration-200";

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-4">
      <nav
        aria-label="Main navigation"
        className={`pointer-events-auto glass-strong flex w-full items-center justify-between gap-3 rounded-full pl-4 pr-2 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] md:pl-5 ${
          scrolled ? "h-14 max-w-[1040px] shadow-[0_18px_50px_-20px_rgba(42,20,110,0.35)]" : "h-16 max-w-[1240px]"
        }`}
      >
        <Link href="/" aria-label="Flux Campus home" className="flex shrink-0 items-center rounded-full">
          <BrandLockup markHeight={scrolled ? 24 : 27} wordHeight={scrolled ? 14 : 16} className="transition-all duration-500" />
        </Link>

        <div ref={linksRef} className="relative hidden items-center lg:flex">
          {indicator ? (
            <span
              aria-hidden="true"
              className="absolute top-1/2 h-9 -translate-y-1/2 rounded-full bg-brand-soft transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
              style={{ left: indicator.left, width: indicator.width }}
            />
          ) : null}
          {NAV_LINKS.slice(0, 3).map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                data-active={active}
                aria-current={active ? "page" : undefined}
                className={`${linkBase} ${active ? "text-brand" : "text-muted hover:text-ink"}`}
              >
                {link.name}
              </Link>
            );
          })}

          <div ref={moreRef} className="relative" data-active={moreActive}>
            <button
              type="button"
              aria-expanded={moreOpen}
              aria-controls="more-menu"
              onClick={() => setMoreOpen((v) => !v)}
              className={`${linkBase} gap-1 ${moreActive ? "text-brand" : "text-muted hover:text-ink"}`}
            >
              More
              <ChevronDown aria-hidden="true" size={15} className={`transition-transform duration-300 ${moreOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              id="more-menu"
              className={`glass-strong absolute left-1/2 top-[calc(100%+14px)] w-[520px] -translate-x-1/2 rounded-3xl p-2.5 transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
                moreOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
              }`}
            >
              <ul className="grid grid-cols-2 gap-1">
                {moreLinks.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                          active ? "bg-brand-soft text-brand" : "text-ink-2 hover:bg-[var(--glass)] hover:text-ink"
                        }`}
                      >
                        {item.name}
                        <ArrowUpRight
                          aria-hidden="true"
                          size={15}
                          className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {(() => {
            const link = NAV_LINKS[3];
            const active = isActive(pathname, link.href);
            return (
              <Link
                href={link.href}
                data-active={active}
                aria-current={active ? "page" : undefined}
                className={`${linkBase} ${active ? "text-brand" : "text-muted hover:text-ink"}`}
              >
                {link.name}
              </Link>
            );
          })()}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/whatsapp-enrollment" className="btn btn-primary hidden min-h-10 px-5 text-sm sm:inline-flex">
            Enroll Now
            <span className="btn-orb !h-7 !w-7">
              <ArrowUpRight aria-hidden="true" size={15} />
            </span>
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink text-[var(--bg)] lg:hidden"
          >
            <Hamburger open={mobileOpen} />
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <div
        id="mobile-menu"
        ref={sheetRef}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`pointer-events-auto glass-strong fixed inset-x-3 bottom-3 top-[84px] flex flex-col overflow-y-auto rounded-[28px] p-5 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] lg:hidden ${
          mobileOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-4 opacity-0"
        }`}
      >
        <ul className="flex flex-col">
          {[...NAV_LINKS].map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href} data-sheet-item>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-line py-3.5 font-display text-2xl font-semibold ${
                    active ? "text-brand" : "text-ink"
                  }`}
                >
                  {link.name}
                  <ArrowUpRight aria-hidden="true" size={20} className="text-subtle" />
                </Link>
              </li>
            );
          })}
        </ul>
        <p data-sheet-item className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-subtle">
          Explore more
        </p>
        <ul className="mt-2 grid grid-cols-2 gap-2">
          {moreLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href} data-sheet-item>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-12 items-center rounded-2xl border px-3.5 py-2.5 text-sm font-medium ${
                    active ? "border-brand bg-brand-soft text-brand" : "border-line bg-[var(--glass)] text-ink-2"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
        <div data-sheet-item className="mt-auto pt-6">
          <Link href="/whatsapp-enrollment" className="btn btn-primary w-full">
            Enroll Now
            <span className="btn-orb">
              <ArrowUpRight aria-hidden="true" size={16} />
            </span>
          </Link>
          {SOCIAL_LINKS.length ? (
            <ul className="mt-4 flex justify-center gap-2">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Flux Campus on ${s.label}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink-2"
                  >
                    <SocialIcon id={s.id} />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </header>
  );
}
