
// Rôle : parler à Apple. C'est le SEUL fichier qui connaît Apple.
// Il est appelé par server.js (étape 6) et lui renvoie une liste propre.


// L'adresse de l'API d'Apple (le provider est le seul à la connaître)
const ADRESSE_FLUX_APPLE = "https://itunes.apple.com/ca/rss/topsongs/limit=10/json";

const getTopMusic = async () => {

  // ÉTAPE 7 [PROVIDER] : le provider envoie une requête à Apple.
  // "reponseApple" contient ce qu'APPLE a répondu (pas ton serveur).
  const reponseApple = await fetch(ADRESSE_FLUX_APPLE);

  
  if (!reponseApple.ok) {
    throw new Error(`Apple a répondu avec le statut ${reponseApple.status}`);
  }

  // ÉTAPE 8 [PROVIDER] : la réponse d'Apple est un TEXTE.
  // .json() le transforme en objet JavaScript "donneesApple".
  const donneesApple = await reponseApple.json();

  // ÉTAPE 9 [PROVIDER] : le format d'Apple est compliqué.
  // .map() crée, pour chaque entrée d'Apple, un objet SIMPLE.
  // "entreeApple" = UNE chanson au format Apple (compliqué).
  const chansonsSimplifiees = donneesApple.feed.entry.map((entreeApple) => ({
    titre: entreeApple["im:name"].label,
    artiste: entreeApple["im:artist"].label,
    image: entreeApple["im:image"][2].label,
  }));

  // "return" ENVOIE le tableau au fichier qui a appelé getTopMusic,
  // donc à server.js (là où il est reçu dans "chansonsPretes").
  return chansonsSimplifiees;
};

// Rend getTopMusic disponible pour les autres fichiers.
// server.js la récupère avec : require("./providers/appleProvider")
module.exports = { getTopMusic };