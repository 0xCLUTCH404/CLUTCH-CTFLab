# CLUTCH CTF Lab

[![Jouer en ligne](https://img.shields.io/badge/Jouer%20en%20ligne-Patch-70B9AE?style=for-the-badge)](https://patch.gg/play/0xclutch404/clutch-ctflab)

### 🇬🇧 English · A progressive security quiz

Work through 60 questions in five tiers: 5 foundations, 5 exploration, 10 analysis, 20 investigation and 20 expertise. Choose an answer, read the explanation, then continue. Each tier changes the accent color. The quiz runs locally in the browser without an account or network API.

### 🇫🇷 French · Soixante étapes à ton rythme

Le parcours commence par les bases, puis aborde l'analyse d'applications, les incidents et les choix de conception en sécurité. Une erreur permet de réessayer ; la réponse correcte débloque la suite avec une explication. Les questions restent dans leur palier, même quand leur ordre change. À la fin, un écran affiche le nombre de bonnes réponses obtenues du premier coup sur 60.

## Démarrer

Ouvre directement `index.html` depuis le dossier cloné ou téléchargé en entier. Tu peux aussi servir le dossier avec `python -m http.server 8000`, puis ouvrir `http://localhost:8000`. Le serveur Docker fonctionne également :

```sh
docker build -t clutch-ctflab .
docker run --rm -p 8000:80 clutch-ctflab
```

## Questions et reprises

Le projet contient 120 énoncés : deux variantes pour chacune des 60 étapes. Chaque nouvelle session alterne les variantes et mélange les étapes à l'intérieur de chaque palier, ainsi que l'ordre des réponses. Le navigateur mémorise uniquement le numéro de session pour éviter les mêmes énoncés lors de deux sessions consécutives. Une réserve finie ne peut pas garantir des questions inédites indéfiniment : les variantes réapparaissent après deux sessions. Si le stockage local est bloqué ou effacé, cette alternance n'est plus garantie.

Le lab est un QCM pédagogique, pas une plateforme d'exploitation ni une certification de niveau Master 2. Les scénarios avancés appellent une réflexion sur la conception et la réponse aux incidents, mais ne remplacent pas des exercices pratiques évalués.

## Vérification

`npm test` vérifie la taille des paliers, l'unicité des énoncés, les réponses, l'alternance entre sessions et la fraîcheur de `bundle.js`. Ce fichier regroupe les modules pour que `file://` fonctionne sans serveur ; après une modification de la banque ou de l'interface, lance `npm run build`. La CI construit aussi le conteneur et vérifie que les fichiers nécessaires sont servis.

— **CLUTCH0x**

## Documentation and contributing

- [Architecture](ARCHITECTURE.md) · [Technical guide](docs/technical-guide.md)
- [Security policy](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)
- [CI runs](https://github.com/0xCLUTCH404/CLUTCH-CTFLab/actions)
