import type { Culture } from './countries';

/**
 * Vocabulário para inventar nomes de clubes. Os nomes nunca usam o nome da cidade nem nomes de clubes reais:
 * combinam um tipo de clube com um nome de lugar inventado.
 */
export interface ClubVocab {
  /** Tipos: {X} é substituído pelo nome inventado. */
  types: string[];
  /** Palavra para estádio: {X} é substituído pelo nome inventado. */
  stadium: string[];
  /** Nome inventado: combinações de duas partes. */
  core: { a: string[]; b: string[]; join: 'space' | 'compound' };
  /** Adjetivos com género (para línguas latinas): b tem pares [masculino, feminino]; a tem o género. */
  gendered?: { a: [string, 'm' | 'f'][]; b: [string, string][] };
}

const latinPT = {
  a: [['Pedra', 'f'], ['Vale', 'm'], ['Torre', 'f'], ['Serra', 'f'], ['Ribeira', 'f'], ['Fonte', 'f'], ['Ponte', 'f'], ['Lagoa', 'f'], ['Penedo', 'm'], ['Outeiro', 'm'], ['Rocha', 'f'], ['Bosque', 'm'], ['Monte', 'm'], ['Farol', 'm'], ['Várzea', 'f'], ['Cerro', 'm']] as [string, 'm' | 'f'][],
  b: [['Alto', 'Alta'], ['Azul', 'Azul'], ['Velho', 'Velha'], ['Branco', 'Branca'], ['Fundo', 'Funda'], ['Novo', 'Nova'], ['Verde', 'Verde'], ['Negro', 'Negra'], ['Dourado', 'Dourada'], ['Bravo', 'Brava'], ['Claro', 'Clara'], ['Ruivo', 'Ruiva'], ['Largo', 'Larga'], ['Sereno', 'Serena']] as [string, string][],
};

