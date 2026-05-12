// ============================================================
//  DONNÉES CdM 2026
// ============================================================

const GROUPS = {
  A: ['Mexique', 'Afrique du Sud', 'Corée du Sud', 'Tchéquie'],
  B: ['Canada', 'Bosnie-Herzégovine', 'Qatar', 'Suisse'],
  C: ['Brésil', 'Maroc', 'Haïti', 'Écosse'],
  D: ['États-Unis', 'Paraguay', 'Australie', 'Turquie'],
  E: ['Allemagne', 'Curaçao', "Côte d'Ivoire", 'Équateur'],
  F: ['Pays-Bas', 'Japon', 'Suède', 'Tunisie'],
  G: ['Belgique', 'Égypte', 'Iran', 'Nouvelle-Zélande'],
  H: ['Espagne', 'Cap-Vert', 'Arabie Saoudite', 'Uruguay'],
  I: ['France', 'Sénégal', 'Irak', 'Norvège'],
  J: ['Argentine', 'Algérie', 'Autriche', 'Jordanie'],
  K: ['Portugal', 'RD Congo', 'Ouzbékistan', 'Colombie'],
  L: ['Angleterre', 'Croatie', 'Ghana', 'Panama'],
};

const FLAGS = {
  'Mexique': '🇲🇽', 'Afrique du Sud': '🇿🇦', 'Corée du Sud': '🇰🇷', 'Tchéquie': '🇨🇿',
  'Canada': '🇨🇦', 'Bosnie-Herzégovine': '🇧🇦', 'Qatar': '🇶🇦', 'Suisse': '🇨🇭',
  'Brésil': '🇧🇷', 'Maroc': '🇲🇦', 'Haïti': '🇭🇹', 'Écosse': '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
  'États-Unis': '🇺🇸', 'Paraguay': '🇵🇾', 'Australie': '🇦🇺', 'Turquie': '🇹🇷',
  'Allemagne': '🇩🇪', 'Curaçao': '🇨🇼', "Côte d'Ivoire": '🇨🇮', 'Équateur': '🇪🇨',
  'Pays-Bas': '🇳🇱', 'Japon': '🇯🇵', 'Suède': '🇸🇪', 'Tunisie': '🇹🇳',
  'Belgique': '🇧🇪', 'Égypte': '🇪🇬', 'Iran': '🇮🇷', 'Nouvelle-Zélande': '🇳🇿',
  'Espagne': '🇪🇸', 'Cap-Vert': '🇨🇻', 'Arabie Saoudite': '🇸🇦', 'Uruguay': '🇺🇾',
  'France': '🇫🇷', 'Sénégal': '🇸🇳', 'Irak': '🇮🇶', 'Norvège': '🇳🇴',
  'Argentine': '🇦🇷', 'Algérie': '🇩🇿', 'Autriche': '🇦🇹', 'Jordanie': '🇯🇴',
  'Portugal': '🇵🇹', 'RD Congo': '🇨🇩', 'Ouzbékistan': '🇺🇿', 'Colombie': '🇨🇴',
  'Angleterre': '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'Croatie': '🇭🇷', 'Ghana': '🇬🇭', 'Panama': '🇵🇦',
};

// ============================================================
//  CÔTES DE VICTOIRE (multiplicateur de points)
//  Source : fichier cotes victoire coupe du monde.xlsx
// ============================================================
const ODDS = {
  'Espagne': 5.5,
  'France': 6,
  'Angleterre': 7,
  'Brésil': 9,
  'Argentine': 9,
  'Portugal': 12,
  'Allemagne': 13,
  'Pays-Bas': 21,
  'Norvège': 26,
  'Belgique': 34,
  'Colombie': 34,
  'Japon': 51,
  'Maroc': 51,
  'États-Unis': 67,
  'Uruguay': 67,
  'Suisse': 81,
  'Mexique': 81,
  'Croatie': 81,
  'Turquie': 81,
  'Équateur': 101,
  'Sénégal': 101,
  'Suède': 126,
  'Canada': 151,
  'Autriche': 151,
  'Paraguay': 151,
  'Écosse': 251,
  'Bosnie-Herzégovine': 251,
  "Côte d'Ivoire": 301,
  'Égypte': 301,
  'Tchéquie': 301,
  'Ghana': 401,
  'Algérie': 401,
  'Corée du Sud': 501,
  'Tunisie': 501,
  'Australie': 501,
  'Iran': 501,
  'RD Congo': 751,
  'Afrique du Sud': 1001,
  'Qatar': 1001,
  'Arabie Saoudite': 1001,
  'Panama': 1501,
  'Nouvelle-Zélande': 1501,
  'Irak': 1501,
  'Ouzbékistan': 1501,
  'Cap-Vert': 2001,
  'Curaçao': 2001,
  'Jordanie': 2501,
  'Haïti': 3001,
};

function getOdds(team) {
  return ODDS[team] || 100;
}

// ============================================================
//  BRACKET DE LA PHASE ÉLIMINATOIRE — Structure exacte FIFA 2026
//  (lue depuis le tableau officiel)
//
//  Les 16 matchs des 16es de finale (de haut en bas) :
//   R32_1 : 1E  vs meilleur 3e parmi {A,B,C,D,F}
//   R32_2 : 1I  vs meilleur 3e parmi {C,D,F,G,H}
//   R32_3 : 2A  vs 2B
//   R32_4 : 1F  vs 2C
//   R32_5 : 2K  vs 2L
//   R32_6 : 1H  vs 2J
//   R32_7 : 1D  vs meilleur 3e parmi {B,E,F,I,J}
//   R32_8 : 1G  vs meilleur 3e parmi {A,E,H,I,J}
//   R32_9 : 1C  vs 2F
//   R32_10: 2E  vs 2I
//   R32_11: 1A  vs meilleur 3e parmi {C,E,F,H,I}
//   R32_12: 1L  vs meilleur 3e parmi {E,H,I,J,K}
//   R32_13: 1J  vs 2H
//   R32_14: 2D  vs 2G
//   R32_15: 1B  vs meilleur 3e parmi {E,F,G,I,J}
//   R32_16: 1K  vs meilleur 3e parmi {D,E,I,J,L}
//
//  "Meilleur 3e parmi {X,Y,...}" = le 3e classé le plus haut
//  dans le classement des 3es du joueur, dont le groupe
//  d'origine figure dans la liste autorisée pour ce match.
//
//  type: 'W' = 1er, 'R' = 2e, 'T3' = meilleur 3e éligible
//  Pour 'T3', la propriété 'eligible' liste les groupes autorisés.
// ============================================================

