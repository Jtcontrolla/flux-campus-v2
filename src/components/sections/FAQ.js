"use client";

import { useId, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { useReveal } from "@/components/motion/useReveal";

const FAQS = [
  {
    question: "How do classes work?",
    answer:
      "You join a live cohort with a fixed schedule. Each week includes live tutor-led sessions, project work, peer interaction, and community check-ins — all designed around real-time learning, not passive video watching."
  },
  {
    question: "Are classes really live?",
    answer:
      "Yes. Every Flux Campus class is taught live by expert tutors. You can ask questions, get feedback in the moment, and learn alongside your cohort in real time."
  },
  {
    question: "Is payment processed online?",
    answer:
      "Enrollment starts online, and our team guides you through payment and onboarding manually via WhatsApp or email so every student is set up correctly before classes begin."
  },
  {
    question: "How do I enroll?",
    answer:
      "Browse our courses, pick your cohort, and tap Enroll Now. You'll be redirected to complete your application and our admin team will walk you through the rest."
  },
  {
    question: "Will I get a certificate?",
    answer:
      "Yes. Students who complete their live cohort and capstone project earn a verifiable Flux Campus certificate tied to the work they shipped during the program."
  },
  {
    question: "Can I ask tutors questions?",
    answer:
      "Absolutely. Live sessions are built for interaction — ask questions during class, get answers on the spot, and follow up with mentors throughout your cohort."
  }
];

export default function FAQ() {
  const root = useRef(null);
  const [open, setOpen] = useState(0);
  const baseId = useId();
  useReveal(root);

  return (
    <section ref={root} className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow" data-anim="fade-up">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
            FAQ
          </p>
          <h2 className="mt-5 font-display text-[2.3rem] font-bold leading-[1.02] text-ink sm:text-6xl" data-anim="lines">
            Questions, <span className="text-brand">answered.</span>
          </h2>
        </div>

        <ul className="space-y-3" data-anim="stagger">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            const btnId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <li
                key={faq.question}
                className={`overflow-hidden rounded-[24px] transition-[background-color,box-shadow] duration-500 ${
                  isOpen ? "glass-strong shadow-[0_24px_60px_-34px_var(--brand-glow)]" : "glass-soft"
                }`}
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg font-semibold text-ink md:px-7"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-500 ${
                        isOpen ? "rotate-45 bg-brand text-white" : "bg-brand-soft text-brand"
                      }`}
                    >
                      <Plus aria-hidden="true" size={18} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p
                      className={`px-6 pb-6 pl-[3.4rem] leading-relaxed text-muted transition-[opacity,transform] duration-500 md:px-7 md:pl-[3.65rem] ${
                        isOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                      }`}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
