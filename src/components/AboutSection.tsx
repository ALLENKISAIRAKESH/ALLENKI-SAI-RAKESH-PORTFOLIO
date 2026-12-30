import { motion } from "framer-motion";
import { Terminal as TerminalIcon } from "lucide-react";

const STATS = [
  {
    value: "5+",
    label: "Projects Built",
    sub: "Software, AI and computer vision",
  },
  {
    value: "7",
    label: "Virtual Internships",
    sub: "AICTE · EduSkills & Industry Programs",
  },
  {
    value: "8.55",
    label: "CGPA",
    sub: "Academic performance",
  },
  {
    value: "400+",
    label: "Students Reached",
    sub: "Community and event engagement",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Me"
      className="mx-auto max-w-6xl px-5 py-14"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c6ff4d]">
            01 · ABOUT ME
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Building intelligent systems. Engineering meaningful solutions.
          </h2>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-[#c6ff4d]/30 bg-[#c6ff4d]/10 px-3 py-1 font-mono text-[11px] text-[#c6ff4d]">
          <span className="size-1.5 animate-pulse rounded-full bg-[#c6ff4d]" />
          Open to opportunities · 2027 Internships
        </span>
      </div>

      {/* Two-Column Editorial Layout */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Editorial Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base lg:col-span-7"
        >
          <p>
            I&apos;m <span className="font-semibold text-white">Allenki Sai Rakesh</span>, a Computer
            Science undergraduate at Marri Laxman Reddy Institute of Technology and Management
            (MLRITM), Hyderabad, passionate about software engineering, artificial intelligence, and
            building technology that solves real-world problems.
          </p>

          <p>
            My work spans full-stack development, AI/ML, and computer vision. I enjoy taking ideas
            from concept to implementation — designing application architectures, developing backend
            services, integrating intelligent models, and building user-facing applications. Through
            projects like <span className="text-white">SafeWatch</span>,{" "}
            <span className="text-white">StrataForge</span>, and{" "}
            <span className="text-white">MEDADAPT</span>, I&apos;ve explored how software and AI can
            address practical challenges.
          </p>

          <p>
            Beyond development, I&apos;m actively involved in the student technology ecosystem. I
            serve as an <span className="text-white">AWS Student Builder Group Leader</span>,{" "}
            <span className="text-white">Google Gemini Student Ambassador</span>, and{" "}
            <span className="text-white">GeeksforGeeks Campus Mantri</span>. These experiences allow
            me to contribute to technical communities, organize learning initiatives, and help
            students explore emerging technologies.
          </p>

          <p>
            I believe in learning by building, experimenting with new technologies, and turning
            technical curiosity into working solutions. I&apos;m continuously exploring software
            engineering, intelligent systems, cloud technologies, and collaborative product
            development.
          </p>

          <p className="pt-2 font-mono text-xs tracking-wide text-[#c6ff4d]">
            Currently building · Continuously learning · Always exploring.
          </p>
        </motion.div>

        {/* Right: Terminal-Style Identity Panel */}
        <motion.aside
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          aria-label="Terminal profile panel"
          className="glass-panel overflow-hidden rounded-2xl border border-white/15 lg:col-span-5"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-rose-400/80" />
              <span className="size-2.5 rounded-full bg-amber-400/80" />
              <span className="size-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
              <TerminalIcon className="size-3.5 text-[#c6ff4d]" />
              rakesh@allenki:~/profile
            </span>
          </div>

          <div className="space-y-4 p-5 font-mono text-xs">
            <div>
              <p className="text-[#c6ff4d]">$ whoami</p>
              <p className="mt-1 font-semibold text-white">Allenki Sai Rakesh</p>
              <p className="text-slate-400">Computer Science Undergraduate · Software Developer</p>
            </div>

            <div>
              <p className="text-[#c6ff4d]">$ current_focus</p>
              <p className="mt-1 text-slate-200">
                AI Engineering · Full-Stack Development · Computer Vision
              </p>
            </div>

            <div>
              <p className="text-[#c6ff4d]">$ community_roles</p>
              <ul className="mt-1 space-y-1 text-slate-200">
                <li>AWS Student Builder Group Leader</li>
                <li>Google Gemini Student Ambassador</li>
                <li>GeeksforGeeks Campus Mantri</li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#c6ff4d]/25 bg-[#c6ff4d]/[0.06] p-3">
              <p className="text-[#c6ff4d]">$ status</p>
              <div className="mt-1 flex items-center gap-2">
                <span className="rounded bg-[#c6ff4d] px-1.5 py-0.5 text-[10px] font-bold text-[#07090d]">
                  BUILDING
                </span>
                <span className="text-slate-300">Learning and engineering new ideas.</span>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>

      {/* 4 Compact Statistics Underneath */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            className="glass-panel glass-panel-hover rounded-2xl p-5"
          >
            <p className="font-mono text-3xl font-bold text-[#c6ff4d]">{stat.value}</p>
            <p className="mt-1 text-sm font-semibold text-white">{stat.label}</p>
            <p className="mt-0.5 text-xs text-slate-400">{stat.sub}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
