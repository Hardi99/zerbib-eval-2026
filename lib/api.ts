import { simulateDelay } from "@/lib/delay";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export interface User {
  id: number;
  name: string;
  email: string;
  company: { name: string };
}

export interface Post {
  id: number;
  title: string;
  body: string;
}

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export interface Comment {
  id: number;
  name: string;
  email: string;
  body: string;
}

/**
 * Chaque fetcher attend SON propre délai puis interroge l'API.
 * `cache: "no-store"` garantit que le délai est rejoué à chaque requête
 * (sinon Next pourrait servir une réponse mémorisée et masquer le streaming).
 */

export async function getUsers(): Promise<User[]> {
  await simulateDelay(1000);
  const res = await fetch(`${BASE_URL}/users`, { cache: "no-store" });
  if (!res.ok) throw new Error("Échec du chargement des utilisateurs");
  return res.json();
}

export async function getPosts(): Promise<Post[]> {
  await simulateDelay(2000);
  const res = await fetch(`${BASE_URL}/posts?_limit=10`, { cache: "no-store" });
  if (!res.ok) throw new Error("Échec du chargement des posts");
  return res.json();
}

export async function getTodos(): Promise<Todo[]> {
  await simulateDelay(3000);
  const res = await fetch(`${BASE_URL}/todos?userId=1`, { cache: "no-store" });
  if (!res.ok) throw new Error("Échec du chargement des todos");
  return res.json();
}

/**
 * Bloc volontairement en échec (exigence du sujet).
 * On vise un endpoint inexistant : la réponse n'est pas `ok`, on lève donc une
 * erreur. Seule la boundary d'erreur de CommentsBlock est déclenchée, les trois
 * autres blocs continuent de s'afficher normalement.
 */
export async function getComments(): Promise<Comment[]> {
  await simulateDelay(1500);
  const res = await fetch(`${BASE_URL}/comments/endpoint-invalide?postId=1`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Échec du chargement des commentaires");
  return res.json();
}
