# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> Note : ce dépôt est un **devoir scolaire** (Ynov, rendu `@ynovzelab`). Le code n'est pas
> encore initialisé — il n'existe pour l'instant que le sujet. Les sections « Commandes » sont
> donc des conventions Next.js standard à confirmer une fois le projet `package.json` créé.

## Objectif du devoir

Construire un **dashboard analytique en streaming** avec le App Router de Next.js. La page
`/dashboard` affiche 4 blocs de données indépendants. Le but pédagogique central : **chaque bloc
doit s'afficher dès que ses propres données sont prêtes, sans jamais attendre le bloc le plus lent.**

Cible de rendu progressif : premier bloc à ~1 s, dernier à ~3 s.

## Contraintes techniques NON NÉGOCIABLES

Ce sont les règles d'évaluation du devoir — toute violation casse l'objectif pédagogique :

- **App Router uniquement** (répertoire `/app`). Pas de Pages Router.
- **Aucun `"use client"`** sur les composants qui chargent des données.
- **Aucun `useEffect` / `fetch` côté client** pour les données principales — tout fetch se fait
  dans des Server Components.
- **`<Suspense>` avec de vraies boundaries granulaires** : une boundary par bloc, pas une seule
  englobant toute la page.
- **Skeleton loaders personnalisés par bloc** (style shadcn), jamais un spinner global unique.
- **Fetches indépendants** : surtout pas de `Promise.all` global au niveau de la page — ce serait
  l'anti-pattern exact que le devoir cherche à éviter (il re-bloquerait tout sur le plus lent).
- **Gestion d'erreur par bloc** : chaque bloc a sa propre frontière d'erreur (cf. `error.tsx` /
  error boundaries Next.js). `CommentsBlock` doit échouer **volontairement** ; les 3 autres blocs
  doivent continuer à fonctionner normalement.
- **Pas de `localStorage`.**

## Architecture des 4 blocs

Chaque bloc est son propre Server Component, dans sa propre `<Suspense>`, avec son propre skeleton :

| Bloc            | Endpoint                  | Délai simulé |
|-----------------|---------------------------|--------------|
| `UsersBlock`    | `/users`                  | 1 000 ms     |
| `PostsBlock`    | `/posts` (10 premiers)    | 2 000 ms     |
| `TodosBlock`    | `/todos?userId=1`         | 3 000 ms     |
| `CommentsBlock` | `/comments?postId=1`      | 1 500 ms (à faire échouer) |

- **API backend** : `https://jsonplaceholder.typicode.com/` (ou équivalent).
- Le délai réseau de chaque fetch doit être simulé par **la fonction fournie dans le sujet, à ne
  pas modifier**. (Récupérer cette fonction auprès de l'énoncé si elle n'est pas encore dans le code.)
- Le streaming repose sur le fait que chaque bloc soit `await` **dans son propre composant** rendu
  sous sa propre boundary `<Suspense fallback={<XxxSkeleton />}>`, et non au niveau de la page.

## Commandes (à confirmer après scaffolding)

Le projet n'a pas encore de `package.json`. Une fois initialisé (`create-next-app`) :

```bash
npm run dev      # serveur de dev (http://localhost:3000)
npm run build    # build de production
npm run start    # servir le build
npm run lint     # ESLint
```

## Règles de travail

- **AUCUN marqueur IA** dans le code, les commits ou le README (exigence du devoir). Ne pas ajouter
  de mention « Generated with Claude » ni de `Co-Authored-By` dans les commits de ce dépôt.
- Travailler en **pair programming**.
- Viser une **bonne note tout en gardant le code simple** — éviter la sur-ingénierie.
- Le **README** doit contenir le **nom et prénom de l'élève**.
- Mettre CLAUDE.md dansle futur .gitignore
- Toujours être en mode ultrathink et solliciter les skills appropriés
- Self Consistency (Proposer plusieurs pistes de résolution d'un problème ou d'un choix de techno et les évaluer)

## Livrable

- Dépôt GitHub partagé avec `@ynovzelab`.
- À rendre avant le **30 juin 2026, 23h59**.
