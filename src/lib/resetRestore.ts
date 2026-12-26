import { DAY_CONTENT } from '@/lib/dayContent';
import type { ResetState, DayData, Rating } from '@/contexts/ResetContext';
import type { RestorePayload } from '@/lib/resetBackend';

/** DB speichert Rating als 3/2/1 → zurück auf die Labels. */
const RATING_LABEL: Record<number, Rating> = { 3: 'good', 2: 'difficult', 1: 'failed' };

/**
 * Baut aus dem serverseitig erfassten Fortschritt (Tage, Vorname)
 * einen Teil-ResetState, mit dem der Nutzer weitermachen kann. Ziel, Startprofil
 * und Ergebnisse liegen nur auf dem ersten Gerät und kommen nicht zurück. Bewusst
 * defensiv — fehlende/kaputte Felder werden übersprungen, nie geworfen.
 */
export function reconstructState(payload: RestorePayload): Partial<ResetState> {
  const out: Partial<ResetState> = {};
  const p = payload.participant ?? undefined;
  const daysArr = Array.isArray(payload.days) ? payload.days : [];

  if (p?.vorname) out.name = p.vorname;

  const days: Record<string, DayData> = {};
  let maxCompleted = 0;

  for (const d of daysArr) {
    const dayNum = Number((d as Record<string, unknown>).day);
    if (!dayNum || dayNum < 1 || dayNum > 7) continue;
    const row = d as Record<string, unknown>;
    const content = DAY_CONTENT[dayNum - 1];
    const taskCount = content ? content.tasks.length : 3;
    const completed = !!row.completed_at;
    const done = completed || row.task_done === true;

    days[String(dayNum)] = {
      tasks: new Array(taskCount).fill(done),
      rating: typeof row.rating === 'number' ? (RATING_LABEL[row.rating] ?? null) : null,
      note: null,
      completed,
      completedAt: row.completed_at ? Date.parse(String(row.completed_at)) : null,
    };
    if (completed) maxCompleted = Math.max(maxCompleted, dayNum);
  }

  if (Object.keys(days).length) out.days = days;

  const lastDay = Math.max(maxCompleted, Number(p?.last_day_reached) || 0);
  out.currentDay = lastDay >= 1 ? Math.min(7, lastDay + 1) : 1;

  return out;
}
