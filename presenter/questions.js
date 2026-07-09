// Source unique des slides du présentateur.
// `answer` = aide-mémoire examinateur (jamais envoyé à l'écran d'affichage).
module.exports = [
  {
    id: 'intro',
    axis: 'Intro',
    title: 'Test technique Front',
    prompt:
      "Partie 1 — Questions (~15 min). On cherche ton raisonnement, pas la note parfaite. Pense à voix haute, propose des compromis.",
  },

  // ── JavaScript ───────────────────────────────────────────────
  {
    id: 'js-1',
    axis: 'JavaScript',
    title: 'Event loop',
    prompt: 'Que loggue ce code, et pourquoi ?',
    code: `console.log('A')
setTimeout(() => console.log('B'), 0)
Promise.resolve().then(() => console.log('C'))
console.log('D')`,
    answer:
      '→ A D C B. Le synchrone d’abord (A, D). Puis la file des microtasks (Promise → C) est vidée AVANT les macrotasks (setTimeout → B), même à 0 ms. Expert : distingue micro/macrotask, cite queueMicrotask.',
  },
  {
    id: 'js-2',
    axis: 'JavaScript',
    title: 'Closures & scope',
    prompt: 'Que loggue cette boucle ? Comment obtenir 0 1 2 ?',
    code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0)
}`,
    answer:
      '→ 3 3 3. var = portée fonction : un seul i partagé (= 3 à la fin). Fix : let i (nouvelle liaison par itération → 0 1 2) ou IIFE capturant i. Expert : mentionne le TDZ de let.',
  },
  {
    id: 'js-3',
    axis: 'JavaScript',
    title: 'Async',
    prompt:
      'Différence entre Promise.all, allSettled et race ? Comment annuler une requête réseau en cours ?',
    answer:
      'all = fail-fast (rejette au 1er échec). allSettled = attend tout, ne rejette jamais, renvoie statut+valeur. race = 1re réglée (résolue OU rejetée). Annulation : AbortController + signal passé à fetch. Expert : cite Promise.any, parle de race conditions.',
  },
  {
    id: 'js-4',
    axis: 'JavaScript',
    title: 'Références & immutabilité',
    prompt:
      'Copie superficielle vs profonde ? Pourquoi muter directement l’état est-il risqué en réactif ?',
    answer:
      'Superficielle ({...obj}, Object.assign) : copie la 1re profondeur, objets imbriqués partagés par référence. Profonde : structuredClone. Muter casse la détection de changement / le suivi de dépendances, provoque des bugs de référence partagée et complique le débogage.',
  },

  // ── CSS ──────────────────────────────────────────────────────
  {
    id: 'css-5',
    axis: 'CSS',
    title: 'Cascade & spécificité',
    prompt:
      'Entre #id .item, .item.active et un style inline, qui gagne ? Où se place !important ?',
    answer:
      'Inline (1000) > #id .item (~101) > .item.active (~20). !important court-circuite la spécificité normale — à éviter, sauf override de lib tierce.',
  },
  {
    id: 'css-6',
    axis: 'CSS',
    title: 'Contexte d’empilement',
    prompt:
      'Pourquoi un z-index « ne marche parfois pas » ? Qu’est-ce qui crée un stacking context ?',
    answer:
      'z-index n’agit qu’entre éléments du MÊME contexte d’empilement. Nouveau contexte créé par : position + z-index, opacity < 1, transform, filter, will-change, isolation: isolate…',
  },
  {
    id: 'css-7',
    axis: 'CSS',
    title: 'Layout',
    prompt: 'Flexbox ou Grid : comment choisis-tu ? Un cas typique pour chacun.',
    answer:
      'Flex = 1D (une rangée/colonne, distribution d’espace, alignement). Grid = 2D (lignes ET colonnes, gabarits). Nav / groupe de boutons → flex ; grille de cartes / layout de page → grid.',
  },
  {
    id: 'css-8',
    axis: 'CSS',
    title: 'Responsive',
    prompt: 'Comment gères-tu le responsive aujourd’hui ?',
    answer:
      'Media queries, mais aussi : clamp() (typo/espacement fluides), container queries (responsive au conteneur), unités relatives, min()/max(), grid auto-fill/auto-fit, approche mobile-first.',
  },

  // ── Web perf ─────────────────────────────────────────────────
  {
    id: 'perf-9',
    axis: 'Web perf',
    title: 'Core Web Vitals',
    prompt: 'LCP, CLS, INP : que mesure chacun, et une action concrète pour l’améliorer ?',
    answer:
      'LCP : affichage du plus gros élément → optimiser/preload l’image hero, réduire le TTFB. CLS : stabilité visuelle → dimensions explicites sur images (width/height ou aspect-ratio). INP (remplace FID) : réactivité aux interactions → découper les longues tâches JS, debounce/throttle.',
  },
  {
    id: 'perf-10',
    axis: 'Web perf',
    title: 'Rendu / reflow',
    prompt: 'Qu’est-ce qui déclenche un reflow ? Comment le limiter ?',
    answer:
      'Tout changement de géométrie + la lecture de props forçant un recalcul (offsetHeight, getBoundingClientRect). Limiter : grouper lectures/écritures (éviter le layout thrashing), animer via transform/opacity (compositing, pas de layout).',
  },
  {
    id: 'perf-11',
    axis: 'Web perf',
    title: 'Chargement',
    prompt: 'Comment réduis-tu le poids du bundle initial ?',
    answer:
      'Code splitting (imports dynamiques, lazy des routes), tree shaking (ESM, éviter les barrels), defer/async, preload/prefetch, compression Brotli, analyse du bundle.',
  },

  // ── Organisation ─────────────────────────────────────────────
  {
    id: 'org-12',
    axis: 'Organisation',
    title: 'Structure d’une feature',
    prompt: 'Comment structures-tu une feature dans une app Vue ?',
    answer:
      'Séparation : composants (présentation), composables (logique/état réutilisable), store (état partagé), services/api (accès données). Colocation par feature plutôt que par type technique.',
  },
  {
    id: 'org-13',
    axis: 'Organisation',
    title: 'Composable vs composant',
    prompt: 'Quand extraire un composable plutôt qu’un composant ?',
    answer:
      'Composant = un morceau d’UI (template). Composable = logique/état réutilisable sans UI (useProducts, useFetch). On extrait quand la logique est dupliquée ou mérite d’être testée isolément.',
  },
  {
    id: 'org-14',
    axis: 'Organisation',
    title: 'État partagé',
    prompt: 'Props/emit, provide/inject ou store (Pinia) : quand choisir quoi ?',
    answer:
      'props/emit : parent↔enfant direct. provide/inject : traverser plusieurs niveaux (thème, i18n). store : état global partagé entre features (auth, panier). Ne pas dégainer le store trop tôt.',
  },
  {
    id: 'org-15',
    axis: 'Organisation',
    title: 'Tests',
    prompt: 'Quelle stratégie de test front ? Que testes-tu en priorité ?',
    answer:
      'Pyramide : beaucoup d’unitaires (logique, composables) → tests de composant (Vitest + Testing Library, comportement user) → quelques e2e (Playwright/Cypress) sur les parcours critiques. Tester le comportement, pas l’implémentation.',
  },

  // ── Transition Partie 2 ──────────────────────────────────────
  {
    id: 'exo',
    axis: 'Exercice',
    title: 'Partie 2 — Code review',
    prompt:
      'On passe au fichier ProductCatalog.vue. Audite le composant, priorise tes remarques, puis refactore les 3–4 problèmes les plus importants. Il y a des soucis sur les 4 axes.',
  },
]
