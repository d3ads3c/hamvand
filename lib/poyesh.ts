export type PoyeshUpdate = {
  date: string;
  title: string;
  description: string;
};

export type PoyeshDonor = {
  id: string;
  name: string | null;
  amount: number;
  date: string;
};

export type PoyeshReview = {
  name: string;
  rating: number;
  comment: string;
};

export type Poyesh = {
  slug: string;
  title: string;
  category: string;
  description: string;
  detail: string;
  image: string;
  alt: string;
  donorCount: number;
  donors: PoyeshDonor[];
  reviews: PoyeshReview[];
  updates: PoyeshUpdate[];
};

export const poyeshes: Poyesh[] = [
  {
    slug: "education",
    title: "مدرسه‌سازی",
    category: "مدرسه‌سازی",
    description: "همراهی برای ساخت و بهسازی فضاهای آموزشی ایمن و مناسب؛ تا دانش‌آموزان بتوانند با آرامش و فرصت برابر به یادگیری ادامه دهند.",
    detail: "پویش مدرسه‌سازی با هدف همراهی در ایجاد، تکمیل یا بهسازی فضاهای آموزشی شکل گرفته است. نوع پروژه و اولویت‌های اجرایی باید بر پایه نیازسنجی محلی، امکان‌سنجی و برآوردهای تأییدشده تعیین شوند. مشارکت‌ها می‌توانند در تأمین مصالح، آماده‌سازی یا بهسازی فضای یادگیری سهم داشته باشند. جزئیات هر پروژه و گزارش پیشرفت پس از تأیید کانون منتشر می‌شود. این پویش همیشگی است و به زمان پایان یا هدف مالی ثابتی محدود نمی‌شود.",
    image: "/img/build-school.webp",
    alt: "ساختمان مدرسه در حال ساخت",
    donorCount: 5,
    donors: [
      { id: "education-donor-1", name: "نگار نمونه", amount: 2500000, date: "2026-10-22" },
      { id: "education-donor-2", name: null, amount: 1500000, date: "2026-10-20" },
      { id: "education-donor-3", name: null, amount: 800000, date: "2026-10-17" },
      { id: "education-donor-4", name: "کامران نمونه", amount: 600000, date: "2026-10-12" },
      { id: "education-donor-5", name: null, amount: 400000, date: "2026-10-08" },
    ],
    reviews: [
      { name: "حامی نمونه", rating: 5, comment: "ساخت فضای آموزشی مناسب می‌تواند مسیر یادگیری دانش‌آموزان را هموارتر کند." },
      { name: "حامی نمونه", rating: 4, comment: "امیدوارم این همراهی به فراهم‌شدن فرصت‌های آموزشی بهتر کمک کند." },
    ],
    updates: [
      { date: "۱۴۰۵/۰۹/۰۹", title: "نمونه: اولویت‌های مدرسه‌سازی", description: "جزئیات محل، دامنه و برآورد هر پروژه پس از نیازسنجی و تأیید کانون منتشر می‌شود." },
      { date: "۱۴۰۵/۰۸/۲۰", title: "نمونه: گزارش پیشرفت پروژه", description: "گزارش اجرایی و تصویری پس از نهایی‌شدن اطلاعات پروژه در این بخش قرار می‌گیرد." },
    ],
  },
  {
    slug: "education-support",
    title: "آموزش و پشتیبانی",
    category: "آموزش و پشتیبانی",
    description: "پشتیبانی پیوسته از یادگیری دانش‌آموزان؛ از دسترسی به ابزار و منابع آموزشی تا همراهی متناسب با نیازهای هر منطقه.",
    detail: "این پویش بر پشتیبانی از مسیر تحصیل تمرکز دارد؛ از فراهم‌کردن ابزار و منابع یادگیری تا همراهی با برنامه‌های آموزشی مکمل. اولویت‌ها باید با نیازسنجی محلی تعیین شوند تا حمایت‌ها با نیازهای واقعی دانش‌آموزان هماهنگ باشند. جزئیات برنامه‌ها و گزارش نتایج پس از تأیید کانون منتشر می‌شود. این پویش همیشگی است و به زمان پایان یا هدف مالی ثابتی محدود نمی‌شود.",
    image: "/img/writeware.jpg",
    alt: "نوشت‌افزار و ابزارهای یادگیری دانش‌آموزان",
    donorCount: 5,
    donors: [
      { id: "education-support-donor-1", name: "همراه نمونه ۱", amount: 1800000, date: "2026-11-24" },
      { id: "education-support-donor-2", name: null, amount: 1000000, date: "2026-11-20" },
      { id: "education-support-donor-3", name: null, amount: 750000, date: "2026-11-16" },
      { id: "education-support-donor-4", name: "همراه نمونه ۲", amount: 500000, date: "2026-11-12" },
      { id: "education-support-donor-5", name: null, amount: 300000, date: "2026-11-08" },
    ],
    reviews: [
      { name: "حامی نمونه", rating: 5, comment: "پشتیبانی آموزشی وقتی با نیاز دانش‌آموزان هماهنگ باشد، اثر ماندگارتری دارد." },
      { name: "حامی نمونه", rating: 5, comment: "خوشحالم که می‌توانم در فراهم‌شدن فرصت‌های یادگیری همراه باشم." },
    ],
    updates: [
      { date: "۱۴۰۵/۰۹/۰۹", title: "نمونه: اولویت‌های پشتیبانی آموزشی", description: "برنامه‌های این پویش پس از نیازسنجی محلی و تأیید کانون معرفی و گزارش می‌شوند." },
      { date: "۱۴۰۵/۰۸/۲۰", title: "نمونه: گزارش فعالیت‌ها", description: "جزئیات ابزارها و برنامه‌های آموزشی پس از نهایی‌شدن اطلاعات اجرایی در این بخش منتشر می‌شود." },
    ],
  },
  {
    slug: "green-future",
    title: "سهمی برای آینده‌ای سبزتر",
    category: "محیط زیست و معیشت پایدار",
    description: "همراهی همیشگی با نهال‌کاری محلی و مراقبت از طبیعت برای تقویت تاب‌آوری جوامع.",
    detail: "پویش سهمی برای آینده‌ای سبزتر از مشارکت محلی در کاشت و مراقبت از نهال‌ها پشتیبانی می‌کند. انتخاب نهال متناسب با اقلیم و توجه به نگهداری آن، بخشی از این مسیر است. این پویش به یک بازه زمانی یا مبلغ هدف محدود نیست و همراهی در آن همواره ادامه دارد.",
    image: "/img/donate-tree.jpeg",
    alt: "نهال میوه برای همراهی با طبیعت و معیشت پایدار",
    donorCount: 5,
    donors: [
      { id: "green-donor-1", name: "هانیه نمونه", amount: 3000000, date: "2026-10-21" },
      { id: "green-donor-2", name: null, amount: 1200000, date: "2026-10-19" },
      { id: "green-donor-3", name: null, amount: 600000, date: "2026-10-15" },
      { id: "green-donor-4", name: "فرهاد نمونه", amount: 500000, date: "2026-10-11" },
      { id: "green-donor-5", name: null, amount: 300000, date: "2026-10-07" },
    ],
    reviews: [
      { name: "حامی نمونه", rating: 5, comment: "توجه به مراقبت از نهال‌ها در کنار کاشت، این همراهی را ارزشمند می‌کند." },
      { name: "حامی نمونه", rating: 5, comment: "هر قدم برای طبیعت، می‌تواند بخشی از آینده‌ای پایدارتر باشد." },
    ],
    updates: [
      { date: "۱۴۰۵/۰۷/۱۸", title: "توجه به مراقبت از نهال‌ها", description: "برنامه همراهی، مراقبت و انتخاب گونه‌های سازگار با شرایط هر منطقه را در اولویت قرار می‌دهد." },
      { date: "۱۴۰۵/۰۶/۲۵", title: "همراهی جامعه محلی", description: "گفت‌وگو با همراهان محلی برای شناخت نیازها و فراهم‌کردن زمینه مشارکت پیوسته دنبال می‌شود." },
    ],
  }
];

export function getPoyesh(slug: string) {
  return poyeshes.find((poyesh) => poyesh.slug === slug);
}

export function formatPoyeshAmount(amount: number) {
  return new Intl.NumberFormat("fa-IR").format(amount);
}