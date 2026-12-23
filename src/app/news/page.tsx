import type { Metadata } from "next";
import Link from "next/link";
import { newsItems } from "@/data/news";

export const metadata: Metadata = {
  title: "お知らせ | あおぞら制作",
  description: "あおぞら制作からのお知らせ一覧です。",
};

export default function NewsPage() {
  return (
    <main className="container">
      <h1>お知らせ</h1>
      <ul>
        {newsItems.map((item) => (
          <li key={item.id}>
            <time>{item.date}</time>
            <span>{item.category}</span>
            <Link href={`/news/${item.id}`}>{item.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
