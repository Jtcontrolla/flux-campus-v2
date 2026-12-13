import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import BrandLockup, { FcMark } from "@/components/brand/BrandMark";
import RevealScope from "@/components/motion/RevealScope";
import SocialIcon from "@/components/ui/SocialIcon";
import { CONTACT_EMAIL, SOCIAL_LINKS, whatsappLink } from "@/lib/site";

const footerGroups = [
  {
    title: "Learn",
    links: [
      { label: "All Courses", href: "/courses" },
      { label: "Live Sessions", href: "/live-sessions" },
      { label: "Certification", href: "/certification" },
      { label: "Student Projects", href: "/student-projects" }
    ]
  },
  {
    title: "Community",
    links: [
      { label: "Communities", href: "/community" },
      { label: "Blog", href: "/blog" },
      { label: "Become an Instructor", href: "/become-instructor" },
      { label: "WhatsApp Enrollment", href: "/whatsapp-enrollment" }
    ]
  },
  {
    title: "Careers",
    links: [
      { label: "Job Opportunities", href: "/job-opportunity" },
      { label: "Flux Job Opportunities", href: "/flux-jobs" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="relative mt-10 px-3 pb-3 md:px-4 md:pb-4">
      <RevealScope className="glass relative mx-auto max-w-[1400px] overflow-hidden rounded-[32px] md:rounded-[40px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 opacity-[0.035] dark:opacity-[0.06]"
          data-anim="parallax"
          data-speed="-90"
        >
          <FcMark height={420} tone="ink" />
        </div>

        <div className="container-x relative pb-8 pt-14 md:pt-20">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))] lg:gap-10">
            <section className="max-w-sm" data-anim="fade-up">
              <Link href="/" aria-label="Flux Campus home" className="inline-flex rounded-full">
                <BrandLockup markHeight={34} wordHeight={19} />
              </Link>
              <p className="mt-6 text-[0.95rem] leading-relaxed text-muted">
                Build Skills. Build Things. Build the Future. An online-first skills academy under Flux Creative
                Technologies for the AI era.
              </p>

              <div className="mt-7 flex flex-col gap-2.5 text-sm">
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2.5 text-ink-2 hover:text-brand">
                  <Mail aria-hidden="true" size={16} className="text-brand" />
                  {CONTACT_EMAIL}
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-ink-2 hover:text-brand"
                >
                  <MessageCircle aria-hidden="true" size={16} className="text-brand" />
                  Chat with admissions on WhatsApp
                </a>
              </div>

              {SOCIAL_LINKS.length ? (
                <ul aria-label="Flux Campus social profiles" className="mt-7 flex flex-wrap gap-2">
                  {SOCIAL_LINKS.map((s) => (
                    <li key={s.id}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Flux Campus on ${s.label}`}
                        title={s.label}
                        className="group flex h-11 w-11 items-center justify-center rounded-full border border-line bg-[var(--glass)] text-ink-2 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:bg-brand hover:text-white"
                      >
                        <SocialIcon id={s.id} className="transition-transform duration-300 group-hover:scale-110" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>

            {footerGroups.map((group, i) => (
              <nav key={group.title} aria-label={`${group.title} links`} data-anim="fade-up" data-delay={0.06 * (i + 1)}>
                <h2 className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] text-subtle">{group.title}</h2>
                <ul className="mt-5 flex flex-col gap-3.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1 text-[0.95rem] text-ink-2 transition-colors hover:text-brand"
                      >
                        <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                          {link.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="mt-16 select-none overflow-hidden font-display text-[17vw] font-extrabold leading-[0.8] tracking-[-0.06em] text-ink/[0.05] lg:text-[13rem]"
            data-anim="fade-up"
          >
            Flux Campus
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-center text-sm text-muted md:flex-row md:text-left">
            <p>&copy; {new Date().getFullYear()} Flux Campus &mdash; a product of Flux Creative Technologies.</p>
            <Link href="/whatsapp-enrollment" className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-brand">
              Start your enrollment
              <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          </div>
        </div>
      </RevealScope>
    </footer>
  );
}
