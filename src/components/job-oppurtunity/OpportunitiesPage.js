// Opportunities Client Component Page
"use client"

import { FilterPills } from '@/components/job-oppurtunity/FilterPills';
import { JobCard } from './JobCard';
import { OpportunitiesHero } from '@/components/job-oppurtunity/OpportunitiesHero';
import { useState } from 'react';
import React from 'react'

// Job data
const JOB_DATA = [
    { id: 1, title: "Frontend Engineer Intern", company: "Paystack", type: "Internship", location: "Remote" },
    { id: 2, title: "Junior Product Designer", company: "Andela", type: "Full-time", location: "Hybrid - Lagos" },
    { id: 3, title: "AI Prompt Engineer", company: "Norebase", type: "Contract", location: "Remote" },
    { id: 4, title: "Growth Marketer", company: "Bumpa", type: "Full-time", location: "Remote" },
    { id: 5, title: "Cybersecurity Analyst", company: "Flutterwave", type: "Full-time", location: "Hybrid - Nairobi" },
    { id: 6, title: "UX Researcher", company: "Mono", type: "Contract", location: "Remote" }
];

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
