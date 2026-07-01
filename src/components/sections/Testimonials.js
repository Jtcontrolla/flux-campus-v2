"use client";

import { useMemo } from "react";
import Autoplay from "embla-carousel-autoplay";
import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const TESTIMONIALS = [
  {
    id: "ada",
    quote:
      "Flux Campus changed how I learn. The live sessions and community kept me accountable — I shipped my first SaaS product within 8 weeks.",
    name: "Ada Okafor",
    role: "Software Developer",
    initials: "AO",
    gradient: "from-[#4F7BFF] to-[#7B4DFF]",
    rating: 5
  },
  {
    id: "james",
    quote:
      "I tried every online course platform. Nothing compares to having a real tutor answer your questions in real time. The portfolio projects landed me interviews.",
    name: "James Chen",
    role: "UI/UX Designer",
    initials: "JC",
    gradient: "from-[#7B4DFF] to-[#D946EF]",
    rating: 4
  },
  {
    id: "sarah",
    quote:
      "The AI cohort gave me practical skills I use every day at work. My manager noticed the difference within the first month of completing the program.",
    name: "Sarah Mensah",
    role: "Product Manager",
    initials: "SM",
    gradient: "from-[#3B82F6] to-[#EC4899]",
    rating: 5
  },
  {
    id: "tunde",
    quote:
      "The cohort structure forced me to show up every week. That accountability alone was worth more than any pre-recorded course I had bought before.",
    name: "Tunde Bakare",
    role: "Frontend Developer",
    initials: "TB",
    gradient: "from-[#3B82F6] to-[#8B5CF6]",
    rating: 4
  },
  {
    id: "amina",
    quote:
      "From WhatsApp onboarding to live classes, everything felt personal. I never felt like just another student in a massive platform.",
    name: "Amina Hassan",
    role: "Digital Marketer",
    initials: "AH",
    gradient: "from-[#8B5CF6] to-[#EC4899]",
    rating: 5
  },
  {
    id: "david",
    quote:
      "The cybersecurity track was intense but practical. I walked away with labs, projects, and confidence to sit for my first security interview.",
    name: "David Osei",
    role: "Security Analyst",
    initials: "DO",
    gradient: "from-[#4F7BFF] to-[#3B82F6]",
    rating: 5
  },
  {
    id: "chioma",
    quote:
      "Flux Campus helped me pivot into product design. The mentor feedback on my case studies made my portfolio stand out immediately.",
    name: "Chioma Eze",
    role: "Product Designer",
    initials: "CE",
    gradient: "from-[#7B4DFF] to-[#3B82F6]",
    rating: 4
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

function TestimonialCard({ quote, name, role, initials, gradient, rating }) {
  return (
    <blockquote
      className={cn(
        "flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_4px_24px_rgba(17,17,17,0.04)] md:p-7"
      )}
    >
      <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            aria-hidden="true"
            size={16}
            className={
              i < rating ? "fill-[#8B5CF6] text-[#8B5CF6]" : "fill-none text-[#8B5CF6]"
            }
          />
        ))}
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-[#374151] md:text-base">
        &ldquo;{quote}&rdquo;
      </p>
      <footer className="mt-6 flex items-center gap-3 border-t border-[#F3F4F6] pt-5">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${gradient} text-sm font-bold text-white`}
          aria-hidden="true"
        >
          {initials}
        </div>
        <div>
          <cite className="not-italic text-sm font-bold text-[#111111]">{name}</cite>
          <p className="text-xs text-[#6B7280]">{role}</p>
        </div>
      </footer>
    </blockquote>
  );
}

export default function Testimonials() {
  const reducedMotion = useReducedMotion();
  const autoplayPlugin = useMemo(
    () =>
      Autoplay({
        delay: 2350,
        stopOnInteraction: false,
        stopOnMouseEnter: true
      }),
    []
  );

  return (
    <section className="overflow-hidden bg-[#F9FAFB] py-12 md:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] md:text-sm">
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
              Testimonials
            </span>
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-4xl">
            Loved by{" "}
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
              ambitious learners
            </span>
          </h2>
        </motion.div>

        <div
          className="relative mt-8 md:mt-12"
          aria-label="Student testimonials carousel"
          aria-live="polite"
        >
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#F9FAFB] to-transparent sm:w-16"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#F9FAFB] to-transparent sm:w-16"
            aria-hidden="true"
          />

          <Carousel
            opts={{
              align: "start",
              loop: true,
              dragFree: false
            }}
            plugins={reducedMotion ? [] : [autoplayPlugin]}
            className="w-full"
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {TESTIMONIALS.map((item) => (
                <CarouselItem
                  key={item.id}
                  className="pl-4 md:pl-6 basis-full sm:basis-1/2 lg:basis-1/3"
                >
                  <TestimonialCard {...item} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        <div className="mt-8 flex justify-center md:mt-12">
          <button
            type="button"
            className="inline-flex h-11 items-center justify-center rounded-full border border-[#E5E7EB] bg-white px-6 text-xs font-semibold tracking-[0.16em] shadow-sm transition duration-300 hover:border-[#8B5CF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2 md:text-xs"
          >
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
              Watch video testimonials
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
