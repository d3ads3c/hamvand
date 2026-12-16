import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "درباره کانون هموند",
  description:
    "با ریشه‌های شکل‌گیری هموند، تاریخچه فعالیت‌ها و برنامه‌های کارگروه‌های مدرسه‌سازی و اشتغال‌زایی و توانمندسازی آشنا شوید.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "درباره کانون همیاری و نیکوکاری هموند",
    description:
      "هموند؛ همراه خیرین برای حمایت مسئولانه و پایدار از جوامع کم‌برخوردار.",
  },
};

const workingGroups = [
  {
    title: "مدرسه‌سازی",
    description:
      "ساخت و بهسازی فضای آموزشی بر پایه نیازسنجی محلی، پشتیبانی از ادامه تحصیل دختران و بهبود شرایط تحصیل در روستاها.",
    href: "#school-building",
  },
  {
    title: "اشتغال‌زایی و توانمندسازی",
    description:
      "همراهی با گروه‌های محلی در وشنام و لاشار برای ایجاد فرصت‌های شغلی، کارگاه‌های مهارتی و تقویت درآمد خانواده‌ها.",
    href: "#employment",
  },
];

const approach = [
  {
    title: "شنیدن نیاز",
    description:
      "شناخت مسئله و گفت‌وگو با افراد و همراهان محلی پیش از طراحی حمایت.",
  },
  {
    title: "برنامه‌ریزی",
    description:
      "تعریف اقدام متناسب با نیاز، منابع در دسترس و شرایط جامعه.",
  },
  {
    title: "همراهی و اجرا",
    description:
      "پیش‌بردن برنامه با مشارکت خیرین و توجه به کرامت افراد.",
  },
  {
    title: "گزارش و یادگیری",
    description:
      "ثبت تجربه‌ها و انتشار اطلاعات تأییدشده برای بهبود مسیرهای بعدی.",
  },
];

const values = [
  {
    title: "کرامت انسانی",
    description:
      "هر اقدام حمایتی باید با احترام به انتخاب‌ها، نیازها و شأن افراد و خانواده‌ها انجام شود.",
  },
  {
    title: "همراهی محلی",
    description:
      "شنیدن صدای جامعه و مشارکت افراد محلی، بخشی از شکل‌گیری راه‌حل‌های ماندگار است.",
  },
  {
    title: "پاسخ‌گویی",
    description:
      "اعتماد با توضیح روشن درباره هدف حمایت و مسئولیت‌پذیری در برابر همراهان ساخته می‌شود.",
  },
  {
    title: "شفافیت",
    description:
      "اطلاعات برنامه‌ها و نحوه همراهی باید روشن و قابل فهم باشد.",
  },
  {
    title: "پایداری",
    description:
      "در کنار پاسخ به نیازهای ضروری، به راه‌حل‌هایی توجه می‌کنیم که فرصت و توان محلی را تقویت کنند.",
  },
];

