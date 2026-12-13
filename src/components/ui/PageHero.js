import RevealScope from "@/components/motion/RevealScope";

// Hero band for inner pages. Content above the fold uses data-hero so it is
// pre-hidden (no flash) and revealed by GSAP on load.
export default function PageHero({ eyebrow, title, description, children, aside, className = "" }) {
  return (
    <RevealScope as="section" className={`relative overflow-hidden pt-32 md:pt-40 ${className}`}>
      <div className="container-x">
        <div className={aside ? "grid items-end gap-10 lg:grid-cols-[1.25fr_0.75fr]" : ""}>
          <div className="max-w-4xl">
            {eyebrow ? (
              <p className="eyebrow" data-hero data-anim="fade-up" data-start="top bottom">
                <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse-ring rounded-full bg-brand" />
                {eyebrow}
              </p>
            ) : null}
            <h1
              className="mt-6 font-display text-[2.6rem] font-bold leading-[1] text-ink sm:text-6xl lg:text-[5.2rem]"
              data-hero
              data-anim="lines"
              data-start="top bottom"
            >
              {title}
            </h1>
            {description ? (
              <p
                className="mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
                data-hero
                data-anim="fade-up"
                data-delay="0.25"
                data-start="top bottom"
              >
                {description}
              </p>
            ) : null}
            {children}
          </div>
          {aside ? (
            <div data-hero data-anim="scale" data-delay="0.3" data-start="top bottom">
              {aside}
            </div>
          ) : null}
        </div>
      </div>
    </RevealScope>
  );
}
