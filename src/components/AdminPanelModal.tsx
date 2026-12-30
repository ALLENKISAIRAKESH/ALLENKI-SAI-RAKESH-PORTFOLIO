import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Database,
  FileCheck,
  Lock,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { Session } from "@supabase/supabase-js";
import { experiences as seedExperiences, type ExperienceItem } from "@/data/portfolio";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

type AdminPanelModalProps = {
  open: boolean;
  onClose: () => void;
  items: ExperienceItem[];
  source: "local" | "supabase";
  onRefresh: () => Promise<void>;
};

export function AdminPanelModal({
  open,
  onClose,
  items,
  source,
  onRefresh,
}: AdminPanelModalProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Form state for new entry
  const [kind, setKind] = useState<"Internship" | "Leadership">("Internship");
  const [organization, setOrganization] = useState("");
  const [role, setRole] = useState("");
  const [period, setPeriod] = useState("");
  const [badge, setBadge] = useState("");
  const [summary, setSummary] = useState("");
  const [offerUrl, setOfferUrl] = useState("");
  const [certUrl, setCertUrl] = useState("");
  const [verifyUrl, setVerifyUrl] = useState("");

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setStatusMsg(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) {
      setStatusMsg(`Login failed: ${error.message}`);
    } else {
      setStatusMsg("Signed in as admin.");
      setPassword("");
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setStatusMsg("Signed out.");
  };

  const uploadProofFile = async (file: File, target: "offer" | "cert") => {
    if (!supabase) return;
    setBusy(true);
    setStatusMsg(`Uploading ${file.name}...`);
    const ext = file.name.split(".").pop() || "pdf";
    const path = `${target}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage.from("proofs").upload(path, file, {
      upsert: false,
    });
    if (error) {
      setBusy(false);
      setStatusMsg(`Upload failed: ${error.message}`);
      return;
    }
    const { data } = supabase.storage.from("proofs").getPublicUrl(path);
    if (target === "offer") setOfferUrl(data.publicUrl);
    else setCertUrl(data.publicUrl);
    setBusy(false);
    setStatusMsg(`Uploaded ${file.name} cleanly.`);
  };

  const handleAddItem = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setStatusMsg(null);

    const { error } = await supabase.from("experience_items").insert({
      kind,
      organization: organization.trim(),
      role: role.trim(),
      period: period.trim(),
      badge: badge.trim() || null,
      summary: summary.trim(),
      offer_letter_url: offerUrl.trim() || null,
      certificate_url: certUrl.trim() || null,
      verification_url: verifyUrl.trim() || null,
      sort_order: 0,
    });

    setBusy(false);
    if (error) {
      setStatusMsg(`Save failed: ${error.message}`);
      return;
    }

    setOrganization("");
    setRole("");
    setPeriod("");
    setBadge("");
    setSummary("");
    setOfferUrl("");
    setCertUrl("");
    setVerifyUrl("");
    setStatusMsg("Entry saved to Supabase.");
    await onRefresh();
  };

  const handleDelete = async (id?: string) => {
    if (!supabase || !id) return;
    setBusy(true);
    const { error } = await supabase.from("experience_items").delete().eq("id", id);
    setBusy(false);
    if (error) {
      setStatusMsg(`Delete failed: ${error.message}`);
      return;
    }
    setStatusMsg("Entry deleted.");
    await onRefresh();
  };

  const handleSeedDefaults = async () => {
    if (!supabase) return;
    setBusy(true);
    setStatusMsg("Seeding verified entries...");
    const rows = seedExperiences.map((item, idx) => ({
      kind: item.kind,
      organization: item.organization,
      role: item.role,
      period: item.period,
      badge: item.badge ?? null,
      summary: item.summary,
      offer_letter_url: item.offerLetterUrl ?? null,
      certificate_url: item.certificateUrl ?? null,
      verification_url: item.verificationUrl ?? null,
      sort_order: idx + 1,
    }));
    const { error } = await supabase.from("experience_items").insert(rows);
    setBusy(false);
    if (error) {
      setStatusMsg(`Seed failed: ${error.message}`);
      return;
    }
    setStatusMsg("Seeded 11 verified entries into Supabase.");
    await onRefresh();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Admin Panel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#c6ff4d]">
                  <ShieldCheck className="size-4" />
                  <span>ALLENKI.SYS // ADMIN PANEL</span>
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Data source:{" "}
                  <span className="font-mono text-white">
                    {source === "supabase" ? "Supabase Live DB" : "Local Fallback (portfolio.ts)"}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                {session && (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300 hover:text-white"
                  >
                    <LogOut className="size-3.5" />
                    Sign Out
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close admin panel"
                  className="rounded-lg border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            {statusMsg && (
              <div className="mt-4 rounded-xl border border-[#c6ff4d]/30 bg-[#c6ff4d]/10 px-3.5 py-2 font-mono text-xs text-[#c6ff4d]">
                {statusMsg}
              </div>
            )}

            {!isSupabaseConfigured ? (
              <div className="mt-6 space-y-3 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-5 text-xs text-amber-100">
                <div className="flex items-center gap-2 font-mono font-semibold text-amber-300">
                  <Database className="size-4" />
                  <span>Supabase Not Configured Yet</span>
                </div>
                <p className="leading-relaxed">
                  Add <code className="text-[#c6ff4d]">VITE_SUPABASE_URL</code> and{" "}
                  <code className="text-[#c6ff4d]">VITE_SUPABASE_ANON_KEY</code> to{" "}
                  <code className="text-white">.env.local</code> (and Vercel Environment Variables),
                  then run <code className="text-white">supabase/schema.sql</code> in your Supabase
                  SQL Editor.
                </p>
              </div>
            ) : !session ? (
              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                  <Lock className="size-4 text-[#c6ff4d]" />
                  <span>Sign in with your Supabase Admin account</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Admin email"
                    className="rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#c6ff4d] focus:outline-none"
                  />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#c6ff4d] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className="rounded-xl bg-[#c6ff4d] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#07090d] disabled:opacity-50"
                >
                  {busy ? "Signing in..." : "Sign In"}
                </button>
              </form>
            ) : (
              <div className="mt-6 space-y-6">
                {/* Seed button when DB has no live rows yet */}
                {source === "local" && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#22d3ee]/30 bg-[#22d3ee]/10 p-4 text-xs">
                    <span className="text-slate-200">
                      Your Supabase table is empty. Seed your 11 existing entries to start editing!
                    </span>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleSeedDefaults}
                      className="rounded-lg bg-[#22d3ee] px-3 py-1.5 font-mono text-xs font-semibold text-[#07090d]"
                    >
                      Seed 11 Entries
                    </button>
                  </div>
                )}

                {/* Add New Experience + Proof Form */}
                <form
                  onSubmit={handleAddItem}
                  className="space-y-4 rounded-2xl border border-white/10 bg-black/30 p-5"
                >
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#c6ff4d]">
                    <Plus className="size-4" />
                    <span>Add Experience &amp; Proof Documents</span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <select
                      value={kind}
                      onChange={(e) => setKind(e.target.value as "Internship" | "Leadership")}
                      aria-label="Entry kind"
                      className="rounded-xl border border-white/15 bg-[#0b1018] px-3 py-2 text-xs text-white"
                    >
                      <option value="Internship">Internship</option>
                      <option value="Leadership">Leadership</option>
                    </select>
                    <input
                      type="text"
                      required
                      value={period}
                      onChange={(e) => setPeriod(e.target.value)}
                      placeholder="Duration (e.g. Nov 2026 – Jan 2027)"
                      className="rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white placeholder:text-slate-500"
                    />
                    <input
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Organization (e.g. EduSkills / AWS)"
                      className="rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white placeholder:text-slate-500"
                    />
                    <input
                      type="text"
                      required
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="Role / Title"
                      className="rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white placeholder:text-slate-500"
                    />
                  </div>

                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    placeholder="Badge (optional, e.g. Grade 'O' · 100%)"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white placeholder:text-slate-500"
                  />

                  <textarea
                    required
                    rows={2}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Concise summary of work & outcomes..."
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white placeholder:text-slate-500"
                  />

                  {/* Offer Letter & Completion Certificate Uploads */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1.5 rounded-xl border border-white/10 bg-black/30 p-3">
                      <label className="flex cursor-pointer items-center justify-between font-mono text-[11px] text-slate-300">
                        <span className="inline-flex items-center gap-1.5">
                          <Upload className="size-3.5 text-[#22d3ee]" />
                          Offer Letter (PDF/Img)
                        </span>
                        <input
                          type="file"
                          accept=".pdf,image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) void uploadProofFile(f, "offer");
                          }}
                        />
                        <span className="rounded bg-white/10 px-2 py-0.5 text-[10px]">Upload</span>
                      </label>
                      <input
                        type="url"
                        value={offerUrl}
                        onChange={(e) => setOfferUrl(e.target.value)}
                        placeholder="Or paste Offer Letter URL"
                        className="w-full rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 text-[11px] text-white placeholder:text-slate-500"
                      />
                    </div>

                    <div className="space-y-1.5 rounded-xl border border-white/10 bg-black/30 p-3">
                      <label className="flex cursor-pointer items-center justify-between font-mono text-[11px] text-slate-300">
                        <span className="inline-flex items-center gap-1.5">
                          <FileCheck className="size-3.5 text-[#c6ff4d]" />
                          Completion Certificate
                        </span>
                        <input
                          type="file"
                          accept=".pdf,image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) void uploadProofFile(f, "cert");
                          }}
                        />
                        <span className="rounded bg-white/10 px-2 py-0.5 text-[10px]">Upload</span>
                      </label>
                      <input
                        type="url"
                        value={certUrl}
                        onChange={(e) => setCertUrl(e.target.value)}
                        placeholder="Or paste Certificate URL"
                        className="w-full rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 text-[11px] text-white placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  <input
                    type="url"
                    value={verifyUrl}
                    onChange={(e) => setVerifyUrl(e.target.value)}
                    placeholder="Official Verification Portal URL (optional)"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white placeholder:text-slate-500"
                  />

                  <button
                    type="submit"
                    disabled={busy}
                    className="rounded-xl bg-[#c6ff4d] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#07090d] disabled:opacity-50"
                  >
                    {busy ? "Saving..." : "Save Experience"}
                  </button>
                </form>

                {/* Existing Supabase Entries */}
                {source === "supabase" && (
                  <div className="space-y-2">
                    <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                      Live Database Entries ({items.length})
                    </p>
                    {items.map((item) => (
                      <div
                        key={item.id ?? `${item.organization}-${item.role}`}
                        className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-xs"
                      >
                        <div>
                          <p className="font-semibold text-white">{item.role}</p>
                          <p className="text-[11px] text-slate-400">
                            {item.organization} · {item.period}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          aria-label={`Delete ${item.role}`}
                          className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-1.5 text-rose-300 hover:bg-rose-500/20"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
