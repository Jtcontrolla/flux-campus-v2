// Opportunities Client Component Page
"use client"

import { FilterPills } from '@/components/job-oppurtunity/FilterPills';
import { motion, AnimatePresence } from 'framer-motion';
import { JobCard } from './JobCard';
import { OpportunitiesHero } from '@/components/job-oppurtunity/OpportunitiesHero';
import { useState } from 'react';
import { JOB_DATA } from '@/data/siteData';
import React from 'react'

export default function OpportunitesPage() {
    const [activeFilter, setActiveFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    // Reset pagination
    const handleFilterChange = (filter) => {
        setActiveFilter(filter);
        setCurrentPage(1);
    };

    // Filter the jobs dynamically based on the state of the active pill
    const filteredJobs = activeFilter === 'All'
        ? JOB_DATA
        : JOB_DATA.filter(job => job.type === activeFilter);

    // Pagination calculations
    const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;

    // Paginate filtered jobs
    const paginatedJobs = filteredJobs.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-slate-50 pb-30">
            {/* Hero Header Section */}
            <OpportunitiesHero />

            {/* Filter Pills */}
            <FilterPills
                activeFilter={activeFilter}
                onFilterChange={handleFilterChange}
            />

            {/* Job Cards Grid */}
            <main className="w-full max-w-7xl mx-auto px-4 min-h-[550px]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {paginatedJobs.map((job, index) => (
                            <JobCard
                                key={job.id}
                                title={job.title}
                                company={job.company}
                                type={job.type}
                                location={job.location}
                                url={job.url}
                            />
                        ))}
                    </AnimatePresence>
                </div>

                {/* Empty Fallback */}
                {filteredJobs.length === 0 && (
                    <div className="text-center py-16 text-slate-400 font-medium">
                        No open roles found for &quot;{activeFilter}&quot;.
                    </div>
                )}

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-2 mt-16">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => handlePageChange(currentPage - 1)}
                            className="p-2 w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 cursor-pointer font-bold"
                        >
                            ←
                        </button>

                        {[...Array(totalPages)].map((_, idx) => {
                            const pageNum = idx + 1;
                            return (
                                <button
                                    key={pageNum}
                                    onClick={() => handlePageChange(pageNum)}
                                    className={`w-10 h-10 font-bold text-sm rounded-xl border transition-all cursor-pointer ${currentPage === pageNum
                                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                                        }`}
                                >
                                    {pageNum}
                                </button>
                            );
                        })}

                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => handlePageChange(currentPage + 1)}
                            className="p-2 w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 cursor-pointer font-bold"
                        >
                            →
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}
