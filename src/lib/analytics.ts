import posthog from 'posthog-js';
import { getResetSource } from './attribution';
import { fuerAnalyse } from './erlaubteAngaben';

const CONSENT_KEY = 'caliness_cookie_consent';
/** Consent expires after ~6 months → the banner re-asks (DSGVO-konforme Erneuerung). */
const CONSENT_TTL_MS = 1000 * 60 * 60 * 24 * 182;

interface ConsentRecord {
  accepted: boolean;
  timestamp: string;
}

/**
 * Single source of truth for the stored consent record. Returns null on a
 * missing, malformed, or expired value — so a corrupt entry can never silently
 * suppress the banner or be mistaken for a valid decision.
 */
function readStoredConsent(): ConsentRecord | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.accepted !== 'boolean' || typeof parsed.timestamp !== 'string') return null;
    const ts = Date.parse(parsed.timestamp);
    if (Number.isNaN(ts) || Date.now() - ts > CONSENT_TTL_MS) return null; // abgelaufen → wie „keine Entscheidung"
    return { accepted: parsed.accepted, timestamp: parsed.timestamp };
  } catch {
    return null;
  }
}

/** True only if the user actively accepted analytics and that consent is still fresh. */
export function hasAnalyticsConsent(): boolean {
  return readStoredConsent()?.accepted === true;
}

/**
 * True when no valid (well-formed, non-expired) decision is on record →
 * the consent banner should be shown. Covers missing, corrupt, and expired.
 */
export function needsConsentDecision(): boolean {
  return readStoredConsent() === null;
}

/**
 * Switches PostHog from in-memory to persisted storage and opts capturing in.
 * Only ever called AFTER the user has accepted analytics — so no cookies or
 * localStorage keys (distinct_id, device_id, session) exist before consent.
 */
function enablePersistedAnalytics(): void {
  posthog.set_config({ persistence: 'localStorage+cookie' });
  // Früher wurde die E-Mail als Kennung gespeichert. Wer so wiederkommt, bekommt eine neue Zufallskennung.
  if (String(posthog.get_distinct_id?.() ?? '').includes('@')) posthog.reset(true);
  posthog.opt_in_capturing();
}

// ---------------------------------------------------------------------------
// Initialise PostHog — EU cloud, called once at module load.
// DSGVO: persistence defaults to 'memory' and capturing is OPTED OUT, so
// PostHog writes NOTHING to disk (no cookies, no localStorage) and fires no
// events before the user explicitly accepts. On accept we switch to
// localStorage+cookie persistence (enablePersistedAnalytics).
// ---------------------------------------------------------------------------
posthog.init('phc_yx1VeXfZ38hsx3K49MrYHYhXPhQZZG19kg2wLxKCsjgK', {
  api_host: 'https://eu.i.posthog.com',
  ui_host: 'https://eu.posthog.com',
  capture_pageview: false,
  // Sonst schickt PostHog jeden Klick samt Knopftext, also auch Ziel, Hürde und Geschlecht.
  autocapture: false,
  capture_dead_clicks: false,
  capture_heatmaps: false,
  disable_session_recording: true,
  respect_dnt: true,
  persistence: 'memory',
  opt_out_capturing_by_default: true,
  loaded: () => {
    if (hasAnalyticsConsent()) enablePersistedAnalytics();
  },
});

/**
 * Records the user's cookie/analytics choice and flips PostHog accordingly.
 * Call from the consent banner. While denied, all track() calls below
 * are silent no-ops (PostHog stays opted out, in-memory only — no persistence).
 */
export function setAnalyticsConsent(granted: boolean): void {
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ accepted: granted, timestamp: new Date().toISOString() }));
    if (granted) enablePersistedAnalytics();
    else posthog.opt_out_capturing();
  } catch {
    /* never crash the app over consent storage */
  }
}

/**
 * Drop-in replacement for the old localStorage-only track().
 * Sendet nur Angaben von der Erlaubt-Liste (erlaubteAngaben.ts), nie Eingaben des Nutzers.
 */
export function track(event: string, properties?: Record<string, unknown>): void {
  try {
    posthog.capture(event, fuerAnalyse(properties));
  } catch {
    // analytics must never crash the app
  }
}

/** Anmeldung zählen, ohne E-Mail und Namen: Beides darf nicht an PostHog gehen. */
export function captureLead(name?: string | null): void {
  track('lead_captured', { has_name: !!name?.trim() });
}

const SUPABASE_FUNCTIONS_URL = 'https://zlmldahbtrwbemndclwm.supabase.co/functions/v1';

/**
 * Trigger the Reset email nurture sequence (day0 = welcome, sent immediately).
 * Fire-and-forget — must never block the user flow.
 */
export function triggerResetSignup(email: string, name?: string | null): void {
  if (!email.trim()) return;
  try {
    fetch(`${SUPABASE_FUNCTIONS_URL}/send-reset-sequence`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        trigger: 'reset_signup',
        email: email.trim().toLowerCase(),
        name: name?.trim() || undefined,
        // First-Touch-Kanal, z.B. 'ig:reel-42' — Server fällt auf 'reset_webapp' zurück.
        source: getResetSource() ?? undefined,
      }),
    }).catch(() => {});
  } catch {
    // fire-and-forget
  }
}