export const CLUB_VOCAB: Record<Culture, ClubVocab> = {
  pt: { types: ['Clube {X}', 'Grupo Desportivo {X}', 'Associação Desportiva {X}', 'União {X}', 'Atlético {X}', '{X} Rugball Clube', 'Sociedade Desportiva {X}'],
    stadium: ['Estádio {X}', 'Campo {X}', 'Parque {X}'], core: { a: [], b: [], join: 'space' }, gendered: latinPT },
  br: { types: ['Esporte Clube {X}', 'Clube Atlético {X}', 'Associação Atlética {X}', '{X} Rugball Clube', 'Sociedade Esportiva {X}', 'Grêmio Esportivo {X}', 'União {X}'],
    stadium: ['Estádio {X}', 'Arena {X}'], core: { a: [], b: [], join: 'space' }, gendered: latinPT },
  es: { types: ['Club Deportivo {X}', 'Unión {X}', 'Atlético {X}', 'Sociedad Deportiva {X}', '{X} Rugball Club', 'Agrupación Deportiva {X}', 'Club {X}'],
    stadium: ['Estadio {X}', 'Campo {X}'], core: { a: [], b: [], join: 'space' },
    gendered: { a: [['Peña', 'f'], ['Valle', 'm'], ['Torre', 'f'], ['Sierra', 'f'], ['Ribera', 'f'], ['Fuente', 'f'], ['Puente', 'm'], ['Laguna', 'f'], ['Roca', 'f'], ['Monte', 'm'], ['Bosque', 'm'], ['Mirador', 'm'], ['Cerro', 'm'], ['Llano', 'm'], ['Arena', 'f'], ['Vega', 'f']],
      b: [['Alto', 'Alta'], ['Azul', 'Azul'], ['Viejo', 'Vieja'], ['Blanco', 'Blanca'], ['Hondo', 'Honda'], ['Nuevo', 'Nueva'], ['Verde', 'Verde'], ['Negro', 'Negra'], ['Dorado', 'Dorada'], ['Bravo', 'Brava'], ['Claro', 'Clara'], ['Rojo', 'Roja'], ['Ancho', 'Ancha'], ['Sereno', 'Serena']] } },
  latam: { types: ['Club Atlético {X}', 'Club Deportivo {X}', 'Club Social y Deportivo {X}', '{X} Rugball Club', 'Deportivo {X}', 'Club {X}', 'Unión {X}'],
    stadium: ['Estadio {X}', 'Cancha {X}'], core: { a: [], b: [], join: 'space' },
    gendered: { a: [['Peña', 'f'], ['Valle', 'm'], ['Torre', 'f'], ['Sierra', 'f'], ['Quebrada', 'f'], ['Fuente', 'f'], ['Puente', 'm'], ['Laguna', 'f'], ['Roca', 'f'], ['Cerro', 'm'], ['Monte', 'm'], ['Llano', 'm'], ['Pampa', 'f'], ['Barranca', 'f'], ['Médano', 'm'], ['Arroyo', 'm']],
      b: [['Alto', 'Alta'], ['Azul', 'Azul'], ['Viejo', 'Vieja'], ['Blanco', 'Blanca'], ['Hondo', 'Honda'], ['Nuevo', 'Nueva'], ['Verde', 'Verde'], ['Negro', 'Negra'], ['Dorado', 'Dorada'], ['Bravo', 'Brava'], ['Claro', 'Clara'], ['Colorado', 'Colorada'], ['Ancho', 'Ancha'], ['Sereno', 'Serena']] } },
  fr: { types: ['Union Sportive {X}', 'Association Sportive {X}', 'Stade {X}', 'Olympique {X}', '{X} Rugball Club', 'Entente {X}', 'Cercle {X}'],
    stadium: ['Stade {X}', 'Parc {X}'], core: { a: [], b: [], join: 'space' },
    gendered: { a: [['Roche', 'f'], ['Val', 'm'], ['Tour', 'f'], ['Mont', 'm'], ['Rive', 'f'], ['Fontaine', 'f'], ['Pont', 'm'], ['Lande', 'f'], ['Bois', 'm'], ['Phare', 'm'], ['Côte', 'f'], ['Pierre', 'f'], ['Plaine', 'f'], ['Chêne', 'm'], ['Étang', 'm'], ['Combe', 'f']],
      b: [['Haut', 'Haute'], ['Bleu', 'Bleue'], ['Vieux', 'Vieille'], ['Blanc', 'Blanche'], ['Profond', 'Profonde'], ['Neuf', 'Neuve'], ['Vert', 'Verte'], ['Noir', 'Noire'], ['Doré', 'Dorée'], ['Clair', 'Claire'], ['Gris', 'Grise'], ['Rouge', 'Rouge'], ['Large', 'Large'], ['Serein', 'Sereine']] } },
  it: { types: ['Unione Sportiva {X}', 'Associazione Sportiva {X}', 'Polisportiva {X}', '{X} Rugball Club', 'Atletico {X}', 'Società Sportiva {X}', 'Virtus {X}'],
    stadium: ['Stadio {X}', 'Campo {X}'], core: { a: [], b: [], join: 'space' },
    gendered: { a: [['Rocca', 'f'], ['Valle', 'f'], ['Torre', 'f'], ['Monte', 'm'], ['Fiume', 'm'], ['Fonte', 'f'], ['Ponte', 'm'], ['Lago', 'm'], ['Bosco', 'm'], ['Prato', 'm'], ['Colle', 'm'], ['Pietra', 'f'], ['Piana', 'f'], ['Quercia', 'f'], ['Riva', 'f'], ['Poggio', 'm']],
      b: [['Alto', 'Alta'], ['Azzurro', 'Azzurra'], ['Vecchio', 'Vecchia'], ['Bianco', 'Bianca'], ['Profondo', 'Profonda'], ['Nuovo', 'Nuova'], ['Verde', 'Verde'], ['Nero', 'Nera'], ['Dorato', 'Dorata'], ['Chiaro', 'Chiara'], ['Grigio', 'Grigia'], ['Rosso', 'Rossa'], ['Largo', 'Larga'], ['Sereno', 'Serena']] } },
  de: { types: ['SV {X}', 'FC {X}', 'TSV {X}', 'Rugball-Club {X}', 'SC {X}', 'VfR {X}', 'Eintracht {X}'], stadium: ['{X}-Arena', 'Stadion {X}'],
    core: { a: ['Grau', 'Eichen', 'Stein', 'Wolfs', 'Raben', 'Silber', 'Nord', 'Falken', 'Hoch', 'Tannen', 'Eisen', 'Blau', 'Linden', 'Felsen', 'Buchen', 'Kranich'], b: ['bach', 'feld', 'berg', 'au', 'heim', 'tal', 'brück', 'hain', 'burg', 'furt', 'horst', 'wald', 'see', 'grund', 'stede', 'wiese'], join: 'compound' } },
  en: { types: ['{X} FC', '{X} Athletic', '{X} Rugball Club', '{X} United', '{X} Comets', '{X} Ironmen', '{X} Pioneers'], stadium: ['{X} Field', '{X} Park', '{X} Stadium'],
    core: { a: ['Kestrel', 'Raven', 'Silver', 'Granite', 'Cedar', 'Hollow', 'Thunder', 'Iron', 'Maple', 'Copper', 'Eagle', 'Timber', 'Prairie', 'Harbor', 'Summit', 'Willow'], b: ['gate', 'ridge', 'brook', 'field', 'crest', 'wood', 'mere', 'point', 'stone', 'vale', 'haven', 'ford', 'run', 'bluff', 'creek', 'hill'], join: 'compound' } },
  gb: { types: ['{X} FC', '{X} Athletic', '{X} Rovers', '{X} Wanderers', '{X} Rugball Club', '{X} Albion', '{X} Swifts'], stadium: ['{X} Park', '{X} Road', '{X} Ground'],
    core: { a: ['Kestrel', 'Raven', 'Ash', 'Thorn', 'Grey', 'Hawk', 'Bramble', 'Elder', 'Fern', 'Heron', 'Larch', 'Marsh', 'Oak', 'Rook', 'Sedge', 'Wren'], b: ['combe', 'gate', 'mere', 'wick', 'thwaite', 'leigh', 'hurst', 'stow', 'cott', 'fold', 'holme', 'by', 'den', 'ley', 'well', 'worth'], join: 'compound' } },
  sco: { types: ['{X} FC', '{X} Athletic', '{X} Thistle', '{X} Rovers', '{X} Rugball Club', '{X} Albion', '{X} Swifts'], stadium: ['{X} Park', '{X} Brae'],
    core: { a: ['Glen', 'Craig', 'Kil', 'Inver', 'Strath', 'Bal', 'Dun', 'Auch', 'Ben', 'Loch', 'Kin', 'Tor', 'Car', 'Drum', 'Pit', 'Ard'], b: ['more', 'burn', 'lee', 'ross', 'holm', 'cairn', 'brae', 'muir', 'shiel', 'linn', 'mhor', 'rig', 'airlie', 'gowan', 'nevis', 'dhu'], join: 'compound' } },
  wls: { types: ['{X} FC', 'CPD {X}', '{X} Athletic', '{X} Rugball Club', '{X} Town', 'Clwb {X}', '{X} Dragons'], stadium: ['Parc {X}', 'Maes {X}'],
    core: { a: ['Aber', 'Llan', 'Pen', 'Caer', 'Bryn', 'Cwm', 'Tre', 'Nant', 'Glyn', 'Rhos', 'Maes', 'Coed', 'Dol', 'Gwern', 'Hafod', 'Moel'], b: ['gwyn', 'ddu', 'fawr', 'coed', 'maen', 'glas', 'wen', 'teg', 'hir', 'goch', 'erw', 'onn', 'fedw', 'garn', 'eithin', 'frân'], join: 'compound' } },
  no: { types: ['IL {X}', '{X} IF', 'SK {X}', '{X} BK', '{X} Rugball', '{X} Ballklubb', 'FK {X}'], stadium: ['{X} Stadion', '{X} Arena'],
    core: { a: ['Fjell', 'Stein', 'Ravn', 'Ulv', 'Sølv', 'Nord', 'Falk', 'Gran', 'Bjørk', 'Elv', 'Is', 'Sjø', 'Myr', 'Lyng', 'Furu', 'Skjær'], b: ['dal', 'heim', 'vik', 'vang', 'nes', 'berg', 'rud', 'haug', 'li', 'stad', 'mo', 'skog', 'voll', 'tun', 'bø', 'set'], join: 'compound' } },
  sv: { types: ['IF {X}', '{X} BK', '{X} IK', '{X} FF', '{X} Rugball', 'GIF {X}', '{X} SK'], stadium: ['{X} Arena', '{X} IP'],
    core: { a: ['Sten', 'Varg', 'Korp', 'Silver', 'Norr', 'Falk', 'Gran', 'Björk', 'Älv', 'Sjö', 'Ek', 'Lind', 'Ljung', 'Tall', 'Hök', 'Rön'], b: ['dal', 'by', 'berg', 'holm', 'vik', 'sund', 'torp', 'näs', 'å', 'stad', 'hult', 'mo', 'ås', 'lund', 'tuna', 'vall'], join: 'compound' } },
  da: { types: ['{X} BK', '{X} IF', 'FC {X}', '{X} Rugballklub', '{X} IK', 'B {X}', '{X} Fremad'], stadium: ['{X} Stadion', '{X} Park'],
    core: { a: ['Sten', 'Ulve', 'Ravne', 'Sølv', 'Nord', 'Falke', 'Gran', 'Birke', 'Å', 'Sø', 'Ege', 'Bakke', 'Lyng', 'Hede', 'Strand', 'Mose'], b: ['by', 'lund', 'holm', 'bjerg', 'rup', 'sted', 'vig', 'høj', 'dal', 'gård', 'skov', 'torp', 'næs', 'havn', 'løse', 'vang'], join: 'compound' } },
  fi: { types: ['FC {X}', '{X} RC', '{X} Pallo', 'IF {X}', '{X} Rugball', 'Urheiluseura {X}', 'Seura {X}'], stadium: ['{X} Stadion', '{X} Areena'],
    core: { a: ['Kivi', 'Susi', 'Korppi', 'Hopea', 'Pohjois', 'Haukka', 'Kuusi', 'Koivu', 'Joki', 'Järvi', 'Tammi', 'Mänty', 'Kallio', 'Harju', 'Kotka', 'Lumi'], b: ['lahti', 'koski', 'niemi', 'salo', 'mäki', 'järvi', 'ranta', 'vaara', 'lampi', 'saari', 'kangas', 'lehto', 'suo', 'harju', 'oja', 'vuori'], join: 'compound' } },
};

