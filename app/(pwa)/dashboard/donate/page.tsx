"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import NonCashContributionForm from "@/components/pwa/NonCashContributionForm";
import { formatToman } from "@/lib/campaigns";
import { donationWorkgroups } from "@/lib/pwa-donation-workgroups";

const donationAmounts = [100000, 250000, 500000, 1000000];
type DonationStage = "select" | "review" | "complete";

export default function PwaDonatePage() {
  const [workgroupIndex, setWorkgroupIndex] = useState(0);
  const [campaignIndex, setCampaignIndex] = useState(0);
  const [amount, setAmount] = useState(donationAmounts[1]);
  const [customAmount, setCustomAmount] = useState("");
  const [customSelected, setCustomSelected] = useState(false);
  const [showName, setShowName] = useState(false);
  const [notice, setNotice] = useState("");
  const [stage, setStage] = useState<DonationStage>("select");
  const touchStartX = useRef<number | null>(null);
  const selectedWorkgroup = donationWorkgroups[workgroupIndex];
  const selectedCampaign = selectedWorkgroup.campaigns[campaignIndex];
  const progress = Math.min(100, Math.round((selectedCampaign.raisedAmount / selectedCampaign.targetAmount) * 100));
  const parsedCustomAmount = Number(customAmount);
  const selectedAmount = customSelected ? parsedCustomAmount : amount;

  function moveCampaign(direction: -1 | 1) {
    const campaignCount = selectedWorkgroup.campaigns.length;
    setCampaignIndex((current) => (current + direction + campaignCount) % campaignCount);
    setNotice("");
  }

  function selectWorkgroup(index: number) {
    setWorkgroupIndex(index);
    setCampaignIndex(0);
    setNotice("");
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLElement>) {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(distance) > 48) moveCampaign(distance > 0 ? -1 : 1);
    touchStartX.current = null;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!Number.isFinite(selectedAmount) || selectedAmount < 1000) {
      setNotice("مبلغ دلخواه باید حداقل ۱٬۰۰۰ تومان باشد.");
      return;
    }
    setNotice("");
    setStage("review");
  }

  function confirmSampleDonation() {
    setStage("complete");
  }

  function startAnotherDonation() {
    setStage("select");
    setNotice("");
  }

  return (
    <main className="min-h-dvh bg-background px-4 pb-40 pt-6 sm:px-8 sm:pb-32 sm:pt-10">
      <div className="mx-auto max-w-3xl">
        <header>
          <p className="text-sm font-bold text-primary">یک قدم برای همراهی</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">حمایت از یک کمپین</h1>
          <p className="mt-3 leading-7 text-black/60">کارگروه و کمپین موردنظرتان را انتخاب کنید، مبلغ را مشخص کنید و درباره نمایش نامتان تصمیم بگیرید.</p>
        </header>

        {stage === "complete" ? (
          <section aria-live="polite" className="mt-8 rounded-3xl bg-white p-7 text-center shadow-sm sm:p-10">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/10 text-3xl text-primary" aria-hidden="true">✓</div>
            <p className="mt-5 text-sm font-bold text-primary">نمونه با موفقیت ثبت شد</p>
            <h2 className="mt-2 text-2xl font-black">از همراهی شما سپاسگزاریم</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-black/60">این فقط یک نتیجه نمایشی در همین صفحه است؛ هیچ پرداختی انجام نشده و اطلاعاتی ذخیره نشده است.</p>
            <div className="mt-6 rounded-2xl bg-background p-5 text-right">
              <div className="flex items-start justify-between gap-4"><span className="text-sm text-black/55">کمپین</span><strong className="text-left">{selectedCampaign?.title}</strong></div>
              <div className="mt-4 flex items-center justify-between gap-4"><span className="text-sm text-black/55">مبلغ نمونه</span><strong>{formatToman(selectedAmount)} تومان</strong></div>
              <div className="mt-4 flex items-center justify-between gap-4"><span className="text-sm text-black/55">نمایش نام</span><strong>{showName ? "بله" : "خیر، ناشناس"}</strong></div>
            </div>
            <button type="button" onClick={startAnotherDonation} className="mt-6 w-full rounded-full bg-primary px-6 py-4 font-bold text-white shadow-lg shadow-primary/20">ثبت حمایت نمونه دیگر</button>
          </section>
        ) : (
        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <section aria-labelledby="workgroups-heading" className="rounded-2xl bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 id="workgroups-heading" className="text-lg font-black">انتخاب کارگروه</h2>
              <span className="shrink-0 text-xs text-black/45">۰۴ حوزه</span>
            </div>
            <div dir="rtl" className="-mx-5 mt-4 overflow-x-auto overscroll-x-contain px-5 pb-2 sm:-mx-6 sm:px-6">
            <div role="group" aria-label="کارگروه‌های پشتیبانی" className="flex snap-x snap-mandatory gap-2">
              {donationWorkgroups.map((workgroup, index) => (
                <button
                  key={workgroup.name}
                  type="button"
                  aria-pressed={index === workgroupIndex}
                  onClick={(event) => {
                    selectWorkgroup(index);
                    event.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                  }}
                  className={`touch-manipulation flex min-h-10 w-32 shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-full border px-3 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${index === workgroupIndex ? "border-primary bg-primary text-white shadow-md shadow-primary/20" : "border-black/10 bg-background text-black/70 hover:border-primary/50 hover:text-primary"}`}
                >
                  <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${index === workgroupIndex ? "bg-white" : "bg-primary/40"}`} />
                  {workgroup.name}
                </button>
              ))}
            </div>
            </div>
          </section>

          <section aria-roledescription="carousel" aria-label={`کمپین‌های ${selectedWorkgroup.name}`}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-lg font-black">انتخاب کمپین نمونه · {selectedWorkgroup.name}</h2>
              <div className="flex items-center gap-2">
                <button type="button" aria-label="کمپین قبلی" onClick={() => moveCampaign(-1)} disabled={selectedWorkgroup.campaigns.length < 2} className="touch-manipulation flex size-11 items-center justify-center rounded-full bg-white text-lg font-bold text-primary shadow-sm disabled:opacity-40">‹</button>
                <span className="min-w-12 text-center text-xs text-black/55">{formatToman(campaignIndex + 1)} / {formatToman(selectedWorkgroup.campaigns.length)}</span>
                <button type="button" aria-label="کمپین بعدی" onClick={() => moveCampaign(1)} disabled={selectedWorkgroup.campaigns.length < 2} className="touch-manipulation flex size-11 items-center justify-center rounded-full bg-white text-lg font-bold text-primary shadow-sm disabled:opacity-40">›</button>
              </div>
            </div>
            {selectedCampaign && (
              <article key={selectedCampaign.slug} onTouchStart={(event) => { touchStartX.current = event.touches[0].clientX; }} onTouchEnd={handleTouchEnd} className="overflow-hidden rounded-2xl bg-white shadow-sm" aria-live="polite">
                <div className="relative h-48 sm:h-60">
                  <Image src={selectedCampaign.image} alt={selectedCampaign.alt} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" priority />
                  <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-primary">{selectedCampaign.status}</span>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div><p className="text-xs font-bold text-primary">کمپین نمونه {formatToman(campaignIndex + 1)} از {formatToman(selectedWorkgroup.campaigns.length)}</p><h3 className="mt-1 text-xl font-black">{selectedCampaign.title}</h3></div>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm leading-7 text-black/65">{selectedCampaign.description}</p>
                  <div className="mt-5 flex justify-between gap-3 text-xs"><span>پیشرفت نمونه: {progress}٪</span><span>{formatToman(selectedCampaign.raisedAmount)} از {formatToman(selectedCampaign.targetAmount)} تومان</span></div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/10" role="progressbar" aria-label="پیشرفت نمونه کمپین" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} /></div>
                </div>
              </article>
            )}
            <div className="mt-3 flex justify-center gap-2" aria-label="انتخاب کمپین">
              {selectedWorkgroup.campaigns.map((campaign, index) => <button key={campaign.slug} type="button" aria-label={`رفتن به کمپین نمونه ${campaign.title}`} aria-pressed={index === campaignIndex} onClick={() => { setCampaignIndex(index); setNotice(""); }} className={`touch-manipulation flex h-11 w-11 items-center justify-center rounded-full transition-all ${index === campaignIndex ? "bg-primary/10" : "hover:bg-primary/5"}`}><span className={`h-2.5 rounded-full transition-all ${index === campaignIndex ? "w-7 bg-primary" : "w-2.5 bg-primary/25"}`} /></button>)}
            </div>
          </section>

          {selectedCampaign && (
            <section aria-label="خلاصه کمپین انتخاب‌شده" className="rounded-2xl bg-white p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-primary">درباره کمپین</p>
                  <h2 className="mt-1 text-lg font-black">{selectedCampaign.title}</h2>
                </div>
              </div>
              <p className="mt-3 line-clamp-3 text-sm leading-7 text-black/65">{selectedCampaign.detail}</p>
              <div className="mt-5 flex justify-between gap-3 text-xs"><span>پیشرفت نمونه: {progress}٪</span><span>{formatToman(selectedCampaign.raisedAmount)} از {formatToman(selectedCampaign.targetAmount)} تومان</span></div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/10" role="progressbar" aria-label="پیشرفت نمونه کمپین" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} /></div>
              <p className="mt-3 text-[11px] leading-5 text-black/45">آمار پیشرفت نمونه است و به اطلاعات پرداخت واقعی متصل نیست.</p>
            </section>
          )}

          <fieldset className="rounded-2xl bg-white p-5 sm:p-6">
            <legend className="px-1 text-lg font-black">مبلغ حمایت</legend>
            <p className="mb-4 text-xs text-black/55">مبلغ دلخواه را انتخاب کنید (تومان)</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {donationAmounts.map((option) => (
                <button key={option} type="button" aria-pressed={!customSelected && amount === option} onClick={() => { setAmount(option); setCustomAmount(""); setCustomSelected(false); setNotice(""); }} className={`touch-manipulation min-h-14 rounded-xl border px-2 py-4 text-sm font-bold transition ${!customSelected && amount === option ? "border-primary bg-primary text-white shadow-md shadow-primary/20" : "border-black/10 bg-background hover:border-primary/50"}`}>
                  {formatToman(option)} <span className="mt-1 block text-[10px] font-normal">تومان</span>
                </button>
              ))}
            </div>
            <button type="button" aria-pressed={customSelected} onClick={() => { setCustomSelected(true); setNotice(""); }} className={`touch-manipulation mt-4 min-h-12 w-full rounded-xl border px-4 py-3 text-sm font-bold transition ${customSelected ? "border-primary bg-primary text-white" : "border-black/10 bg-background hover:border-primary/50"}`}>
              مبلغ دلخواه
            </button>
            <label htmlFor="custom-amount" className="sr-only">مبلغ دلخواه به تومان</label>
            <input id="custom-amount" type="number" min="1000" step="1000" inputMode="numeric" value={customAmount} onFocus={() => setCustomSelected(true)} onChange={(event) => { setCustomAmount(event.target.value); setCustomSelected(true); setNotice(""); }} placeholder="مبلغ دلخواه به تومان" className={`mt-2 w-full rounded-xl border px-4 py-3 outline-none focus:border-primary ${customSelected ? "border-primary bg-white" : "border-black/10 bg-background"}`} />
            <p className="mt-2 text-xs text-black/50">حداقل مبلغ: ۱٬۰۰۰ تومان</p>
          </fieldset>

          <section className="flex items-center justify-between gap-4 rounded-2xl bg-white p-5 sm:p-6">
            <div>
              <h2 className="font-black">نمایش نام در فهرست حامیان</h2>
              <p className="mt-1 text-xs leading-5 text-black/55">{showName ? "نام شما در فهرست عمومی نمایش داده می‌شود." : "حمایت شما به‌صورت ناشناس نمایش داده می‌شود."}</p>
            </div>
            <button type="button" role="switch" aria-checked={showName} aria-label="نمایش نام من در فهرست حامیان" onClick={() => setShowName((current) => !current)} className={`touch-manipulation relative h-11 w-16 shrink-0 rounded-full p-1 transition ${showName ? "bg-primary" : "bg-black/20"}`}>
              <span className={`absolute top-1 size-9 rounded-full bg-white shadow transition-all ${showName ? "right-1" : "right-6"}`} />
            </button>
          </section>

          <section className="rounded-2xl bg-primary p-5 text-white sm:p-6">
            <p className="text-sm text-white/75">خلاصه انتخاب شما</p>
            <div className="mt-3 flex items-start justify-between gap-4">
              <div><p className="font-bold">{selectedCampaign?.title}</p><p className="mt-1 text-xs text-white/75">{showName ? "با نمایش نام" : "حمایت ناشناس"}</p></div>
              <p className="shrink-0 text-lg font-black">{formatToman(selectedAmount || 0)} <span className="text-xs font-normal">تومان</span></p>
            </div>
            {stage === "select" ? (
              <button type="submit" disabled={!selectedCampaign} className="touch-manipulation mt-5 min-h-14 w-full rounded-full bg-white px-6 py-4 font-black text-primary transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50">ادامه حمایت</button>
            ) : (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button type="button" onClick={() => setStage("select")} className="touch-manipulation min-h-14 rounded-full border border-white/40 px-6 py-4 font-bold text-white transition hover:bg-white/10">ویرایش انتخاب</button>
                <button type="button" onClick={confirmSampleDonation} className="touch-manipulation min-h-14 rounded-full bg-white px-6 py-4 font-black text-primary transition hover:bg-white/90">تایید نمونه</button>
              </div>
            )}
            <p aria-live="polite" className="mt-3 min-h-5 text-xs leading-5 text-white/80">{notice || "درگاه پرداخت به اپلیکیشن متصل نشده است؛ این مرحله هنوز وجهی دریافت نمی‌کند."}</p>
          </section>
        </form>
        )}
        <NonCashContributionForm />
      </div>
    </main>
  );
}
