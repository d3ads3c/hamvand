"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Award01Icon, Calendar01Icon, IdIcon, MoneyBag02Icon, PrinterIcon, TreeIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { communityMissions } from "@/lib/community";

const communityStorageKey = "hamvand-demo-community";
const memberNameStorageKey = "hamvand-demo-member-name";

type CertificateStatus = "checking" | "valid" | "invalid";

const printStyles = `
@media print {
  @page { size: A4 landscape; margin: 0; }
  html, body { background: #fff !important; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .certificate-page { background: #fff !important; padding: 0 !important; }
  .certificate-controls { display: none !important; }
  .certificate-sheet { width: 297mm !important; height: 210mm !important; max-width: none !important; min-height: 0 !important; aspect-ratio: auto !important; box-shadow: none !important; }
}
`;

function Corner({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className={`pointer-events-none absolute size-8 text-primary sm:size-12 ${className}`} fill="none">
      <path d="M2 46V2h44" stroke="currentColor" strokeWidth="2" />
      <path d="M10 46V10h36" stroke="currentColor" strokeOpacity=".35" strokeWidth="1" />
      <rect x="12.5" y="12.5" width="7" height="7" transform="rotate(45 16 16)" fill="currentColor" />
    </svg>
  );
}

function Seal() {
  return (
    <div className="relative flex size-15 shrink-0 items-center justify-center text-primary sm:size-20 mt-3" aria-hidden="true">
      <svg viewBox="0 0 96 96" className="absolute inset-0 size-full" fill="none">
        <circle cx="48" cy="48" r="46" stroke="currentColor" strokeOpacity=".35" strokeDasharray="2 4" strokeWidth="2" />
        <circle cx="48" cy="48" r="39" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="48" cy="48" r="33" fill="currentColor" fillOpacity=".06" stroke="currentColor" strokeOpacity=".4" />
      </svg>
      <HugeiconsIcon icon={Award01Icon} size={34} strokeWidth={1.5} />
    </div>
  );
}

function Meta({ icon, label, children, dir }: { icon: typeof IdIcon; label: string; children: React.ReactNode; dir?: "ltr" | "rtl" }) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-1.5 px-3 text-center">
      <HugeiconsIcon icon={icon} size={18} className="text-primary" />
      <p className="text-[11px] text-black/50">{label}</p>
      <p dir={dir} className="max-w-full break-words text-sm font-bold text-black/85">{children}</p>
    </div>
  );
}

