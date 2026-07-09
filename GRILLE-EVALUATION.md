# Grille d'évaluation — Examinateur·rice

Document interne. Contient les réponses attendues, la liste complète des
problèmes du composant et le barème. **Rappel : on évalue le raisonnement et la
priorisation, pas l'exhaustivité.**

---

## Partie 1 — Réponses attendues aux questions

### JavaScript

**1. Event loop** → `A D C B`.
Le code synchrone s'exécute d'abord (`A`, `D`). Puis la file des **microtasks**
(`Promise.then` → `C`) est vidée **avant** la file des **macrotasks**
(`setTimeout` → `B`), même avec un délai de 0 ms.
*Signal expert :* distingue clairement micro/macrotask, cite `queueMicrotask`,
sait que les microtasks sont vidées entièrement entre chaque macrotask.

**2. Closures & scope** → `3 3 3`.
`var` a une portée fonction : une seule variable `i` partagée, qui vaut 3 à la
fin de la boucle. Corrections : `let i` (nouvelle liaison par itération → `0 1 2`),
ou une IIFE capturant `i`.
*Signal expert :* explique la liaison par bloc de `let`, mentionne le TDZ.

**3. Async** →
- `Promise.all` : rejette dès qu'une promesse échoue (fail-fast).
- `Promise.allSettled` : attend toutes, ne rejette jamais, renvoie statut+valeur.
- `Promise.race` : se règle avec la première réglée (résolue **ou** rejetée).
- Annulation : `AbortController` + `signal` passé à `fetch`.
*Signal expert :* cite `AbortController`, parle de gestion des race conditions,
connaît `Promise.any`.

**4. Références & immutabilité** →
Copie superficielle (`{...obj}`, `Object.assign`) copie la 1ʳᵉ profondeur ; les
objets imbriqués restent partagés par référence. Copie profonde :
`structuredClone`, ou lib. Muter l'état casse la détection de changement / le
suivi de dépendances, provoque des bugs de partage de référence, et complique le
débogage (pas de « qui a modifié quoi »).

### CSS

**5. Cascade & spécificité** → Inline (1000) > `#id .item` (0-1-1-0 ≈ 101) >
`.item.active` (0-0-2-0 ≈ 20). `!important` court-circuite la spécificité normale
(à éviter, sauf cas exceptionnels type override de lib tierce).

**6. Stacking context** → `z-index` n'agit qu'entre éléments du **même** contexte
d'empilement. Un nouveau contexte est créé par : `position` + `z-index`, `opacity < 1`,
`transform`, `filter`, `will-change`, `isolation: isolate`, etc. D'où le classique
« mon z-index: 9999 ne passe pas au-dessus ».

**7. Flexbox vs Grid** → Flexbox = 1 dimension (une rangée/colonne, distribution
d'espace, alignement) ; Grid = 2 dimensions (lignes **et** colonnes, gabarits).
Cas types : barre de nav / groupe de boutons → flex ; grille de cartes / layout
de page → grid.

**8. Responsive** → Attendu : media queries, mais aussi approches modernes —
`clamp()` pour typographie/espacement fluides, **container queries** (responsive
au conteneur et non au viewport), unités relatives, `min()/max()`, grid
`auto-fill/auto-fit`, approche mobile-first.

### Web performance

**9. Core Web Vitals** →
- **LCP** (Largest Contentful Paint) : temps d'affichage du plus gros élément.
  Améliorer : optimiser/prioriser l'image hero (`fetchpriority`, `preload`),
  réduire le TTFB, éviter le render-blocking.
- **CLS** (Cumulative Layout Shift) : stabilité visuelle. Améliorer : dimensions
  explicites sur images/embeds (`width`/`height` ou `aspect-ratio`), réserver
  l'espace, éviter l'injection de contenu au-dessus.
- **INP** (Interaction to Next Paint, remplace FID) : réactivité aux interactions.
  Améliorer : découper les longues tâches JS, `debounce`/`throttle`, déléguer au
  worker, réduire le travail au rendu.

**10. Reflow** → Déclenché par tout ce qui change la géométrie (dimensions,
position, ajout/suppression DOM) et par la **lecture** de propriétés forçant un
recalcul (`offsetHeight`, `getBoundingClientRect`…). Limiter : grouper
lectures/écritures (éviter le *layout thrashing*), animer via `transform`/`opacity`
(compositing, pas de layout), `will-change` avec parcimonie.

**11. Bundle** → code splitting (imports dynamiques, lazy des routes), tree
shaking (modules ESM, éviter les imports barrel), `defer`/`async` sur les scripts,
`preload`/`prefetch`, compression (Brotli), analyse du bundle, éviter les grosses
libs pour peu d'usage.

### Organisation du code

**12. Structure feature** → Attendu : séparation nette — composants (présentation),
composables (logique réutilisable/état local), store (état partagé), services/api
(accès données). Colocation par feature plutôt que par type technique.

**13. Composable vs composant** → Composant = un morceau d'**UI** (rendu, template).
Composable = de la **logique/état** réutilisable, sans UI (ex. `useProducts`,
`useFetch`, `usePagination`). On extrait un composable quand la logique est
dupliquée ou mérite d'être testée isolément.

**14. État partagé** → props/emit pour parent↔enfant direct ; `provide/inject`
pour traverser plusieurs niveaux (thème, i18n, contexte) ; store (Pinia) pour
état vraiment global/partagé entre features (auth, panier). Ne pas dégainer le
store trop tôt.

**15. Tests** → Pyramide : beaucoup d'unitaires (logique pure, composables) →
tests de composant (Vitest + Testing Library, comportement du point de vue user)
→ quelques e2e (Cypress/Playwright) sur les parcours critiques. Tester le
comportement, pas l'implémentation.

---

## Partie 2 — Problèmes du composant

Le composant contient **~18 problèmes** répartis sur les 4 axes. Cocher au fur et
à mesure. En gras = les plus importants, ceux qu'un·e senior devrait viser en
priorité.

### JavaScript / logique

- [ ] **Filtrage en `method` appelé dans le template** (`filteredProducts()`) :
  ré-exécuté à **chaque rendu** (+ `sort` qui réalloue à chaque fois). Devrait
  être un `computed` (mis en cache). *→ perf + JS*
- [ ] **Race condition** au changement rapide de catégorie : aucune annulation
  des requêtes en vol → une réponse lente antérieure peut écraser une plus récente.
  `AbortController` attendu.
- [ ] **Duplication de la logique de fetch** entre `onMounted` et `watch` : à
  factoriser ; `watch(..., { immediate: true })` rend le `onMounted` inutile.
- [ ] Comparaison lâche `!= -1` au lieu de `!== -1` (ou mieux, `.includes()`).
- [ ] **Aucune gestion d'erreur** sur `fetch` (pas de `try/catch`, pas de
  vérification `res.ok`).
