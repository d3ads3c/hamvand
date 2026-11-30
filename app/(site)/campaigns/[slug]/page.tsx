import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CampaignReviews from "@/components/site/CampaignReviews";
import DonorsSection from "@/components/site/DonorsSection";
import { campaigns, formatToman, getCampaign, getCampaignEta, getCampaignProgress } from "@/lib/campaigns";

type CampaignPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return campaigns.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CampaignPageProps): Promise<Metadata> {
  const { slug } = await params;
  const campaign = getCampaign(slug);
  if (!campaign) return { title: "کمپین پیدا نشد" };

  return {
    title: campaign.title,
    description: campaign.description,
    alternates: { canonical: `/campaigns/${campaign.slug}` },
    openGraph: {
      title: `${campaign.title} | کمپین‌های هموند`,
      description: campaign.description,
      images: [{ url: campaign.image, alt: campaign.alt }],
    },
  };
}

export default async function CampaignDetailPage({ params }: CampaignPageProps) {
  const { slug } = await params;
  const campaign = getCampaign(slug);
  if (!campaign) notFound();

  const progress = getCampaignProgress(campaign);
  const etaMonths = getCampaignEta(campaign);

  return (
    <main className="px-5 py-10 sm:px-10 lg:px-20">
      <nav aria-label="مسیر صفحه" className="mb-6 text-sm text-black/55">
        <Link href="/campaigns" className="hover:text-primary">کمپین‌ها</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-black">{campaign.title}</span>
      </nav>
      <section className="relative flex min-h-105 items-end overflow-hidden rounded-3xl p-7 sm:p-10">
        <Image src={campaign.image} alt={campaign.alt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-black/10" />
        <div className="relative z-10 max-w-3xl text-white">
          <p className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-primary">{campaign.status}</p>
          <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">{campaign.title}</h1>
          <p className="mt-4 max-w-2xl leading-8 text-white/90">{campaign.description}</p>
          <Link href={`/donate?campaign=${campaign.slug}`} className="mt-6 inline-flex rounded-full bg-primary px-7 py-3 font-bold text-white shadow-lg shadow-black/20">حمایت از کمپین</Link>
        </div>
      </section>

      {campaign.targetAmount > 0 ? (
        <>
          <p className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm leading-7 text-amber-950">
            توجه: ارقام، اسامی حامیان و برآورد زمان در این نسخه داده نمونه نمایشی هستند و گزارش مالی واقعی نیستند.
          </p>
          <section aria-labelledby="campaign-progress" className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-3xl bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 id="campaign-progress" className="text-2xl font-black">پیشرفت مالی کمپین</h2>
                  <p className="mt-2 text-sm text-black/60">هدف جمع‌آوری: {formatToman(campaign.targetAmount)} تومان</p>
                </div>
                <span className="rounded-full bg-primary/10 px-4 py-2 font-bold text-primary">{progress}٪</span>
              </div>
              <div className="mt-7 h-4 overflow-hidden rounded-full bg-black/10" role="progressbar" aria-label="درصد پیشرفت کمپین" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
              </div>
              <div className="mt-3 flex justify-between gap-4 text-sm"><span>جمع‌آوری‌شده: <strong>{formatToman(campaign.raisedAmount)} تومان</strong></span><span>باقی‌مانده: <strong>{formatToman(Math.max(0, campaign.targetAmount - campaign.raisedAmount))} تومان</strong></span></div>
              <Link href={`/donate?campaign=${campaign.slug}`} className="mt-7 inline-flex rounded-full bg-primary px-7 py-3 font-bold text-white">مشارکت در تکمیل هدف</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <article className="rounded-3xl bg-white p-6"><p className="text-sm text-black/60">مجموع کمک‌ها</p><p className="mt-3 text-2xl font-black">{formatToman(campaign.raisedAmount)}</p><p className="mt-1 text-sm text-black/60">تومان</p></article>
              <article className="rounded-3xl bg-white p-6"><p className="text-sm text-black/60">تعداد حامیان</p><p className="mt-3 text-2xl font-black">{formatToman(campaign.donorCount)}</p><p className="mt-1 text-sm text-black/60">حامی</p></article>
              <article className="col-span-2 rounded-3xl bg-primary p-6 text-white"><p className="text-sm text-white/75">برآورد زمان تا تکمیل هدف</p><p className="mt-3 text-2xl font-black">حدود {formatToman(etaMonths)} ماه</p><p className="mt-2 text-xs leading-6 text-white/75">بر اساس میانگین ماهانه نمونه؛ زمان واقعی به روند مشارکت‌ها بستگی دارد.</p></article>
            </div>
          </section>
        </>
      ) : (
        <section className="mt-6 rounded-3xl bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-black">اطلاعات مالی کمپین</h2>
          <p className="mt-3 max-w-3xl leading-8 text-black/70">
            مبلغ هدف، میزان حمایت و فهرست حامیان پس از تأیید اطلاعات مالی این کمپین منتشر می‌شود.
          </p>
        </section>
      )}

      <section className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-3xl bg-white p-6 sm:p-8">
          <h2 className="text-2xl font-black">درباره این کمپین</h2>
          <p className="mt-4 leading-8 text-black/70">{campaign.detail}</p>
          <h2 className="mt-9 text-2xl font-black">آخرین خبرها و به‌روزرسانی‌ها</h2>
          {campaign.updates.length > 0 ? (
            <ol className="mt-5 space-y-5 border-r-2 border-primary/20 pr-5">
              {campaign.updates.map((update) => (
                <li key={update.title} className="relative">
                  <span className="absolute -right-6.5 top-1 size-3 rounded-full bg-primary" />
                  <time className="text-xs font-bold text-primary">{update.date}</time>
                  <h3 className="mt-1 font-bold">{update.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-black/70">{update.description}</p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-4 leading-7 text-black/65">
              گزارش‌های اجرایی پس از تأیید کانون در این بخش منتشر می‌شوند.
            </p>
          )}
        </article>
        {campaign.donors.length > 0 ? (
          <DonorsSection donors={campaign.donors} donateHref={`/donate?campaign=${campaign.slug}`} />
        ) : (
          <aside className="rounded-3xl bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-black">گزارش حمایت‌ها</h2>
            <p className="mt-4 leading-7 text-black/65">
              اطلاعات تأییدشده حمایت‌ها پس از انتشار گزارش مالی کمپین در دسترس خواهد بود.
            </p>
          </aside>
        )}
      </section>

      <CampaignReviews campaignSlug={campaign.slug} />
    </main>
  );
}