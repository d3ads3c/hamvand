import Image from "next/image";
import Link from "next/link";
import { getPublishedCampaigns } from "@/lib/server/site-data";

export default async function CampainsSection() {
  const campaigns = await getPublishedCampaigns();
  return (
    <section
      aria-labelledby="home-campaigns-heading"
      className="px-5 pt-10 sm:px-10 sm:pt-14 lg:px-20 lg:pt-18"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="w-full md:w-1/2">
          <p className="w-fit rounded-full bg-white px-5 py-2 text-sm font-bold text-primary">
            کمپین‌های هموند
          </p>
          <h2
            id="home-campaigns-heading"
            className="mt-5 text-3xl font-black leading-tight sm:mt-7 sm:text-4xl lg:mt-8 lg:text-5xl"
          >
            حمایت شما
            <br /> زندگی را معنا می دهد
          </h2>
        </div>
        <div className="w-full md:w-1/2">
          <p className="text-sm leading-7 sm:text-base sm:leading-8">
            برنامه‌هایی را بررسی کنید که مستقیماً بر زندگی خانواده‌ها و جوامع
            تأثیر می‌گذارند. هر کمکی که شما می‌کنید، گامی در جهت ایجاد تغییری
            واقعی و قابل‌اندازه‌گیری است.
          </p>
        </div>
      </div>
      <div className="my-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {campaigns.map((campaign) => (
          <article
            key={campaign.slug}
            className="flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-white  transition-shadow "
          >
            <Link
              href={`/campaigns/${campaign.slug}`}
              className="group relative block aspect-4/3 overflow-hidden"
              aria-label={`مشاهده کمپین ${campaign.title}`}
            >
              <Image
                src={campaign.image}
                alt={campaign.alt}
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="w-fit rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
                {campaign.status}
              </p>
              <h3 className="mt-4 text-xl font-black leading-8">
                {campaign.title}
              </h3>
              <p className="mt-3 line-clamp-3 flex-1 text-sm leading-7 text-black/65">
                {campaign.description}
              </p>
              <Link
                href={`/campaigns/${campaign.slug}`}
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                مشاهده جزئیات کمپین
                <span aria-hidden="true">←</span>
              </Link>
            </div>
          </article>
        ))}
        {!campaigns.length && <p className="rounded-2xl bg-white p-6 text-sm leading-7 text-black/60">در حال حاضر کمپین منتشرشده‌ای در دسترس نیست.</p>}
      </div>
    </section>
  );
}
