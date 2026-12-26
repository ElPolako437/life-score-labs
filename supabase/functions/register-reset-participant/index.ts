// ═══════════════════════════════════════════════════════════════════════════
// REGISTER RESET PARTICIPANT
// Anmeldung (DB + Resend Audience), Tagesfortschritt, Ereignisse, Wiederherstellen.
//
// Datenschutz: Körperdaten, Ziel, Hürde, Selbsteinschätzungen, Ergebnisse der
// Tagesaufgaben, Notizen und Handynummern werden NICHT angenommen. Die Website
// sendet sie nicht mehr. Ältere, noch offene Seiten senden sie weiter, darum
// verwirft auch der Server sie. So verspricht es /datenschutz.
// ═══════════════════════════════════════════════════════════════════════════

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const RESEND_API_KEY            = Deno.env.get("RESEND_API_KEY") as string;
const SUPABASE_URL              = Deno.env.get("SUPABASE_URL") as string;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") as string;

const RESEND_AUDIENCE_ID = "a5efa272-2dff-4913-9676-0c17ca1760ef";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

// ─── Resend: add contact to audience ────────────────────────────────────────
async function addToResendAudience(email: string, vorname: string | null): Promise<void> {
  const res = await fetch(`https://api.resend.com/audiences/${RESEND_AUDIENCE_ID}/contacts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      email,
      first_name: vorname ?? "",
      unsubscribed: false,
    }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    console.warn("register-reset-participant: Resend audience error:", JSON.stringify(err));
  } else {
    console.log("register-reset-participant: Added to Resend audience →", email);
  }
}

// ─── Ereignisse: nur Tag und Tagesbewertung dürfen als Zusatzangabe mit ──────
function ereignisAngaben(payload: unknown): Record<string, unknown> {
  const p = (payload && typeof payload === "object") ? payload as Record<string, unknown> : {};
  const out: Record<string, unknown> = {};
  if (typeof p.day === "number") out.day = p.day;
  if (["good", "difficult", "failed"].includes(String(p.rating))) out.rating = p.rating;
  return out;
}

// ─── Main handler ────────────────────────────────────────────────────────────
const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { step, email, vorname, consent, utm, last_day_reached, signal } = body;

    // E-Mail ist Pflicht — außer für anonyme Events (Funnel vor dem Signup).
    if (!email && step !== "event") {
      return new Response(JSON.stringify({ error: "email required" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const today = new Date().toISOString().split("T")[0];

    const cleanEmail = email ? email.toLowerCase().trim() : "";

    // ── SCHRITT 1: Registrierung ─────────────────────────────────────────────
    if (!step || step === "register") {
      const row: Record<string, unknown> = {
        email: cleanEmail,
        vorname: vorname?.trim() || null,
        start_datum: today,
        last_seen_at: new Date().toISOString(),
      };
      // Consent (DSGVO) — nur setzen wenn explizit übergeben
      if (consent === true) {
        row.consent = true;
        row.consent_at = new Date().toISOString();
      }
      // UTM-Attribution — nur beim Erstkontakt sinnvoll
      if (utm && typeof utm === "object" && Object.keys(utm).length > 0) {
        row.utm = utm;
      }

      const { error: dbErr } = await supabase
        .from("reset_participants")
        .upsert(row, { onConflict: "email", ignoreDuplicates: false });

      if (dbErr) {
        console.error("register-reset-participant: DB upsert error:", dbErr.message);
      }

      // Consent-Wortlaut (DSGVO-Nachweis) bewusst als SEPARATES Update: fehlt die
      // Spalte noch, scheitert nur dieser Schritt — der Lead ist trotzdem gesichert.
      if (consent === true && typeof body.consent_text === "string" && body.consent_text.trim()) {
        const { error: ctErr } = await supabase
          .from("reset_participants")
          .update({ consent_text: String(body.consent_text).slice(0, 500) })
          .eq("email", cleanEmail);
        if (ctErr) console.warn("register-reset-participant: consent_text skipped:", ctErr.message);
      }

      // Resend Audience — fire-and-forget
      addToResendAudience(email, vorname ?? null).catch(console.error);

      return new Response(JSON.stringify({ success: true, step: "register" }), {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // ── PROGRESS: Fortschritt serverseitig spiegeln ──────────────────────────
    if (step === "progress") {
      const { data: current } = await supabase
        .from("reset_participants")
        .select("last_day_reached")
        .eq("email", cleanEmail)
        .maybeSingle();

      const prevDay = (current?.last_day_reached as number) ?? 0;
      const nextDay = Math.max(prevDay, Number(last_day_reached) || 0);

      const upd: Record<string, unknown> = {
        last_day_reached: nextDay,
        last_seen_at: new Date().toISOString(),
      };

      // Upsert so progress is captured even if the email never hit "register"
      // (e.g. signup race) — keyed on email.
      await supabase
        .from("reset_participants")
        .upsert({ email: cleanEmail, start_datum: today, ...upd }, { onConflict: "email", ignoreDuplicates: false })
        .then(({ error }) => { if (error) console.warn("progress error:", error.message); });

      return new Response(JSON.stringify({ success: true, step: "progress", last_day_reached: nextDay }), {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // ── INTENT: High-Intent-Signal anhängen (app_cta / coaching_cta / whatsapp) ─
    if (step === "intent" && signal) {
      const { data: current } = await supabase
        .from("reset_participants")
        .select("high_intent")
        .eq("email", cleanEmail)
        .maybeSingle();

      const arr = Array.isArray(current?.high_intent) ? current!.high_intent as unknown[] : [];
      arr.push({ signal: String(signal), at: new Date().toISOString() });

      // Signal → Interesse ableiten (für Lead-Priorisierung im Admin)
      const sig = String(signal).toLowerCase();
      const intentRow: Record<string, unknown> = {
        email: cleanEmail, start_datum: today, high_intent: arr, last_seen_at: new Date().toISOString(),
      };
      if (sig.includes("app")) intentRow.app_interest = "high";
      if (sig.includes("coaching") || sig.includes("sprint")) intentRow.coaching_interest = "high";

      await supabase
        .from("reset_participants")
        .upsert(intentRow, { onConflict: "email", ignoreDuplicates: false })
        .then(({ error }) => { if (error) console.warn("intent error:", error.message); });

      return new Response(JSON.stringify({ success: true, step: "intent", signal }), {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // ── PROFILE: Startprofil wird nicht mehr gespeichert (bleibt auf dem Gerät) ─
    if (step === "profile") {
      await supabase.from("reset_participants")
        .upsert({ email: cleanEmail, start_datum: today, reset_status: "active", last_seen_at: new Date().toISOString() }, { onConflict: "email", ignoreDuplicates: false })
        .then(({ error }) => { if (error) console.warn("profile participant error:", error.message); });
      return new Response(JSON.stringify({ success: true, step: "profile", stored: false }), {
        status: 200, headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // ── DAY: Tagesfortschritt + Rating ───────────────────────────────────────
    if (step === "day" && typeof body.day === "number") {
      const dayNum = Number(body.day);
      const dprow: Record<string, unknown> = {
        email: cleanEmail,
        day: dayNum,
        task_done: body.task_done === true,
      };
      // Rating kommt vom Frontend als Label ('good'|'difficult'|'failed') → auf
      // 3/2/1 mappen (numerisch für Admin-Ø; beim restore-Step zurück gemappt).
      const RMAP: Record<string, number> = { good: 3, difficult: 2, failed: 1 };
      const rNum = typeof body.rating === "number" ? body.rating : RMAP[String(body.rating)];
      if (typeof rNum === "number") dprow.rating = rNum;
      if (body.completed === true) dprow.completed_at = new Date().toISOString();

      await supabase.from("reset_day_progress")
        .upsert(dprow, { onConflict: "email,day", ignoreDuplicates: false })
        .then(({ error }) => { if (error) console.warn("day progress error:", error.message); });

      // Funnel-Status am Teilnehmer spiegeln
      const { data: cur } = await supabase
        .from("reset_participants").select("last_day_reached").eq("email", cleanEmail).maybeSingle();
      const prevDay = (cur?.last_day_reached as number) ?? 0;
      const partUpd: Record<string, unknown> = {
        email: cleanEmail, start_datum: today,
        last_day_reached: Math.max(prevDay, dayNum),
        reset_status: dayNum >= 7 ? "completed" : "active",
        last_seen_at: new Date().toISOString(),
      };
      if (dayNum >= 7) partUpd.completed_at = new Date().toISOString();
      await supabase.from("reset_participants")
        .upsert(partUpd, { onConflict: "email", ignoreDuplicates: false })
        .then(({ error }) => { if (error) console.warn("day participant error:", error.message); });

      return new Response(JSON.stringify({ success: true, step: "day", day: dayNum }), {
        status: 200, headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // ── EVENT: eigenes Funnel-/CTA-Event-Log (auch anonym via anon_id) ───────
    if (step === "event" && body.event) {
      const ev = String(body.event).slice(0, 80);
      await supabase.from("reset_events").insert({
        email: cleanEmail || null,
        anon_id: body.anon_id ? String(body.anon_id).slice(0, 80) : null,
        event: ev,
        payload: ereignisAngaben(body.payload),
      }).then(({ error }) => { if (error) console.warn("event error:", error.message); });

      return new Response(JSON.stringify({ success: true, step: "event", event: ev }), {
        status: 200, headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // ── RESTORE: Fortschritt per E-Mail zurückgeben (Cross-Device / Homescreen) ─
    // Behebt die iOS-Falle: die Standalone-App startet mit leerem localStorage →
    // hier holt sie den serverseitig erfassten Stand zurück. found=false, wenn es
    // noch keinen echten Fortschritt gibt (dann normaler Neu-Nutzer-Flow).
    if (step === "restore") {
      // Sicherheitsprüfung 08.12.2026: Wer nur die Adresse kennt, darf keine Gesundheitsdaten
      // bekommen. Darum liefert restore nur noch den Ablauf (welche Tage erledigt, Bewertung),
      // nie Ziel, Startprofil (Geschlecht, Alter, Größe, Gewicht, Kalorien), Tool-Ergebnisse
      // oder Freitexte. reconstructState() im Client überspringt fehlende Felder.
      const [{ data: part }, { data: days }] = await Promise.all([
        supabase.from("reset_participants")
          .select("vorname, last_day_reached, reset_status").eq("email", cleanEmail).maybeSingle(),
        supabase.from("reset_day_progress")
          .select("day, rating, completed_at, task_done").eq("email", cleanEmail).order("day"),
      ]);

      const hasProgress = Array.isArray(days) && days.some((d) => d.completed_at);
      if (!hasProgress) {
        return new Response(JSON.stringify({ found: false }), {
          status: 200, headers: { "Content-Type": "application/json", ...corsHeaders },
        });
      }
      return new Response(JSON.stringify({ found: true, participant: part, profile: null, days: days ?? [] }), {
        status: 200, headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // Alles andere (auch update_goal und whatsapp von älteren Seiten) wird verworfen.
    return new Response(JSON.stringify({ success: true, step: "skipped" }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });

  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("register-reset-participant: Unexpected error:", msg);
    // Immer 200 — User-Erlebnis wird nie durch technische Fehler geblockt
    return new Response(JSON.stringify({ success: true, error: msg }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }
};

serve(handler);
