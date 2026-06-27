"use client";

import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronRight } from "lucide-react";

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

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function FAQ() {
  return (
    <section className="bg-white py-12 md:py-20">
      <div className="mx-auto w-full max-w-[800px] px-4 md:px-6">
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
              FAQ
            </span>
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl md:text-4xl">
            Questions,{" "}
            answered.
            
          </h2>
        </motion.div>

        <div className="mt-8 space-y-3 md:mt-12">
          {FAQS.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Disclosure>
                {({ open }) => (
                  <div className="overflow-hidden rounded-3xl border border-[#E6E7EF] bg-white">
                    <DisclosureButton
                      className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F9FAFB] md:px-6 md:py-5 ${focusClasses}`}
                    >
                      <span className="text-sm font-semibold text-[#111111] md:text-base">
                        {faq.question}
                      </span>
                      <span className="shrink-0 text-[#5F636F]">
                        {open ? (
                          <ChevronDown
                            aria-hidden="true"
                            size={20}
                            strokeWidth={2}
                            className="transition-transform duration-200"
                          />
                        ) : (
                          <ChevronRight
                            aria-hidden="true"
                            size={20}
                            strokeWidth={2}
                            className="transition-transform duration-200"
                          />
                        )}
                      </span>
                    </DisclosureButton>
                    <DisclosurePanel className="border-t border-[#E6E7EF] px-5 pb-5 pt-2 md:px-6 md:pb-6">
                      <p className="text-sm leading-relaxed text-[#5F636F] md:text-base">
                        {faq.answer}
                      </p>
                    </DisclosurePanel>
                  </div>
                )}
              </Disclosure>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
