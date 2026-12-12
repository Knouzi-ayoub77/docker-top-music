
// Rôle : recevoir les requêtes du navigateur et répondre.
// Il ne parle PAS à Apple : il délègue au provider.


const express = require("express");
const path = require("path");

// On charge la fonction getTopMusic définie dans appleProvider.js
// (grâce à module.exports de ce fichier).
const { getTopMusic } = require("./providers/appleProvider");

const app = express();


app.use(express.static(path.join(__dirname, "public")));


// ne s'exécute PAS maintenant, seulement quand une requête arrive.
app.get("/api/top-music", async (req, res) => {

  // ÉTAPE 5 [SERVEUR] : la requête du navigateur (étape 4) est arrivée.
  // "req" = la requête reçue, "res" = l'outil pour répondre.
  try {

    // ÉTAPE 6 [SERVEUR] : on APPELLE le provider et on ATTEND (await).
    // >>> on part dans appleProvider.js : étapes 7, 8, 9 <<<
    // Quand il fait "return", la valeur arrive ici dans "chansonsPretes".
    const chansonsPretes = await getTopMusic();

    // ÉTAPE 10 [SERVEUR] : "chansonsPretes" est un tableau
    // [{titre, artiste, image}, ...].
    // res.json() le convertit en TEXTE JSON et l'ENVOIE au navigateur.
    
    res.json(chansonsPretes);

  } catch (problemeServeur) {
   
    res.status(500).json({ erreur: problemeServeur.message });
  }
});


app.listen(3000, () => {
  console.log("Serveur démarré sur le port 3000");
});