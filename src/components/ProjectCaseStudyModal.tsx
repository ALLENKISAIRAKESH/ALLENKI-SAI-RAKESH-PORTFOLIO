import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

type ProjectCaseStudyModalProps = {
  project: ProjectItem | null;
  onClose: () => void;
};

export function ProjectCaseStudyModal({ project, onClose }: ProjectCaseStudyModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#c6ff4d]">
                  {project.category} · {project.year}
                </p>
                <h3 id="case-study-title" className="mt-1 text-2xl font-bold text-white">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{project.tagline}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:border-white/25 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#c6ff4d]">
                  Problem
                </h4>
                <p className="mt-1 leading-relaxed text-slate-300">{project.problem}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#c6ff4d]">
                  Architecture
                </h4>
                <p className="mt-1 leading-relaxed text-slate-300">{project.architecture}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#c6ff4d]">
                  My Contribution
                </h4>
                <p className="mt-1 leading-relaxed text-slate-300">{project.contribution}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-black/25 p-3.5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                    Results
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{project.results}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/25 p-3.5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#c4b5fd]">
                    What I Learned
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{project.learned}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#c6ff4d] px-3.5 py-2 text-xs font-semibold text-[#07090d]"
                >
                  View Repository <ExternalLink className="size-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
