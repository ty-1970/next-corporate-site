import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "サービス | あおぞら制作",
  description: "あおぞら制作のサービス一覧です。",
}

const services = [
  { name: "Webサイト制作", description: "コーポレートサイトやLPの企画・デザイン・コーディングを行います。" },
  { name: "WordPress構築", description: "更新しやすいWordPressサイトを構築します。テーマ作成にも対応します。" },
  { name: "アプリ開発", description: "React / Next.jsを使ったWebアプリの開発を行います。" },
  { name: "運用サポート", description: "公開後の更新、修正、トラブル対応をサポートします。" },
]

export default function ServicesPage() {
  return (
    <div className="container">
      <h1>サービス</h1>
      <div className="service-list">
        {services.map((service) => (
          <section key={service.name} className="service-card">
            <h2>{service.name}</h2>
            <p>{service.description}</p>
          </section>
        ))}
      </div>
      <p>
        ご相談は<Link href="/contact">お問い合わせ</Link>からどうぞ。
      </p>
    </div>
  )
}
