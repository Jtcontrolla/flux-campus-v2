"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    "All",
    "AI",
    "Design",
    "Development",
    "Learning",
    "Security",
    "Marketing",
  ];

  const blogsData = [
    {
      id: 1,
      title: "How to learn AI in 2026",
      category: "AI",
      desc: "An honest playbook for ambitious learners.",
      image: "/images/head.png",
    },
    {
      id: 2,
      title: "The new portfolio playbook for designers",
      category: "Design",
      desc: "What hiring managers really look for now.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0qOnNNURqZguYMHq5upYP7nlX_lCKBIPHFvIjRdZHK_IApgK_fHerlUk&s=10",
    },
    {
      id: 3,
      title: "Shipping your first SaaS as a junior dev",
      category: "Development",
      desc: "Lessons from building in public.",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "Why live cohorts beat video courses",
      category: "Learning",
      desc: "The data, and our experience.",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop",
    },
    {
      id: 5,
      title: "Cybersecurity careers in Africa",
      category: "Security",
      desc: "Where to start, what to learn, who hires.",
      image:
        "https://cioafrica.co/wp-content/uploads/2025/10/cybersecurity-scholarships-for-women-minorities_lg.jpg",
    },
    {
      id: 6,
      title: "Growth in a no-budget world",
      category: "Marketing",
      desc: "Practical scrappy growth tactics.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbA9K_OlYvADxEmLBDblUUQ2SCWinPWE6AG-P0QQI9_Q&s=10",
    },
  ];

  const filteredBlogs = blogsData.filter((blog) => {
    const matchesCategory =
      activeCategory === "All" || blog.category === activeCategory;
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white text-[#0E111B] antialiased pb-24 selection:bg-[#A014E2]/10">
      {/* ================= HERO SECTION ================= */}
      <header className="max-w-[1216px] mx-auto pt-[86px] px-4 md:px-0">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="inline-block text-[12px] font-semibold uppercase tracking-wider text-[#A014E2] font-sans mb-[2px]">
            BLOG
          </span>
          <h1 className="font-sans font-bold text-[48px] leading-[48px] tracking-[-0.96px] text-[#0E111B]">
            Insights for the{" "}
            <span className="bg-gradient-to-r from-[#A014E2] via-[#D014E2] to-[#FF4500] bg-clip-text text-transparent">
              AI era
            </span>
          </h1>
        </motion.div>

        {/* FEATURED BLOG BANNER */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="w-full max-w-[1216px] h-auto md:h-[306px] border border-[#E6E7EF] hover:border-[#A014E2]/30 rounded-[22px] mt-8 p-6 md:p-[41px] flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-white to-[#F9FAFC] transition-colors duration-300 shadow-sm hover:shadow-md cursor-pointer"
        >
          {/* Featured Image Container - FULL FIX WITHOUT CROPPING */}
          <div className="w-full md:w-[551px] h-[224px] rounded-[22px] flex-shrink-0 relative overflow-hidden group bg-slate-50 flex items-center justify-center border border-[#E6E7EF]">
            {/* Featured Premium Image - PERFECT WIDTH FIX */}
            <div className="w-full md:w-[551px] rounded-[22px] flex-shrink-0 relative overflow-hidden group bg-slate-50 border border-[#E6E7EF]">
              <img
                src="https://bernardmarr.com/wp-content/uploads/2025/10/8-AI-trends.jpeg"
                alt="Featured AI Banner"
                // h-full aur object-contain hata kar w-full aur h-auto kiya hai jisse width perfect fit ho jaye
                className="w-full h-auto object-cover md:h-[224px] group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/[0.02] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>

          {/* Featured Content Area */}
          <div className="flex-1 flex flex-col items-start md:pl-2">
            <span className="px-[10px] py-[4px] rounded-full text-[12px] font-semibold text-[#6C727F] bg-[#F1F3F7] mb-2">
              Featured • AI
            </span>
            <h2 className="font-sans font-bold text-[30px] leading-[36px] tracking-[-0.6px] text-[#0E111B] mt-[5px]">
              How to learn AI in 2026
            </h2>
            <p className="font-sans text-[16px] leading-[24px] text-[#5F636F] mt-[15px] mb-[15px]">
              An honest playbook for ambitious learners.
            </p>
            <motion.button
              whileTap={{ scale: 0.97 }}
              className="w-[130.23px] h-[46px] border border-[#E6E7EF] active:border-[#A014E2] rounded-[22px] bg-white text-[14px] font-medium text-[#0E111B] hover:bg-[#F9FAFC] hover:text-[#A014E2] transition-all shadow-sm"
            >
              Read article
            </motion.button>
          </div>
        </motion.div>
      </header>

      {/* ================= NAV / FILTER SECTION ================= */}
      <nav className="max-w-[1216px] mx-auto mt-12 px-4 md:px-0 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative w-full md:w-[320px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5F636F] w-4 h-4" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-[44px] pl-11 pr-4 border border-[#E6E7EF] rounded-full text-[14px] placeholder-[#5F636F] focus:outline-none focus:border-[#A014E2] transition-colors bg-white shadow-sm"
          />
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileTap={{ scale: 0.95 }}
              className={`h-[36px] px-4 rounded-full text-[13px] font-medium transition-all whitespace-nowrap ${
                activeCategory === category
                  ? "bg-gradient-to-r from-[#A014E2] to-[#FF4500] text-white shadow-sm font-semibold"
                  : "border border-[#E6E7EF] text-[#5F636F] bg-white hover:bg-[#F9FAFC] hover:text-[#0E111B]"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </nav>

      {/* ================= BLOGS GRID SECTION ================= */}
      <main className="max-w-[1216px] mx-auto mt-8 px-4 md:px-0">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredBlogs.map((blog) => (
              <motion.article
                layout
                key={blog.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                whileHover={{
                  y: -6,
                  scale: 1.01,
                  borderColor: "rgba(160, 20, 226, 0.25)",
                }}
                className="border border-[#E6E7EF] rounded-[22px] overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col h-[380px] cursor-pointer group"
              >
                {/* Card Thumbnail Image */}
                <div className="w-full h-[180px] bg-slate-100 relative overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-grow items-start justify-between">
                  <div className="w-full">
                    <span className="px-[10px] py-[3px] rounded-full text-[11px] font-semibold text-[#A014E2] bg-[#A014E2]/10">
                      {blog.category}
                    </span>
                    <h3 className="font-sans font-bold text-[18px] leading-[24px] text-[#0E111B] mt-3 line-clamp-2 group-hover:text-[#A014E2] transition-colors duration-200">
                      {blog.title}
                    </h3>
                    <p className="font-sans text-[14px] leading-[20px] text-[#5F636F] mt-2 line-clamp-2">
                      {blog.desc}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        <AnimatePresence>
          {filteredBlogs.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 text-[#5F636F]"
            >
              No articles found matching your criteria.
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