const history = [
  {
    year: "دههٔ ۵۰",
    title: "آغاز یک همراهی",
    description:
      "بخشی از دانشجویان دانشگاه علم و صنعت ایران در گروه کوهنوردی، کتابخانهٔ دانشجویی و اجرای تئاتر کنار هم بودند؛ دوستی و همکاری‌ای که سال‌ها بعد به شکل‌گیری هموند انجامید.",
  },
  {
    year: "۱۳۷۱",
    title: "دوباره کنار هم",
    description:
      "پس از فارغ‌التحصیلی دوباره گرد هم آمدند؛ این بار با هدف یاری‌رساندن به مردم و ساختن مسیری تازه برای آینده.",
  },
  {
    year: "۱۳۷۳",
    title: "شکل‌گیری صندوق مشترک",
    description:
      "ایدهٔ صندوقی برای حمایت از مردم و کمک به توسعهٔ گروه‌های محلی شکل گرفت؛ همراهان دریافتند که تداوم این مسیر به هدف روشن و سازمانی منسجم نیاز دارد.",
  },
  {
    year: "۱۳۷۵",
    title: "گسترش خدمت به مردم",
    description:
      "با تغییر اساسنامه، فعالیت‌ها به اعضا محدود نماند و امکان خدمت‌رسانی به هم‌وطنان نیز فراهم شد؛ مسیری که به شکل‌گیری کانون هموند انجامید.",
  },
  {
    year: "۱۳۸۹",
    title: "گسترش فعالیت در بلوچستان",
    description:
      "هموند فعالیت در بلوچستان را با آموزش، ساخت مدرسه، حمایت از خانواده‌ها و ایجاد فرصت‌های تازه گسترش داد.",
  },
  {
    year: "۱۳۹۶",
    title: "همراهی در روزهای دشوار",
    description:
      "پس از زلزلهٔ کرمانشاه، هموندان در کنار خانواده‌های آسیب‌دیده ایستادند.",
  },
  {
    year: "۱۳۹۸",
    title: "آغاز فصل تازهٔ سازمانی",
    description:
      "با تشکیل مجمع عمومی، تدوین اساسنامه و انتخاب نخستین هیئت‌مدیره، ساختار فعالیت کانون منسجم‌تر شد.",
  },
  {
    year: "۱۴۰۱",
    title: "ثبت کانون هموند",
    description:
      "کانون هموند به ثبت رسید. تا این سال، هموند ۱۷ مدرسهٔ دو تا شش‌کلاسه ساخته بود.",
  },
  {
    year: "امروز",
    title: "ساختن فرصت‌های پایدار",
    description:
      "ساخت مدرسهٔ ایراندخت، تهیهٔ نوشت‌افزار و پشتیبانی از آموزش دختران در بلوچستان، با هدف کمک به جلوگیری از ترک‌تحصیل و ازدواج زودهنگام، بخشی از این مسیر است. هموند همچنین در کنار گروه‌های محلی برای اشتغال‌زایی، حمایت از خانواده‌های آسیب‌دیده از زلزله و سیل و ساختن آینده‌ای توانمندتر تلاش می‌کند.",
  },
];

const schoolBuildingGoals = [
  "احداث ۳ واحد معلم‌سرا در سیستان و بلوچستان؛ برای معلمانی که ناچارند هر روز ۴۰ تا ۱۰۰ کیلومتر رفت‌وآمد کنند یا در فضای محدود مدرسه اقامت داشته باشند.",
  "بازسازی ۵ مدرسهٔ قدیمی در سیستان و بلوچستان.",
  "احداث دیوار و سرویس بهداشتی برای ۱۹ مدرسه در سیستان و بلوچستان.",
  "تکمیل ۲ مدرسهٔ در حال ساخت و ساخت ۲ مدرسهٔ جدید در سیستان و بلوچستان.",
  "بازسازی ۳ مدرسهٔ قدیمی در خوزستان.",
];

const washnamGoals = [
  "احداث چهارمین مزرعهٔ درختان استوایی.",
  "تأسیس کارگاه خیاطی و سوزن‌دوزی.",
  "راه‌اندازی خط تولید ترشی انبه و فرآورده‌های آن.",
  "تأسیس کارگاه آموزش فنی متناسب با نیازهای وشنام.",
];

const lasharGoals = [
  "احداث کارگاه مکانیکی ماشین‌آلات در کنار جادهٔ ترانزیت.",
  "کاشت نهال خرمای مجول در خانه‌های روستایی و نهال خرنوب در مدارس برای کمک به هزینه‌های جانبی مدرسه‌ها.",
];

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "کانون همیاری و نیکوکاری هموند",
  description:
    "کانون همیاری و نیکوکاری هموند برای حمایت مسئولانه و پایدار از جوامع کم‌برخوردار فعالیت می‌کند.",
};

function formatPersianNumber(value: number) {
  return new Intl.NumberFormat("fa-IR").format(value);
}

