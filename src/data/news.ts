export type NewsItem = {
  id: number;
  title: string;
  date: string;
  category: string;
  content: string;
};

export const newsItems: NewsItem[] = [
  {
    id: 3,
    title: "年末年始の営業について",
    date: "2026-12-20",
    category: "お知らせ",
    content: "12月29日から1月3日まで休業いたします。",
  },
  {
    id: 2,
    title: "制作実績を追加しました",
    date: "2026-12-10",
    category: "実績",
    content: "コーポレートサイトの制作実績を1件追加しました。",
  },
  {
    id: 1,
    title: "ホームページを公開しました",
    date: "2026-12-01",
    category: "お知らせ",
    content: "あおぞら制作のホームページを公開しました。",
  },
];
