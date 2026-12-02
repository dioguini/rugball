/**
 * Moedas e taxas de câmbio históricas aproximadas (médias anuais), de 1990 até hoje.
 * Antes de 1999 a referência é o ECU (antecessor do euro). Os valores entre anos-âncora são interpolados.
 * Fontes de referência: médias anuais públicas do BCE, da Reserva Federal e dos bancos centrais; arredondadas,
 * servem para dar contexto histórico, não para contabilidade.
 */
type Anchors = Record<number, number>;
export interface CurrencyPeriod { from: number; to: number; code: string; name: string; symbol: string; }

/** Dólares por euro (ECU antes de 1999). */
const USD_PER_EUR: Anchors = { 1990: 1.27, 1991: 1.24, 1992: 1.3, 1993: 1.17, 1994: 1.19, 1995: 1.31, 1996: 1.27, 1997: 1.13, 1998: 1.12,
  1999: 1.07, 2000: 0.92, 2001: 0.9, 2002: 0.95, 2003: 1.13, 2004: 1.24, 2005: 1.24, 2006: 1.26, 2007: 1.37, 2008: 1.47, 2009: 1.39,
  2010: 1.33, 2011: 1.39, 2012: 1.29, 2013: 1.33, 2014: 1.33, 2015: 1.11, 2016: 1.11, 2017: 1.13, 2018: 1.18, 2019: 1.12, 2020: 1.14,
  2021: 1.18, 2022: 1.05, 2023: 1.08, 2024: 1.08, 2025: 1.13, 2026: 1.15 };

/** Por país: períodos de moeda e taxas (por euro, ou por dólar quando usd = true). */
interface CountryFx { periods: CurrencyPeriod[]; perEUR?: Anchors; perUSD?: Anchors; }
const P = (from: number, to: number, code: string, name: string, symbol: string): CurrencyPeriod => ({ from, to, code, name, symbol });
const EURO = P(1999, 9999, 'EUR', 'euro', '€');
/** Moedas que passaram ao euro em 1999 (taxa de conversão fixa). */
const legacy = (code: string, name: string, symbol: string, anchors: Anchors): CountryFx => ({
  periods: [P(1990, 1998, code, name, symbol), EURO], perEUR: { ...anchors, 1999: 1, 2026: 1 },
});

