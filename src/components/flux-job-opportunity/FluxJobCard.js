// Flux Job Opportunity Job Cards
import React from 'react';

export function FluxJobCard({ type, title, description }) {
    return (
        // Flux Job Card
        <div className="bg-white w-full p-8 rounded-[22px] border border-[#E6E7EF] flex flex-col justify-between items-start transition-all duration-200 hover:shadow-sm">
            <div className="w-full text-left">
                {/* Job Type */}
                <span className="text-xs font-bold px-3 py-1.5 rounded-full inline-block mb-5 bg-gradient-to-br from-[#00A3FA]/12 via-[#833AF0]/12 to-[#EF1EC1]/12 text-[#0F172A]">
                    {type}
                </span>

                {/* Job Title */}
                <h3 className="text-lg font-bold text-[#0F172A] tracking-tight mb-2 line-clamp-1">
                    {title}
                </h3>

                {/* Description */}
                <p className="text-sm font-normal text-[#5F636F] mb-6 line-clamp-2">
                    {description}
                </p>
            </div>

            {/* Apply Button */}
            <button className="px-7 py-2.5 bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] text-white font-semibold text-sm rounded-full cursor-pointer transition-all duration-300 ease-out hover:scale-105 hover:brightness-110 active:scale-95 shadow-sm hover:shadow-md">
                Apply
            </button>
        </div>
    );
}