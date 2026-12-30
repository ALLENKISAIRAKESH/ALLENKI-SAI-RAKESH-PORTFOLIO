import { useState } from "react";
import { Check, Copy, ExternalLink, Mail } from "lucide-react";
import { contactInfo, profile } from "@/data/portfolio";

type LabAndContactSectionProps = {
  onOpenAdmin?: () => void;
};

export function LabAndContactSection({ onOpenAdmin }: LabAndContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Contact */}
      <section id="contact" aria-label="Contact" className="mx-auto max-w-6xl px-5 py-14">
        <div className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#c6ff4d]/15 blur-3xl"
          />
          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c6ff4d]">
                CONNECT
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Let&apos;s build something meaningful.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Open to software engineering, AI/ML, and full-stack opportunities, plus developer
                community collaborations.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:min-w-[300px]">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/35 px-4 py-3">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <Mail className="size-4 shrink-0 text-[#c6ff4d]" />
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="truncate font-mono text-xs text-white hover:text-[#c6ff4d]"
                  >
                    {contactInfo.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-200 hover:border-[#c6ff4d]/50"
                >
                  {copied ? <Check className="size-3.5 text-[#c6ff4d]" /> : <Copy className="size-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {contactInfo.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-[#c6ff4d]/40 hover:text-[#c6ff4d]"
                  >
                    {link.label}
                    <ExternalLink className="size-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 pb-24 pt-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-xs text-slate-500 sm:flex-row">
          <p className="font-mono">
            {profile.brand} · {profile.name}
          </p>
          <div className="flex items-center gap-4">
            <p>© {new Date().getFullYear()} {profile.name}. Engineering AI. Building Systems.</p>
            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="font-mono text-[11px] text-slate-500 underline-offset-2 hover:text-[#c6ff4d] hover:underline"
              >
                Admin
              </button>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}