const R32_MATCHES = [
  { id: 'R32_1',  t1: {type:'W', g:'E'}, t2: {type:'T3', r32Id:'R32_1'} },
  { id: 'R32_2',  t1: {type:'W', g:'I'}, t2: {type:'T3', r32Id:'R32_2'} },
  { id: 'R32_3',  t1: {type:'R', g:'A'}, t2: {type:'R',  g:'B'} },
  { id: 'R32_4',  t1: {type:'W', g:'F'}, t2: {type:'R',  g:'C'} },
  { id: 'R32_5',  t1: {type:'R', g:'K'}, t2: {type:'R',  g:'L'} },
  { id: 'R32_6',  t1: {type:'W', g:'H'}, t2: {type:'R',  g:'J'} },
  { id: 'R32_7',  t1: {type:'W', g:'D'}, t2: {type:'T3', r32Id:'R32_7'} },
  { id: 'R32_8',  t1: {type:'W', g:'G'}, t2: {type:'T3', r32Id:'R32_8'} },
  { id: 'R32_9',  t1: {type:'W', g:'C'}, t2: {type:'R',  g:'F'} },
  { id: 'R32_10', t1: {type:'R', g:'E'}, t2: {type:'R',  g:'I'} },
  { id: 'R32_11', t1: {type:'W', g:'A'}, t2: {type:'T3', r32Id:'R32_11'} },
  { id: 'R32_12', t1: {type:'W', g:'L'}, t2: {type:'T3', r32Id:'R32_12'} },
  { id: 'R32_13', t1: {type:'W', g:'J'}, t2: {type:'R',  g:'H'} },
  { id: 'R32_14', t1: {type:'R', g:'D'}, t2: {type:'R',  g:'G'} },
  { id: 'R32_15', t1: {type:'W', g:'B'}, t2: {type:'T3', r32Id:'R32_15'} },
  { id: 'R32_16', t1: {type:'W', g:'K'}, t2: {type:'T3', r32Id:'R32_16'} },
];

const QF_MATCHES = [
  { id: 'QF1', from: ['R32_1',  'R32_2']  },
  { id: 'QF2', from: ['R32_3',  'R32_4']  },
  { id: 'QF3', from: ['R32_5',  'R32_6']  },
  { id: 'QF4', from: ['R32_7',  'R32_8']  },
  { id: 'QF5', from: ['R32_9',  'R32_10'] },
  { id: 'QF6', from: ['R32_11', 'R32_12'] },
  { id: 'QF7', from: ['R32_13', 'R32_14'] },
  { id: 'QF8', from: ['R32_15', 'R32_16'] },
];

const SF_MATCHES = [
  { id: 'SF1', from: ['QF1', 'QF2'] },
  { id: 'SF2', from: ['QF3', 'QF4'] },
  { id: 'SF3', from: ['QF5', 'QF6'] },
  { id: 'SF4', from: ['QF7', 'QF8'] },
];

const F_MATCHES = [
  { id: 'F1', from: ['SF1', 'SF2'] },
  { id: 'F2', from: ['SF3', 'SF4'] },
];

const FINAL_MATCH = { id: 'FINAL', from: ['F1', 'F2'] };

// Tous les matchs KO dans l'ordre
const ALL_KO_ROUNDS = [
  { label: '16es de finale',  matches: R32_MATCHES  },
  { label: 'Quarts de finale', matches: QF_MATCHES  },
  { label: 'Demi-finales',    matches: SF_MATCHES   },
  { label: 'Petite finale',   matches: F_MATCHES    },
  { label: 'Finale',          matches: [FINAL_MATCH] },
];

// ============================================================
//  HELPERS
// ============================================================

function flag(team) {
  return FLAGS[team] ? FLAGS[team] : '';
}

function teamLabel(team) {
  if (!team) return '';
  const f = flag(team);
  return f ? `${f} ${team}` : team;
}

// ============================================================
//  CALCUL DES POINTS
//
//  Phase de groupes (par groupe) :
//    +3 pts si l'équipe est au bon rang (1er à la bonne place) × côte
//    +1 pt  si l'équipe est qualifiée mais pas à la bonne place × côte
//    (rang 1 et 2 = qualifiés directs)
//
//  Phase éliminatoire :
//    +3 pts pour chaque vainqueur correct × côte du vainqueur
// ============================================================

function calcGroupPoints(playerRanking, actualRanking) {
  // playerRanking & actualRanking : tableau de 4 équipes (index 0 = 1er)
  let pts = 0;
  const actualTop2 = new Set([actualRanking[0], actualRanking[1]]);

  playerRanking.forEach((team, idx) => {
    if (idx >= 2) return; // On ne score que les 2 premiers du groupe côté joueur
    if (team === actualRanking[idx]) {
      // Bonne équipe, bonne place
      pts += 3 * getOdds(team);
    } else if (actualTop2.has(team)) {
      // Bonne équipe qualifiée, mauvaise place
      pts += 1 * getOdds(team);
    }
  });
  return pts;
}

function calcThirdPoints(playerThirds, actualThirds) {
  // playerThirds & actualThirds : tableau des 12 troisièmes classés (les 8 premiers se qualifient)
  if (!actualThirds || actualThirds.length === 0) return 0;
  let pts = 0;
  const actualQualified = new Set(actualThirds.slice(0, 8));
  playerThirds.slice(0, 8).forEach((team, idx) => {
    if (team === actualThirds[idx]) {
      pts += 3 * getOdds(team);
    } else if (actualQualified.has(team)) {
      pts += 1 * getOdds(team);
    }
  });
  return pts;
}

function calcKOPoints(playerKO, actualKO) {
  if (!actualKO) return 0;
  let pts = 0;
  const allIds = [
    ...R32_MATCHES.map(m => m.id),
    ...QF_MATCHES.map(m => m.id),
    ...SF_MATCHES.map(m => m.id),
    ...F_MATCHES.map(m => m.id),
    FINAL_MATCH.id,
  ];
  allIds.forEach(id => {
    const pw = playerKO[id]?.winner;
    const aw = actualKO[id]?.winner;
    if (pw && aw && pw === aw) {
      pts += 3 * getOdds(pw);
    }
  });
  return pts;
}

