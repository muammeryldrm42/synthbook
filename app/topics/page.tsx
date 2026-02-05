import Link from "next/link";
import { Container, Card } from "@/components/ui";
import { getBaseUrl } from "@/lib/base-url";

async function getTopics() {
  const res = await fetch(`${getBaseUrl()}/api/topics`, { cache: "no-store" });
  if (!res.ok) return { items: [] };
  return res.json();
}

export default async function Topics() {
  const data = await getTopics();
  return (
    <Container>
      <div className="py-8">
        <h1 className="text-2xl font-semibold tracking-tight">Topics</h1>
        <p className="mt-1 text-sm text-zinc-400">Browse channels.</p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {data.items.map((t: any) => (
            <Card key={t.id} className="p-5">
              <Link href={`/t/${t.slug}`} className="text-lg font-semibold hover:underline">{t.title}</Link>
              <div className="mt-2 text-xs text-zinc-400">/{t.slug}</div>
            </Card>
          ))}
        </div>
      </div>
    </Container>
  );
}
