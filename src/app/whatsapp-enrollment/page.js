"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MessageCircle, Users, ShieldCheck, Clock3, ArrowRight, CheckCircle2 } from "lucide-react";

function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function AnimatedSection({ children, delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function StepCard({ step, index, activeStep, setActiveStep }) {
  const [ref, inView] = useInView();
  const isActive = activeStep === index;
  const isDone = activeStep > index;

  return (
    <div
      ref={ref}
      onClick={() => setActiveStep(isActive ? -1 : index)}
      style={{
        borderRadius: "16px",
        border: isActive
          ? "1.5px solid #a855f7"
          : isDone
          ? "1.5px solid #86efac"
          : "1px solid #e5e7eb",
        background: isActive
          ? "linear-gradient(135deg, #faf5ff 0%, #fff 100%)"
          : isDone
          ? "#f0fdf4"
          : "#fff",
        padding: "24px",
        textAlign: "left",
        boxShadow: isActive
          ? "0 8px 32px rgba(168,85,247,0.15)"
          : isDone
          ? "0 2px 8px rgba(134,239,172,0.2)"
          : "0 1px 4px rgba(0,0,0,0.04)",
        transform: inView
          ? isActive
            ? "translateY(-4px) scale(1.02)"
            : "translateY(0) scale(1)"
          : "translateY(24px)",
        opacity: inView ? 1 : 0,
        cursor: "pointer",
        transition: `all 0.35s cubic-bezier(0.34,1.2,0.64,1) ${index * 70}ms`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {isActive && (
        <div
          style={{
            position: "absolute",
            top: "-40px",
            right: "-40px",
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
      )}

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            fontSize: "20px",
            fontWeight: 800,
            color: isActive ? "#9333ea" : isDone ? "#16a34a" : "#d1d5db",
            transition: "color 0.25s ease",
          }}
        >
          {step.number}
        </span>
        {isDone && <CheckCircle2 size={18} style={{ color: "#16a34a" }} />}
      </div>

      <h3 style={{ marginTop: "14px", fontWeight: 700, color: "#111827", fontSize: "15px" }}>
        {step.title}
      </h3>

      <p
        style={{
          marginTop: "6px",
          fontSize: "13px",
          color: isActive ? "#7e22ce" : "#9ca3af",
          transition: "color 0.25s ease",
          lineHeight: 1.5,
        }}
      >
        {step.description}
      </p>

      <div
        style={{
          maxHeight: isActive ? "80px" : "0px",
          overflow: "hidden",
          transition: "max-height 0.4s ease",
        }}
      >
        <p
          style={{
            marginTop: "12px",
            paddingTop: "12px",
            borderTop: "1px solid #ede9fe",
            fontSize: "12px",
            color: "#7c3aed",
            lineHeight: 1.6,
          }}
        >
          {step.detail}
        </p>
      </div>
    </div>
  );
}

function FeaturePill({ icon: Icon, label }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "8px 18px",
        borderRadius: "999px",
        border: hovered ? "1px solid #d8b4fe" : "1px solid #e5e7eb",
        background: hovered ? "#faf5ff" : "#fff",
        transition: "all 0.25s ease",
        cursor: "default",
      }}
    >
      <Icon
        size={15}
        style={{ color: hovered ? "#9333ea" : "#a78bfa", transition: "color 0.25s ease" }}
      />
      <span
        style={{
          fontSize: "13px",
          color: hovered ? "#7e22ce" : "#6b7280",
          fontWeight: hovered ? 600 : 400,
          transition: "all 0.25s ease",
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function WhatsAppEnrollmentPage() {
  const [activeStep, setActiveStep] = useState(-1);
  const [primaryHovered, setPrimaryHovered] = useState(false);
  const [secondaryHovered, setSecondaryHovered] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [badgeVisible, setBadgeVisible] = useState(false);

  const steps = [
    {
      number: "01",
      title: "Click WhatsApp",
      description: "Tap continue below.",
      detail: "Opens a pre-filled WhatsApp message so you don't have to type anything.",
    },
    {
      number: "02",
      title: "Chat with admin",
      description: "Tell us your course.",
      detail: "Our team is online Mon–Sat, 9am–8pm. Average reply time: under 10 minutes.",
    },
    {
      number: "03",
      title: "Get onboarded",
      description: "We set you up.",
      detail: "We'll confirm your spot, share payment details, and answer any questions.",
    },
    {
      number: "04",
      title: "Join class",
      description: "You're in the community.",
      detail: "You'll be added to the cohort group and get access to all course materials.",
    },
  ];

  useEffect(() => {
    const t1 = setTimeout(() => setBadgeVisible(true), 150);
    const t2 = setTimeout(() => setActiveStep(0), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  function handleWhatsApp() {
    setRedirecting(true);
    let i = 0;
    const interval = setInterval(() => {
      setActiveStep(i);
      i++;
      if (i > steps.length) {
        clearInterval(interval);
        setTimeout(() => {
          window.open("https://wa.me/2349019338724", "_blank");
          setRedirecting(false);
          setActiveStep(-1);
        }, 400);
      }
    }, 220);
  }

  return (
    <main style={{ minHeight: "100vh", background: "#fff" }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

      <section style={{ padding: "80px 24px 100px" }}>
        <div style={{ maxWidth: "920px", margin: "0 auto", textAlign: "center" }}>

          {/* Badge */}
          <div
            style={{
              opacity: badgeVisible ? 1 : 0,
              transform: badgeVisible ? "scale(1)" : "scale(0.9)",
              transition: "opacity 0.45s ease, transform 0.45s cubic-bezier(0.34,1.56,0.64,1)",
              display: "inline-block",
              marginBottom: "32px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 18px",
                borderRadius: "999px",
                border: "1px solid #e9d5ff",
                background: "#faf5ff",
                fontSize: "13px",
                color: "#6b21a8",
                fontWeight: 500,
              }}
            >
              <MessageCircle size={15} style={{ color: "#9333ea" }} />
              Manual onboarding
            </div>
          </div>

          {/* Heading */}
          <AnimatedSection delay={120}>
            <h1
              style={{
                fontSize: "clamp(2.2rem, 6vw, 4rem)",
                fontWeight: 800,
                color: "#111827",
                lineHeight: 1.15,
                marginBottom: "20px",
              }}
            >
              Continue on{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #9333ea, #6366f1)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                WhatsApp.
              </span>
            </h1>

            <p
              style={{
                maxWidth: "520px",
                margin: "0 auto",
                color: "#6b7280",
                lineHeight: 1.75,
                fontSize: "15px",
              }}
            >
              Enrollment is handled by our admin team to ensure proper onboarding.
              No spam, no checkout — just a real human walking you through it.
            </p>
          </AnimatedSection>

          {/* Steps Grid */}
          <AnimatedSection delay={220} style={{ marginTop: "56px" }}>
            <div
              style={{
                display: "grid",
                gap: "14px",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
              }}
            >
              {steps.map((step, i) => (
                <StepCard
                  key={step.number}
                  step={step}
                  index={i}
                  activeStep={activeStep}
                  setActiveStep={setActiveStep}
                />
              ))}
            </div>
            <p style={{ marginTop: "14px", fontSize: "12px", color: "#d1d5db" }}>
              Click any step to learn more
            </p>
          </AnimatedSection>

          {/* CTA Buttons */}
          <AnimatedSection delay={340} style={{ marginTop: "48px" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "14px",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <button
                onClick={handleWhatsApp}
                onMouseEnter={() => setPrimaryHovered(true)}
                onMouseLeave={() => setPrimaryHovered(false)}
                disabled={redirecting}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "14px 30px",
                  borderRadius: "999px",
                  border: "none",
                  background: redirecting
                    ? "linear-gradient(135deg, #4ade80, #22c55e)"
                    : primaryHovered
                    ? "linear-gradient(135deg, #7e22ce, #4f46e5)"
                    : "linear-gradient(135deg, #9333ea, #6366f1)",
                  color: "#fff",
                  fontSize: "15px",
                  fontWeight: 700,
                  cursor: redirecting ? "wait" : "pointer",
                  boxShadow: primaryHovered
                    ? "0 10px 36px rgba(147,51,234,0.42)"
                    : "0 4px 18px rgba(147,51,234,0.28)",
                  transform: primaryHovered
                    ? "scale(1.05) translateY(-2px)"
                    : "scale(1) translateY(0)",
                  transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
                }}
              >
                {redirecting ? (
                  <>
                    <span
                      style={{
                        width: "16px",
                        height: "16px",
                        border: "2px solid rgba(255,255,255,0.3)",
                        borderTopColor: "#fff",
                        borderRadius: "50%",
                        display: "inline-block",
                        animation: "spin 0.7s linear infinite",
                      }}
                    />
                    Opening WhatsApp…
                  </>
                ) : (
                  <>
                    <MessageCircle size={17} />
                    Continue to WhatsApp
                    <ArrowRight
                      size={16}
                      style={{
                        transform: primaryHovered ? "translateX(3px)" : "translateX(0)",
                        transition: "transform 0.25s ease",
                      }}
                    />
                  </>
                )}
              </button>

              <Link
                href="https://chat.whatsapp.com/FxCKf6bnbl62iUsse8yz0s?mode=gi_t"
                target="_blank"
                onMouseEnter={() => setSecondaryHovered(true)}
                onMouseLeave={() => setSecondaryHovered(false)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "14px 28px",
                  borderRadius: "999px",
                  border: secondaryHovered ? "1.5px solid #c4b5fd" : "1.5px solid #e5e7eb",
                  background: secondaryHovered ? "#faf5ff" : "#fff",
                  color: secondaryHovered ? "#7e22ce" : "#374151",
                  fontSize: "15px",
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow: secondaryHovered ? "0 4px 14px rgba(167,139,250,0.18)" : "none",
                  transform: secondaryHovered ? "scale(1.03)" : "scale(1)",
                  transition: "all 0.25s cubic-bezier(0.34,1.2,0.64,1)",
                }}
              >
                <Users
                  size={16}
                  style={{
                    color: secondaryHovered ? "#9333ea" : "#9ca3af",
                    transition: "color 0.25s ease",
                  }}
                />
                Join community
              </Link>
            </div>

            <p style={{ marginTop: "16px", fontSize: "12px", color: "#d1d5db" }}>
              Avg. response time under 10 minutes · No payment until you are confirmed
            </p>
          </AnimatedSection>

          {/* Feature Pills */}
          <AnimatedSection delay={460} style={{ marginTop: "48px" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                justifyContent: "center",
              }}
            >
              <FeaturePill icon={Users} label="Real people" />
              <FeaturePill icon={ShieldCheck} label="Verified admin" />
              <FeaturePill icon={Clock3} label="Instant chat" />
              <FeaturePill icon={CheckCircle2} label="No spam" />
            </div>
          </AnimatedSection>

        </div>
      </section>
    </main>
  );
}