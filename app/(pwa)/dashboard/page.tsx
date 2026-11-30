import Image from "next/image";
import Link from "next/link";
import { campaigns, formatToman, getCampaignProgress } from "@/lib/campaigns";

const sampleArticles = [
  { slug: "community-learning", category: "آموزش", title: "چرا دسترسی پایدار به آموزش اهمیت دارد؟", excerpt: "مروری بر نقش آموزش در گسترش فرصت و توانمندی جوامع محلی.", date: "۱۴۰۵/۰۶/۱۸", image: "/img/donate-school.jpg", alt: "فضای آموزشی برای دانش‌آموزان" },
  { slug: "local-partnership", category: "همیاری", title: "همراهی محلی؛ از نیازسنجی تا اقدام", excerpt: "نگاهی به اهمیت شنیدن صدای جامعه در طراحی برنامه‌های حمایتی.", date: "۱۴۰۵/۰۶/۱۰", image: "/img/helping-hand.webp", alt: "مشارکت در برنامه‌های حمایتی" },
];

export default function DashboardPage() {
  const featuredCampaigns = campaigns.slice(0, 2);

  return (
    <main className="min-h-dvh bg-background px-4 pb-32 pt-6 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-primary">پنل همراهان</p>
            <h1 className="mt-2 text-3xl font-black sm:text-4xl">سلام، همراه هموند</h1>
            <p className="mt-2 text-sm leading-6 text-black/60">خلاصه فعالیت‌ها و مسیرهای مشارکت شما</p>
          </div>
          {/* <Link href="/login" className="rounded-full bg-white px-4 py-2 text-sm font-bold text-primary ">ورود به حساب</Link> */}
        </header>

        <section aria-label="آمار نمونه حساب کاربری" className="mt-7">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-lg font-black">نمای کلی حساب</h2>
            {/* <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">اطلاعات نمونه</span> */}
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <article className="rounded-2xl bg-primary p-5 text-white"><p className="text-sm text-white/75">مجموع حمایت‌ها</p><p className="mt-3 text-2xl font-black">۱٬۲۵۰٬۰۰۰</p><p className="mt-1 text-xs text-white/75">تومان</p></article>
            <article className="rounded-2xl bg-white p-5"><p className="text-sm text-black/55">کمپین‌های همراهی‌شده</p><p className="mt-3 text-2xl font-black">۳</p><p className="mt-1 text-xs text-black/50">کمپین</p></article>
            <article className="rounded-2xl bg-white p-5"><p className="text-sm text-black/55">حمایت‌های انجام‌شده</p><p className="mt-3 text-2xl font-black">۵</p><p className="mt-1 text-xs text-black/50">مشارکت</p></article>
            <article className="rounded-2xl bg-white p-5"><p className="text-sm text-black/55">عضویت از</p><p className="mt-3 text-2xl font-black">۱۴۰۵</p><p className="mt-1 text-xs text-black/50">سال نمونه</p></article>
          </div>
          {/* <p className="mt-3 text-xs leading-6 text-black/50">آمار حساب در نسخه نمایشی است. برای نمایش اطلاعات شخصی واقعی، ورود امن و اتصال پایگاه داده لازم است.</p> */}
        </section>

        <section className="mt-6 rounded-2xl bg-primary/10 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="text-sm font-bold text-primary">همراهی ماهانه</p>
            <h2 className="mt-1 text-xl font-black">اشتراک همراه هموند</h2>
            <p className="mt-2 text-sm leading-6 text-black/60">جزئیات عضویت و مبلغ اشتراک را ببینید.</p>
          </div>
          <Link href="/dashboard/subscription" className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-white sm:mt-0">
            مشاهده اشتراک و پرداخت
          </Link>
        </section>

        <section className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <div><p className="text-sm font-bold text-primary">همراهی فعال</p><h2 className="mt-1 text-2xl font-black">کمپین‌های هموند</h2></div>
            <Link href="/dashboard/campaigns" className="text-sm font-bold text-primary">مشاهده همه</Link>
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {featuredCampaigns.map((campaign) => {
              const progress = getCampaignProgress(campaign);
              return (
                <article key={campaign.slug} className="overflow-hidden rounded-2xl bg-white sm:flex">
                  <div className="relative h-48 sm:h-auto sm:min-h-52 sm:w-2/5">
                    <Image src={campaign.image} alt={campaign.alt} fill sizes="(max-width: 640px) 100vw, 40vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-bold text-primary">{campaign.status}</p>
                    <h3 className="mt-2 text-lg font-black">{campaign.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-black/65">{campaign.description}</p>
                    {campaign.targetAmount > 0 ? (
                      <>
                        <div className="mt-4 flex justify-between text-xs"><span>پیشرفت نمونه</span><span>{progress}٪</span></div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/10" role="progressbar" aria-label={`پیشرفت نمونه ${campaign.title}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} /></div>
                        <p className="mt-2 text-xs text-black/55">{formatToman(campaign.raisedAmount)} از {formatToman(campaign.targetAmount)} تومان</p>
                      </>
                    ) : (
                      <p className="mt-4 rounded-xl bg-primary/5 px-3 py-2 text-xs leading-6 text-black/65">
                        اطلاعات مالی کمپین پس از تأیید منتشر می‌شود.
                      </p>
                    )}
                    <Link href={`/campaigns/${campaign.slug}`} className="mt-4 text-sm font-bold text-primary">جزئیات در سایت عمومی</Link>
                  </div>
                </article>
              );
            })}
          </div>
          {/* <p className="mt-3 text-xs text-black/50">مبالغ و درصدها داده نمونه هستند و به تراکنش‌های واقعی متصل نیستند.</p> */}
        </section>

        <section className="mt-10">
          <div className="flex items-end justify-between gap-4">
            <div><p className="text-sm font-bold text-primary">خواندنی‌های هموند</p><h2 className="mt-1 text-2xl font-black">تازه‌های مجله</h2></div>
            <Link href="/dashboard/blogs" className="text-sm font-bold text-primary">همه مطالب</Link>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {sampleArticles.map((article) => (
              <article key={article.slug} className="flex overflow-hidden rounded-2xl bg-white">
                <div className="relative min-h-40 w-2/5 shrink-0 sm:min-h-48">
                  <Image src={article.image} alt={article.alt} fill sizes="40vw" className="object-cover" />
                </div>
                <div className="flex flex-col justify-center p-4 sm:p-6">
                  <p className="text-xs font-bold text-primary">{article.category} · {article.date}</p>
                  <h3 className="mt-2 font-black leading-6">{article.title}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-6 text-black/60">{article.excerpt}</p>
                  <Link href={`/dashboard/blogs/${article.slug}`} className="mt-3 text-xs font-bold text-primary">ادامه مطلب</Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
