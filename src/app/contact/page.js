import { Calendar, Mail, MessageCircle, Sparkles } from "lucide-react";
import BookSessionForm from "@/components/forms/BookSessionForm";
import MessageForm from "@/components/forms/MessageForm";
import StudentInquiryForm from "@/components/forms/StudentInquiryForm";
import RevealScope from "@/components/motion/RevealScope";
import PageHero from "@/components/ui/PageHero";
import SocialIcon from "@/components/ui/SocialIcon";
import { COURSE_TITLES } from "@/lib/forms";
import { CONTACT_EMAIL, SOCIAL_LINKS, whatsappLink } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description:
    "Talk to Flux Campus admissions: send a student inquiry, book a session, or reach the admin team on WhatsApp.",
  alternates: { canonical: "/contact" }
};

export default async function ContactPage({ searchParams }) {
  const { course } = await searchParams;
  const defaultCourse = typeof course === "string" && COURSE_TITLES.includes(course) ? course : "";

  return (
    <main className="overflow-x-clip">
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s <span className="text-brand">talk.</span>
          </>
        }
        description="Send a message, book a session, or hit us up on WhatsApp."
      />

      {/* Student inquiry */}
      <RevealScope as="section" id="inquiry" className="section-y scroll-mt-28" aria-labelledby="inquiry-title">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow" data-anim="fade-up">
              <Sparkles aria-hidden="true" size={13} className="text-brand" />
              Admissions
            </p>
            <h2 id="inquiry-title" className="mt-5 font-display text-4xl font-bold leading-[1.02] text-ink sm:text-5xl" data-anim="lines">
              Student inquiry
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted" data-anim="fade-up" data-delay="0.1">
              Tell us which course you&apos;re interested in and what you want to achieve. The admissions team replies
              personally.
            </p>

            <ul className="mt-8 space-y-3" data-anim="stagger">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="glass group flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-brand">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Mail aria-hidden="true" size={20} />
                  </span>
                  <span>
                    <span className="block font-mono text-[0.66rem] uppercase tracking-[0.16em] text-subtle">Email</span>
                    <span className="font-medium text-ink group-hover:text-brand">{CONTACT_EMAIL}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-brand"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--whatsapp)] text-white">
                    <SocialIcon id="whatsapp" size={20} />
                  </span>
                  <span>
                    <span className="block font-mono text-[0.66rem] uppercase tracking-[0.16em] text-subtle">WhatsApp admissions</span>
                    <span className="font-medium text-ink group-hover:text-brand">Chat with the admin team</span>
                  </span>
                </a>
              </li>
            </ul>

            {SOCIAL_LINKS.length ? (
              <div className="mt-8" data-anim="fade-up">
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-subtle">Follow Flux</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {SOCIAL_LINKS.map((s) => (
                    <li key={s.id}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="glass flex h-11 w-11 items-center justify-center rounded-full text-ink transition-[color,transform] duration-300 hover:-translate-y-0.5 hover:text-brand"
                      >
                        <SocialIcon id={s.id} size={18} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="glass-strong edge-glow relative rounded-[32px] p-6 sm:p-8 md:p-10" data-anim="scale">
            <StudentInquiryForm defaultCourse={defaultCourse} />
          </div>
        </div>
      </RevealScope>

      {/* Message + Book a session */}
      <RevealScope as="section" className="pb-10 md:pb-16" aria-label="Other ways to reach us">
        <div className="container-x grid grid-cols-1 gap-6 lg:grid-cols-2" data-anim="stagger">
          <div className="glass rounded-[32px] p-6 sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
              <Mail aria-hidden="true" size={22} />
            </span>
            <h2 className="mb-8 mt-5 font-display text-3xl font-bold text-ink">Send a message</h2>
            <MessageForm />
          </div>
          <div id="book" className="glass scroll-mt-28 rounded-[32px] p-6 sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
              <Calendar aria-hidden="true" size={22} />
            </span>
            <h2 className="mb-8 mt-5 font-display text-3xl font-bold text-ink">Book a session</h2>
            <BookSessionForm />
          </div>
        </div>
      </RevealScope>

      {/* WhatsApp CTA */}
      <RevealScope as="section" className="py-12 md:py-16">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-[36px] bg-brand px-6 py-14 text-center text-white md:py-20" data-anim="mask">
            <span aria-hidden="true" className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
            <span aria-hidden="true" className="absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-[#0c0717]/30 blur-2xl" />
            <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-white/15 backdrop-blur-xl" data-anim="scale">
              <MessageCircle aria-hidden="true" size={30} />
            </span>
            <h2 className="relative mt-6 font-display text-4xl font-bold sm:text-5xl" data-anim="words">
              Prefer WhatsApp?
            </h2>
            <p className="relative mt-3 text-lg text-white/85" data-anim="fade-up">
              Get instant answers from our admin team.
            </p>
            <div className="relative mt-8" data-anim="fade-up" data-delay="0.1">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn bg-white text-[#0c0717] hover:bg-white/90">
                <SocialIcon id="whatsapp" size={18} className="text-[var(--whatsapp)]" />
                Open WhatsApp
              </a>
            </div>
          </div>
        </div>
      </RevealScope>
    </main>
  );
}
