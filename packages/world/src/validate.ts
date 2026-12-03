import { COUNTRIES } from './data/countries';
import { FORBIDDEN_CLUB_WORDS } from './data/clubs';
import { FORBIDDEN_NAMES } from './data/names';
import type { World } from './generate';

/** Confere as regras dos documentos. Devolve a lista de problemas (vazia se tudo estiver certo). */
export function validateWorld(w: World): string[] {
  const errs: string[] = [];
  const cityNames = COUNTRIES.flatMap((c) => c.cities.map((x) => x.name.toLowerCase()));
  for (const country of COUNTRIES) {
    const clubs = w.clubs.filter((c) => c.country === country.code);
    if (clubs.length !== 52) errs.push(`${country.code}: ${clubs.length} clubes (esperado 52)`);
    const tiers = { platinum: 0, silver: 0, bronze: 0 };
    for (const c of clubs) tiers[c.tier]++;
    if (tiers.platinum !== 16 || tiers.silver !== 16 || tiers.bronze !== 20) errs.push(`${country.code}: divisões ${JSON.stringify(tiers)}`);
    if (new Set(clubs.map((c) => c.name)).size !== clubs.length) errs.push(`${country.code}: nomes de clube repetidos`);
    if (new Set(clubs.map((c) => c.short)).size !== clubs.length) errs.push(`${country.code}: códigos curtos repetidos`);
    const refs = w.referees.filter((r) => r.nationality === country.code);
    const count = (role: string) => refs.filter((r) => r.role === role).length;
    if (count('arbitro') !== 40 || count('assistente') !== 80 || count('var') !== 20) errs.push(`${country.code}: árbitros em número errado`);
  }
  for (const c of w.clubs) {
    const lower = c.name.toLowerCase();
    if (FORBIDDEN_CLUB_WORDS.some((f) => lower.includes(f.toLowerCase()))) errs.push(`${c.id}: nome proibido (${c.name})`);
    for (const city of cityNames) if (city.length > 3 && new RegExp(`\\b${city.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(c.name)) errs.push(`${c.id}: o nome usa uma cidade (${c.name})`);
    const squad = w.players.filter((p) => p.clubId === c.id);
    if (squad.length !== 25) errs.push(`${c.id}: plantel de ${squad.length}`);
    if (c.tier === 'platinum' && c.stadium.capacity < 20000) errs.push(`${c.id}: estádio de ${c.stadium.capacity} lugares na Platinum (mínimo 20 000)`);
    if (squad.filter((p) => p.pos === 'P').length < 2 || squad.filter((p) => p.pos === 'C').length < 2) errs.push(`${c.id}: faltam pontapeadores ou cabeceadores`);
    const foreign = squad.filter((p) => p.nationality !== c.country).length;
    if (foreign > Math.floor(squad.length * 0.3)) errs.push(`${c.id}: ${foreign} estrangeiros (máximo 30%)`);
    if (!w.coaches.some((k) => k.id === c.coachId)) errs.push(`${c.id}: sem treinador`);
  }
  for (const p of w.players) {
    if (p.clubId.endsWith('-LIVRE')) continue;
    const age = w.season - Number(p.birthDate.slice(0, 4));
    if (age < 18) errs.push(`${p.id}: menor de 18 anos`);
    if (FORBIDDEN_NAMES.has(p.name)) errs.push(`${p.id}: nome de atleta real (${p.name})`);
  }
  return errs;
}
