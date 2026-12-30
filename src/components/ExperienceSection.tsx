import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ExternalLink, FileCheck, FileText } from "lucide-react";
import { experiences as defaultExperiences, type ExperienceItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type FilterKind = "All" | "Internship" | "Leadership";

type ExperienceSectionProps = {
  items?: ExperienceItem[];
};

export function ExperienceSection({ items = defaultExperiences }: ExperienceSectionProps) {
  const [filter, setFilter] = useState<FilterKind>("All");
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 85%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const visibleItems = filter === "All" ? items : items.filter((e) => e.kind === filter);

  return (
    <section
      id="experience"
      aria-label="Experience and Leadership"
      className="mx-auto max-w-6xl px-5 py-16"
    >
      {/* Centered Header matching Timeline Flow */}
      <div className="mb-10 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#22d3ee]">
          2024 – 2027 · VERIFIED JOURNEY
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Experience &amp; Leadership Timeline
        </h2>

        <div className="mt-5 inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-1">
          {(["All", "Internship", "Leadership"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={cn(
                "rounded-lg px-3.5 py-1.5 font-mono text-xs transition-colors",
                filter === tab
                  ? "bg-[#c6ff4d] font-semibold text-[#07090d]"
                  : "text-slate-300 hover:text-white",
              )}
            >
              {tab === "All"
                ? `All (${items.length})`
                : tab === "Internship"
                  ? `Internships (${items.filter((e) => e.kind === "Internship").length})`
                  : `Leadership (${items.filter((e) => e.kind === "Leadership").length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Alternating Vertical Glowing Timeline */}
      <div ref={containerRef} className="relative mx-auto max-w-4xl">
        {/* Background static spine */}
        <div
          aria-hidden
          className="absolute bottom-0 left-4 top-0 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2"
        />
        {/* Animated scroll-driven glowing spine */}
        <motion.div
          aria-hidden
          style={{ scaleY: lineScaleY }}
          className="absolute bottom-0 left-4 top-0 w-[2px] origin-top bg-gradient-to-b from-[#22d3ee] via-[#c6ff4d] to-emerald-400 shadow-[0_0_12px_rgba(198,255,77,0.45)] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-8">
          {visibleItems.map((exp, idx) => {
            const isLeft = idx % 2 === 0;
            const isInternship = exp.kind === "Internship";

            const cardContent = (
              <motion.article
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.32 }}
                className={cn(
                  "glass-panel glass-panel-hover rounded-2xl p-5",
                  isLeft ? "md:text-right" : "md:text-left",
                )}
              >
                <div
                  className={cn(
                    "flex flex-wrap items-center gap-2",
                    isLeft ? "md:justify-end" : "md:justify-start",
                  )}
                >
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                      isInternship
                        ? "border-[#22d3ee]/40 bg-[#22d3ee]/10 text-[#22d3ee]"
                        : "border-[#c6ff4d]/40 bg-[#c6ff4d]/10 text-[#c6ff4d]",
                    )}
                  >
                    {exp.period}
                  </span>
                  {exp.badge && (
                    <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                      {exp.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 text-base font-semibold text-white">{exp.role}</h3>
                <p className="mt-0.5 font-mono text-[11px] text-[#c6ff4d]">{exp.organization}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{exp.summary}</p>

                {(exp.offerLetterUrl || exp.certificateUrl || exp.verificationUrl) && (
                  <div
                    className={cn(
                      "mt-3 flex flex-wrap gap-1.5 border-t border-white/10 pt-3",
                      isLeft ? "md:justify-end" : "md:justify-start",
                    )}
                  >
                    {exp.offerLetterUrl && (
                      <a
                        href={exp.offerLetterUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[#22d3ee]/35 bg-[#22d3ee]/10 px-2.5 py-1 font-mono text-[10px] text-[#22d3ee] hover:bg-[#22d3ee]/20"
                      >
                        <FileText className="size-3" />
                        Offer Letter
                      </a>
                    )}
                    {exp.certificateUrl && (
                      <a
                        href={exp.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[#c6ff4d]/35 bg-[#c6ff4d]/10 px-2.5 py-1 font-mono text-[10px] text-[#c6ff4d] hover:bg-[#c6ff4d]/20"
                      >
                        <FileCheck className="size-3" />
                        Certificate
                      </a>
                    )}
                    {exp.verificationUrl && (
                      <a
                        href={exp.verificationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-200 hover:border-white/30"
                      >
                        Verify
                        <ExternalLink className="size-2.5" />
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            );

            return (
              <div
                key={`${exp.organization}-${exp.role}`}
                className="relative grid grid-cols-1 items-start pl-10 md:grid-cols-[1fr_2.5rem_1fr] md:pl-0"
              >
                {/* Left slot (desktop) */}
                <div className="hidden md:block">{isLeft ? cardContent : null}</div>

                {/* Center glowing node */}
                <div className="absolute left-4 top-5 flex -translate-x-1/2 items-center justify-center md:static md:translate-x-0 md:pt-5">
                  <span
                    className={cn(
                      "size-3 rounded-full border-2 bg-[#07090d]",
                      isInternship
                        ? "border-[#22d3ee] shadow-[0_0_12px_rgba(34,211,238,0.85)]"
                        : "border-[#c6ff4d] shadow-[0_0_12px_rgba(198,255,77,0.85)]",
                    )}
                  />
                </div>

                {/* Right slot (desktop) + Mobile single-column fallback */}
                <div className="md:hidden">{cardContent}</div>
                <div className="hidden md:block">{!isLeft ? cardContent : null}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
