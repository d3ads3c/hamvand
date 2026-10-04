"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { communityMissions } from "@/lib/community";

const communityStorageKey = "hamvand-demo-community";
const numberFa = (value: number) => new Intl.NumberFormat("fa-IR").format(value);

export default function MyCertificates() {
  const [isReady, setIsReady] = useState(false);
  const [completedMissionIds, setCompletedMissionIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const rawData = window.localStorage.getItem(communityStorageKey);
      const parsed = rawData ? JSON.parse(rawData) as { completedMissions?: unknown } : null;
      setCompletedMissionIds(Array.isArray(parsed?.completedMissions)
        ? parsed.completedMissions.filter((id): id is string => typeof id === "string")
        : []);
    } catch {
      setCompletedMissionIds([]);
    }
    setIsReady(true);
  }, []);

  const certificates = communityMissions.filter((mission) => completedMissionIds.includes(mission.id));

  return (
    <main className="min-h-dvh bg-background px-4 pb-32 pt-6 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-5xl">
        <header className="member-enter flex flex-wrap items-end justify-between gap-4 rounded-3xl border border-black/5 bg-white p-5 sm:p-7">
          <div>
            <p className="text-sm font-bold text-primary">دستاوردهای همراهی</p>
            <h1 className="mt-2 text-3xl font-black sm:text-4xl">گواهی‌های من</h1>
            <p className="mt-2 text-sm leading-6 text-black/55">یادگاری دیجیتال از قدم‌هایی که برای ساختن اثر خوب برداشته‌اید.</p>
          </div>
          <Link href="/dashboard/subscription" className="text-sm font-bold text-primary">پروفایل من ←</Link>
        </header>

        {!isReady ? (
          <p role="status" className="mt-8 text-sm text-black/45">در حال بارگذاری گواهی‌ها…</p>
        ) : certificates.length ? (
          <section aria-label="گواهی‌های صادرشده" className="mt-6 grid gap-4 sm:grid-cols-2">
            {certificates.map((certificate, index) => (
              <article key={certificate.id} className="member-enter rounded-2xl border border-black/5 bg-white p-5 sm:p-6" style={{ animationDelay: `${index * 70}ms` }}>
                <div className="flex items-start gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl text-primary" aria-hidden="true">{certificate.icon}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-primary">گواهی دیجیتال همراهی</p>
                    <h2 className="mt-1 text-xl font-black">{certificate.certificateTitle}</h2>
                    <p className="mt-2 text-sm leading-6 text-black/55">{certificate.title}</p>
                    <p className="mt-3 text-xs text-black/45">دستاورد · {numberFa(certificate.points)} امتیاز</p>
                  </div>
                </div>
                <Link href={`/dashboard/community/certificates/${certificate.id}`} className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-primary/25 text-sm font-bold text-primary transition-colors hover:bg-primary/5">مشاهده گواهی و امضای هموند</Link>
              </article>
            ))}
          </section>
        ) : (
          <section className="member-enter mt-6 rounded-3xl border border-black/5 bg-white px-6 py-12 text-center">
            <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/10 text-3xl text-primary" aria-hidden="true">✳</span>
            <h2 className="mt-5 text-xl font-black">اولین گواهی شما منتظر است</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-black/55">با تکمیل یک مأموریت در باشگاه همراهان، گواهی دیجیتال آن به این صفحه اضافه می‌شود.</p>
            <Link href="/dashboard/community" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">رفتن به مأموریت‌ها</Link>
          </section>
        )}
        <p className="mt-5 text-center text-xs leading-5 text-black/40">این گواهی‌ها در نسخه آزمایشی روی همین مرورگر ذخیره می‌شوند.</p>
      </div>
    </main>
  );
}
