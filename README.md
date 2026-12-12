# Top 10 Songs : Docker + Node.js + Express

Application web qui affiche le top 10 des chansons d'Apple, dans un seul conteneur Docker.

## Architecture

Navigateur → conteneur (port 3000) → `app.get()` → provider → API Apple → `res.json()`

## Structure

- `Dockerfile` : recette de l'image
- `package.json` : dépendances (Express)
- `server.js` : serveur, route `/api/top-music`
- `providers/appleProvider.js` : récupère les données chez Apple
- `public/` : `index.html`, `style.css`, `script.js` (front-end)

## Lancer le projet

```bash
docker build -t mon-formulaire .
docker run -d --name mon-conteneur -p 8080:3000 mon-formulaire
docker ps -a
```

Puis ouvrir http://localhost:8080
L'API brute est sur http://localhost:8080/api/top-music

## Arrêter

```bash
docker stop mon-conteneur
docker rm mon-conteneur
```

## Auteur

Knouzi Ayoub