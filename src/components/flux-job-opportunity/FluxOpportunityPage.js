// Flux Opportunities Client Component Page
"use client"

import { useState } from 'react';
import { FLUX_JOB_DATA } from '@/data/siteData';
import React from 'react'
import { FluxOpportunitiesHero } from './FluxOpportunityHero';


export default function FluxOpportunitesPage() {

    return (
        <div className="min-h-screen bg-slate-50 pb-30">
            {/* Hero Header Section */}
            <FluxOpportunitiesHero />
        </div>
    );
}

