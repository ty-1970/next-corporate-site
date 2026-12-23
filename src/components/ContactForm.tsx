"use client"

import { useState } from "react"

type FormData = {
  name: string
  company: string
  email: string
  message: string
}

type Step = "input" | "confirm" | "done"

export function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    company: "",
    email: "",
    message: "",
  })
  const [step, setStep] = useState<Step>("input")
  const [error, setError] = useState("")

  function update(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleConfirm() {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("名前、メールアドレス、本文は必須です。")
      return
    }
    if (!form.email.includes("@")) {
      setError("メールアドレスの形式を確認してください。")
      return
    }
    setError("")
    setStep("confirm")
  }

  if (step === "done") {
    return (
      <div>
        <h2>送信が完了しました</h2>
        <p>お問い合わせありがとうございました。内容を確認のうえ、ご連絡いたします。</p>
      </div>
    )
  }

  if (step === "confirm") {
    return (
      <div>
        <h2>入力内容の確認</h2>
        <table className="company-table">
          <tbody>
            <tr><th>名前</th><td>{form.name}</td></tr>
            <tr><th>会社名</th><td>{form.company || "（未入力）"}</td></tr>
            <tr><th>メール</th><td>{form.email}</td></tr>
            <tr><th>本文</th><td>{form.message}</td></tr>
          </tbody>
        </table>
        <div className="form-actions">
          <button type="button" onClick={() => setStep("input")}>戻る</button>
          <button type="button" className="button" onClick={() => setStep("done")}>
            この内容で送信する
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        handleConfirm()
      }}
    >
      {error && <p className="form-error">{error}</p>}
      <label>
        名前（必須）
        <input value={form.name} onChange={(e) => update("name", e.target.value)} />
      </label>
      <label>
        会社名
        <input value={form.company} onChange={(e) => update("company", e.target.value)} />
      </label>
      <label>
        メールアドレス（必須）
        <input value={form.email} onChange={(e) => update("email", e.target.value)} />
      </label>
      <label>
        本文（必須）
        <textarea
          rows={6}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
        />
      </label>
      <button type="submit" className="button">確認する</button>
    </form>
  )
}
