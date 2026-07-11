"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type Lead = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  business: string;
  niche: string | null;
  service: string | null;
  budget: string | null;
  message: string | null;
  source_path: string | null;
  status: string;
  notes: string | null;
};

const STATUSES = [
  "new",
  "contacted",
  "audit_sent",
  "call_booked",
  "proposal_sent",
  "won",
  "lost",
] as const;

const STATUS_LABEL: Record<string, string> = {
  new: "🆕 New",
  contacted: "📤 Contacted",
  audit_sent: "🔍 Audit sent",
  call_booked: "📅 Call booked",
  proposal_sent: "📄 Proposal sent",
  won: "✅ Won",
  lost: "❌ Lost",
};

const QUICK_LINKS = [
  { label: "Supabase (DB)", href: "https://supabase.com/dashboard/project/jyecpqoaseelwnnqrhne" },
  { label: "Stripe", href: "https://dashboard.stripe.com" },
  { label: "Vercel", href: "https://vercel.com/yaciels-projects/nexo-app" },
  { label: "Calendly", href: "https://calendly.com/yaciel-nexozdigital/30min" },
  { label: "Resend", href: "https://resend.com/domains" },
  { label: "Repo & docs", href: "https://github.com/yacielmendoza/nexo.app" },
];

export default function AdminPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");
  const [savingId, setSavingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/leads");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? `Error ${res.status}`);
      setLeads(data.leads);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load leads");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function update(id: string, patch: { status?: string; notes?: string }) {
    setSavingId(id);
    try {
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...patch }),
      });
      if (!res.ok) throw new Error((await res.json()).error);
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, ...patch } as Lead : l)),
      );
    } catch (e) {
      alert(e instanceof Error ? e.message : "Update failed");
    } finally {
      setSavingId(null);
    }
  }

  const stats = useMemo(() => {
    const week = Date.now() - 7 * 86400_000;
    const active = leads.filter((l) => !["won", "lost"].includes(l.status));
    return {
      total: leads.length,
      thisWeek: leads.filter((l) => new Date(l.created_at).getTime() > week).length,
      active: active.length,
      won: leads.filter((l) => l.status === "won").length,
    };
  }, [leads]);

  const visible = filter === "all" ? leads : leads.filter((l) => l.status === filter);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Nexoz Studio · Admin
          </h1>
          <p className="mt-1 text-sm text-ink-300">
            Pipeline de leads y centro de operaciones
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/30"
        >
          ↻ Refresh
        </button>
      </div>

      {/* KPI tiles */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ["Total leads", stats.total],
          ["Nuevos (7 días)", stats.thisWeek],
          ["Pipeline activo", stats.active],
          ["Ganados", stats.won],
        ].map(([label, value]) => (
          <div key={label} className="card-surface rounded-2xl p-5">
            <p className="text-3xl font-bold text-white">{value}</p>
            <p className="mt-1 text-sm text-ink-300">{label}</p>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <div className="mt-6 flex flex-wrap gap-2">
        {QUICK_LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-ink-200 transition hover:border-signal-400 hover:text-white"
          >
            {l.label} ↗
          </a>
        ))}
      </div>

      {/* Filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
            filter === "all" ? "bg-signal-500 text-white" : "text-ink-300 hover:text-white"
          }`}
        >
          Todos ({leads.length})
        </button>
        {STATUSES.map((s) => {
          const count = leads.filter((l) => l.status === s).length;
          return (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                filter === s ? "bg-signal-500 text-white" : "text-ink-300 hover:text-white"
              }`}
            >
              {STATUS_LABEL[s]} ({count})
            </button>
          );
        })}
      </div>

      {/* States */}
      {loading && <p className="mt-10 text-ink-300">Cargando leads…</p>}
      {error && (
        <div className="mt-10 rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-sm text-red-300">
          {error}
        </div>
      )}
      {!loading && !error && visible.length === 0 && (
        <p className="mt-10 text-ink-300">
          Sin leads en esta vista. Cuando alguien envíe el formulario del sitio,
          aparecerá aquí.
        </p>
      )}

      {/* Leads */}
      <div className="mt-6 space-y-4">
        {visible.map((lead) => (
          <div key={lead.id} className="card-surface rounded-2xl p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold text-white">
                  {lead.name}{" "}
                  <span className="font-normal text-ink-300">· {lead.business}</span>
                </p>
                <p className="mt-0.5 text-sm text-ink-300">
                  <a href={`mailto:${lead.email}`} className="text-signal-300 hover:underline">
                    {lead.email}
                  </a>
                  {lead.niche && ` · ${lead.niche}`}
                  {lead.service && ` · quiere: ${lead.service}`}
                  {lead.budget && ` · ${lead.budget}`}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-ink-400">
                  {new Date(lead.created_at).toLocaleString()}
                </span>
                <select
                  value={lead.status}
                  disabled={savingId === lead.id}
                  onChange={(e) => void update(lead.id, { status: e.target.value })}
                  className="rounded-lg border border-white/10 bg-ink-900 px-2.5 py-1.5 text-sm text-white"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {STATUS_LABEL[s]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {lead.message && (
              <p className="mt-3 rounded-lg bg-white/5 p-3 text-sm leading-relaxed text-ink-100">
                {lead.message}
              </p>
            )}
            <textarea
              defaultValue={lead.notes ?? ""}
              placeholder="Notas internas… (se guardan al salir del campo)"
              onBlur={(e) => {
                if (e.target.value !== (lead.notes ?? "")) {
                  void update(lead.id, { notes: e.target.value });
                }
              }}
              rows={1}
              className="mt-3 w-full rounded-lg border border-white/10 bg-ink-900 px-3 py-2 text-sm text-white placeholder-ink-400 outline-none focus:border-signal-400"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
