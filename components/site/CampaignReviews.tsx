export default function CampaignReviews() {
  return (
    <section aria-labelledby="campaign-reviews-heading" className="mt-10">
      <div>
        <div>
          <p className="text-sm font-bold text-primary">صدای همراهان</p>
          <h2 id="campaign-reviews-heading" className="mt-1 text-2xl font-black">دیدگاه حامیان</h2>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <p className="rounded-2xl border border-dashed border-black/15 px-5 py-8 text-center text-sm leading-7 text-black/50 md:col-span-2">
            دیدگاه‌های تأییدشده‌ای برای این کمپین ثبت نشده است.
          </p>
        </div>
      </div>
    </section>
  );
}