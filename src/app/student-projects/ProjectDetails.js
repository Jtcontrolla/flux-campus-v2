'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { 
  ArrowLeft, 
  Code, 
  ExternalLink, 
  ChevronLeft, 
  ChevronRight, 
  User, 
  Calendar, 
  Briefcase 
} from 'lucide-react';
import { PROJECTS_DATA } from './projectdata'; 

export default function ProjectDetails() {
  const params = useParams();
  
  const project = PROJECTS_DATA.find((p) => p.id === params.id) || PROJECTS_DATA[0];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % project.slideshow.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + project.slideshow.length) % project.slideshow.length);
  };

  return (
    <main className="bg-slate-50 min-h-screen font-sans text-slate-800 pb-20">
      
      {/* Top Section Header */}
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-8">
        <Link href="/student-projects" className="inline-flex items-center text-sm font-semibold text-[#6366F1] hover:text-[#4F46E5] transition gap-2 mb-6 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>

        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          {project.title}
        </h1>
        <p className="text-lg text-slate-500 max-w-3xl mb-6">
          {project.description}
        </p>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 text-xs font-semibold rounded-md bg-indigo-50 text-indigo-600 border border-indigo-100/50">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mb-12">
          <a href={project.repo} className="inline-flex items-center px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm shadow-sm hover:bg-slate-50 transition gap-2">
            <Code className="w-4 h-4 text-slate-500" />
            View Code
          </a>
          <a href={project.live} className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#6366F1] text-white font-semibold text-sm shadow-sm hover:bg-[#5052E4] transition gap-2">
            <ExternalLink className="w-4 h-4" />
            Live Demo
          </a>
        </div>
      </div>

      {/* Interactive Live Slideshow Container */}
      <div className="max-w-[1200px] mx-auto px-6 mb-16">
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden bg-slate-900 shadow-md border border-slate-100 group">
          
          {/* Active Slideshow Frame */}
          <img 
            src={project.slideshow[currentSlide]} 
            alt={`${project.title} screenshot ${currentSlide + 1}`} 
            className="w-full h-full object-cover select-none transition-all duration-500"
          />

          {project.slideshow.length > 1 && (
            <>
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center hover:bg-white text-slate-800 transition z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm shadow-md flex items-center justify-center hover:bg-white text-slate-800 transition z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {project.slideshow.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {project.slideshow.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentSlide ? 'bg-[#6366F1] w-6' : 'bg-white/60'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-3">About the Project</h2>
            <p className="text-slate-600 leading-relaxed whitespace-pre-line">{project.about}</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Technologies Used</h2>
            <ul className="grid grid-cols-2 gap-3 text-slate-600">
              {project.tags.map((tag) => (
                <li key={tag} className="flex items-center gap-2 text-sm font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#6366F1]" /> {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Side Sidebar Panel Card with Lucide descriptive icons */}
        <div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm sticky top-6">
            <h3 className="text-base font-bold text-slate-900 mb-4">Project Details</h3>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-400 font-medium flex items-center gap-2">
                  <User className="w-4 h-4 text-slate-400" /> Student Name
                </span>
                <span className="text-slate-800 font-semibold">{project.name}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-slate-100">
                <span className="text-slate-400 font-medium flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400" /> Year
                </span>
                <span className="text-slate-800 font-semibold">{project.year}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-slate-400 font-medium flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-slate-400" /> Role
                </span>
                <span className="text-slate-800 font-semibold">{project.role}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}