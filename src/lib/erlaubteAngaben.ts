/**
 * Welche Angaben den Browser verlassen dürfen.
 *
 * Die Datenschutzseite verspricht: Körperdaten, Ziel, Hürde, Selbsteinschätzungen,
 * Ergebnisse der Tagesaufgaben und Notizen bleiben auf dem Gerät. Damit das auch bei
 * neuen Events gilt, wird hier ERLAUBT statt verboten: Was nicht auf der Liste steht,
 * wird nicht gesendet. Wer eine Angabe ergänzt, muss die Datenschutzseite mitändern.
 */

/** Zusatzangaben an PostHog (nur nach Zustimmung zur Analyse). */
const ANALYSE = new Set([
  'day', 'returning', 'source', 'context', 'channel', 'trigger', 'outcome', 'intent', 'hasName', 'hasEmail', 'has_name',
]);

/** Zusatzangaben im eigenen Ereignisprotokoll (mit der E-Mail verknüpft). */
const PROTOKOLL = new Set(['day', 'rating']);

function filtern(angaben: Record<string, unknown> | undefined, erlaubt: Set<string>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(angaben ?? {}).filter(([name]) => erlaubt.has(name)));
}

export const fuerAnalyse = (angaben?: Record<string, unknown>) => filtern(angaben, ANALYSE);
export const fuerProtokoll = (angaben?: Record<string, unknown>) => filtern(angaben, PROTOKOLL);
