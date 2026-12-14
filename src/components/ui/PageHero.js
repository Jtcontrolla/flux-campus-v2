import RevealScope from "@/components/motion/RevealScope";
import HeroFrame from "@/components/ui/HeroFrame";

// Photo-backed hero for inner pages, matching the homepage hero. Content
// above the fold uses data-hero so it is pre-hidden (no flash) and revealed
// by GSAP on load.
export default function PageHero({
  eyebrow,
  title,
  description,
  children,
  aside,
  image,
  imageAlt = "",
  imagePosition = "50% 50%",
  className = ""
}) {
  return (
    <RevealScope as="section" className={`relative ${className}`}>
      <HeroFrame
        image={image}
        alt={imageAlt}
        position={imagePosition}
        className="flex min-h-[520px] items-end md:min-h-[600px] lg:min-h-[640px]"
        innerClassName="w-full"
      >
        <div className="container-x pb-10 pt-28 md:pb-16 lg:pb-20">
          <div className={aside ? "grid items-end gap-10 lg:grid-cols-[1.25fr_0.75fr]" : ""}>
            <div className="max-w-4xl">
              {eyebrow ? (
                <p className="eyebrow" data-hero data-anim="fade-up" data-start="top bottom">
                  <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse-ring rounded-full bg-brand" />
                  {eyebrow}
                </p>
              ) : null}
              <h1
                className="mt-6 font-display text-[2.6rem] font-bold leading-[1] text-white sm:text-6xl lg:text-[5.2rem]"
                data-hero
                data-anim="lines"
                data-start="top bottom"
              >
                {title}
              </h1>
              {description ? (
                <p
                  className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl"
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
      </HeroFrame>
    </RevealScope>
  );
}
