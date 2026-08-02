import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, X, ChevronRight, Tag, Star } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { PROJECTS } from "@/data/portfolioData";
import { Image } from "@/components/ui/image";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } })
};

function ProjectModal({ project, onClose, theme }) {
  const isDark = theme === "dark";

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        className={`relative z-10 w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl ${isDark ? "bg-[#0D1117] border border-white/10" : "bg-white border border-slate-200"} shadow-2xl`}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`modal-title-${project.id}`}
      >
        {/* Modal header — sticky */}
        <div className={`sticky top-0 safe-top flex items-start justify-between p-5 sm:p-6 pb-4 border-b z-10 ${isDark ? "bg-[#0D1117]/95 backdrop-blur-sm border-white/10" : "bg-white/95 backdrop-blur-sm border-slate-100"}`}>
          <div className="min-w-0">
            <p className={`text-xs font-mono uppercase tracking-widest mb-1 ${isDark ? "text-blue-400" : "text-blue-600"}`}>{project.status}</p>
            <h3 id={`modal-title-${project.id}`} className={`text-lg sm:text-xl font-bold ${isDark ? "text-white" : "text-slate-900"}`}>{project.title}</h3>
            <p className={`text-sm mt-1 ${isDark ? "text-slate-400" : "text-slate-600"}`}>{project.tagline}</p>
          </div>
          <button
            onClick={onClose}
            className={`flex-shrink-0 ml-4 w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-105 ${isDark ? "text-slate-400 hover:text-white hover:bg-white/10" : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"}`}
            aria-label="Close project detail"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 sm:p-6 safe-bottom space-y-6">
          {/* Preview image */}
          {project.image && (
            <div className="rounded-xl overflow-hidden aspect-video bg-slate-800 relative">
              <Image
                src={project.image}
                alt={`${project.title} preview screenshot`}
                fittingType="fit"
                className="w-full h-full object-contain"
              />
            </div>
          )}

          {/* Overview */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Overview</h4>
            <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>{project.description}</p>
            {project.detail && (
              <p className={`text-xs mt-2 italic ${isDark ? "text-slate-500" : "text-slate-400"}`}>{project.detail}</p>
            )}
          </div>

          {/* Problem */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Problem Being Solved</h4>
            <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>{project.problem}</p>
          </div>

          {/* Users */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Target Users</h4>
            <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>{project.users}</p>
          </div>

          {/* Technical approach */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Technical Approach</h4>
            <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>{project.approach}</p>
          </div>

          {/* Contributions */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Key Contributions</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {project.contributions.map((c, i) => (
                <li key={i} className={`flex items-start gap-2 text-sm ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  <ChevronRight size={14} className="text-blue-400 flex-shrink-0 mt-0.5" />
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Challenges */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Challenges</h4>
            <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>{project.challenges}</p>
          </div>

          {/* Learnings */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Key Learnings</h4>
            <p className={`text-sm leading-relaxed ${isDark ? "text-slate-300" : "text-slate-700"}`}>{project.learnings}</p>
          </div>

          {/* Technologies */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-widest mb-2 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, i) => (
                <span key={i} className={`px-3 py-1 rounded-lg text-xs font-mono no-select ${isDark ? "bg-blue-500/10 text-blue-300 border border-blue-500/20" : "bg-blue-50 text-blue-700 border border-blue-200"}`}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action links */}
          {(project.github || project.demo) && (
            <div className="flex gap-3 pt-2 flex-wrap">
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all duration-200 hover:-translate-y-0.5">
                  <Github size={15} /> View on GitHub
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer"
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 border ${isDark ? "border-white/10 text-white hover:bg-white/5" : "border-slate-300 text-slate-700 hover:bg-slate-100"}`}>
                  <ExternalLink size={15} /> Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, onViewDetails, theme, index }) {
  const isDark = theme === "dark";
  return (
    <motion.article
      variants={fadeUp} initial="hidden" whileInView="visible" custom={index} viewport={{ once: true }}
      className={`group relative rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1 ${
        isDark
          ? "bg-[#10132A] border border-white/[0.06] hover:border-blue-500/20 hover:shadow-lg hover:shadow-blue-500/5"
          : "bg-white border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-md"
      }`}
    >
      {/* Featured badge */}
      {project.featured && (
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-semibold shadow-lg shadow-blue-600/30 no-select">
          <Star size={10} fill="white" /> Featured
        </div>
      )}

      {/* Image */}
      {project.image ? (
        <div className="aspect-video overflow-hidden bg-slate-900 flex-shrink-0 relative">
          <Image
            src={project.image}
            alt={`${project.title} preview screenshot`}
            fittingType="fit"
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        <div className={`h-40 flex items-center justify-center flex-shrink-0 ${isDark ? "bg-[#0D1117]" : "bg-slate-100"}`}>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center">
              <Tag size={20} className="text-blue-400" />
            </div>
            <span className={`text-xs font-mono ${isDark ? "text-slate-500" : "text-slate-400"}`}>{project.status}</span>
          </div>
        </div>
      )}

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className={`font-bold text-base leading-tight ${isDark ? "text-white" : "text-slate-900"}`}>{project.title}</h3>
          <span className={`text-xs font-mono px-2 py-1 rounded-md flex-shrink-0 no-select ${isDark ? "bg-white/5 text-slate-400" : "bg-slate-100 text-slate-500"}`}>{project.status}</span>
        </div>
        <p className={`text-sm font-medium mb-3 ${isDark ? "text-blue-400" : "text-blue-600"}`}>{project.tagline}</p>
        <p className={`text-sm leading-relaxed mb-4 line-clamp-3 ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}>{project.description}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.slice(0, 5).map((tech, i) => (
            <span key={i} className={`px-2 py-1 rounded-md text-xs font-mono no-select ${isDark ? "bg-blue-500/10 text-blue-300" : "bg-blue-50 text-blue-700"}`}>
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className={`px-2 py-1 rounded-md text-xs font-mono no-select ${isDark ? "text-slate-500" : "text-slate-400"}`}>
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        {/* Actions — pinned to bottom */}
        <div className="mt-auto flex items-center gap-2 flex-wrap">
          <button
            onClick={() => onViewDetails(project)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all duration-200 hover:shadow-md hover:shadow-blue-600/30 active:scale-95"
          >
            View Details <ChevronRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </button>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 hover:-translate-y-0.5 ${isDark ? "border-white/10 text-slate-300 hover:bg-white/5" : "border-slate-300 text-slate-700 hover:bg-slate-100"}`}
              aria-label={`View ${project.title} source code on GitHub`}>
              <Github size={14} /> GitHub
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer"
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 hover:-translate-y-0.5 ${isDark ? "border-white/10 text-slate-300 hover:bg-white/5" : "border-slate-300 text-slate-700 hover:bg-slate-100"}`}
              aria-label={`Open ${project.title} live demo`}>
              <ExternalLink size={14} /> Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects({ theme }) {
  const isDark = theme === "dark";
  const [searchParams, setSearchParams] = useSearchParams();
  const projectId = searchParams.get("project");
  const selectedProject = projectId ? PROJECTS.find(p => p.id === projectId) || null : null;

  // Open: push a new history entry so the native back button closes the modal.
  const openProject = (p) => setSearchParams({ project: p.id });
  // Close: replace the current entry so we don't leave a stale ?project=… behind.
  const closeProject = () => {
    const next = new URLSearchParams(searchParams);
    next.delete("project");
    setSearchParams(next, { replace: true });
  };

  return (
    <section id="projects" className={`py-20 sm:py-24 ${isDark ? "bg-[#0D1117]" : "bg-white"}`} aria-labelledby="projects-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
          <p className={`text-sm font-mono font-medium uppercase tracking-widest mb-3 ${isDark ? "text-blue-400" : "text-blue-600"}`}>Projects</p>
          <h2 id="projects-heading" className={`text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>
            Practical products <span className="gradient-text">I've built</span>
          </h2>
          <p className={`text-sm sm:text-base max-w-xl ${isDark ? "text-[#94A3B8]" : "text-slate-600"}`}>
            From computer-vision research to full-stack applications — each project solves a concrete problem.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} onViewDetails={openProject} theme={theme} index={i} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={closeProject}
            theme={theme}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
