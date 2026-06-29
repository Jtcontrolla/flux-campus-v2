// About Our Story Section
"use client"

import { motion } from "framer-motion"

export function AboutStory() {
    return (
        <section className="w-full max-w-7xl mx-auto px-6 py-12">
            {/* Left Side Text */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-6 text-left">
                    <h2 className="text-2xl font-bold font-black text-[#0E111B] tracking-tight">
                        Our story
                    </h2>
                    <p className="text-base text-[#5F636F] font-normal leading-relaxed">
                        We watched too many ambitious learners burn out on pre-recorded video courses. No interaction. No accountability. No real outcomes. So we built the opposite: a digital classroom that feels alive — with live tutors, real cohorts, and communities that show up for each other.
                    </p>
                    <p className="text-base text-[#5F636F] font-normal leading-relaxed">
                        Today, Flux Campus runs live cohorts across AI, design, development, marketing, cybersecurity and more — onboarding every student manually so no one is left behind.
                    </p>
                </div>

                {/* Right Side Container */}
                <motion.div
                    initial={{ y: 0 }}
                    whileHover={{
                        y: -6,
                        boxShadow: "0px 20px 40px rgba(131, 58, 240, 0.08)"
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 22
                    }}
                    className="lg:col-span-5 w-full h-full min-h-[200px] bg-white rounded-[24px] p-8 md:p-10 flex items-center justify-center border border-[#E6E7EF] relative overflow-hidden cursor-default group"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00A3FA]/12 via-[#833AF0]/12 to-[#EF1EC1]/12 pointer-events-none transition-opacity duration-300 group-hover:opacity-100" />
                    {/* Quote */}
                    <p className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight leading-snug text-left w-full relative z-10">
                        &quot;We don&apos;t sell videos. We run <span className="bg-gradient-to-r from-[#00A3FA] via-[#833AF0] to-[#EF1EC1] bg-clip-text text-transparent">classrooms</span>.&quot;
                    </p>
                </motion.div>
            </div>
        </section>
    )
}