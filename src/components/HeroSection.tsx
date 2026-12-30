import { useEffect, useState, type MouseEvent as ReactMouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Award, Cpu, ExternalLink, FileText, Mail, Sparkles, Terminal } from "lucide-react";
import { contactInfo, profile } from "@/data/portfolio";

type HeroSectionProps = {
  onViewResume: () => void;
};

const ROLES = [
  "AWS Student Builder Group Leader",
  "Google Gemini Student Ambassador",
  "GeeksforGeeks Campus Mantri",
  "Former GfG Student Chapter VP",
  "GDG On Campus Associate Lead",
  "Software Developer",
  "AI/ML Engineer",
  "Full-Stack Developer",
  "Computer Vision Developer",
  "AI Systems Builder",
];

const MARQUEE_ITEMS = [
  "PYTHON",
  "TYPESCRIPT",
  "REACT",
  "GOOGLE GEMINI API",
  "OPENCV",
  "NODE.JS",
  "AUTONOMOUS AGENTS",
  "AWS CLOUD",
  "TAILWIND CSS",
  "LINUX",
];

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%";

function useTypewriter(words: string[], paused: boolean) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (paused) return;
    const current = words[wordIndex % words.length];
    const delay = deleting ? 40 : text === current ? 2200 : 75;

    const timer = window.setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      } else if (deleting) {
        setText(current.slice(0, text.length - 1));
      } else {
        setText(current.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [words, wordIndex, text, deleting, paused]);

  return text;
}

