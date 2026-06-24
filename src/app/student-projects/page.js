'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { PROJECTS_DATA, CATEGORIES } from './projectdata'; // Adjust this path to match your folder setup

export default function StudentProjects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(project => project.category === activeCategory);

  return (
    <section className="max-w-[1700px] mx-auto px-6 py-16 font-sans">
      
      {/* Header Text */}
      <div className="mb-10">
        <span className="text-xs font-bold tracking-widest text-[#9333EA] uppercase">Student Projects</span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-2 mb-4 tracking-tight">
          The work our students <span className="text-[#D946EF]">ship</span>.
        </h1>
        <p className="text-lg text-slate-500 font-normal">
          Case studies, products and portfolios from recent cohorts.
        </p>
      </div>

      {/* Filter Tags/Pills */}
      <div className="flex flex-wrap gap-2.5 mb-12">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 text-xs font-semibold rounded-full transition-all duration-200 ${
                isActive
                  ? 'bg-[#6366F1] text-white shadow-sm'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Projects Grid matching the structural layout of image 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="group border border-slate-100/80 rounded-3xl overflow-hidden shadow-[0_4px_25px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] transition-all duration-300 bg-white relative flex flex-col justify-between"
          >
            <div>
              {/* Image Container with the Lavender/Pink Gradient Background from File 1 */}
              <div className="h-52 bg-gradient-to-br from-[#EEF2FF] to-[#FDF4FF] relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                
                {/* Absolute overlay view details button on hover */}
                <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px]">
                  <Link 
                    href={`/student-projects/${project.id}`}
                    className="bg-white text-slate-900 px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:scale-105 transition duration-200"
                  >
                    View Details
                  </Link>
                </div>
              </div>
              
              {/* Content Area ordered EXACTLY like snapshot 3 */}
              <div className="p-6 pb-2">
                <h3 className="text-xl font-bold text-slate-900 leading-snug mb-2 group-hover:text-[#6366F1] transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-500 font-normal leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Bottom Section (Tech tags & Meta footer aligned along the base) */}
            <div className="px-6 pb-6 pt-2">
              {/* Inline horizontal tags matching card structural metadata */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.slice(0, 3).map((tag) => (
                  <span 
                    key={tag} 
                    className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-slate-50 text-slate-500 border border-slate-100"
                  >
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="px-2 py-1 text-[11px] font-semibold rounded-md bg-slate-50 text-slate-400">
                    +{project.tags.length - 3}
                  </span>
                )}
              </div>

              {/* Author footer label */}
              <p className="text-xs text-slate-400 font-medium">
                by {project.author} — <span className="text-[#9333EA] font-semibold">{project.category}</span>
              </p>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}