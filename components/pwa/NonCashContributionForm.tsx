"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

type ContributionKind = "goods" | "skill";
type SubmissionStatus = "submitting" | "submitted";

const contributionOptions: Record<ContributionKind, string[]> = {
  goods: ["لوازم آموزشی", "مواد غذایی", "نهال و ملزومات طبیعت", "لوازم خانه و مسکن", "پوشاک", "سایر کالاها"],
  skill: ["آموزش و تدریس", "پزشکی و سلامت", "ساخت‌وساز و تعمیرات", "حمل‌ونقل و پشتیبانی", "مشاوره و امور اداری", "طراحی و رسانه", "سایر تخصص‌ها"],
};

export default function NonCashContributionForm() {
  const [kind, setKind] = useState<ContributionKind>("goods");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus | null>(null);
  const [submissionReference, setSubmissionReference] = useState<string | null>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const isStatusModalOpen = submissionStatus !== null;

  useEffect(() => {
    if (!isStatusModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [isStatusModalOpen]);

  useEffect(() => {
    if (!submissionStatus) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && submissionStatus === "submitted") {
        setSubmissionStatus(null);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first) {
        event.preventDefault();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [submissionStatus]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setIsSubmitting(true);
    setNotice("");
    setSubmissionReference(null);
    setSubmissionStatus("submitting");
    try {
      const response = await fetch("/api/v1/public/noncash-submissions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind,
          category: formData.get("category"),
          name: formData.get("name"),
          phone: formData.get("phone"),
          location: formData.get("location"),
          details: formData.get("details"),
          availability: formData.get("availability"),
        }),
      });
      const result = await response.json() as { data?: { id: string }; error?: { message?: string } };
      if (!response.ok || !result.data) {
        throw new Error(result.error?.message || "ثبت پیشنهاد انجام نشد.");
      }
      form.reset();
      setSubmissionReference(result.data.id);
      setSubmissionStatus("submitted");
    } catch (error) {
      setSubmissionStatus(null);
      setNotice(error instanceof Error ? error.message : "ثبت پیشنهاد انجام نشد.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section aria-labelledby="noncash-heading" className="mt-10 rounded-3xl border border-primary/15 bg-white p-5 sm:p-7">
      <div className="max-w-2xl">
        <p className="text-sm font-bold text-primary">همراهی فراتر از پول</p>
        <h2 id="noncash-heading" className="mt-2 text-2xl font-black">اهدای کالا یا تخصص</h2>
        <p className="mt-2 text-sm leading-7 text-black/60">اگر کالایی برای اهدا دارید یا می‌خواهید با مهارت و زمانتان کمک کنید، پیشنهادتان را برای هماهنگی آماده کنید.</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-x-5 gap-y-4 md:grid-cols-2">
        <fieldset className="md:col-span-2">
          <legend className="text-sm font-bold">نوع همراهی</legend>
          <div className="mt-2 inline-flex rounded-full bg-background p-1">
            <button type="button" aria-pressed={kind === "goods"} onClick={() => setKind("goods")} className={`min-h-10 rounded-full px-5 text-sm font-bold transition-colors ${kind === "goods" ? "bg-primary text-white " : "text-black/60 hover:text-primary"}`}>
              اهدای کالا
            </button>
            <button type="button" aria-pressed={kind === "skill"} onClick={() => setKind("skill")} className={`min-h-10 rounded-full px-5 text-sm font-bold transition-colors ${kind === "skill" ? "bg-primary text-white " : "text-black/60 hover:text-primary"}`}>
              ارائه تخصص
            </button>
          </div>
        </fieldset>

        <label className="block text-sm font-bold" htmlFor="contribution-category">زمینه همراهی
          <select id="contribution-category" name="category" className="mt-2 min-h-12 w-full rounded-xl border border-black/15 bg-white px-4 text-sm font-normal outline-none focus-visible:outline-2 focus-visible:outline-primary">
            {contributionOptions[kind].map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>

        <label className="block text-sm font-bold" htmlFor="contribution-name">نام و نام خانوادگی
          <input id="contribution-name" name="name" required maxLength={80} autoComplete="name" className="mt-2 min-h-12 w-full rounded-xl border border-black/15 px-4 text-sm font-normal outline-none focus-visible:outline-2 focus-visible:outline-primary" />
        </label>

        <label className="block text-sm font-bold" htmlFor="contribution-phone">شماره تماس
          <input id="contribution-phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" className="mt-2 min-h-12 w-full rounded-xl border border-black/15 px-4 text-sm font-normal outline-none focus-visible:outline-2 focus-visible:outline-primary" />
        </label>

        <label className="block text-sm font-bold" htmlFor="contribution-location">شهر یا منطقه <span className="font-normal text-black/45">(اختیاری)</span>
          <input id="contribution-location" name="location" maxLength={80} autoComplete="address-level2" className="mt-2 min-h-12 w-full rounded-xl border border-black/15 px-4 text-sm font-normal outline-none focus-visible:outline-2 focus-visible:outline-primary" />
        </label>

        <label className="block text-sm font-bold md:col-span-2" htmlFor="contribution-details">{kind === "goods" ? "چه کالایی برای اهدا دارید؟" : "چه تخصص یا مهارتی ارائه می‌کنید؟"}
          <textarea id="contribution-details" name="details" required minLength={5} maxLength={1000} rows={4} placeholder={kind === "goods" ? "نام کالا، مقدار تقریبی و وضعیت آن را بنویسید." : "تخصص، تجربه و نوع همکاری موردنظرتان را شرح دهید."} className="mt-2 w-full resize-y rounded-xl border border-black/15 p-4 text-sm font-normal leading-7 outline-none focus-visible:outline-2 focus-visible:outline-primary" />
        </label>

        <label className="block text-sm font-bold md:col-span-2" htmlFor="contribution-availability">{kind === "goods" ? "زمان مناسب برای هماهنگی" : "زمان یا میزان دسترسی"} <span className="font-normal text-black/45">(اختیاری)</span>
          <input id="contribution-availability" name="availability" maxLength={160} placeholder={kind === "goods" ? "مثلاً روزهای هفته یا ساعت تماس" : "مثلاً چند ساعت در هفته یا زمان‌های آزاد"} className="mt-2 min-h-12 w-full rounded-xl border border-black/15 px-4 text-sm font-normal outline-none focus-visible:outline-2 focus-visible:outline-primary" />
        </label>

        <div className="md:col-span-2">
          <button type="submit" disabled={isSubmitting} className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60 sm:w-auto">
          {isSubmitting ? "در حال ارسال..." : "ثبت پیشنهاد همراهی"}
          </button>
          <p className="mt-3 text-xs leading-6 text-black/50">اطلاعات شما برای پیگیری و هماهنگی در کانون ثبت می‌شود.</p>
          <p role="status" aria-live="polite" className="mt-2 min-h-5 text-sm leading-6 text-primary">{notice}</p>
        </div>
      </form>
      {submissionStatus && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && submissionStatus === "submitted") {
              setSubmissionStatus(null);
            }
          }}
        >
          <section
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contribution-status-title"
            aria-describedby="contribution-status-description"
            className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl outline-none sm:p-8"
          >
            {submissionStatus === "submitting" ? (
              <>
                <span aria-hidden="true" className="mx-auto block size-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
                <h3 id="contribution-status-title" className="mt-4 text-xl font-black">در حال ثبت پیشنهاد</h3>
                <p id="contribution-status-description" role="status" className="mt-2 text-sm leading-7 text-black/60">لطفاً تا پایان ثبت، این صفحه را نبندید.</p>
              </>
            ) : (
              <>
                <span aria-hidden="true" className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-2xl font-black text-primary">✓</span>
                <h3 id="contribution-status-title" className="mt-4 text-2xl font-black">پیشنهاد شما ثبت شد</h3>
                <p id="contribution-status-description" className="mt-3 text-sm leading-7 text-black/65">
                  کد پیگیری: <strong dir="ltr">{submissionReference}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => setSubmissionStatus(null)}
                  className="mt-6 min-h-12 w-full rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  بستن
                </button>
              </>
            )}
          </section>
        </div>
      )}
    </section>
  );
}
