// Flux Job Opportunity Job Cards
import React from 'react';
import { motion } from 'framer-motion';

// Get date relative to today
function getRelativeTime(dateString) {
    const now = new Date();
    const posted = new Date(dateString);
    const diffTime = Math.abs(now - posted);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Posted today';
    if (diffDays === 1) return 'Posted 1 day ago';
    return `Posted ${diffDays} days ago`;
}

export function FluxJobCard({ type, title, description, location, postedAt, onApply }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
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
                <span className="text-xs font-bold px-3 py-1.5 rounded-full inline-block mb-5 bg-gradient-to-br from-[#00A3FA]/12 via-[#833AF0]/12 to-[#EF1EC1]/12 text-[#0F172A]">
                    {type}
                </span>

                {/* Job Title */}
                <h3 className="text-lg font-bold text-[#0F172A] tracking-tight mb-1 line-clamp-1">
                    {title}
                </h3>

                {/* Info */}
                <div className="flex flex-wrap items-center gap-2 text-slate-400 text-xs font-semibold mb-3">
                    <span>📍 {location}</span>
                    <span>•</span>
                    <span className="text-slate-500">Internship</span>
                    <span>•</span>
                    <span className="text-purple-600 font-medium">{getRelativeTime(postedAt)}</span>
                </div>

                {/* Description */}
                <p className="text-sm font-normal text-[#5F636F] mb-6 line-clamp-2">
                    {description}
                </p>
            </div>

            {/* Apply Button */}
            <button
                onClick={onApply}
                className="px-7 py-2.5 bg-linear-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] text-white font-semibold text-sm rounded-full cursor-pointer transition-all duration-300 ease-out hover:scale-105 hover:brightness-110 active:scale-95 shadow-sm hover:shadow-md"
            >
                Apply
            </button>
        </motion.div>
    );
}