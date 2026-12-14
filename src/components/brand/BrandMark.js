// The Fc mark and "Flux Campus" wordmark, rendered from the official brand
// artwork as CSS masks so they recolor with the theme (violet on light,
// white on dark) while staying pixel-faithful to the supplied logo.

const MARK_RATIO = 679 / 512;
const WORD_RATIO = 1030 / 160;

export function FcMark({ height = 28, className = "", tone = "brand", title }) {
  const color = tone === "brand" ? "var(--brand-mark, var(--brand))" : tone === "ink" ? "var(--ink)" : "#fff";
  return (
    <span
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`inline-block shrink-0 ${className}`}
      style={{
        height,
        width: height * MARK_RATIO,
        backgroundColor: color,
        WebkitMask: "url(/brand/fc-mark-mask.png) center / contain no-repeat",
        mask: "url(/brand/fc-mark-mask.png) center / contain no-repeat"
      }}
    />
  );
}

export function Wordmark({ height = 18, className = "", tone = "ink" }) {
  const color = tone === "ink" ? "var(--ink)" : tone === "brand" ? "var(--brand)" : "#fff";
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
      style={{
        height,
        width: height * WORD_RATIO,
        backgroundColor: color,
        WebkitMask: "url(/brand/wordmark-mask.png) center / contain no-repeat",
        mask: "url(/brand/wordmark-mask.png) center / contain no-repeat"
      }}
    />
  );
}

export default function BrandLockup({ markHeight = 30, wordHeight = 17, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <FcMark height={markHeight} />
      <Wordmark height={wordHeight} />
      <span className="sr-only">Flux Campus</span>
    </span>
  );
}

// Text-only logo used in the navbar and footer.
export function TextLogo({ className = "" }) {
  return (
    <span className={`font-display font-bold tracking-[-0.03em] text-ink ${className}`}>
      Flux Campus
    </span>
  );
}
