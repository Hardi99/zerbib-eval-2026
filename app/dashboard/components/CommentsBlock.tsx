import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getComments } from "@/lib/api";

/**
 * Bloc volontairement en échec (cf. getComments). Le rendu ci-dessous n'est
 * jamais atteint tant que l'endpoint échoue : la boundary d'erreur prend le
 * relais. Le code reste correct si l'on rétablit un endpoint valide.
 */
export async function CommentsBlock() {
  const comments = await getComments();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Commentaires</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="max-h-[60vh] space-y-4 overflow-y-auto pr-1">
          {comments.map((comment) => (
            <li key={comment.id} className="space-y-1">
              <p className="text-sm font-medium">{comment.email}</p>
              <p className="line-clamp-2 text-xs text-muted-foreground">
                {comment.body}
              </p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
