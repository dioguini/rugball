/** Parâmetros das Leis e afinações do motor. As Leis vêm de config/leis.json. */
export interface LawParams {
  L: number; W: number; thirdFromHalf: number; headZone: number;
  boxW: number; boxD: number; centreR: number;
  goalW: number; barH: number; postH: number;
  halfS: number; halftimeS: number; etHalfS: number; etPauseS: number;
  celebrationS: number; blueS: number; subsMax: number; minPlayers: number;
  setPieceDist: number;
  lineout: { minPlayers: number; maxPlayers: number; near: number; far: number; others: number };
}

export function lawsFromConfig(leis: any): LawParams {
  return {
    L: leis.campo.comprimento_m,
    W: leis.campo.largura_m,
    thirdFromHalf: leis.campo.linha_de_terco_ao_meio_campo_m,
    headZone: leis.campo.profundidade_zona_de_cabeca_m,
    boxW: leis.campo.grande_area.largura_m,
    boxD: leis.campo.grande_area.profundidade_m,
    centreR: leis.campo.raio_circulo_central_m,
    goalW: leis.baliza.largura_interior_m,
    barH: leis.baliza.altura_barra_m,
    postH: leis.baliza.altura_postes_m,
    halfS: leis.duracao.tempo_util_por_parte_s,
    halftimeS: leis.duracao.intervalo_s,
    etHalfS: leis.duracao.prolongamento.tempo_util_por_parte_s,
    etPauseS: leis.duracao.prolongamento.pausa_antes_s,
    celebrationS: leis.duracao.festejo_e_regresso_max_s,
    blueS: leis.cartoes.azul_tempo_util_s,
    subsMax: leis.jogadores.substituicoes_max,
    minPlayers: leis.jogadores.minimo_em_campo,
    setPieceDist: leis.distancias.livres_cantos_pontape_saida_m,
    lineout: {
      minPlayers: leis.lancamento_lateral.jogadores_alinhamento[0],
      maxPlayers: leis.lancamento_lateral.jogadores_alinhamento[1],
      near: leis.lancamento_lateral.distancia_alinhamento_linha_lateral_m[0],
      far: leis.lancamento_lateral.distancia_alinhamento_linha_lateral_m[1],
      others: leis.lancamento_lateral.distancia_restantes_jogadores_m,
    },
  };
}

/** Valores de projeto do motor, a calibrar com simulações. */
export const TUNING = {
  dt: 0.1,
  ballSubsteps: 5,
  ballRadius: 0.11,
  dragC: 0.013,
  rollDecel: 0.55,
  rollDrag: 0.035,
  restitution: 0.55,
  bounceKeep: 0.75,
  // jogadores
  vmaxBase: 6.6, vmaxGain: 3.0,
  accBase: 2.6, accGain: 3.2,
  kickMaxBase: 21, kickMaxGain: 13,
  // remates (desvio angular em radianos)
  shotYawBase: 0.085, shotYawSkill: 0.05,
  shotOpenPlay: 2.2, shotPressure: 1.1,
  crossErr: 2.3, passYawBase: 0.025, passYawSkill: 0.06,
  headerYawBase: 0.26, headerYawSkill: 0.1,
  // decisões
  decisionEvery: 0.4,
  /** Calibração do valor que o jogador dá a cruzar e a rematar (para bater com o que acontece em jogo). */
  crossValue: 0.12, shotValue: 1.3,
  softmaxT: 0.003,
  // faltas
  tackleRate: 0.8, foulBase: 0.085, tacticalFoulRate: 0.35, handballRate: 0.004,
  headClashRate: 0.0025, injuryRatePerMin: 0.0006,
  // árbitros
  refMaxSpeedBase: 5.8, refMaxSpeedGain: 2.0,
  arMaxSpeedBase: 6.0, arMaxSpeedGain: 2.0,
};
export type Tuning = typeof TUNING;
