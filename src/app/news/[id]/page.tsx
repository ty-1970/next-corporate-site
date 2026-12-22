import Link from "next/link";
import { notFound } from "next/navigation";
import { newsItems } from "@/data/news";

export function generateStaticParams() {
  return newsItems.map((item) => ({ id: String(item.id) }));
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = newsItems.find((news) => news.id === Number(id));

  if (!item) {
    notFound();
  }

  return (
    <main>
      <p>
        <time>{item.date}</time> {item.category}
      </p>
      <h1>{item.title}</h1>
      <p>{item.content}</p>
      <p>
        <Link href="/news">お知らせ一覧へ戻る</Link>
      </p>
    </main>
  );
}