export default function AboutPage() {
  return (
    <main className="px-5 py-8 sm:px-10 sm:py-12 lg:px-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <section
        aria-labelledby="about-title"
        className="grid overflow-hidden rounded-3xl border border-black/5 bg-white lg:grid-cols-2"
      >
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          <p className="w-fit rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary">
            ریشه‌ها از دههٔ ۵۰ · ثبت رسمی در ۱۴۰۱
          </p>
          <h1
            id="about-title"
            className="mt-5 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl"
          >
            برای ساختن فردایی روشن‌تر، کنار هم
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-8 text-black/65 sm:text-base">
            داستان هموند از همراهی دانشجویان دانشگاه علم و صنعت آغاز شد؛ از
            صندوقی برای یاری به یکدیگر به کانونی رسیدیم که با تکیه بر مشارکت،
            شفافیت و حفظ کرامت انسانی در کنار جوامع محلی برای آموزش، اشتغال و
            ساختن فرصت‌های پایدار تلاش می‌کند.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/programs"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-bold text-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              آشنایی با برنامه‌ها
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-black/10 px-6 py-3 text-sm font-bold text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              گفتگو با هموند
            </Link>
          </div>
          <dl className="mt-9 grid grid-cols-3 gap-3 border-t border-black/10 pt-6">
            <div>
              <dt className="text-xs leading-5 text-black/55">
                مدرسه ساخته‌شده تا ۱۴۰۱
              </dt>
              <dd className="mt-1 text-2xl font-black text-primary">
                {formatPersianNumber(17)}
              </dd>
            </div>
            <div>
              <dt className="text-xs leading-5 text-black/55">
                کارگروه‌ها
              </dt>
              <dd className="mt-1 text-2xl font-black text-primary">
                {formatPersianNumber(workingGroups.length)}
              </dd>
            </div>
            <div>
              <dt className="text-xs leading-5 text-black/55">روستاهای برخوردار از آبرسانی در وشنام</dt>
              <dd className="mt-1 text-2xl font-black text-primary">
                {formatPersianNumber(26)}
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative min-h-[320px] overflow-hidden bg-primary/10 sm:min-h-[420px] lg:min-h-[560px]">
          <Image
            src="/img/handshake.webp"
            alt="دستانی که برای همکاری و همراهی به هم پیوسته‌اند"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            quality={100}
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
          <p className="absolute bottom-6 right-6 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-sm font-bold text-white backdrop-blur-sm sm:bottom-8 sm:right-8">
            همیاری، پیوندی برای رشد
          </p>
        </div>
      </section>

      <section
        aria-label="ماموریت و چشم‌انداز هموند"
        className="mt-14 grid gap-4 lg:grid-cols-2"
      >
        <article className="rounded-3xl border border-black/5 bg-white p-6 sm:p-8 lg:p-10">
          <p className="text-sm font-bold text-primary">چرایی فعالیت ما</p>
          <h2 id="mission-heading" className="mt-3 text-2xl font-black">
            ماموریت هموند
          </h2>
          <p className="mt-4 text-sm leading-8 text-black/65 sm:text-base">
            ما در کنار خیرین و جوامع محلی برای پشتیبانی از نیازهای ضروری،
            گسترش فرصت‌های آموزشی و تقویت راهکارهای پایدار تلاش می‌کنیم. هدف،
            همراهی مسئولانه و متناسب با نیاز واقعی هر منطقه است.
          </p>
        </article>
        <article className="rounded-3xl bg-foreground p-6 text-white sm:p-8 lg:p-10">
          <p className="text-sm font-bold text-primary">فردایی که می‌سازیم</p>
          <h2 className="mt-3 text-2xl font-black">چشم‌انداز ما</h2>
          <p className="mt-4 text-sm leading-8 text-white/90 sm:text-base">
            آینده‌ای که در آن کودکان فرصت یادگیری داشته باشند، خانواده‌ها به
            نیازهای اساسی دسترسی پیدا کنند و جوامع بتوانند با امید و توان بیشتر
            مسیر خود را بسازند.
          </p>
        </article>
      </section>

      <section
        aria-labelledby="working-groups-heading"
        className="mt-16 rounded-3xl bg-primary/5 p-5 sm:p-8 lg:p-10"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold text-primary">ساختار فعالیت</p>
            <h2
              id="working-groups-heading"
              className="mt-2 text-2xl font-black sm:text-3xl"
            >
              کارگروه‌های هموند
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-black/60">
            دو کارگروه تخصصی، برنامه‌های آموزشی و معیشتی هموند را با توجه به
            نیازهای محلی پیش می‌برند.
          </p>
        </div>
        <ol className="mt-7 grid gap-3 sm:grid-cols-2">
          {workingGroups.map((group, index) => (
            <li
              key={group.title}
              className="group flex min-h-44 flex-col justify-between rounded-2xl border border-black/5 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/20 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className="text-3xl font-black text-primary/30"
                >
                  {new Intl.NumberFormat("fa-IR", {
                    minimumIntegerDigits: 2,
                  }).format(index + 1)}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-12 bg-primary/30 transition-all duration-300 group-hover:w-16 group-hover:bg-primary"
                />
              </div>
              <div className="mt-5">
                <h3 className="text-lg font-bold leading-7">{group.title}</h3>
                <p className="mt-2 text-sm leading-7 text-black/60">
                  {group.description}
                </p>
                <Link
                  href={group.href}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  آشنایی با کارگروه
                  <span aria-hidden="true">←</span>
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="approach-heading"
        className="mt-16 rounded-3xl bg-white p-6 sm:p-8 lg:p-10"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-primary">از نیاز تا همراهی</p>
          <h2
            id="approach-heading"
            className="mt-2 text-2xl font-black sm:text-3xl"
          >
            چطور پیش می‌رویم
          </h2>
          <p className="mt-3 text-sm leading-7 text-black/55">
            از شناخت نیاز تا یادگیری از تجربه‌ها، هر گام با توجه به شرایط جامعه
            و مسئولیت‌پذیری دنبال می‌شود.
          </p>
        </div>
        <ol className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {approach.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-black/5 bg-background p-5 sm:p-6"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-primary text-sm font-black text-foreground">
                {formatPersianNumber(index + 1)}
              </span>
              <h3 className="mt-4 font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-black/60">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="values-heading"
        className="mt-16 rounded-3xl bg-foreground p-6 text-white sm:p-8 lg:p-10"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-primary">پایه‌های اعتماد</p>
          <h2
            id="values-heading"
            className="mt-2 text-2xl font-black sm:text-3xl"
          >
            ارزش‌هایی که راهنمای ما هستند
          </h2>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <article
              key={value.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6"
            >
              <p className="text-sm font-black text-primary">
                {new Intl.NumberFormat("fa-IR", {
                  minimumIntegerDigits: 2,
                }).format(index + 1)}
              </p>
              <h3 className="mt-3 text-lg font-bold">{value.title}</h3>
              <p className="mt-2 text-sm leading-7 text-white/65">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="history" aria-labelledby="history-heading" className="mt-16">
        <div>
          <p className="text-sm font-bold text-primary">مسیر هموند</p>
          <h2
            id="history-heading"
            className="mt-2 text-2xl font-black sm:text-3xl"
          >
            از آغاز تا امروز
          </h2>
        </div>
        <ol className="mt-6 grid gap-4 md:grid-cols-2">
          {history.map((item) => (
            <li
              key={item.year}
              className="rounded-2xl border-r-4 border-primary bg-white p-5 sm:p-6"
            >
              <span className="text-sm font-black text-primary">
                {item.year}
              </span>
              <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-black/60">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="school-building"
        aria-labelledby="school-building-heading"
        className="mt-16 rounded-3xl bg-white p-6 sm:p-8 lg:p-10"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-primary">آموزش، زیرساخت آینده</p>
          <h2
            id="school-building-heading"
            className="mt-2 text-2xl font-black sm:text-3xl"
          >
            کارگروه مدرسه‌سازی
          </h2>
          <p className="mt-4 text-sm leading-8 text-black/65 sm:text-base">
            هموند از آغاز فعالیت تا سال ۱۴۰۱، ۱۷ مدرسهٔ دو تا شش‌کلاسه ساخت.
            پس از تدوین برنامهٔ راهبردی، کارگروه مدرسه‌سازی نیاز به فضای آموزشی
            را با بررسی آمار دانش‌آموزان، نظر آموزش‌وپرورش هر منطقه و احتمال
            گسترش روستا می‌سنجد. افزایش دسترسی دختران به تحصیل و کاهش احتمال
            ترک‌تحصیل نیز در این برنامه‌ریزی اهمیت دارد. در برخی روستاها،
            دبیرستان به دلیل کمبود فضا و معلم در نوبت دوم مدرسهٔ ابتدایی
            تشکیل می‌شود؛ ساخت فضای آموزشی تازه می‌تواند به فعالیت مستقل
            دبیرستان کمک کند.
          </p>
        </div>
        <div className="mt-7 rounded-2xl bg-primary/5 p-5 sm:p-6">
          <h3 className="font-bold">هدف‌های پیش‌رو</h3>
          <ul className="mt-4 grid gap-3 md:grid-cols-2">
            {schoolBuildingGoals.map((goal) => (
              <li
                key={goal}
                className="flex gap-3 rounded-xl bg-white p-4 text-sm leading-7 text-black/70"
              >
                <span aria-hidden="true" className="mt-1 font-black text-primary">
                  •
                </span>
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="employment"
        aria-labelledby="employment-heading"
        className="mt-16 rounded-3xl bg-primary/5 p-6 sm:p-8 lg:p-10"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-primary">فرصت‌سازی با توان محلی</p>
          <h2
            id="employment-heading"
            className="mt-2 text-2xl font-black sm:text-3xl"
          >
            کارگروه اشتغال‌زایی و توانمندسازی
          </h2>
          <p className="mt-4 text-sm leading-8 text-black/65 sm:text-base">
            این کارگروه با توجه به تفاوت‌های جغرافیایی و ظرفیت‌های هر منطقه،
            فعالیت خود را در دو شاخهٔ وشنام و لاشار پیش می‌برد؛ از ایجاد
            کسب‌وکار و آموزش مهارت تا تسهیل همکاری برای پاسخ به نیازهای
            روستاها.
          </p>
        </div>

        <div className="mt-7 grid gap-4 lg:grid-cols-2">
          <article className="rounded-2xl border border-black/5 bg-white p-5 sm:p-7">
            <p className="text-sm font-bold text-primary">شاخهٔ وشنام</p>
            <h3 className="mt-2 text-xl font-black">کشاورزی و کسب‌وکار محلی</h3>
            <p className="mt-4 text-sm leading-7 text-black/65">
              از نخستین فعالیت‌ها، ایجاد ۶ مزرعهٔ ترکیبی گیاهان دارویی و
              درختان استوایی با همکاری گروه‌های محلی بود که ۳ مزرعه در سیل
              از بین رفت. زنان روستا با مشارکت هموند نخستین ۲۰۰ کیلوگرم
              ترشی انبه را تهیه و به فروش رساندند و تولید یک تن ترشی در
              برنامه قرار گرفت. طرح «هر خانه یک درخت» نیز با کاشت آزمایشی
              ۴۰ نهال انبه از برنامهٔ کاشت ۱۰۰۰ نهال آغاز شد؛ در صورت
              مراقبت، این درختان می‌توانند طی سه سال آینده به بار بنشینند
              و منبع درآمد خانواده‌ها شوند.
            </p>
            <p className="mt-3 text-sm leading-7 text-black/65">
              هموند همچنین به‌عنوان تسهیل‌گر با شورای دهیاران وشنام همکاری
              کرد؛ این همراهی به آبرسانی ۲۶ روستا با جمعیتی حدود ۵۰۰۰ نفر
              انجامید.
            </p>
            <h4 className="mt-6 font-bold">هدف‌های شاخهٔ وشنام</h4>
            <ul className="mt-3 grid gap-2">
              {washnamGoals.map((goal) => (
                <li key={goal} className="flex gap-3 text-sm leading-7 text-black/65">
                  <span aria-hidden="true" className="mt-1 font-black text-primary">
                    •
                  </span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-black/5 bg-white p-5 sm:p-7">
            <p className="text-sm font-bold text-primary">شاخهٔ لاشار</p>
            <h3 className="mt-2 text-xl font-black">مهارت‌آموزی و کارگاه‌ها</h3>
            <p className="mt-4 text-sm leading-7 text-black/65">
              لاشار به دلیل قرارگرفتن در کنار جادهٔ ترانزیت برای فعالیت
              انتخاب شد. تجهیزات یک کارگاه خیاطی تهیه شده و یک دورهٔ
              کامپیوتر با ۱۵ هنرجو به‌صورت موقت در هنرستان برگزار می‌شود.
              این دوره پس از دریافت مجوز در محل ثابتی ادامه می‌یابد. ابزار
              کارگاه‌های آهنگری و درودگری نیز تهیه و به منطقه فرستاده شده
              است.
            </p>
            <h4 className="mt-6 font-bold">هدف‌های شاخهٔ لاشار</h4>
            <ul className="mt-3 grid gap-2">
              {lasharGoals.map((goal) => (
                <li key={goal} className="flex gap-3 text-sm leading-7 text-black/65">
                  <span aria-hidden="true" className="mt-1 font-black text-primary">
                    •
                  </span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section
        aria-labelledby="about-cta-heading"
        className="mt-16 flex flex-col gap-6 rounded-3xl bg-foreground p-6 text-white sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10"
      >
        <div>
          <p className="text-sm font-bold text-primary">قدم بعدی</p>
          <h2 id="about-cta-heading" className="mt-2 text-2xl font-black">
            همراه این مسیر باشید
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-white/85">
            با برنامه‌های حمایتی آشنا شوید یا درباره‌ی راه‌های همکاری با ما
            گفت‌وگو کنید.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/programs"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-bold text-foreground transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            دیدن برنامه‌ها
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/50 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            تماس با هموند
          </Link>
        </div>
      </section>
    </main>
  );
}
