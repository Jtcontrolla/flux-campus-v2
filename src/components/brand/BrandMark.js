// The Flux Campus mark (F + graduation cap with tassel) and wordmark, rendered
// from the official brand artwork as CSS masks so they recolor with the theme
// (violet mark on light, white on dark) while staying faithful to the logo.

const MARK_RATIO = 843 / 817;
const WORD_RATIO = 1026 / 159;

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

// Full logo (mark + wordmark) used in the navbar and footer. Sized in em, so
// the caller's font-size sets the scale (e.g. text-[1.25rem]).
export function Logo({ className = "" }) {
  const mask = (url) => ({ WebkitMask: `url(${url}) center / contain no-repeat`, mask: `url(${url}) center / contain no-repeat` });
  return (
    <span role="img" aria-label="Flux Campus" className={`inline-flex items-center gap-[0.45em] ${className}`}>
      <span
        aria-hidden="true"
        className="inline-block shrink-0"
        style={{ height: "1.5em", width: `${1.5 * MARK_RATIO}em`, backgroundColor: "var(--brand-mark, var(--brand))", ...mask("/brand/fc-mark-mask.png") }}
      />
      <span
        aria-hidden="true"
        className="inline-block shrink-0"
        style={{ height: "0.95em", width: `${0.95 * WORD_RATIO}em`, backgroundColor: "var(--ink)", ...mask("/brand/wordmark-mask.png") }}
      />
    </span>
  );
}