/** Palavras de clubes reais que não podem aparecer num nome gerado (verificação de segurança). */
export const FORBIDDEN_CLUB_WORDS = ['Benfica', 'Sporting Clube de Portugal', 'Real Madrid', 'Barcelona', 'Juventus', 'Bayern', 'Manchester', 'Liverpool',
  'Celtic', 'Rangers', 'Flamengo', 'Boca', 'River Plate', 'Olympique de Marseille', 'Paris Saint', 'Borussia', 'Ajax', 'Toulouse', 'Leinster',
  'Saracens', 'Leicester Tigers', 'Crusaders', 'Galaxy', 'Cerro Porteño', 'Olimpia', 'Peñarol', 'Corinthians', 'Palmeiras'];

export const COLORS: [string, string][] = [
  ['Azul', '#1d4ed8'], ['Vermelho', '#dc2626'], ['Verde', '#15803d'], ['Amarelo', '#facc15'], ['Branco', '#f8fafc'], ['Preto', '#111827'],
  ['Laranja', '#f97316'], ['Grená', '#7f1d1d'], ['Azul-celeste', '#38bdf8'], ['Roxo', '#6d28d9'], ['Dourado', '#ca8a04'], ['Cinzento', '#6b7280'],
  ['Verde-escuro', '#14532d'], ['Azul-marinho', '#1e3a8a'], ['Rosa', '#db2777'], ['Castanho', '#78350f'],
];

export const SYMBOLS = ['lobo', 'corvo', 'falcão', 'touro', 'leão', 'urso', 'águia', 'raposa', 'veado', 'carvalho', 'farol', 'âncora', 'torre', 'estrela',
  'serpente', 'javali', 'cavalo', 'grifo', 'dragão', 'coruja', 'garça', 'texugo', 'lince', 'castelo', 'sol', 'lua', 'machado', 'escudo'];