function calcTotalPoints(player, actual) {
  if (!actual || !actual.groupRankings) return null;
  let total = 0;

  // Groupes
  Object.keys(GROUPS).forEach(g => {
    if (player.groupRankings[g] && actual.groupRankings[g]) {
      total += calcGroupPoints(player.groupRankings[g], actual.groupRankings[g]);
    }
  });

  // Meilleurs 3es
  if (player.thirdRankings && actual.thirdRankings) {
    total += calcThirdPoints(player.thirdRankings, actual.thirdRankings);
  }

  // Phase KO
  if (player.knockout && actual.knockout) {
    total += calcKOPoints(player.knockout, actual.knockout);
  }

  return Math.round(total);
}
// Table de correspondance FIFA 2026 : 495 combinaisons de 3es qualifiés
// Clé = groupes qualifiés triés, valeur = {matchSlot: groupeDu3e}
// matchSlot : "1A"=Match79, "1B"=Match85, "1D"=Match81, "1E"=Match74, "1G"=Match82, "1I"=Match77, "1K"=Match87, "1L"=Match80
const T3_COMBINATIONS = {
  "A,B,C,D,E,F,G,H": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"E"},
  "A,B,C,D,E,F,G,I": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"I"},
  "A,B,C,D,E,F,G,J": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"J"},
  "A,B,C,D,E,F,G,K": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"K"},
  "A,B,C,D,E,F,G,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"E"},
  "A,B,C,D,E,F,H,I": {"1A":"H", "1B":"E", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"I"},
  "A,B,C,D,E,F,H,J": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"E"},
  "A,B,C,D,E,F,H,K": {"1A":"H", "1B":"E", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"K"},
  "A,B,C,D,E,F,H,L": {"1A":"H", "1B":"F", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"E"},
  "A,B,C,D,E,F,I,J": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"I"},
  "A,B,C,D,E,F,I,K": {"1A":"C", "1B":"E", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,B,C,D,E,F,I,L": {"1A":"C", "1B":"E", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,B,C,D,E,F,J,K": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"K"},
  "A,B,C,D,E,F,J,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"E"},
  "A,B,C,D,E,F,K,L": {"1A":"C", "1B":"E", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,C,D,E,G,H,I": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"E", "1L":"I"},
  "A,B,C,D,E,G,H,J": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"E", "1L":"J"},
  "A,B,C,D,E,G,H,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"E", "1L":"K"},
  "A,B,C,D,E,G,H,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"E"},
  "A,B,C,D,E,G,I,J": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"J"},
  "A,B,C,D,E,G,I,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"K"},
  "A,B,C,D,E,G,I,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"I"},
  "A,B,C,D,E,G,J,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"J", "1L":"K"},
  "A,B,C,D,E,G,J,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"J"},
  "A,B,C,D,E,G,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,B,C,D,E,H,I,J": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"E", "1L":"I"},
  "A,B,C,D,E,H,I,K": {"1A":"H", "1B":"E", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"K"},
  "A,B,C,D,E,H,I,L": {"1A":"H", "1B":"E", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"I"},
  "A,B,C,D,E,H,J,K": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"E", "1L":"K"},
  "A,B,C,D,E,H,J,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"E"},
  "A,B,C,D,E,H,K,L": {"1A":"H", "1B":"E", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,B,C,D,E,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"K"},
  "A,B,C,D,E,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"I"},
  "A,B,C,D,E,I,K,L": {"1A":"E", "1B":"I", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,B,C,D,E,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,B,C,D,F,G,H,I": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"I"},
  "A,B,C,D,F,G,H,J": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"J"},
  "A,B,C,D,F,G,H,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"K"},
  "A,B,C,D,F,G,H,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"H"},
  "A,B,C,D,F,G,I,J": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"J"},
  "A,B,C,D,F,G,I,K": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,B,C,D,F,G,I,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,B,C,D,F,G,J,K": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"J", "1L":"K"},
  "A,B,C,D,F,G,J,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"J"},
  "A,B,C,D,F,G,K,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,C,D,F,H,I,J": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"I"},
  "A,B,C,D,F,H,I,K": {"1A":"H", "1B":"F", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"K"},
  "A,B,C,D,F,H,I,L": {"1A":"H", "1B":"F", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"I"},
  "A,B,C,D,F,H,J,K": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"K"},
  "A,B,C,D,F,H,J,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"H"},
  "A,B,C,D,F,H,K,L": {"1A":"H", "1B":"F", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,B,C,D,F,I,J,K": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,B,C,D,F,I,J,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,B,C,D,F,I,K,L": {"1A":"C", "1B":"I", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,C,D,F,J,K,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,C,D,G,H,I,J": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"J"},
  "A,B,C,D,G,H,I,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"K"},
  "A,B,C,D,G,H,I,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"I"},
  "A,B,C,D,G,H,J,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"J", "1L":"K"},
  "A,B,C,D,G,H,J,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"J"},
  "A,B,C,D,G,H,K,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,B,C,D,G,I,J,K": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"I", "1L":"K"},
  "A,B,C,D,G,I,J,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"L", "1L":"I"},
  "A,B,C,D,G,I,K,L": {"1A":"I", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,B,C,D,G,J,K,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,C,D,H,I,J,K": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"K"},
  "A,B,C,D,H,I,J,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"I"},
  "A,B,C,D,H,I,K,L": {"1A":"H", "1B":"I", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,B,C,D,H,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,B,C,D,I,J,K,L": {"1A":"I", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,B,C,E,F,G,H,I": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"E", "1L":"I"},
  "A,B,C,E,F,G,H,J": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"E", "1L":"J"},
  "A,B,C,E,F,G,H,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"E", "1L":"K"},
  "A,B,C,E,F,G,H,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"E"},
  "A,B,C,E,F,G,I,J": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"I", "1L":"J"},
  "A,B,C,E,F,G,I,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,B,C,E,F,G,I,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,B,C,E,F,G,J,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"J", "1L":"K"},
  "A,B,C,E,F,G,J,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"J"},
  "A,B,C,E,F,G,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,C,E,F,H,I,J": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"E", "1L":"I"},
  "A,B,C,E,F,H,I,K": {"1A":"H", "1B":"E", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,B,C,E,F,H,I,L": {"1A":"H", "1B":"E", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,B,C,E,F,H,J,K": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"E", "1L":"K"},
  "A,B,C,E,F,H,J,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"E"},
  "A,B,C,E,F,H,K,L": {"1A":"H", "1B":"E", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,C,E,F,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,B,C,E,F,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,B,C,E,F,I,K,L": {"1A":"E", "1B":"I", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,C,E,F,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,C,E,G,H,I,J": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"G", "1K":"E", "1L":"I"},
  "A,B,C,E,G,H,I,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"H", "1K":"I", "1L":"K"},
  "A,B,C,E,G,H,I,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"H", "1K":"L", "1L":"I"},
  "A,B,C,E,G,H,J,K": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"G", "1K":"E", "1L":"K"},
  "A,B,C,E,G,H,J,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"G", "1K":"L", "1L":"E"},
  "A,B,C,E,G,H,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,C,E,G,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"G", "1K":"I", "1L":"K"},
  "A,B,C,E,G,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"G", "1K":"L", "1L":"I"},
  "A,B,C,E,G,I,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"A", "1G":"I", "1I":"C", "1K":"L", "1L":"K"},
  "A,B,C,E,G,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,C,E,H,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"H", "1K":"I", "1L":"K"},
  "A,B,C,E,H,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"H", "1K":"L", "1L":"I"},
  "A,B,C,E,H,I,K,L": {"1A":"E", "1B":"I", "1D":"B", "1E":"C", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,C,E,H,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,C,E,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"A", "1G":"I", "1I":"C", "1K":"L", "1L":"K"},
  "A,B,C,F,G,H,I,J": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"I", "1L":"J"},
  "A,B,C,F,G,H,I,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,B,C,F,G,H,I,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,B,C,F,G,H,J,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"J", "1L":"K"},
  "A,B,C,F,G,H,J,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"J"},
  "A,B,C,F,G,H,K,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,C,F,G,I,J,K": {"1A":"C", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"G", "1K":"I", "1L":"K"},
  "A,B,C,F,G,I,J,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"G", "1K":"L", "1L":"I"},
  "A,B,C,F,G,I,K,L": {"1A":"I", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,C,F,G,J,K,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,C,F,H,I,J,K": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,B,C,F,H,I,J,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,B,C,F,H,I,K,L": {"1A":"H", "1B":"I", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,C,F,H,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,C,F,I,J,K,L": {"1A":"I", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,C,G,H,I,J,K": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"G", "1K":"I", "1L":"K"},
  "A,B,C,G,H,I,J,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"G", "1K":"L", "1L":"I"},
  "A,B,C,G,H,I,K,L": {"1A":"I", "1B":"G", "1D":"B", "1E":"C", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,C,G,H,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,C,G,I,J,K,L": {"1A":"I", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,C,H,I,J,K,L": {"1A":"I", "1B":"J", "1D":"B", "1E":"C", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,D,E,F,G,H,I": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"I"},
  "A,B,D,E,F,G,H,J": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"J"},
  "A,B,D,E,F,G,H,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"K"},
  "A,B,D,E,F,G,H,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"E"},
  "A,B,D,E,F,G,I,J": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"J"},
  "A,B,D,E,F,G,I,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,B,D,E,F,G,I,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,B,D,E,F,G,J,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"J", "1L":"K"},
  "A,B,D,E,F,G,J,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"J"},
  "A,B,D,E,F,G,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,D,E,F,H,I,J": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"I"},
  "A,B,D,E,F,H,I,K": {"1A":"H", "1B":"E", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,B,D,E,F,H,I,L": {"1A":"H", "1B":"E", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,B,D,E,F,H,J,K": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"K"},
  "A,B,D,E,F,H,J,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"E"},
  "A,B,D,E,F,H,K,L": {"1A":"H", "1B":"E", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,D,E,F,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,B,D,E,F,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,B,D,E,F,I,K,L": {"1A":"E", "1B":"I", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,D,E,F,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,D,E,G,H,I,J": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"E", "1L":"I"},
  "A,B,D,E,G,H,I,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"H", "1K":"I", "1L":"K"},
  "A,B,D,E,G,H,I,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"H", "1K":"L", "1L":"I"},
  "A,B,D,E,G,H,J,K": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"E", "1L":"K"},
  "A,B,D,E,G,H,J,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"L", "1L":"E"},
  "A,B,D,E,G,H,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,D,E,G,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"I", "1L":"K"},
  "A,B,D,E,G,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"L", "1L":"I"},
  "A,B,D,E,G,I,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"A", "1G":"I", "1I":"D", "1K":"L", "1L":"K"},
  "A,B,D,E,G,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,D,E,H,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"H", "1K":"I", "1L":"K"},
  "A,B,D,E,H,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"H", "1K":"L", "1L":"I"},
  "A,B,D,E,H,I,K,L": {"1A":"E", "1B":"I", "1D":"B", "1E":"D", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,D,E,H,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,D,E,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"A", "1G":"I", "1I":"D", "1K":"L", "1L":"K"},
  "A,B,D,F,G,H,I,J": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"J"},
  "A,B,D,F,G,H,I,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,B,D,F,G,H,I,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,B,D,F,G,H,J,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"J", "1L":"K"},
  "A,B,D,F,G,H,J,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"J"},
  "A,B,D,F,G,H,K,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,D,F,G,I,J,K": {"1A":"F", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"I", "1L":"K"},
  "A,B,D,F,G,I,J,L": {"1A":"F", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"L", "1L":"I"},
  "A,B,D,F,G,I,K,L": {"1A":"I", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,D,F,G,J,K,L": {"1A":"F", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,D,F,H,I,J,K": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,B,D,F,H,I,J,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,B,D,F,H,I,K,L": {"1A":"H", "1B":"I", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,D,F,H,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,D,F,I,J,K,L": {"1A":"I", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,D,G,H,I,J,K": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"I", "1L":"K"},
  "A,B,D,G,H,I,J,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"L", "1L":"I"},
  "A,B,D,G,H,I,K,L": {"1A":"I", "1B":"G", "1D":"B", "1E":"D", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,D,G,H,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,D,G,I,J,K,L": {"1A":"I", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,D,H,I,J,K,L": {"1A":"I", "1B":"J", "1D":"B", "1E":"D", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,E,F,G,H,I,J": {"1A":"H", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"G", "1K":"E", "1L":"I"},
  "A,B,E,F,G,H,I,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"F", "1G":"A", "1I":"H", "1K":"I", "1L":"K"},
  "A,B,E,F,G,H,I,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"F", "1G":"A", "1I":"H", "1K":"L", "1L":"I"},
  "A,B,E,F,G,H,J,K": {"1A":"H", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"G", "1K":"E", "1L":"K"},
  "A,B,E,F,G,H,J,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"G", "1K":"L", "1L":"E"},
  "A,B,E,F,G,H,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"F", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,E,F,G,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"G", "1K":"I", "1L":"K"},
  "A,B,E,F,G,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"G", "1K":"L", "1L":"I"},
  "A,B,E,F,G,I,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"A", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,E,F,G,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,E,F,H,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"H", "1K":"I", "1L":"K"},
  "A,B,E,F,H,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"H", "1K":"L", "1L":"I"},
  "A,B,E,F,H,I,K,L": {"1A":"E", "1B":"I", "1D":"B", "1E":"F", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,E,F,H,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,E,F,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"A", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,E,G,H,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"A", "1G":"H", "1I":"G", "1K":"I", "1L":"K"},
  "A,B,E,G,H,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"A", "1G":"H", "1I":"G", "1K":"L", "1L":"I"},
  "A,B,E,G,H,I,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"A", "1G":"I", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,E,G,H,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"A", "1G":"H", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,E,G,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"A", "1G":"I", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,E,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"A", "1G":"I", "1I":"H", "1K":"L", "1L":"K"},
  "A,B,F,G,H,I,J,K": {"1A":"H", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"G", "1K":"I", "1L":"K"},
  "A,B,F,G,H,I,J,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"G", "1K":"L", "1L":"I"},
  "A,B,F,G,H,I,K,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"A", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,F,G,H,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,F,G,I,J,K,L": {"1A":"I", "1B":"J", "1D":"B", "1E":"F", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,B,F,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"A", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "A,B,G,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"A", "1G":"I", "1I":"G", "1K":"L", "1L":"K"},
  "A,C,D,E,F,G,H,I": {"1A":"H", "1B":"G", "1D":"E", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"I"},
  "A,C,D,E,F,G,H,J": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"E"},
  "A,C,D,E,F,G,H,K": {"1A":"H", "1B":"G", "1D":"E", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"K"},
  "A,C,D,E,F,G,H,L": {"1A":"H", "1B":"G", "1D":"F", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"E"},
  "A,C,D,E,F,G,I,J": {"1A":"C", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"I"},
  "A,C,D,E,F,G,I,K": {"1A":"C", "1B":"G", "1D":"E", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,C,D,E,F,G,I,L": {"1A":"C", "1B":"G", "1D":"E", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,C,D,E,F,G,J,K": {"1A":"C", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"K"},
  "A,C,D,E,F,G,J,L": {"1A":"C", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"E"},
  "A,C,D,E,F,G,K,L": {"1A":"C", "1B":"G", "1D":"E", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,D,E,F,H,I,J": {"1A":"H", "1B":"J", "1D":"E", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"I"},
  "A,C,D,E,F,H,I,K": {"1A":"H", "1B":"E", "1D":"F", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"K"},
  "A,C,D,E,F,H,I,L": {"1A":"H", "1B":"E", "1D":"F", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"I"},
  "A,C,D,E,F,H,J,K": {"1A":"H", "1B":"J", "1D":"E", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"K"},
  "A,C,D,E,F,H,J,L": {"1A":"H", "1B":"J", "1D":"F", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"E"},
  "A,C,D,E,F,H,K,L": {"1A":"H", "1B":"E", "1D":"F", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,D,E,F,I,J,K": {"1A":"C", "1B":"J", "1D":"E", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,C,D,E,F,I,J,L": {"1A":"C", "1B":"J", "1D":"E", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,C,D,E,F,I,K,L": {"1A":"C", "1B":"E", "1D":"I", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,D,E,F,J,K,L": {"1A":"C", "1B":"J", "1D":"E", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,D,E,G,H,I,J": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"D", "1K":"E", "1L":"I"},
  "A,C,D,E,G,H,I,K": {"1A":"H", "1B":"G", "1D":"E", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"K"},
  "A,C,D,E,G,H,I,L": {"1A":"H", "1B":"G", "1D":"E", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"I"},
  "A,C,D,E,G,H,J,K": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"D", "1K":"E", "1L":"K"},
  "A,C,D,E,G,H,J,L": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"E"},
  "A,C,D,E,G,H,K,L": {"1A":"H", "1B":"G", "1D":"E", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,D,E,G,I,J,K": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"K"},
  "A,C,D,E,G,I,J,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"I"},
  "A,C,D,E,G,I,K,L": {"1A":"E", "1B":"G", "1D":"I", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,D,E,G,J,K,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,D,E,H,I,J,K": {"1A":"H", "1B":"J", "1D":"E", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"K"},
  "A,C,D,E,H,I,J,L": {"1A":"H", "1B":"J", "1D":"E", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"I"},
  "A,C,D,E,H,I,K,L": {"1A":"H", "1B":"E", "1D":"I", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,D,E,H,J,K,L": {"1A":"H", "1B":"J", "1D":"E", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,D,E,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,D,F,G,H,I,J": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"I"},
  "A,C,D,F,G,H,I,K": {"1A":"H", "1B":"G", "1D":"F", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"K"},
  "A,C,D,F,G,H,I,L": {"1A":"H", "1B":"G", "1D":"F", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"I"},
  "A,C,D,F,G,H,J,K": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"F", "1K":"D", "1L":"K"},
  "A,C,D,F,G,H,J,L": {"1A":"C", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"H"},
  "A,C,D,F,G,H,K,L": {"1A":"H", "1B":"G", "1D":"F", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,D,F,G,I,J,K": {"1A":"C", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,C,D,F,G,I,J,L": {"1A":"C", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,C,D,F,G,I,K,L": {"1A":"C", "1B":"G", "1D":"I", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,D,F,G,J,K,L": {"1A":"C", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,D,F,H,I,J,K": {"1A":"H", "1B":"J", "1D":"F", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"K"},
  "A,C,D,F,H,I,J,L": {"1A":"H", "1B":"J", "1D":"F", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"I"},
  "A,C,D,F,H,I,K,L": {"1A":"H", "1B":"F", "1D":"I", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,D,F,H,J,K,L": {"1A":"H", "1B":"J", "1D":"F", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,D,F,I,J,K,L": {"1A":"C", "1B":"J", "1D":"I", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,D,G,H,I,J,K": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"D", "1K":"I", "1L":"K"},
  "A,C,D,G,H,I,J,L": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"I"},
  "A,C,D,G,H,I,K,L": {"1A":"H", "1B":"G", "1D":"I", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,D,G,H,J,K,L": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,D,G,I,J,K,L": {"1A":"I", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,D,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"I", "1E":"C", "1G":"A", "1I":"D", "1K":"L", "1L":"K"},
  "A,C,E,F,G,H,I,J": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"F", "1K":"E", "1L":"I"},
  "A,C,E,F,G,H,I,K": {"1A":"H", "1B":"G", "1D":"E", "1E":"C", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,C,E,F,G,H,I,L": {"1A":"H", "1B":"G", "1D":"E", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,C,E,F,G,H,J,K": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"F", "1K":"E", "1L":"K"},
  "A,C,E,F,G,H,J,L": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"E"},
  "A,C,E,F,G,H,K,L": {"1A":"H", "1B":"G", "1D":"E", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,E,F,G,I,J,K": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,C,E,F,G,I,J,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,C,E,F,G,I,K,L": {"1A":"E", "1B":"G", "1D":"I", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,E,F,G,J,K,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,E,F,H,I,J,K": {"1A":"H", "1B":"J", "1D":"E", "1E":"C", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,C,E,F,H,I,J,L": {"1A":"H", "1B":"J", "1D":"E", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,C,E,F,H,I,K,L": {"1A":"H", "1B":"E", "1D":"I", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,E,F,H,J,K,L": {"1A":"H", "1B":"J", "1D":"E", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,E,F,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,E,G,H,I,J,K": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"H", "1K":"I", "1L":"K"},
  "A,C,E,G,H,I,J,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"H", "1K":"L", "1L":"I"},
  "A,C,E,G,H,I,K,L": {"1A":"E", "1B":"G", "1D":"I", "1E":"C", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,C,E,G,H,J,K,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,C,E,G,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"C", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,C,E,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"C", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,C,F,G,H,I,J,K": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,C,F,G,H,I,J,L": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,C,F,G,H,I,K,L": {"1A":"H", "1B":"G", "1D":"I", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,F,G,H,J,K,L": {"1A":"H", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,F,G,I,J,K,L": {"1A":"I", "1B":"G", "1D":"J", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,F,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"I", "1E":"C", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,C,G,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"I", "1E":"C", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,D,E,F,G,H,I,J": {"1A":"H", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"I"},
  "A,D,E,F,G,H,I,K": {"1A":"H", "1B":"G", "1D":"E", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,D,E,F,G,H,I,L": {"1A":"H", "1B":"G", "1D":"E", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,D,E,F,G,H,J,K": {"1A":"H", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"E", "1L":"K"},
  "A,D,E,F,G,H,J,L": {"1A":"H", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"E"},
  "A,D,E,F,G,H,K,L": {"1A":"H", "1B":"G", "1D":"E", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,D,E,F,G,I,J,K": {"1A":"E", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,D,E,F,G,I,J,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,D,E,F,G,I,K,L": {"1A":"E", "1B":"G", "1D":"I", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,D,E,F,G,J,K,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,D,E,F,H,I,J,K": {"1A":"H", "1B":"J", "1D":"E", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,D,E,F,H,I,J,L": {"1A":"H", "1B":"J", "1D":"E", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,D,E,F,H,I,K,L": {"1A":"H", "1B":"E", "1D":"I", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,D,E,F,H,J,K,L": {"1A":"H", "1B":"J", "1D":"E", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,D,E,F,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,D,E,G,H,I,J,K": {"1A":"E", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"H", "1K":"I", "1L":"K"},
  "A,D,E,G,H,I,J,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"H", "1K":"L", "1L":"I"},
  "A,D,E,G,H,I,K,L": {"1A":"E", "1B":"G", "1D":"I", "1E":"D", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,D,E,G,H,J,K,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,D,E,G,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"D", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,D,E,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"D", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,D,F,G,H,I,J,K": {"1A":"H", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"I", "1L":"K"},
  "A,D,F,G,H,I,J,L": {"1A":"H", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"I"},
  "A,D,F,G,H,I,K,L": {"1A":"H", "1B":"G", "1D":"I", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,D,F,G,H,J,K,L": {"1A":"H", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,D,F,G,I,J,K,L": {"1A":"I", "1B":"G", "1D":"J", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,D,F,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"I", "1E":"D", "1G":"A", "1I":"F", "1K":"L", "1L":"K"},
  "A,D,G,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"I", "1E":"D", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,E,F,G,H,I,J,K": {"1A":"E", "1B":"G", "1D":"J", "1E":"F", "1G":"A", "1I":"H", "1K":"I", "1L":"K"},
  "A,E,F,G,H,I,J,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"F", "1G":"A", "1I":"H", "1K":"L", "1L":"I"},
  "A,E,F,G,H,I,K,L": {"1A":"E", "1B":"G", "1D":"I", "1E":"F", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,E,F,G,H,J,K,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"F", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,E,F,G,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"F", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "A,E,F,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"F", "1G":"A", "1I":"H", "1K":"L", "1L":"K"},
  "A,E,G,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"A", "1G":"H", "1I":"G", "1K":"L", "1L":"K"},
  "A,F,G,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"I", "1E":"F", "1G":"A", "1I":"G", "1K":"L", "1L":"K"},
  "B,C,D,E,F,G,H,I": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"E", "1L":"I"},
  "B,C,D,E,F,G,H,J": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"F", "1K":"D", "1L":"E"},
  "B,C,D,E,F,G,H,K": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"E", "1L":"K"},
  "B,C,D,E,F,G,H,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"E"},
  "B,C,D,E,F,G,I,J": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"E", "1L":"I"},
  "B,C,D,E,F,G,I,K": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"E", "1I":"F", "1K":"I", "1L":"K"},
  "B,C,D,E,F,G,I,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"E", "1I":"F", "1K":"L", "1L":"I"},
  "B,C,D,E,F,G,J,K": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"E", "1L":"K"},
  "B,C,D,E,F,G,J,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"E"},
  "B,C,D,E,F,G,K,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"E", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,D,E,F,H,I,J": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"E", "1L":"I"},
  "B,C,D,E,F,H,I,K": {"1A":"C", "1B":"E", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"I", "1L":"K"},
  "B,C,D,E,F,H,I,L": {"1A":"C", "1B":"E", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"I"},
  "B,C,D,E,F,H,J,K": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"E", "1L":"K"},
  "B,C,D,E,F,H,J,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"E"},
  "B,C,D,E,F,H,K,L": {"1A":"C", "1B":"E", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,D,E,F,I,J,K": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"E", "1I":"F", "1K":"I", "1L":"K"},
  "B,C,D,E,F,I,J,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"E", "1I":"F", "1K":"L", "1L":"I"},
  "B,C,D,E,F,I,K,L": {"1A":"C", "1B":"E", "1D":"B", "1E":"D", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,D,E,F,J,K,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"E", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,D,E,G,H,I,J": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"D", "1K":"E", "1L":"I"},
  "B,C,D,E,G,H,I,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"H", "1I":"D", "1K":"I", "1L":"K"},
  "B,C,D,E,G,H,I,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"H", "1I":"D", "1K":"L", "1L":"I"},
  "B,C,D,E,G,H,J,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"D", "1K":"E", "1L":"K"},
  "B,C,D,E,G,H,J,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"D", "1K":"L", "1L":"E"},
  "B,C,D,E,G,H,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"H", "1I":"D", "1K":"L", "1L":"K"},
  "B,C,D,E,G,I,J,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"D", "1K":"I", "1L":"K"},
  "B,C,D,E,G,I,J,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"D", "1K":"L", "1L":"I"},
  "B,C,D,E,G,I,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"I", "1I":"D", "1K":"L", "1L":"K"},
  "B,C,D,E,G,J,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"D", "1K":"L", "1L":"K"},
  "B,C,D,E,H,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"H", "1I":"D", "1K":"I", "1L":"K"},
  "B,C,D,E,H,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"H", "1I":"D", "1K":"L", "1L":"I"},
  "B,C,D,E,H,I,K,L": {"1A":"E", "1B":"I", "1D":"B", "1E":"C", "1G":"H", "1I":"D", "1K":"L", "1L":"K"},
  "B,C,D,E,H,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"H", "1I":"D", "1K":"L", "1L":"K"},
  "B,C,D,E,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"I", "1I":"D", "1K":"L", "1L":"K"},
  "B,C,D,F,G,H,I,J": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"F", "1K":"D", "1L":"I"},
  "B,C,D,F,G,H,I,K": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"I", "1L":"K"},
  "B,C,D,F,G,H,I,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"I"},
  "B,C,D,F,G,H,J,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"F", "1K":"D", "1L":"K"},
  "B,C,D,F,G,H,J,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"J"},
  "B,C,D,F,G,H,K,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,D,F,G,I,J,K": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"I", "1L":"K"},
  "B,C,D,F,G,I,J,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"I"},
  "B,C,D,F,G,I,K,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,D,F,G,J,K,L": {"1A":"C", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,D,F,H,I,J,K": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"I", "1L":"K"},
  "B,C,D,F,H,I,J,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"I"},
  "B,C,D,F,H,I,K,L": {"1A":"C", "1B":"I", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,D,F,H,J,K,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,D,F,I,J,K,L": {"1A":"C", "1B":"J", "1D":"B", "1E":"D", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,D,G,H,I,J,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"D", "1K":"I", "1L":"K"},
  "B,C,D,G,H,I,J,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"D", "1K":"L", "1L":"I"},
  "B,C,D,G,H,I,K,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"I", "1I":"D", "1K":"L", "1L":"K"},
  "B,C,D,G,H,J,K,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"D", "1K":"L", "1L":"K"},
  "B,C,D,G,I,J,K,L": {"1A":"I", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"D", "1K":"L", "1L":"K"},
  "B,C,D,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"I", "1I":"D", "1K":"L", "1L":"K"},
  "B,C,E,F,G,H,I,J": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"F", "1K":"E", "1L":"I"},
  "B,C,E,F,G,H,I,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"H", "1I":"F", "1K":"I", "1L":"K"},
  "B,C,E,F,G,H,I,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"H", "1I":"F", "1K":"L", "1L":"I"},
  "B,C,E,F,G,H,J,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"F", "1K":"E", "1L":"K"},
  "B,C,E,F,G,H,J,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"F", "1K":"L", "1L":"E"},
  "B,C,E,F,G,H,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,E,F,G,I,J,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"F", "1K":"I", "1L":"K"},
  "B,C,E,F,G,I,J,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"F", "1K":"L", "1L":"I"},
  "B,C,E,F,G,I,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,E,F,G,J,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,E,F,H,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"H", "1I":"F", "1K":"I", "1L":"K"},
  "B,C,E,F,H,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"H", "1I":"F", "1K":"L", "1L":"I"},
  "B,C,E,F,H,I,K,L": {"1A":"E", "1B":"I", "1D":"B", "1E":"C", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,E,F,H,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,E,F,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,E,G,H,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"H", "1I":"G", "1K":"I", "1L":"K"},
  "B,C,E,G,H,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"H", "1I":"G", "1K":"L", "1L":"I"},
  "B,C,E,G,H,I,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"C", "1G":"I", "1I":"H", "1K":"L", "1L":"K"},
  "B,C,E,G,H,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"H", "1I":"G", "1K":"L", "1L":"K"},
  "B,C,E,G,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"I", "1I":"G", "1K":"L", "1L":"K"},
  "B,C,E,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"C", "1G":"I", "1I":"H", "1K":"L", "1L":"K"},
  "B,C,F,G,H,I,J,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"F", "1K":"I", "1L":"K"},
  "B,C,F,G,H,I,J,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"F", "1K":"L", "1L":"I"},
  "B,C,F,G,H,I,K,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,F,G,H,J,K,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,F,G,I,J,K,L": {"1A":"I", "1B":"G", "1D":"B", "1E":"C", "1G":"J", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,F,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "B,C,G,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"C", "1G":"I", "1I":"G", "1K":"L", "1L":"K"},
  "B,D,E,F,G,H,I,J": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"E", "1L":"I"},
  "B,D,E,F,G,H,I,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"I", "1L":"K"},
  "B,D,E,F,G,H,I,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"I"},
  "B,D,E,F,G,H,J,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"E", "1L":"K"},
  "B,D,E,F,G,H,J,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"E"},
  "B,D,E,F,G,H,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "B,D,E,F,G,I,J,K": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"I", "1L":"K"},
  "B,D,E,F,G,I,J,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"I"},
  "B,D,E,F,G,I,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "B,D,E,F,G,J,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"K"},
  "B,D,E,F,H,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"I", "1L":"K"},
  "B,D,E,F,H,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"I"},
  "B,D,E,F,H,I,K,L": {"1A":"E", "1B":"I", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "B,D,E,F,H,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "B,D,E,F,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "B,D,E,G,H,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"H", "1I":"G", "1K":"I", "1L":"K"},
  "B,D,E,G,H,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"H", "1I":"G", "1K":"L", "1L":"I"},
  "B,D,E,G,H,I,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"D", "1G":"I", "1I":"H", "1K":"L", "1L":"K"},
  "B,D,E,G,H,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"H", "1I":"G", "1K":"L", "1L":"K"},
  "B,D,E,G,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"I", "1I":"G", "1K":"L", "1L":"K"},
  "B,D,E,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"D", "1G":"I", "1I":"H", "1K":"L", "1L":"K"},
  "B,D,F,G,H,I,J,K": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"I", "1L":"K"},
  "B,D,F,G,H,I,J,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"I"},
  "B,D,F,G,H,I,K,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "B,D,F,G,H,J,K,L": {"1A":"H", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"K"},
  "B,D,F,G,I,J,K,L": {"1A":"I", "1B":"G", "1D":"B", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"K"},
  "B,D,F,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "B,D,G,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"D", "1G":"I", "1I":"G", "1K":"L", "1L":"K"},
  "B,E,F,G,H,I,J,K": {"1A":"E", "1B":"J", "1D":"B", "1E":"F", "1G":"H", "1I":"G", "1K":"I", "1L":"K"},
  "B,E,F,G,H,I,J,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"F", "1G":"H", "1I":"G", "1K":"L", "1L":"I"},
  "B,E,F,G,H,I,K,L": {"1A":"E", "1B":"G", "1D":"B", "1E":"F", "1G":"I", "1I":"H", "1K":"L", "1L":"K"},
  "B,E,F,G,H,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"F", "1G":"H", "1I":"G", "1K":"L", "1L":"K"},
  "B,E,F,G,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"F", "1G":"I", "1I":"G", "1K":"L", "1L":"K"},
  "B,E,F,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"B", "1E":"F", "1G":"I", "1I":"H", "1K":"L", "1L":"K"},
  "B,E,G,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"B", "1G":"H", "1I":"G", "1K":"L", "1L":"K"},
  "B,F,G,H,I,J,K,L": {"1A":"H", "1B":"J", "1D":"B", "1E":"F", "1G":"I", "1I":"G", "1K":"L", "1L":"K"},
  "C,D,E,F,G,H,I,J": {"1A":"C", "1B":"G", "1D":"J", "1E":"D", "1G":"H", "1I":"F", "1K":"E", "1L":"I"},
  "C,D,E,F,G,H,I,K": {"1A":"C", "1B":"G", "1D":"E", "1E":"D", "1G":"H", "1I":"F", "1K":"I", "1L":"K"},
  "C,D,E,F,G,H,I,L": {"1A":"C", "1B":"G", "1D":"E", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"I"},
  "C,D,E,F,G,H,J,K": {"1A":"C", "1B":"G", "1D":"J", "1E":"D", "1G":"H", "1I":"F", "1K":"E", "1L":"K"},
  "C,D,E,F,G,H,J,L": {"1A":"C", "1B":"G", "1D":"J", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"E"},
  "C,D,E,F,G,H,K,L": {"1A":"C", "1B":"G", "1D":"E", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "C,D,E,F,G,I,J,K": {"1A":"C", "1B":"G", "1D":"E", "1E":"D", "1G":"J", "1I":"F", "1K":"I", "1L":"K"},
  "C,D,E,F,G,I,J,L": {"1A":"C", "1B":"G", "1D":"E", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"I"},
  "C,D,E,F,G,I,K,L": {"1A":"C", "1B":"G", "1D":"E", "1E":"D", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "C,D,E,F,G,J,K,L": {"1A":"C", "1B":"G", "1D":"E", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"K"},
  "C,D,E,F,H,I,J,K": {"1A":"C", "1B":"J", "1D":"E", "1E":"D", "1G":"H", "1I":"F", "1K":"I", "1L":"K"},
  "C,D,E,F,H,I,J,L": {"1A":"C", "1B":"J", "1D":"E", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"I"},
  "C,D,E,F,H,I,K,L": {"1A":"C", "1B":"E", "1D":"I", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "C,D,E,F,H,J,K,L": {"1A":"C", "1B":"J", "1D":"E", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "C,D,E,F,I,J,K,L": {"1A":"C", "1B":"J", "1D":"E", "1E":"D", "1G":"I", "1I":"F", "1K":"L", "1L":"K"},
  "C,D,E,G,H,I,J,K": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"H", "1I":"D", "1K":"I", "1L":"K"},
  "C,D,E,G,H,I,J,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"H", "1I":"D", "1K":"L", "1L":"I"},
  "C,D,E,G,H,I,K,L": {"1A":"E", "1B":"G", "1D":"I", "1E":"C", "1G":"H", "1I":"D", "1K":"L", "1L":"K"},
  "C,D,E,G,H,J,K,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"H", "1I":"D", "1K":"L", "1L":"K"},
  "C,D,E,G,I,J,K,L": {"1A":"E", "1B":"G", "1D":"I", "1E":"C", "1G":"J", "1I":"D", "1K":"L", "1L":"K"},
  "C,D,E,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"C", "1G":"H", "1I":"D", "1K":"L", "1L":"K"},
  "C,D,F,G,H,I,J,K": {"1A":"C", "1B":"G", "1D":"J", "1E":"D", "1G":"H", "1I":"F", "1K":"I", "1L":"K"},
  "C,D,F,G,H,I,J,L": {"1A":"C", "1B":"G", "1D":"J", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"I"},
  "C,D,F,G,H,I,K,L": {"1A":"C", "1B":"G", "1D":"I", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "C,D,F,G,H,J,K,L": {"1A":"C", "1B":"G", "1D":"J", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "C,D,F,G,I,J,K,L": {"1A":"C", "1B":"G", "1D":"I", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"K"},
  "C,D,F,H,I,J,K,L": {"1A":"C", "1B":"J", "1D":"I", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "C,D,G,H,I,J,K,L": {"1A":"H", "1B":"G", "1D":"I", "1E":"C", "1G":"J", "1I":"D", "1K":"L", "1L":"K"},
  "C,E,F,G,H,I,J,K": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"H", "1I":"F", "1K":"I", "1L":"K"},
  "C,E,F,G,H,I,J,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"H", "1I":"F", "1K":"L", "1L":"I"},
  "C,E,F,G,H,I,K,L": {"1A":"E", "1B":"G", "1D":"I", "1E":"C", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "C,E,F,G,H,J,K,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"C", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "C,E,F,G,I,J,K,L": {"1A":"E", "1B":"G", "1D":"I", "1E":"C", "1G":"J", "1I":"F", "1K":"L", "1L":"K"},
  "C,E,F,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"C", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "C,E,G,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"C", "1G":"H", "1I":"G", "1K":"L", "1L":"K"},
  "C,F,G,H,I,J,K,L": {"1A":"H", "1B":"G", "1D":"I", "1E":"C", "1G":"J", "1I":"F", "1K":"L", "1L":"K"},
  "D,E,F,G,H,I,J,K": {"1A":"E", "1B":"G", "1D":"J", "1E":"D", "1G":"H", "1I":"F", "1K":"I", "1L":"K"},
  "D,E,F,G,H,I,J,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"I"},
  "D,E,F,G,H,I,K,L": {"1A":"E", "1B":"G", "1D":"I", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "D,E,F,G,H,J,K,L": {"1A":"E", "1B":"G", "1D":"J", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "D,E,F,G,I,J,K,L": {"1A":"E", "1B":"G", "1D":"I", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"K"},
  "D,E,F,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"D", "1G":"H", "1I":"F", "1K":"L", "1L":"K"},
  "D,E,G,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"D", "1G":"H", "1I":"G", "1K":"L", "1L":"K"},
  "D,F,G,H,I,J,K,L": {"1A":"H", "1B":"G", "1D":"I", "1E":"D", "1G":"J", "1I":"F", "1K":"L", "1L":"K"},
  "E,F,G,H,I,J,K,L": {"1A":"E", "1B":"J", "1D":"I", "1E":"F", "1G":"H", "1I":"G", "1K":"L", "1L":"K"},
};