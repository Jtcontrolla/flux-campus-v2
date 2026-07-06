"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

function useInView(threshold = 0.15) {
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

function AnimatedSection({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function CheckItem({ text, index }) {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);
  return (
    <li
      ref={ref}
      className="w-full"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "12px",
        padding: "12px 14px",
        borderRadius: "12px",
        background: hovered ? "#f5f3ff" : "transparent",
        border: hovered ? "1px solid #ede9fe" : "1px solid transparent",
        cursor: "default",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateX(0)" : "translateX(-20px)",
        transition: `all 0.25s ease, opacity 0.5s ease ${index * 80 + 100}ms, transform 0.5s ease ${index * 80 + 100}ms`,
        color: "#4b5563",
      }}
    >
      <span
        style={{
          marginTop: "2px",
          flexShrink: 0,
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          background: hovered ? "linear-gradient(135deg, #7c3aed, #ec4899)" : "#ede9fe",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "11px",
          color: hovered ? "#fff" : "#7c3aed",
          transition: "all 0.25s ease",
          fontWeight: 700,
        }}
      >
        ✓
      </span>
      <span style={{ fontSize: "15px", lineHeight: "1.55" }}>{text}</span>
    </li>
  );
}

function StatBox({ stat }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="min-w-[140px] flex-1 sm:flex-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        textAlign: "center",
        padding: "8px clamp(12px, 4vw, 32px)",
        borderRadius: "12px",
        background: hovered ? "#faf5ff" : "transparent",
        transition: "background 0.25s ease",
        cursor: "default",
      }}
    >
      <p
        style={{
          fontSize: "2rem",
          fontWeight: 800,
          background: hovered
            ? "linear-gradient(90deg, #7c3aed, #ec4899)"
            : "linear-gradient(90deg, #374151, #6b7280)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          transition: "all 0.3s ease",
          margin: 0,
        }}
      >
        {stat.value}
      </p>
      <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#9ca3af" }}>
        {stat.label}
      </p>
    </div>
  );
}

