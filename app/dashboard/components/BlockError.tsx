import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/**
 * Fallback d'erreur affiché par la boundary d'un bloc.
 * Isolé : il remplace uniquement le bloc fautif, les autres restent visibles.
 */
export function BlockError({ title }: { title: string }) {
  return (
    <Card className="border-destructive/50">
      <CardHeader>
        <CardTitle className="text-destructive">{title}</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Une erreur est survenue lors du chargement de ce bloc. Les autres blocs
        ne sont pas affectés.
      </CardContent>
    </Card>
  );
}
