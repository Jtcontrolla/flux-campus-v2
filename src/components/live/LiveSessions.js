"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, User } from "lucide-react";
import TiltCard from "@/components/motion/TiltCard";
import { useReveal } from "@/components/motion/useReveal";
import PageHero from "@/components/ui/PageHero";

const liveSessions = [
  { id: 1, offset: 0, title: "AI Tools for Operators", slots: ["11:44 AM", "1:00 PM", "5:00 PM"], speaker: "Tobi Adenkule", img: "/images/ai-tools.jpg", path: "/whatsapp-enrollment" },
  { id: 2, offset: 2, title: "Designing for AI era", slots: ["10:00 AM", "2:00 PM", "6:00 PM"], speaker: "Amaka Obi", img: "/images/ai-design.jpg", path: "/whatsapp-enrollment" },
  { id: 3, offset: 4, title: "Shipping with Next.js", slots: ["11:30 AM", "3:30 PM", "5:30 PM"], speaker: "Daniel Okafor", img: "/images/nextjs-shipping.jpg", path: "/whatsapp-enrollment" },
  { id: 4, offset: 5, title: "Cybersecurity 101 AMA", slots: ["9:00 AM", "11:00 AM", "4:00 PM"], speaker: "Ifeoma Nwosu", img: "/images/cybersecurity.jpg", path: "/whatsapp-enrollment" },
  { id: 5, offset: 7, title: "Performance Marketing masterclass", slots: ["12:00 PM", "3:00 PM", "5:00 PM"], speaker: "Chike Eze", img: "/images/marketing.jpg", path: "/whatsapp-enrollment" },
  { id: 6, offset: 9, title: "Founder OS: idea -> MVP", slots: ["10:00 AM", "1:00 PM", "6:00 PM"], speaker: "Kemi Adebayo", img: "/images/founder-os.jpg", path: "/whatsapp-enrollment" }
];

const fmtDate = (now, daysAhead) => {
  const d = new Date(now);
  d.setDate(d.getDate() + daysAhead);
  return new Intl.DateTimeFormat("en-US", { weekday: "long", month: "short", day: "numeric" }).format(d);
};

const fmtClock = (now) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }).format(now);

// Dates and the clock depend on the visitor's current time, so they are only
// rendered after mount (avoids server/client hydration mismatches).
function useNow() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  return now;
}

export default function LiveSessions() {
  const root = useRef(null);
  const now = useNow();
  const [pickedSlots, setPickedSlots] = useState({});
  useReveal(root);

  return (
    <main className="overflow-x-clip">
      <PageHero
        image="/images/heroes/live.webp"
        imagePosition="50% 55%"
        eyebrow="Live Sessions"
        title={
          <>
            Upcoming <span className="text-brand">live classes</span>
          </>
        }
        description="Free and cohort sessions, Show up, learn, ask anything"
      >
        <div className="glass-strong mt-8 inline-flex items-center gap-3 rounded-full py-2.5 pl-4 pr-5" data-hero data-anim="fade-up" data-delay="0.35" data-start="top bottom">
          <span className="relative flex h-2.5 w-2.5">
            <span aria-hidden="true" className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--danger)] opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--danger)]" />
          </span>
          <span className="font-mono text-sm tabular-nums text-ink" aria-live="off">
            <strong>{now ? fmtClock(now) : "Connecting..."}</strong>
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">WAT</span>
        </div>
      </PageHero>

      <section ref={root} className="section-y" aria-label="Upcoming sessions">
        <ul className="container-x grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" data-anim="stagger">
          {liveSessions.map((session) => {
            const picked = pickedSlots[session.id];
            return (
              <li key={session.id}>
                <TiltCard
                  as="article"
                  max={5}
                  className={`flex h-full flex-col overflow-hidden rounded-[28px] p-2.5 transition-shadow duration-500 ${
                    picked ? "glass-strong shadow-[0_30px_70px_-30px_var(--brand-glow)] ring-2 ring-brand" : "glass sheen"
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[22px]">
                    <Image src={session.img} alt={session.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover transition-transform duration-1000 group-hover/tilt:scale-110" />
                    <span className="glass-strong absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-ink">
                      <Calendar aria-hidden="true" size={13} />
                      {now ? fmtDate(now, session.offset) : "Upcoming"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-4 pt-5">
                    <h2 className="font-display text-xl font-bold leading-snug text-ink">{session.title}</h2>
                    <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted">
                      <User aria-hidden="true" size={15} className="text-brand" />
                      {session.speaker}
                    </p>

                    <fieldset className="mt-5">
                      <legend className="mb-2 inline-flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-subtle">
                        <Clock aria-hidden="true" size={13} />
                        Pick a time (WAT)
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {session.slots.map((slot) => {
                          const active = picked === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setPickedSlots((p) => ({ ...p, [session.id]: slot }))}
                              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-[background-color,color,transform] duration-300 active:scale-95 ${
                                active ? "bg-brand text-white" : "glass-soft text-ink hover:text-brand"
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <Link href={session.path} className={`btn mt-6 w-full ${picked ? "btn-primary" : "btn-glass"}`}>
                      {picked ? `Join ${picked} Session` : "Join Session"}
                      <ArrowUpRight aria-hidden="true" size={16} />
                    </Link>
                  </div>
                </TiltCard>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
