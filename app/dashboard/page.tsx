import { BlockError } from "./components/BlockError";
import { CommentsBlock } from "./components/CommentsBlock";
import { DashboardSection } from "./components/DashboardSection";
import { PostsBlock } from "./components/PostsBlock";
import {
  CommentsSkeleton,
  PostsSkeleton,
  TodosSkeleton,
  UsersSkeleton,
} from "./components/skeletons";
import { TodosBlock } from "./components/TodosBlock";
import { UsersBlock } from "./components/UsersBlock";

// Rendu dynamique : la page est streamée à chaque requête, jamais prérendue
// statiquement, pour que les délais et le streaming soient observables.
export const dynamic = "force-dynamic";

export default function DashboardPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Chaque bloc s&apos;affiche dès que ses propres données sont prêtes.
        </p>
      </header>

      <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Chaque section a sa propre boundary Suspense + erreur.
            Les fetches sont indépendants : aucun Promise.all au niveau page. */}
        <DashboardSection
          skeleton={<UsersSkeleton />}
          error={<BlockError title="Utilisateurs" />}
        >
          <UsersBlock />
        </DashboardSection>

        <DashboardSection
          skeleton={<PostsSkeleton />}
          error={<BlockError title="Posts" />}
        >
          <PostsBlock />
        </DashboardSection>

        <DashboardSection
          skeleton={<TodosSkeleton />}
          error={<BlockError title="Todos" />}
        >
          <TodosBlock />
        </DashboardSection>

        <DashboardSection
          skeleton={<CommentsSkeleton />}
          error={<BlockError title="Commentaires" />}
        >
          <CommentsBlock />
        </DashboardSection>
      </div>
    </main>
  );
}
