import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ExternalLink, LayoutGrid, Layers, Search } from "lucide-react";
import { AboutSection } from "@/components/AboutSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { AdminPanelModal } from "@/components/AdminPanelModal";
import { CardShuffleDeck } from "@/components/CardShuffleDeck";
import { CommandPalette } from "@/components/CommandPalette";
import { ExperienceSection } from "@/components/ExperienceSection";
import { FloatingDock } from "@/components/FloatingDock";
import { HeroSection } from "@/components/HeroSection";
import { InteractiveTerminal } from "@/components/InteractiveTerminal";
import { LabAndContactSection } from "@/components/LabAndContactSection";
import { ProjectCaseStudyModal } from "@/components/ProjectCaseStudyModal";
import { ResumeModal } from "@/components/ResumeModal";
import { SkillGraphSection } from "@/components/SkillGraphSection";
import { StarfieldCanvas } from "@/components/StarfieldCanvas";
import { WhatICanBuildSection } from "@/components/WhatICanBuildSection";
import { profile, projects, type ProjectItem } from "@/data/portfolio";
import { useExperienceData } from "@/hooks/useExperienceData";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#capabilities", label: "Build" },
  { href: "#expertise", label: "Expertise" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#achievements", label: "Achievements" },
  { href: "#terminal", label: "Terminal" },
  { href: "#contact", label: "Contact" },
];

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [projectView, setProjectView] = useState<"deck" | "grid">("deck");
  const { items: experienceItems, source: experienceSource, refresh: refreshExperience } =
    useExperienceData();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    if (window.location.hash === "#admin") {
      setAdminOpen(true);
    }
    const onHashChange = () => {
      if (window.location.hash === "#admin") setAdminOpen(true);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    const onMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div id="top" className="bg-grid-pattern relative min-h-screen overflow-x-clip bg-[#07090d] text-[#f5f7f2]">
      {/* Top Scroll Progress Bar */}
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-[#c6ff4d] via-[#22d3ee] to-[#8b5cf6]"
      />

      {/* Interactive Starfield Constellation Canvas */}
      <StarfieldCanvas />

      {/* Global Cursor-Following Spotlight across entire site */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[1] transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(540px circle at var(--mx, 50vw) var(--my, 40vh), rgba(198, 255, 77, 0.09), rgba(139, 92, 246, 0.05) 42%, transparent 72%)",
        }}
      />

      {/* Subtle ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none fixed left-1/2 top-0 -z-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#c6ff4d]/10 via-[#8b5cf6]/8 to-transparent blur-3xl"
      />

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07090d]/85 backdrop-blur-xl">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5"
        >
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-mono text-sm font-bold tracking-wider"
          >
            <img
              src={profile.avatar}
              alt={profile.name}
              className="size-7 rounded-full border border-[#c6ff4d]/50 object-cover object-top"
            />
            <span>
              allenkisai<span className="text-[#c6ff4d]">rakesh</span>
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="whitespace-nowrap rounded-lg px-2.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:bg-white/5 hover:text-[#c6ff4d]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-[#c6ff4d]/40 hover:text-white"
            >
              <Search className="size-3.5 text-[#c6ff4d]" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="rounded bg-black/40 px-1.5 py-0.5 text-[10px] text-slate-400">
                Ctrl+K
              </kbd>
            </button>
            <a
              href="#contact"
              className="shrink-0 whitespace-nowrap border border-white/20 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#c6ff4d] hover:text-[#c6ff4d]"
            >
              Let&apos;s Talk
            </a>
          </div>
        </nav>
      </header>

      <main className="relative z-10">
        {/* 1. Home / Hero */}
        <HeroSection onViewResume={() => setResumeOpen(true)} />

        {/* 2. Editorial About */}
        <AboutSection />

        {/* 3. What I Can Build */}
        <WhatICanBuildSection />

        {/* 3. Technical Expertise */}
        <SkillGraphSection onSelectProject={setSelectedProject} />

        {/* 4. Featured Projects Deck & Grid */}
        <section
          id="projects"
          aria-label="Featured Projects"
          className="mx-auto max-w-6xl px-5 py-14"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c6ff4d]">
                FEATURED PROJECTS
              </p>
              <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-white">
                Interactive Project Deck
              </h2>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setProjectView("deck")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors",
                  projectView === "deck"
                    ? "border-[#c6ff4d]/50 bg-[#c6ff4d]/10 text-[#c6ff4d]"
                    : "border-white/10 bg-white/5 text-slate-400 hover:text-white",
                )}
              >
                <Layers className="size-3.5" />
                Deck
              </button>
              <button
                type="button"
                onClick={() => setProjectView("grid")}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors",
                  projectView === "grid"
                    ? "border-[#c6ff4d]/50 bg-[#c6ff4d]/10 text-[#c6ff4d]"
                    : "border-white/10 bg-white/5 text-slate-400 hover:text-white",
                )}
              >
                <LayoutGrid className="size-3.5" />
                Grid
              </button>
            </div>
          </div>

          {projectView === "deck" ? (
            <div className="mx-auto max-w-3xl">
              <CardShuffleDeck projects={projects} onSelectProject={setSelectedProject} />
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, idx) => (
                <article
                  key={p.id}
                  className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#c6ff4d]">
                        {String(idx + 1).padStart(2, "0")} · {p.category}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">{p.status}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold text-white">{p.name}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{p.tagline}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(p)}
                      className="font-mono text-xs font-semibold text-[#c6ff4d] hover:underline"
                    >
                      Case Study →
                    </button>
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-300 hover:text-white"
                    >
                      Repo <ExternalLink className="size-3" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* 6. Experience & Leadership */}
        <ExperienceSection items={experienceItems} />

        {/* 7. Achievements & Certifications */}
        <AchievementsSection />

        {/* 8. Developer Terminal */}
        <InteractiveTerminal onViewResume={() => setResumeOpen(true)} />

        {/* 9. Contact */}
        <LabAndContactSection onOpenAdmin={() => setAdminOpen(true)} />
      </main>

      {/* Magnetic Floating Dock */}
      <FloatingDock onOpenPalette={() => setPaletteOpen(true)} />

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <AdminPanelModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        items={experienceItems}
        source={experienceSource}
        onRefresh={refreshExperience}
      />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={setSelectedProject}
        onViewResume={() => setResumeOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
      />
    </div>
  );
}

export default App;
