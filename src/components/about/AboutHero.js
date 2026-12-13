import { FcMark } from "@/components/brand/BrandMark";
import PageHero from "@/components/ui/PageHero";

export function AboutHero() {
  return (
    <PageHero
      eyebrow="About Flux Campus"
      title={
        <>
          Building the <span className="text-brand">next generation</span> of digital talent.
        </>
      }
      description="Flux Campus is the online-first skills academy under Flux Creative Technologies, built for the AI era of work."
      aside={
        <div className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center">
          <span aria-hidden="true" className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-brand/30" />
          <span aria-hidden="true" className="absolute inset-[12%] rounded-full border border-line" />
          <span
            aria-hidden="true"
            className="absolute inset-[22%] rounded-full blur-2xl"
            style={{ background: "radial-gradient(closest-side, var(--brand-glow), transparent)" }}
          />
          <div className="glass-strong sheen animate-float relative flex h-40 w-40 items-center justify-center rounded-[36px]">
            <FcMark height={64} title="Flux Campus" />
          </div>
        </div>
      }
    />
  );
}
