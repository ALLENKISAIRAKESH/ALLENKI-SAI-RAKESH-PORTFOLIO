import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Copy, FileText, FolderGit2, Search, Terminal, X } from "lucide-react";
import { contactInfo, projects, type ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onViewResume: () => void;
  onOpenAdmin?: () => void;
};

type PaletteAction = {
  id: string;
  group: "Navigate" | "Projects" | "Actions";
  label: string;
  hint?: string;
  run: () => void;
};

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onViewResume,
  onOpenAdmin,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIdx(0);
    }
  }, [open]);

  const actions = useMemo<PaletteAction[]>(() => {
    const jump = (hash: string, focusId?: string) => {
      onClose();
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      if (focusId) {
        window.setTimeout(() => document.getElementById(focusId)?.focus(), 300);
      }
    };

    const navActions: PaletteAction[] = [
      { id: "nav-about", group: "Navigate", label: "About Me & Stats", hint: "#about", run: () => jump("#about") },
      { id: "nav-capabilities", group: "Navigate", label: "What I Can Build", hint: "#capabilities", run: () => jump("#capabilities") },
      { id: "nav-expertise", group: "Navigate", label: "Technical Expertise", hint: "#expertise", run: () => jump("#expertise") },
      { id: "nav-projects", group: "Navigate", label: "Featured Projects", hint: "#projects", run: () => jump("#projects") },
      { id: "nav-experience", group: "Navigate", label: "Experience & Leadership", hint: "#experience", run: () => jump("#experience") },
      { id: "nav-achievements", group: "Navigate", label: "Achievements & Certifications", hint: "#achievements", run: () => jump("#achievements") },
      { id: "nav-terminal", group: "Navigate", label: "Focus Developer Terminal", hint: "#terminal", run: () => jump("#terminal", "os-terminal-input") },
      { id: "nav-contact", group: "Navigate", label: "Contact & Social Links", hint: "#contact", run: () => jump("#contact") },
    ];

    const projectActions: PaletteAction[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      label: `Inspect Case Study: ${p.name}`,
      hint: p.status,
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    const quickActions: PaletteAction[] = [
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Resume Preview",
        hint: "Modal",
        run: () => {
          onClose();
          onViewResume();
        },
      },
      ...(onOpenAdmin
        ? [
            {
              id: "act-admin",
              group: "Actions" as const,
              label: "Open Admin Panel",
              hint: "Supabase",
              run: () => {
                onClose();
                onOpenAdmin();
              },
            },
          ]
        : []),
      {
        id: "act-email",
        group: "Actions",
        label: copied ? "Email Copied!" : `Copy Email (${contactInfo.email})`,
        hint: "Clipboard",
        run: async () => {
          try {
            await navigator.clipboard.writeText(contactInfo.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
          } catch {
            // ignore clipboard errors in restricted environments
          }
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub Profile",
        hint: "External",
        run: () => {
          window.open(contactInfo.links[0].url, "_blank", "noreferrer");
          onClose();
        },
      },
    ];

    return [...navActions, ...projectActions, ...quickActions];
  }, [copied, onClose, onSelectProject, onViewResume, onOpenAdmin]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint?.toLowerCase().includes(q) ?? false),
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel w-full max-w-lg overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <Search className="size-4 shrink-0 text-[#c6ff4d]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") onClose();
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
                  }
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIdx((i) =>
                      filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
                    );
                  }
                  if (e.key === "Enter" && filtered[activeIdx]) {
                    e.preventDefault();
                    filtered[activeIdx].run();
                  }
                }}
                placeholder="Jump to section, project, or action..."
                aria-label="Command palette search"
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center font-mono text-xs text-slate-400">
                  No matching commands for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item, idx) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={item.run}
                        onMouseEnter={() => setActiveIdx(idx)}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-xs transition-colors",
                          idx === activeIdx
                            ? "bg-[#c6ff4d]/15 text-[#c6ff4d]"
                            : "text-slate-200 hover:bg-white/5",
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          {item.group === "Projects" ? (
                            <FolderGit2 className="size-3.5 shrink-0 opacity-80" />
                          ) : item.id === "act-resume" ? (
                            <FileText className="size-3.5 shrink-0 opacity-80" />
                          ) : item.group === "Actions" ? (
                            copied && item.id === "act-email" ? (
                              <Check className="size-3.5 shrink-0 text-[#c6ff4d]" />
                            ) : (
                              <Copy className="size-3.5 shrink-0 opacity-80" />
                            )
                          ) : (
                            <Terminal className="size-3.5 shrink-0 opacity-80" />
                          )}
                          <span>{item.label}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                          {item.hint}
                          <ArrowRight className="size-3" />
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-black/30 px-4 py-2 font-mono text-[10px] text-slate-400">
              <span>↑↓ navigate · Enter select</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
