import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Code2, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { expertiseCategories, profile, projects } from "@/data/portfolio";

export function BentoOverview() {
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
          }).format(new Date()),
        );
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const topStacks = ["Python", "TypeScript", "React", "Gemini API", "OpenCV", "YOLO"];

  return (
    <section id="about" aria-label="Developer OS Bento Overview" className="mx-auto max-w-6xl px-5 py-14">
      <div className="mb-8 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c6ff4d]">
            SYSTEM OVERVIEW
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-white">
            Developer OS &amp; Snapshot
          </h2>
        </div>
        <span className="hidden font-mono text-xs text-slate-400 sm:inline">
          ALLENKI.SYS
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="glass-panel glass-panel-hover rounded-2xl p-6 md:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#c6ff4d]/30 bg-[#c6ff4d]/10 px-3 py-1 font-mono text-xs text-[#c6ff4d]">
              <span className="size-2 animate-pulse rounded-full bg-[#c6ff4d]" />
              {profile.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <Clock className="size-3.5 text-[#8b5cf6]" />
              {istTime || "IST"}
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="size-20 shrink-0 rounded-2xl border border-white/15 object-cover object-top shadow-lg"
            />
            <div>
              <h3 className="text-xl font-semibold text-white">About {profile.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{profile.about}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/25 p-3">
              <GraduationCap className="size-4 shrink-0 text-[#c6ff4d]" />
              <div>
                <p className="font-mono text-[10px] uppercase text-slate-400">Education</p>
                <p className="text-xs font-medium text-slate-200">{profile.degree} · MLRITM</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-black/25 p-3">
              <MapPin className="size-4 shrink-0 text-[#8b5cf6]" />
              <div>
                <p className="font-mono text-[10px] uppercase text-slate-400">Location</p>
                <p className="text-xs font-medium text-slate-200">{profile.location}</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="glass-panel glass-panel-hover relative overflow-hidden rounded-2xl p-6 md:col-span-5"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#8b5cf6]/20 blur-3xl"
          />
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#c4b5fd]">
              Engineering Snapshot
            </span>
            <Sparkles className="size-4 text-[#c6ff4d]" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/10 bg-black/30 p-3">
              <p className="font-mono text-[11px] text-slate-400">Featured Projects</p>
              <p className="mt-1 text-2xl font-bold text-white">{projects.length}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-3">
              <p className="font-mono text-[11px] text-slate-400">Expertise Domains</p>
              <p className="mt-1 text-2xl font-bold text-[#c6ff4d]">{expertiseCategories.length}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-3">
              <p className="font-mono text-[11px] text-slate-400">Workshops Led</p>
              <p className="mt-1 text-2xl font-bold text-white">6+</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-3">
              <p className="font-mono text-[11px] text-slate-400">Students Mentored</p>
              <p className="mt-1 text-2xl font-bold text-[#c4b5fd]">400+</p>
            </div>
          </div>

          <div className="mt-4">
            <p className="font-mono text-[11px] text-slate-400">Core Stack Focus</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {topStacks.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-200"
                >
                  <Code2 className="size-3 text-[#c6ff4d]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
