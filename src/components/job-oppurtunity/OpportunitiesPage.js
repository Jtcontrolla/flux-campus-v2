// Opportunities Client Component Page
"use client"

import { FilterPills } from '@/components/job-oppurtunity/FilterPills';
import { JobCard } from './JobCard';
import { OpportunitiesHero } from '@/components/job-oppurtunity/OpportunitiesHero';
import { useState } from 'react';
import { JOB_DATA } from '@/data/siteData';
import React from 'react'

export default function OpportunitesPage() {
    const [activeFilter, setActiveFilter] = useState('All');

    // Filter the jobs dynamically based on the state of the active pill
    const filteredJobs = activeFilter === 'All'
        ? JOB_DATA
        : JOB_DATA.filter(job => job.type === activeFilter);

    return (
        <div className="min-h-screen bg-slate-50 pb-30">
            {/* Hero Header Section */}
            <OpportunitiesHero />

            {/* Filter Pills */}
            <FilterPills
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
            />

            {/* Job Cards Grid */}
            <main className="w-full max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredJobs.map((job) => (
                        <JobCard
                            key={job.id}
                            title={job.title}
                            company={job.company}
                            type={job.type}
                            location={job.location}
                        />
                    ))}
                </div>
            </main>
        </div>
    );
}
