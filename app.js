// ============================================================
//  PRONOSTIC CdM 2026 - Logique principale
// ============================================================

// ---------- ÉTAT GLOBAL ----------
let STATE = { players: {}, actualResults: null };
let currentPlayer = null;
let _firebaseReady = false; // true dès que Firebase a envoyé le premier snapshot

// ---------- STOCKAGE (Firebase) ----------

// Sauvegarde l'état complet sur Firebase
function saveState(state) {
  fbSave(state);
}

// Sauvegarde un joueur individuellement (plus efficace)
function savePlayer(name, data) {
  fbSavePlayer(name, data);
}

// Sauvegarde les résultats admin
function saveActualResults(results) {
  fbSaveActualResults(results);
}

// ---------- INDICATEUR DE CONNEXION ----------
function setConnectionStatus(online) {
  let el = document.getElementById('connection-status');
  if (!el) return;
  el.textContent = online ? '🟢 En ligne' : '🔴 Hors ligne';
  el.className = online ? 'conn-online' : 'conn-offline';
}

// Surveille la connexion Firebase
db.ref('.info/connected').on('value', snap => {
  setConnectionStatus(snap.val() === true);
});

// ---------- NAVIGATION ----------
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
  window.scrollTo(0, 0);
}

// ============================================================
//  PAGE D'ACCUEIL
// ============================================================

function renderHome() {
  currentPlayer = null;
  const list = document.getElementById('players-list');
  const names = Object.keys(STATE.players);

  if (names.length === 0) {
    list.innerHTML = '<p class="empty-msg">Aucun joueur pour l\'instant. Sois le premier !</p>';
  } else {
    list.innerHTML = names.map(name => {
      const p = STATE.players[name];
      const done = isPronosticComplete(p);
      const pts = STATE.actualResults ? calcTotalPoints(p, STATE.actualResults) : null;
      const ptsLabel = pts !== null ? `<span class="player-pts">${pts.toLocaleString('fr')} pts</span>` : '';
      return `
        <div class="player-card ${done ? 'done' : 'incomplete'}">
          <span class="player-name">${name}</span>
          <span class="player-status">${done ? '✅ Complet' : '⏳ En cours'}</span>
          ${ptsLabel}
          <button onclick="loginPlayer('${escJs(name)}')">Modifier</button>
          <button class="btn-delete" onclick="confirmDelete('${escJs(name)}')" title="Effacer ce pronostic">🗑</button>
        </div>`;
    }).join('');
  }
  showSection('home');
}

// ---------- EFFACEMENT ----------
let pendingDeleteName = null;

function confirmDelete(name) {
  pendingDeleteName = name;
  document.getElementById('delete-modal-name').textContent = name;
  document.getElementById('delete-modal').classList.remove('hidden');
}

function cancelDelete() {
  pendingDeleteName = null;
  document.getElementById('delete-modal').classList.add('hidden');
}

function executeDelete() {
  if (!pendingDeleteName) return;
  // Supprimer le joueur sur Firebase
  db.ref('state/players/' + encodeFirebaseKey(pendingDeleteName)).remove();
  delete STATE.players[pendingDeleteName];
  pendingDeleteName = null;
  document.getElementById('delete-modal').classList.add('hidden');
  renderHome();
}