function ScrambleBadge({ text }: { text: string }) {
  const [display, setDisplay] = useState(text);

  const triggerScramble = () => {
    let frame = 0;
    const id = window.setInterval(() => {
      frame += 1;
      setDisplay(
        text
          .split("")
          .map((ch, idx) => {
            if (ch === " " || ch === "·") return ch;
            if (idx < frame / 2) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );
      if (frame >= text.length * 2) {
        window.clearInterval(id);
        setDisplay(text);
      }
    }, 24);
  };

  return (
    <button
      type="button"
      onMouseEnter={triggerScramble}
      onClick={triggerScramble}
      className="inline-flex items-center gap-2.5 border border-[var(--accent,#c6ff4d)]/35 bg-[var(--accent,#c6ff4d)]/[0.07] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent,#c6ff4d)] transition-colors hover:bg-[var(--accent,#c6ff4d)]/15"
    >
      <span className="size-2 animate-pulse rounded-full bg-[var(--accent,#c6ff4d)]" />
      <span>{display}</span>
    </button>
  );
}

export function HeroSection({ onViewResume }: HeroSectionProps) {
  const [rolePaused, setRolePaused] = useState(false);
  const typedRole = useTypewriter(ROLES, rolePaused);

  // 3D tilt physics for right-hand HUD portrait card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 20,
  });

  const handleCardMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetCardTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      aria-label="Hero"
      className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-between px-5 pb-24 pt-10"
    >

      {/* Left Vertical Social Rail */}
      <div
        aria-label="Social links rail"
        className="fixed bottom-0 left-5 z-30 hidden flex-col items-center gap-4 2xl:flex"
      >
        <a
          href={contactInfo.links[0].url}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="text-slate-400 transition-colors hover:text-[var(--accent,#c6ff4d)]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.73.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
          </svg>
        </a>
        <a
          href={contactInfo.links[1].url}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="text-slate-400 transition-colors hover:text-[var(--accent,#c6ff4d)]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
            <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.86-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z" />
          </svg>
        </a>
        <a
          href={contactInfo.links[2].url}
          target="_blank"
          rel="noreferrer"
          aria-label="Credly"
          title="Credly"
          className="text-slate-400 transition-colors hover:text-[#c6ff4d]"
        >
          <Award className="size-4" />
        </a>
        <a
          href={contactInfo.links[3].url}
          target="_blank"
          rel="noreferrer"
          aria-label="LeetCode"
          title="LeetCode"
          className="text-slate-400 transition-colors hover:text-[#c6ff4d]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
            <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
          </svg>
        </a>
        <a
          href={contactInfo.links[4].url}
          target="_blank"
          rel="noreferrer"
          aria-label="GeeksforGeeks"
          title="GeeksforGeeks"
          className="text-slate-400 transition-colors hover:text-[#c6ff4d]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
            <path d="M21.45 14.315c-.143.28-.334.532-.565.745a3.691 3.691 0 0 1-1.104.695 4.51 4.51 0 0 1-3.116-.016 3.79 3.79 0 0 1-2.135-2.078 3.571 3.571 0 0 1-.13-.353h7.418a4.26 4.26 0 0 1-.368 1.011zm-12.567-.335a3.79 3.79 0 0 1-2.135 2.078 4.51 4.51 0 0 1-3.116.016 3.691 3.691 0 0 1-1.104-.695 2.668 2.668 0 0 1-.565-.745 4.26 4.26 0 0 1-.368-1.011h7.418c-.035.12-.078.238-.13.357zM23.97 10.977a.36.36 0 0 0-.356-.306h-8.196a3.553 3.553 0 0 1 1.77-1.662 4.188 4.188 0 0 1 3.091-.052 3.49 3.49 0 0 1 1.298.918.356.356 0 0 0 .516-.016l1.39-1.462a.358.358 0 0 0-.013-.51 6.086 6.086 0 0 0-2.114-1.362 6.734 6.734 0 0 0-4.962.083 6.235 6.235 0 0 0-3.71 4.064h-1.368a6.235 6.235 0 0 0-3.71-4.064 6.734 6.734 0 0 0-4.962-.083A6.086 6.086 0 0 0 .53 7.887a.358.358 0 0 0-.013.51l1.39 1.462a.356.356 0 0 0 .516.016 3.49 3.49 0 0 1 1.298-.918 4.188 4.188 0 0 1 3.091.052 3.553 3.553 0 0 1 1.77 1.662H.386a.36.36 0 0 0-.356.306A6.47 6.47 0 0 0 0 12.01c0 .548.067 1.08.194 1.59a6.453 6.453 0 0 0 1.48 2.665 6.13 6.13 0 0 0 2.133 1.474 6.847 6.847 0 0 0 5.057-.028 6.197 6.197 0 0 0 3.136-2.996 6.197 6.197 0 0 0 3.136 2.996 6.847 6.847 0 0 0 5.057.028 6.13 6.13 0 0 0 2.133-1.474 6.453 6.453 0 0 0 1.48-2.665A6.77 6.77 0 0 0 24 12.01c0-.352-.01-.697-.03-1.033z" />
          </svg>
        </a>
        <a
          href={contactInfo.links[5].url}
          target="_blank"
          rel="noreferrer"
          aria-label="AWS Builder Community"
          title="AWS Builder Community"
          className="text-slate-400 transition-colors hover:text-[#c6ff4d]"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
            <path d="M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.024c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.216-.32.264-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.846.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.024.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.024.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.064.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.703 0 .223.08.415.24.566.159.152.454.304.878.44l1.133.358c.575.184.99.44 1.238.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.735.167-1.142.167zm1.585 3.688c-2.618 1.932-6.417 2.961-9.688 2.961-4.582 0-8.71-1.692-11.83-4.502-.24-.216-.024-.51.264-.343 3.376 1.963 7.55 3.144 11.86 3.144 2.905 0 6.107-.606 9.048-1.852.447-.191.822.296.346.592zm1.093-1.245c-.336-.43-2.211-.2-3.058-.104-.255.032-.295-.191-.064-.35 1.493-1.054 3.944-.75 4.23-.399.288.359-.08 2.81-1.477 3.983-.215.183-.423.088-.327-.152.311-.782 1.013-2.546.696-2.978z" />
          </svg>
        </a>
        <span aria-hidden className="h-16 w-px bg-white/15" />
      </div>

      {/* Right Vertical Email Rail */}
      <div className="fixed bottom-0 right-5 z-30 hidden flex-col items-center gap-4 2xl:flex">
        <a
          href={`mailto:${contactInfo.email}`}
          className="font-mono text-[11px] tracking-widest text-slate-400 transition-colors hover:text-[var(--accent,#c6ff4d)]"
          style={{ writingMode: "vertical-rl" }}
        >
          {contactInfo.email}
        </a>
        <span aria-hidden className="h-16 w-px bg-white/15" />
      </div>

      {/* Main Split Hero */}
      <div className="relative z-10 my-auto grid items-center gap-12 py-4 lg:grid-cols-12">
        {/* Left: Editorial Hero */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7"
        >
          <ScrambleBadge text="OPEN TO WORK" />

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-[#c6ff4d] via-[#22d3ee] to-[#c4b5fd] bg-clip-text text-transparent">
              {profile.name}
            </span>
            .
            <span className="mt-2 block text-slate-200">
              I engineer AI-powered applications and intelligent systems.
            </span>
          </h1>

          <div
            onMouseEnter={() => setRolePaused(true)}
            onMouseLeave={() => setRolePaused(false)}
            className="mt-5 flex min-h-[1.5rem] items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-slate-400 sm:text-sm"
          >
            <Sparkles className="size-3.5 shrink-0 text-[#c6ff4d]" />
            <span>Role:</span>
            <span className="border-r-2 border-[#c6ff4d] pr-1 text-[#c6ff4d]">
              {typedRole}
            </span>
          </div>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
            {profile.intro}
          </p>

          {/* Sharp CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-[var(--accent,#c6ff4d)] px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[#07090d] shadow-[0_0_24px_rgba(198,255,77,0.25)] transition-transform hover:scale-[1.03]"
            >
              View Projects
              <ArrowDown className="size-4" />
            </a>
            <a
              href="#terminal"
              onClick={() => {
                window.setTimeout(() => {
                  document.getElementById("os-terminal-input")?.focus();
                }, 300);
              }}
              className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.04] px-5 py-3 font-mono text-xs uppercase tracking-wider text-white transition-colors hover:border-[var(--accent,#c6ff4d)]/60 hover:text-[var(--accent,#c6ff4d)]"
            >
              <Terminal className="size-4" />
              Launch Terminal
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-3 py-3 font-mono text-xs uppercase tracking-wider text-slate-300 transition-colors hover:text-[var(--accent,#c6ff4d)]"
            >
              <Mail className="size-4" />
              Contact Me
            </a>
          </div>

          {/* Live Proof Strip */}
          <div className="mt-8 grid max-w-lg grid-cols-3 gap-3 border-t border-white/10 pt-5">
            <div>
              <p className="font-mono text-lg font-bold text-white">5+</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                AI &amp; Web Systems
              </p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[var(--accent,#c6ff4d)]">400+</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Devs Mentored
              </p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#22d3ee]">#8459</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Gemini Ambassador
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: 3D Interactive Cybernetic Developer ID Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col items-center justify-center lg:col-span-5"
          style={{ perspective: 1000 }}
        >
          <motion.div
            onMouseMove={handleCardMouseMove}
            onMouseLeave={resetCardTilt}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="glass-panel relative flex w-full max-w-[360px] flex-col items-center rounded-3xl border border-white/15 p-6 shadow-2xl"
          >
            {/* Top Telemetry Chrome */}
            <div className="mb-5 flex w-full items-center justify-between font-mono text-[10px] text-slate-400">
              <span className="inline-flex items-center gap-1.5 text-[#c6ff4d]">
                <Cpu className="size-3.5" />
                AI &amp; SOFTWARE ENGINEERING
              </span>
              <span>HYDERABAD, INDIA</span>
            </div>

            {/* Portrait + Dual Counter-Rotating HUD Rings */}
            <div className="relative flex size-56 items-center justify-center sm:size-64">
              <motion.div
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-[#22d3ee]/45"
              />
              <motion.div
                aria-hidden
                animate={{ rotate: -360 }}
                transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2.5 rounded-full border border-dotted border-[#c6ff4d]/40"
              />
              <div
                aria-hidden
                className="absolute inset-5 rounded-full bg-gradient-to-tr from-[#c6ff4d]/25 via-[#22d3ee]/15 to-[#8b5cf6]/25 blur-2xl"
              />
              <img
                src={profile.avatar}
                alt={profile.name}
                className="relative z-10 size-44 rounded-full border-2 border-white/20 object-cover object-top shadow-2xl sm:size-52"
              />

              {/* Floating Orbit Badges */}
              <motion.span
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-3 top-8 z-20 rounded-lg border border-[#c6ff4d]/40 bg-[#0b1018]/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#c6ff4d] shadow-lg backdrop-blur-md"
              >
                Gemini AI
              </motion.span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-3 bottom-10 z-20 rounded-lg border border-[#8b5cf6]/40 bg-[#0b1018]/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#c4b5fd] shadow-lg backdrop-blur-md"
              >
                React · TS
              </motion.span>
            </div>

            {/* Bottom Card Footer: Identity + Digital Identities + View Resume */}
            <div className="mt-5 w-full space-y-3 rounded-2xl border border-white/10 bg-black/35 p-3.5 text-center">
              <div>
                <p className="text-sm font-semibold text-white">{profile.name}</p>
                <p className="mt-0.5 font-mono text-[11px] text-[#c6ff4d]">
                  AWS Student Builder Group Leader
                </p>
              </div>

              {/* Digital Identities Row */}
              <div
                aria-label="Digital identities"
                className="flex flex-wrap items-center justify-center gap-1.5 border-t border-white/10 pt-3"
              >
                <a
                  href={contactInfo.links[1].url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#22d3ee]/60 hover:text-[#22d3ee]"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="size-2.5" />
                </a>
                <a
                  href={contactInfo.links[0].url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#c6ff4d]/60 hover:text-[#c6ff4d]"
                >
                  <span>GitHub</span>
                  <ExternalLink className="size-2.5" />
                </a>
                <a
                  href={contactInfo.links[2].url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Credly badges"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#8b5cf6]/60 hover:text-[#c4b5fd]"
                >
                  <span>Credly</span>
                  <ExternalLink className="size-2.5" />
                </a>
                <a
                  href={`mailto:${contactInfo.email}`}
                  aria-label="Send email"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#c6ff4d]/60 hover:text-[#c6ff4d]"
                >
                  <Mail className="size-2.5" />
                  <span>Email</span>
                </a>
              </div>

              {/* View Resume Button */}
              <button
                type="button"
                onClick={onViewResume}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#c6ff4d] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#07090d] transition-transform hover:scale-[1.02]"
              >
                <FileText className="size-3.5" />
                View Resume
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Kinetic Tech Marquee + Scroll Cue */}
      <div className="relative z-10 mt-6 space-y-4">
        <div className="overflow-hidden border-y border-white/10 bg-black/30 py-2.5 backdrop-blur-sm">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="flex w-max items-center gap-8 whitespace-nowrap font-mono text-[11px] tracking-[0.22em] text-slate-400"
          >
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-[var(--accent,#c6ff4d)]/70" />
                <span>{item}</span>
              </span>
            ))}
          </motion.div>
        </div>

        <div className="flex justify-center">
          <a
            href="#projects"
            className="flex flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-400 transition-colors hover:text-[var(--accent,#c6ff4d)]"
          >
            <span>Scroll</span>
            <ArrowDown className="size-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
