type CampaignReview = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
};

const numberFa = new Intl.NumberFormat("fa-IR");
const sampleReviews: Record<string, CampaignReview[]> = {
  tree: [
    { id: "sample-tree-1", name: "حامی نمونه", rating: 5, comment: "ایده کاشت نهال به نام عزیزان را دوست دارم. امیدوارم گزارش مراحل کاشت هم منتشر شود.", createdAt: "2026-10-20T09:00:00.000Z" },
    { id: "sample-tree-2", name: "حامی نمونه", rating: 4, comment: "همراهی با خانواده‌ها و توجه به مراقبت از نهال‌ها، این پویش را برایم ارزشمند می‌کند.", createdAt: "2026-10-18T09:00:00.000Z" },
  ],
  school: [
    { id: "sample-school-1", name: "حامی نمونه", rating: 5, comment: "حمایت از فرصت آموزش دختران برایم مهم است. مشتاقم خبرهای پیشرفت این برنامه را دنبال کنم.", createdAt: "2026-10-20T09:00:00.000Z" },
    { id: "sample-school-2", name: "حامی نمونه", rating: 4, comment: "تهیه نوشت‌افزار، راهی روشن و ملموس برای پشتیبانی از دانش‌آموزان است.", createdAt: "2026-10-18T09:00:00.000Z" },
  ],
};

export default function CampaignReviews({ campaignSlug }: { campaignSlug: string }) {
  const reviews = sampleReviews[campaignSlug] ?? [];

  return (
    <section aria-labelledby="campaign-reviews-heading" className="mt-10">
      <div>
        <div>
          <p className="text-sm font-bold text-primary">صدای همراهان</p>
          <h2 id="campaign-reviews-heading" className="mt-1 text-2xl font-black">دیدگاه حامیان</h2>
        </div>

        <p className="mt-3 text-sm leading-7 text-black/55">
          این دیدگاه‌ها نمونه نمایشی هستند و به نقل از حامیان واقعی نیستند.
        </p>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {reviews.length ? reviews.map((review) => (
            <article key={review.id} className="rounded-2xl border border-black/5 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold">{review.name}</h3>
                  <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-900">نمونه</span>
                </div>
                <time className="text-xs text-black/45" dateTime={review.createdAt}>
                  {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(new Date(review.createdAt))}
                </time>
              </div>
              <p className="mt-3 text-sm leading-7 text-black/70">{review.comment}</p>
              <p className="mt-3 text-sm text-amber-600" aria-label={`امتیاز ${numberFa.format(review.rating)} از ۵`}>
                <span aria-hidden="true">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>
              </p>
            </article>
          )) : (
            <p className="rounded-2xl border border-dashed border-black/15 px-5 py-8 text-center text-sm leading-7 text-black/50 md:col-span-2">
              هنوز دیدگاهی برای این کمپین ثبت نشده است.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}