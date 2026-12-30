import { motion } from "framer-motion";
import { ArrowUpRight, Bot, Eye, Globe, Layers, Server } from "lucide-react";

const CAPABILITIES = [
  {
    code: "01 · WEB ENGINEERING",
    icon: Globe,
    title: "Full-Stack Web Applications",
    summary:
      "Building responsive, database-driven applications from frontend interfaces to backend APIs and deployment.",
    bullets: [
      "React and TypeScript applications",
      "Node.js and Express.js development",
      "Database integration",
      "API integration and deployment",
    ],
    cta: "BUILD WEB APPLICATIONS",
    href: "#projects",
  },
  {
    code: "02 · ARTIFICIAL INTELLIGENCE",
    icon: Bot,
    title: "AI-Powered Applications",
    summary:
      "Integrating generative AI and machine learning into practical applications and intelligent developer tools.",
    bullets: [
      "Gemini API integration",
      "LLM-powered applications",
      "Structured AI outputs",
      "Intelligent automation",
    ],
    cta: "INTEGRATE AI",
    href: "#projects",
  },
  {
    code: "03 · COMPUTER VISION",
    icon: Eye,
    title: "Computer Vision & Intelligent Monitoring",
    summary:
      "Developing vision-based systems for object detection, image analysis and real-world monitoring.",
    bullets: [
      "YOLO-based object detection",
      "OpenCV image processing",
      "AI-powered safety monitoring",
      "Visual analysis pipelines",
    ],
    cta: "BUILD VISION SYSTEMS",
    href: "#projects",
  },
  {
    code: "04 · BACKEND ENGINEERING",
    icon: Server,
    title: "API & Backend Development",
    summary:
      "Designing application backends, integrating services and developing structured API-driven systems.",
    bullets: [
      "REST API development",
      "Node.js and Express.js",
      "Supabase integration",
      "API validation and service integration",
    ],
    cta: "BUILD BACKEND SYSTEMS",
    href: "#projects",
  },
  {
    code: "05 · PRODUCT DEVELOPMENT",
    icon: Layers,
    title: "MVPs & Technical Prototypes",
    summary:
      "Turning ideas into functional prototypes, hackathon solutions and working software products.",
    bullets: [
      "Rapid application prototyping",
      "End-to-end development",
      "AI and cloud integration",
      "Technical problem-solving",
    ],
    cta: "BUILD A PROTOTYPE",
    href: "#contact",
  },
];

export function WhatICanBuildSection() {
  return (
    <section
      id="capabilities"
      aria-label="What I Can Build"
      className="mx-auto max-w-6xl px-5 py-14"
    >
      <div className="mb-8 flex items-end justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c6ff4d]">
            WHAT I CAN BUILD
          </p>
          <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-white">
            Engineering solutions, from intelligent applications to scalable software systems.
          </h2>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CAPABILITIES.map((cap, idx) => {
          const Icon = cap.icon;
          return (
            <motion.article
              key={cap.code}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#c6ff4d]">
                    {cap.code}
                  </span>
                  <div className="flex size-8 items-center justify-center rounded-lg border border-[#c6ff4d]/30 bg-[#c6ff4d]/10 text-[#c6ff4d]">
                    <Icon className="size-4" />
                  </div>
                </div>

                <h3 className="mt-3 text-lg font-semibold text-white">{cap.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{cap.summary}</p>

                <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs text-slate-300">
                  {cap.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2">
                      <span className="size-1 rounded-full bg-[#c6ff4d]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={cap.href}
                className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#c6ff4d] hover:underline"
              >
                {cap.cta}
                <ArrowUpRight className="size-3.5" />
              </a>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
