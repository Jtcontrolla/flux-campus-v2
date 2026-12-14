"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Clock3, MessageCircle, ShieldCheck, Users } from "lucide-react";
import Magnetic from "@/components/motion/Magnetic";
import { useReveal } from "@/components/motion/useReveal";
import HeroFrame from "@/components/ui/HeroFrame";
import SocialIcon from "@/components/ui/SocialIcon";
import { WHATSAPP_COMMUNITY_URL, whatsappLink } from "@/lib/site";

const steps = [
  { number: "01", title: "Click WhatsApp", description: "Tap continue below.", detail: "Opens a pre-filled WhatsApp message so you don't have to type anything." },
  { number: "02", title: "Chat with admin", description: "Tell us your course.", detail: "Our team is online Mon–Sat, 9am–8pm. Average reply time: under 10 minutes." },
  { number: "03", title: "Get onboarded", description: "We set you up.", detail: "We'll confirm your spot, share payment details, and answer any questions." },
  { number: "04", title: "Join class", description: "You're in the community.", detail: "You'll be added to the cohort group and get access to all course materials." }
];

const PILLS = [
  { icon: Users, label: "Real people" },
  { icon: ShieldCheck, label: "Verified admin" },
  { icon: Clock3, label: "Instant chat" },
  { icon: CheckCircle2, label: "No spam" }
];

export default function WhatsAppEnrollment() {
  const root = useRef(null);
  const timer = useRef(null);
  const [activeStep, setActiveStep] = useState(-1);
  const [redirecting, setRedirecting] = useState(false);
  useReveal(root);

  useEffect(() => {
    const t = setTimeout(() => setActiveStep(0), 1200);
    return () => {
      clearTimeout(t);
      clearInterval(timer.current);
    };
  }, []);

  // The link opens WhatsApp immediately (inside the click, so popup blockers
  // allow it); the steps sweep through as visual confirmation.
  const onContinue = () => {
    setRedirecting(true);
    let i = 0;
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      setActiveStep(i);
      i += 1;
      if (i > steps.length) {
        clearInterval(timer.current);
        setTimeout(() => {
          setRedirecting(false);
          setActiveStep(-1);
        }, 600);
      }
    }, 220);
  };

  return (
    <main ref={root} className="overflow-x-clip">
      <HeroFrame
        image="/images/heroes/enrollment.webp"
        position="50% 50%"
        className="flex min-h-[520px] items-end md:min-h-[600px]"
        innerClassName="w-full"
      >
        <div className="container-x pb-12 pt-28 text-center md:pb-16">
          <p className="eyebrow mx-auto" data-hero data-anim="scale" data-start="top bottom">
            <MessageCircle aria-hidden="true" size={14} className="text-brand" />
            Manual onboarding
          </p>
          <h1 className="mx-auto mt-6 max-w-4xl font-display text-[2.8rem] font-bold leading-[1] text-white sm:text-7xl lg:text-[5.5rem]" data-hero data-anim="chars" data-start="top bottom">
            Continue on <span className="text-brand">WhatsApp.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/75" data-hero data-anim="fade-up" data-delay="0.3" data-start="top bottom">
            Enrollment is handled by our admin team to ensure proper onboarding. No spam, no checkout — just a real human walking you through it.
          </p>
        </div>
      </HeroFrame>

      <section className="relative pb-24 pt-14 md:pt-20">
        <div className="container-x text-center">

          {/* Steps */}
          <div className="relative mx-auto max-w-5xl">
            <span aria-hidden="true" className="absolute left-[12%] right-[12%] top-[38px] hidden h-px bg-line lg:block" />
            <span
              aria-hidden="true"
              className="absolute left-[12%] top-[38px] hidden h-px origin-left bg-brand transition-transform duration-500 lg:block"
              style={{ right: "12%", transform: `scaleX(${Math.max(0, activeStep) / (steps.length - 1)})` }}
            />
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-anim="stagger">
              {steps.map((step, index) => {
                const isActive = activeStep === index;
                const isDone = activeStep > index;
                return (
                  <li key={step.number}>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => setActiveStep(isActive ? -1 : index)}
                      className={`relative h-full w-full overflow-hidden rounded-[24px] p-6 text-left transition-[transform,box-shadow,background-color] duration-500 ease-[cubic-bezier(0.34,1.2,0.64,1)] ${
                        isActive
                          ? "glass-strong -translate-y-1 shadow-[0_24px_50px_-24px_var(--brand-glow)] ring-2 ring-brand"
                          : isDone
                            ? "glass ring-1 ring-[var(--success)]"
                            : "glass"
                      }`}
                    >
                      <span className="flex items-center justify-between">
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-full font-mono text-sm font-medium transition-colors duration-300 ${
                            isActive ? "bg-brand text-white" : isDone ? "bg-[var(--success)] text-white" : "bg-brand-soft text-brand"
                          }`}
                        >
                          {isDone ? <CheckCircle2 aria-hidden="true" size={18} /> : step.number}
                        </span>
                      </span>
                      <span className="mt-5 block font-display text-lg font-bold text-ink">{step.title}</span>
                      <span className={`mt-1 block text-sm transition-colors ${isActive ? "text-brand" : "text-muted"}`}>{step.description}</span>
                      <span className={`grid transition-[grid-template-rows] duration-500 ${isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                        <span className="overflow-hidden">
                          <span className="mt-4 block border-t border-line pt-4 text-sm leading-relaxed text-muted">{step.detail}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="mt-4 text-xs text-subtle">Click any step to learn more</p>
          </div>

          {/* CTAs */}
          <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row" data-anim="fade-up">
            <Magnetic className="w-full sm:w-auto">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onContinue}
                className="btn btn-whatsapp w-full px-8 sm:w-auto"
                aria-live="polite"
              >
                <SocialIcon id="whatsapp" size={18} />
                {redirecting ? "Opening WhatsApp…" : "Continue to WhatsApp"}
                <ArrowRight aria-hidden="true" size={16} />
              </a>
            </Magnetic>
            <a href={WHATSAPP_COMMUNITY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-glass w-full sm:w-auto">
              <Users aria-hidden="true" size={16} className="text-brand" />
              Join community
            </a>
          </div>
          <p className="mt-4 text-xs text-subtle" data-anim="fade">
            Avg. response time under 10 minutes · No payment until you are confirmed
          </p>

          <ul className="mt-12 flex flex-wrap items-center justify-center gap-3" data-anim="stagger">
            {PILLS.map(({ icon: Icon, label }) => (
              <li key={label} className="glass-soft inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-brand">
                <Icon aria-hidden="true" size={15} className="text-brand" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
