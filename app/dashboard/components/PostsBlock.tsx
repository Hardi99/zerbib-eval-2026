import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getPosts } from "@/lib/api";

export async function PostsBlock() {
  const posts = await getPosts();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Posts</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="max-h-[60vh] space-y-4 overflow-y-auto pr-1">
          {posts.map((post) => (
            <li key={post.id} className="space-y-1">
              <p className="text-sm font-medium capitalize">{post.title}</p>
              <p className="line-clamp-2 text-xs text-muted-foreground">
                {post.body}
              </p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
