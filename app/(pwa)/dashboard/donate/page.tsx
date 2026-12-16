"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import NonCashContributionForm from "@/components/pwa/NonCashContributionForm";
import { formatToman } from "@/lib/campaigns";
import { arePaymentsEnabled } from "@/lib/features";
import type { DonationCampaign } from "@/lib/pwa-donation-workgroups";

const donationAmounts = [100000, 250000, 500000, 1000000];
type DonationStage = "select" | "review";

export default function PwaDonatePage() {
  const [activities, setActivities] = useState<DonationCampaign[]>([]);
  const [loadError, setLoadError] = useState("");
  const [isLoadingActivities, setIsLoadingActivities] = useState(true);
  const [campaignIndex, setCampaignIndex] = useState(0);
  const [amount, setAmount] = useState(donationAmounts[1]);
  const [customAmount, setCustomAmount] = useState("");
  const [customSelected, setCustomSelected] = useState(false);
  const [showName, setShowName] = useState(false);
  const [donorName, setDonorName] = useState("");
  const [notice, setNotice] = useState("");
  const [submittedDonationReference, setSubmittedDonationReference] = useState<string | null>(null);
  const [stage, setStage] = useState<DonationStage>("select");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const idempotencyRef = useRef<{ fingerprint: string; key: string } | null>(null);
  const successDialogRef = useRef<HTMLElement>(null);
  const successCloseButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!submittedDonationReference) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    successCloseButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSubmittedDonationReference(null);
        return;
      }
      if (event.key !== "Tab" || !successDialogRef.current) return;

      const focusable = successDialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [submittedDonationReference]);

  useEffect(() => {
    if (!arePaymentsEnabled()) return;

    let active = true;
    fetch("/api/v1/public/activities", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json() as {
          data?: DonationCampaign[];
          error?: { message?: string };
        };
        if (!response.ok || !result.data) {
          throw new Error(result.error?.message || "دریافت کمپین‌ها انجام نشد.");
        }
        if (active) setActivities(result.data);
      })
      .catch((error: unknown) => {
        if (active) setLoadError(error instanceof Error ? error.message : "دریافت کمپین‌ها انجام نشد.");
      })
      .finally(() => {
        if (active) setIsLoadingActivities(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!arePaymentsEnabled()) {
    return (
      <main className="min-h-dvh bg-background px-4 pb-40 pt-6 sm:px-8 sm:pt-10">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-black sm:text-4xl">حمایت از یک کمپین</h1>
          <p role="status" className="mt-7 rounded-2xl bg-white p-6 text-sm leading-7 text-black/60">
            ثبت حمایت مالی و پرداخت در حال حاضر غیرفعال است.
          </p>
          <NonCashContributionForm />
        </div>
      </main>
    );
  }

  if (activities.length === 0) {
    return (
      <main className="min-h-dvh bg-background px-4 pb-40 pt-6 sm:px-8 sm:pt-10">
        <div className="mx-auto max-w-3xl">
          <header>
            <p className="text-sm font-bold text-primary">یک قدم برای همراهی</p>
            <h1 className="mt-2 text-3xl font-black sm:text-4xl">حمایت از یک کمپین</h1>
          </header>
          <p role={loadError ? "alert" : "status"} className="mt-7 rounded-2xl bg-white p-6 text-sm leading-7 text-black/60">
            {loadError || (isLoadingActivities
              ? "در حال دریافت فعالیت‌های منتشرشده…"
              : "در حال حاضر کمپین فعالی برای حمایت در دسترس نیست.")}
          </p>
          <NonCashContributionForm />
        </div>
      </main>
    );
  }
  const selectedCampaign = activities[campaignIndex];
  const progress = selectedCampaign.targetAmount > 0
    ? Math.min(100, Math.round((selectedCampaign.raisedAmount / selectedCampaign.targetAmount) * 100))
    : 0;
  const parsedCustomAmount = Number(customAmount);
  const selectedAmount = customSelected ? parsedCustomAmount : amount;

  function moveCampaign(direction: -1 | 1) {
    const campaignCount = activities.length;
    setCampaignIndex((current) => (current + direction + campaignCount) % campaignCount);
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
    if (showName && donorName.trim().length < 2) {
      setNotice("نام حامی را وارد کنید یا نمایش نام را خاموش کنید.");
      return;
    }
    setNotice("");
    setStage("review");
  }

  async function submitDonation() {
    setNotice("");
    setIsSubmitting(true);
    try {
      const body = {
        activityKind: selectedCampaign.kind,
        activitySlug: selectedCampaign.slug,
        amountToman: selectedAmount,
        donorName: showName ? donorName.trim() : null,
        isAnonymous: !showName,
        recurring: false,
      };
      const fingerprint = JSON.stringify(body);
      if (idempotencyRef.current?.fingerprint !== fingerprint) {
        idempotencyRef.current = { fingerprint, key: crypto.randomUUID() };
      }
      const response = await fetch("/api/v1/public/donations", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "idempotency-key": idempotencyRef.current.key,
        },
        body: fingerprint,
      });
      const result = await response.json() as {
        data?: { donationId: string };
        error?: { message?: string };
      };
      if (!response.ok) throw new Error(result.error?.message || "ثبت حمایت انجام نشد.");
      const donationReference = result.data?.donationId;
      if (!donationReference) throw new Error("پاسخ ثبت حمایت معتبر نیست.");
      idempotencyRef.current = null;
      setStage("select");
      setSubmittedDonationReference(donationReference);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "ثبت حمایت انجام نشد.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-dvh bg-background px-4 pb-40 pt-6 sm:px-8 sm:pb-32 sm:pt-10">
      <div className="mx-auto max-w-3xl">
        <header>
          <p className="text-sm font-bold text-primary">یک قدم برای همراهی</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">حمایت از یک کمپین</h1>
          <p className="mt-3 leading-7 text-black/60">کارگروه و کمپین موردنظرتان را انتخاب کنید، مبلغ را مشخص کنید و درباره نمایش نامتان تصمیم بگیرید.</p>
        </header>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <section aria-labelledby="workgroups-heading" className="rounded-2xl bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 id="workgroups-heading" className="text-lg font-black">حمایت از کمپین یا پویش</h2>
              <span className="shrink-0 text-xs text-black/45">{formatToman(activities.length)} مورد</span>
            </div>
            <p className="mt-2 text-sm text-black/55">فهرست از فعالیت‌های منتشرشده در پایگاه داده دریافت می‌شود.</p>
          </section>

          <section aria-roledescription="carousel" aria-label="کمپین‌ها و پویش‌های هموند">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-lg font-black">انتخاب کمپین یا پویش</h2>
              <div className="flex items-center gap-2">
                <button type="button" aria-label="کمپین قبلی" onClick={() => moveCampaign(-1)} disabled={activities.length < 2} className="touch-manipulation flex size-11 items-center justify-center rounded-full bg-white text-lg font-bold text-primary  disabled:opacity-40">‹</button>
                <span className="min-w-12 text-center text-xs text-black/55">{formatToman(campaignIndex + 1)} / {formatToman(activities.length)}</span>
                <button type="button" aria-label="کمپین بعدی" onClick={() => moveCampaign(1)} disabled={activities.length < 2} className="touch-manipulation flex size-11 items-center justify-center rounded-full bg-white text-lg font-bold text-primary  disabled:opacity-40">›</button>
              </div>
            </div>
            {selectedCampaign && (
              <article key={selectedCampaign.slug} onTouchStart={(event) => { touchStartX.current = event.touches[0].clientX; }} onTouchEnd={handleTouchEnd} className="overflow-hidden rounded-2xl bg-white " aria-live="polite">
                <div className="relative h-48 sm:h-60">
                  <Image src={selectedCampaign.image} alt={selectedCampaign.alt} fill unoptimized sizes="(max-width: 768px) 100vw, 768px" className="object-cover" priority />
                  <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-primary">{selectedCampaign.status}</span>
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div><p className="text-xs font-bold text-primary">{selectedCampaign.kind === "poyesh" ? "پویش" : "کمپین"} {formatToman(campaignIndex + 1)} از {formatToman(activities.length)}</p><h3 className="mt-1 text-xl font-black">{selectedCampaign.title}</h3></div>
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm leading-7 text-black/65">{selectedCampaign.description}</p>
                  {selectedCampaign.targetAmount > 0 && <div className="mt-5 flex justify-between gap-3 text-xs"><span>پیشرفت: {progress}٪</span><span>{formatToman(selectedCampaign.raisedAmount)} از {formatToman(selectedCampaign.targetAmount)} تومان</span></div>}
                </div>
              </article>
            )}
            <div className="mt-3 flex justify-center gap-2" aria-label="انتخاب کمپین">
              {activities.map((campaign, index) => <button key={`${campaign.kind}:${campaign.slug}`} type="button" aria-label={`رفتن به ${campaign.kind === "poyesh" ? "پویش" : "کمپین"} ${campaign.title}`} aria-pressed={index === campaignIndex} onClick={() => { setCampaignIndex(index); setNotice(""); }} className={`touch-manipulation flex h-11 w-11 items-center justify-center rounded-full transition-all ${index === campaignIndex ? "bg-primary/10" : "hover:bg-primary/5"}`}><span className={`h-2.5 rounded-full transition-all ${index === campaignIndex ? "w-7 bg-primary" : "w-2.5 bg-primary/25"}`} /></button>)}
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
              {selectedCampaign.targetAmount > 0 && <>
                <div className="mt-5 flex justify-between gap-3 text-xs"><span>پیشرفت: {progress}٪</span><span>{formatToman(selectedCampaign.raisedAmount)} از {formatToman(selectedCampaign.targetAmount)} تومان</span></div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/10" role="progressbar" aria-label="پیشرفت کمپین" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} /></div>
              </>}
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
          {showName && (
            <label htmlFor="donor-name" className="block rounded-2xl bg-white p-5 text-sm font-bold sm:p-6">
              نام حامی
              <input id="donor-name" value={donorName} onChange={(event) => setDonorName(event.target.value)} maxLength={100} className="mt-2 min-h-12 w-full rounded-xl border border-black/15 bg-background px-4 font-normal outline-none focus-visible:ring-2 focus-visible:ring-primary/40" />
            </label>
          )}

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
                <button type="button" onClick={submitDonation} disabled={isSubmitting} className="touch-manipulation min-h-14 rounded-full bg-white px-6 py-4 font-black text-primary transition hover:bg-white/90 disabled:opacity-60">{isSubmitting ? "در حال ذخیره..." : "ذخیره درخواست حمایت"}</button>
              </div>
            )}
            <p role="status" aria-live="polite" className="mt-3 min-h-5 text-xs leading-5 text-white/80">{notice}</p>
          </section>
        </form>
        <NonCashContributionForm />
      </div>
      {submittedDonationReference && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSubmittedDonationReference(null);
          }}
        >
          <section
            ref={successDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="donation-success-title"
            aria-describedby="donation-success-description"
            className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl sm:p-8"
          >
            <span aria-hidden="true" className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-2xl font-black text-primary">✓</span>
            <h2 id="donation-success-title" className="mt-4 text-2xl font-black">درخواست حمایت ثبت شد</h2>
            <p id="donation-success-description" className="mt-3 text-sm leading-7 text-black/65">
              کد پیگیری: <strong dir="ltr">{submittedDonationReference.slice(0, 8)}</strong>
              <br />
              پرداخت انجام نشده و مبلغی برداشت نشده است.
            </p>
            <button
              ref={successCloseButtonRef}
              type="button"
              onClick={() => setSubmittedDonationReference(null)}
              className="mt-6 min-h-12 w-full rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              بستن
            </button>
          </section>
        </div>
      )}
    </main>
  );
}
