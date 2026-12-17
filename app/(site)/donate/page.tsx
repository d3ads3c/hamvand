import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DonationForm from "@/components/site/DonationForm";
import PageIntro from "@/components/site/PageIntro";
import { formatToman, getCampaignProgress } from "@/lib/campaigns";
import { arePaymentsEnabled } from "@/lib/features";
import { getPublishedCampaign, getPublishedCampaigns } from "@/lib/server/site-data";

export const metadata: Metadata = {
  title: "حمایت و کمک مالی",
  description: "برای حمایت از برنامه‌ها و کمپین‌های کانون هموند، مبلغ دلخواه خود را انتخاب کنید و با هدف‌های آموزشی و توانمندسازی جوامع همراه شوید.",
  alternates: { canonical: "/donate" },
  openGraph: { title: "حمایت از برنامه‌های کانون هموند", description: "مبلغ حمایت خود را برای کمپین‌های هموند انتخاب کنید و در مسیر نیکوکاری همراه شوید." },
};

type DonatePageProps = { searchParams: Promise<{ campaign?: string }> };

export default async function DonatePage({ searchParams }: DonatePageProps) {
  const { campaign } = await searchParams;
  const [selectedCampaign, campaigns] = await Promise.all([
    campaign ? getPublishedCampaign(campaign) : Promise.resolve(undefined),
    getPublishedCampaigns(),
  ]);
  const campaignName = selectedCampaign?.title ?? "حمایت عمومی از برنامه‌های هموند";
  const selectedProgress = selectedCampaign ? getCampaignProgress(selectedCampaign) : 0;
  const image = selectedCampaign?.image ?? "/img/charity-donate.png";

  return (
    <main className="px-5 py-12 sm:px-10 lg:px-20">
      <PageIntro eyebrow="همراهی شما اثرگذار است" title="حمایت از برنامه‌های هموند" description="با انتخاب مبلغ دلخواه، همراه برنامه‌های آموزشی، حمایتی و پایدار کانون هموند باشید. کمک‌های مردمی زمانی اثرگذارترند که هدف آن‌ها روشن و متناسب با نیاز جامعه باشد." />
      <div className="mt-12 grid items-start gap-8 lg:grid-cols-2">
        <div>
          <div className="relative h-72 overflow-hidden rounded-3xl sm:h-96">
            <Image src={image} alt={selectedCampaign?.alt ?? "همیاری و پشتیبانی از برنامه‌های نیکوکاری هموند"} fill unoptimized sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority />
          </div>
          {selectedCampaign && (
            <section className="mt-6 rounded-3xl bg-white p-6 sm:p-8">
              <p className="text-sm font-bold text-primary">{selectedCampaign.status}</p>
              <h2 className="mt-2 text-2xl font-black">{selectedCampaign.title}</h2>
              <p className="mt-3 line-clamp-3 leading-7 text-black/70">{selectedCampaign.description}</p>
              {selectedCampaign.targetAmount > 0 ? (
                <>
                  <div className="mt-5 flex justify-between text-sm"><span>پیشرفت</span><strong>{selectedProgress}٪</strong></div>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-black/10" role="progressbar" aria-label="پیشرفت کمپین" aria-valuemin={0} aria-valuemax={100} aria-valuenow={selectedProgress}><div className="h-full rounded-full bg-primary" style={{ width: `${selectedProgress}%` }} /></div>
                  <p className="mt-3 text-sm text-black/60">{formatToman(selectedCampaign.raisedAmount)} از {formatToman(selectedCampaign.targetAmount)} تومان</p>
                </>
              ) : (
                <p className="mt-5 rounded-xl bg-primary/5 p-4 text-sm leading-7 text-black/65">
                  اطلاعات مالی این کمپین پس از تأیید منتشر می‌شود.
                </p>
              )}
              <Link href={`/campaigns/${selectedCampaign.slug}`} className="mt-5 inline-flex rounded-full bg-primary/10 px-5 py-3 text-sm font-bold text-primary">مشاهده جزئیات و خبرهای کمپین</Link>
            </section>
          )}
          <section className="mt-7 rounded-3xl bg-white p-7 sm:p-8">
            <h2 className="text-2xl font-black">حمایت شما در چه مسیری قرار می‌گیرد؟</h2>
            <p className="mt-4 leading-8 text-black/70">می‌توانید یک کمپین مشخص را انتخاب کنید یا از برنامه‌های هموند به‌صورت عمومی پشتیبانی کنید. برای آشنایی با اولویت‌ها و جزئیات هر فعالیت، صفحه برنامه‌ها و کمپین‌ها را ببینید.</p>
            <div className="mt-6 flex flex-wrap gap-3"><Link href="/campaigns" className="rounded-full bg-primary px-5 py-3 text-sm text-white">دیدن کمپین‌ها</Link><Link href="/programs" className="rounded-full bg-primary/10 px-5 py-3 text-sm font-bold text-primary">آشنایی با برنامه‌ها</Link></div>
          </section>
        </div>
        {arePaymentsEnabled()
          ? <DonationForm campaignName={campaignName} activitySlug={selectedCampaign?.slug} />
          : <p role="status" className="rounded-3xl bg-white p-7 text-sm leading-7 text-black/65">
            ثبت حمایت مالی و پرداخت در حال حاضر غیرفعال است.
          </p>}
      </div>
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-sm font-bold text-primary">راه‌های مشارکت</p><h2 className="mt-2 text-2xl font-black">یک برنامه را برای حمایت انتخاب کنید</h2></div>
          <Link href="/campaigns" className="text-sm font-bold text-primary">دیدن همه کمپین‌ها</Link>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {campaigns.map((item) => <article key={item.slug} className="flex flex-col justify-between rounded-2xl bg-white p-6"><div><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-3 line-clamp-3 text-sm leading-7 text-black/65">{item.description}</p></div><Link href={`/donate?campaign=${item.slug}`} className="mt-5 w-fit rounded-full bg-primary/10 px-5 py-3 text-sm font-bold text-primary">انتخاب این کمپین</Link></article>)}
        </div>
      </section>
      <section className="mt-12 rounded-3xl border border-primary/15 bg-primary/5 p-7 sm:p-9">
        <h2 className="text-2xl font-black">پرسش‌های پرتکرار درباره حمایت</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div><h3 className="font-bold">آیا پرداخت آنلاین فعال است؟</h3><p className="mt-2 text-sm leading-7 text-black/70">پرداخت آنلاین تا زمان پیکربندی درگاه معتبر فعال نیست و در این مرحله وجهی دریافت نمی‌شود.</p></div>
          <div><h3 className="font-bold">چطور یک کمپین مشخص را حمایت کنم؟</h3><p className="mt-2 text-sm leading-7 text-black/70">از صفحه کمپین‌ها، موضوع موردنظر را انتخاب کنید تا مبلغ حمایت برای همان کمپین نمایش داده شود.</p></div>
          <div><h3 className="font-bold">آیا می‌توانم ناشناس بمانم؟</h3><p className="mt-2 text-sm leading-7 text-black/70">بله، گزینه نمایش ناشناس در فرم حمایت وجود دارد. اطلاعات هویتی حامی ناشناس در فهرست عمومی نمایش داده نمی‌شود.</p></div>
          <div><h3 className="font-bold">آیا حمایت ماهانه فعال است؟</h3><p className="mt-2 text-sm leading-7 text-black/70">امکان انتخاب ماهانه در پیش‌نمایش وجود دارد، اما پرداخت تکرارشونده تا راه‌اندازی زیرساخت امن فعال نیست.</p></div>
        </div>
      </section>
    </main>
  );
}