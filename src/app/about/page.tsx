import Image from "next/image"
import president from "@/assets/president.webp"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "会社概要 | あおぞら制作",
  description: "あおぞら制作の会社概要です。",
}

export default function AboutPage() {
  return (
    <div className="container">
      <h1>会社概要</h1>
      <p>
        あおぞら制作は、ホームページ制作と運用サポートを行うWeb制作会社です。
        伝わるデザインと、更新しやすい仕組みづくりを大切にしています。
      </p>
      <table className="company-table">
        <tbody>
          <tr><th>会社名</th><td>あおぞら制作</td></tr>
          <tr><th>所在地</th><td>東京都千代田区</td></tr>
          <tr><th>設立</th><td>2020年4月</td></tr>
          <tr><th>事業内容</th><td>Webサイト制作、WordPress構築、運用サポート</td></tr>
        </tbody>
      </table>
      <h2>代表メッセージ</h2>
      <div className="president">
        <Image src={president} alt="代表取締役" width={320} />
        <p>代表取締役　青空 太郎</p>
      </div>
      <p>
        ホームページは、作って終わりではありません。公開したあとも育てていけるよう、
        制作から運用まで伴走します。
      </p>
    </div>
  )
}
