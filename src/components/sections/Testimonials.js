"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useReveal } from "@/components/motion/useReveal";
import { prefersReducedMotion } from "@/lib/gsap";

const TESTIMONIALS = [
  {
    id: "ada",
    quote:
      "Flux Campus changed how I learn. The live sessions and community kept me accountable — I shipped my first SaaS product within 8 weeks.",
    name: "Ada Okafor",
    role: "Software Developer",
    initials: "AO",
    rating: 5
  },
  {
    id: "james",
    quote:
      "I tried every online course platform. Nothing compares to having a real tutor answer your questions in real time. The portfolio projects landed me interviews.",
    name: "James Chen",
    role: "UI/UX Designer",
    initials: "JC",
    rating: 4
  },
  {
    id: "sarah",
    quote:
      "The AI cohort gave me practical skills I use every day at work. My manager noticed the difference within the first month of completing the program.",
    name: "Sarah Mensah",
    role: "Product Manager",
    initials: "SM",
    rating: 5
  },
  {
    id: "tunde",
    quote:
      "The cohort structure forced me to show up every week. That accountability alone was worth more than any pre-recorded course I had bought before.",
    name: "Tunde Bakare",
    role: "Frontend Developer",
    initials: "TB",
    rating: 4
  },
  {
    id: "amina",
    quote:
      "From WhatsApp onboarding to live classes, everything felt personal. I never felt like just another student in a massive platform.",
    name: "Amina Hassan",
    role: "Digital Marketer",
    initials: "AH",
    rating: 5
  },
  {
    id: "david",
    quote:
      "The cybersecurity track was intense but practical. I walked away with labs, projects, and confidence to sit for my first security interview.",
    name: "David Osei",
    role: "Security Analyst",
    initials: "DO",
    rating: 5
  },
  {
    id: "chioma",
    quote:
      "Flux Campus helped me pivot into product design. The mentor feedback on my case studies made my portfolio stand out immediately.",
    name: "Chioma Eze",
    role: "Product Designer",
    initials: "CE",
    rating: 4
  }
];

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          size={15}
          className={i < rating ? "fill-brand text-brand" : "fill-none text-line-strong"}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const root = useRef(null);
  useReveal(root);

  const autoplay = useMemo(() => Autoplay({ delay: 4200, stopOnInteraction: false, stopOnMouseEnter: true }), []);
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "center", loop: true, skipSnaps: false }, [autoplay]);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    if (prefersReducedMotion()) emblaApi.plugins().autoplay?.stop();
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section ref={root} className="section-y relative overflow-hidden" aria-labelledby="testimonials-title">
      <div className="container-x flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="eyebrow" data-anim="fade-up">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
            Testimonials
          </p>
          <h2
            id="testimonials-title"
            className="mt-5 font-display text-[2.3rem] font-bold leading-[1.02] text-ink sm:text-6xl"
            data-anim="lines"
          >
            Loved by <span className="text-brand">ambitious learners</span>
          </h2>
        </div>
        <div className="flex gap-2" data-anim="fade-up">
          <button type="button" onClick={scrollPrev} aria-label="Previous testimonial" className="btn btn-glass h-12 w-12 !px-0">
            <ArrowLeft aria-hidden="true" size={18} />
          </button>
          <button type="button" onClick={scrollNext} aria-label="Next testimonial" className="btn btn-primary h-12 w-12 !px-0">
            <ArrowRight aria-hidden="true" size={18} />
          </button>
        </div>
      </div>

      <div className="mt-12 md:mt-16" data-anim="fade-up" data-delay="0.1">
        <div
          ref={emblaRef}
          className="cursor-grab overflow-hidden px-5 py-6 active:cursor-grabbing"
          role="region"
          aria-roledescription="carousel"
          aria-label="Student testimonials"
        >
          <div className="flex touch-pan-y [perspective:1400px]">
            {TESTIMONIALS.map((item, i) => {
              const active = i === selected;
              return (
                <div
                  key={item.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${TESTIMONIALS.length}`}
                  className="min-w-0 shrink-0 grow-0 basis-[88%] pl-4 sm:basis-[60%] lg:basis-[38%]"
                >
                  <figure
                    className={`relative flex h-full flex-col overflow-hidden rounded-[30px] p-7 transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] md:p-9 ${
                      active ? "glass-strong sheen edge-glow scale-100 opacity-100" : "glass scale-[0.92] opacity-55 [transform:rotateY(8deg)]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -right-2 -top-10 font-display text-[10rem] font-extrabold leading-none text-brand transition-all duration-700 ${
                        active ? "translate-y-0 opacity-20" : "translate-y-6 opacity-0"
                      }`}
                    >
                      &ldquo;
                    </span>
                    <Stars rating={item.rating} />
                    <blockquote className="relative mt-6 flex-1 font-display text-lg font-medium leading-relaxed text-ink md:text-xl">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                    <figcaption className="relative mt-8 flex items-center gap-3 border-t border-line pt-6">
                      <span
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white"
                      >
                        {item.initials}
                      </span>
                      <span>
                        <cite className="block font-semibold not-italic text-ink">{item.name}</cite>
                        <span className="text-sm text-muted">{item.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Choose testimonial">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={i === selected}
              aria-label={`Show testimonial from ${t.name}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`h-2 rounded-full transition-all duration-500 ${i === selected ? "w-8 bg-brand" : "w-2 bg-line-strong hover:bg-subtle"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
