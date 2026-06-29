// Flux Opportunities Client Component Page
"use client"

import { FLUX_JOB_DATA } from '@/data/siteData';
import { AnimatePresence } from 'framer-motion';
import React from 'react'
import { FluxOpportunitiesHero } from './FluxOpportunityHero';
import { FluxJobCard } from './FluxJobCard';
import { useState } from 'react';
import { ApplicationForm } from './ApplicationFormModal';


export default function FluxOpportunitesPage() {
    const [visibleCount, setVisibleCount] = useState(9);
    const [selectedJob, setSelectedJob] = useState(null);

    // Append roles on click
    const handleLoadMore = () => {
        setVisibleCount((prev) => Math.min(prev + 6, FLUX_JOB_DATA.length));
    };

    return (
        <div className="min-h-screen bg-slate-50 pb-30">
            {/* Hero Header Section */}
            <FluxOpportunitiesHero />

            {/* Job Cards Grid */}
            <main className="w-full max-w-7xl mx-auto px-4 min-h-[550px]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {FLUX_JOB_DATA.slice(0, visibleCount).map((job) => (
                            <FluxJobCard
                                key={job.id}
                                type={job.type}
                                title={job.title}
                                description={job.description}
                                location={job.location || "Remote"}
                                postedAt={job.postedAt || "2026-06-24"}
                                onApply={() => setSelectedJob(job)}
                            />
                        ))}
                    </AnimatePresence>
                </div>

                {/* Load More button */}
                {visibleCount < FLUX_JOB_DATA.length && (
                    <div className="text-center mt-16">
                        <button
                            onClick={handleLoadMore}
                            className="px-8 py-3 border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-bold rounded-full transition-all duration-200 shadow-sm cursor-pointer hover:border-slate-300 animate-fade-in"
                        >
                            Load More Positions
                        </button>
                    </div>
                )}
            </main>

            {/* Application Form Modal */}
            <AnimatePresence>
                {selectedJob && <ApplicationForm selectedJob={selectedJob} setSelectedJob={setSelectedJob} />}
            </AnimatePresence>
        </div>
    );
}
