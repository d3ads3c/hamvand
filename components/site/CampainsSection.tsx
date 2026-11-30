import Image from "next/image";
import Link from "next/link";

export default function CampainsSection() {
  return (
    <section className="px-5 pt-10 sm:px-10 sm:pt-14 lg:px-20 lg:pt-18">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
        <div className="w-full md:w-1/2">
          <div className="bg-white w-fit text-primary text-sm font-bold rounded-full py-2 px-5">
            <h1>کمپین های هموند</h1>
          </div>
          <h2 className="mt-5 text-3xl font-black leading-tight sm:mt-7 sm:text-4xl lg:mt-8 lg:text-5xl">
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
      <div className="my-10 space-y-5">
        <div className="flex flex-col gap-5 rounded-3xl bg-white p-4 sm:p-5 lg:flex-row lg:items-center lg:gap-6">
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl lg:aspect-auto lg:h-70 lg:w-1/2">
            <Image
              src={"/img/donate-tree.jpeg"}
              fill
              className="object-center object-cover"
              alt="اهدای درخت به بلوچستان"
            />
          </div>
          <div className="w-full space-y-5 lg:w-1/2 lg:space-y-12">
            <h2 className="text-xl font-bold leading-snug sm:text-2xl">
              پویش هر خانه بلوچ یک نهال میوه
            </h2>
            <p className="text-sm leading-7 sm:pl-0 lg:pl-20">
              با خرید هزینه کاشت یک نهال درخت میوه در خانه یک روستایی هم وطن،
              قدمی برای داشتن خانه ای بزرگتر و توانمند کردن خانواده بر میداریم.
              این درخت به نام و یاد شما یا عزیزتان و یا به مناسب های موردعلاقه
              تان کاشته خواهد شد و سند آن برایتان ارسال می شود و می توانید
              سالانه شاهد رشد آن باشید. 
            </p>
            <div className="mt-2 lg:mt-10">
              <Link
                href="/campaigns/tree"
                className="bg-primary text-white py-3 px-8 rounded-full shadow-xl shadow-primary/40"
              >
                شروع حمایت
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5 rounded-3xl bg-white p-4 sm:p-5 lg:flex-row lg:items-center lg:gap-6">
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl lg:aspect-auto lg:h-70 lg:w-1/2">
            <Image
              src={"/img/donate-school.jpg"}
              fill
              className="object-center object-cover"
              alt="اهدای درخت به بلوچستان"
            />
          </div>
          <div className="w-full space-y-5 lg:w-1/2 lg:space-y-12">
            <h2 className="text-xl font-bold leading-snug sm:text-2xl">
              دبیرستان دخترانه ایراندخت
            </h2>
            <p className="text-sm leading-7 sm:pl-0 lg:pl-20">
              تاسیس دبیرستان شبانه روزی و تهیه نوشت افزار دانش آموزان 20 پارچه
              آبادی برای سال تحصیلی 1405-1406
            </p>
            <div className="mt-2 lg:mt-10">
              <Link
                href="/campaigns/school"
                className="bg-primary text-white py-3 px-8 rounded-full shadow-xl shadow-primary/40"
              >
                شروع حمایت
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
