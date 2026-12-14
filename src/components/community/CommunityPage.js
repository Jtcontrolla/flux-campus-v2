"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Bot,
  ChartLine,
  CodeXml,
  Megaphone,
  Palette,
  Rocket,
  Share2,
  ShieldCheck,
  SquareKanban,
  Users
} from "lucide-react";
import Magnetic from "@/components/motion/Magnetic";
import TiltCard from "@/components/motion/TiltCard";
import { useReveal } from "@/components/motion/useReveal";
import PageHero from "@/components/ui/PageHero";
import SocialIcon from "@/components/ui/SocialIcon";
import { WHATSAPP_COMMUNITY_URL } from "@/lib/site";

// Photos: Unsplash (self-hosted under /images/community).
const communities = [
  { title: "Designers", description: "UI, UX and product designers shipping work.", members: "500+ members", image: "/images/community/designers.webp", icon: Palette },
  { title: "Developers", description: "Frontend, backend, mobile and no-code builders.", members: "500+ members", image: "/images/community/developers.webp", icon: CodeXml },
  { title: "AI Learners", description: "Prompting, agents, automation, ML.", members: "500+ members", image: "/images/community/ai.webp", icon: Bot },
  { title: "Marketers", description: "Growth, SEO, paid, content & lifecycle.", members: "500+ members", image: "/images/community/marketers.webp", icon: Megaphone },
  { title: "Founders", description: "Operators building real businesses.", members: "500+ members", image: "/images/community/founders.webp", icon: Rocket },
  { title: "Cybersecurity", description: "Blue/red team, SOC analysts, learners.", members: "500+ members", image: "/images/community/cybersecurity.webp", icon: ShieldCheck },
  {
    title: "Content & Social Media Management",
    description: "Content creation, social media strategy, brand growth and engagement.",
    members: "500+ members",
    image: "/images/community/content.webp",
    icon: Share2
  },
  { title: "Data Analytics", description: "Learn data analysis, visualization and business intelligence.", members: "500+ members", image: "/images/community/data.webp", icon: ChartLine },
  { title: "Product Managers", description: "Build products, manage teams and drive growth.", members: "500+ members", image: "/images/community/product.webp", icon: SquareKanban }
];

function JoinButton({ label, className = "" }) {
  return (
    <a
      href={WHATSAPP_COMMUNITY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`btn btn-ink hover:text-white ${className}`}
      style={{ "--btn-fill": "#1fb855" }}
    >
      <SocialIcon id="whatsapp" size={17} />
      Join the community
      <ArrowUpRight aria-hidden="true" size={16} />
    </a>
  );
}

export default function CommunityPage() {
  const root = useRef(null);
  useReveal(root);

  return (
    <main className="overflow-x-clip">
      <PageHero
        image="/images/heroes/community.webp"
        imagePosition="50% 50%"
        eyebrow="Community"
        title={
          <>
            Pick your <span className="text-brand">tribe.</span>
          </>
        }
        description="Join active communities on Telegram and WhatsApp."
      />

      <div ref={root}>
        {/* Intro */}
        <section className="container-x pt-16 md:pt-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow" data-anim="fade-up">
                <Users aria-hidden="true" size={13} className="text-brand" />
                {communities.length} communities
              </p>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.02] text-ink sm:text-5xl" data-anim="lines">
                Learn with people who do <span className="text-brand">what you want to do.</span>
              </h2>
            </div>
            <p className="max-w-sm text-muted" data-anim="fade-up" data-delay="0.1">
              Every track has its own space for questions, feedback, opportunities and accountability.
            </p>
          </div>
        </section>

        {/* Names strip */}
        <div
          className="mt-12 overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
          aria-hidden="true"
        >
          <ul className="animate-marquee flex w-max gap-3 pr-3">
            {[...communities, ...communities].map((c, i) => (
              <li
                key={`${c.title}-${i}`}
                className="glass-soft flex items-center gap-2.5 whitespace-nowrap rounded-full py-2 pl-2.5 pr-5 font-display text-base font-semibold text-ink/75"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <c.icon size={15} />
                </span>
                {c.title}
              </li>
            ))}
          </ul>
        </div>

        {/* Cards */}
        <section className="section-y !pt-14" aria-label="Communities">
          <ul className="container-x grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" data-anim="cards">
            {communities.map((community, i) => {
              const Icon = community.icon;
              return (
                <li key={community.title}>
                  <TiltCard
                    as="article"
                    max={5}
                    className="glass-strong relative flex h-full flex-col overflow-hidden rounded-[30px] p-2"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[#111114]">
                      <Image
                        src={community.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                        className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover/tilt:scale-110"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/25 transition-opacity duration-500 group-hover/tilt:opacity-80"
                      />
                      <span className="absolute left-3 top-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-white backdrop-blur-md transition-transform duration-500 group-hover/tilt:-rotate-12 group-hover/tilt:scale-110">
                        <Icon aria-hidden="true" size={19} />
                      </span>
                      <span className="absolute right-4 top-4 font-mono text-xs text-white/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#25d366]" />
                        {community.members}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
                      <h2 className="font-display text-2xl font-bold leading-tight text-ink">{community.title}</h2>
                      <p className="mt-2 flex-1 text-muted">{community.description}</p>
                      <JoinButton label={`Join the ${community.title} community on WhatsApp`} className="mt-6 w-full" />
                    </div>
                  </TiltCard>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Closing CTA */}
        <section className="container-x pb-20 md:pb-28">
          <div
            className="slab-ink relative overflow-hidden rounded-[36px] px-6 py-14 text-center md:px-12 md:py-20"
            data-anim="mask"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#25d366]/15 blur-3xl"
            />
            <h2 className="relative font-display text-4xl font-bold text-white sm:text-5xl" data-anim="words">
              Not sure which tribe fits?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/70" data-anim="fade-up">
              Join the main Flux Campus community and the admins will point you to the right group.
            </p>
            <div className="relative mt-8 flex justify-center" data-anim="fade-up" data-delay="0.1">
              <Magnetic>
                <a
                  href={WHATSAPP_COMMUNITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp px-7"
                  style={{ "--btn-fill": "rgba(255,255,255,0.18)" }}
                >
                  <SocialIcon id="whatsapp" size={18} />
                  Join on WhatsApp
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </Magnetic>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
