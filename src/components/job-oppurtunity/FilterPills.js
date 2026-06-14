// Job Opportunity Filter Pills
"use client"

import React from "react";

export function FilterPills({ activeFilter, onFilterChange }) {
    // Focus style
    const focusClasses =
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";
    const categories = ['All', 'Full-time', 'Internship', 'Contract'];

    return (
        // Filter pills
        <div className="w-full max-w-7xl mx-auto px-4 mb-10 flex flex-wrap gap-3 items-center">
            {categories.map((category) => {
                const isActive = activeFilter === category;

                return (
                    <button
                        key={category}
                        onClick={() => onFilterChange(category)}
                        className={`px-5 py-2 text-xs md:text-sm font-semibold rounded-full transition-all duration-200 border ${isActive
                            ? `bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] text-white font-semibold text-[12px] shadow-sm transition duration-300 hover:scale-105 sm:flex border-0 ${focusClasses}`
                            : 'bg-white text-[#0E111B] font-semibold text-[12px] border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-sm transition duration-300 hover:scale-105 sm:flex border-0'
                            }`}
                    >
                        {category}
                    </button>
                );
            })}
        </div>
    );
}