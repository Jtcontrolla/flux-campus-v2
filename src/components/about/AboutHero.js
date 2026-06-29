// About Hero Section
export function AboutHero() {
    return (
        <section className="w-full max-w-7xl mx-auto px-4 pt-16 pb-8 md:pt-24 md:pb-12 text-left">
            {/* Small Header */}
            <span className="text-xs md:text-sm font-semibold mb-3 uppercase bg-linear-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                About Flux Campus
            </span>
            {/* Main Heading */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight max-w-4xl leading-tight mb-4">
                Building the <span className="bg-gradient-to-r from-[#00A3FA] via-[#833AF0] to-[#EF1EC1] bg-clip-text text-transparent">next generation</span> of digital talent.
            </h1>
            {/* Subtitle */}
            <p className="text-base md:text-lg text-[#5F636F] max-w-2xl font-normal">
                Flux Campus is the online-first skills academy under Flux Creative Technologies — built for the AI era of work.
            </p>
        </section>
    );
}