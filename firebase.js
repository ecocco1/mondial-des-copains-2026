// ============================================================
//  FIREBASE — Configuration et helpers de synchronisation
//  Base de données : Realtime Database
//  Structure :
//    /state/players/{name}  → pronostic du joueur
//    /state/actualResults   → résultats réels (admin)
// ============================================================

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAFiaBtmAIRDh3Euu4fVJN3NwUDJkczEyY",
  authDomain: "mondial-des-copains-2026.firebaseapp.com",
  databaseURL: "https://mondial-des-copains-2026-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "mondial-des-copains-2026",
  storageBucket: "mondial-des-copains-2026.firebasestorage.app",
  messagingSenderId: "846584649362",
  appId: "1:846584649362:web:aa7ffb7bc6eba79484784b"
};

// Initialisation Firebase (SDK compat chargé dans index.html)
firebase.initializeApp(FIREBASE_CONFIG);
const db = firebase.database();
const STATE_REF = db.ref('state');

// ============================================================
//  API de synchronisation — utilisée par app.js
// ============================================================

// Écoute les changements en temps réel et appelle callback(state)
function fbListen(callback) {
  STATE_REF.on('value', snapshot => {
    const val = snapshot.val();
    if (val) {
      callback(val);
    } else {
      // Base vide : état initial
      callback({ players: {}, actualResults: null });
    }
  }, err => {
    console.error('Firebase listen error:', err);
  });
}

// Sauvegarde l'état complet
function fbSave(state) {
  // Firebase n'accepte pas undefined — on nettoie
  const clean = JSON.parse(JSON.stringify(state));
  STATE_REF.set(clean).catch(err => console.error('Firebase save error:', err));
}

// Sauvegarde un seul joueur
function fbSavePlayer(name, data) {
  const clean = JSON.parse(JSON.stringify(data));
  db.ref('state/players/' + encodeFirebaseKey(name)).set(clean)
    .catch(err => console.error('Firebase save player error:', err));
}

// Sauvegarde les résultats admin
function fbSaveActualResults(results) {
  const clean = JSON.parse(JSON.stringify(results));
  db.ref('state/actualResults').set(clean)
    .catch(err => console.error('Firebase save results error:', err));
}

// Firebase n'accepte pas . $ # [ ] / dans les clés
function encodeFirebaseKey(key) {
  return key.replace(/[.$#\[\]/]/g, '_');
}

function decodeFirebaseKey(key) {
  return key; // on ne décode pas, les prénoms sont stockés tels quels
}
