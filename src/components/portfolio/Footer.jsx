import React from "react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, Heart, ArrowUp, ShieldCheck } from "lucide-react";
import { PERSONAL } from "@/data/portfolioData";

export default function Footer({ theme }) {
  const isDark = theme === "dark";
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className={`py-10 border-t safe-bottom ${isDark ? "bg-[#000319] border-white/5" : "bg-slate-50 border-slate-200"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Branding — clickable to scroll top */}
          <div>
            <button onClick={scrollTop} className="font-bold text-lg gradient-text hover:opacity-80 transition-opacity no-select" aria-label="Back to top">
              Harsh Gupta
            </button>
            <p className={`text-xs mt-0.5 ${isDark ? "text-slate-500" : "text-slate-400"}`}>Full-Stack Developer & AI/ML Enthusiast</p>
          </div>

          {/* Social + admin access */}
          <div className="flex items-center gap-3">
            <Link
              to="/admin"
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${isDark ? "text-slate-500 hover:text-white hover:bg-white/5" : "text-slate-400 hover:text-slate-900 hover:bg-slate-100"}`}
            >
              <ShieldCheck size={14} /> Admin
            </Link>
            <span className={`hidden sm:block h-6 w-px ${isDark ? "bg-white/10" : "bg-slate-200"}`} aria-hidden="true" />
            <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer"
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 no-select ${isDark ? "text-slate-500 hover:text-white hover:bg-white/5" : "text-slate-400 hover:text-slate-900 hover:bg-slate-100"}`}
              aria-label="GitHub profile">
              <Github size={18} />
            </a>
            <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer"
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 no-select ${isDark ? "text-slate-500 hover:text-blue-400 hover:bg-blue-500/5" : "text-slate-400 hover:text-blue-700 hover:bg-blue-50"}`}
              aria-label="LinkedIn profile">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${PERSONAL.email}`}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 no-select ${isDark ? "text-slate-500 hover:text-white hover:bg-white/5" : "text-slate-400 hover:text-slate-900 hover:bg-slate-100"}`}
              aria-label="Send email">
              <Mail size={18} />
            </a>
            <button
              onClick={scrollTop}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 no-select ${isDark ? "text-slate-500 hover:text-blue-400 hover:bg-blue-500/5" : "text-slate-400 hover:text-slate-900 hover:bg-slate-100"}`}
              aria-label="Back to top">
              <ArrowUp size={18} />
            </button>
          </div>

          {/* Copyright */}
          <p className={`text-xs flex items-center gap-1 ${isDark ? "text-slate-600" : "text-slate-400"}`}>
            Built with <Heart size={11} className="text-red-400" fill="currentColor" /> by Harsh Gupta · 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