export const FX: Record<string, CountryFx> = {
  PT: legacy('PTE', 'escudo', 'Esc.', { 1990: 181, 1992: 175, 1993: 188, 1995: 196, 1997: 198, 1998: 201 }),
  ES: legacy('ESP', 'peseta', 'Pta', { 1990: 130, 1992: 133, 1993: 149, 1995: 163, 1997: 165, 1998: 168 }),
  FR: legacy('FRF', 'franco francês', 'F', { 1990: 6.91, 1993: 6.63, 1995: 6.53, 1998: 6.6 }),
  IT: legacy('ITL', 'lira', '₤', { 1990: 1522, 1992: 1595, 1993: 1841, 1995: 2130, 1996: 1959, 1998: 1944 }),
  DE: legacy('DEM', 'marco alemão', 'DM', { 1990: 2.05, 1993: 1.94, 1995: 1.87, 1998: 1.97 }),
  FI: legacy('FIM', 'marco finlandês', 'mk', { 1990: 4.85, 1992: 5.81, 1993: 6.7, 1995: 5.71, 1998: 5.98 }),
  'GB-ENG': { periods: [P(1990, 9999, 'GBP', 'libra', '£')], perEUR: gbp() },
  'GB-SCT': { periods: [P(1990, 9999, 'GBP', 'libra', '£')], perEUR: gbp() },
  'GB-WLS': { periods: [P(1990, 9999, 'GBP', 'libra', '£')], perEUR: gbp() },
  DK: { periods: [P(1990, 9999, 'DKK', 'coroa dinamarquesa', 'kr.')], perEUR: { 1990: 7.86, 1993: 7.59, 1995: 7.33, 1998: 7.5, 1999: 7.44, 2026: 7.46 } },
  NO: { periods: [P(1990, 9999, 'NOK', 'coroa norueguesa', 'kr')], perUSD: { 1990: 6.26, 1995: 6.34, 2000: 8.8, 2002: 7.98, 2005: 6.44, 2008: 5.64, 2010: 6.04, 2012: 5.82, 2014: 6.3, 2015: 8.06, 2016: 8.4, 2018: 8.13, 2020: 9.42, 2021: 8.59, 2022: 9.61, 2023: 10.56, 2024: 10.75, 2025: 10.5, 2026: 10.2 } },
  SE: { periods: [P(1990, 9999, 'SEK', 'coroa sueca', 'kr')], perUSD: { 1990: 5.92, 1993: 7.78, 1995: 7.13, 2000: 9.16, 2001: 10.33, 2003: 8.09, 2005: 7.47, 2008: 6.59, 2010: 7.2, 2012: 6.77, 2014: 6.86, 2015: 8.43, 2017: 8.54, 2018: 8.69, 2019: 9.46, 2020: 9.21, 2021: 8.58, 2022: 10.11, 2023: 10.61, 2024: 10.57, 2025: 10.0, 2026: 9.6 } },
  US: { periods: [P(1990, 9999, 'USD', 'dólar', 'US$')], perUSD: { 1990: 1, 2026: 1 } },
  CA: { periods: [P(1990, 9999, 'CAD', 'dólar canadiano', 'C$')], perUSD: { 1990: 1.17, 1995: 1.37, 2000: 1.49, 2002: 1.57, 2005: 1.21, 2007: 1.07, 2008: 1.07, 2010: 1.03, 2012: 1.0, 2014: 1.1, 2015: 1.28, 2016: 1.33, 2018: 1.3, 2020: 1.34, 2021: 1.25, 2022: 1.3, 2023: 1.35, 2024: 1.37, 2025: 1.4, 2026: 1.38 } },
  // México: peso antigo até 1992 (1 peso novo = 1000 antigos).
  MX: { periods: [P(1990, 1992, 'MXP', 'peso mexicano (antigo)', '$'), P(1993, 9999, 'MXN', 'peso mexicano', '$')],
    perUSD: { 1990: 2813, 1991: 3018, 1992: 3095, 1993: 3.12, 1994: 3.38, 1995: 6.42, 1996: 7.6, 1998: 9.15, 2000: 9.46, 2002: 9.66, 2005: 10.9, 2008: 11.1, 2009: 13.5, 2012: 13.2, 2014: 13.3, 2015: 15.9, 2016: 18.7, 2017: 18.9, 2019: 19.3, 2020: 21.5, 2022: 20.1, 2023: 17.8, 2024: 18.3, 2025: 19.5, 2026: 18.5 } },
  // Brasil: cruzeiro (1990-1992), cruzeiro real (1993), real (desde 1994). Anos de hiperinflação: média anual.
  BR: { periods: [P(1990, 1992, 'BRE', 'cruzeiro', 'Cr$'), P(1993, 1993, 'BRR', 'cruzeiro real', 'CR$'), P(1994, 9999, 'BRL', 'real', 'R$')],
    perUSD: { 1990: 68, 1991: 406, 1992: 4500, 1993: 88, 1994: 0.85, 1995: 0.92, 1997: 1.08, 1999: 1.81, 2001: 2.35, 2002: 2.92, 2003: 3.08, 2005: 2.43, 2007: 1.95, 2008: 1.83, 2010: 1.76, 2011: 1.67, 2012: 1.95, 2014: 2.35, 2015: 3.33, 2016: 3.49, 2018: 3.65, 2019: 3.94, 2020: 5.16, 2021: 5.4, 2022: 5.16, 2023: 5.0, 2024: 5.39, 2025: 5.6, 2026: 5.4 } },
  // Argentina: austral até 1991, peso (convertibilidade 1:1 com o dólar até 2001).
  AR: { periods: [P(1990, 1991, 'ARA', 'austral', '₳'), P(1992, 9999, 'ARS', 'peso argentino', '$')],
    perUSD: { 1990: 4880, 1991: 9500, 1992: 1, 2001: 1, 2002: 3.1, 2003: 2.9, 2005: 2.9, 2007: 3.1, 2009: 3.7, 2011: 4.1, 2013: 5.5, 2014: 8.1, 2015: 9.3, 2016: 14.8, 2017: 16.6, 2018: 28, 2019: 48, 2020: 71, 2021: 95, 2022: 130, 2023: 297, 2024: 915, 2025: 1150, 2026: 1400 } },
  PY: { periods: [P(1990, 9999, 'PYG', 'guarani', '₲')],
    perUSD: { 1990: 1230, 1995: 1970, 2000: 3490, 2002: 5700, 2003: 6420, 2005: 6180, 2008: 4360, 2010: 4740, 2012: 4420, 2014: 4460, 2015: 5200, 2016: 5670, 2018: 5730, 2020: 6770, 2021: 6770, 2022: 6980, 2023: 7270, 2024: 7550, 2025: 7900, 2026: 7400 } },
};

function gbp(): Anchors {
  return { 1990: 0.71, 1992: 0.74, 1993: 0.78, 1995: 0.83, 1996: 0.81, 1997: 0.69, 1998: 0.68, 1999: 0.66, 2000: 0.61, 2001: 0.62, 2002: 0.63, 2003: 0.69,
    2004: 0.68, 2007: 0.68, 2008: 0.8, 2009: 0.89, 2010: 0.86, 2011: 0.87, 2012: 0.81, 2013: 0.85, 2014: 0.81, 2015: 0.73, 2016: 0.82, 2017: 0.88,
    2019: 0.88, 2020: 0.89, 2021: 0.86, 2022: 0.85, 2023: 0.87, 2024: 0.85, 2025: 0.85, 2026: 0.87 };
}

/** Interpolação entre âncoras; dentro de um período de moeda não se interpola através de uma mudança de moeda. */
function interp(a: Anchors, year: number, period?: CurrencyPeriod): number {
  const years = Object.keys(a).map(Number).filter((y) => !period || (y >= period.from && y <= period.to)).sort((x, y) => x - y);
  if (!years.length) throw new Error('sem âncoras');
  if (year <= years[0]) return a[years[0]];
  if (year >= years[years.length - 1]) return a[years[years.length - 1]];
  for (let i = 0; i < years.length - 1; i++) {
    const y0 = years[i], y1 = years[i + 1];
    if (year >= y0 && year <= y1) {
      // Interpolação geométrica (adequada a taxas que mudam por fatores).
      const t = (year - y0) / (y1 - y0);
      return a[y0] * (a[y1] / a[y0]) ** t;
    }
  }
  return a[years[years.length - 1]];
}

/** Moeda em vigor num país num ano, e quantas unidades valem 1 euro (ECU antes de 1999). */
export function currencyFor(country: string, year: number): CurrencyPeriod & { perEUR: number } {
  const fx = FX[country];
  const period = fx.periods.find((p) => year >= p.from && year <= p.to) ?? fx.periods[fx.periods.length - 1];
  const perEUR = fx.perEUR ? interp(fx.perEUR, year, period) : interp(fx.perUSD!, year, period) * interp(USD_PER_EUR, year);
  return { ...period, perEUR };
}
