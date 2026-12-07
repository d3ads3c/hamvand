import Image from "next/image";
import Link from "next/link";
import { getCurrentCustomer } from "@/lib/server/customer-auth";
import { getPublishedArticles, getPublishedCampaigns } from "@/lib/server/site-data";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [customer, campaigns, articles] = await Promise.all([
    getCurrentCustomer(),
    getPublishedCampaigns(),
    getPublishedArticles(2),
  ]);
  const featuredCampaigns = campaigns.slice(0, 2);

  return (
    <main className="min-h-dvh bg-background px-4 pb-32 pt-6 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-primary">پنل همراهان</p>
            <h1 className="mt-2 text-3xl font-black sm:text-4xl">سلام، {customer?.fullName || "همراه هموند"}</h1>
            <p className="mt-2 text-sm leading-6 text-black/60">خلاصه فعالیت‌ها و مسیرهای مشارکت شما</p>
          </div>
          <Link href="/dashboard/profile" className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-bold text-primary">پروفایل من</Link>
        </header>

        <section className="mt-7 rounded-2xl bg-white p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="text-sm font-bold text-primary">حساب کاربری</p>
            <h2 className="mt-1 text-xl font-black">{customer?.phone}</h2>
            <p className="mt-2 text-sm leading-6 text-black/60">اطلاعات تماس خود را از صفحه پروفایل مدیریت کنید.</p>
          </div>
          <Link href="/dashboard/profile" className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white sm:mt-0">
            ویرایش پروفایل
          </Link>
        </section>

        <section className="mt-6 rounded-2xl bg-primary/10 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="text-sm font-bold text-primary">همراهی ماهانه</p>
            <h2 className="mt-1 text-xl font-black">اشتراک همراه هموند</h2>
            <p className="mt-2 text-sm leading-6 text-black/60">وضعیت و اطلاعات عضویت خود را ببینید.</p>
          </div>
          <Link href="/dashboard/subscription" className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white sm:mt-0">
            مشاهده عضویت
          </Link>
        </section>

        <section className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <div><p className="text-sm font-bold text-primary">همراهی فعال</p><h2 className="mt-1 text-2xl font-black">کمپین‌های هموند</h2></div>
            <Link href="/dashboard/campaigns" className="text-sm font-bold text-primary">مشاهده همه</Link>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {featuredCampaigns.map((campaign) => (
              <article key={campaign.slug} className="overflow-hidden rounded-2xl bg-white sm:flex">
                <div className="relative h-48 sm:h-auto sm:min-h-52 sm:w-2/5">
                  <Image src={campaign.image} alt={campaign.alt} fill sizes="(max-width: 640px) 100vw, 40vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-bold text-primary">{campaign.status}</p>
                  <h3 className="mt-2 text-lg font-black">{campaign.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-black/65">{campaign.description}</p>
                  <Link href={`/campaigns/${campaign.slug}`} className="mt-4 text-sm font-bold text-primary">جزئیات کمپین</Link>
                </div>
              </article>
            ))}
            {!featuredCampaigns.length && <p className="rounded-2xl bg-white p-6 text-sm leading-7 text-black/60">کمپین منتشرشده‌ای در دسترس نیست.</p>}
          </div>
        </section>

        <section className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <div><p className="text-sm font-bold text-primary">خواندنی‌های هموند</p><h2 className="mt-1 text-2xl font-black">تازه‌های مجله</h2></div>
            <Link href="/dashboard/blogs" className="text-sm font-bold text-primary">همه مطالب</Link>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {articles.map((article) => (
              <article key={article.slug} className="flex overflow-hidden rounded-2xl bg-white">
                <div className="relative min-h-40 w-2/5 shrink-0 sm:min-h-48">
                  <Image src={article.image} alt={article.alt} fill sizes="40vw" className="object-cover" />
                </div>
                <div className="flex flex-col justify-center p-4 sm:p-6">
                  <p className="text-xs font-bold text-primary">{article.category} · {new Date(article.date).toLocaleDateString("fa-IR")}</p>
                  <h3 className="mt-2 font-black leading-6">{article.title}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-6 text-black/60">{article.excerpt}</p>
                  <Link href={`/dashboard/blogs/${article.slug}`} className="mt-3 text-xs font-bold text-primary">ادامه مطلب</Link>
                </div>
              </article>
            ))}
            {!articles.length && <p className="rounded-2xl bg-white p-6 text-sm leading-7 text-black/60">مطلب منتشرشده‌ای در مجله ثبت نشده است.</p>}
          </div>
        </section>
      </div>
    </main>
  );
}
