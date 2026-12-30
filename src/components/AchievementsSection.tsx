import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import { achievements, certifications } from "@/data/portfolio";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      aria-label="Achievements and Recognition"
      className="mx-auto max-w-6xl px-5 py-14"
    >
      <div className="mb-8 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c6ff4d]">
            ACHIEVEMENTS &amp; RECOGNITION
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-white">
            Honors, Milestones &amp; Certifications
          </h2>
        </div>
        <Award className="size-5 text-[#c6ff4d]" />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Achievements & Honors */}
        <div className="space-y-3 lg:col-span-7">
          {achievements.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="glass-panel glass-panel-hover rounded-2xl p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-[#8b5cf6]/15 px-2 py-0.5 font-mono text-[11px] text-[#c4b5fd]">
                  {item.badge}
                </span>
                <span className="font-mono text-[11px] text-slate-400">{item.period}</span>
              </div>
              <h3 className="mt-2 text-sm font-semibold text-white">{item.title}</h3>
              <p className="mt-0.5 font-mono text-[11px] text-[#c6ff4d]">{item.org}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.detail}</p>
            </motion.article>
          ))}
        </div>

        {/* Certifications */}
        <div className="glass-panel rounded-2xl p-6 lg:col-span-5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#c6ff4d]">
            <BadgeCheck className="size-4" />
            <span>Verified Certifications</span>
          </div>

          <div className="mt-4 space-y-2.5">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3"
              >
                <span className="text-xs font-medium text-white">{cert.name}</span>
                <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                  {cert.issuer}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
