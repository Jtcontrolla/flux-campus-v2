// Job Opportunity Hero Section
import React from "react";

export function OpportunitiesHero() {
    return (
        <section className="w-full max-w-7xl mx-auto px-4 pt-16 pb-8 md:pt-24 md:pb-12 text-left">
            {/* Small Header */}
            <span className="text-xs md:text-sm font-semibold mb-3 uppercase bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                Opportunities
            </span>

            {/* Main Heading */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight max-w-4xl leading-tight mb-4">
                Real <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">opportunities</span> for ambitious learners.
            </h1>

            {/* Subtitle */}
            <p className="text-base md:text-lg text-[#5F636F] max-w-2xl font-normal">
                Curated global, remote and internship roles.
            </p>
        </section>
    );
}