import React from "react";
import { motion } from "framer-motion";
import { Users, Code2, Leaf, Zap, Shield, Award } from "lucide-react";
import { COMMUNITY, CERTIFICATIONS } from "@/data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } })
};

const communityIcons = {
  "GDG on Campus, VIT Chennai": Code2,
  "Linux User Group": Zap,
  "Sangam VITC": Users,
  "Shine Hackathon": Award,
  "Coast Guard Fitness Festival": Shield,
  "BIS Club Quality Week": Leaf,
};

const communityColors = [
  "from-blue-500/10 to-blue-600/5 border-blue-500/15",
  "from-green-500/10 to-green-600/5 border-green-500/15",
  "from-violet-500/10 to-violet-600/5 border-violet-500/15",
  "from-orange-500/10 to-orange-600/5 border-orange-500/15",
  "from-cyan-500/10 to-cyan-600/5 border-cyan-500/15",
  "from-pink-500/10 to-pink-600/5 border-pink-500/15",
];

const communityColorsLight = [
  "from-blue-50 to-blue-100/50 border-blue-200",
  "from-green-50 to-green-100/50 border-green-200",
  "from-violet-50 to-violet-100/50 border-violet-200",
  "from-orange-50 to-orange-100/50 border-orange-200",
  "from-cyan-50 to-cyan-100/50 border-cyan-200",
  "from-pink-50 to-pink-100/50 border-pink-200",
];

const certIconColors = ["text-blue-400", "text-green-400", "text-violet-400", "text-orange-400"];

export default function Community({ theme }) {
  const isDark = theme === "dark";
  const colorSet = isDark ? communityColors : communityColorsLight;

  return (
    <section id="community" className={`py-24 ${isDark ? "bg-[#000319]" : "bg-slate-50"}`} aria-labelledby="community-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
          <p className={`text-sm font-mono font-medium uppercase tracking-widest mb-3 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Community & Certifications</p>
          <h2 id="community-heading" className={`text-3xl sm:text-4xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
            Contributing <span className="gradient-text">beyond code</span>
          </h2>
        </motion.div>

        {/* Community cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {COMMUNITY.map((item, i) => {
            const Icon = communityIcons[item.name] || Users;
            return (
              <motion.div
                key={item.name}
                variants={fadeUp} initial="hidden" whileInView="visible" custom={i} viewport={{ once: true }}
                className={`rounded-2xl p-5 bg-gradient-to-br border flex flex-col h-full ${colorSet[i % colorSet.length]} transition-all duration-300 hover:-translate-y-1`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${isDark ? "bg-white/5" : "bg-white"}`}>
                  <Icon size={18} className={certIconColors[i % certIconColors.length]} />
                </div>
                <h3 className={`font-semibold text-sm mb-1 ${isDark ? "text-white" : "text-slate-900"}`}>{item.name}</h3>
                <p className={`text-sm ${isDark ? "text-blue-400" : "text-blue-600"}`}>{item.role}</p>
                {item.period ? (
                  <p className={`text-xs mt-auto pt-3 font-mono ${isDark ? "text-slate-500" : "text-slate-400"}`}>{item.period}</p>
                ) : (
                  <p className={`text-xs mt-auto pt-3 font-mono ${isDark ? "text-slate-600/60" : "text-slate-300"}`}>Ongoing</p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-6">
          <h3 className={`text-xl font-bold mb-6 ${isDark ? "text-white" : "text-slate-900"}`}>Certifications</h3>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={cert.title}
              variants={fadeUp} initial="hidden" whileInView="visible" custom={i} viewport={{ once: true }}
              className={`flex items-start gap-4 rounded-2xl p-5 h-full ${isDark ? "bg-[#10132A] border border-white/[0.06]" : "bg-white border border-slate-200 shadow-sm"}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${isDark ? "bg-violet-500/10" : "bg-violet-50"}`}>
                <Award size={18} className={certIconColors[i % certIconColors.length]} />
              </div>
              <div>
                <h4 className={`font-semibold text-sm leading-snug ${isDark ? "text-white" : "text-slate-900"}`}>{cert.title}</h4>
                <p className={`text-xs mt-1 ${isDark ? "text-slate-500" : "text-slate-400"}`}>{cert.issuer}</p>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs font-medium text-blue-400 hover:text-blue-300"
                  >
                    Verify Credential →
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}