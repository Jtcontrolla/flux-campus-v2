import Image from "next/image";
import Link from "next/link";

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

const socialLinks = [
  { label: "Twitter", href: "/twitter" },
  { label: "Instagram", href: "/instagram" },
  { label: "LinkedIn", href: "/linkedin" },
  { label: "YouTube", href: "/youtube" }
];

const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" }
];

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

export default function Footer() {
  return (
    <footer className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1280px] px-4 pb-8 pt-16 md:px-6">
        <div className="grid gap-10 text-center md:grid-cols-[1.35fr_repeat(2,minmax(140px,1fr))] md:text-left lg:grid-cols-[1.7fr_repeat(4,minmax(128px,1fr))] lg:gap-14 xl:gap-20">
          <section className="mx-auto flex max-w-[360px] flex-col items-center md:mx-0 md:items-start">
            <Link
              href="/"
              aria-label="Flux Campus home"
              className={`flex items-center gap-2 ${focusClasses}`}
            >
              <Image
                src="/logos/fluxcampuslogo.png"
                alt=""
                width={575}
                height={440}
                className="h-[22px] w-auto lg:h-[22px] lg:w-auto object-contain"
              />
              <span className="text-[18px] lg:text-[20px] font-bold leading-none tracking-normal">
                <span className="text-[#111111]">Flux</span>
                <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                  Campus
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-[360px] text-base leading-[1.7] text-[#6B7280]">
              Build Skills. Build Things. Build the Future. An online-first skills academy under Flux Creative
              Technologies for the AI era.
            </p>

            <nav aria-label="Social links" className="mt-6">
              <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 md:justify-start">
                {socialLinks.map((link, index) => (
                  <li key={link.label} className="flex items-center gap-3">
                    {index > 0 ? (
                      <span aria-hidden="true" className="text-sm text-[#6B7280]">
                        &middot;
                      </span>
                    ) : null}
                    <Link
                      href={link.href}
                      className={`text-sm text-[#6B7280] transition-colors duration-200 hover:text-[#111111] ${focusClasses}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </section>

          {footerGroups.map((group) => (
            <nav
              key={group.title}
              aria-label={`${group.title} footer links`}
              className="flex flex-col items-center md:items-start"
            >
              <h2 className="text-lg font-semibold leading-none text-[#111111]">{group.title}</h2>
              <ul className="mt-5 flex flex-col gap-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={`text-base text-[#6B7280] transition-colors duration-200 hover:text-[#111111] ${focusClasses}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mb-8 mt-14 h-px w-full bg-[#E5E7EB]" />

        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <p className="text-sm text-[#6B7280]">
            &copy; 2026 Flux Campus &mdash; a product of Flux Creative Technologies.
          </p>

          <nav aria-label="Legal links">
            <ul className="flex items-center gap-6">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`text-sm text-[#6B7280] transition-colors duration-200 hover:text-[#111111] ${focusClasses}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
