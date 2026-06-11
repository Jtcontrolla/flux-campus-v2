import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1230px] px-2 md:px-4 pt-16 pb-8">
        <div className="flex flex-col gap-8 md:flex-row md:gap-x-2 md:gap-y-4 lg:gap-x-14">

          {/* Column 1: Brand */}
          <div className="md:flex-[2]">

            <div className="flex items-center gap-3">
              <img
                src="/logos/fluxcampuslogo.png"
                alt="Flux Campus"
                className="h-8 w-auto"
              />
              <div className="text-[18px] leading-none font-bold tracking-tight">
                <span className="text-[#111111]">Flux</span>
                <span
                  className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent"
                  aria-label="Campus"
                >
                  Campus
                </span>
              </div>
            </div>

            <p className="mt-4 text-[#6B7280] text-[14px] leading-[1.7] max-w-[360px]">
              Build Skills. Build Things. Build the Future. An online-first
              skills academy under Flux Creative Technologies for the AI era.
            </p>

            <div className="mt-6 flex items-center flex-wrap gap-2">
              <SocialLink href="https://twitter.com" label="Twitter" />
              <span className="text-[#6B7280]">•</span>
              <SocialLink href="https://instagram.com" label="Instagram" />
              <span className="text-[#6B7280]">•</span>
              <SocialLink href="https://linkedin.com" label="LinkedIn" />
              <span className="text-[#6B7280]">•</span>
              <SocialLink href="https://youtube.com" label="YouTube" />
            </div>
          </div>

          {/* Column 2: Learn */}
          <div>
            <FooterNavTitle>Learn</FooterNavTitle>
            <FooterNavLinks>
              <FooterNavLink href="/courses">All Courses</FooterNavLink>
              <FooterNavLink href="/live-sessions">Live Sessions</FooterNavLink>
              <FooterNavLink href="/certification">
                Certification
              </FooterNavLink>
              <FooterNavLink href="/student-projects">
                Student Projects
              </FooterNavLink>
            </FooterNavLinks>
          </div>

          {/* Column 3: Community */}
          <div>
            <FooterNavTitle>Community</FooterNavTitle>
            <FooterNavLinks>
              <FooterNavLink href="/community">Communities</FooterNavLink>
              <FooterNavLink href="/blog">Blog</FooterNavLink>
              <FooterNavLink href="/become-instructor">
                Become an Instructor
              </FooterNavLink>
              <FooterNavLink href="/whatsapp-enrollment">
                WhatsApp Enrollment
              </FooterNavLink>
            </FooterNavLinks>
          </div>

          {/* Column 4: Careers */}
          <div>
            <FooterNavTitle>Careers</FooterNavTitle>
            <FooterNavLinks>
              <FooterNavLink href="/job-opportunity">
                Job Opportunities
              </FooterNavLink>
              <FooterNavLink href="/flux-jobs">
                Flux Job Opportunities
              </FooterNavLink>
            </FooterNavLinks>
          </div>

          {/* Column 5: Company */}
          <div>
            <FooterNavTitle>Company</FooterNavTitle>
            <FooterNavLinks>
              <FooterNavLink href="/about">About</FooterNavLink>
              <FooterNavLink href="/contact">Contact</FooterNavLink>
            </FooterNavLinks>
          </div>
        </div>

        <div className="mt-14 border-t border-[#E5E7EB]" aria-hidden="true" />

        <div className="mt-8 flex items-start justify-between gap-2">
          <div className="text-[#6B7280] text-[13px] leading-6 ">
            © 2026 Flux Campus — a product of Flux Creative Technologies.
          </div>

          <nav aria-label="Footer bottom" className="flex flex-wrap gap-3 text-[13px]">
            <FooterBottomLink href="#">Privacy</FooterBottomLink>
            <FooterBottomLink href="#">Terms</FooterBottomLink>
            <FooterBottomLink href="#">Cookies</FooterBottomLink>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function FooterNavTitle({ children }) {
  return (
    <h2 className="text-[#111111] text-[15px] font-semibold">{children}</h2>
  );
}

function FooterNavLinks({ children }) {
  return <div className="mt-4 flex flex-col gap-4">{children}</div>;
}

function FooterNavLink({ href, children }) {
  return (
    <Link
      href={href}
      className="text-[#6B7280] text-[14px] transition-colors hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/20 focus-visible:ring-offset-2 rounded-sm"
    >
      {children}
    </Link>
  );
}

function FooterBottomLink({ href, children }) {
  return (
    <Link
      href={href}
      className="text-[#6B7280] text-[13px] transition-colors hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/20 focus-visible:ring-offset-2 rounded-sm"
    >
      {children}
    </Link>
  );
}

function SocialLink({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-[#6B7280] text-[13px] transition-colors hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]/20 focus-visible:ring-offset-2 rounded-sm"
    >
      {label}
    </a>
  );
}

