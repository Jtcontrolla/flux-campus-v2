// Shared section heading: mono eyebrow chip, display heading, optional intro.
// Works inside any RevealScope / useReveal scope via data-anim attributes.
export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  as: Heading = "h2",
  anim = "lines",
  className = "",
  children
}) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow ? (
        <p className="eyebrow" data-anim="fade-up">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
          {eyebrow}
        </p>
      ) : null}
      <Heading
        className="mt-5 font-display text-[2.1rem] font-bold leading-[1.04] text-ink sm:text-5xl md:text-[3.4rem]"
        data-anim={anim}
      >
        {title}
      </Heading>
      {description ? (
        <p className={`mt-5 text-base leading-relaxed text-muted md:text-lg ${centered ? "mx-auto max-w-xl" : "max-w-xl"}`} data-anim="fade-up" data-delay="0.1">
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
