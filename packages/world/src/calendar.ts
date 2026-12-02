import { COUNTRIES } from './data/countries';

/** Datas no formato AAAA-MM-DD (UTC, sem horas). */
export const iso = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);
const dow = (d: Date) => d.getUTCDay();

/** Primeiro sábado de agosto do ano da época. */
export function seasonStart(season: number): Date {
  let d = new Date(Date.UTC(season, 7, 1));
  while (dow(d) !== 6) d = addDays(d, 1);
  return d;
}

function nthWeekday(year: number, month: number, weekday: number, n: number): Date {
  let d = new Date(Date.UTC(year, month, 1));
  while (dow(d) !== weekday) d = addDays(d, 1);
  return addDays(d, 7 * (n - 1));
}

/** Dias de festa de um país numa época (Natal, Ano Novo, Boxing Day nos países britânicos, dia nacional). */
export function festiveDays(country: string, season: number): Date[] {
  const c = COUNTRIES.find((x) => x.code === country)!;
  const days = [new Date(Date.UTC(season, 11, 25)), new Date(Date.UTC(season + 1, 0, 1))];
  if (country.startsWith('GB-')) days.push(new Date(Date.UTC(season, 11, 26)));
  // Dia nacional: dentro da época (agosto a maio) joga-se nesse dia; fora da época, no 1.º domingo de abril.
  const [mm, dd] = c.nationalDay.split('-').map(Number);
  const year = mm >= 8 ? season : season + 1;
  const nd = new Date(Date.UTC(year, mm - 1, dd));
  const inSeason = mm >= 8 || mm <= 5;
  days.push(inSeason ? nd : nthWeekday(season + 1, 3, 0, 1));
  if (country === 'US') days.push(nthWeekday(season, 10, 4, 4));
  if (country === 'CA') days.push(nthWeekday(season, 9, 1, 2));
  return days.sort((a, b) => a.getTime() - b.getTime());
}

/**
 * Datas das jornadas de uma liga: um sábado por semana a partir de agosto; a jornada da semana de um dia de festa
 * joga-se nesse dia, e um segundo dia de festa na mesma semana (Boxing Day) acrescenta uma jornada.
 */
export function leagueDates(country: string, season: number, rounds: number): string[] {
  const festive = festiveDays(country, season);
  const out: Date[] = [];
  let week = seasonStart(season);
  let fi = 0;
  while (out.length < rounds) {
    const weekEnd = addDays(week, 7);
    const inWeek: Date[] = [];
    while (fi < festive.length && festive[fi] < weekEnd) { if (festive[fi] >= addDays(week, -3)) inWeek.push(festive[fi]); fi++; }
    if (inWeek.length) out.push(...inWeek); else out.push(week);
    week = weekEnd;
  }
  return out.slice(0, rounds).map(iso);
}

/** Calendário a duas voltas (método do círculo). Devolve as jornadas: listas de [casa, fora]. */
export function doubleRoundRobin<T>(teams: T[], rng: { next(): number }): [T, T][][] {
  const list = [...teams];
  for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rng.next() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  if (list.length % 2) throw new Error('número ímpar de equipas');
  const n = list.length, half = n / 2;
  const first: [T, T][][] = [];
  const arr = [...list];
  for (let r = 0; r < n - 1; r++) {
    const round: [T, T][] = [];
    for (let i = 0; i < half; i++) {
      const a = arr[i], b = arr[n - 1 - i];
      round.push(r % 2 === 0 ? [a, b] : [b, a]);
    }
    first.push(round);
    arr.splice(1, 0, arr.pop()!);
  }
  const second = first.map((round) => round.map(([a, b]) => [b, a] as [T, T]));
  return [...first, ...second];
}
