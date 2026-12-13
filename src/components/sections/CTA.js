"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { FcMark } from "@/components/brand/BrandMark";
import Magnetic from "@/components/motion/Magnetic";
import { useReveal } from "@/components/motion/useReveal";
import SocialIcon from "@/components/ui/SocialIcon";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

export default function CTA() {
  const root = useRef(null);
  useReveal(root);

  // Panel expands from an inset card to full bleed as it scrolls into view.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        gsap.fromTo(
          q("[data-cta-panel]"),
          { clipPath: "inset(8% 6% 8% 6% round 48px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 36px)",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 30%", scrub: 0.6 }
          }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className="py-12 md:py-20">
      <div className="container-x">
        <div data-cta-panel className="relative overflow-hidden rounded-[36px] px-6 py-16 text-center md:px-12 md:py-24">
          <div className="absolute inset-0" data-anim="parallax" data-speed="-60">
            <Image src="/images/Flux2.png" alt="" fill sizes="(max-width: 1280px) 100vw, 1280px" className="scale-110 object-cover" />
          </div>
          <div className="absolute inset-0 bg-[#5b2be0]/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c0717]/30 to-[#0c0717]/70" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -left-16 opacity-15">
            <div className="animate-spin-slow">
              <FcMark height={300} tone="white" />
            </div>
          </div>

          <div className="relative">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-xl" data-anim="scale">
              <Compass aria-hidden="true" size={26} />
            </span>
            <h2 className="mx-auto mt-8 max-w-3xl font-display text-4xl font-bold leading-[1.02] text-white sm:text-6xl lg:text-7xl" data-anim="chars">
              Your next chapter starts here.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/85" data-anim="fade-up" data-delay="0.15">
              Join the live cohort that turns your ambition into real, in-demand skills.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap" data-anim="stagger">
              <Magnetic className="w-full sm:w-auto">
                <Link href="/courses" className="btn w-full bg-white text-[#0c0717] hover:bg-white/90 sm:w-auto">
                  Explore Courses
                  <span className="btn-orb bg-[#5b2be0] text-white">
                    <ArrowRight aria-hidden="true" size={15} />
                  </span>
                </Link>
              </Magnetic>
              <Magnetic className="w-full sm:w-auto">
                <Link
                  href="/contact"
                  className="btn w-full border border-white/40 bg-white/10 text-white backdrop-blur-xl hover:bg-white/20 sm:w-auto"
                >
                  Book a Session
                </Link>
              </Magnetic>
              <Magnetic className="w-full sm:w-auto">
                <Link
                  href="/whatsapp-enrollment"
                  className="btn w-full border border-white/40 bg-white/10 text-white backdrop-blur-xl hover:bg-white/20 sm:w-auto"
                >
                  <SocialIcon id="whatsapp" size={16} />
                  Join WhatsApp
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
