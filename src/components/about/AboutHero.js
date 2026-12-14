import PageHero from "@/components/ui/PageHero";

export function AboutHero() {
  return (
    <PageHero
      image="/images/heroes/about.webp"
      imagePosition="50% 35%"
      eyebrow="About Flux Campus"
      title={
        <>
          Building the <span className="text-brand">next generation</span> of digital talent.
        </>
      }
      description="Flux Campus is the online-first skills academy under Flux Creative Technologies, built for the AI era of work."
    />
  );
}
