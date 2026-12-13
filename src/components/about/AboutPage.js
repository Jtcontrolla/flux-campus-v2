import { AboutEcosystem } from "./AboutEcosystem";
import { AboutHero } from "./AboutHero";
import { AboutPillars } from "./AboutPillars";
import { AboutStory } from "./AboutStory";

export function AboutPage() {
  return (
    <main className="overflow-x-clip pb-10">
      <AboutHero />
      <AboutStory />
      <AboutPillars />
      <AboutEcosystem />
    </main>
  );
}
