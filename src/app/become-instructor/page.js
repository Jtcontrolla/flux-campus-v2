import { BadgeCheck, Radio, Users } from "lucide-react";
import InstructorForm from "@/components/forms/InstructorForm";
import RevealScope from "@/components/motion/RevealScope";
import PageHero from "@/components/ui/PageHero";

export const metadata = {
  title: "Become an Instructor",
  description:
    "Teach at Flux Campus. We are looking for senior practitioners across AI, design, dev, marketing and more to lead live cohorts.",
  alternates: { canonical: "/become-instructor" }
};

// Restates how Flux Campus already works (live cohorts, real projects, certificates).
const POINTS = [
  { icon: Radio, text: "Teach live cohorts, not pre-recorded videos" },
  { icon: Users, text: "Guide learners through real, portfolio-ready projects" },
  { icon: BadgeCheck, text: "Help students earn a verifiable Flux Campus certificate" }
];

export default function BecomeInstructorPage() {
  return (
    <main className="overflow-x-clip">
      <PageHero
        image="/images/heroes/instructor.webp"
        imagePosition="50% 40%"
        eyebrow="Teach at Flux"
        title={
          <>
            Shape the next generation of <span className="text-brand">digital talent</span>
          </>
        }
        description="We are looking for senior practitioners across AI, design, dev, marketing and more"
      />

      <RevealScope as="section" className="section-y" aria-label="Instructor application">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <ul className="space-y-4 lg:sticky lg:top-32 lg:self-start" data-anim="stagger">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="glass flex items-center gap-4 rounded-2xl p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <span className="font-medium text-ink">{text}</span>
              </li>
            ))}
          </ul>
          <div className="glass-strong edge-glow rounded-[32px] p-6 sm:p-8 md:p-10" data-anim="scale">
            <InstructorForm />
          </div>
        </div>
      </RevealScope>
    </main>
  );
}
