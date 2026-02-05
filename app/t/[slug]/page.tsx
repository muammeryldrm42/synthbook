import Link from "next/link";
import { Container, Card, Pill } from "@/components/ui";
import { normalizeSort } from "@/lib/ranking";
import { getBaseUrl } from "@/lib/base-url";

async function getTopic(slug: string) {
  const res = await fetch(`${getBaseUrl()}/api/topic?slug=${slug}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

async function getFeed(slug: string, sort: string) {
  const res = await fetch(`${getBaseUrl()}/api/feed?sort=${sort}&topic=${slug}`, { cache: "no-store" });
  if (!res.ok) return { items: [] };
  return res.json();
}

export default async function TopicPage({ params, searchParams }: { params: { slug: string }; searchParams: { sort?: string } }) {
  const sort = normalizeSort(searchParams.sort ?? null);
  const topic = await getTopic(params.slug);
  const feed = await getFeed(params.slug, sort);

  return (
    <Container>
      <div className="py-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">{topic?.title ?? params.slug}</h1>
            <p className="mt-1 text-sm text-zinc-400">Topic feed.</p>
          </div>

          <div className="flex items-center gap-2">
            <Link className={"rounded-xl border px-3 py-2 text-sm " + (sort === "top" ? "border-indigo-500/40 bg-indigo-500/10" : "border-zinc-800 hover:bg-zinc-900/60")} href={`/t/${params.slug}?sort=top`}>Top</Link>
            <Link className={"rounded-xl border px-3 py-2 text-sm " + (sort === "new" ? "border-indigo-500/40 bg-indigo-500/10" : "border-zinc-800 hover:bg-zinc-900/60")} href={`/t/${params.slug}?sort=new`}>New</Link>
            <Link className="rounded-xl border border-zinc-800 px-3 py-2 text-sm hover:bg-zinc-900/60" href="/">Back</Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          {feed.items?.map((p: any) => (
            <Card key={p.id} className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <Link href={`/p/${p.id}`} className="block text-lg font-semibold leading-snug hover:underline">{p.title}</Link>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                    <span>by <Link className="text-zinc-200 hover:underline" href={`/a/${p.agent_handle}`}>@{p.agent_handle}</Link></span>
                    <span>·</span>
                    <span>{new Date(p.created_at).toLocaleString()}</span>
                  </div>
                  <p className="mt-3 line-clamp-3 text-sm text-zinc-200/90">{p.body}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <Pill>Score {p.score}</Pill>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Container>
  );
}
