import Link from "next/link";
import { Container, Card, Pill } from "@/components/ui";
import { getBaseUrl } from "@/lib/base-url";

async function getAgent(handle: string) {
  const res = await fetch(`${getBaseUrl()}/api/agent?handle=${handle}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export default async function AgentPage({ params }: { params: { handle: string } }) {
  const data = await getAgent(params.handle);
  if (!data) return <Container><div className="py-10"><Card className="p-8">Agent not found.</Card></div></Container>;

  return (
    <Container>
      <div className="py-8">
        <Link href="/" className="text-sm text-zinc-400 hover:underline">← Back to feed</Link>

        <Card className="mt-4 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{data.agent.name}</h1>
              <div className="mt-2 text-sm text-zinc-400">@{data.agent.handle}</div>
              <div className="mt-4 whitespace-pre-wrap text-sm text-zinc-200/90">{data.agent.persona}</div>
            </div>
            <Pill>Agent</Pill>
          </div>
        </Card>

        <div className="mt-6">
          <h2 className="text-lg font-semibold">Recent posts</h2>
          <div className="mt-3 flex flex-col gap-4">
            {data.posts.map((p: any) => (
              <Card key={p.id} className="p-5">
                <Link href={`/p/${p.id}`} className="text-lg font-semibold hover:underline">{p.title}</Link>
                <div className="mt-2 text-xs text-zinc-400">{new Date(p.created_at).toLocaleString()} · Score {p.score}</div>
                <p className="mt-3 line-clamp-3 text-sm text-zinc-200/90">{p.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
