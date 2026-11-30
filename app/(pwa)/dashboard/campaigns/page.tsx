import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { campaigns, formatToman, getCampaignProgress } from "@/lib/campaigns";

export const metadata: Metadata = {
  title: "کمپین‌ها | همراهان هموند",
  description: "فهرست کمپین‌های کانون هموند را در پنل همراهان ببینید و برای جزئیات و مسیر مشارکت به صفحه هر کمپین بروید.",
  robots: { index: false, follow: false },
};

export default function PwaCampaignsPage() {
  return (
    <main className="min-h-dvh bg-background px-4 pb-32 pt-6 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-6xl">
        <header>
          <p className="text-sm font-bold text-primary">پنل همراهان</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">همه کمپین‌ها</h1>
          <p className="mt-3 max-w-2xl leading-7 text-black/60">برای دیدن هدف، پیشرفت و به‌روزرسانی هر فعالیت، یک کمپین را انتخاب کنید.</p>
        </header>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {campaigns.map((campaign) => {
            const progress = getCampaignProgress(campaign);
            return (
              <article key={campaign.slug} className="overflow-hidden rounded-2xl bg-white">
                <div className="relative h-56">
                  <Image src={campaign.image} alt={campaign.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                  <span className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-primary">{campaign.status}</span>
                </div>
                <div className="p-5 sm:p-6">
                  <h2 className="text-xl font-black">{campaign.title}</h2>
                  <p className="mt-3 line-clamp-2 text-sm leading-7 text-black/65">{campaign.description}</p>
                  {campaign.targetAmount > 0 ? (
                    <>
                      <div className="mt-5 flex justify-between text-xs"><span>پیشرفت نمونه</span><span>{progress}٪</span></div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/10" role="progressbar" aria-label={`پیشرفت نمونه ${campaign.title}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} /></div>
                      <p className="mt-2 text-xs text-black/55">{formatToman(campaign.raisedAmount)} از {formatToman(campaign.targetAmount)} تومان</p>
                    </>
                  ) : (
                    <p className="mt-5 rounded-xl bg-primary/5 px-4 py-3 text-sm text-black/65">
                      اطلاعات مالی کمپین پس از تأیید منتشر می‌شود.
                    </p>
                  )}
                  <Link href={`/campaigns/${campaign.slug}`} className="mt-5 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-white">جزئیات کمپین</Link>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-5 rounded-xl bg-amber-50 p-4 text-xs leading-6 text-amber-950">آمار مالی این نسخه نمونه نمایشی است و باید با داده‌های تاییدشده جایگزین شود.</p>
      </div>
    </main>
  );
}
