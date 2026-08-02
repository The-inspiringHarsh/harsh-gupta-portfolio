import React from "react";
import { motion } from "framer-motion";
import { FlaskConical, Brain, Eye, Heart, Activity, ArrowUpRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } })
};

const interests = [
  { icon: Eye, label: "Computer Vision" },
  { icon: Activity, label: "Human Movement Analytics" },
  { icon: Brain, label: "Artificial Intelligence" },
  { icon: Heart, label: "Healthcare & Assistive Technologies" },
  { icon: FlaskConical, label: "Human Pose Estimation" },
];

export default function Research({ theme }) {
  const isDark = theme === "dark";

  const scrollToProjects = () =>
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="research" className={`py-20 sm:py-24 ${isDark ? "bg-[#000319]" : "bg-slate-50"}`} aria-labelledby="research-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
          <p className={`text-sm font-mono font-medium uppercase tracking-widest mb-3 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Research</p>
          <h2 id="research-heading" className={`text-2xl sm:text-3xl lg:text-4xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>
            Researching how AI can <span className="gradient-text">understand human movement</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
          {/* Main research card */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="visible" custom={1} viewport={{ once: true }}
            className={`rounded-2xl p-6 sm:p-8 flex flex-col h-full ${isDark ? "bg-[#10132A] border border-white/[0.06] card-border" : "bg-white border border-slate-200 shadow-sm"}`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${isDark ? "bg-blue-500/10" : "bg-blue-50"}`}>
                <FlaskConical size={24} className="text-blue-400" />
              </div>
              <div>
                <p className={`text-xs font-mono uppercase tracking-widest ${isDark ? "text-blue-400" : "text-blue-600"}`}>Active Research</p>
                <h3 className={`font-bold text-lg ${isDark ? "text-white" : "text-slate-900"}`}>Summer Research Intern</h3>
              </div>
            </div>

            <div className={`inline-flex self-start items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6 ${isDark ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-green-50 text-green-700 border border-green-200"}`}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
              May 2026 – Present
            </div>

            <div className="space-y-4 flex-1">
              <div>
                <p className={`text-xs font-mono uppercase tracking-wider mb-1 ${isDark ? "text-slate-500" : "text-slate-400"}`}>Institution</p>
                <p className={`font-semibold ${isDark ? "text-white" : "text-slate-900"}`}>VIT Chennai — CeHMA</p>
              </div>
              <div>
                <p className={`text-xs font-mono uppercase tracking-wider mb-1 ${isDark ? "text-slate-500" : "text-slate-400"}`}>Programme</p>
                <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  Selected for an SRIP 2026 discussion session at the Centre for Healthcare and Management Analytics (CeHMA), VIT Chennai.
                </p>
              </div>
              <div>
                <p className={`text-xs font-mono uppercase tracking-wider mb-1 ${isDark ? "text-slate-500" : "text-slate-400"}`}>Focus</p>
                <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  Exploring how computer vision and pose estimation models can be applied to analyse human movement — with a focus on practical applications in healthcare and assistive technology.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Research interests + connected project — equal-height stack */}
          <div className="flex flex-col gap-6 h-full">
            <motion.div
              variants={fadeUp} initial="hidden" whileInView="visible" custom={2} viewport={{ once: true }}
              className={`rounded-2xl p-6 flex flex-col flex-1 ${isDark ? "bg-[#10132A] border border-white/[0.06]" : "bg-white border border-slate-200 shadow-sm"}`}
            >
              <h4 className={`font-semibold text-base mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>Research Interests</h4>
              <div className="space-y-2.5 flex-1">
                {interests.map(({ icon: Icon, label }, i) => (
                  <div key={i} className={`flex items-center gap-3 rounded-lg p-2 -m-2 transition-colors ${isDark ? "hover:bg-white/[0.03]" : "hover:bg-slate-50"}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${isDark ? "bg-violet-500/10" : "bg-violet-50"}`}>
                      <Icon size={15} className="text-violet-400" />
                    </div>
                    <span className={`text-sm ${isDark ? "text-slate-300" : "text-slate-700"}`}>{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.button
              type="button"
              onClick={scrollToProjects}
              variants={fadeUp} initial="hidden" whileInView="visible" custom={3} viewport={{ once: true }}
              className={`group text-left rounded-2xl p-6 flex flex-col flex-1 transition-all duration-300 hover:-translate-y-0.5 ${isDark ? "bg-gradient-to-br from-blue-500/[0.08] to-violet-500/[0.08] border border-blue-500/15 hover:border-blue-500/30" : "bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-200 hover:border-blue-300 hover:shadow-md"}`}
              aria-label="View connected project: AI-Based Human Pose Estimation & Squat Analysis"
            >
              <p className={`text-xs font-mono uppercase tracking-widest mb-2 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Connected Project</p>
              <h4 className={`font-semibold text-base mb-2 flex items-center gap-1.5 ${isDark ? "text-white" : "text-slate-900"}`}>
                AI-Based Human Pose Estimation & Squat Analysis
                <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </h4>
              <p className={`text-sm leading-relaxed mb-4 flex-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                This research connects directly to the human pose estimation project — comparing MediaPipe, MoveNet, YOLO Pose and Keypoint R-CNN models on squat analysis.
              </p>
              <div className="flex flex-wrap gap-2">
                {["OpenCV", "MediaPipe", "MoveNet", "YOLO Pose", "Pandas"].map((t) => (
                  <span key={t} className={`px-2 py-1 rounded-md text-xs font-mono ${isDark ? "bg-blue-500/10 text-blue-300" : "bg-blue-100 text-blue-700"}`}>{t}</span>
                ))}
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}