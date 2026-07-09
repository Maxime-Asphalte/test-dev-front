# Test technique — Développeur·se Front (profil expert, ~5 ans)

Kit d'évaluation **hybride** conçu pour tenir en **~1 heure**. Il combine des
questions ciblées et un exercice de **code review / refacto** sur un composant
Vue 3, afin d'évaluer sur un même support :

- la **compréhension du JavaScript** (event loop, closures, async, immutabilité) ;
- la **maîtrise du CSS** (cascade, layout, responsive, scoping) ;
- les **réflexes de web performance** (rendu, CWV, chargement, fuites mémoire) ;
- le **sens de l'organisation du code** (séparation des responsabilités, composables, testabilité).

## Contenu du kit

| Fichier | Pour qui | Usage |
|---|---|---|
| [`SUJET-CANDIDAT.md`](./SUJET-CANDIDAT.md) | Candidat·e | Ce qu'on lui donne : questions + consigne de l'exercice |
| [`GRILLE-EVALUATION.md`](./GRILLE-EVALUATION.md) | Examinateur·rice | Réponses attendues, liste des problèmes, barème, signaux |
| [`exercice/sandbox/`](./exercice/sandbox/) | Candidat·e | Projet Vite/Vue **exécutable** (API mockée) : composant à auditer / refactorer |
| [`exercice/sandbox/src/correction/`](./exercice/sandbox/src/correction/) | Examinateur·rice | Version corrigée + composable extrait |
| [`presenter/`](./presenter/) | Examinateur·rice | Outil 2 écrans pour dérouler les questions (ordi pilote, téléphone affiche) + prise de notes |

### Dérouler les questions en entretien

Le dossier [`presenter/`](./presenter/) contient un petit outil sans dépendance :
l'ordinateur pilote (`/control`, avec réponses attendues + notes), le téléphone
ou un 2ᵉ écran affiche la question courante (`/display`), synchronisés en temps
réel. Lancer avec `node presenter/server.js` — voir [`presenter/README.md`](./presenter/README.md).

## Déroulé conseillé (~60 min)

| Temps | Étape | Objectif |
|---|---|---|
| 0–5 min | Accueil, mise en contexte | Détendre, expliquer le format, préciser « on cherche ton raisonnement, pas la note parfaite » |
| 5–20 min | **Questions ciblées** (Partie 1) | Jauger la profondeur théorique. Piocher ~1 question par axe, rebondir |
| 20–55 min | **Exercice de code** (Partie 2) | Repérer les problèmes du composant, prioriser, refactorer les plus importants |
| 55–60 min | Questions du candidat, conclusion | Signal réciproque, réponses à ses questions |

## Principes d'évaluation

- **On note le raisonnement, pas l'exhaustivité.** Un·e senior ne trouvera pas
  les ~18 problèmes du composant en 35 min : ce qui compte, c'est *lesquels* il/elle
  repère en premier et *pourquoi* (priorisation par impact).
- **Encourager la verbalisation.** Demander « pourquoi c'est un problème ? » et
  « comment tu le corrigerais ? » à chaque point relevé.
- **Autoriser la recherche.** Un·e expert·e sait quoi chercher ; interdire la doc
  fausse le signal. Observer *ce qu'il/elle cherche*.
- **Adapter au flux.** Si l'exercice avance vite, creuser une refacto en profondeur ;
  s'il patine, guider vers 2-3 problèmes clés plutôt que de laisser bloquer.
