"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Magnetic from "@/components/motion/Magnetic";
import { useReveal } from "@/components/motion/useReveal";
import SocialIcon from "@/components/ui/SocialIcon";
import { getCourseDetailContent } from "@/lib/courseDetail";
import { whatsappLink } from "@/lib/site";

export default function CourseDetailCTA({ course }) {
  const root = useRef(null);
  useReveal(root);
  const { cta } = getCourseDetailContent(course);

  return (
    <section ref={root} className="py-12 md:py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[36px] px-6 py-16 text-center md:px-12 md:py-24" data-anim="mask">
          <div className="absolute inset-0" data-anim="parallax" data-speed="-50">
            <Image src="/images/Flux2.png" alt="" fill sizes="(max-width: 1280px) 100vw, 1280px" className="scale-110 object-cover" />
          </div>
          <div className="absolute inset-0 bg-[#5b2be0]/80 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c0717]/20 to-[#0c0717]/70" />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl font-display text-4xl font-bold leading-[1.02] text-white sm:text-5xl lg:text-6xl" data-anim="words">
              {cta.headline}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/85" data-anim="fade-up" data-delay="0.1">
              {cta.body}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" data-anim="fade-up" data-delay="0.2">
              <Magnetic className="w-full sm:w-auto">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full sm:w-auto">
                  <SocialIcon id="whatsapp" size={18} />
                  Enroll now
                </a>
              </Magnetic>
              <Link
                href={`/contact?course=${encodeURIComponent(course.title)}#inquiry`}
                className="btn w-full border border-white/40 bg-white/10 text-white backdrop-blur-xl hover:bg-white/20 sm:w-auto"
              >
                Talk to us
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
