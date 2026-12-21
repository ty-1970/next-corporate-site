import type { Metadata } from "next"
import Link from "next/link"
import "./globals.css"

export const metadata: Metadata = {
  title: "あおぞら制作 | Web制作会社",
  description: "あおぞら制作は、ホームページ制作と運用サポートを行うWeb制作会社です。",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>
        <header className="site-header">
          <Link href="/" className="logo">あおぞら制作</Link>
          <nav>
            <Link href="/about">会社概要</Link>
            <Link href="/services">サービス</Link>
            <Link href="/news">お知らせ</Link>
            <Link href="/contact">お問い合わせ</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <p>© あおぞら制作</p>
        </footer>
      </body>
    </html>
  )
}
