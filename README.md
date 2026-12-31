# CLUTCH CTF Lab

## Current release — 30 December 2026 · Studio preview

**Windows x64 (desktop and laptop):** [Download CLUTCH-CTFLab.exe](https://github.com/0xCLUTCH404/CLUTCH-CTFLab/releases/download/desktop-preview-2026-12-30/CLUTCH-CTFLab.exe) · [SHA256SUMS.txt](https://github.com/0xCLUTCH404/CLUTCH-CTFLab/releases/download/desktop-preview-2026-12-30/SHA256SUMS.txt) · [Release details](https://github.com/0xCLUTCH404/CLUTCH-CTFLab/releases/tag/desktop-preview-2026-12-30). Verify the checksum before running. The portable executable is unsigned; source files are for developers. Microsoft Edge WebView2 Runtime is required; the browser edition remains available.

## CLUTCH Studio — development preview

**Evidence-based investigation lab.** Six synthetic interactive incident/security/forensics/scope/access/recovery investigations supplement the original 60 quizzes. Search evidence, select records, choose follow-up, see transparent scoring and export results.

Open index.html (browser), or scripts/Launch-Windows.cmd (WebView2). Select the investigation workspace, complete one case, inspect feedback and export JSON.

See [Studio operator guide](docs/STUDIO.md) for workflow, limitations and verification. This is an experimental local workspace, not a production security product.

## Windows desktop edition

The existing local web project has a separate CLUTCH red, white and black desktop theme. The Windows application uses WebView2 and the original JavaScript. Install Python 3.10+ and the Microsoft Edge WebView2 Runtime, then `py -3 -m pip install pywebview==6.2.1` and double-click `scripts/Launch-Windows.cmd`. The desktop window uses a private session, so saved browser progress does not carry over between sessions. The existing browser version remains unchanged.

Run `scripts/Build-Windows.cmd` to package the desktop edition or check [Windows Actions artifacts](https://github.com/0xCLUTCH404/CLUTCH-CTFLab/actions/workflows/desktop-windows.yml) after a successful build. The executable requires the WebView2 Runtime.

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

## How the quiz works

- **Question variants.** The bank contains 120 prompts, with two variants for each of the 60 challenges. Consecutive sessions select the other variant for each challenge. The quiz shuffles challenges within their difficulty tier and shuffles the four answer options independently. The browser stores which variant set to use next so the alternation can continue across reloads. If storage is unavailable or cleared, that continuity is lost. After two sessions, variants repeat.
- **Scoring.** A correct answer unlocks the next challenge. An incorrect answer lets you retry, and a correct retry still advances the quiz. The final score out of 60 counts only answers that were correct on the first attempt. This keeps the score tied to what you knew before getting feedback. Retries let you learn from that feedback and complete all 60 challenges. Restarting clears the score.
- **Tests.** Run `npm test` to check the tier counts, one correct option and an explanation per question, variant alternation, first-try scoring, score reset, and whether the checked-in browser bundle is up to date. GitHub Actions also builds the Docker image and checks that it serves the quiz.

See [session.js](session.js), [score.js](score.js), and the [test suite](test).

### Case study: completing all 60 challenges with a score of 59/60

A player should be able to learn from a mistake and finish the quiz without earning a first-try point for a corrected answer. CTFLab tracks completed challenges separately from first-try points.

To verify this in Chrome, I deliberately answered the first challenge incorrectly, corrected it on the next attempt, and answered the remaining 59 challenges correctly on the first try. The retry unlocked the next challenge, the progress indicator reached **60/60 completed**, and the final score was **59/60**. Restarting reset the progress to zero.

## Questions et reprises

Le projet contient 120 énoncés : deux variantes pour chacune des 60 étapes. Chaque nouvelle session alterne les variantes et mélange les étapes à l'intérieur de chaque palier, ainsi que l'ordre des réponses. Le navigateur mémorise uniquement la prochaine sélection de variantes pour éviter les mêmes énoncés lors de deux sessions consécutives. Une réserve finie ne peut pas garantir des questions inédites indéfiniment : les variantes réapparaissent après deux sessions. Si le stockage local est bloqué ou effacé, cette alternance n'est plus garantie.

Le lab est un QCM pédagogique, pas une plateforme d'exploitation ni une certification de niveau Master 2. Les scénarios avancés appellent une réflexion sur la conception et la réponse aux incidents, mais ne remplacent pas des exercices pratiques évalués.

## Vérification

`npm test` vérifie la taille des paliers, l'unicité des énoncés, les réponses, l'alternance entre sessions et la fraîcheur de `bundle.js`. Ce fichier regroupe les modules pour que `file://` fonctionne sans serveur ; après une modification de la banque ou de l'interface, lance `npm run build`. La CI construit aussi le conteneur et vérifie que les fichiers nécessaires sont servis.

— **CLUTCH0x**

## Documentation and contributing

- [Architecture](docs/ARCHITECTURE.md) · [Technical guide](docs/technical-guide.md)
- [Security policy](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)
- [CI runs](https://github.com/0xCLUTCH404/CLUTCH-CTFLab/actions)


