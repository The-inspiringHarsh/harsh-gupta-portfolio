import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Download, ArrowDown, ChevronRight } from "lucide-react";
import { PERSONAL, TECH_MARQUEE } from "@/data/portfolioData";
import { Image } from "@/components/ui/image";

export default function Hero({ theme }) {
  const containerRef = useRef(null);
  const isDark = theme === "dark";

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      container.style.setProperty("--mouse-x", `${x}%`);
      container.style.setProperty("--mouse-y", `${y}%`);
    };
    container.addEventListener("mousemove", handleMouseMove);
    return () => container.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" } })
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className={`relative min-h-screen flex flex-col justify-center overflow-hidden ${isDark ? "bg-[#000319]" : "bg-slate-50"}`}
      aria-labelledby="hero-heading"
    >
      {/* Grid background */}
      {isDark && <div className="absolute inset-0 grid-bg opacity-100" />}
      {/* Spotlight */}
      {isDark && <div className="spotlight" aria-hidden="true" />}
      {/* Gradient orbs */}
      {isDark && (
        <>
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
        </>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 pt-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            {/* Tagline badge */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
              <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 ${
                isDark ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "bg-blue-50 text-blue-700 border border-blue-200"
              }`}>
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
                {PERSONAL.availability}
              </span>
            </motion.div>

            {/* Small intro */}
            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={1}
              className={`text-sm font-medium font-mono uppercase tracking-widest mb-4 ${isDark ? "text-blue-400" : "text-blue-600"}`}
            >
              {PERSONAL.tagline}
            </motion.p>

            {/* Main heading */}
            <motion.h1
              id="hero-heading"
              variants={fadeUp} initial="hidden" animate="visible" custom={2}
              className={`text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4 ${isDark ? "text-white" : "text-slate-900"}`}
            >
              Turning ideas into{" "}
              <span className="gradient-text">useful digital</span>{" "}
              experiences
            </motion.h1>

            {/* Highlight */}
            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={3}
              className={`text-lg font-semibold mb-5 ${isDark ? "text-[#CBACF9]" : "text-violet-700"}`}
            >
              {PERSONAL.heroHighlight}
            </motion.p>

            {/* Description */}
            <motion.p
              variants={fadeUp} initial="hidden" animate="visible" custom={4}
              className={`text-base leading-relaxed mb-8 max-w-xl ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}
            >
              {PERSONAL.heroParagraph}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={5}
              className="flex flex-wrap gap-3 mb-8"
            >
              <button
                onClick={() => scrollTo("projects")}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-200 shadow-lg shadow-blue-600/25"
              >
                View My Projects <ChevronRight size={16} />
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 border ${
                  isDark ? "border-white/10 text-white hover:bg-white/5" : "border-slate-300 text-slate-700 hover:bg-slate-100"
                }`}
              >
                Contact Me
              </button>
              <a
                href={PERSONAL.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Harsh_Gupta_Resume.pdf"
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 border ${
                  isDark ? "border-violet-500/30 text-violet-300 hover:bg-violet-500/10" : "border-violet-300 text-violet-700 hover:bg-violet-50"
                }`}
              >
                <Download size={16} /> Resume
              </a>
            </motion.div>

            {/* Social links + info */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="visible" custom={6}
              className="flex flex-wrap items-center gap-4"
            >
              <a href={PERSONAL.github} target="_blank" rel="noopener noreferrer"
                className={`flex items-center justify-center w-11 h-11 rounded-xl border transition-all ${isDark ? "border-white/10 text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/5" : "border-slate-300 text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`}
                aria-label="GitHub profile">
                <Github size={20} />
              </a>
              <a href={PERSONAL.linkedin} target="_blank" rel="noopener noreferrer"
                className={`flex items-center justify-center w-11 h-11 rounded-xl border transition-all ${isDark ? "border-white/10 text-slate-400 hover:text-blue-400 hover:border-blue-500/30 hover:bg-blue-500/5" : "border-slate-300 text-slate-600 hover:text-blue-700 hover:bg-blue-50"}`}
                aria-label="LinkedIn profile">
                <Linkedin size={20} />
              </a>
              <a href={`mailto:${PERSONAL.email}`}
                className={`flex items-center justify-center w-11 h-11 rounded-xl border transition-all ${isDark ? "border-white/10 text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/5" : "border-slate-300 text-slate-600 hover:text-slate-900 hover:bg-slate-100"}`}
                aria-label="Send email">
                <Mail size={20} />
              </a>
              <span className={`flex items-center gap-1.5 text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                <MapPin size={14} className="text-blue-400" />
                Chennai, India
              </span>
            </motion.div>
          </div>

          {/* Right — Profile photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/30 via-violet-500/20 to-transparent blur-2xl scale-110" aria-hidden="true" />
              <div className={`relative w-72 h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 ${isDark ? "border-blue-500/30" : "border-blue-200"} shadow-2xl`}>
                <Image
                  src={PERSONAL.photoUrl}
                  alt="Harsh Gupta — Full-Stack Developer and AI/ML Enthusiast"
                  fittingType="fill"
                  focalPointX={0.5}
                  focalPointY={0}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Availability badge */}
              <div className={`absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap ${
                isDark ? "bg-[#10132A] border border-white/10 text-green-400" : "bg-white border border-slate-200 text-green-700 shadow-sm"
              }`}>
                <span className="w-2 h-2 rounded-full bg-green-400" aria-hidden="true" />
                {PERSONAL.availability}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Tech marquee */}
      <div className={`relative z-10 mt-auto border-t ${isDark ? "border-white/5" : "border-slate-200"} py-5 overflow-hidden`}>
        <div className="flex overflow-hidden">
          <div className="marquee-inner flex gap-12 items-center whitespace-nowrap">
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((tech, i) => (
              <span key={i} className={`text-sm font-mono font-medium ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <ArrowDown size={20} className={isDark ? "text-slate-600" : "text-slate-400"} />
      </motion.div>
    </section>
  );
}
