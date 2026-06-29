import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getTodos } from "@/lib/api";

export async function TodosBlock() {
  const todos = await getTodos();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Todos</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="max-h-[60vh] space-y-2 overflow-y-auto pr-1">
          {todos.map((todo) => (
            <li key={todo.id} className="flex items-center gap-3 text-sm">
              <span
                className={
                  todo.completed
                    ? "flex h-4 w-4 items-center justify-center rounded bg-foreground text-[10px] text-background"
                    : "h-4 w-4 rounded border border-muted-foreground/40"
                }
              >
                {todo.completed ? "✓" : ""}
              </span>
              <span
                className={
                  todo.completed
                    ? "text-muted-foreground line-through"
                    : undefined
                }
              >
                {todo.title}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
