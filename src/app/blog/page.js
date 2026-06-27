"use client";

import React, { useState } from "react";
import { Search, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    "All",
    "AI",
    "Design",
    "Development",
    "Branding",
    "Marketing",
  ];

  // REAL MEDIUM LINKS APPLIED LINEWISE
  const blogsData = [
    {
      id: 1,
      title: "How to learn AI in 2026",
      category: "AI",
      desc: "An honest playbook for ambitious learners looking to master neural networks and LLMs.",
      image:
        "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/write-a-catalyst/how-i-would-learn-ai-from-scratch-in-2026-4b5e2f5c6039",
    },
    {
      id: 2,
      title: "The New Portfolio Playbook for Modern Designers",
      category: "Design",
      desc: "What product design hiring managers really look for now. Case studies, metrics, and visual storytelling.",
      image:
        "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@brevoo/3-modern-templates-for-a-designers-portfolio-0ab0b57dfbc2",
    },
    {
      id: 3,
      title: "Shipping Your First SaaS Product as a Junior Dev",
      category: "Development",
      desc: "Lessons from building in public, scaling databases efficiently, and optimizing Next.js deployment layers.",
      image:
        "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@cryptheavytt/how-to-get-your-first-100-users-for-an-ai-saas-6ba83a043976",
    },
    {
      id: 4,
      title: "Brand Creation & Visual Language Systems",
      category: "Branding",
      desc: "How to connect with your target audience through honesty, emotional design triggers, and memorable identities.",
      image:
        "https://images.unsplash.com/photo-1626544827763-d516dce335e2?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@mazeguru_ai/how-lighting-turns-ai-generated-brand-visuals-into-a-repeatable-creative-system-4c98d6055325",
    },
    {
      id: 5,
      title: "10 Creative Ways to Use Flux Infrastructure for Marketing",
      category: "Marketing",
      desc: "Practical scrappy growth tactics, programmatic SEO, and engineering custom typographic arts at scale.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/illumination-curated/10-creative-ways-to-use-chatgpt-search-the-web-feature-7f145c5cfa30",
    },
    {
      id: 6,
      title: "Scaling Visual Creativity: From Complex Prompt to Pixel",
      category: "AI",
      desc: "Exploring high-fidelity infrastructures, prompt accuracy, and how design agencies reduce delivery timelines.",
      image:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
      url: "https://medium.com/@vimal-dwarampudi/beyond-ai-agents-designing-agentic-ai-with-memory-context-and-collaboration-1769616ba550",
    },
    {
      id: 7,
      title: "Bridging the Gap Between Concept and Execution",
      category: "Design",
      desc: "Tackling intricate UI/UX problems with clean layout architecture and structured modern typography workflows.",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/better-programming/gpt-engineer-bridging-the-gap-between-concept-and-execution-fbb8d6e852c6",
    },
    {
      id: 8,
      title: "Building Scalable Systems for Long-Term Growth",
      category: "Development",
      desc: "Why modern technical stacks rely heavily on structured API integration and automated redundancy load management.",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@stfalconcom/freight-management-solutions-vs-saas-why-custom-software-wins-long-term-e5fb8600ceaa",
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
    <div className="min-h-screen bg-[#FAFAFC] text-[#0E111B] antialiased pb-24 selection:bg-[#A014E2]/10">
      {/* ================= HERO SECTION (UNTOUCHED) ================= */}
      <header className="max-w-[1216px] mx-auto pt-[72px] px-4 md:px-0">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#A014E2] mb-1">
            BLOG
          </span>
          <h1 className="font-sans font-bold text-[44px] md:text-[48px] leading-[1.1] tracking-[-1px] text-[#0E111B]">
            Insights for the <span className="text-[#A014E2]">AI era</span>
          </h1>
        </motion.div>

        {/* FEATURED BANNER CARD */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onClick={() => window.open(blogsData[0].url, "_blank")}
          className="w-full border border-[#E6E7EF] rounded-[24px] p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 bg-white shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group"
        >
          <div className="w-full md:w-[540px] h-[240px] md:h-[280px] rounded-[18px] flex-shrink-0 relative overflow-hidden bg-[#F3F4F6]">
            <img
              src="/images/head.png"
              alt="Featured AI Graphical Model"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

          <div className="flex-1 flex flex-col items-start">
            <span className="px-3 py-1 rounded-full text-[12px] font-semibold text-[#A014E2] bg-[#A014E2]/10 mb-3">
              Featured • AI
            </span>
            <h2 className="font-sans font-bold text-[28px] md:text-[32px] leading-[1.2] tracking-[-0.6px] text-[#0E111B]">
              How to learn AI in 2026
            </h2>
            <p className="font-sans text-[15px] md:text-[16px] leading-relaxed text-[#5F636F] mt-3 mb-6">
              An honest playbook for ambitious learners looking to master neural
              networks and LLMs from scratch.
            </p>
            <button className="px-6 h-[46px] border border-[#E6E7EF] rounded-full bg-white text-[14px] font-medium text-[#0E111B] hover:bg-[#FAFAFC] group-hover:border-[#A014E2] transition-colors shadow-sm flex items-center gap-2">
              Read article{" "}
              <ExternalLink className="w-4 h-4 text-[#5F636F] group-hover:text-[#A014E2]" />
            </button>
          </div>
        </motion.div>
      </header>

      {/* ================= FILTERS & SEARCH ================= */}
      <nav className="max-w-[1216px] mx-auto mt-14 px-4 md:px-0 flex flex-col-reverse md:flex-row items-center justify-between gap-5">
        <div className="relative w-full md:w-[320px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5F636F] w-4 h-4" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-[44px] pl-11 pr-4 border border-[#E6E7EF] rounded-full text-[14px] focus:outline-none focus:border-[#A014E2] transition-colors bg-white shadow-sm"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 no-scrollbar">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`h-[38px] px-5 rounded-full text-[13px] font-medium transition-all whitespace-nowrap ${
                activeCategory === category
                  ? "bg-[#A014E2] text-white shadow-sm font-semibold"
                  : "border border-[#E6E7EF] text-[#5F636F] bg-white hover:bg-[#FAFAFC] hover:text-[#0E111B]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </nav>

      {/* ================= GRID ARTICLES ================= */}
      <main className="max-w-[1216px] mx-auto mt-8 px-4 md:px-0">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredBlogs.map((blog) => (
              <motion.article
                layout
                key={blog.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                onClick={() => window.open(blog.url, "_blank")}
                className="border border-[#E6E7EF] rounded-[24px] overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-[400px] cursor-pointer group"
              >
                <div className="w-full h-[200px] bg-[#F3F4F6] relative overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide text-[#A014E2] bg-[#A014E2]/10 uppercase">
                      {blog.category}
                    </span>
                    <h3 className="font-sans font-bold text-[18px] leading-[1.3] text-[#0E111B] mt-3 line-clamp-2 group-hover:text-[#A014E2] transition-colors duration-200 flex items-start gap-1 justify-between">
                      {blog.title}
                      <ExternalLink className="w-4 h-4 text-transparent group-hover:text-[#A014E2] transition-colors flex-shrink-0 mt-0.5" />
                    </h3>
                    <p className="font-sans text-[13.5px] leading-relaxed text-[#5F636F] mt-2 line-clamp-2">
                      {blog.desc}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Fallback Empty State */}
        <AnimatePresence>
          {filteredBlogs.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="text-center py-20 flex flex-col items-center justify-center"
            >
              <div className="w-12 h-12 bg-[#F1F3F7] rounded-full flex items-center justify-center mb-4">
                <Search className="w-5 h-5 text-[#5F636F]" />
              </div>
              <h3 className="font-sans font-bold text-[18px] text-[#0E111B]">
                No articles found
              </h3>
              <p className="text-[14px] text-[#5F636F] mt-1 max-w-sm">
                Try adjusting your search or filter to find what you're looking
                for.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
