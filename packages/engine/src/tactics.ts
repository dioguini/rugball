import type { Pos, StyleName } from './types';

export interface StyleDef {
  name: StyleName;
  label: string;
  /** Contagem por posição na ordem G-L-M-P-E-C. */
  formation: [number, number, number, number, number, number];
  /** -1 defensivo .. +1 atacante */
  attitude: number;
  /** -1 posse .. +1 jogo direto */
  construction: number;
  /** Peso relativo das vias de golo. */
  via: { cabeca: number; remate: number };
}

export const STYLES: Record<StyleName, StyleDef> = {
  equilibrio:  { name: 'equilibrio',  label: 'Equilíbrio',  formation: [3, 2, 2, 1, 2, 1], attitude: 0,    construction: 0,    via: { cabeca: 1.0, remate: 1.0 } },
  bombardeiro: { name: 'bombardeiro', label: 'Bombardeiro', formation: [2, 2, 1, 1, 3, 2], attitude: 0.8,  construction: 0.8,  via: { cabeca: 1.5, remate: 0.7 } },
  canhao:      { name: 'canhao',      label: 'Canhão',      formation: [3, 2, 2, 2, 1, 1], attitude: 0.6,  construction: -0.3, via: { cabeca: 0.7, remate: 1.5 } },
  carrossel:   { name: 'carrossel',   label: 'Carrossel',   formation: [2, 2, 3, 1, 2, 1], attitude: 0.3,  construction: -0.8, via: { cabeca: 1.3, remate: 0.8 } },
  cofre:       { name: 'cofre',       label: 'Cofre',       formation: [3, 2, 3, 1, 1, 1], attitude: -0.6, construction: -0.6, via: { cabeca: 0.8, remate: 1.3 } },
  muralha:     { name: 'muralha',     label: 'Muralha',     formation: [4, 2, 2, 1, 1, 1], attitude: -0.8, construction: 0.8,  via: { cabeca: 0.8, remate: 1.4 } },
};

export const POS_ORDER: Pos[] = ['G', 'L', 'M', 'P', 'E', 'C'];

const BASE_U: Record<Pos, number> = { G: 13, L: 25, M: 36, P: 45, E: 52, C: 57 };
const V_SPREAD: Record<Pos, number[][]> = {
  G: [[34], [26, 42], [20, 34, 48], [14, 27, 41, 54]],
  L: [[34], [8, 60], [8, 34, 60]],
  M: [[34], [26, 42], [20, 34, 48]],
  P: [[34], [25, 43]],
  E: [[12], [8, 60], [8, 60, 34]],
  C: [[34], [29, 39]],
};

export interface Slot { pos: Pos; u: number; v: number; }

/** Posições base (referencial de ataque: u = distância à própria linha de golo). */
export function formationSlots(style: StyleName): Slot[] {
  const f = STYLES[style].formation;
  const slots: Slot[] = [];
  POS_ORDER.forEach((pos, i) => {
    const count = f[i];
    if (!count) return;
    const vs = V_SPREAD[pos][count - 1];
    for (let k = 0; k < count; k++) slots.push({ pos, u: BASE_U[pos] - (pos === 'E' && k === 2 ? 4 : 0), v: vs[k] });
  });
  return slots;
}

export function formationLabel(style: StyleName): string { return STYLES[style].formation.join('-'); }
