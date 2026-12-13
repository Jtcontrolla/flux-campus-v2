"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_STORAGE_KEY } from "./themeScript";

function subscribe(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getTheme = () => document.documentElement.getAttribute("data-theme") || "light";
const getServerTheme = () => null;

export function applyTheme(theme, persist = true) {
  const root = document.documentElement;
  root.classList.add("theme-transition");
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {}
  }
  const meta = document.querySelector('meta[name="theme-color"][data-dynamic]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#07050d" : "#f5f3fb");
  window.setTimeout(() => root.classList.remove("theme-transition"), 500);
}

export default function ThemeToggle({ className = "" }) {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const [spin, setSpin] = useState(0);

  // Follow OS changes until the visitor makes an explicit choice.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => {
      let saved = null;
      try {
        saved = localStorage.getItem(THEME_STORAGE_KEY);
      } catch {}
      if (!saved) applyTheme(e.matches ? "dark" : "light", false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => {
        setSpin((s) => s + 1);
        applyTheme(isDark ? "light" : "dark");
      }}
      aria-label={theme ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle color theme"}
      aria-pressed={theme ? isDark : undefined}
      className={`relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[var(--glass-border)] bg-[var(--glass)] text-ink transition-colors hover:border-brand ${className}`}
    >
      <span
        className="relative block h-[18px] w-[18px] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
        style={{ transform: `rotate(${spin * 180}deg)` }}
      >
        <Sun
          aria-hidden="true"
          size={18}
          className={`absolute inset-0 transition-all duration-500 ${isDark ? "scale-50 opacity-0" : "scale-100 opacity-100"}`}
        />
        <Moon
          aria-hidden="true"
          size={18}
          className={`absolute inset-0 transition-all duration-500 ${isDark ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
        />
      </span>
    </button>
  );
}
