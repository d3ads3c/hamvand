import Link from "next/link";

export default function SubscriptionProfile() {
  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <section aria-label="پروفایل کاربری" className="rounded-3xl border border-black/5 bg-white p-5 sm:p-7">
        <p className="text-xs font-bold text-black/45">پروفایل همراه</p>
        <h2 className="mt-2 text-2xl font-black">اطلاعات شخصی</h2>
        <p className="mt-2 text-sm leading-7 text-black/55">نام، ایمیل و اطلاعات حساب خود را مدیریت کنید.</p>
        <Link href="/dashboard/profile" className="mt-5 inline-flex min-h-11 items-center rounded-full border border-primary/20 px-5 py-3 text-sm font-bold text-primary">ویرایش پروفایل</Link>
      </section>

      <section aria-labelledby="membership-plan-title" className="rounded-3xl border border-black/5 bg-white p-5 sm:p-7">
        <p className="text-xs font-bold text-primary">اشتراک ماهانه</p>
        <h2 id="membership-plan-title" className="mt-2 text-2xl font-black">همراه هموند</h2>
        <p className="mt-3 text-sm leading-7 text-black/55">جزئیات عضویت پس از ثبت طرح معتبر در سامانه نمایش داده می‌شود.</p>
        <p role="status" className="mt-5 rounded-xl bg-background p-4 text-sm leading-6 text-black/60">در حال حاضر طرح فعالی برای خرید یا تمدید در دسترس نیست.</p>
      </section>
    </div>
  );
}
