import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Home, FolderGit2, Code2, Mail } from "lucide-react";

const TABS = [
  { id: "home", label: "Home", icon: Home },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function MobileTabBar({ theme }) {
  const isDark = theme === "dark";
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      for (let i = TABS.length - 1; i >= 0; i--) {
        const el = document.getElementById(TABS[i].id);
        if (el && window.scrollY >= el.offsetTop - 140) {
          setActive(TABS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav
      aria-label="Mobile section navigation"
      className={`lg:hidden fixed bottom-0 inset-x-0 z-40 safe-bottom ${
        isDark
          ? "bg-[#0D1117]/95 backdrop-blur-md border-t border-white/10"
          : "bg-white/95 backdrop-blur-md border-t border-slate-200"
      }`}
    >
      <ul className="flex items-stretch justify-around px-2">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <li key={id} className="flex-1">
              <button
                onClick={() => go(id)}
                aria-current={isActive ? "page" : undefined}
                className={`relative w-full flex flex-col items-center gap-1 pt-2.5 pb-1.5 transition-colors no-select ${
                  isActive
                    ? "text-blue-500"
                    : isDark
                    ? "text-slate-500 hover:text-slate-300"
                    : "text-slate-500 hover:text-slate-700"
                }`}
                aria-label={`Scroll to ${label}`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[11px] font-medium leading-none">{label}</span>
                {isActive && (
                  <motion.span
                    layoutId="mobile-tab-indicator"
                    className="absolute top-0 h-0.5 w-8 rounded-full bg-blue-500"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}