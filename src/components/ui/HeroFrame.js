"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

// Cinematic photo frame shared by every page hero. The photo fills a rounded
// window; neutral black gradients keep text readable (no colour tint).
// Content inside is rendered in the dark theme so tokens read as light-on-dark.
// `remote` uses a plain <img> for external URLs (e.g. project screenshots).
export default function HeroFrame({
  image,
  alt = "",
  position = "50% 50%",
  remote = false,
  className = "",
  innerClassName = "",
  children
}) {
  const frame = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(frame);
        gsap.fromTo(
          frame.current,
          { clipPath: "inset(6% 8% 6% 8% round 48px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.3, ease: "expo.inOut", clearProps: "clipPath" }
        );
        gsap.from(q("[data-frame-media]"), { scale: 1.25, duration: 2, ease: "expo.out" });

        const st = { trigger: frame.current, start: "top top", end: "bottom top", scrub: 0.6 };
        gsap.to(q("[data-frame-media]"), { yPercent: 14, ease: "none", scrollTrigger: st });
        gsap.to(frame.current, { scale: 0.94, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-frame-content]"), { y: -60, autoAlpha: 0.15, ease: "none", scrollTrigger: { ...st, end: "70% top" } });
      });
      return () => mm.revert();
    },
    { scope: frame }
  );

  return (
    <div className="relative px-2.5 pt-[84px] sm:px-4 md:pt-[92px]">
      <div
        ref={frame}
        data-theme="dark"
        className={`relative isolate overflow-hidden rounded-[30px] bg-[#0a0a0c] text-ink shadow-[0_40px_100px_-50px_rgba(0,0,0,0.6)] md:rounded-[44px] ${className}`}
      >
        <div data-frame-media aria-hidden={alt ? undefined : "true"} className="absolute inset-[-8%_0] will-change-transform">
          {remote ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt={alt} className="h-full w-full object-cover" style={{ objectPosition: position }} />
          ) : (
            <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
          )}
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,8,10,0.55) 0%, rgba(8,8,10,0) 28%), linear-gradient(0deg, rgba(8,8,10,0.94) 0%, rgba(8,8,10,0.62) 40%, rgba(8,8,10,0.1) 75%)"
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block"
          style={{ background: "linear-gradient(90deg, rgba(8,8,10,0.85) 0%, rgba(8,8,10,0.45) 45%, rgba(8,8,10,0) 75%)" }}
        />
        <div data-frame-content className={`relative z-10 ${innerClassName}`}>
          {children}
        </div>
      </div>
    </div>
  );
}
