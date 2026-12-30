import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Network } from "lucide-react";
import { expertiseCategories, projects, type ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type SkillGraphSectionProps = {
  onSelectProject: (project: ProjectItem) => void;
};

export function SkillGraphSection({ onSelectProject }: SkillGraphSectionProps) {
  const [selectedCode, setSelectedCode] = useState<string>("01");

  const activeCategory =
    expertiseCategories.find((c) => c.code === selectedCode) ?? expertiseCategories[0];
  const linkedProjects = projects.filter((p) => activeCategory.projectIds.includes(p.id));

  return (
    <section
      id="expertise"
      aria-label="Technical Expertise"
      className="mx-auto max-w-6xl px-5 py-14"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c6ff4d]">
            TECHNICAL EXPERTISE
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-white">
            Core Engineering &amp; AI Stack
          </h2>
        </div>
        <span className="font-mono text-xs text-slate-400">
          Select a category to trace connected projects
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* 6 Numbered Expertise Categories */}
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
          {expertiseCategories.map((cat) => {
            const isSelected = cat.code === activeCategory.code;
            return (
              <motion.button
                key={cat.code}
                type="button"
                whileHover={{ y: -2 }}
                onClick={() => setSelectedCode(cat.code)}
                className={cn(
                  "glass-panel flex flex-col items-start rounded-2xl p-5 text-left transition-colors",
                  isSelected
                    ? "border-[#c6ff4d]/60 bg-[#c6ff4d]/[0.06]"
                    : "border-white/10 hover:border-white/25",
                )}
              >
                <span className="font-mono text-[11px] text-slate-400">
                  {cat.code} — {cat.title}
                </span>
                <p className="mt-2 font-mono text-sm font-semibold text-[#c6ff4d]">
                  {cat.primary.join(" · ")}
                </p>
                <p className="mt-1 font-mono text-[11px] text-slate-400">
                  Also working with: {cat.secondary.join(" · ")}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                  {cat.description}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Connected Projects Panel */}
        <div className="glass-panel rounded-2xl p-6 lg:col-span-4">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#c4b5fd]">
            <Network className="size-4 text-[#c6ff4d]" />
            <span>
              {activeCategory.code} · {activeCategory.title}
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {linkedProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="flex w-full items-start justify-between gap-3 rounded-xl border border-white/10 bg-black/30 p-3.5 text-left transition-colors hover:border-[#c6ff4d]/40"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{project.name}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{project.tagline}</p>
                </div>
                <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-[#c6ff4d]" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
