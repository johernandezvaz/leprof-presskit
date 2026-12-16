import type { Language } from './i18n';

/** "2026-02" → Date del primer día del mes (hora local). */
function toDate(ym: string): Date {
  const [y, m] = ym.split('-').map(Number);
  return new Date(y, m - 1);
}

/** "2026-02" → "Feb 2026" / "feb 2026" (§6.11). */
export function formatMonth(ym: string, lang: Language): string {
  return new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric' }).format(toDate(ym));
}

/**
 * Rango de meses con "–" (§9): "Apr – Jul 2026" / "abr – jul 2026".
 * Mismo mes → "Feb 2026"; años distintos → "Dec 2025 – Jan 2026".
 */
export function formatRange(from: string, to: string, lang: Language): string {
  if (from === to) return formatMonth(from, lang);
  const a = toDate(from);
  const b = toDate(to);
  if (a.getFullYear() !== b.getFullYear()) return `${formatMonth(from, lang)} – ${formatMonth(to, lang)}`;
  const month = new Intl.DateTimeFormat(lang, { month: 'short' });
  return `${month.format(a)} – ${month.format(b)} ${a.getFullYear()}`;
}
