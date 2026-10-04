"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { communityMissions } from "@/lib/community";
import { campaigns, formatToman } from "@/lib/campaigns";

const subscriptionStorageKey = "hamvand-demo-subscription-active";
const communityStorageKey = "hamvand-demo-community";

type CampaignIdea = {
  id: string;
  title: string;
  description: string;
  category: string;
  votes: number;
};

type CommunityData = {
  ideas: CampaignIdea[];
  votes: string[];
  completedMissions: string[];
};

const starterIdeas: CampaignIdea[] = [
  { id: "school-library", title: "کتابخانه کوچک برای روستا", description: "راه‌اندازی یک فضای مطالعه با کتاب‌های کمک‌آموزشی و قصه برای کودکان.", category: "آموزش", votes: 48 },
  { id: "clean-water", title: "آب سالم، مدرسه سالم", description: "تأمین آب‌سردکن و فیلتر برای مدرسه‌ای در منطقه کم‌برخوردار.", category: "سلامت", votes: 36 },
  { id: "skill-workshop", title: "کارگاه مهارت برای نوجوانان", description: "برگزاری دوره‌های کوتاه مهارت‌آموزی با مربیان داوطلب محلی.", category: "توانمندسازی", votes: 27 },
];

const numberFa = (value: number) => new Intl.NumberFormat("fa-IR").format(value);
const levelTiers = [
  { name: "همراه تازه‌نفس", threshold: 0, icon: "🌱" },
  { name: "همراه فعال", threshold: 100, icon: "🌿" },
  { name: "همراه اثرگذار", threshold: 300, icon: "🌳" },
  { name: "قهرمان هموند", threshold: 600, icon: "🏆" },
];

const donorLeaderboard = Array.from(
  campaigns.flatMap((campaign) => campaign.topSupporters).reduce((totals, supporter) => {
    totals.set(supporter.name, (totals.get(supporter.name) ?? 0) + supporter.amount);
    return totals;
  }, new Map<string, number>()),
  ([name, amount]) => ({ name, amount }),
).sort((first, second) => second.amount - first.amount).slice(0, 5);

function getAchievements(community: CommunityData, points: number) {
  const proposalCount = community.ideas.filter((idea) => idea.id.startsWith("idea-")).length;
  const completedCount = community.completedMissions.length;
  const definitions = [
    { id: "first-vote", title: "صدای جامعه", description: "برای یک پیشنهاد رأی ثبت کنید.", icon: "🗳️", progress: community.votes.length, target: 1 },
    { id: "idea-maker", title: "ایده‌پرداز", description: "اولین پیشنهاد کمپین خود را ثبت کنید.", icon: "💡", progress: proposalCount, target: 1 },
    { id: "green-heart", title: "دل‌سپرده طبیعت", description: "مأموریت نهال‌کاری را تکمیل کنید.", icon: "🌳", progress: community.completedMissions.includes("plant-tree") ? 1 : 0, target: 1 },
    { id: "active-member", title: "همراه پرتلاش", description: "سه مأموریت همراهی را انجام دهید.", icon: "⚡", progress: completedCount, target: 3 },
    { id: "community-builder", title: "سازنده جامعه", description: "سه ایده برای بهترشدن جامعه پیشنهاد دهید.", icon: "🤝", progress: proposalCount, target: 3 },
    { id: "impact-maker", title: "اثر ماندگار", description: "به ۵۰۰ امتیاز همراهی برسید.", icon: "🏆", progress: points, target: 500 },
  ];
  return definitions.map((achievement) => ({
    ...achievement,
    unlocked: achievement.progress >= achievement.target,
    progressValue: Math.min(achievement.progress, achievement.target),
  }));
}

function readStoredCommunity(): CommunityData {
  try {
    const rawData = window.localStorage.getItem(communityStorageKey);
    if (!rawData) return { ideas: starterIdeas, votes: [], completedMissions: [] };
    const parsed = JSON.parse(rawData) as Partial<CommunityData>;
    return {
      ideas: Array.isArray(parsed.ideas) ? parsed.ideas : starterIdeas,
      votes: Array.isArray(parsed.votes) ? parsed.votes : [],
      completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
    };
  } catch {
    return { ideas: starterIdeas, votes: [], completedMissions: [] };
  }
}

