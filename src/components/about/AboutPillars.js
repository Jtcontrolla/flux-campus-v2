// About Pillars Section
"use client"

import { pillars } from "@/data/aboutData"
import { motion } from "framer-motion";

export function AboutPillars() {
    return (
        <section className="w-full max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Pillars */}
                {pillars.map((pillar, index) => {
                    const IconComponent = pillar.icon;

                    return (
                        <motion.div
                            key={index}
                            initial={{ y: 0 }}
                            whileHover={{
                                y: -6,
                                borderColor: "#0E111B",
                                boxShadow: "0px 12px 30px rgba(14, 17, 27, 0.04)"
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 25
                            }}
                            className="bg-white border border-[#E6E7EF] rounded-[22px] p-8 text-left cursor-default transition-colors duration-300 group"
                        >
                            {/* Icon Wrapper */}
                            <div className="mb-4 w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center transition-colors duration-300 group-hover:bg-slate-100">
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    <IconComponent
                                        className="w-5 h-5 text-slate-800 transition-colors duration-300 group-hover:text-slate-950"
                                        strokeWidth={2}
                                    />
                                </motion.div>
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight transition-colors duration-300 group-hover:text-slate-950">
                                {pillar.title}
                            </h3>
                            <p className="text-sm font-normal text-[#5F636F] leading-relaxed">
                                {pillar.description}
                            </p>
                        </motion.div>
                    )
                })}
            </div>
        </section>
    )
}