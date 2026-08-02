import React from "react";
import { motion } from "framer-motion";
import { Globe, Server, Brain, BookOpen } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } })
};

const services = [
  {
    icon: Globe,
    title: "Full-Stack Web Development",
    description: "Responsive websites and web applications with frontend, backend and database integration.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    bgLight: "bg-blue-50",
  },
  {
    icon: Server,
    title: "Backend & API Development",
    description: "REST APIs, authentication, role-based access and database-driven systems.",
    color: "text-green-400",
    bg: "bg-green-500/10",
    bgLight: "bg-green-50",
  },
  {
    icon: Brain,
    title: "AI & Data Science Prototypes",
    description: "Practical data-analysis, computer-vision and intelligent-automation prototypes.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    bgLight: "bg-violet-50",
  },
  {
    icon: BookOpen,
    title: "Technical Mentoring",
    description: "Beginner-friendly guidance in programming, Python, web development and computer-science fundamentals.",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
    bgLight: "bg-orange-50",
  },
];

export default function Services({ theme }) {
  const isDark = theme === "dark";

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className={`py-24 ${isDark ? "bg-[#000319]" : "bg-slate-50"}`} aria-labelledby="services-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
          <p className={`text-sm font-mono font-medium uppercase tracking-widest mb-3 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Services</p>
          <h2 id="services-heading" className={`text-3xl sm:text-4xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
            What I can <span className="gradient-text">help with</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={fadeUp} initial="hidden" whileInView="visible" custom={i} viewport={{ once: true }}
                className={`group rounded-2xl p-6 flex flex-col h-full transition-all duration-300 hover:-translate-y-1 ${isDark ? "bg-[#10132A] border border-white/[0.06] hover:border-blue-500/20" : "bg-white border border-slate-200 shadow-sm hover:shadow-md"}`}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 ${isDark ? service.bg : service.bgLight}`}>
                  <Icon size={22} className={service.color} />
                </div>
                <h3 className={`font-bold text-base mb-3 ${isDark ? "text-white" : "text-slate-900"}`}>{service.title}</h3>
                <p className={`text-sm leading-relaxed mb-5 ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}>{service.description}</p>
                <div className="mt-auto">
                  <button
                    onClick={scrollToContact}
                    className={`text-sm font-medium inline-flex items-center gap-1 transition-all duration-200 hover:gap-1.5 ${isDark ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-800"}`}
                  >
                    Discuss an Opportunity <span aria-hidden="true">→</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}