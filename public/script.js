
// Rôle : demander les chansons à NOTRE serveur et créer les cartes.


// ÉTAPE 1 (suite) [NAVIGATEUR] : on retrouve le bloc vide du HTML

const zoneCartes = document.getElementById("grille");


// ----------------------------------------------------------------
// FONCTION 1 : parle à NOTRE serveur (jamais à Apple)
// Définie ici, mais exécutée à l'étape 3 et reprise à l'étape 11.
// ----------------------------------------------------------------
const demanderAuServeur = async () => {//cette fonction est appelée à l'étape 3 et reprise à l'étape 11 voir en bas de ce fichier

  // ÉTAPE 4 [NAVIGATEUR] : on envoie une requête GET à NOTRE serveur.
  const reponseServeur = await fetch("/api/top-music");

  // ÉTAPE 11 [NAVIGATEUR] : la réponse (étape 10) est arrivée.
  // Si le serveur a envoyé une erreur 500, ok vaut false.
  if (!reponseServeur.ok) {
    throw new Error("Le serveur n'a pas répondu correctement");
  }

  // .json() LIT le texte JSON envoyé par res.json() et le transforme
  // en tableau JavaScript "listeRecue".
  const listeRecue = await reponseServeur.json();

  // "return" renvoie la liste à lancerAffichage (qui attendait).
  return listeRecue;
};


// ----------------------------------------------------------------
// FONCTION 2 : fabrique UNE carte pour UNE chanson
// Appelée 10 fois à l'étape 12.
// ----------------------------------------------------------------
const fabriquerCarte = (chanson, numero) => {

  // ÉTAPE 12 [NAVIGATEUR] : on crée les éléments EN MÉMOIRE.
  const blocCarte = document.createElement("div");
  blocCarte.className = "carte-musique";          // applique le style CSS

  const texteTitre = document.createElement("h3");
  texteTitre.textContent = `${numero + 1}. ${chanson.titre}`;   // "1. Babydoll"

  const pochette = document.createElement("img");
  pochette.src = chanson.image;                   // le navigateur télécharge l'image
  pochette.alt = chanson.titre;

  const texteArtiste = document.createElement("p");
  texteArtiste.textContent = `Artiste : ${chanson.artiste}`;

  blocCarte.append(texteTitre, pochette, texteArtiste);   // on assemble
  return blocCarte;                                       // carte terminée
};


// ----------------------------------------------------------------
// FONCTION 3 : le chef d'orchestre
// ----------------------------------------------------------------
const lancerAffichage = async () => {

  // ÉTAPE 2 [NAVIGATEUR] : message immédiat, avant d'avoir les données.
  zoneCartes.innerHTML = '<p class="etat">Chargement...</p>';

  try {
    // ÉTAPE 3 [NAVIGATEUR] : on appelle la FONCTION 1 et on ATTEND.
    // Quand elle fait "return", la liste arrive dans "chansonsRecues".
    const chansonsRecues = await demanderAuServeur();

    // ÉTAPE 12 [NAVIGATEUR] : on efface "Chargement..." puis, pour
    // CHAQUE chanson, on fabrique une carte et on l'AJOUTE à la page.
    zoneCartes.innerHTML = "";
    chansonsRecues.forEach((chanson, numero) => {
      zoneCartes.appendChild(fabriquerCarte(chanson, numero));
    });

  } catch (problemeNavigateur) {
    // CAS D'ERREUR : toute erreur des étapes 3 à 11 arrive ici.
    zoneCartes.innerHTML = `<p class="etat">${problemeNavigateur.message}</p>`;
  }
};


// ================================================================
// ÉTAPE 1 [NAVIGATEUR] : LE DÉCLENCHEUR
// Avant cette ligne, on a seulement DÉFINI des fonctions.
// Cette ligne les APPELLE : tout démarre ici, au chargement de la page.
// ================================================================
lancerAffichage();