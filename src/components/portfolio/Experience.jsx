import React from "react";
import { motion } from "framer-motion";
import { Briefcase, FlaskConical, Users, Code2 } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } })
};

const typeConfig = {
  Internship: { icon: Briefcase, color: "text-orange-400", bg: "bg-orange-500/10", bgLight: "bg-orange-50", dotColor: "bg-orange-400" },
  Research: { icon: FlaskConical, color: "text-blue-400", bg: "bg-blue-500/10", bgLight: "bg-blue-50", dotColor: "bg-blue-400" },
  "Full-time": { icon: Code2, color: "text-green-400", bg: "bg-green-500/10", bgLight: "bg-green-50", dotColor: "bg-green-400" },
  Community: { icon: Users, color: "text-violet-400", bg: "bg-violet-500/10", bgLight: "bg-violet-50", dotColor: "bg-violet-400" },
};

export default function Experience({ theme }) {
  const isDark = theme === "dark";

  return (
    <section id="experience" className={`py-24 ${isDark ? "bg-[#000319]" : "bg-slate-50"}`} aria-labelledby="experience-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
          <p className={`text-sm font-mono font-medium uppercase tracking-widest mb-3 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Experience</p>
          <h2 id="experience-heading" className={`text-3xl sm:text-4xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
            Where I've <span className="gradient-text">contributed</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className={`absolute left-5 top-0 bottom-0 w-px ${isDark ? "bg-white/10" : "bg-slate-200"}`} aria-hidden="true" />

          <div className="space-y-8">
            {EXPERIENCE.map((exp, i) => {
              const cfg = typeConfig[exp.type] || typeConfig["Community"];
              const Icon = cfg.icon;
              return (
                <motion.div
                  key={exp.id}
                  variants={fadeUp} initial="hidden" whileInView="visible" custom={i} viewport={{ once: true }}
                  className="relative pl-16"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-0 w-10 h-10 rounded-xl flex items-center justify-center ${isDark ? cfg.bg : cfg.bgLight} border ${isDark ? "border-white/10" : "border-slate-200"}`}>
                    <Icon size={18} className={cfg.color} />
                  </div>

                  <div className={`rounded-2xl p-6 ${isDark ? "bg-[#10132A] border border-white/[0.06]" : "bg-white border border-slate-200 shadow-sm"}`}>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className={`font-bold text-base ${isDark ? "text-white" : "text-slate-900"}`}>{exp.role}</h3>
                        <p className={`font-medium text-sm ${isDark ? "text-blue-400" : "text-blue-600"}`}>{exp.company}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className={`text-xs font-mono px-2.5 py-1 rounded-lg ${isDark ? "bg-white/5 text-slate-400" : "bg-slate-100 text-slate-500"}`}>
                          {exp.period}
                        </span>
                        {exp.location && (
                          <span className={`text-xs ${isDark ? "text-slate-500" : "text-slate-400"}`}>{exp.location}</span>
                        )}
                      </div>
                    </div>

                    <ul className="space-y-1.5">
                      {exp.responsibilities.map((r, j) => (
                        <li key={j} className={`flex items-start gap-2 text-sm ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2 ${cfg.dotColor}`} aria-hidden="true" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}