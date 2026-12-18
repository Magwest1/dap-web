import type { OpeningHours } from './types';

export const DAY_NAMES = ['', 'Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag', 'Søndag'];

/** Easter Sunday (Gregorian), via the anonymous Gregorian algorithm. */
function easterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);

/** Norwegian public holidays (offentlige høytidsdager) for a year, as YYYY-MM-DD → name. */
export function norwegianHolidays(year: number): Record<string, string> {
  const e = easterSunday(year);
  return {
    [`${year}-01-01`]: '1. nyttårsdag',
    [iso(addDays(e, -3))]: 'Skjærtorsdag',
    [iso(addDays(e, -2))]: 'Langfredag',
    [iso(e)]: '1. påskedag',
    [iso(addDays(e, 1))]: '2. påskedag',
    [`${year}-05-01`]: 'Arbeidernes dag',
    [`${year}-05-17`]: 'Grunnlovsdag',
    [iso(addDays(e, 39))]: 'Kristi himmelfartsdag',
    [iso(addDays(e, 49))]: '1. pinsedag',
    [iso(addDays(e, 50))]: '2. pinsedag',
    [`${year}-12-25`]: '1. juledag',
    [`${year}-12-26`]: '2. juledag',
  };
}

export interface UpcomingDeviation {
  label: string;
  from: string;
  to?: string;
  closed: boolean;
  open?: string;
  close?: string;
}

/** Owner-entered exceptions plus (optionally) public holidays on normally-open days, within the next `days` days. */
export function upcomingDeviations(hours: OpeningHours, today: string, days = 60): UpcomingDeviation[] {
  const start = new Date(`${today}T00:00:00Z`);
  const end = iso(addDays(start, days));
  const list: UpcomingDeviation[] = hours.exceptions
    .filter((x) => (x.to ?? x.from) >= today && x.from <= end)
    .map((x) => ({ label: x.label, from: x.from, to: x.to, closed: x.closed, open: x.open, close: x.close }));

  if (hours.closedOnPublicHolidays) {
    const year = start.getUTCFullYear();
    const holidays = { ...norwegianHolidays(year), ...norwegianHolidays(year + 1) };
    for (const [date, name] of Object.entries(holidays)) {
      if (date < today || date > end) continue;
      const weekday = ((new Date(`${date}T00:00:00Z`).getUTCDay() + 6) % 7) + 1;
      const normal = hours.weekly.find((d) => d.day === weekday);
      const coveredByException = list.some((x) => date >= x.from && date <= (x.to ?? x.from));
      if (normal && !normal.closed && !coveredByException) list.push({ label: name, from: date, closed: true });
    }
  }
  return list.sort((a, b) => a.from.localeCompare(b.from));
}

export function formatDate(dateIso: string): string {
  return new Intl.DateTimeFormat('nb-NO', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' })
    .format(new Date(`${dateIso}T00:00:00Z`));
}

export function formatRange(from: string, to?: string): string {
  return to && to !== from ? `${formatDate(from)} – ${formatDate(to)}` : formatDate(from);
}

/** Today's date in Norway as YYYY-MM-DD (build time). */
export function osloToday(): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Oslo' }).format(new Date());
}

const SHORT = ['', 'man', 'tir', 'ons', 'tor', 'fre', 'lør', 'søn'];

/** "Man–fre 08:00–17:00, lør–søn stengt": consecutive days with identical hours are grouped. */
export function summarizeWeek(hours: OpeningHours): string {
  const days = [...hours.weekly].sort((a, b) => a.day - b.day);
  const label = (d: (typeof days)[number]) => (d.closed ? 'stengt' : `${d.open}–${d.close}`);
  const groups: { from: number; to: number; text: string }[] = [];
  for (const d of days) {
    const last = groups.at(-1);
    if (last && last.text === label(d) && last.to === d.day - 1) last.to = d.day;
    else groups.push({ from: d.day, to: d.day, text: label(d) });
  }
  const out = groups
    .map((g) => `${g.from === g.to ? SHORT[g.from] : `${SHORT[g.from]}–${SHORT[g.to]}`} ${g.text}`)
    .join(', ');
  return out.charAt(0).toUpperCase() + out.slice(1);
}