export default function CertificateView({ activityId }: { activityId: string }) {
  const [status, setStatus] = useState<CertificateStatus>("checking");
  const [issuedDate, setIssuedDate] = useState("");
  const [memberName, setMemberName] = useState("نیما نیک عمل");
  const [serial, setSerial] = useState("");
  const activity = communityMissions.find((mission) => mission.id === activityId);

  useEffect(() => {
    let isCompleted = false;
    try {
      const rawData = window.localStorage.getItem(communityStorageKey);
      const parsed = rawData ? JSON.parse(rawData) as { completedMissions?: unknown } : null;
      isCompleted = Array.isArray(parsed?.completedMissions) && parsed.completedMissions.includes(activityId);
    } catch {
      isCompleted = false;
    }

    setStatus(activity && isCompleted ? "valid" : "invalid");
    if (activity && isCompleted) {
      const issueDateKey = `hamvand-demo-certificate-date-${activityId}`;
      let issueDate: Date;
      try {
        const savedDate = window.localStorage.getItem(issueDateKey);
        issueDate = savedDate ? new Date(savedDate) : new Date();
        if (!savedDate) window.localStorage.setItem(issueDateKey, issueDate.toISOString());
      } catch {
        issueDate = new Date();
      }
      setIssuedDate(new Intl.DateTimeFormat("fa-IR", { dateStyle: "long" }).format(issueDate));
      setSerial(`HMD-${issueDate.getFullYear()}-${activityId.toUpperCase()}`);
      try {
        setMemberName(window.localStorage.getItem(memberNameStorageKey) || "نیما نیک عمل");
      } catch {
        setMemberName("نیمانیک عمل");
      }
    }
  }, [activity, activityId]);

  function updateMemberName(value: string) {
    const nextName = value.slice(0, 60);
    setMemberName(nextName);
    try {
      window.localStorage.setItem(memberNameStorageKey, nextName);
    } catch {
      // The edited name stays visible for this session when storage is unavailable.
    }
  }

  const contribution = activity?.contributionAmount ?? 0;
  const formatToman = (amount: number) => `${new Intl.NumberFormat("fa-IR").format(amount)} تومان`;

  return (
    <main className="certificate-page flex min-h-dvh w-full flex-col items-center bg-neutral-100 px-3 py-6 sm:px-8 sm:py-10">
      <style>{printStyles}</style>

      <div className="certificate-controls mb-5 flex w-full max-w-5xl items-center justify-between gap-3">
        <Link href="/dashboard/community" className="rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-bold text-black/65 transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">بازگشت به باشگاه</Link>
        {status === "valid" && (
          <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            <HugeiconsIcon icon={PrinterIcon} size={16} />
            چاپ / ذخیره PDF
          </button>
        )}
      </div>

      {status === "checking" ? (
        <p role="status" className="mt-24 text-sm text-black/50">در حال بررسی گواهی…</p>
      ) : status === "invalid" ? (
        <section className="mt-10 w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5 sm:p-10">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-amber-50 text-xl font-black text-amber-700" aria-hidden="true">!</span>
          <h1 className="mt-5 text-xl font-black">گواهی در دسترس نیست</h1>
          <p className="mt-3 text-sm leading-7 text-black/60">این فعالیت هنوز در این مرورگر تکمیل نشده یا شناسه گواهی معتبر نیست. پس از تکمیل یک مأموریت، گواهی آن از باشگاه همراهان در دسترس خواهد بود.</p>
          <Link href="/dashboard/community" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-bold text-white transition-colors hover:bg-primary/90">رفتن به مأموریت‌ها</Link>
        </section>
      ) : (
        <article className="certificate-sheet relative w-full max-w-5xl overflow-hidden bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)] ring-1 ring-black/5 sm:aspect-[297/210]">
          {/* Frame */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-2 border-2 border-primary sm:inset-3" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-3.5 border border-primary/30 sm:inset-5" />
          <Corner className="left-2 top-2 sm:left-3 sm:top-3" />
          <Corner className="right-2 top-2 -scale-x-100 sm:right-3 sm:top-3" />
          <Corner className="bottom-2 left-2 -scale-y-100 sm:bottom-3 sm:left-3" />
          <Corner className="bottom-2 right-2 -scale-100 sm:bottom-3 sm:right-3" />

          {/* Watermark */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center text-primary/[0.045]">
            <HugeiconsIcon icon={TreeIcon} size={380} strokeWidth={1} />
          </div>

          <div className="relative flex h-full min-h-176 flex-col items-center px-7 pb-9 pt-12 text-center sm:min-h-0 sm:px-20 sm:pb-10 sm:pt-12">
            {/* Header */}
            <header>
              <p className="text-sm font-bold text-primary sm:text-base">کانون همیاری و نیکوکاری هموند</p>
              <div className="mx-auto mt-3 flex items-center justify-center gap-3" aria-hidden="true">
                <span className="h-px w-12 bg-primary/30 sm:w-20" />
                <span className="size-1.5 rotate-45 bg-primary" />
                <span className="h-px w-12 bg-primary/30 sm:w-20" />
              </div>
              <h1 className="mt-5 text-3xl font-black leading-tight text-black/90 sm:text-5xl">{activity?.certificateTitle}</h1>
              <p className="mt-2 text-sm text-black/50 sm:text-base">گواهی دیجیتال همراهی</p>
            </header>

            {/* Recipient — the focal point */}
            <section className="mt-7 w-full max-w-2xl sm:mt-8">
              <p className="text-sm text-black/55">این گواهی صادر می‌شود برای</p>
              <input
                aria-label="نام دریافت‌کننده گواهی"
                value={memberName}
                onChange={(event) => updateMemberName(event.target.value)}
                className="mt-2 w-full border-b border-primary/30 bg-transparent pb-2 text-center text-3xl font-black text-primary outline-none transition-colors hover:border-primary/60 focus-visible:border-primary sm:text-5xl print:border-primary/30"
              />
              <p className="certificate-controls mt-1.5 text-[11px] text-black/40">برای ویرایش نام، روی آن بزنید.</p>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-black/70 sm:text-base sm:leading-9">
                به پاس همراهی در فعالیت
                <span className="mx-1 font-black text-black/90">«{activity?.title}»</span>
                و برداشتن گامی برای ساختن آینده‌ای مهربان‌تر.
              </p>
            </section>

            {/* Details */}
            <section aria-label="جزئیات گواهی" className="mt-auto w-full max-w-4xl pt-8">
              <div className="grid grid-cols-2 gap-y-5 border-y border-black/10 py-5 sm:grid-cols-4 sm:divide-x sm:divide-x-reverse sm:divide-black/10">
                <Meta icon={IdIcon} label="شماره گواهی" dir="ltr">HMD-5421458</Meta>
                <Meta icon={Calendar01Icon} label="تاریخ صدور">{issuedDate}</Meta>
                <Meta icon={TreeIcon} label="پویش / فعالیت">{activity?.campaignTitle}</Meta>
                <Meta icon={MoneyBag02Icon} label="مبلغ همراهی ثبت‌شده">{contribution > 0 ? formatToman(contribution) : "مشارکت غیرمالی"}</Meta>
              </div>
            </section>

            {/* Footer */}
            <footer className="flex w-full max-w-4xl items-end justify-between gap-4 text-right">
              <div>
                <p className="text-[11px] text-black/45">صادرکننده گواهی</p>
                <p className="mt-1 text-xs font-black sm:text-sm">کانون همیاری و نیکوکاری هموند</p>
                <p className="mt-0.5 text-[10px] text-black/45">واحد همراهان و مشارکت اجتماعی</p>
              </div>
              <Seal  />
              <div className="flex flex-col items-center">
                <svg aria-label="امضای نمایشی هموند" role="img" viewBox="0 0 150 48" className="h-9 w-28 text-primary sm:h-11 sm:w-36" fill="none">
                  <path d="M8 34c13-3 14-19 19-18 5 1-5 20 1 20 5 0 10-18 14-18 3 0-3 13 1 14 5 1 12-17 16-15 3 2-6 17-1 18 5 0 10-12 14-12 3 0-1 9 3 10 4 1 10-10 14-9 4 0-1 10 4 10 6 0 10-11 17-12 4 0 6 5 10 5 5 0 8-5 16-6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="mt-1 w-full border-t border-black/15 pt-1 text-center text-[10px] text-black/45">امضای دیجیتال هموند</span>
              </div>
            </footer>
          </div>
        </article>
      )}
    </main>
  );
}