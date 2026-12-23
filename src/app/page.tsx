import mainVisual from "@/assets/main-visual.webp"
import Link from "next/link"

export default function Home() {
  return (
    <div className="container">
      <section className="hero"
        style={{
          backgroundImage: `linear-gradient(rgba(8, 47, 73, 0.45), rgba(8, 47, 73, 0.25)), url(${mainVisual.src})`,
        }}
      >
        <h1>伝わるホームページを、つくります。</h1>
        <p>
          あおぞら制作は、ホームページ制作と運用サポートを行うWeb制作会社です。
        </p>
        <Link href="/contact" className="button">お問い合わせはこちら</Link>
      </section>
      <section>
        <h2>サービス</h2>
        <p>ホームページ制作、WordPress構築、運用・保守サポートを行っています。</p>
        <Link href="/services">サービス一覧を見る</Link>
      </section>
      <section>
        <h2>お知らせ</h2>
        <p>最新のお知らせはお知らせページをご覧ください。</p>
        <Link href="/news">お知らせ一覧を見る</Link>
      </section>
    </div>
  )
}
