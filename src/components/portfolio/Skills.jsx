import React from "react";
import { motion } from "framer-motion";
import { SKILLS } from "@/data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } })
};

const categoryColors = {
  "Programming": { bg: "bg-blue-500/10", text: "text-blue-300", border: "border-blue-500/20", dot: "bg-blue-400" },
  "Frontend": { bg: "bg-violet-500/10", text: "text-violet-300", border: "border-violet-500/20", dot: "bg-violet-400" },
  "Backend": { bg: "bg-green-500/10", text: "text-green-300", border: "border-green-500/20", dot: "bg-green-400" },
  "Databases": { bg: "bg-orange-500/10", text: "text-orange-300", border: "border-orange-500/20", dot: "bg-orange-400" },
  "AI, ML & Data": { bg: "bg-pink-500/10", text: "text-pink-300", border: "border-pink-500/20", dot: "bg-pink-400" },
  "Cloud & DevOps": { bg: "bg-cyan-500/10", text: "text-cyan-300", border: "border-cyan-500/20", dot: "bg-cyan-400" },
};

const categoryColorsLight = {
  "Programming": { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200", dot: "bg-blue-500" },
  "Frontend": { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200", dot: "bg-violet-500" },
  "Backend": { bg: "bg-green-50", text: "text-green-700", border: "border-green-200", dot: "bg-green-500" },
  "Databases": { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200", dot: "bg-orange-500" },
  "AI, ML & Data": { bg: "bg-pink-50", text: "text-pink-700", border: "border-pink-200", dot: "bg-pink-500" },
  "Cloud & DevOps": { bg: "bg-cyan-50", text: "text-cyan-700", border: "border-cyan-200", dot: "bg-cyan-500" },
};

export default function Skills({ theme }) {
  const isDark = theme === "dark";
  const colors = isDark ? categoryColors : categoryColorsLight;

  return (
    <section id="skills" className={`py-24 ${isDark ? "bg-[#0D1117]" : "bg-white"}`} aria-labelledby="skills-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
          <p className={`text-sm font-mono font-medium uppercase tracking-widest mb-3 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Skills</p>
          <h2 id="skills-heading" className={`text-3xl sm:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>
            Technologies I work <span className="gradient-text">with</span>
          </h2>
          <p className={`text-sm max-w-xl ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}>
            Skills applied across real projects. Labels reflect actual usage — not self-assessed expertise ratings.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(SKILLS).map(([category, skills], catIdx) => {
            const c = colors[category] || colors["Programming"];
            return (
              <motion.div
                key={category}
                variants={fadeUp} initial="hidden" whileInView="visible" custom={catIdx} viewport={{ once: true }}
                className={`rounded-2xl p-6 flex flex-col h-full ${isDark ? "bg-[#10132A] border border-white/[0.06]" : "bg-white border border-slate-200 shadow-sm"}`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className={`w-2.5 h-2.5 rounded-full ${c.dot}`} aria-hidden="true" />
                  <h3 className={`font-bold text-sm ${isDark ? "text-white" : "text-slate-900"}`}>{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2 flex-1 content-start">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono border ${c.bg} ${c.text} ${c.border} transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Skill level note */}
        <motion.div
          variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className={`mt-8 flex flex-wrap gap-4 items-center justify-center text-xs font-mono ${isDark ? "text-slate-500" : "text-slate-400"}`}
        >
          <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400" />Applied in projects</span>
          <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-400" />Familiar</span>
          <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-violet-400" />Currently learning</span>
        </motion.div>
      </div>
    </section>
  );
}
