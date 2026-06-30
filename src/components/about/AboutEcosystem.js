// About Ecosystem Section
"use client"

import { motion } from "framer-motion"
import { ecosystemItems } from "@/data/aboutData"
import { useRouter } from "next/navigation"

export function AboutEcosystem() {
    const router = useRouter();

    return (
        <section className="w-full max-w-7xl mx-auto px-6 pt-16 pb-6 text-left">
            {/* Ecosystem Hero */}
            <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-[#833AF0] block mb-4">
                The Ecosystem
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-950 tracking-tight leading-tight max-w-3xl mb-4">
                Backed by <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">Flux Creative Technologies</span>
            </h2>
            <p className="text-base md:text-lg text-[#5F636F] max-w-3xl font-normal leading-relaxed mb-12">
                Flux Campus is one of several products inside the Flux ecosystem — alongside Flux Labs, Flux Ventures and Flux Studio.
            </p>

            {/* Horizontal Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {ecosystemItems.map((item, index) => {
                    const IconComponent = item.icon;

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
                            className="bg-white border border-[#E6E7EF] rounded-[22px] p-6 text-left cursor-default transition-colors duration-300 group"
                        >
                            {/* Icon Layer */}
                            <div className="mb-4 w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300">
                                <IconComponent
                                    className="w-5 h-5 text-slate-800 transition-colors duration-300 group-hover:text-slate-950"
                                    strokeWidth={2}
                                />
                            </div>

                            {/* Info */}
                            <h3 className="text-lg font-bold text-slate-900 mb-1 tracking-tight transition-colors duration-300 group-hover:text-slate-950">
                                {item.title}
                            </h3>
                            <p className="text-xs font-normal text-[#5F636F] leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    )
                })}
            </div>

            {/* Explore Button */}
            <div className="w-full flex justify-center pt-16">
                <motion.button
                    onClick={() => router.push("/courses")}
                    whileHover={{ scale: 1.03, filter: "brightness(1.08)" }}
                    whileTap={{ scale: 0.97 }}
                    className="px-10 py-4 bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] text-white font-bold text-base rounded-full shadow-md hover:shadow-lg cursor-pointer transition-all duration-300"
                >
                    Explore Our Courses
                </motion.button>
            </div>
        </section>
    )
}