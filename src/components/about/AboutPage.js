// About Page Client Component
import { AboutEcosystem } from "./AboutEcosystem";
import { AboutHero } from "./AboutHero";
import { AboutPillars } from "./AboutPillars";
import { AboutStory } from "./AboutStory";

export function AboutPage() {
    return (
        <div className="min-h-screen bg-white pb-30 overflow-hidden">
            {/* Hero Section */}
            <AboutHero />
            {/* Our Story Section */}
            <AboutStory />
            {/* Pillars Section */}
            <AboutPillars />
            {/* Ecosystem Section */}
            <AboutEcosystem />
        </div>
    )
}