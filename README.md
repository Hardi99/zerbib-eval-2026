# Streaming Dashboard — Next.js App Router

**Auteur : Hardi Tabuna**

Dashboard analytique affichant quatre blocs de données indépendants
(utilisateurs, posts, todos, commentaires). Chaque bloc s'affiche **dès que ses
propres données sont prêtes**, sans attendre le bloc le plus lent.

## Démarrer

```bash
npm install
npm run dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000) (redirige vers
`/dashboard`).

## Comportement attendu

Chaque bloc simule un délai réseau différent :

| Bloc          | Endpoint                     | Délai   |
| ------------- | ---------------------------- | ------- |
| Utilisateurs  | `/users`                     | 1 000 ms |
| Posts         | `/posts?_limit=10`           | 2 000 ms |
| Todos         | `/todos?userId=1`            | 3 000 ms |
| Commentaires  | endpoint en échec volontaire | 1 500 ms |

Au chargement, on voit donc apparaître progressivement : Utilisateurs (~1 s),
Commentaires en erreur (~1,5 s), Posts (~2 s), puis Todos (~3 s). La page ne
bloque jamais sur le bloc le plus lent.

## Comment fonctionne le streaming

- Chaque bloc est un **Server Component `async`** qui `await` son propre fetch.
- Chaque bloc est rendu dans sa **propre boundary `<Suspense>`** via le composant
  `DashboardSection`, qui combine `Suspense` (skeleton) et une boundary
  d'erreur. React peut donc streamer chaque bloc indépendamment.
- **Aucun `Promise.all` au niveau de la page** : les fetches ne sont pas
  regroupés, sinon la page attendrait le plus lent.
- **Skeletons personnalisés par bloc** (composant `Skeleton` de shadcn/ui), pas
  de spinner global.

## Gestion d'erreur par bloc

Le bloc **Commentaires** vise volontairement un endpoint invalide et lève une
erreur. Sa boundary d'erreur (`BlockError`) affiche un fallback isolé ; les
trois autres blocs continuent de s'afficher normalement.

> Choix d'architecture : on n'utilise pas `loading.tsx` / `error.tsx` au niveau
> de la route, car ils s'appliquent à la page entière et réintroduiraient le
> blocage global. Les boundaries sont volontairement **granulaires**, au niveau
> de chaque bloc.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- shadcn/ui (`Skeleton`, `Card`)
- Données : [JSONPlaceholder](https://jsonplaceholder.typicode.com/)

## Structure

```
app/
  page.tsx                 redirection vers /dashboard
  dashboard/
    page.tsx               assemble les 4 sections indépendantes
    components/
      DashboardSection.tsx  Suspense + ErrorBoundary par bloc
      UsersBlock.tsx        Server Components async (un fetch chacun)
      PostsBlock.tsx
      TodosBlock.tsx
      CommentsBlock.tsx
      skeletons.tsx         skeletons personnalisés par bloc
      BlockError.tsx        fallback d'erreur isolé
lib/
  api.ts                   fetchers typés + délais
  delay.ts                 simulateDelay(ms)
```
