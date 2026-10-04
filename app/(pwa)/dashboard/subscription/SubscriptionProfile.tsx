"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { communityMissions } from "@/lib/community";

const subscriptionStorageKey = "hamvand-demo-subscription-active";
const communityStorageKey = "hamvand-demo-community";

type ProfileCommunity = {
  completedMissions: string[];
  votes: string[];
  ideas: { id: string }[];
};

const emptyCommunity: ProfileCommunity = { completedMissions: [], votes: [], ideas: [] };
const numberFa = (value: number) => new Intl.NumberFormat("fa-IR").format(value);

export default function SubscriptionProfile() {
  const [isReady, setIsReady] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [community, setCommunity] = useState<ProfileCommunity>(emptyCommunity);

  useEffect(() => {
    setIsActive(window.localStorage.getItem(subscriptionStorageKey) === "true");
    try {
      const stored = window.localStorage.getItem(communityStorageKey);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<ProfileCommunity>;
        setCommunity({
          completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
          votes: Array.isArray(parsed.votes) ? parsed.votes : [],
          ideas: Array.isArray(parsed.ideas) ? parsed.ideas : [],
        });
      }
    } catch {
      setCommunity(emptyCommunity);
    }
    setIsReady(true);
  }, []);

  const points = 120
    + community.votes.length * 20
    + community.ideas.filter((idea) => idea.id.startsWith("idea-")).length * 50
    + community.completedMissions.reduce((sum, missionId) => sum + (communityMissions.find((mission) => mission.id === missionId)?.points ?? 0), 0);
  const level = points >= 500 ? "همراه اثرگذار" : points >= 250 ? "همراه فعال" : "همراه تازه‌نفس";
  const certificateCount = community.completedMissions.filter((missionId) => communityMissions.some((mission) => mission.id === missionId)).length;

  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <section aria-label="پروفایل کاربری" className="member-enter rounded-3xl border border-black/5 bg-white p-5 sm:p-7">
        <div className="flex items-center gap-4">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl font-black text-primary sm:size-20" aria-hidden="true">ه</div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-black/45">پروفایل همراه</p>
            <h2 className="mt-1 truncate text-2xl font-black">همراه هموند</h2>
            <p className="mt-1 text-sm text-black/50">عضو جامعه نیکوکاری هموند</p>
          </div>
          {isReady && isActive && <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">عضویت فعال</span>}
        </div>

        <div className="mt-6 grid grid-cols-3 border-y border-black/10 py-4 text-center">
          <div className="px-2"><p className="text-xl font-black text-primary">{isReady ? numberFa(points) : "—"}</p><p className="mt-1 text-[11px] text-black/45">امتیاز</p></div>
          <div className="border-r border-black/10 px-2"><p className="text-xl font-black text-primary">{isReady ? numberFa(certificateCount) : "—"}</p><p className="mt-1 text-[11px] text-black/45">گواهی</p></div>
          <div className="border-r border-black/10 px-2"><p className="text-xl font-black text-primary">{isReady ? numberFa(community.ideas.filter((idea) => idea.id.startsWith("idea-")).length) : "—"}</p><p className="mt-1 text-[11px] text-black/45">پیشنهاد</p></div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div><p className="text-xs text-black/45">سطح همراهی</p><p className="mt-1 font-black">{isReady ? level : "در حال بارگذاری"}</p></div>
          <Link href="/dashboard/community" className="rounded-full border border-primary/20 px-4 py-2.5 text-xs font-bold text-primary transition-colors hover:bg-primary/5">باشگاه همراهان</Link>
        </div>
        <Link href="/dashboard/my-certificates" className="mt-5 flex min-h-12 items-center justify-between rounded-xl bg-background px-4 text-sm font-bold transition-colors hover:bg-primary/5">
          <span>گواهی‌های من</span><span className="text-primary" aria-hidden="true">←</span>
        </Link>
      </section>

      <section aria-labelledby="membership-plan-title" className="member-enter rounded-3xl border border-black/5 bg-white p-5 sm:p-7" style={{ animationDelay: "100ms" }}>
        <p className="text-xs font-bold text-primary">اشتراک ماهانه</p>
        <h2 id="membership-plan-title" className="mt-2 text-2xl font-black">همراه هموند</h2>
        <p className="mt-2 text-sm leading-7 text-black/55">همراهی پیوسته با برنامه‌های آموزشی و حمایتی؛ همراه با دسترسی به رأی‌گیری، پیشنهاد کمپین و مسیر نشان‌های همراهی.</p>
        <div className="mt-5 flex items-baseline gap-2 border-t border-black/10 pt-5 text-primary">
          <span className="text-3xl font-black">{numberFa(100000)}</span><span className="text-xs font-bold">تومان / ماه</span>
        </div>
        {isReady ? (
          isActive ? (
            <div className="mt-5 rounded-xl bg-emerald-50 p-4" role="status">
              <p className="font-black text-emerald-900">اشتراک شما فعال است</p>
              <p className="mt-1 text-xs leading-5 text-emerald-900/70">شما به امکانات باشگاه همراهان دسترسی دارید.</p>
              <Link href="/dashboard/community" className="mt-3 inline-flex text-sm font-bold text-emerald-900 underline underline-offset-4">رفتن به باشگاه ←</Link>
            </div>
          ) : (
            <div className="mt-5">
              <p className="text-xs leading-5 text-black/45">نسخه آزمایشی؛ درگاه پرداخت متصل نیست و وجهی دریافت نمی‌شود.</p>
              <SubscriptionAction onActivated={() => setIsActive(true)} />
            </div>
          )
        ) : <p className="mt-5 text-xs text-black/45">در حال بررسی وضعیت عضویت…</p>}
      </section>
    </div>
  );
}

function SubscriptionAction({ onActivated }: { onActivated: () => void }) {
  function activateDemoSubscription() {
    try {
      window.localStorage.setItem(subscriptionStorageKey, "true");
    } catch {
      // Keep the demo active for this session if browser storage is unavailable.
    }
    onActivated();
  }

  return (
    <button type="button" onClick={activateDemoSubscription} className="mt-4 min-h-12 w-full rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">
      فعال‌سازی آزمایشی اشتراک
    </button>
  );
}
