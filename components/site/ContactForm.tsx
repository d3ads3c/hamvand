"use client";

import { useState } from "react";

export default function ContactForm() {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);
    setMessage("");
    try {
      const response = await fetch("/api/v1/public/contact-messages", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          body: formData.get("message"),
        }),
      });
      const result = await response.json() as { data?: { id: string }; error?: { message?: string } };
      if (!response.ok || !result.data) {
        throw new Error(result.error?.message || "ارسال پیام انجام نشد.");
      }
      form.reset();
      setMessage(`پیام شما ثبت شد. کد پیگیری: ${result.data.id}`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "ارسال پیام انجام نشد.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 sm:p-8">
      <h2 className="text-2xl font-black">پیام برای هموند</h2>
      <p className="mt-2 text-sm leading-6 text-black/60">برای پرسش درباره برنامه‌ها، کمپین‌ها یا همکاری با ما در ارتباط باشید.</p>
      <label htmlFor="name" className="mt-6 block text-sm font-bold">نام</label>
      <input id="name" name="name" required autoComplete="name" className="mt-2 w-full rounded-xl border border-black/15 bg-background px-4 py-3 outline-none focus:border-primary" />
      <label htmlFor="email" className="mt-4 block text-sm font-bold">ایمیل</label>
      <input id="email" name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-xl border border-black/15 bg-background px-4 py-3 outline-none focus:border-primary" />
      <label htmlFor="subject" className="mt-4 block text-sm font-bold">موضوع <span className="font-normal text-black/45">(اختیاری)</span></label>
      <input id="subject" name="subject" maxLength={200} className="mt-2 w-full rounded-xl border border-black/15 bg-background px-4 py-3 outline-none focus:border-primary" />
      <label htmlFor="message" className="mt-4 block text-sm font-bold">متن پیام</label>
      <textarea id="message" name="message" required minLength={5} maxLength={5000} rows={5} className="mt-2 w-full resize-y rounded-xl border border-black/15 bg-background px-4 py-3 outline-none focus:border-primary" />
      <button type="submit" disabled={isSubmitting} className="mt-5 rounded-full bg-primary px-7 py-3 font-bold text-white disabled:opacity-60">{isSubmitting ? "در حال ارسال..." : "ارسال پیام"}</button>
      <p role="status" aria-live="polite" className="mt-4 min-h-6 text-sm leading-6 text-primary">{message}</p>
    </form>
  );
}