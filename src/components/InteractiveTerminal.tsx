import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import {
  achievements,
  certifications,
  contactInfo,
  experiences,
  expertiseCategories,
  profile,
  projects,
} from "@/data/portfolio";

type Entry = {
  id: number;
  kind: "in" | "out";
  content: ReactNode;
};

type InteractiveTerminalProps = {
  onViewResume?: () => void;
};

const COMMAND_DOCS: Record<string, string> = {
  help: "list available commands",
  about: "show education & background",
  projects: "list featured projects",
  expertise: "show 6 technical expertise domains",
  experience: "list leadership & campus roles",
  achievements: "list honors & badges",
  certifications: "list verified certifications",
  contact: "show verified contact links",
  resume: "open resume preview modal",
  whoami: "display developer identity",
  clear: "clear terminal output",
};

function evaluateCommand(raw: string, onViewResume?: () => void): ReactNode {
  const cmd = raw.trim().toLowerCase();
  switch (cmd) {
    case "help":
      return (
        <ul className="space-y-1 text-xs">
          {Object.entries(COMMAND_DOCS).map(([k, desc]) => (
            <li key={k} className="flex gap-3">
              <span className="w-28 shrink-0 font-semibold text-[#c6ff4d]">{k}</span>
              <span className="text-slate-400">{desc}</span>
            </li>
          ))}
        </ul>
      );
    case "whoami":
      return (
        <div className="space-y-1 text-xs">
          <p className="font-semibold text-[#c6ff4d]">
            {profile.name} ({profile.handle})
          </p>
          <p className="text-slate-300">{profile.role}</p>
          <p className="text-slate-400">
            {profile.location} · {profile.university}
          </p>
        </div>
      );
    case "about":
      return <p className="text-xs leading-relaxed text-slate-300">{profile.about}</p>;
    case "projects":
      return (
        <ul className="space-y-2 text-xs">
          {projects.map((p, i) => (
            <li key={p.id}>
              <span className="font-semibold text-[#c6ff4d]">
                {String(i + 1).padStart(2, "0")}. {p.name}
              </span>{" "}
              <span className="text-slate-500">[{p.status}]</span> —{" "}
              <span className="text-slate-300">{p.tagline}</span>
            </li>
          ))}
        </ul>
      );
    case "expertise":
      return (
        <ul className="space-y-1.5 text-xs">
          {expertiseCategories.map((c) => (
            <li key={c.code}>
              <span className="text-[#c4b5fd]">
                {c.code} {c.title}:
              </span>{" "}
              <span className="text-slate-300">{c.primary.join(", ")}</span>
            </li>
          ))}
        </ul>
      );
    case "experience":
      return (
        <ul className="space-y-1.5 text-xs">
          {experiences.map((e) => (
            <li key={`${e.organization}-${e.role}`}>
              <span className="font-semibold text-[#c6ff4d]">{e.role}</span>{" "}
              <span className="text-slate-500">({e.organization})</span>
            </li>
          ))}
        </ul>
      );
    case "achievements":
      return (
        <ul className="space-y-1.5 text-xs">
          {achievements.map((a) => (
            <li key={a.title}>
              <span className="font-semibold text-[#c6ff4d]">{a.title}</span>{" "}
              <span className="text-slate-500">({a.period})</span>
            </li>
          ))}
        </ul>
      );
    case "certifications":
      return (
        <ul className="space-y-1 text-xs">
          {certifications.map((c) => (
            <li key={c.name}>
              <span className="text-cyan-300">{c.name}</span>{" "}
              <span className="text-slate-500">— {c.issuer}</span>
            </li>
          ))}
        </ul>
      );
    case "contact":
      return (
        <div className="space-y-1 text-xs">
          <p className="text-slate-300">
            Email: <span className="text-[#c6ff4d]">{contactInfo.email}</span>
          </p>
          <p className="text-slate-400">
            {contactInfo.links.map((l) => `${l.label}: ${l.handle}`).join(" · ")}
          </p>
        </div>
      );
    case "resume":
      onViewResume?.();
      return <p className="text-xs text-[#c6ff4d]">Opening Resume Preview modal...</p>;
    default:
      return (
        <p className="text-xs text-rose-300">
          Unknown command: <span className="font-semibold">{raw}</span>. Type{" "}
          <span className="text-[#c6ff4d]">help</span> to see supported commands.
        </p>
      );
  }
}

export function InteractiveTerminal({ onViewResume }: InteractiveTerminalProps) {
  const [entries, setEntries] = useState<Entry[]>([
    {
      id: 0,
      kind: "out",
      content: (
        <p className="text-xs text-slate-400">
          ALLENKI.SYS Terminal — Type{" "}
          <span className="font-semibold text-[#c6ff4d]">help</span> or click a command below.
        </p>
      ),
    },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev].slice(0, 30));
    setHistoryIdx(-1);

    if (trimmed.toLowerCase() === "clear") {
      setEntries([]);
      setInput("");
      return;
    }

    const inId = nextId.current++;
    const outId = nextId.current++;
    setEntries((prev) => [
      ...prev.slice(-36),
      { id: inId, kind: "in", content: trimmed },
      { id: outId, kind: "out", content: evaluateCommand(trimmed, onViewResume) },
    ]);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(historyIdx + 1, history.length - 1);
      if (next >= 0 && history[next]) {
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = historyIdx - 1;
      if (next < 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        setHistoryIdx(next);
        setInput(history[next] ?? "");
      }
    }
  };

  return (
    <section id="terminal" aria-label="Interactive Developer Terminal" className="mx-auto max-w-6xl px-5 py-10">
      <div className="glass-panel overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/40 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-rose-400/80" />
            <span className="size-2.5 rounded-full bg-amber-400/80" />
            <span className="size-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
              <TerminalIcon className="size-3.5 text-[#c6ff4d]" />
              allenki@sys:~
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["help", "projects", "expertise", "experience", "resume", "clear"].map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => {
                  runCommand(cmd);
                  inputRef.current?.focus();
                }}
                className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300 transition-colors hover:border-[#c6ff4d]/50 hover:text-[#c6ff4d]"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        <div
          role="log"
          aria-live="polite"
          onClick={() => inputRef.current?.focus()}
          className="max-h-72 min-h-[210px] space-y-2.5 overflow-y-auto p-4 font-mono"
        >
          {entries.map((entry) =>
            entry.kind === "in" ? (
              <div key={entry.id} className="flex items-center gap-2 text-xs">
                <span className="text-[#c6ff4d]">$</span>
                <span className="text-white">{entry.content}</span>
              </div>
            ) : (
              <div key={entry.id} className="pl-4">
                {entry.content}
              </div>
            ),
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="flex items-center gap-2 border-t border-white/10 bg-black/30 px-4 py-3 font-mono"
        >
          <label htmlFor="os-terminal-input" className="text-xs font-semibold text-[#c6ff4d]">
            $
          </label>
          <input
            ref={inputRef}
            id="os-terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (try: help, expertise, experience, projects)..."
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent text-xs text-white placeholder:text-slate-500 focus:outline-none"
          />
        </form>
      </div>
    </section>
  );
}
