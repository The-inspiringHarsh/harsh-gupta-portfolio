import React, { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap, Code2, Users, MapPin, Mail, Copy, CheckCheck, ExternalLink } from "lucide-react";
import { PERSONAL } from "@/data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } })
};

function LocationGlobe({ isDark }) {
  return (
    <div className="relative flex items-center justify-center h-28 w-full" aria-label="Location: Chennai, India">
      <svg viewBox="0 0 200 200" className="w-24 h-24 opacity-80" aria-hidden="true">
        <defs>
          <radialGradient id="globe-grad" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.15" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="80" fill="url(#globe-grad)" stroke="#3B82F6" strokeWidth="0.5" strokeOpacity="0.4" />
        <ellipse cx="100" cy="100" rx="80" ry="30" fill="none" stroke="#3B82F6" strokeWidth="0.5" strokeOpacity="0.3" />
        <ellipse cx="100" cy="100" rx="55" ry="80" fill="none" stroke="#3B82F6" strokeWidth="0.5" strokeOpacity="0.3" />
        <ellipse cx="100" cy="100" rx="30" ry="80" fill="none" stroke="#3B82F6" strokeWidth="0.5" strokeOpacity="0.2" />
        <line x1="20" y1="100" x2="180" y2="100" stroke="#3B82F6" strokeWidth="0.5" strokeOpacity="0.3" />
        <line x1="100" y1="20" x2="100" y2="180" stroke="#3B82F6" strokeWidth="0.5" strokeOpacity="0.3" />
        {/* Chennai marker */}
        <circle cx="118" cy="118" r="5" fill="#3B82F6" opacity="0.9" />
        <circle cx="118" cy="118" r="9" fill="#3B82F6" opacity="0.25" />
        <circle cx="118" cy="118" r="13" fill="#3B82F6" opacity="0.1" />
      </svg>
      <div className="absolute bottom-0 text-xs text-blue-400 font-mono text-center">Chennai, India</div>
    </div>
  );
}

export default function About({ theme }) {
  const [copied, setCopied] = useState(false);
  const isDark = theme === "dark";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback: do nothing
    }
  };

  const cardBase = isDark
    ? "bg-[#10132A] border border-white/[0.06] rounded-2xl p-6 card-border"
    : "bg-white border border-slate-200 rounded-2xl p-6 shadow-sm";

  return (
    <section id="about" className={`py-24 ${isDark ? "bg-[#000319]" : "bg-slate-50"}`} aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <p className={`text-sm font-mono font-medium uppercase tracking-widest mb-3 ${isDark ? "text-blue-400" : "text-blue-600"}`}>About</p>
          <h2 id="about-heading" className={`text-3xl sm:text-4xl font-bold mb-6 ${isDark ? "text-white" : "text-slate-900"}`}>
            Building at the <span className="gradient-text">intersection</span> of CS & Data
          </h2>
          <p className={`text-base leading-relaxed max-w-2xl mb-12 ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}>
            {PERSONAL.bio}
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Dual degree — spans 2 cols on lg */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" custom={0} viewport={{ once: true }}
            className={`${cardBase} lg:col-span-2`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${isDark ? "bg-blue-500/10" : "bg-blue-50"}`}>
              <GraduationCap size={20} className="text-blue-400" />
            </div>
            <h3 className={`font-semibold text-base mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>Learning across Computer Science and Data Science</h3>
            <p className={`text-sm leading-relaxed ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}>
              B.Tech in Computer Science and Engineering at <strong className={isDark ? "text-white" : "text-slate-900"}>VIT Chennai</strong> and BS in Data Science and Applications at <strong className={isDark ? "text-white" : "text-slate-900"}>IIT Madras</strong>.
            </p>
            <div className="flex gap-3 mt-4 flex-wrap">
              <span className={`px-3 py-1.5 rounded-lg text-xs font-mono ${isDark ? "bg-blue-500/10 text-blue-300 border border-blue-500/20" : "bg-blue-50 text-blue-700 border border-blue-200"}`}>VIT Chennai · CSE</span>
              <span className={`px-3 py-1.5 rounded-lg text-xs font-mono ${isDark ? "bg-violet-500/10 text-violet-300 border border-violet-500/20" : "bg-violet-50 text-violet-700 border border-violet-200"}`}>IIT Madras · Data Science</span>
            </div>
          </motion.div>

          {/* Location */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" custom={1} viewport={{ once: true }}
            className={`${cardBase}`}
          >
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={16} className="text-blue-400" />
              <h3 className={`font-semibold text-sm ${isDark ? "text-white" : "text-slate-900"}`}>Based in Chennai, open to opportunities</h3>
            </div>
            <LocationGlobe isDark={isDark} />
          </motion.div>

          {/* Technical focus */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" custom={2} viewport={{ once: true }}
            className={`${cardBase}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${isDark ? "bg-violet-500/10" : "bg-violet-50"}`}>
              <Code2 size={20} className="text-violet-400" />
            </div>
            <h3 className={`font-semibold text-base mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>Building intelligent full-stack applications</h3>
            <p className={`text-sm leading-relaxed ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}>
              Combining web development, data analytics and computer vision to solve practical problems.
            </p>
          </motion.div>

          {/* Collaboration */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" custom={3} viewport={{ once: true }}
            className={`${cardBase}`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${isDark ? "bg-green-500/10" : "bg-green-50"}`}>
              <Users size={20} className="text-green-400" />
            </div>
            <h3 className={`font-semibold text-base mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>Building through practical collaboration</h3>
            <p className={`text-sm leading-relaxed ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}>
              Translating requirements into usable interfaces, backend workflows, APIs and data-driven features.
            </p>
          </motion.div>

          {/* Contact card */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" custom={4} viewport={{ once: true }}
            className={`${cardBase} flex flex-col justify-between`}
          >
            <div>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${isDark ? "bg-pink-500/10" : "bg-pink-50"}`}>
                <Mail size={20} className="text-pink-400" />
              </div>
              <h3 className={`font-semibold text-base mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>Have an opportunity or project in mind?</h3>
              <p className={`text-xs mb-4 ${isDark ? "text-[#94A3B8]" : "text-slate-500"}`}>{PERSONAL.email}</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={copyEmail}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  copied
                    ? "bg-green-500/10 text-green-400 border border-green-500/20"
                    : isDark
                    ? "bg-blue-500/10 text-blue-300 border border-blue-500/20 hover:bg-blue-500/20"
                    : "bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100"
                }`}
                aria-live="polite"
              >
                {copied ? <CheckCheck size={13} /> : <Copy size={13} />}
                {copied ? "Copied!" : "Copy Email"}
              </button>
              <a
                href={`mailto:${PERSONAL.email}`}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  isDark ? "bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10" : "bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                <ExternalLink size={13} /> Contact Me
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}