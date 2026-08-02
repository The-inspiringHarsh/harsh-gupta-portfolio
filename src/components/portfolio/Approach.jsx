import React from "react";
import { motion } from "framer-motion";
import { Search, Settings, BarChart2 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.5 } })
};

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Understand the problem",
    description: "I begin by identifying users, requirements, constraints and the practical problem the product needs to solve.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    bgLight: "bg-blue-50",
    border: "border-blue-500/20",
    borderLight: "border-blue-200",
  },
  {
    icon: Settings,
    number: "02",
    title: "Design and build",
    description: "I plan the interface and system structure, build reusable frontend and backend components, and connect APIs and databases.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    bgLight: "bg-violet-50",
    border: "border-violet-500/20",
    borderLight: "border-violet-200",
  },
  {
    icon: BarChart2,
    number: "03",
    title: "Test and improve",
    description: "I validate functionality, investigate failures, analyse results and improve usability, maintainability and performance.",
    color: "text-green-400",
    bg: "bg-green-500/10",
    bgLight: "bg-green-50",
    border: "border-green-500/20",
    borderLight: "border-green-200",
  },
];

export default function Approach({ theme }) {
  const isDark = theme === "dark";

  return (
    <section className={`py-24 ${isDark ? "bg-[#0D1117]" : "bg-white"}`} aria-labelledby="approach-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
          <p className={`text-sm font-mono font-medium uppercase tracking-widest mb-3 ${isDark ? "text-blue-400" : "text-blue-600"}`}>My Approach</p>
          <h2 id="approach-heading" className={`text-3xl sm:text-4xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
            How I <span className="gradient-text">work</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                variants={fadeUp} initial="hidden" whileInView="visible" custom={i} viewport={{ once: true }}
                className={`group rounded-2xl p-6 border flex flex-col h-full transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? `bg-[#10132A] ${step.border} hover:border-opacity-40`
                    : `bg-white ${step.borderLight} shadow-sm hover:shadow-md`
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 ${isDark ? step.bg : step.bgLight}`}>
                  <Icon size={22} className={step.color} />
                </div>
                <p className={`text-3xl font-black mb-2 ${isDark ? "text-white/10" : "text-slate-100"}`}>{step.number}</p>
                <h3 className={`font-bold text-base mb-3 ${isDark ? "text-white" : "text-slate-900"}`}>{step.title}</h3>
                <p className={`text-sm leading-relaxed flex-1 ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}>{step.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}