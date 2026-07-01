"use client";

import React, { useState, useEffect } from "react";
import { Search, ArrowRight, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Custom Pagination Control
  const ITEMS_PER_PAGE = 6;
  const [currentPage, setCurrentPage] = useState(1);

  const categories = [
    "All",
    "AI",
    "Design",
    "Development",
    "Branding",
    "Marketing",
  ];

  // 15 REAL/DUMMY MEDIUM ARTICLES DATAPOOL
  const blogsData = [
    {
      id: 1,
      title: "Why Most Products Fail After Launch",
      category: "Marketing",
      desc: "Great code cannot save a product nobody wants to pay for. Learn why most post-launch shipwrecks happen due to poor positioning and weak distribution channels.",
      image:
        "https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/why-most-products-fail-after-launch-e57d218569f6",
    },
    {
      id: 2,
      title: "MOST AGENCIES DELIVER WHAT YOU ASK, NOT WHAT YOU NEED",
      category: "Branding",
      desc: "Why blindly following orders is killing your ROI. Discover the crucial difference between standard execution and strategic partnership that drives real business scale.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/most-agencies-deliver-what-you-ask-not-what-you-need-9e93525773e4",
    },
    {
      id: 3,
      title:
        "Disadvantages of Choosing the Wrong Tech Stack.(A Startup Tech Stack Guide for 2026)",
      category: "Development",
      desc: "From massive technical debt to scaling bottlenecks: the hidden engineering traps that break startup products before they even hit product-market fit.",
      image:
        "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/disadvantages-of-choosing-the-wrong-tech-stack-a-startup-tech-stack-guide-for-2026-9ff4337cb777",
    },
    {
      id: 4,
      title:
        "5 Impactful Ways Tech Can Improve Rural and Underserved Communities.",
      category: "Development",
      desc: "How decentralized tech tools empower remote areas through smart farming, financial inclusion, and borderless digital education opportunities.",
      image:
        "https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/5-impactful-ways-tech-can-improve-rural-and-underserved-communities-2dec5791ac11",
    },
    {
      id: 5,
      title:
        "The Most Expensive Product Mistake Isn’t What You Build , It’s What You Ignore",
      category: "Design",
      desc: "Why ignoring user friction and silent churn is costlier than a failed feature. How hidden usability gaps drain metrics while you focus on the wrong roadmap.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/the-most-expensive-product-mistake-isnt-what-you-build-it-s-what-you-ignore-7d0452767d50",
    },
    {
      id: 6,
      title: "Why Most Business Websites Are Just Expensive Brochures",
      category: "Marketing",
      desc: "Stop treating your web presence like a digital flyer. The truth about why your site isn't capturing leads, and the quick fixes that change it instantly.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/why-most-business-websites-are-just-expensive-brochures-a50e5d5e2b3c",
    },
    {
      id: 7,
      title:
        "WHY YOUR BUSINESS IS INVISIBLE ONLINE (AND INSTAGRAM ISN’T THE FIX)",
      category: "Branding",
      desc: "Likes don't equal leads. The harsh truth about why your target audience can't find your business when they are actually ready to buy, and how to fix it.",
      image:
        "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/why-your-business-is-invisible-online-and-instagram-isnt-the-fix-f2d5069fcbfc",
    },
    {
      id: 8,
      title: "You Didn’t Build a Product. You Built a Demo.",
      category: "Development",
      desc: "The brutal truth about the gap between a flashy presentation and a production-ready codebase. Why edge cases, scale, and security are what make a product real.",
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/you-didnt-build-a-product-you-built-a-demo-63fe1234d564",
    },
    {
      id: 9,
      title: "Your App isn’t Failing, Your Execution Is",
      category: "Marketing",
      desc: "Great code and a brilliant idea mean nothing without flawless delivery. Why poor distribution pipelines and weak product loops kill tech products faster than bugs.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/your-app-isnt-failing-your-execution-is-d3a166bcb200",
    },
    {
      id: 10,
      title:
        "Security best practices every B2B product should implement early.",
      category: "Development",
      desc: "Why weak security loops derail mid-market enterprise deals. Learn how early implementation of RBAC, SOC 2 alignment, and strict audit logs secures your sales pipeline",
      image:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/security-best-practices-every-b2b-product-should-implement-early-605df1c191fb",
    },
    {
      id: 11,
      title: "Lessons From Failed Product Launches: What The Metrics Reveal",
      category: "Marketing",
      desc: "Stop guessing why your product flopped. Learn how to audit cold, hard analytics to pinpoint exactly where your conversion funnel broke and why users walked away.",
      image:
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/lessons-from-failed-product-launches-what-the-metrics-reveal-6b05b6c0a73f",
    },
    {
      id: 12,
      title:
        "How AI and Machine Learning Improve User Experience in SaaS Products",
      category: "AI",
      desc: "How intelligent automation removes manual workflows and cognitive overload, transforming complex multi-step enterprise tasks into seamless, invisible micro-interactions.",
      image:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/how-ai-and-machine-learning-improve-user-experience-in-saas-products-e923feec32fc",
    },
    {
      id: 13,
      title: "How to Plan an App Architecture That Grows With Your Users",
      category: "Development",
      desc: "From monolithic bottlenecks to clean modular microservices. Learn how to design decouplable database schemas and load-balanced layers that handle millions of requests.",
      image:
        "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/how-to-plan-an-app-architecture-that-grows-with-your-users-6c58b128209c",
    },
    {
      id: 14,
      title: "How to Identify Features Users Actually Want Before Building",
      category: "Design",
      desc: "Don't build based on what users say; build based on what they do. The step-by-step framework for uncovering actual intent and avoiding bloated product roadmaps.",
      image:
        "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/how-to-identify-features-users-actually-want-before-building-b2a92dd3f6aa",
    },
    {
      id: 15,
      title: "How Agencies Can Add Value Beyond Just Execution",
      category: "Branding",
      desc: "Moving past simple briefs and tactical delivery. The essential playbook for bringing market intelligence and business strategy to the table before your clients ask for it.",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop",
      url: "https://medium.com/@fluxcreativetech/how-agencies-can-add-value-beyond-just-execution-b9bd41c502a5",
    },
  ];

  // Reset page to 1 whenever filters or search change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, searchQuery]);

  const filteredBlogs = blogsData.filter((blog) => {
    const matchesCategory =
      activeCategory === "All" || blog.category === activeCategory;
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Calculate strict chunk/slice indexes for the selected page
  const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
  const currentBlogsChunk = filteredBlogs.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );

  const totalPages = Math.ceil(filteredBlogs.length / ITEMS_PER_PAGE);

  return (
    <div className="min-h-screen bg-[#FAFAFC] text-[#0E111B] antialiased pb-24 selection:bg-[#A014E2]/10">
      {/* ================= HERO SECTION ================= */}
      <header className="max-w-[1216px] mx-auto pt-[72px] px-4 md:px-0">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-[#9d2bd2] mb-1">
            BLOG
          </span>
          <h1 className="font-sans font-bold text-[44px] md:text-[48px] leading-[1.1] tracking-[-1px] text-[#0E111B]">
            Insights for the <span className="text-[#A014E2]">AI era</span>
          </h1>
        </motion.div>

        {/* FEATURED BANNER CARD WITH SCREENSHOT BACKGROUND GRADIENT + ORIGINAL IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onClick={() => window.open(blogsData[11].url, "_blank")}
          className="w-full rounded-[24px] p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 bg-gradient-to-tr from-[#EDF2FD] via-[#F4EBFB] to-[#FCEEF9] border border-[#F0E5FA] shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group"
        >
          {/* Picture box keeping your exact image stream path */}
          <div className="w-full md:w-[540px] h-[240px] md:h-[280px] rounded-[18px] flex-shrink-0 relative overflow-hidden bg-[#F3F4F6]">
            <img
              src="/images/head.png"
              alt="Featured AI Graphical Model"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>

          <div className="flex-1 flex flex-col items-start">
            <span className="px-3 py-1 rounded-full text-[11px] font-semibold text-[#5F636F] bg-black/5 mb-3">
              Featured • AI
            </span>
            <h2 className="font-sans font-bold text-[28px] md:text-[32px] leading-[1.2] tracking-[-0.6px] text-[#0E111B]">
              How to learn AI in 2026
            </h2>
            <p className="font-sans text-[15px] md:text-[16px] leading-relaxed text-[#5F636F] mt-2 mb-6">
              An honest playbook for ambitious learners looking to master neural
              networks and LLMs from scratch.
            </p>
            <button className="px-6 h-[42px] rounded-full bg-white text-[13px] font-semibold text-[#0E111B] border border-[#E6E7EF] shadow-sm hover:border-[#A014E2] hover:text-[#A014E2] transition-colors flex items-center gap-2 active:scale-95">
              Read article{" "}
              <ArrowRight className="w-4 h-4 text-[#5F636F] group-hover:text-[#A014E2] transition-transform group-hover:translate-x-0.5" />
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

      {/* ================= GRID ARTICLES WITH CHUNK-BASED TRANSITIONS ================= */}
      <main className="max-w-[1216px] mx-auto mt-8 px-4 md:px-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage + activeCategory}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {currentBlogsChunk.map((blog) => (
              <motion.article
                key={blog.id}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="border border-[#E6E7EF] rounded-[24px] overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-[430px] group relative"
              >
                {/* Image Section */}
                <div className="w-full h-[180px] bg-[#F3F4F6] relative overflow-hidden flex-shrink-0">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                {/* Content Section */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide text-[#A014E2] bg-[#A014E2]/10 uppercase">
                      {blog.category}
                    </span>
                    <h3 className="font-sans font-bold text-[18px] leading-[1.3] text-[#0E111B] mt-3 line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="font-sans text-[13.5px] leading-relaxed text-[#5F636F] mt-2 line-clamp-2">
                      {blog.desc}
                    </p>
                  </div>

                  {/* READ ARTICLE BUTTON */}
                  <div className="pt-4 mt-auto">
                    <button
                      onClick={() => window.open(blog.url, "_blank")}
                      className="w-full h-[42px] border border-[#E6E7EF] rounded-full text-[13px] font-semibold text-[#0E111B] bg-white transition-all duration-300 hover:border-[#A014E2] hover:bg-[#A014E2] hover:text-white flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                      Read Full Article
                      <ArrowRight className="w-3.5 h-3.5 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* ================= THEME POWERED CONTROLLERS ================= */}
        {totalPages > 1 && (
          <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 mt-16">
            {/* Back Button */}
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`flex items-center justify-center gap-2 w-full sm:w-auto px-6 h-[46px] rounded-full border text-[13px] font-semibold transition-all duration-300 ${
                currentPage === 1
                  ? "border-[#E6E7EF] text-[#B5B8C4] cursor-not-allowed bg-gray-50/50"
                  : "border-[#A014E2] text-[#A014E2] bg-white hover:bg-[#A014E2]/5 active:scale-[0.97]"
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>

            {/* Current Status Indicator */}
            <span className="text-[13px] font-medium text-[#5F636F] bg-[#E6E7EF]/40 px-4 py-2 rounded-full border border-[#E6E7EF] text-center w-full sm:w-auto">
              Page{" "}
              <span className="font-bold text-[#A014E2]">{currentPage}</span> of{" "}
              {totalPages}
            </span>

            {/* Load More Button */}
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className={`flex items-center justify-center gap-2 w-full sm:w-auto px-7 h-[46px] rounded-full text-[13px] font-semibold transition-all duration-300 shadow-sm ${
                currentPage === totalPages
                  ? "border border-[#E6E7EF] bg-gray-50 text-[#B5B8C4] cursor-not-allowed"
                  : "bg-[#A014E2] text-white hover:bg-[#8b10c4] hover:shadow-md hover:shadow-[#A014E2]/10 active:scale-[0.97]"
              }`}
            >
              Load More
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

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
