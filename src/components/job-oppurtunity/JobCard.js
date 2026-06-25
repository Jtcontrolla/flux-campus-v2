// Job Opportunity Job Cards
import React from 'react';
import { motion } from 'framer-motion';

export function JobCard({ title, company, type, location, url }) {

    return (
        // Job Card
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 10 }}
            transition={{
                type: "spring",
                stiffness: 380,
                damping: 35,
                opacity: { duration: 0.25 }
            }}
            className="bg-white w-full p-8 rounded-[22px] border border-[#E6E7EF] flex flex-col justify-between items-start transition-shadow duration-300 hover:shadow-md"
        >
            <div className="w-full text-left">
                {/* Job Type */}
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full inline-block mb-5 bg-linear-to-br from-[#00A3FA]/12 via-[#833AF0]/12 to-[#EF1EC1]/12 text-[#0E111B]">
                    {type}
                </span>

                {/* Job Title */}
                <h3 className="text-xl font-bold text-[#0F172A] tracking-tight mb-1 line-clamp-1">
                    {title}
                </h3>

                {/* Company Name */}
                <p className="text-sm font-normal text-[#5F636F] mb-3">
                    {company}
                </p>

                {/* Location Row */}
                <div className="flex items-center gap-1.5 text-[#5F636F] text-xs font-medium mb-6">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{location}</span>
                </div>
            </div>

            {/* Apply Redirect Button */}
            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-2.5 border border-[#E6E7EF] text-slate-800 text-sm font-bold rounded-full block text-center transition-all duration-200 hover:bg-slate-50 hover:border-slate-400 cursor-pointer"
            >
                Apply
            </a>
        </motion.div>
    );
}