"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Users } from "lucide-react";
import TiltCard from "@/components/motion/TiltCard";
import { useReveal } from "@/components/motion/useReveal";
import PageHero from "@/components/ui/PageHero";
import SocialIcon from "@/components/ui/SocialIcon";
import { WHATSAPP_COMMUNITY_URL } from "@/lib/site";

const communities = [
  { title: "Designers", description: "UI, UX and product designers shipping work.", members: "500+ members", image: "/communityimages/designer.png" },
  { title: "Developers", description: "Frontend, backend, mobile and no-code builders.", members: "500+ members", image: "/communityimages/developers.png" },
  { title: "AI Learners", description: "Prompting, agents, automation, ML.", members: "500+ members", image: "/communityimages/ai_learner.jpg" },
  { title: "Marketers", description: "Growth, SEO, paid, content & lifecycle.", members: "500+ members", image: "/communityimages/marketers.png" },
  { title: "Founders", description: "Operators building real businesses.", members: "500+ members", image: "/communityimages/founders.png" },
  { title: "Cybersecurity", description: "Blue/red team, SOC analysts, learners.", members: "500+ members", image: "/communityimages/cybersecurity.png" },
  {
    title: "Content & Social Media Management",
    description: "Content creation, social media strategy, brand growth and engagement.",
    members: "500+ members",
    image: "/communityimages/content.png"
  },
  { title: "Data Analytics", description: "Learn data analysis, visualization and business intelligence.", members: "500+ members", image: "/communityimages/data.png" },
  { title: "Product Managers", description: "Build products, manage teams and drive growth.", members: "500+ members", image: "/communityimages/product.png" }
];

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
        <div className="mt-12 overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]" aria-hidden="true">
          <ul className="animate-marquee flex w-max gap-4">
            {[...communities, ...communities].map((c, i) => (
              <li key={`${c.title}-${i}`} className="glass-soft whitespace-nowrap rounded-full px-5 py-2 font-display text-lg font-semibold text-ink/70">
                {c.title}
              </li>
            ))}
          </ul>
        </div>

        <section className="section-y" aria-label="Communities">
          <ul className="container-x grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" data-anim="stagger">
            {communities.map((community) => (
              <li key={community.title}>
                <TiltCard as="article" max={6} className="glass sheen relative flex h-full flex-col overflow-hidden rounded-[28px] p-2.5">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[22px]">
                    <Image
                      src={community.image}
                      alt={community.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className="object-cover transition-transform duration-1000 group-hover/tilt:scale-110"
                    />
                    <span className="glass-strong absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-ink">
                      <Users aria-hidden="true" size={13} />
                      {community.members}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4 pt-5">
                    <h2 className="font-display text-2xl font-bold leading-tight text-ink">{community.title}</h2>
                    <p className="mt-2 flex-1 text-muted">{community.description}</p>
                    <a
                      href={WHATSAPP_COMMUNITY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Join the ${community.title} community on WhatsApp`}
                      className="btn btn-primary mt-6 w-full"
                    >
                      <SocialIcon id="whatsapp" size={16} />
                      Join
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </a>
                  </div>
                </TiltCard>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
