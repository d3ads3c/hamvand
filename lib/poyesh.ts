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
    title: "همراهی پایدار با آموزش",
    category: "آموزش",
    description: "پشتیبانی پیوسته از فرصت یادگیری، ابزار آموزشی و مسیر تحصیل کودکان و نوجوانان در جوامع کم‌برخوردار.",
    detail: "پویش همراهی پایدار با آموزش، مسیری همیشگی برای پشتیبانی از نیازهای آموزشی کودکان و نوجوانان است. حمایت‌ها می‌توانند با توجه به نیازهای هر جامعه محلی، به فراهم‌کردن ابزار یادگیری، فضای مناسب و فرصت ادامه تحصیل کمک کنند. این پویش زمان پایان یا هدف مالی ثابتی ندارد و همواره امکان همراهی در آن فراهم است.",
    image: "/img/donate-school.jpg",
    alt: "فضای آموزشی برای پشتیبانی از تحصیل دانش‌آموزان",
    donorCount: 5,
    donors: [
      { id: "education-donor-1", name: "نگار نمونه", amount: 2500000, date: "2026-10-22" },
      { id: "education-donor-2", name: null, amount: 1500000, date: "2026-10-20" },
      { id: "education-donor-3", name: null, amount: 800000, date: "2026-10-17" },
      { id: "education-donor-4", name: "کامران نمونه", amount: 600000, date: "2026-10-12" },
      { id: "education-donor-5", name: null, amount: 400000, date: "2026-10-08" },
    ],
    reviews: [
      { name: "حامی نمونه", rating: 5, comment: "پشتیبانی از آموزش، همراهی با فرصت‌های ماندگار برای نسل آینده است." },
      { name: "حامی نمونه", rating: 4, comment: "خوشحالم که می‌توانم در مسیر یادگیری دانش‌آموزان سهمی داشته باشم." },
    ],
    updates: [
      { date: "۱۴۰۵/۰۷/۲۰", title: "تداوم پشتیبانی آموزشی", description: "نیازهای آموزشی با همراهی جوامع محلی بررسی می‌شوند تا حمایت‌ها متناسب با شرایط هر منطقه ادامه پیدا کند." },
      { date: "۱۴۰۵/۰۶/۲۸", title: "آماده‌سازی ابزار یادگیری", description: "برنامه‌ریزی برای پشتیبانی از ابزارهای موردنیاز دانش‌آموزان در طول سال تحصیلی ادامه دارد." },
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
  },
  {
    slug: "family-wellbeing",
    title: "پشتیبانی از سلامت و رفاه خانواده‌ها",
    category: "سلامت و رفاه",
    description: "همراهی پیوسته با خانواده‌ها برای دسترسی بهتر به نیازهای ضروری و مراقبت‌های پایه.",
    detail: "این پویش برای پشتیبانی از نیازهای ضروری و مراقبت‌های پایه خانواده‌ها شکل گرفته است. همراهی‌ها با توجه به شرایط هر جامعه و با حفظ کرامت افراد برنامه‌ریزی می‌شوند. پویش همیشه فعال است و برای همراهی در آن زمان پایان یا سقف مالی مشخصی در نظر گرفته نشده است.",
    image: "/img/helping-hand.webp",
    alt: "همراهی برای پشتیبانی از خانواده‌ها",
    donorCount: 5,
    donors: [
      { id: "wellbeing-donor-1", name: "الهام نمونه", amount: 2000000, date: "2026-10-23" },
      { id: "wellbeing-donor-2", name: null, amount: 1000000, date: "2026-10-19" },
      { id: "wellbeing-donor-3", name: null, amount: 500000, date: "2026-10-14" },
      { id: "wellbeing-donor-4", name: "امید نمونه", amount: 400000, date: "2026-10-10" },
      { id: "wellbeing-donor-5", name: null, amount: 250000, date: "2026-10-05" },
    ],
    reviews: [
      { name: "حامی نمونه", rating: 5, comment: "برایم مهم است که کمک‌ها با توجه به نیاز هر خانواده انجام شود." },
      { name: "حامی نمونه", rating: 4, comment: "همراهی مستمر می‌تواند در زمان نیاز پشتوانه‌ای ارزشمند باشد." },
    ],
    updates: [
      { date: "۱۴۰۵/۰۷/۱۶", title: "شناخت نیازهای ضروری", description: "گفت‌وگو با جامعه محلی برای شناخت اولویت‌ها و برنامه‌ریزی حمایت متناسب ادامه دارد." },
      { date: "۱۴۰۵/۰۶/۲۲", title: "تداوم مسیر همیاری", description: "امکان مشارکت پیوسته برای پشتیبانی از نیازهای ضروری خانواده‌ها فراهم است." },
    ],
  },
];

export function getPoyesh(slug: string) {
  return poyeshes.find((poyesh) => poyesh.slug === slug);
}

export function formatPoyeshAmount(amount: number) {
  return new Intl.NumberFormat("fa-IR").format(amount);
}