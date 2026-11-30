export type DonationCampaign = {
  slug: string;
  title: string;
  status: string;
  description: string;
  detail: string;
  image: string;
  alt: string;
  targetAmount: number;
  raisedAmount: number;
};

export type DonationWorkgroup = {
  name: string;
  campaigns: DonationCampaign[];
};

export const donationWorkgroups: DonationWorkgroup[] = [
  {
    name: "کارگروه تحصیلی",
    campaigns: [
      {
        slug: "education-classroom",
        title: "تجهیز کلاس درس روستایی",
        status: "نمونه نمایشی",
        description: "فراهم‌کردن میز، صندلی و ابزار آموزشی برای کلاس‌های درس در مناطق کم‌برخوردار.",
        detail: "این نمونه کمپین برای نمایش پشتیبانی از فضای آموزشی طراحی شده است. حمایت‌ها می‌توانند به تهیه تجهیزات پایه کلاس و ابزار یادگیری اختصاص پیدا کنند.",
        image: "/img/donate-school.jpg",
        alt: "فضای آموزشی برای نمایش نمونه کمپین تجهیز کلاس",
        targetAmount: 180000000,
        raisedAmount: 73500000,
      },
      {
        slug: "education-supplies",
        title: "بسته نوشت‌افزار برای دانش‌آموزان",
        status: "نمونه نمایشی",
        description: "تهیه دفتر، نوشت‌افزار و لوازم پایه یادگیری برای شروعی آماده‌تر در سال تحصیلی.",
        detail: "این نمونه کمپین برای نمایش پشتیبانی از لوازم آموزشی است. مبلغ و اطلاعات پیشرفت صرفاً برای پیش‌نمایش رابط کاربری درج شده‌اند.",
        image: "/img/charity-donate.png",
        alt: "نمادی از مشارکت در تهیه لوازم آموزشی",
        targetAmount: 95000000,
        raisedAmount: 42800000,
      },
    ],
  },
  {
    name: "کارگروه طبیعت",
    campaigns: [
      {
        slug: "nature-fruit-trees",
        title: "کاشت نهال میوه بومی",
        status: "نمونه نمایشی",
        description: "همراهی با کاشت نهال‌های سازگار با اقلیم و مراقبت از آن‌ها در ماه‌های نخست.",
        detail: "این نمونه کمپین برای نمایش مسیر کاشت و نگهداری نهال‌های متناسب با اقلیم طراحی شده است. انتخاب گونه و برنامه مراقبت باید با نظر کارشناسان محلی انجام شود.",
        image: "/img/donate-tree.jpeg",
        alt: "نهال میوه برای نمایش نمونه کمپین طبیعت",
        targetAmount: 140000000,
        raisedAmount: 88200000,
      },
      {
        slug: "nature-water-care",
        title: "آبیاری پایدار برای نهال‌ها",
        status: "نمونه نمایشی",
        description: "پشتیبانی از روش‌های کم‌مصرف آبیاری و مراقبت از نهال‌های تازه‌کاشته‌شده.",
        detail: "این نمونه کمپین برای نمایش مراقبت پایدار از نهال‌هاست. راهکارها باید با منابع آب و شرایط هر منطقه هماهنگ شوند.",
        image: "/img/banner-hands.jpg",
        alt: "همراهی جمعی برای مراقبت از طبیعت",
        targetAmount: 125000000,
        raisedAmount: 51600000,
      },
    ],
  },
  {
    name: "کارگروه مسکن",
    campaigns: [
      {
        slug: "housing-safe-roofs",
        title: "بهسازی سقف خانه‌های روستایی",
        status: "نمونه نمایشی",
        description: "کمک به ایمن‌سازی سقف و کاهش آسیب‌پذیری خانه‌ها در برابر بارندگی و گرما.",
        detail: "این نمونه کمپین برای نمایش پشتیبانی از بهسازی مسکن است. ارزیابی فنی و اولویت‌بندی خانه‌ها باید با حضور افراد متخصص و جامعه محلی انجام شود.",
        image: "/img/helping-hand.webp",
        alt: "همیاری برای بهسازی ایمن خانه‌ها",
        targetAmount: 260000000,
        raisedAmount: 104000000,
      },
      {
        slug: "housing-insulation",
        title: "عایق‌کاری و بهبود پنجره‌ها",
        status: "نمونه نمایشی",
        description: "بهبود عایق و پنجره‌ها برای آسایش بیشتر و کاهش اتلاف انرژی در خانه.",
        detail: "این نمونه کمپین برای نمایش اقدامات کوچک بهسازی مسکن طراحی شده است. جزئیات اجرا و هزینه باید پس از بازدید و برآورد فنی تعیین شود.",
        image: "/img/charity-hand.png",
        alt: "نمادی از همیاری برای بهبود شرایط خانه",
        targetAmount: 175000000,
        raisedAmount: 69700000,
      },
    ],
  },
  {
    name: "کارگروه تغذیه",
    campaigns: [
      {
        slug: "nutrition-family-basket",
        title: "سبد خوراک خانواده",
        status: "نمونه نمایشی",
        description: "فراهم‌کردن اقلام غذایی ضروری با توجه به نیاز و شرایط هر خانواده.",
        detail: "این نمونه کمپین برای نمایش پشتیبانی غذایی خانواده‌هاست. محتوا و شیوه توزیع باید بر اساس نیازسنجی محلی و اصول حفظ کرامت طراحی شود.",
        image: "/img/charity-donate.png",
        alt: "نمادی از مشارکت برای تأمین مواد غذایی",
        targetAmount: 160000000,
        raisedAmount: 91300000,
      },
      {
        slug: "nutrition-school-meals",
        title: "تغذیه روزانه دانش‌آموزان",
        status: "نمونه نمایشی",
        description: "پشتیبانی از وعده‌های غذایی مناسب برای دانش‌آموزان در روزهای آموزشی.",
        detail: "این نمونه کمپین برای نمایش برنامه تغذیه دانش‌آموزان طراحی شده است. نوع مواد غذایی باید با نظر کارشناسان و متناسب با نیازهای سنی تعیین شود.",
        image: "/img/donate-school.jpg",
        alt: "فضای آموزشی برای نمایش نمونه پویش تغذیه دانش‌آموزان",
        targetAmount: 210000000,
        raisedAmount: 128000000,
      },
    ],
  },
];
