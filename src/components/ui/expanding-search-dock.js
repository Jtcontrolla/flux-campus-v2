"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";

const focusClasses =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2";

export function ExpandingSearchDock({
  value = "",
  onChange,
  onSearch,
  placeholder = "Search..."
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [query, setQuery] = useState(value);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  const updateQuery = (nextValue) => {
    setQuery(nextValue);
    onChange?.(nextValue);
  };

  const handleExpand = () => {
    setIsExpanded(true);
  };

  const handleCollapse = () => {
    setIsExpanded(false);
    updateQuery("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch?.(query);
  };

  const inputClasses =
    "h-12 flex-1 bg-transparent pr-4 text-sm text-[#111111] outline-none placeholder:text-[#9CA3AF] md:h-14 md:text-base";

  const shellClasses =
    "relative flex items-center gap-2 overflow-hidden rounded-full border border-[#E5E7EB] bg-white/80 shadow-sm backdrop-blur-md transition-colors duration-200 hover:border-[#D1D5DB] focus-within:border-[#8B5CF6] focus-within:ring-2 focus-within:ring-[#8B5CF6]/20";

  return (
    <>
      {/* Mobile: expanding dock */}
      <div className="relative md:hidden">
        <AnimatePresence mode="wait">
          {!isExpanded ? (
            <motion.button
              key="icon"
              type="button"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={handleExpand}
              aria-label="Open search"
              className={`flex h-12 w-12 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111111] shadow-sm transition-colors duration-200 hover:bg-[#F9FAFB] ${focusClasses}`}
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </motion.button>
          ) : (
            <motion.form
              key="input"
              initial={{ width: 48, opacity: 0 }}
              animate={{ width: "100%", opacity: 1 }}
              exit={{ width: 48, opacity: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30
              }}
              onSubmit={handleSubmit}
              className="relative w-full"
            >
              <motion.div
                initial={{ backdropFilter: "blur(0px)" }}
                animate={{ backdropFilter: "blur(12px)" }}
                className={shellClasses}
              >
                <div className="ml-4 shrink-0">
                  <Search className="h-4 w-4 text-[#9CA3AF]" aria-hidden="true" />
                </div>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => updateQuery(event.target.value)}
                  placeholder={placeholder}
                  autoFocus
                  className={inputClasses}
                />
                <motion.button
                  type="button"
                  onClick={handleCollapse}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Close search"
                  className={`mr-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111111] ${focusClasses}`}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              </motion.div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop: always-expanded full-width bar */}
      <form onSubmit={handleSubmit} className="relative hidden w-full md:block">
        <div className={shellClasses}>
          <div className="ml-5 shrink-0">
            <Search className="h-5 w-5 text-[#9CA3AF]" aria-hidden="true" />
          </div>
          <input
            type="search"
            value={query}
            onChange={(event) => updateQuery(event.target.value)}
            placeholder={placeholder}
            className={`${inputClasses} md:pr-5`}
          />
          {query ? (
            <button
              type="button"
              onClick={() => updateQuery("")}
              aria-label="Clear search"
              className={`mr-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111111] ${focusClasses}`}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </form>
    </>
  );
}
