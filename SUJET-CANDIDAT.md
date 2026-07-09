# Test technique Front — Sujet candidat·e

Durée : ~1h. Le but n'est pas d'avoir « tout juste » mais de montrer ton
raisonnement. Pense à voix haute, propose des compromis, dis ce que tu ferais
« en vrai » si tu avais plus de temps.

---

## Partie 1 — Questions (~15 min)

L'examinateur·rice en piochera quelques-unes. Réponds à l'oral.

### JavaScript

1. **Event loop.** Que loggue ce code, et pourquoi ?
   ```js
   console.log('A')
   setTimeout(() => console.log('B'), 0)
   Promise.resolve().then(() => console.log('C'))
   console.log('D')
   ```

2. **Closures & scope.** Que loggue cette boucle ? Comment obtenir `0 1 2` ?
   ```js
   for (var i = 0; i < 3; i++) {
     setTimeout(() => console.log(i), 0)
   }
   ```

3. **Async.** Différence entre `Promise.all`, `Promise.allSettled` et
   `Promise.race` ? Comment annuler une requête réseau en cours ?

4. **Références & immutabilité.** Quelle différence entre copie superficielle
   et profonde ? Pourquoi muter directement un objet d'état est-il risqué dans
   un framework réactif ?

### CSS

5. **Cascade & spécificité.** Entre un sélecteur `#id .item`, une classe
   `.item.active` et un style inline, qui gagne ? Où se place `!important` ?

6. **Contexte d'empilement.** Pourquoi un `z-index` « ne marche parfois pas » ?
   Qu'est-ce qui crée un nouveau *stacking context* ?

7. **Layout.** Flexbox ou Grid : comment choisis-tu ? Donne un cas typique pour
   chacun.

8. **Responsive.** Comment tu gères le responsive aujourd'hui ? (media queries,
   container queries, `clamp()`, typographie fluide…)

### Web performance

9. **Core Web Vitals.** Cite LCP, CLS et INP : que mesure chacun, et une action
   concrète pour améliorer chacun ?

10. **Rendu.** Qu'est-ce qui déclenche un *reflow* (layout) ? Comment le limiter ?

11. **Chargement.** Comment réduis-tu le poids du bundle initial ? (code
    splitting, lazy loading, tree shaking, `defer`/`async`, `preload`…)

### Organisation du code

12. **Structure.** Comment structures-tu une *feature* dans une app Vue
    (composants, composables, store, services) ?

13. **Extraction.** Quand extraire un **composable** plutôt qu'un **composant** ?

14. **État partagé.** Props/emit, `provide`/`inject`, ou store (Pinia) : quand
    choisis-tu quoi ?

15. **Tests.** Quelle stratégie de test front (unit / composant / e2e) ? Que
    testes-tu en priorité, et avec quels outils ?

---

## Partie 2 — Exercice de code (~35 min)

On te fournit un projet Vue 3 exécutable (lien sandbox ou dossier
[`exercice/sandbox/`](./exercice/sandbox/)). Le composant
[`src/ProductCatalog.vue`](./exercice/sandbox/src/ProductCatalog.vue) affiche un
catalogue de produits filtrable, avec mise en favori. **Il fonctionne… à peu
près, mais il contient de nombreux problèmes.** Lance le projet pour voir le
rendu, puis inspecte le code.

Tu joues le rôle d'un·e senior qui reçoit ce composant en revue de code.

### Ce qu'on attend

1. **Audit (à voix haute).** Parcours le composant et identifie les problèmes.
   Pour chacun : *qu'est-ce qui ne va pas*, *quel est l'impact* (bug ? perf ?
   maintenabilité ?), et *quelle serait la correction*.

2. **Priorisation.** Classe tes remarques : qu'est-ce que tu corriges en premier
   et pourquoi ? Tout n'a pas la même gravité.

3. **Refacto.** Corrige concrètement les 3–4 problèmes que tu juges les plus
   importants. Tu peux réorganiser le code, extraire du code, changer le CSS.

> Il y a des problèmes sur **les 4 axes** : JavaScript, CSS, performance et
> organisation du code. Tu n'es pas obligé·e de tous les trouver — on regarde ta
> hiérarchie des priorités et la qualité de tes corrections.

Contexte utile :
- L'API renvoie une liste de produits `{ id, name, price, image }`.
- Le catalogue peut contenir **plusieurs centaines de produits**.
- Le composant est utilisé sur une page e-commerce grand public (mobile inclus).
