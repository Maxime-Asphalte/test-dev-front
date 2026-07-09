# Exercice — Catalogue produits (projet exécutable)

Projet **Vite + Vue 3** prêt à tourner, avec une **API mockée** (données de démo,
aucune connexion à un vrai back-end). C'est le support de la **Partie 2** : le
composant [`src/ProductCatalog.vue`](./src/ProductCatalog.vue) fonctionne… mais
contient de nombreux problèmes à repérer et corriger.

## Ouvrir l'exercice

### Option A — Sandbox en ligne (recommandé en entretien)

Aucune installation côté candidat, le rendu est visible immédiatement :

- **StackBlitz** : pousse le repo sur GitHub puis ouvre
  `https://stackblitz.com/github/<utilisateur>/<repo>/tree/main/exercice/sandbox`
  (ou va sur [stackblitz.com](https://stackblitz.com), *Create project* → import GitHub).
- **CodeSandbox** : va sur [codesandbox.io](https://codesandbox.io), *Create* →
  *Import from GitHub* (ou glisse-dépose le dossier `exercice/sandbox`).

Astuce : forke un lien neuf par candidat pour repartir d'une base propre et
garder chaque tentative.

### Option B — En local

```bash
cd exercice/sandbox
npm install
npm run dev
```

Puis ouvre l'URL affichée (par défaut http://localhost:5173).

## Consigne (rappel)

Tu reçois ce composant en **revue de code**. On attend :

1. **Audit** — parcours le composant, identifie les problèmes. Pour chacun :
   *quoi*, *quel impact* (bug / perf / maintenabilité), *quelle correction*.
2. **Priorisation** — qu'est-ce que tu corriges en premier, et pourquoi ?
3. **Refacto** — corrige concrètement les 3–4 problèmes les plus importants.

Il y a des soucis sur **4 axes** : JavaScript, CSS, performance et organisation
du code. Le catalogue peut contenir plusieurs centaines de produits, et la page
est grand public (mobile inclus).

## Repères

- Le sélecteur de catégorie en haut déclenche un rechargement — pratique pour
  observer certains comportements (indice : change de catégorie rapidement…).
- L'API mockée ([`src/mock/`](./src/mock/)) simule une latence de 350 ms. Tu peux
  l'ajuster, mais **tu n'as pas besoin de la modifier** pour l'exercice.
- Une **correction de référence** (pour l'examinateur) est dans
  [`src/correction/`](./src/correction/). Pour la faire tourner, change l'import
  dans `src/App.vue` vers `./correction/ProductCatalog.vue`.
