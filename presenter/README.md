# Présentateur d'entretien

Petit outil à deux écrans pour dérouler la **Partie 1** (les questions) pendant
un entretien :

- **Ordi → `/control`** : ton cockpit. Tu navigues entre les questions, tu vois
  la réponse attendue (privée), tu prends tes notes et tu évalues le niveau
  (junior / confirmé / expert) — le tout enregistré par candidat.
- **Téléphone → `/display`** : l'écran candidat / salle. Il affiche uniquement la
  question courante, en grand, et se met à jour en temps réel quand tu navigues.

Aucune dépendance : uniquement Node.js (lib standard).

## Lancer

```bash
node presenter/server.js
```

La console affiche deux URLs :

```
▸ Contrôleur (ordi)  http://localhost:3000/control
▸ Affichage (tél.)   http://192.168.x.x:3000/display
```

1. Ouvre l'URL **Contrôleur** sur ton ordinateur.
2. Ouvre l'URL **Affichage** sur ton téléphone (**même Wi-Fi**), ou sur un 2ᵉ
   écran / vidéoprojecteur.
3. Navigue depuis l'ordi : le téléphone suit automatiquement.

Port personnalisable : `PORT=4000 node presenter/server.js`.

## Utilisation pendant l'entretien

- **Navigation** : boutons *Précédent / Suivant*, clic sur une question dans la
  colonne de gauche, ou clavier <kbd>←</kbd> <kbd>→</kbd> <kbd>Espace</kbd>
  (désactivé quand tu écris dans une zone de texte).
- **Chrono** (en haut de la colonne de gauche, visible uniquement sur le
  contrôleur) : temps écoulé, boutons play/pause et remise à zéro. Il **démarre
  automatiquement** au premier changement de question. Repères de couleur :
  neutre, puis **ambre à 15 min** (fin conseillée des questions) et **rouge à
  50 min** (phase de conclusion). Seuils ajustables en haut du script de
  `public/control.html` (`WARN_AT` / `OVER_AT`).
- **Notes** : la zone de texte est propre à chaque question. Une pastille verte
  apparaît dans la liste dès qu'une question contient des notes.
- **Évaluation** : sous chaque question, trois boutons **Junior / Confirmé /
  Expert**. Un clic évalue (re-clic = annule), ou raccourcis <kbd>1</kbd>
  <kbd>2</kbd> <kbd>3</kbd>. La lettre (J/C/E) s'affiche dans la liste, et un
  **bilan** en bas de colonne agrège la répartition + une tendance globale
  (moyenne pondérée J=1, C=2, E=3).
- **Réponse attendue** : repliée par défaut sous chaque question, visible
  uniquement sur l'écran de contrôle — jamais envoyée au téléphone.
- **Chaque candidat = un dossier** (voir ci-dessous). Renseigne le **nom** en
  haut de la colonne : notes + évaluations sont enregistrées automatiquement
  côté serveur (indicateur *« Enregistré ✓ »*). Le champ propose en autocomplétion
  les candidats déjà saisis — le sélectionner recharge son dossier.
- **Exporter** : le bouton *Exporter (Markdown)* télécharge un `.md` récapitulatif
  (bilan + niveau et notes par axe).
- **Nouvel entretien** : repart sur un candidat vierge et remet le chrono à zéro
  (les dossiers déjà enregistrés sont **conservés**).

## Où sont stockés les résultats ?

Chaque candidat a **un fichier JSON** dans `presenter/results/`, nommé d'après
son nom (ex. `jean-dupont.json`). Il contient le nom, la date, les évaluations et
les notes par question :

```json
{
  "candidate": "Jean Dupont",
  "slug": "jean-dupont",
  "date": "09/07/2026",
  "createdAt": 1720000000000,
  "updatedAt": 1720000500000,
  "ratings": { "js-1": "expert", "css-5": "confirme" },
  "notes":   { "js-1": "Très bonne explication micro/macrotask…" }
}
```

- **Sauvegarde automatique** (~0,4 s après chaque frappe/clic) via `POST /api/results`.
  Le serveur est la **source de vérité** : rouvrir le contrôleur (ou un autre
  navigateur) recharge le dossier du candidat actif.
- **Renommer** le candidat déplace le fichier (l'ancien est supprimé, la date de
  création est conservée).
- Le dossier `results/` est recréé au démarrage s'il n'existe pas. Il est ignoré
  par git (voir `.gitignore`) — ce sont des données d'entretien, pas du code.
- Le chrono, lui, reste local au navigateur (localStorage) : il suit la *session*
  d'entretien, pas le candidat.

## Modifier les questions

Tout est dans [`questions.js`](./questions.js). Chaque entrée :

```js
{
  id: 'js-1',           // identifiant unique (clé des notes)
  axis: 'JavaScript',   // Intro | JavaScript | CSS | Web perf | Organisation | Exercice
  title: 'Event loop',
  prompt: 'La question posée…',
  code: `du code optionnel`, // affiché en bloc monospace
  answer: 'Aide-mémoire examinateur (jamais affiché sur le téléphone)',
}
```

## Notes techniques

- Synchro d'affichage via **Server-Sent Events** (`/events`) : l'ordi POST l'index
  courant sur `/api/state`, le serveur le rediffuse à tous les écrans connectés.
- Le serveur garde l'index courant en mémoire : au (re)chargement d'un écran, il
  se resynchronise sur la question affichée.
- Dossiers candidats : `GET /api/results` (liste), `GET /api/results?slug=…` (un
  dossier), `POST /api/results` (enregistre / renomme). Stockage = fichiers JSON.
