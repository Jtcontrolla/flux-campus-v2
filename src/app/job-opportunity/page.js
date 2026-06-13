import { FilterPills } from '@/components/job-oppurtunity/FilterPills';
import { JobCards } from '@/components/job-oppurtunity/JobCard';
import { OpportunitiesHero } from '@/components/job-oppurtunity/OpportunitiesHero';
import React from 'react'

export default function page() {
  // Job data
  const JOB_DATA = [
    { id: 1, title: "Frontend Engineer Intern", company: "Paystack", type: "Internship", location: "Remote" },
    { id: 2, title: "Junior Product Designer", company: "Andela", type: "Full-time", location: "Hybrid - Lagos" },
    { id: 3, title: "AI Prompt Engineer", company: "Norebase", type: "Contract", location: "Remote" },
    { id: 4, title: "Growth Marketer", company: "Bumpa", type: "Full-time", location: "Remote" },
    { id: 5, title: "Cybersecurity Analyst", company: "Flutterwave", type: "Full-time", location: "Hybrid - Nairobi" },
    { id: 6, title: "UX Researcher", company: "Mono", type: "Contract", location: "Remote" }
  ];

  return (
    <div>
      <OpportunitiesHero />
      <FilterPills />
      <JobCards />
    </div>
  )
}
