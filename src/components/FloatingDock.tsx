import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Cpu,
  Home,
  Layers,
  Network,
  Search,
  Terminal,
} from "lucide-react";

type FloatingDockProps = {
  onOpenPalette: () => void;
};

const DOCK_ITEMS = [
  { label: "Home", href: "#top", icon: Home },
  { label: "Build", href: "#capabilities", icon: Cpu },
  { label: "Expertise", href: "#expertise", icon: Network },
  { label: "Projects", href: "#projects", icon: Layers },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Honors", href: "#achievements", icon: Award },
  { label: "Terminal", href: "#terminal", icon: Terminal },
];

export function FloatingDock({ onOpenPalette }: FloatingDockProps) {
  return (
    <nav
      aria-label="Quick Floating Dock"
      className="fixed bottom-4 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 rounded-2xl border border-white/10 bg-[#0b1018]/75 px-2.5 py-1.5 opacity-85 shadow-xl backdrop-blur-xl transition-opacity hover:opacity-100 md:flex"
    >
      {DOCK_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <motion.a
            key={item.label}
            href={item.href}
            whileHover={{ y: -4, scale: 1.12 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 380, damping: 22 }}
            title={item.label}
            aria-label={item.label}
            className="group relative flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-[#c6ff4d]/50 hover:bg-[#c6ff4d]/15 hover:text-[#c6ff4d]"
          >
            <Icon className="size-3.5" />
            <span className="pointer-events-none absolute -top-8 rounded-md border border-white/10 bg-[#07090d] px-2 py-0.5 font-mono text-[10px] text-white opacity-0 shadow transition-opacity group-hover:opacity-100">
              {item.label}
            </span>
          </motion.a>
        );
      })}

      <span aria-hidden className="mx-1 h-5 w-px bg-white/15" />

      <motion.button
        type="button"
        onClick={onOpenPalette}
        whileHover={{ y: -4, scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 380, damping: 22 }}
        aria-label="Open command palette from dock"
        title="Command Palette (Ctrl+K)"
        className="flex h-9 items-center gap-1.5 rounded-xl border border-[#c6ff4d]/40 bg-[#c6ff4d]/15 px-2.5 font-mono text-[11px] font-semibold text-[#c6ff4d]"
      >
        <Search className="size-3.5" />
        <span>Ctrl+K</span>
      </motion.button>
    </nav>
  );
}
