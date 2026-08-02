import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, MapPin, Award, Calendar } from "lucide-react";
import { EDUCATION } from "@/data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } })
};

export default function Education({ theme }) {
  const isDark = theme === "dark";
  const primary = EDUCATION.filter(e => e.priority === "primary");
  const secondary = EDUCATION.filter(e => e.priority === "secondary");

  return (
    <section id="education" className={`py-20 sm:py-24 ${isDark ? "bg-[#0D1117]" : "bg-white"}`} aria-labelledby="education-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
          <p className={`text-sm font-mono font-medium uppercase tracking-widest mb-3 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Education</p>
          <h2 id="education-heading" className={`text-2xl sm:text-3xl lg:text-4xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
            Dual-track <span className="gradient-text">academic journey</span>
          </h2>
          <p className={`text-sm sm:text-base mt-4 max-w-2xl ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}>
            Currently studying Computer Science and Data Science in parallel — building practical skills across both disciplines.
          </p>
        </motion.div>

        {/* Primary education — universities (equal-height) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6 items-stretch">
          {primary.map((edu, i) => (
            <motion.div
              key={edu.id}
              variants={fadeUp} initial="hidden" whileInView="visible" custom={i} viewport={{ once: true }}
              className={`group relative rounded-2xl p-6 sm:p-7 overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1 ${
                isDark
                  ? "bg-[#10132A] border border-blue-500/15 hover:border-blue-500/30"
                  : "bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-200 hover:shadow-md"
              }`}
            >
              {/* Background accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl ${isDark ? "bg-blue-600/10" : "bg-blue-200/40"} group-hover:bg-blue-600/20 transition-all duration-500`} aria-hidden="true" />
              <div className="relative flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${isDark ? "bg-blue-500/15" : "bg-blue-100"}`}>
                    <GraduationCap size={24} className="text-blue-400" />
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium flex-shrink-0 ${isDark ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-green-100 text-green-700 border border-green-200"}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
                    Enrolled
                  </span>
                </div>
                <p className={`text-xs font-mono uppercase tracking-widest mb-2 flex items-center gap-1.5 ${isDark ? "text-blue-400" : "text-blue-600"}`}>
                  <Calendar size={12} className="opacity-70 flex-shrink-0" />
                  <span>{edu.period}</span>
                  {edu.stage && <span className={`ml-1 normal-case tracking-normal ${isDark ? "text-slate-500" : "text-slate-400"}`}>({edu.stage})</span>}
                </p>
                <h3 className={`font-bold text-base lg:text-lg leading-tight mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>{edu.institution}</h3>
                <p className={`text-sm leading-relaxed mb-3 ${isDark ? "text-slate-300" : "text-slate-700"}`}>{edu.degree}</p>
                {edu.location && (
                  <p className={`flex items-center gap-1.5 text-xs mb-5 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                    <MapPin size={12} className="opacity-70 flex-shrink-0" /> {edu.location}
                  </p>
                )}
                {/* CGPA badge at bottom */}
                {edu.cgpa && (
                  <div className="mt-auto">
                    <div className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold ${isDark ? "bg-blue-500/10 text-blue-300 border border-blue-500/20" : "bg-blue-100 text-blue-700 border border-blue-200"}`}>
                      <Award size={14} className="opacity-80 flex-shrink-0" />
                      <span className="font-mono">CGPA: {edu.cgpa}</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Secondary education — schools (equal-height) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
          {secondary.map((edu, i) => (
            <motion.div
              key={edu.id}
              variants={fadeUp} initial="hidden" whileInView="visible" custom={i + 2} viewport={{ once: true }}
              className={`rounded-2xl p-5 sm:p-6 flex flex-col h-full ${isDark ? "bg-[#10132A] border border-white/[0.06]" : "bg-white border border-slate-200 shadow-sm"}`}
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${isDark ? "bg-slate-700/50" : "bg-slate-100"}`}>
                  <BookOpen size={18} className={isDark ? "text-slate-400" : "text-slate-500"} />
                </div>
                <p className={`text-xs font-mono uppercase tracking-widest flex items-center gap-1.5 ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                  <Calendar size={12} className="opacity-70 flex-shrink-0" /> {edu.period}
                </p>
              </div>
              <h3 className={`font-semibold text-base mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>{edu.institution}</h3>
              <p className={`text-sm mb-4 ${isDark ? "text-slate-400" : "text-slate-600"}`}>{edu.degree}</p>
              {edu.score && (
                <div className="mt-auto">
                  <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold ${isDark ? "bg-blue-500/10 text-blue-300 border border-blue-500/20" : "bg-blue-50 text-blue-700 border border-blue-200"}`}>
                    <Award size={13} className="opacity-80 flex-shrink-0" />
                    Score: {edu.score}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}