export default function CertificationPage() {
  const [cardHovered, setCardHovered] = useState(false);
  const [btnHovered, setBtnHovered] = useState(false);
  const [badgeVisible, setBadgeVisible] = useState(false);

  const eligibility = [
    "Complete 90% of live sessions",
    "Submit all required assignments",
    "Build and ship the capstone project",
    "Peer feedback round",
  ];

  useEffect(() => {
    const t = setTimeout(() => setBadgeVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="bg-[#f8f8f8] py-14 sm:py-16 lg:py-20 xl:py-[100px]">
      <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-8">

        {/* Badge */}
        <div
          style={{
            opacity: badgeVisible ? 1 : 0,
            transform: badgeVisible ? "translateY(0)" : "translateY(-12px)",
            transition: "opacity 0.5s ease, transform 0.5s ease",
            marginBottom: "16px",
          }}
        >
          <span
            style={{
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#3b82f6",
            }}
          >
            Certification
          </span>
        </div>

        {/* Heading */}
        <AnimatedSection delay={80}>
          <h1
            className="max-w-[580px] text-[2rem] sm:text-[2.6rem] lg:text-[3.2rem]"
            style={{
              fontWeight: 800,
              lineHeight: 1.18,
              color: "#111827",
              marginBottom: "16px",
            }}
          >
            Credentials that{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #7c3aed, #ec4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              prove what you
            </span>
            <br className="hidden sm:block" />
            <span style={{ color: "#2563eb" }}>can do.</span>
          </h1>
          <p className="max-w-[440px] text-sm leading-relaxed sm:text-[15px]" style={{ color: "#6b7280" }}>
            Earned by completing a live cohort, projects and a capstone.
          </p>
        </AnimatedSection>

        {/* Content Grid */}
        <div
          className="mt-10 grid grid-cols-1 gap-8 md:mt-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12"
        >
          {/* Certificate Card */}
          <AnimatedSection delay={160}>
            <div
              className="mx-auto w-full max-w-[440px] sm:max-w-[480px] lg:mx-0"
              onMouseEnter={() => setCardHovered(true)}
              onMouseLeave={() => setCardHovered(false)}
              style={{
                borderRadius: "24px",
                border: cardHovered ? "1px solid #c4b5fd" : "1px solid #e5e7eb",
                background: "#fff",
                padding: "clamp(24px, 5vw, 36px)",
                boxShadow: cardHovered
                  ? "0 20px 60px rgba(124,58,237,0.12), 0 4px 16px rgba(0,0,0,0.06)"
                  : "0 2px 12px rgba(0,0,0,0.05)",
                transform: cardHovered
                  ? "translateY(-4px) scale(1.01)"
                  : "translateY(0) scale(1)",
                transition: "all 0.35s cubic-bezier(0.34,1.56,0.64,1)",
                cursor: "default",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "-60px",
                  right: "-60px",
                  width: "200px",
                  height: "200px",
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 70%)",
                  opacity: cardHovered ? 1 : 0,
                  transition: "opacity 0.4s ease",
                  pointerEvents: "none",
                }}
              />

              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  border: "1px solid #ede9fe",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  background: cardHovered
                    ? "linear-gradient(135deg, #ede9fe, #fce7f3)"
                    : "#faf5ff",
                  transition: "background 0.3s ease",
                }}
              >
                <img src="/Icons/SVG.png" alt="" style={{ width: "26px", height: "26px" }} />
              </div>

              <p
                style={{
                  marginTop: "28px",
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "#9ca3af",
                }}
              >
                Certificate of Completion
              </p>

              <h2
                className="text-[1.7rem] sm:text-[2rem]"
                style={{
                  marginTop: "8px",
                  fontWeight: 800,
                  color: cardHovered ? "#1e1b4b" : "#111827",
                  transition: "color 0.25s ease",
                }}
              >
                Flux Campus
              </h2>

              <p style={{ marginTop: "12px", fontSize: "14px", color: "#6b7280", lineHeight: 1.6 }}>
                Awarded to learners who complete the cohort and capstone.
              </p>

              <div
                style={{
                  marginTop: "32px",
                  height: "5px",
                  width: cardHovered ? "180px" : "112px",
                  borderRadius: "999px",
                  background: "linear-gradient(90deg, #3b82f6, #7c3aed, #ec4899)",
                  transition: "width 0.5s cubic-bezier(0.34,1.56,0.64,1)",
                }}
              />

              <div
                style={{
                  marginTop: "20px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "5px 12px",
                  borderRadius: "999px",
                  background: cardHovered ? "#f0fdf4" : "#f9fafb",
                  border: cardHovered ? "1px solid #86efac" : "1px solid #e5e7eb",
                  transition: "all 0.3s ease",
                }}
              >
                <span style={{ fontSize: "12px", color: cardHovered ? "#16a34a" : "#9ca3af" }}>✦</span>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    color: cardHovered ? "#15803d" : "#6b7280",
                    transition: "color 0.3s ease",
                  }}
                >
                  Verified credential
                </span>
              </div>
            </div>
          </AnimatedSection>

          {/* Eligibility */}
          <AnimatedSection delay={260} className="w-full">
            <h3
              className="text-[1.35rem] sm:text-[1.6rem]"
              style={{
                fontWeight: 800,
                color: "#111827",
                marginBottom: "8px",
              }}
            >
              Eligibility
            </h3>
            <p style={{ fontSize: "14px", color: "#9ca3af", marginBottom: "20px" }}>
              Meet all four requirements to earn your certificate.
            </p>

            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
              {eligibility.map((item, i) => (
                <CheckItem key={item} text={item} index={i} />
              ))}
            </ul>

            <div style={{ marginTop: "32px" }}>
              <Link
                href="/courses"
                onMouseEnter={() => setBtnHovered(true)}
                onMouseLeave={() => setBtnHovered(false)}
                className="w-full justify-center sm:w-auto"
                style={{
                  padding: "13px 28px",
                  borderRadius: "999px",
                  border: "none",
                  background: btnHovered
                    ? "linear-gradient(135deg, #1d4ed8, #7c3aed, #db2777)"
                    : "linear-gradient(135deg, #2563eb, #7c3aed, #ec4899)",
                  color: "#fff",
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: btnHovered
                    ? "0 8px 28px rgba(124,58,237,0.38)"
                    : "0 4px 14px rgba(124,58,237,0.22)",
                  transform: btnHovered
                    ? "scale(1.05) translateY(-1px)"
                    : "scale(1) translateY(0)",
                  transition: "all 0.28s cubic-bezier(0.34,1.56,0.64,1)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  textAlign: "center",
                }}
              >
                Start a course
                <span
                  style={{
                    display: "inline-block",
                    transform: btnHovered ? "translateX(4px)" : "translateX(0)",
                    transition: "transform 0.25s ease",
                  }}
                >
                  →
                </span>
              </Link>

              <p style={{ marginTop: "12px", fontSize: "12px", color: "#9ca3af" }}>
                Next cohort starts in{" "}
                <span style={{ color: "#7c3aed", fontWeight: 600 }}>3 weeks</span>
              </p>
            </div>
          </AnimatedSection>
        </div>

        {/* Stats Row */}
        <AnimatedSection delay={360}>
          <div
            className="mt-12 grid grid-cols-1 gap-3 rounded-[20px] px-5 py-6 sm:grid-cols-3 sm:gap-0 sm:px-6 md:mt-16 lg:mt-20 lg:px-10 lg:py-8"
            style={{
              background: "#fff",
              border: "1px solid #e5e7eb",
            }}
          >
            {[
              { value: "2,400+", label: "Certificates issued" },
              { value: "94%", label: "Completion rate" },
              { value: "120+", label: "Hiring partners" },
            ].map((stat) => (
              <StatBox key={stat.label} stat={stat} />
            ))}
          </div>
        </AnimatedSection>

      </div>
    </section>
  );
}