export default function CommunityBoard() {
  const [isReady, setIsReady] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [community, setCommunity] = useState<CommunityData>({ ideas: starterIdeas, votes: [], completedMissions: [] });
  const [ideaTitle, setIdeaTitle] = useState("");
  const [ideaDescription, setIdeaDescription] = useState("");
  const [ideaCategory, setIdeaCategory] = useState("آموزش");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setIsSubscribed(window.localStorage.getItem(subscriptionStorageKey) === "true");
    setCommunity(readStoredCommunity());
    setIsReady(true);
  }, []);

  function saveCommunity(nextCommunity: CommunityData) {
    setCommunity(nextCommunity);
    try {
      window.localStorage.setItem(communityStorageKey, JSON.stringify(nextCommunity));
    } catch {
      setNotice("ذخیره‌سازی در این مرورگر در دسترس نیست؛ تغییرها فقط تا پایان این نشست می‌مانند.");
    }
  }

  function toggleVote(idea: CampaignIdea) {
    const hasVoted = community.votes.includes(idea.id);
    const nextVotes = hasVoted
      ? community.votes.filter((id) => id !== idea.id)
      : [...community.votes, idea.id];
    const nextIdeas = community.ideas.map((item) => item.id === idea.id
      ? { ...item, votes: Math.max(0, item.votes + (hasVoted ? -1 : 1)) }
      : item);
    saveCommunity({ ...community, ideas: nextIdeas, votes: nextVotes });
    setNotice(hasVoted ? "رأی شما پس گرفته شد." : "رأی شما به این ایده ثبت شد؛ ممنون از مشارکتتان.");
  }

  function submitIdea(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = ideaTitle.trim();
    const description = ideaDescription.trim();
    if (title.length < 5 || description.length < 12) {
      setNotice("عنوان را حداقل ۵ و توضیح را حداقل ۱۲ نویسه وارد کنید.");
      return;
    }
    const newIdea: CampaignIdea = {
      id: `idea-${Date.now()}`,
      title,
      description,
      category: ideaCategory,
      votes: 0,
    };
    saveCommunity({ ...community, ideas: [newIdea, ...community.ideas] });
    setIdeaTitle("");
    setIdeaDescription("");
    setNotice("پیشنهاد شما به فهرست ایده‌ها اضافه شد.");
  }

  function completeMission(missionId: string) {
    if (community.completedMissions.includes(missionId)) return;
    saveCommunity({ ...community, completedMissions: [...community.completedMissions, missionId] });
    setNotice("نشان همراهی شما به‌روز شد. ادامه بدهید!");
  }

  const completedPoints = community.completedMissions.reduce((sum, missionId) => sum + (communityMissions.find((mission) => mission.id === missionId)?.points ?? 0), 0);
  const proposalCount = community.ideas.filter((idea) => idea.id.startsWith("idea-")).length;
  const points = community.votes.length * 20 + proposalCount * 50 + completedPoints;
  const currentTierIndex = levelTiers.reduce((index, tier, tierIndex) => points >= tier.threshold ? tierIndex : index, 0);
  const currentTier = levelTiers[currentTierIndex];
  const nextTier = levelTiers[currentTierIndex + 1];
  const progress = nextTier
    ? Math.min(100, Math.round(((points - currentTier.threshold) / (nextTier.threshold - currentTier.threshold)) * 100))
    : 100;
  const achievements = getAchievements(community, points);
  const unlockedAchievements = achievements.filter((achievement) => achievement.unlocked).length;

  if (!isReady) {
    return <main className="min-h-dvh bg-background px-5 pb-32 pt-10"><div className="mx-auto max-w-5xl animate-pulse text-sm text-black/45">در حال آماده‌سازی باشگاه همراهان…</div></main>;
  }

  if (!isSubscribed) {
    return (
      <main className="min-h-dvh bg-background px-5 pb-32 pt-10 sm:px-8">
        <section className="mx-auto max-w-xl rounded-3xl border border-black/5 bg-white p-8 text-center">
          <p className="text-4xl" aria-hidden="true">✳</p>
          <h1 className="mt-4 text-2xl font-black">باشگاه همراهان برای اعضاست</h1>
          <p className="mt-3 text-sm leading-7 text-black/60">با فعال‌کردن اشتراک آزمایشی، به مسیر پیشرفت، مأموریت‌ها و رأی‌گیری پیشنهادهای کمپین دسترسی پیدا می‌کنید.</p>
          <Link href="/dashboard/subscription" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">دیدن اشتراک</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-background px-4 pb-36 pt-6 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-5xl">
        <header className="member-enter flex flex-wrap items-end justify-between gap-4 rounded-3xl border border-black/5 bg-white p-5 sm:p-7">
          <div>
            <p className="text-sm font-bold text-primary">فضای اعضا · اشتراک فعال</p>
            <h1 className="mt-2 text-3xl font-black sm:text-4xl">باشگاه همراهان</h1>
            <p className="mt-2 text-sm leading-6 text-black/55">هر قدم کوچک، بخشی از یک تغییر بزرگ‌تر است.</p>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard/my-certificates" className="text-sm font-bold text-primary">گواهی‌های من</Link>
            <Link href="/dashboard" className="text-sm font-bold text-black/50">بازگشت به پنل ←</Link>
          </div>
        </header>

        <section aria-label="وضعیت پروفایل همراهی" className="member-enter mt-7 overflow-hidden rounded-4xl border border-black/5 bg-white p-5 sm:p-8" style={{ animationDelay: "80ms" }}>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-3xl text-white sm:size-20" aria-hidden="true">{currentTier.icon}</span>
              <div>
                <p className="text-xs font-bold text-primary">سطح همراهی فعلی</p>
                <h2 className="mt-1 text-2xl font-black sm:text-3xl">{currentTier.name}</h2>
                <p className="mt-1 text-sm text-black/50">هر قدم همراهی، امتیاز و دستاورد تازه‌ای می‌سازد.</p>
              </div>
            </div>
            <div className="rounded-2xl bg-background px-5 py-3 sm:min-w-44 sm:text-center">
              <p className="text-xs font-bold text-black/45">امتیاز کل شما</p>
              <p className="mt-1 text-3xl font-black tabular-nums text-primary">{numberFa(points)}</p>
              <p className="text-xs font-bold text-black/45">امتیاز همراهی</p>
            </div>
          </div>
          <div className="mt-7 rounded-2xl border border-black/5 p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-black">{nextTier ? `مسیر تا ${nextTier.name}` : "بالاترین سطح همراهی را گرفته‌اید"}</span>
              <span className="text-black/50">{nextTier ? `${numberFa(points)} از ${numberFa(nextTier.threshold)} امتیاز` : "قهرمان هموند"}</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-black/10" role="progressbar" aria-label="پیشرفت تا سطح بعدی" aria-valuemin={0} aria-valuemax={nextTier?.threshold ?? Math.max(points, currentTier.threshold)} aria-valuenow={points}>
              <div className="member-progress-fill h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-black/45">
              <span>{nextTier ? `فقط ${numberFa(Math.max(0, nextTier.threshold - points))} امتیاز تا سطح بعدی` : "مسیر شما الهام‌بخش است"}</span>
              <span>{numberFa(community.completedMissions.length)} مأموریت · {numberFa(unlockedAchievements)} نشان</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="achievements-heading" className="member-enter mt-8" style={{ animationDelay: "120ms" }}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-xs font-bold text-primary">مسیر دستاوردهای شما</p><h2 id="achievements-heading" className="mt-1 text-2xl font-black">نشان‌های همراهی</h2></div>
            <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-black text-primary">{numberFa(unlockedAchievements)} از {numberFa(achievements.length)} نشان</span>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {achievements.map((achievement, index) => (
              <article key={achievement.id} className={`member-enter relative overflow-hidden rounded-2xl border-2 p-4 sm:p-5 ${achievement.unlocked ? "border-amber-300 bg-linear-to-br from-amber-50 to-white" : "border-black/5 bg-white"}`} style={{ animationDelay: `${index * 45}ms` }}>
                {achievement.unlocked && <span className="absolute left-3 top-3 rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-black text-amber-900">دریافت شد</span>}
                <div className="flex items-start gap-3">
                  <span className={`flex size-14 shrink-0 items-center justify-center rounded-2xl text-3xl ${achievement.unlocked ? "bg-amber-200" : "bg-black/5 grayscale"}`} aria-hidden="true">{achievement.unlocked ? achievement.icon : "🔒"}</span>
                  <div className="min-w-0 pt-1">
                    <h3 className={`font-black ${achievement.unlocked ? "text-amber-950" : "text-black/65"}`}>{achievement.title}</h3>
                    <p className="mt-1 text-xs leading-5 text-black/50">{achievement.description}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="mb-1.5 flex justify-between text-[10px] text-black/45"><span>{achievement.unlocked ? "تکمیل شد" : "پیشرفت"}</span><span>{numberFa(achievement.progressValue)} / {numberFa(achievement.target)}</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-black/10"><div className={`member-progress-fill h-full rounded-full ${achievement.unlocked ? "bg-amber-500" : "bg-primary"}`} style={{ width: `${Math.min(100, Math.round((achievement.progressValue / achievement.target) * 100))}%` }} /></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="donor-leaderboard-heading" className="member-enter mt-9 rounded-3xl border border-black/5 bg-white p-5 sm:p-7" style={{ animationDelay: "180ms" }}>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-xs font-bold text-primary">سپاس از همراهان بزرگوار</p><h2 id="donor-leaderboard-heading" className="mt-1 text-2xl font-black">پیشتازان حمایت</h2></div>
            <Link href="/dashboard/campaigns" className="text-xs font-bold text-primary">دیدن کمپین‌ها ←</Link>
          </div>
          <p className="mt-2 text-xs leading-5 text-black/45">فهرست نمونه بر اساس داده‌های نمایشی حامیان کمپین‌ها؛ برای نمایش رتبه‌بندی زنده، اتصال به سامانه پرداخت لازم است.</p>
          <ol className="mt-5 divide-y divide-black/10">
            {donorLeaderboard.map((donor, index) => {
              const maximumAmount = donorLeaderboard[0]?.amount ?? 1;
              return (
                <li key={donor.name} className="flex items-center gap-3 py-4 first:pt-0 last:pb-0">
                  <span className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-black ${index === 0 ? "bg-amber-100 text-amber-900" : index === 1 ? "bg-slate-100 text-slate-700" : index === 2 ? "bg-orange-100 text-orange-900" : "bg-background text-black/50"}`} aria-label={`رتبه ${numberFa(index + 1)}`}>
                    {index < 3 ? ["🥇", "🥈", "🥉"][index] : numberFa(index + 1)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2"><span className="truncate text-sm font-black">{donor.name}</span><span className="text-xs font-bold text-primary">{formatToman(donor.amount)} تومان</span></div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-black/5"><div className="member-progress-fill h-full rounded-full bg-primary" style={{ width: `${Math.max(8, Math.round((donor.amount / maximumAmount) * 100))}%` }} /></div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="member-enter mt-10" style={{ animationDelay: "150ms" }}>
          <div className="flex items-end justify-between gap-4">
            <div><p className="text-xs font-bold text-primary">با هم انتخاب می‌کنیم</p><h2 className="mt-1 text-2xl font-black">پیشنهادهای کمپین</h2></div>
            <span className="text-xs text-black/45">{numberFa(community.ideas.length)} ایده</span>
          </div>
          <p className="mt-2 text-sm leading-6 text-black/55">به ایده‌ای که دوست دارید به مرحله بررسی برسد رأی بدهید.</p>
          <div className="mt-4 grid gap-3">
            {community.ideas.map((idea, index) => {
              const hasVoted = community.votes.includes(idea.id);
              return (
                <article key={idea.id} className="member-enter flex flex-col gap-4 rounded-2xl border border-black/5 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5" style={{ animationDelay: `${index * 60}ms` }}>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary">{idea.category}</span><span className="text-xs text-black/40">پیشنهاد جامعه</span></div>
                    <h3 className="mt-2 font-black">{idea.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-black/55">{idea.description}</p>
                    <p className="mt-2 text-xs text-black/45">{numberFa(idea.votes)} رأی همراهان</p>
                  </div>
                  <button type="button" aria-pressed={hasVoted} onClick={() => toggleVote(idea)} className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-bold transition-colors ${hasVoted ? "border-primary bg-primary text-white" : "border-primary/30 text-primary hover:bg-primary/5"}`}>
                    {hasVoted ? "✓ رأی دادید" : "رأی می‌دهم"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <section className="member-enter mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]" style={{ animationDelay: "220ms" }}>
          <div>
            <p className="text-xs font-bold text-primary">قدم‌های کوچک، امتیازهای واقعی</p>
            <h2 className="mt-1 text-2xl font-black">مأموریت‌های همراهی</h2>
            <div className="mt-4 rounded-2xl border border-black/5 bg-white px-4">
              {communityMissions.map((mission) => {
                const complete = community.completedMissions.includes(mission.id);
                return (
                  <article key={mission.id} className="flex items-center gap-3 border-b border-black/10 py-4 last:border-0">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary" aria-hidden="true">{mission.icon}</span>
                    <div className="min-w-0 flex-1"><h3 className="text-sm font-black">{mission.title}</h3><p className="mt-1 text-xs leading-5 text-black/50">{mission.description} · +{numberFa(mission.points)}</p></div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <button type="button" disabled={complete} onClick={() => completeMission(mission.id)} className={`min-h-10 rounded-full px-3 text-xs font-bold transition-colors ${complete ? "text-black/35" : "text-primary hover:bg-primary/5"}`}>{complete ? "انجام شد ✓" : "انجام دادم"}</button>
                      {complete && <Link href={`/dashboard/community/certificates/${mission.id}`} className="px-2 py-1 text-xs font-bold text-primary underline decoration-primary/30 underline-offset-4">گواهی دیجیتال</Link>}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <form onSubmit={submitIdea} className="rounded-2xl border border-black/5 bg-white p-5 sm:p-6">
            <p className="text-xs font-bold text-primary">ایده‌ات را مطرح کن</p>
            <h2 className="mt-1 text-2xl font-black">پیشنهاد کمپین</h2>
            <p className="mt-2 text-sm leading-6 text-black/55">پیشنهادها برای شروع در همین نسخه نمایشی به فهرست رأی‌گیری اضافه می‌شوند.</p>
            <label htmlFor="idea-title" className="mt-5 block text-sm font-bold">عنوان ایده</label>
            <input id="idea-title" value={ideaTitle} onChange={(event) => setIdeaTitle(event.target.value)} maxLength={70} placeholder="مثلاً: کلاس هنر در مدرسه محلی" className="mt-2 min-h-12 w-full rounded-xl border border-black/15 bg-transparent px-4 text-sm outline-none" />
            <label htmlFor="idea-category" className="mt-4 block text-sm font-bold">حوزه</label>
            <select id="idea-category" value={ideaCategory} onChange={(event) => setIdeaCategory(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-black/15 bg-background px-4 text-sm outline-none"><option>آموزش</option><option>سلامت</option><option>توانمندسازی</option><option>محیط زیست</option></select>
            <label htmlFor="idea-description" className="mt-4 block text-sm font-bold">توضیح کوتاه</label>
            <textarea id="idea-description" value={ideaDescription} onChange={(event) => setIdeaDescription(event.target.value)} maxLength={240} rows={3} placeholder="چه نیازی را برطرف می‌کند؟" className="mt-2 w-full resize-y rounded-xl border border-black/15 bg-transparent px-4 py-3 text-sm leading-6 outline-none" />
            <button type="submit" className="mt-4 min-h-12 w-full rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/90">ثبت پیشنهاد</button>
          </form>
        </section>

        <p role="status" aria-live="polite" className="mt-5 min-h-6 text-center text-xs leading-5 text-primary">{notice || "امتیازها، رأی‌ها و پیشنهادها در نسخه آزمایشی و روی همین مرورگر ذخیره می‌شوند."}</p>
      </div>
    </main>
  );
}