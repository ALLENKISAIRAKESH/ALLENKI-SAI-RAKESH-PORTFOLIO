import { useEffect, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Layers,
  Pause,
  Play,
  Shuffle,
  Sparkles,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type CardShuffleDeckProps = {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
};

const SWIPE_THRESHOLD = 95;

export function CardShuffleDeck({ projects, onSelectProject }: CardShuffleDeckProps) {
  const [deck, setDeck] = useState<ProjectItem[]>(projects);
  const [autoPlay, setAutoPlay] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [exitDirection, setExitDirection] = useState<1 | -1>(1);

  const cycleNext = () => {
    setExitDirection(1);
    setDeck((prev) => {
      if (prev.length <= 1) return prev;
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  const cyclePrev = () => {
    setExitDirection(-1);
    setDeck((prev) => {
      if (prev.length <= 1) return prev;
      const last = prev[prev.length - 1];
      return [last, ...prev.slice(0, -1)];
    });
  };

  const shuffleDeck = () => {
    setExitDirection(1);
    setDeck((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
  };

  useEffect(() => {
    if (!autoPlay || isHovered) return;
    const timer = window.setInterval(cycleNext, 4200);
    return () => window.clearInterval(timer);
  }, [autoPlay, isHovered]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 450) {
      setExitDirection(1);
      cycleNext();
    } else if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -450) {
      setExitDirection(-1);
      cycleNext();
    }
  };

  const activeCard = deck[0];
  const activeIndex = projects.findIndex((p) => p.id === activeCard?.id) + 1;

  return (
    <div
      className="relative flex flex-col gap-5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") cycleNext();
        if (e.key === "ArrowLeft") cyclePrev();
      }}
    >
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <Layers className="size-4 text-[#c6ff4d]" />
          <span>
            CARD {String(activeIndex).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <span className="hidden text-slate-600 sm:inline">· Drag or swipe card</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            aria-label={autoPlay ? "Pause deck autoplay" : "Start deck autoplay"}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors",
              autoPlay
                ? "border-[#c6ff4d]/50 bg-[#c6ff4d]/10 text-[#c6ff4d]"
                : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25",
            )}
          >
            {autoPlay ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            <span>{autoPlay ? "Auto" : "Paused"}</span>
          </button>

          <button
            type="button"
            onClick={shuffleDeck}
            aria-label="Shuffle project deck"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-[#8b5cf6]/50 hover:text-white"
          >
            <Shuffle className="size-3.5 text-[#8b5cf6]" />
            <span className="hidden sm:inline">Shuffle</span>
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={cyclePrev}
              aria-label="Previous project card"
              className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 transition-colors hover:border-[#c6ff4d]/50 hover:text-[#c6ff4d]"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={cycleNext}
              aria-label="Next project card"
              className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 transition-colors hover:border-[#c6ff4d]/50 hover:text-[#c6ff4d]"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 3D Layered Deck Stage */}
      <div className="relative h-[430px] w-full select-none sm:h-[400px]">
        <AnimatePresence mode="popLayout" initial={false}>
          {deck.slice(0, 4).map((project, index) => {
            const isFront = index === 0;
            const scale = 1 - index * 0.045;
            const translateY = index * 14;
            const rotate = index === 0 ? 0 : index % 2 === 0 ? -2.2 : 2.2;
            const opacity = 1 - index * 0.16;

            return (
              <motion.article
                key={project.id}
                aria-hidden={!isFront}
                style={{
                  zIndex: deck.length - index,
                  originX: 0.5,
                  originY: 0.8,
                }}
                initial={{
                  scale: 0.9,
                  y: 40,
                  opacity: 0,
                }}
                animate={{
                  scale,
                  y: translateY,
                  rotate,
                  opacity,
                }}
                exit={{
                  x: exitDirection * 320,
                  rotate: exitDirection * 14,
                  opacity: 0,
                  scale: 0.92,
                  transition: { duration: 0.25 },
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 24,
                }}
                drag={isFront ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.65}
                whileDrag={{ scale: 1.02, cursor: "grabbing" }}
                onDragEnd={isFront ? handleDragEnd : undefined}
                className={cn(
                  "glass-panel absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl p-6 shadow-2xl",
                  isFront ? "cursor-grab border-white/15" : "pointer-events-none border-white/5",
                )}
              >
                {/* Ambient gradient wash */}
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-to-br blur-3xl",
                    project.accent,
                  )}
                />

                {/* Top row */}
                <div className="relative flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#c6ff4d]">
                      {project.category}
                    </span>
                    <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {project.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                      {project.year}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 font-mono text-[11px]",
                        project.status === "Production"
                          ? "border-[#c6ff4d]/40 bg-[#c6ff4d]/10 text-[#c6ff4d]"
                          : project.status === "Prototype"
                            ? "border-[#8b5cf6]/40 bg-[#8b5cf6]/10 text-[#c4b5fd]"
                            : "border-cyan-400/40 bg-cyan-400/10 text-cyan-300",
                      )}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Middle content */}
                <div className="relative my-4 space-y-3">
                  <p className="text-base font-medium text-slate-100">{project.tagline}</p>
                  <p className="line-clamp-3 text-sm leading-relaxed text-slate-400">
                    {project.problem}
                  </p>
                  <div className="rounded-xl border border-white/5 bg-black/25 px-3.5 py-2.5 text-xs text-slate-300">
                    <span className="font-mono text-[#c6ff4d]">Outcome: </span>
                    {project.results}
                  </div>
                </div>

                {/* Footer */}
                <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#c6ff4d] px-3 py-1.5 text-xs font-semibold text-[#07090d] transition-transform hover:scale-[1.02]"
                    >
                      <Sparkles className="size-3.5" />
                      Case Study
                    </button>
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-[#c6ff4d]/50 hover:text-[#c6ff4d]"
                    >
                      Repo
                      <ExternalLink className="size-3" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Quick Jump Dots */}
      <div className="flex items-center justify-center gap-2 pt-2">
        {projects.map((p) => {
          const isCurrent = p.id === activeCard?.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-label={`Jump to ${p.name}`}
              onClick={() => {
                const idx = deck.findIndex((d) => d.id === p.id);
                if (idx > 0) {
                  setExitDirection(1);
                  setDeck((prev) => [...prev.slice(idx), ...prev.slice(0, idx)]);
                }
              }}
              className={cn(
                "h-1.5 rounded-full transition-all",
                isCurrent ? "w-8 bg-[#c6ff4d]" : "w-2 bg-white/20 hover:bg-white/40",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
