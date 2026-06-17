// Flux Opportunities Client Component Page
"use client"

import { FLUX_JOB_DATA } from '@/data/siteData';
import React from 'react'
import { FluxOpportunitiesHero } from './FluxOpportunityHero';
import { FluxJobCard } from './FluxJobCard';


export default function FluxOpportunitesPage() {

    return (
        <div className="min-h-screen bg-slate-50 pb-30">
            {/* Hero Header Section */}
            <FluxOpportunitiesHero />

            {/* Job Cards Grid */}
            <main className="w-full max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {FLUX_JOB_DATA.map((job) => (
                        <FluxJobCard
                            key={job.id}
                            type={job.type}
                            title={job.title}
                            description={job.description}
                        />
                    ))}
                </div>
            </main>
        </div>
    );
}

