"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  MessageCircle,
  Play,
  Rocket,
  Sparkles,
  Users
} from "lucide-react";
import { FcMark } from "@/components/brand/BrandMark";
import Magnetic from "@/components/motion/Magnetic";
import { useReveal } from "@/components/motion/useReveal";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { SCHOLARSHIP_FORM_URL } from "@/lib/site";

const features = [
  { label: "Live Tutors", icon: Users },
  { label: "Real Projects", icon: Rocket },
  { label: "Collaborate", icon: MessageCircle }
];

const stats = [
  { label: "Courses", value: "20+", count: 20, suffix: "+", description: "In-Demand Courses", icon: BookOpen },
  { label: "Learning", value: "Live", description: "Interactive Learning", icon: Play },
  { label: "Tutors", value: "Expert", description: "Tutors & Mentors", icon: GraduationCap },
  { label: "Community", value: "Community", description: "Built for Growth", icon: Users }
];

export default function Hero() {
  const root = useRef(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        const split = SplitText.create(q("[data-hero-title]"), { type: "chars,words", charsClass: "will-change-transform" });
        tl.from(q("[data-hero-eyebrow]"), { y: 20, autoAlpha: 0, duration: 0.8 })
          .from(split.chars, { yPercent: 115, rotate: 8, autoAlpha: 0, duration: 1.1, stagger: 0.03 }, "-=0.5")
          .from(q("[data-hero-copy]"), { y: 24, autoAlpha: 0, duration: 0.9 }, "-=0.8")
          .from(q("[data-hero-chip]"), { y: 16, autoAlpha: 0, scale: 0.9, duration: 0.7, stagger: 0.07 }, "-=0.7")
          .from(q("[data-hero-cta]"), { y: 18, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, "-=0.6")
          .from(q("[data-hero-visual]"), { autoAlpha: 0, scale: 0.94, y: 30, duration: 1.4 }, 0.15)
          .from(q("[data-hero-ring]"), { scale: 0.6, autoAlpha: 0, rotate: -40, duration: 1.6 }, 0.25)
          .from(q("[data-hero-widget]"), { autoAlpha: 0, y: 30, scale: 0.9, duration: 1, stagger: 0.12, ease: "back.out(1.6)" }, 0.7)
          .from(q("[data-hero-stats]"), { autoAlpha: 0, y: 40, duration: 1 }, 0.9);

        // Scroll: the composition separates into depth layers as you leave.
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.7 };
        gsap.to(q("[data-depth='1']"), { yPercent: -18, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-depth='2']"), { yPercent: -45, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-depth='3']"), { yPercent: -80, rotate: 6, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-hero-copywrap]"), { y: -60, autoAlpha: 0.2, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-hero-ring-inner]"), { rotate: 120, ease: "none", scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="relative overflow-hidden pb-16 pt-28 md:pt-36 lg:pb-24">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6">
          {/* Copy */}
          <div data-hero-copywrap className="relative z-10 text-center lg:text-left">
            <p data-hero data-hero-eyebrow className="eyebrow">
              <Sparkles aria-hidden="true" size={13} className="text-brand" />
              AI-era skills academy
            </p>

            <h1
              data-hero
              data-hero-title
              className="mt-6 font-display text-[4.2rem] font-extrabold leading-[0.88] tracking-[-0.045em] text-ink sm:text-[6.5rem] lg:text-[7rem] xl:text-[8.2rem]"
            >
              <span className="block">Learn.</span>
              <span className="block">Build.</span>
              <span className="block text-brand">Flourish.</span>
            </h1>

            <p
              data-hero
              data-hero-copy
              className="mx-auto mt-7 max-w-[540px] text-lg leading-relaxed text-muted lg:mx-0"
            >
              Flux Campus is the online-first academy replicating the live classroom in the digital era. Real tutors,
              real community, real outcomes in AI, design, development and more.
            </p>

            <ul className="mt-7 flex flex-wrap justify-center gap-2.5 lg:justify-start" aria-label="What you get">
              {features.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  data-hero
                  data-hero-chip
                  className="glass inline-flex h-10 items-center gap-2 rounded-full pl-1.5 pr-4 text-sm font-medium text-ink"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white">
                    <Icon aria-hidden="true" size={13} strokeWidth={2.4} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
              <span data-hero data-hero-cta className="flex">
                <Magnetic className="w-full sm:w-auto">
                  <Link href="/courses" className="btn btn-primary w-full sm:w-auto">
                    Explore Courses
                    <span className="btn-orb">
                      <ArrowRight aria-hidden="true" size={16} />
                    </span>
                  </Link>
                </Magnetic>
              </span>
              <span data-hero data-hero-cta className="flex">
                <Link href="/whatsapp-enrollment" className="btn btn-glass w-full sm:w-auto">
                  Enroll Now
                </Link>
              </span>
              <span data-hero data-hero-cta className="flex">
                <a
                  href={SCHOLARSHIP_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ink w-full sm:w-auto"
                >
                  <span aria-hidden="true" className="h-2 w-2 animate-pulse-ring rounded-full bg-[#ff4d6d]" />
                  Apply for Scholarship
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </span>
            </div>
          </div>

          {/* Visual composition */}
          <div data-hero data-hero-visual className="relative mx-auto aspect-[1/1] w-full max-w-[600px] [perspective:1200px]">
            {/* orbit ring */}
            <div data-hero data-hero-ring className="absolute inset-[4%] rounded-full">
              <div data-hero-ring-inner className="h-full w-full">
              <svg viewBox="0 0 400 400" className="h-full w-full animate-spin-slow" aria-hidden="true">
                <defs>
                  <linearGradient id="ring" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0" stopColor="var(--brand)" stopOpacity="0.9" />
                    <stop offset="0.5" stopColor="var(--brand)" stopOpacity="0.05" />
                    <stop offset="1" stopColor="var(--brand)" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                <circle cx="200" cy="200" r="196" fill="none" stroke="url(#ring)" strokeWidth="1.2" />
                <circle cx="200" cy="200" r="160" fill="none" stroke="var(--line-strong)" strokeDasharray="2 7" />
                <circle cx="200" cy="4" r="5" fill="var(--brand)" />
                <circle cx="40" cy="300" r="3.5" fill="var(--brand)" opacity="0.6" />
              </svg>
              </div>
            </div>

            {/* glass plinth */}
            <div
              data-depth="1"
              className="glass sheen edge-glow absolute inset-x-[8%] bottom-[6%] top-[16%] overflow-hidden rounded-[44px]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(80% 70% at 50% 35%, color-mix(in oklab, var(--brand) 55%, transparent), transparent 70%)"
                }}
              />
              <div aria-hidden="true" className="absolute -bottom-10 left-1/2 -translate-x-1/2 opacity-[0.12]">
                <FcMark height={260} tone="white" />
              </div>
            </div>

            {/* student */}
            <div data-depth="2" className="absolute inset-x-[2%] bottom-[6%] top-[2%]">
              <Image
                src="/images/hero-student.webp"
                alt="A Flux Campus learner in a branded hoodie working on a laptop"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 600px"
                className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(30,10,80,0.35)]"
              />
            </div>

            {/* Floating widgets (existing content) */}
            <div
              data-hero
              data-hero-widget
              data-depth="3"
              className="glass-strong absolute left-0 top-[18%] hidden rounded-3xl p-4 sm:block lg:-left-6"
            >
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff4d6d] opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff4d6d]" />
                </span>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">Live Class</p>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex -space-x-2">
                  <span className="h-9 w-9 rounded-full border-2 border-[var(--surface)] bg-gradient-to-br from-ink to-brand" />
                  <span className="h-9 w-9 rounded-full border-2 border-[var(--surface)] bg-gradient-to-br from-brand to-[#b7a2ff]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">UI/UX Design</p>
                  <p className="text-xs text-muted">Session live now</p>
                </div>
              </div>
            </div>

            <div
              data-hero
              data-hero-widget
              data-depth="3"
              className="glass-strong absolute bottom-[14%] right-0 hidden rounded-3xl p-4 md:block lg:-right-4"
            >
              <div className="flex items-center justify-between gap-8">
                <p className="text-sm font-semibold text-ink">Project Growth</p>
                <span className="text-sm font-semibold text-brand">+68%</span>
              </div>
              <div className="mt-3 h-14 w-40">
                <svg viewBox="0 0 160 54" aria-hidden="true" className="h-full w-full overflow-visible">
                  <path
                    d="M4 42 C22 32 29 36 43 27 C56 18 65 34 80 22 C95 10 103 22 116 14 C133 3 140 9 156 4"
                    fill="none"
                    stroke="var(--brand)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    pathLength="1"
                    className="[stroke-dasharray:1] [animation:draw_2.4s_1s_var(--ease-out)_both]"
                  />
                  <circle cx="156" cy="4" r="5" fill="var(--brand)" />
                </svg>
              </div>
            </div>

            <div
              data-hero
              data-hero-widget
              data-depth="3"
              className="glass-strong absolute right-[6%] top-[6%] flex h-16 w-16 items-center justify-center rounded-2xl"
            >
              <FcMark height={26} />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div data-hero data-hero-stats className="glass sheen mt-12 rounded-[28px] p-3 sm:p-4 lg:mt-16">
          <dl className="relative grid grid-cols-2 gap-2 lg:grid-cols-4">
            {stats.map(({ label, value, count, suffix, description, icon: Icon }, i) => (
              <div
                key={label}
                className={`flex items-center gap-3.5 rounded-2xl p-3 sm:p-4 ${i > 0 ? "lg:border-l lg:border-line" : ""}`}
              >
                <dt className="sr-only">{label}</dt>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                  <Icon aria-hidden="true" size={19} strokeWidth={2.2} />
                </span>
                <div className="min-w-0">
                  <dd
                    className="font-display text-xl font-bold leading-tight text-ink sm:text-2xl"
                    {...(count ? { "data-anim": "count", "data-value": count, "data-suffix": suffix } : {})}
                  >
                    {value}
                  </dd>
                  <p className="mt-0.5 truncate text-sm text-muted">{description}</p>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
