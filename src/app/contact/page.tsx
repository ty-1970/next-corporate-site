import type { Metadata } from "next"
import { ContactForm } from "@/components/ContactForm"

export const metadata: Metadata = {
  title: "お問い合わせ | あおぞら制作",
  description: "あおぞら制作へのお問い合わせフォームです。",
}

export default function ContactPage() {
  return (
    <div className="container">
      <h1>お問い合わせ</h1>
      <p>制作のご相談、見積もりのご依頼など、お気軽にご連絡ください。</p>
      <ContactForm />
    </div>
  )
}
