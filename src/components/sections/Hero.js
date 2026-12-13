"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, GraduationCap, Play, Sparkles, Users } from "lucide-react";
import { FcMark } from "@/components/brand/BrandMark";
import Magnetic from "@/components/motion/Magnetic";
import { useReveal } from "@/components/motion/useReveal";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { COURSES } from "@/lib/courses";
import { SCHOLARSHIP_FORM_URL } from "@/lib/site";

// Rotating word = real course tracks taught at Flux Campus.
const TRACKS = ["AI", "Design", "Development", "Data", "Cybersecurity", "Marketing"];

const stats = [
  { label: "Courses", value: "20+", count: 20, suffix: "+", description: "In-Demand Courses", icon: BookOpen },
  { label: "Learning", value: "Live", description: "Interactive Learning", icon: Play },
  { label: "Tutors", value: "Expert", description: "Tutors & Mentors", icon: GraduationCap },
  { label: "Community", value: "Community", description: "Built for Growth", icon: Users }
];

const tickerItems = COURSES.map((c) => c.title);

export default function Hero() {
  const root = useRef(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const frame = q("[data-frame]")[0];
        const words = q("[data-word]");

        // Intro: the frame opens from a pill into a cinematic window.
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.fromTo(
          frame,
          { clipPath: "inset(30% 28% 30% 28% round 999px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.6, ease: "expo.inOut", clearProps: "clipPath" }
        )
          .from(q("[data-media]"), { scale: 1.35, duration: 2.2, ease: "expo.out" }, 0.2)
          .from(q("[data-tint]"), { autoAlpha: 0, duration: 1.4 }, 0.6)
          .from(q("[data-eyebrow]"), { y: 20, autoAlpha: 0, duration: 0.8 }, 1.0)
          .from(q("[data-line]"), { yPercent: 110, duration: 1.2, stagger: 0.1 }, 1.05)
          .from(q("[data-copy]"), { y: 24, autoAlpha: 0, duration: 0.9 }, 1.45)
          .from(q("[data-cta]"), { y: 18, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, 1.55)
          .from(q("[data-widget]"), { y: 30, autoAlpha: 0, scale: 0.9, duration: 1, stagger: 0.15, ease: "back.out(1.6)" }, 1.5)
          .from(q("[data-under]"), { y: 40, autoAlpha: 0, duration: 1, stagger: 0.1 }, 1.6);

        // Rotating track name: each word rolls up and out.
        if (words.length > 1) {
          gsap.set(words.slice(1), { yPercent: 110, opacity: 1 });
          const rot = gsap.timeline({ repeat: -1, delay: 2.6 });
          words.forEach((word, i) => {
            const next = words[(i + 1) % words.length];
            rot
              .to(word, { yPercent: -110, duration: 0.7, ease: "expo.inOut" }, "+=1.6")
              .fromTo(next, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: "expo.inOut" }, "<");
          });
        }

        // Scroll: the window pulls back and the photo drifts.
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 };
        gsap.to(frame, { scale: 0.92, borderRadius: 64, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-media]"), { yPercent: 12, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-content]"), { y: -90, autoAlpha: 0, ease: "none", scrollTrigger: { ...st, end: "60% top" } });
        gsap.to(q("[data-widget]"), { yPercent: -60, ease: "none", stagger: 0.05, scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative px-2.5 pb-10 pt-[84px] sm:px-4 md:pt-[92px]">
      <div
        data-frame
        className="relative isolate h-[calc(100svh-96px)] min-h-[640px] max-h-[980px] overflow-hidden rounded-[30px] bg-[#0c0717] text-white shadow-[0_40px_120px_-40px_rgba(42,14,140,0.55)] md:h-[calc(100svh-108px)] md:rounded-[44px]"
      >
        {/* Photo */}
        <div data-media className="absolute inset-[-6%_0] will-change-transform">
          <Image
            src="/images/hero-flux.webp"
            alt="A young tech professional reviewing work on a tablet beside a row of glowing server racks"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[74%_40%]"
          />
        </div>

        {/* Brand grade + legibility */}
        <div data-tint aria-hidden="true" className="absolute inset-0 bg-[#5B2BE0] mix-blend-color opacity-60" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(12,7,23,0.55) 0%, rgba(12,7,23,0) 26%), linear-gradient(0deg, rgba(12,7,23,0.96) 0%, rgba(12,7,23,0.72) 34%, rgba(12,7,23,0) 70%)"
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(12,7,23,0.92) 0%, rgba(12,7,23,0.7) 34%, rgba(12,7,23,0) 62%)"
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(120%_80%_at_10%_100%,black,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-32 h-[520px] w-[520px] rounded-full bg-[#5B2BE0] opacity-40 blur-[120px]"
        />

        {/* Content */}
        <div
          data-content
          className="relative z-10 flex h-full flex-col justify-end px-5 pb-7 sm:px-10 sm:pb-10 lg:px-16 lg:pb-14"
        >
          <p
            data-eyebrow
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white/85 backdrop-blur-md"
          >
            <Sparkles aria-hidden="true" size={12} className="text-[#b9a4ff]" />
            Live cohorts · AI-era skills
          </p>

          <h1
            id="hero-title"
            className="mt-5 max-w-[15ch] font-display text-[2.9rem] font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-[4.4rem] lg:text-[5.6rem] xl:text-[6.4rem]"
          >
            <span className="sr-only">Your future in tech starts live.</span>
            <span aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
              <span data-line className="block">
                Your future in
              </span>
            </span>
            <span aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
              <span data-line className="relative block">
                {/* Invisible sizer keeps the line height stable */}
                <span className="invisible">Development</span>
                {TRACKS.map((t, i) => (
                  <span
                    key={t}
                    data-word
                    className={`absolute inset-0 bg-gradient-to-r from-[#c9b8ff] via-[#9b7bff] to-[#6c3cff] bg-clip-text text-transparent ${
                      i === 0 ? "" : "opacity-0"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </span>
            </span>
            <span aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
              <span data-line className="block">
                starts <em className="font-display not-italic text-white/55">live.</em>
              </span>
            </span>
          </h1>

          <p data-copy className="mt-5 max-w-[520px] text-base leading-relaxed text-white/75 sm:text-lg">
            Learn in real time with expert tutors, ship portfolio-ready projects, and grow inside a community that
            moves at the speed of tech — from anywhere.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <span data-cta className="flex">
              <Magnetic className="w-full sm:w-auto">
                <Link href="/courses" className="btn btn-primary w-full sm:w-auto">
                  Explore Courses
                  <span className="btn-orb">
                    <ArrowRight aria-hidden="true" size={16} />
                  </span>
                </Link>
              </Magnetic>
            </span>
            <span data-cta className="flex">
              <Link
                href="/whatsapp-enrollment"
                className="btn w-full border border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-white/20 sm:w-auto"
              >
                Enroll Now
              </Link>
            </span>
            <span data-cta className="flex">
              <a
                href={SCHOLARSHIP_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-full text-white/85 hover:text-white sm:w-auto"
              >
                <span aria-hidden="true" className="h-2 w-2 animate-pulse-ring rounded-full bg-[#ff4d6d]" />
                Apply for Scholarship
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </span>
          </div>
        </div>

        {/* Floating glass widgets (desktop) */}
        <div
          data-widget
          className="absolute right-6 top-6 z-10 hidden w-[230px] rounded-3xl border border-white/15 bg-[#0c0717]/45 p-4 backdrop-blur-xl lg:block xl:right-10 xl:top-8"
        >
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff4d6d] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff4d6d]" />
            </span>
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-white/60">Live Class</p>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex -space-x-2">
              <span className="h-9 w-9 rounded-full border-2 border-[#0c0717] bg-gradient-to-br from-[#2a1470] to-[#5B2BE0]" />
              <span className="h-9 w-9 rounded-full border-2 border-[#0c0717] bg-gradient-to-br from-[#5B2BE0] to-[#b7a2ff]" />
            </div>
            <div>
              <p className="text-sm font-semibold">UI/UX Design</p>
              <p className="text-xs text-white/60">Session live now</p>
            </div>
          </div>
        </div>

        <div
          data-widget
          className="absolute bottom-8 right-6 z-10 hidden rounded-3xl border border-white/15 bg-[#0c0717]/45 p-4 backdrop-blur-xl xl:right-10 xl:block"
        >
          <div className="flex items-center justify-between gap-8">
            <p className="text-sm font-semibold">Project Growth</p>
            <span className="text-sm font-semibold text-[#b9a4ff]">+68%</span>
          </div>
          <div className="mt-3 h-12 w-40">
            <svg viewBox="0 0 160 54" aria-hidden="true" className="h-full w-full overflow-visible">
              <path
                d="M4 42 C22 32 29 36 43 27 C56 18 65 34 80 22 C95 10 103 22 116 14 C133 3 140 9 156 4"
                fill="none"
                stroke="#9b7bff"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength="1"
                className="[stroke-dasharray:1] [animation:draw_2.4s_2s_var(--ease-out)_both]"
              />
              <circle cx="156" cy="4" r="5" fill="#b9a4ff" />
            </svg>
          </div>
        </div>

        <div
          data-widget
          aria-hidden="true"
          className="absolute right-[280px] top-6 z-10 hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl lg:flex xl:right-[300px] xl:top-8"
        >
          <FcMark height={22} tone="white" />
        </div>
      </div>

      {/* Course ticker */}
      <div data-under className="relative mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <ul className="animate-marquee flex w-max items-center gap-3 pr-3" aria-label="Courses at Flux Campus">
          {[...tickerItems, ...tickerItems].map((title, i) => (
            <li
              key={`${title}-${i}`}
              aria-hidden={i >= tickerItems.length ? "true" : undefined}
              className="glass-soft flex h-11 items-center gap-2.5 whitespace-nowrap rounded-full px-4 text-sm font-medium text-ink"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
              {title}
            </li>
          ))}
        </ul>
      </div>

      {/* Stats */}
      <div className="container-x mt-5">
        <dl data-under className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {stats.map(({ label, value, count, suffix, description, icon: Icon }) => (
            <div key={label} className="glass sheen flex items-center gap-3.5 rounded-[22px] p-4 sm:p-5">
              <dt className="sr-only">{label}</dt>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                <Icon aria-hidden="true" size={18} strokeWidth={2.2} />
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
    </section>
  );
}
