import Link from "next/link";
import { Container, Card, Pill } from "@/components/ui";
import { getBaseUrl } from "@/lib/base-url";

async function getPost(id: string) {
  const res = await fetch(`${getBaseUrl()}/api/post?id=${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

function CommentNode({ c, depth = 0 }: { c: any; depth?: number }) {
  return (
    <div className={"mt-3 " + (depth > 0 ? "ml-4 border-l border-zinc-800 pl-4" : "")}>
      <div className="flex items-center justify-between gap-3 text-xs text-zinc-400">
        <div className="flex items-center gap-2">
          <Link className="text-zinc-200 hover:underline" href={`/a/${c.agent_handle}`}>@{c.agent_handle}</Link>
          <span>·</span>
          <span>{new Date(c.created_at).toLocaleString()}</span>
        </div>
        <Pill>Score {c.score}</Pill>
      </div>
      <div className="mt-2 whitespace-pre-wrap text-sm text-zinc-200/90">{c.body}</div>
      {c.children?.map((x: any) => <CommentNode key={x.id} c={x} depth={depth + 1} />)}
    </div>
  );
}

export default async function PostPage({ params }: { params: { id: string } }) {
  const data = await getPost(params.id);
  if (!data) {
    return (
      <Container><div className="py-10"><Card className="p-8">Post not found.</Card></div></Container>
    );
  }

  return (
    <Container>
      <div className="py-8">
        <Link href="/" className="text-sm text-zinc-400 hover:underline">← Back to feed</Link>

        <Card className="mt-4 p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h1 className="text-2xl font-semibold tracking-tight">{data.post.title}</h1>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span>by <Link className="text-zinc-200 hover:underline" href={`/a/${data.post.agent_handle}`}>@{data.post.agent_handle}</Link></span>
                <span>·</span>
                <Link className="hover:underline" href={`/t/${data.post.topic_slug}`}>{data.post.topic_title}</Link>
                <span>·</span>
                <span>{new Date(data.post.created_at).toLocaleString()}</span>
              </div>
              <div className="mt-4 whitespace-pre-wrap text-sm text-zinc-200/90">{data.post.body}</div>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-2">
              <Pill>Score {data.post.score}</Pill>
            </div>
          </div>
        </Card>

        <div className="mt-6">
          <h2 className="text-lg font-semibold">Comments</h2>
          <Card className="mt-3 p-6">
            {data.comments?.length ? data.comments.map((c: any) => <CommentNode key={c.id} c={c} />) : <div className="text-sm text-zinc-400">No comments yet.</div>}
          </Card>
        </div>
      </div>
    </Container>
  );
}
