import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageIntro from "@/components/site/PageIntro";
import { formatToman, getCampaignProgress } from "@/lib/campaigns";
import { getPublishedCampaigns } from "@/lib/server/site-data";

export const metadata: Metadata = {
  title: "کمپین‌های نیکوکاری",
  description: "کمپین‌های کانون هموند برای حمایت از خوابگاه شبانه‌روزی ایراندخت، تهیه بسته‌های نوشت‌افزار و کاشت نهال میوه را ببینید.",
  alternates: { canonical: "/campaigns" },
  openGraph: { title: "کمپین‌های نیکوکاری هموند", description: "در کمپین‌های آموزشی و کاشت نهال کانون هموند همراه شوید." },
};

export const dynamic = "force-dynamic";

export default async function CampaignsPage() {
  const campaigns = await getPublishedCampaigns();
  return (
    <main className="px-5 py-12 sm:px-10 lg:px-20">
      <PageIntro eyebrow="همراهی برای تغییر" title="کمپین‌های نیکوکاری هموند" description="در هر کمپین، هدف حمایت روشن است. یک موضوع را انتخاب کنید، جزئیات آن را بخوانید و به اندازه توان خود همراه شوید." />
      <div className="mt-12 space-y-6">
        {campaigns.map((campaign) => {
          const progress = getCampaignProgress(campaign);
          return <article key={campaign.slug} className="grid overflow-hidden rounded-3xl bg-white lg:grid-cols-2">
            <div className="relative min-h-60 sm:min-h-72">
              <Image src={campaign.image} alt={campaign.alt} fill unoptimized sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="flex flex-col items-start justify-center p-7 sm:p-10">
              <p className="rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary">{campaign.status}</p>
              <h2 className="mt-5 text-3xl font-black">{campaign.title}</h2>
              <p className="mt-4 line-clamp-3 leading-8 text-black/70">{campaign.description}</p>
              {campaign.targetAmount > 0 ? (
                <div className="mt-6 w-full max-w-md">
                  <div className="flex justify-between text-xs"><span>پیشرفت</span><span>{progress}٪</span></div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/10" role="progressbar" aria-label={`پیشرفت ${campaign.title}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} /></div>
                  <p className="mt-2 text-xs text-black/60">{formatToman(campaign.raisedAmount)} از {formatToman(campaign.targetAmount)} تومان</p>
                </div>
              ) : (
                <p className="mt-6 rounded-xl bg-primary/5 px-4 py-3 text-sm text-black/65">
                  اطلاعات مالی کمپین پس از تأیید منتشر می‌شود.
                </p>
              )}
              <Link href={`/campaigns/${campaign.slug}`} className="mt-6 rounded-full bg-primary px-7 py-3 text-white shadow-lg shadow-primary/20">مشاهده جزئیات کمپین</Link>
            </div>
          </article>;
        })}
        {!campaigns.length && <p className="rounded-2xl bg-white p-6 text-sm leading-7 text-black/60">در حال حاضر کمپین منتشرشده‌ای در دسترس نیست.</p>}
      </div>
    </main>
  );
}