- [ ] `let products = ref(...)` / `let search = ref(...)` : les refs devraient
  être `const` (la ref est stable, c'est `.value` qui change).

### Vue / organisation

- [ ] **Logique métier dans le composant** (fetch, filtrage) : à extraire dans un
  composable `useProducts(category)`. *Séparation des responsabilités.*
- [ ] **`:key="index"` dans le `v-for`** : clé instable dès qu'on filtre/trie/
  réordonne → bugs de rendu et de réutilisation de DOM. Utiliser `product.id`.
- [ ] **Props non typées / sans contrainte** (`defineProps(['category'])`) :
  déclarer type + `required`.
- [ ] **Mutation de l'objet produit** (`product.isFavorite = true`) : mute la
  donnée venue de l'API, alors que `state.favorites` est déjà la source de vérité
  → double source, incohérence. Un `Set` de favoris suffit.
- [ ] Composant monolithique : la carte produit mériterait d'être un composant
  `<ProductCard>` dédié.
- [ ] Pas de `debounce` sur la recherche (mineur si `computed`, utile si le filtre
  devient coûteux ou la liste énorme).

### CSS

- [ ] **`<style>` non `scoped`** : les styles fuient globalement — `h3`, `.price`,
  `.card` s'appliquent à toute l'app. *Problème majeur de maintenabilité.*
- [ ] **`h3 { font-size: 18px !important }`** : `!important` + sélecteur d'élément
  nu → mauvaise pratique de spécificité/maintenance.
- [ ] Largeurs fixes en `px` (`250px`, `200px`) : non responsive, casse sur mobile.
- [ ] `display: flex; flex-wrap: wrap` pour une grille de cartes : **Grid**
  (`repeat(auto-fill, minmax(...))`) est plus adapté et vraiment fluide.
- [ ] Style inline via binding (`:style="'color:...'"`) : préférer une liaison de
  **classe** (`:class`).

### Web performance

- [ ] **Images sans `height` ni `loading="lazy"`** : `<img width="200">` sans
  hauteur → **CLS** (saut de layout au chargement) ; et toutes les images se
  chargent d'emblée. Ajouter `width`+`height` (ou `aspect-ratio`) et `loading="lazy"`.
  *→ perf majeure.*
- [ ] **Aucune pagination / virtualisation** : rend la liste entière (plusieurs
  centaines d'items → DOM lourd, rendu lent). Virtual scroll ou pagination attendu.
- [ ] **`window.addEventListener('resize', …)` jamais retiré** : **fuite mémoire**
  (le listener survit au démontage du composant), non debouncé, et manipulation
  DOM directe hors du cycle Vue. Cleanup dans `onUnmounted` + `debounce` requis.
- [ ] Refetch à chaque changement de catégorie sans aucun cache.

---

## Barème indicatif (/20)

| Axe | Points | Ce qu'on regarde |
|---|---|---|
| JavaScript | 5 | event loop/async maîtrisés, repère `computed` vs method, race condition, immutabilité |
| CSS | 4 | scoping, spécificité, layout adapté, responsive |
| Web perf | 5 | CWV concrets, images/CLS, fuite mémoire, virtualisation |
| Organisation | 4 | extraction composable, séparation, clés stables, testabilité |
| Communication | 2 | verbalise, priorise, argumente les compromis |

## Signaux par niveau

**🔴 En-dessous (junior déguisé)**
- Trouve surtout des problèmes cosmétiques, rate le `computed` et la fuite mémoire.
- Ne sait pas expliquer *pourquoi* c'est un problème.
- Corrige sans prioriser, part dans tous les sens.
- Bloque sur l'event loop ou les closures.

**🟡 Attendu (confirmé, ~5 ans)**
- Repère la majorité des problèmes JS/perf importants (computed, images/CLS,
  clé `index`, scoping).
- Propose l'extraction d'un composable, sait pourquoi.
- Priorise correctement (perf & bugs avant cosmétique).
- Réponses solides sur CWV, cascade, async.

**🟢 Fort (expert)**
- Voit la **race condition** et propose `AbortController` spontanément.
- Identifie la **fuite mémoire** du listener resize + cleanup.
- Parle **virtualisation/pagination** pour la scalabilité, `debounce`.
- Distingue clairement source de vérité (favoris) vs mutation de données.
- Verbalise les compromis (« je ne virtualiserais pas tout de suite, d'abord je
  corrige le CLS et le computed qui ont le meilleur ratio impact/effort »).
- Pense accessibilité (`alt`, `aria-pressed`) sans qu'on le demande.
