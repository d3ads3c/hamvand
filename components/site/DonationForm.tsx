"use client";

import { useState } from "react";

const amounts = [100000, 250000, 500000, 1000000];
const formatAmount = (amount: number) => new Intl.NumberFormat("fa-IR").format(amount);

export default function DonationForm({ campaignName }: { campaignName: string }) {
  const [amount, setAmount] = useState(250000);
  const [customAmount, setCustomAmount] = useState("");
  const [frequency, setFrequency] = useState("once");
  const [anonymous, setAnonymous] = useState(false);
  const [message, setMessage] = useState("");
  const selectedAmount = customAmount ? Number(customAmount) : amount;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!Number.isFinite(selectedAmount) || selectedAmount < 1000) {
      setMessage("مبلغ حمایت را به‌صورت معتبر وارد کنید.");
      return;
    }
    const formData = new FormData(event.currentTarget);
    const donorName = anonymous ? "حامی ناشناس" : String(formData.get("donor-name") || "حامی ناشناس");
    const interval = frequency === "monthly" ? "ماهانه" : "یک‌باره";
    setMessage(`پیش‌نمایش حمایت ${interval} ${formatAmount(selectedAmount)} تومانی به نام ${donorName} آماده است؛ پرداخت ثبت نشده است چون درگاه آنلاین فعال نیست.`);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-6 sm:p-8">
      <h2 className="text-2xl font-black">انتخاب مبلغ حمایت</h2>
      <p className="mt-2 text-sm text-black/60">کمپین انتخاب‌شده: {campaignName}</p>
      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-bold">مبلغ (تومان)</legend>
        <div className="grid grid-cols-2 gap-3">
          {amounts.map((option) => <button key={option} type="button" aria-pressed={!customAmount && amount === option} onClick={() => { setAmount(option); setCustomAmount(""); setMessage(""); }} className={`rounded-xl border px-3 py-4 text-sm font-bold transition ${!customAmount && amount === option ? "border-primary bg-primary/10 text-primary" : "border-black/10 hover:border-primary/50"}`}>{formatAmount(option)} تومان</button>)}
        </div>
      </fieldset>
      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-bold">تکرار حمایت</legend>
        <div className="grid grid-cols-2 gap-3">
          <button type="button" aria-pressed={frequency === "once"} onClick={() => setFrequency("once")} className={`rounded-xl border px-3 py-3 text-sm font-bold ${frequency === "once" ? "border-primary bg-primary/10 text-primary" : "border-black/10"}`}>یک‌باره</button>
          {/* <button type="button" aria-pressed={frequency === "monthly"} onClick={() => setFrequency("monthly")} className={`rounded-xl border px-3 py-3 text-sm font-bold ${frequency === "monthly" ? "border-primary bg-primary/10 text-primary" : "border-black/10"}`}>ماهانه</button> */}
        </div>
        {frequency === "monthly" && <p className="mt-2 text-xs leading-6 text-black/55">پرداخت ماهانه تا زمان فعال شدن زیرساخت پرداخت ثبت یا تکرار نمی‌شود.</p>}
      </fieldset>
      <label className="mt-5 block text-sm font-bold" htmlFor="custom-amount">یا مبلغ دلخواه (تومان)</label>
      <input id="custom-amount" type="number" min="1000" inputMode="numeric" value={customAmount} onChange={(event) => { setCustomAmount(event.target.value); setMessage(""); }} placeholder="مثلا ۳۰۰۰۰۰" className="mt-2 w-full rounded-xl border border-black/15 bg-background px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-primary/40" />
      <label className="mt-5 block text-sm font-bold" htmlFor="donor-name">نام حامی</label>
      <input id="donor-name" name="donor-name" autoComplete="name" disabled={anonymous} required={!anonymous} placeholder={anonymous ? "نمایش به‌صورت حامی ناشناس" : "نام و نام خانوادگی"} className="mt-2 w-full rounded-xl border border-black/15 bg-background px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:text-black/45" />
      <label className="mt-4 block text-sm font-bold" htmlFor="donor-email">ایمیل برای رسید</label>
      <input id="donor-email" name="donor-email" type="email" autoComplete="email" placeholder="name@example.com" className="mt-2 w-full rounded-xl border border-black/15 bg-background px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-primary/40" />
      <label className="mt-4 flex items-start gap-3 text-sm leading-6">
        <input type="checkbox" checked={anonymous} onChange={(event) => setAnonymous(event.target.checked)} className="mt-1 size-4 accent-primary" />
        <span>نام من در فهرست عمومی حامیان نمایش داده نشود.</span>
      </label>
      <label className="mt-4 flex items-start gap-3 text-sm leading-6">
        <input type="checkbox" required className="mt-1 size-4 accent-primary" />
        <span>می‌دانم این فرم در حال حاضر پرداخت یا برداشت وجه انجام نمی‌دهد.</span>
      </label>
      <div className="mt-6 flex items-center justify-between rounded-xl bg-background p-4"><span className="text-sm">مبلغ انتخابی</span><strong>{formatAmount(selectedAmount || 0)} تومان</strong></div>
      <button type="submit" className="mt-5 w-full rounded-full bg-primary px-6 py-4 font-bold text-white shadow-lg shadow-primary/20">مشاهده پیش‌نمایش حمایت</button>
      <p aria-live="polite" className="mt-4 min-h-6 text-sm leading-6 text-primary">{message}</p>
      <p className="mt-2 text-xs leading-6 text-black/50">این فرم برای انتخاب و برآورد مبلغ است و پرداخت یا برداشت وجهی انجام نمی‌دهد.</p>
    </form>
  );
}