function escJs(s) {
  return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function isPronosticComplete(p) {
  if (!p) return false;
  const allGroupsDone = Object.keys(GROUPS).every(g =>
    p.groupRankings && p.groupRankings[g] && p.groupRankings[g].length === 4
  );
  const thirdDone = p.thirdRankings && p.thirdRankings.length === 12;
  const koDone = p.knockout && isKnockoutComplete(p.knockout);
  return allGroupsDone && thirdDone && koDone;
}

function isKnockoutComplete(ko) {
  const allIds = [
    ...R32_MATCHES.map(m => m.id),
    ...QF_MATCHES.map(m => m.id),
    ...SF_MATCHES.map(m => m.id),
    ...F_MATCHES.map(m => m.id),
    FINAL_MATCH.id,
  ];
  return allIds.every(id => ko[id] && ko[id].winner);
}

function loginPlayer(name) {
  currentPlayer = name;
  if (!STATE.players[name]) {
    STATE.players[name] = { groupRankings: {}, thirdRankings: [], knockout: {} };
    fbSavePlayer(name, STATE.players[name]);
  }
  renderGroupsPage();
}

function handleNewPlayer() {
  const input = document.getElementById('new-player-name');
  const name = input.value.trim();
  if (!name) { alert('Entre ton prénom !'); return; }
  if (STATE.players[name]) { alert('Ce nom existe déjà, clique dessus pour modifier.'); return; }
  input.value = '';
  loginPlayer(name);
}

// ============================================================
//  PHASE DE GROUPES
// ============================================================

let dragSrc = null;

function renderGroupsPage() {
  const container = document.getElementById('groups-container');
  container.innerHTML = '';
  const player = STATE.players[currentPlayer];

  Object.keys(GROUPS).forEach(groupLetter => {
    const teams = GROUPS[groupLetter];
    const ranking = player.groupRankings[groupLetter] || [...teams];

    const block = document.createElement('div');
    block.className = 'group-block';
    block.innerHTML = `
      <h3>Groupe ${groupLetter}</h3>
      <ul class="rank-list" id="group-${groupLetter}" data-group="${groupLetter}">
        ${ranking.map((team, i) => rankItemHTML(team, i, i < 2 ? (i === 0 ? 'rank-1' : 'rank-2') : 'rank-3plus')).join('')}
      </ul>`;
    container.appendChild(block);
    initDragDrop(block.querySelector('.rank-list'), groupLetter);
  });

  document.getElementById('groups-player-name').textContent = currentPlayer;
  showSection('groups');
}

function rankItemHTML(team, i, cls) {
  return `
    <li class="rank-item ${cls}" draggable="true" data-team="${team}">
      <span class="rank-pos">${i + 1}</span>
      <span class="rank-flag">${FLAGS[team] || ''}</span>
      <span class="rank-name">${team}</span>
      <span class="drag-handle">⠿</span>
    </li>`;
}

function initDragDrop(list, groupLetter) {
  list.addEventListener('dragstart', e => {
    dragSrc = e.target.closest('.rank-item');
    e.dataTransfer.effectAllowed = 'move';
  });
  list.addEventListener('dragover', e => {
    e.preventDefault();
    const target = e.target.closest('.rank-item');
    if (target && target !== dragSrc) {
      const mid = target.getBoundingClientRect().top + target.getBoundingClientRect().height / 2;
      list.insertBefore(dragSrc, e.clientY < mid ? target : target.nextSibling);
    }
  });
  list.addEventListener('dragend', () => { saveGroupRanking(groupLetter, list); });

  // Touch
  let touchItem = null;
  list.addEventListener('touchstart', e => { touchItem = e.target.closest('.rank-item'); }, { passive: true });
  list.addEventListener('touchmove', e => {
    if (!touchItem) return;
    e.preventDefault();
    const y = e.touches[0].clientY;
    Array.from(list.querySelectorAll('.rank-item')).forEach(item => {
      if (item === touchItem) return;
      const r = item.getBoundingClientRect();
      if (y > r.top && y < r.bottom)
        list.insertBefore(touchItem, y < r.top + r.height / 2 ? item : item.nextSibling);
    });
  }, { passive: false });
  list.addEventListener('touchend', () => { if (touchItem) saveGroupRanking(groupLetter, list); touchItem = null; });
}

function saveGroupRanking(groupLetter, list) {
  const items = Array.from(list.querySelectorAll('.rank-item'));
  STATE.players[currentPlayer].groupRankings[groupLetter] = items.map(li => li.dataset.team);
  items.forEach((li, i) => {
    li.className = `rank-item ${i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : 'rank-3plus'}`;
    li.querySelector('.rank-pos').textContent = i + 1;
  });
  fbSavePlayer(currentPlayer, STATE.players[currentPlayer]);
}

function goToThirds() {
  Object.keys(GROUPS).forEach(g => {
    if (!STATE.players[currentPlayer].groupRankings[g])
      STATE.players[currentPlayer].groupRankings[g] = [...GROUPS[g]];
  });
  fbSavePlayer(currentPlayer, STATE.players[currentPlayer]);
  renderThirdsPage();
}

// ============================================================
//  MEILLEURS 3ES
// ============================================================

function getThirds() {
  const player = STATE.players[currentPlayer];
  return Object.keys(GROUPS).map(g => {
    const ranking = player.groupRankings[g] || GROUPS[g];
    return ranking[2];
  });
}

function renderThirdsPage() {
  const player = STATE.players[currentPlayer];
  const thirds = getThirds();

  // Réinitialiser si les équipes ont changé
  const savedSet = new Set(player.thirdRankings || []);
  const currentSet = new Set(thirds);
  const same = thirds.every(t => savedSet.has(t)) && player.thirdRankings && player.thirdRankings.length === 12;
  if (!same) {
    player.thirdRankings = [...thirds];
    saveState(STATE);
  }

  const list = document.getElementById('thirds-list');
  list.innerHTML = player.thirdRankings.map((team, i) =>
    thirdItemHTML(team, i)
  ).join('');

  document.getElementById('thirds-player-name').textContent = currentPlayer;
  initDragDropThirds(list);
  showSection('thirds');
}

function thirdItemHTML(team, i) {
  const qualified = i < 8;
  return `
    <li class="rank-item ${qualified ? 'rank-qualified' : 'rank-out'}" draggable="true" data-team="${team}">
      <span class="rank-pos">${i + 1}</span>
      <span class="rank-flag">${FLAGS[team] || ''}</span>
      <span class="rank-name">${team}</span>
      <span class="rank-badge">${qualified ? '✅' : '❌'}</span>
      <span class="drag-handle">⠿</span>
    </li>`;
}

function initDragDropThirds(list) {
  let src = null;
  list.addEventListener('dragstart', e => { src = e.target.closest('.rank-item'); });
  list.addEventListener('dragover', e => {
    e.preventDefault();
    const target = e.target.closest('.rank-item');
    if (target && target !== src) {
      const r = target.getBoundingClientRect();
      list.insertBefore(src, e.clientY < r.top + r.height / 2 ? target : target.nextSibling);
    }
  });
  list.addEventListener('dragend', () => saveThirdsRanking(list));

  let touchItem = null;
  list.addEventListener('touchstart', e => { touchItem = e.target.closest('.rank-item'); }, { passive: true });
  list.addEventListener('touchmove', e => {
    if (!touchItem) return;
    e.preventDefault();
    const y = e.touches[0].clientY;
    Array.from(list.querySelectorAll('.rank-item')).forEach(item => {
      if (item === touchItem) return;
      const r = item.getBoundingClientRect();
      if (y > r.top && y < r.bottom)
        list.insertBefore(touchItem, y < r.top + r.height / 2 ? item : item.nextSibling);
    });
  }, { passive: false });
  list.addEventListener('touchend', () => { if (touchItem) saveThirdsRanking(list); touchItem = null; });
}

function saveThirdsRanking(list) {
  const items = Array.from(list.querySelectorAll('.rank-item'));
  STATE.players[currentPlayer].thirdRankings = items.map(li => li.dataset.team);
  items.forEach((li, i) => {
    li.className = `rank-item ${i < 8 ? 'rank-qualified' : 'rank-out'}`;
    li.querySelector('.rank-pos').textContent = i + 1;
    li.querySelector('.rank-badge').textContent = i < 8 ? '✅' : '❌';
  });
  fbSavePlayer(currentPlayer, STATE.players[currentPlayer]);
}

// ============================================================
//  PHASE ÉLIMINATOIRE
// ============================================================

// Retourne le groupe d'origine d'une équipe (fixe dans GROUPS)
function getTeamGroup(team) {
  for (const g of Object.keys(GROUPS)) {
    if (GROUPS[g].includes(team)) return g;
  }
  return null;
}

// Correspondance matchSlot FIFA -> id R32
const SLOT_TO_R32 = {
  '1A': 'R32_11', '1B': 'R32_15', '1D': 'R32_7',  '1E': 'R32_1',
  '1G': 'R32_8',  '1I': 'R32_2',  '1K': 'R32_16', '1L': 'R32_12',
};
// Inverse : R32 id -> matchSlot
const R32_TO_SLOT = Object.fromEntries(Object.entries(SLOT_TO_R32).map(([s,r]) => [r, s]));

// Retourne la clé de combinaison (groupes triés) depuis les 8 3es qualifiés du joueur
function getT3ComboKey(thirdRankings) {
  const top8 = (thirdRankings || []).slice(0, 8);
  const groups = top8.map(team => getTeamGroup(team)).filter(Boolean);
  return groups.sort().join(',');
}

// Retourne l'équipe 3e qui joue dans le match R32 donné, selon le classement du joueur
function resolveT3ForMatch(r32Id, thirdRankings, groupRankings) {
  const slot = R32_TO_SLOT[r32Id];
  if (!slot) return null;
  const key = getT3ComboKey(thirdRankings);
  const combo = T3_COMBINATIONS[key];
  if (!combo) return null;
  const srcGroup = combo[slot]; // groupe d'origine du 3e pour ce match
  if (!srcGroup) return null;
  // Récupère le 3e de ce groupe selon le classement du joueur
  return (groupRankings[srcGroup] || GROUPS[srcGroup])[2] || null;
}

function resolveTeam(spec) {
  const player = STATE.players[currentPlayer];
  if (spec.type === 'W') return (player.groupRankings[spec.g] || GROUPS[spec.g])[0];
  if (spec.type === 'R') return (player.groupRankings[spec.g] || GROUPS[spec.g])[1];
  if (spec.type === 'T3') {
    return resolveT3ForMatch(spec.r32Id, player.thirdRankings, player.groupRankings);
  }
  return null;
}

function getMatchTeams(matchId, ko) {
  const r32 = R32_MATCHES.find(m => m.id === matchId);
  if (r32) return { t1: resolveTeam(r32.t1), t2: resolveTeam(r32.t2) };

  const later = [...QF_MATCHES, ...SF_MATCHES, ...F_MATCHES, FINAL_MATCH].find(m => m.id === matchId);
  if (later) return {
    t1: ko[later.from[0]]?.winner || null,
    t2: ko[later.from[1]]?.winner || null,
  };
  return { t1: null, t2: null };
}

function renderKnockoutPage() {
  const player = STATE.players[currentPlayer];
  if (!player.knockout) player.knockout = {};
  const ko = player.knockout;

  document.getElementById('ko-player-name').textContent = currentPlayer;
  rebuildBracket(ko);
  updateKOFinishBtn(ko);
  showSection('knockout');
}

function rebuildBracket(ko) {
  const container = document.getElementById('knockout-container');
  container.innerHTML = ALL_KO_ROUNDS.map(round => `
    <div class="ko-round">
      <h3 class="ko-round-title">${round.label}</h3>
      <div class="ko-matches">
        ${round.matches.map(m => renderMatch(m.id, ko)).join('')}
      </div>
    </div>`).join('');

  container.querySelectorAll('.ko-pick').forEach(btn => {
    btn.addEventListener('click', () => pickWinner(btn.dataset.match, btn.dataset.team, ko));
  });
}

function renderMatch(matchId, ko) {
  const { t1, t2 } = getMatchTeams(matchId, ko);
  const winner = ko[matchId]?.winner || null;
  const canPick = t1 && t2;

  function btnHTML(team) {
    if (!team) return `<button class="ko-pick" disabled><span class="tbd">À déterminer</span></button>`;
    const active = winner === team ? 'active' : '';
    return `<button class="ko-pick ${active}" data-match="${matchId}" data-team="${team}" ${!canPick ? 'disabled' : ''}>
      ${flag(team)}<span class="ko-team-name">${team}</span>
    </button>`;
  }

  return `
    <div class="ko-match ${winner ? 'picked' : ''}">
      ${btnHTML(t1)}
      <span class="ko-vs">vs</span>
      ${btnHTML(t2)}
    </div>`;
}

function pickWinner(matchId, team, ko) {
  if (!team) return;
  ko[matchId] = { winner: team };
  invalidateDownstream(matchId, ko);
  STATE.players[currentPlayer].knockout = ko;
  fbSavePlayer(currentPlayer, STATE.players[currentPlayer]);
  rebuildBracket(ko);
  updateKOFinishBtn(ko);
}

function invalidateDownstream(changedId, ko) {
  [...QF_MATCHES, ...SF_MATCHES, ...F_MATCHES, FINAL_MATCH].forEach(m => {
    if (!m.from || !m.from.includes(changedId)) return;
    const { t1, t2 } = getMatchTeams(m.id, ko);
    const w = ko[m.id]?.winner;
    if (w && w !== t1 && w !== t2) {
      delete ko[m.id];
      invalidateDownstream(m.id, ko);
    }
  });
}

function updateKOFinishBtn(ko) {
  const btn = document.getElementById('ko-finish-btn');
  if (btn) btn.disabled = !isKnockoutComplete(ko);
}

// ============================================================
//  RÉCAPITULATIF & EXPORT IMAGE
// ============================================================

function finishPronostic() {
  fbSavePlayer(currentPlayer, STATE.players[currentPlayer]);
  renderRecap();
}

function renderRecap() {
  const player = STATE.players[currentPlayer];
  const actual = STATE.actualResults;
  const pts = actual ? calcTotalPoints(player, actual) : null;

  document.getElementById('recap-player-name').textContent = currentPlayer;
  document.getElementById('recap-card-player-name').textContent = currentPlayer;
  document.getElementById('recap-points-row').style.display = actual ? '' : 'none';
  if (actual && pts !== null) {
    document.getElementById('recap-points-value').textContent = pts.toLocaleString('fr') + ' pts';
  }

  // --- Groupes ---
  const gc = document.getElementById('recap-groups');
  gc.innerHTML = Object.keys(GROUPS).map(g => {
    const ranking = player.groupRankings[g] || GROUPS[g];
    const actualRank = actual?.groupRankings?.[g];
    return `
      <div class="recap-group">
        <div class="recap-group-title">Groupe ${g}</div>
        ${ranking.map((team, i) => {
          let cls = '';
          if (actualRank) {
            if (team === actualRank[i] && i < 2) cls = 'correct-exact';
            else if (i < 2 && [actualRank[0], actualRank[1]].includes(team)) cls = 'correct-partial';
            else if (i < 2) cls = 'wrong';
          }
          return `<div class="recap-team ${cls}">
            <span class="recap-rank">${i + 1}</span>
            <span>${FLAGS[team] || ''}</span>
            <span class="recap-team-name">${team}</span>
          </div>`;
        }).join('')}
      </div>`;
  }).join('');

  // --- Meilleurs 3es ---
  const tc = document.getElementById('recap-thirds');
  const thirds = player.thirdRankings || [];
  const actualThirds = actual?.thirdRankings || [];
  const actualQ8 = new Set(actualThirds.slice(0, 8));
  tc.innerHTML = thirds.map((team, i) => {
    let cls = '';
    if (actualThirds.length > 0) {
      if (i < 8 && team === actualThirds[i]) cls = 'correct-exact';
      else if (i < 8 && actualQ8.has(team)) cls = 'correct-partial';
      else if (i < 8) cls = 'wrong';
    }
    return `<div class="recap-team ${cls} ${i >= 8 ? 'recap-out' : ''}">
      <span class="recap-rank">${i + 1}</span>
      <span>${FLAGS[team] || ''}</span>
      <span class="recap-team-name">${team}</span>
      <span class="recap-qual">${i < 8 ? '✅' : '❌'}</span>
    </div>`;
  }).join('');

  // --- Entonnoir KO ---
  renderBracketFunnel(player, actual);

  showSection('recap');
}

// ---- Entonnoir de tournoi ----
// Structure : 16es (16 matchs) → QF (8) → SF (4) → Petite finale + Finale (3) → Champion
function renderBracketFunnel(player, actual) {
  const ko = player.knockout || {};
  const actualKO = actual?.knockout || {};

  // Helper : récupère l'équipe gagnante pronostiquée pour un match
  function w(id) { return ko[id]?.winner || null; }

  // Construit une cellule équipe pour l'entonnoir
  function cell(team, matchId, isWinner) {
    if (!team) return `<div class="fn-cell fn-tbd">?</div>`;
    const actualW = actualKO[matchId]?.winner;
    let cls = '';
    if (isWinner && actualW) cls = (team === actualW) ? 'fn-correct' : 'fn-wrong';
    else if (isWinner) cls = 'fn-picked';
    return `<div class="fn-cell ${cls}" title="${team}">
      <span class="fn-flag">${FLAGS[team] || ''}</span>
      <span class="fn-name">${team}</span>
    </div>`;
  }

  // Construit un match (2 équipes + flèche vers gagnant)
  function matchBlock(id, label) {
    const { t1, t2 } = getMatchTeams(id, ko);
    const winner = w(id);
    return `<div class="fn-match" data-id="${id}">
      <div class="fn-match-label">${label}</div>
      ${cell(t1, id, winner === t1)}
      <div class="fn-vs">▶</div>
      ${cell(t2, id, winner === t2)}
    </div>`;
  }

  // Gagnant mis en évidence comme champion
  const champion = w('FINAL');
  const actualChampion = actualKO['FINAL']?.winner;
  let champCls = '';
  if (champion && actualChampion) champCls = champion === actualChampion ? 'champ-correct' : 'champ-wrong';
  else if (champion) champCls = 'champ-picked';

  const champHTML = champion
    ? `<div class="fn-champion ${champCls}">
        <div class="fn-champ-label">🏆 Champion du monde</div>
        <div class="fn-champ-flag">${FLAGS[champion] || ''}</div>
        <div class="fn-champ-name">${champion}</div>
      </div>`
    : `<div class="fn-champion fn-tbd-champ">🏆 ?</div>`;

  const container = document.getElementById('recap-bracket');
  container.innerHTML = `
    <div class="fn-bracket">

      <div class="fn-col fn-col-r32">
        <div class="fn-col-title">16es de finale</div>
        ${R32_MATCHES.map((m, i) => matchBlock(m.id, `M${i+1}`)).join('')}
      </div>

      <div class="fn-col fn-col-qf">
        <div class="fn-col-title">Quarts</div>
        ${QF_MATCHES.map((m, i) => matchBlock(m.id, `QF${i+1}`)).join('')}
      </div>

      <div class="fn-col fn-col-sf">
        <div class="fn-col-title">Demis</div>
        ${SF_MATCHES.map((m, i) => matchBlock(m.id, `SF${i+1}`)).join('')}
      </div>

      <div class="fn-col fn-col-f">
        <div class="fn-col-title">Finales</div>
        ${F_MATCHES.map((m, i) => matchBlock(m.id, i === 0 ? 'Petite finale' : 'Finale')).join('')}
        ${matchBlock('FINAL', 'LA FINALE')}
      </div>

      <div class="fn-col fn-col-champ">
        <div class="fn-col-title">Champion</div>
        ${champHTML}
      </div>

    </div>`;
}

// --- Export PNG via html2canvas ---
function exportImage() {
  const btn = document.getElementById('export-btn');
  btn.textContent = '⏳ Génération…';
  btn.disabled = true;

  const el = document.getElementById('recap-card');

  // html2canvas est chargé depuis CDN dans index.html
  html2canvas(el, {
    backgroundColor: '#0a1628',
    scale: 2,
    useCORS: true,
    logging: false,
  }).then(canvas => {
    const link = document.createElement('a');
    link.download = `pronostic-${currentPlayer.replace(/\s+/g, '_')}-CdM2026.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    btn.textContent = '📥 Télécharger mon pronostic';
    btn.disabled = false;
  }).catch(err => {
    console.error(err);
    btn.textContent = '❌ Erreur';
    btn.disabled = false;
  });
}

// ============================================================
//  TABLEAU DES SCORES
// ============================================================

function renderScoreboard() {
  const names = Object.keys(STATE.players);
  const actual = STATE.actualResults;

  // Calculer et trier par points
  const rows = names.map(name => {
    const p = STATE.players[name];
    const done = isPronosticComplete(p);
    const pts = actual ? calcTotalPoints(p, actual) : null;
    return { name, done, pts };
  }).sort((a, b) => (b.pts ?? -Infinity) - (a.pts ?? -Infinity));

  document.getElementById('scoreboard-body').innerHTML = rows.map((r, idx) => `
    <tr>
      <td class="rank-col">${actual && r.pts !== null ? idx + 1 : '—'}</td>
      <td>${r.name}</td>
      <td>${r.done ? '✅' : '⏳'}</td>
      <td class="points">${r.pts !== null ? r.pts.toLocaleString('fr') : '—'}</td>
      <td>
        <button onclick="loginPlayer('${escJs(r.name)}')">Voir/Modifier</button>
      </td>
    </tr>`).join('') || '<tr><td colspan="5">Aucun joueur</td></tr>';

  showSection('scoreboard');
}

// ============================================================
//  PAGE ADMIN (saisie des vrais résultats)
// ============================================================

function renderAdminPage() {
  const actual = STATE.actualResults || { groupRankings: {}, thirdRankings: [], knockout: {} };

  // --- Groupes admin ---
  const gc = document.getElementById('admin-groups-container');
  gc.innerHTML = '';
  Object.keys(GROUPS).forEach(g => {
    const ranking = actual.groupRankings[g] || [...GROUPS[g]];
    const block = document.createElement('div');
    block.className = 'group-block';
    block.innerHTML = `
      <h3>Groupe ${g}</h3>
      <ul class="rank-list" id="admin-group-${g}">
        ${ranking.map((team, i) => rankItemHTML(team, i, i < 2 ? (i === 0 ? 'rank-1' : 'rank-2') : 'rank-3plus')).join('')}
      </ul>`;
    gc.appendChild(block);

    const list = block.querySelector('.rank-list');
    initAdminDragDrop(list, g, actual);
  });

  // --- Meilleurs 3es admin ---
  const tc = document.getElementById('admin-thirds-list');
  const thirds = actual.thirdRankings && actual.thirdRankings.length === 12
    ? actual.thirdRankings
    : Object.keys(GROUPS).map(g => (actual.groupRankings[g] || GROUPS[g])[2]);
  tc.innerHTML = thirds.map((team, i) => thirdItemHTML(team, i)).join('');
  initAdminDragDropThirds(tc, actual);

  // --- KO admin ---
  renderAdminKO(actual);

  showSection('admin');
}

function initAdminDragDrop(list, g, actual) {
  let src = null;
  list.addEventListener('dragstart', e => { src = e.target.closest('.rank-item'); e.dataTransfer.effectAllowed = 'move'; });
  list.addEventListener('dragover', e => {
    e.preventDefault();
    const target = e.target.closest('.rank-item');
    if (target && target !== src) {
      const r = target.getBoundingClientRect();
      list.insertBefore(src, e.clientY < r.top + r.height / 2 ? target : target.nextSibling);
    }
  });
  list.addEventListener('dragend', () => {
    const items = Array.from(list.querySelectorAll('.rank-item'));
    if (!actual.groupRankings) actual.groupRankings = {};
    actual.groupRankings[g] = items.map(li => li.dataset.team);
    items.forEach((li, i) => {
      li.className = `rank-item ${i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : 'rank-3plus'}`;
      li.querySelector('.rank-pos').textContent = i + 1;
    });
    STATE.actualResults = actual;
    saveState(STATE);
  });
}

function initAdminDragDropThirds(list, actual) {
  let src = null;
  list.addEventListener('dragstart', e => { src = e.target.closest('.rank-item'); });
  list.addEventListener('dragover', e => {
    e.preventDefault();
    const target = e.target.closest('.rank-item');
    if (target && target !== src) {
      const r = target.getBoundingClientRect();
      list.insertBefore(src, e.clientY < r.top + r.height / 2 ? target : target.nextSibling);
    }
  });
  list.addEventListener('dragend', () => {
    const items = Array.from(list.querySelectorAll('.rank-item'));
    actual.thirdRankings = items.map(li => li.dataset.team);
    items.forEach((li, i) => {
      li.className = `rank-item ${i < 8 ? 'rank-qualified' : 'rank-out'}`;
      li.querySelector('.rank-pos').textContent = i + 1;
      li.querySelector('.rank-badge').textContent = i < 8 ? '✅' : '❌';
    });
    STATE.actualResults = actual;
    saveState(STATE);
  });
}

// Admin KO : on fait une version simplifiée avec des selects déroulants
function renderAdminKO(actual) {
  if (!actual.knockout) actual.knockout = {};
  const ko = actual.knockout;

  // Pour résoudre les équipes côté admin, on utilise les résultats admin eux-mêmes
  const container = document.getElementById('admin-ko-container');
  container.innerHTML = ALL_KO_ROUNDS.map(round => `
    <div class="ko-round">
      <h3 class="ko-round-title">${round.label}</h3>
      <div class="ko-matches">
        ${round.matches.map(m => renderAdminMatch(m.id, ko, actual)).join('')}
      </div>
    </div>`).join('');

  container.querySelectorAll('.admin-ko-pick').forEach(btn => {
    btn.addEventListener('click', () => {
      const matchId = btn.dataset.match;
      const team = btn.dataset.team;
      if (!team) return;
      ko[matchId] = { winner: team };
      invalidateAdminDownstream(matchId, ko, actual);
      actual.knockout = ko;
      STATE.actualResults = actual;
      saveState(STATE);
      renderAdminKO(actual);
    });
  });
}

function resolveAdminTeam(spec, ko, actual) {
  if (spec.type === 'W') return (actual.groupRankings?.[spec.g] || GROUPS[spec.g])[0];
  if (spec.type === 'R') return (actual.groupRankings?.[spec.g] || GROUPS[spec.g])[1];
  if (spec.type === 'T3') {
    return resolveT3ForMatch(spec.r32Id, actual.thirdRankings, actual.groupRankings || {});
  }
  return null;
}

function getAdminMatchTeams(matchId, ko, actual) {
  const r32 = R32_MATCHES.find(m => m.id === matchId);
  if (r32) return { t1: resolveAdminTeam(r32.t1, ko, actual), t2: resolveAdminTeam(r32.t2, ko, actual) };
  const later = [...QF_MATCHES, ...SF_MATCHES, ...F_MATCHES, FINAL_MATCH].find(m => m.id === matchId);
  if (later) return { t1: ko[later.from[0]]?.winner || null, t2: ko[later.from[1]]?.winner || null };
  return { t1: null, t2: null };
}

function renderAdminMatch(matchId, ko, actual) {
  const { t1, t2 } = getAdminMatchTeams(matchId, ko, actual);
  const winner = ko[matchId]?.winner || null;
  const canPick = t1 && t2;

  function btnHTML(team) {
    if (!team) return `<button class="ko-pick admin-ko-pick" disabled><span class="tbd">À déterminer</span></button>`;
    const active = winner === team ? 'active' : '';
    return `<button class="ko-pick admin-ko-pick ${active}" data-match="${matchId}" data-team="${team}" ${!canPick ? 'disabled' : ''}>
      ${flag(team)}<span class="ko-team-name">${team}</span>
    </button>`;
  }

  return `<div class="ko-match ${winner ? 'picked' : ''}">
    ${btnHTML(t1)}<span class="ko-vs">vs</span>${btnHTML(t2)}
  </div>`;
}

function invalidateAdminDownstream(changedId, ko, actual) {
  [...QF_MATCHES, ...SF_MATCHES, ...F_MATCHES, FINAL_MATCH].forEach(m => {
    if (!m.from || !m.from.includes(changedId)) return;
    const { t1, t2 } = getAdminMatchTeams(m.id, ko, actual);
    const w = ko[m.id]?.winner;
    if (w && w !== t1 && w !== t2) {
      delete ko[m.id];
      invalidateAdminDownstream(m.id, ko, actual);
    }
  });
}

// ============================================================
//  INIT
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Écran de chargement Firebase ----
  showSection('loading');

  // ---- Écoute Firebase en temps réel ----
  fbListen(remoteState => {
    // Fusionner l'état distant dans STATE
    STATE.players = remoteState.players || {};
    STATE.actualResults = remoteState.actualResults || null;

    if (!_firebaseReady) {
      // Premier chargement : afficher l'accueil
      _firebaseReady = true;
      renderHome();
    } else {
      // Mise à jour en temps réel : rafraîchir la vue courante si on est
      // sur l'accueil ou le classement (pas pendant la saisie d'un joueur)
      const visible = document.querySelector('.section:not(.hidden)');
      const visibleId = visible ? visible.id : null;
      if (visibleId === 'home') renderHome();
      if (visibleId === 'scoreboard') renderScoreboard();
    }
  });

  // ---- Listeners UI ----

  // Accueil
  document.getElementById('add-player-btn').addEventListener('click', handleNewPlayer);
  document.getElementById('new-player-name').addEventListener('keydown', e => { if (e.key === 'Enter') handleNewPlayer(); });

  // Modal suppression
  document.getElementById('delete-cancel-btn').addEventListener('click', cancelDelete);
  document.getElementById('delete-confirm-btn').addEventListener('click', executeDelete);
  document.getElementById('delete-modal').addEventListener('click', e => {
    if (e.target === document.getElementById('delete-modal')) cancelDelete();
  });

  // Groupes
  document.getElementById('groups-next-btn').addEventListener('click', goToThirds);
  document.getElementById('groups-back-btn').addEventListener('click', renderHome);

  // 3es
  document.getElementById('thirds-next-btn').addEventListener('click', () => { renderKnockoutPage(); });
  document.getElementById('thirds-back-btn').addEventListener('click', renderGroupsPage);

  // KO
  document.getElementById('ko-finish-btn').addEventListener('click', finishPronostic);
  document.getElementById('ko-back-btn').addEventListener('click', renderThirdsPage);

  // Récap
  document.getElementById('export-btn').addEventListener('click', exportImage);
  document.getElementById('recap-back-btn').addEventListener('click', renderHome);
  document.getElementById('recap-scoreboard-btn').addEventListener('click', renderScoreboard);

  // Classement
  document.getElementById('scoreboard-btn').addEventListener('click', renderScoreboard);
  document.getElementById('back-home-score-btn').addEventListener('click', renderHome);

  // Admin
  document.getElementById('admin-btn').addEventListener('click', () => {
    if (!STATE.actualResults) {
      STATE.actualResults = { groupRankings: {}, thirdRankings: [], knockout: {} };
    }
    renderAdminPage();
  });
  document.getElementById('admin-back-btn').addEventListener('click', renderHome);
  document.getElementById('admin-back-btn-2').addEventListener('click', renderHome);
  document.getElementById('admin-save-btn').addEventListener('click', () => {
    fbSaveActualResults(STATE.actualResults);
    const banner = document.createElement('div');
    banner.className = 'toast';
    banner.textContent = '✅ Résultats sauvegardés !';
    document.body.appendChild(banner);
    setTimeout(() => banner.remove(), 2500);
    renderHome();
  });
});
