import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

type LeadPayload = {
  name?: string;
  email?: string;
  business?: string;
  niche?: string;
  service?: string;
  budget?: string;
  message?: string;
  website?: string; // honeypot
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let payload: LeadPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields; pretend success and drop.
  if (payload.website) {
    return NextResponse.json({ ok: true });
  }

  const lead = {
    name: clean(payload.name, 120),
    email: clean(payload.email, 200).toLowerCase(),
    business: clean(payload.business, 200),
    niche: clean(payload.niche, 60),
    service: clean(payload.service, 60),
    budget: clean(payload.budget, 60),
    message: clean(payload.message, 2000),
    source_path: request.headers.get("referer") ?? null,
  };

  if (!lead.name || !lead.business || !EMAIL_RE.test(lead.email)) {
    return NextResponse.json(
      { error: "Name, business, and a valid email are required." },
      { status: 400 },
    );
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  // Service-role key if provided; otherwise the publishable key works because
  // the leads table has an insert-only RLS policy for anon.
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    // Storage isn't configured yet — log so the lead is visible in server
    // logs rather than silently lost, and tell the client to use email.
    console.error("Lead received but SUPABASE_URL/KEY not configured:", lead);
    return NextResponse.json(
      { error: "Lead storage not configured" },
      { status: 503 },
    );
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false },
  });

  const { error } = await supabase.from("leads").insert(lead);
  if (error) {
    console.error("Failed to store lead:", error.message);
    return NextResponse.json(
      { error: "Failed to store lead" },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
