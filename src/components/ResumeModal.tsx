import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ExternalLink, FileText, GraduationCap, MapPin, Printer, X } from "lucide-react";
import { achievements, certifications, contactInfo, expertiseCategories, profile, projects } from "@/data/portfolio";

type ResumeModalProps = {
  open: boolean;
  onClose: () => void;
};

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    if (panelRef.current) panelRef.current.scrollTop = 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 pt-0 sm:p-8 sm:pt-0"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex flex-wrap items-start justify-between gap-4 border-b border-white/10 bg-[#0b1018]/95 pb-5 pt-6 backdrop-blur-md sm:pt-8">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#c6ff4d]">
                  <FileText className="size-3.5" />
                  <span>Resume // {profile.name}</span>
                </div>
                <h2 id="resume-modal-title" className="mt-1.5 text-2xl font-bold text-white sm:text-3xl">
                  {profile.name}
                </h2>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">{profile.role}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3 text-[#c6ff4d]" />
                    {profile.location}
                  </span>
                  <span>·</span>
                  <a href={`mailto:${contactInfo.email}`} className="text-slate-300 hover:text-[#c6ff4d]">
                    {contactInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#c6ff4d] px-3 py-1.5 font-mono text-xs font-semibold text-[#07090d] transition-transform hover:scale-[1.02]"
                >
                  <Printer className="size-3.5" />
                  Print / PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:border-white/25 hover:text-white"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-6 text-sm">
              {/* Education */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#c6ff4d]">
                  <GraduationCap className="size-3.5" />
                  Education
                </h3>
                <div className="mt-2 rounded-xl border border-white/10 bg-black/25 p-3.5">
                  <p className="font-semibold text-white">{profile.degree}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{profile.university}</p>
                </div>
              </div>

              {/* Technical Skills */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#c6ff4d]">
                  Technical Expertise
                </h3>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {expertiseCategories.map((cat) => (
                    <div key={cat.code} className="rounded-xl border border-white/10 bg-black/25 p-3">
                      <p className="font-mono text-[11px] text-[#c4b5fd]">
                        {cat.code} · {cat.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {[...cat.primary, ...cat.secondary].join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#c6ff4d]">
                  Selected Projects
                </h3>
                <div className="mt-2 space-y-2.5">
                  {projects.map((p) => (
                    <div key={p.id} className="rounded-xl border border-white/10 bg-black/25 p-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-white">
                          {p.name}{" "}
                          <span className="font-mono text-[11px] font-normal text-slate-400">
                            ({p.category})
                          </span>
                        </p>
                        <a
                          href={p.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#c6ff4d] hover:underline"
                        >
                          GitHub <ExternalLink className="size-3" />
                        </a>
                      </div>
                      <p className="mt-1 text-xs text-slate-300">{p.results}</p>
                      <p className="mt-1 font-mono text-[10px] text-slate-400">
                        Stack: {p.stack.join(", ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements & Leadership */}
              <div>
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#c6ff4d]">
                  <Award className="size-3.5" />
                  Leadership &amp; Certifications
                </h3>
                <div className="mt-2 space-y-2">
                  {achievements.map((a) => (
                    <div key={a.title} className="rounded-xl border border-white/10 bg-black/25 p-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-white">{a.title}</p>
                        <span className="font-mono text-[10px] text-slate-400">{a.period}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">{a.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#c6ff4d]">
                  Certifications
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {certifications.map((cert) => (
                    <span
                      key={cert.name}
                      className="rounded-lg border border-white/10 bg-black/25 px-3 py-1.5 font-mono text-[11px] text-slate-200"
                    >
                      {cert.name} · <span className="text-slate-400">{cert.issuer}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Digital Identities */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-2">
                  {contactInfo.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-[#c6ff4d]/50 hover:text-[#c6ff4d]"
                    >
                      {link.label}
                      <ExternalLink className="size-3" />
                    </a>
                  ))}
                </div>
                <span className="font-mono text-[11px] text-slate-400">{profile.availability}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
