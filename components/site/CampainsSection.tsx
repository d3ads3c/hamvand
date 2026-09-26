import Image from "next/image";
import Link from "next/link";

export default function CampainsSection() {
  return (
    <section className="px-20 pt-18">
      <div className="flex items-center justify-between">
        <div className="w-1/2">
          <div className="bg-white w-fit text-primary text-sm font-bold rounded-full py-2 px-5">
            <h1>کمپین های هموند</h1>
          </div>
          <h2 className="font-black mt-8 leading-18 text-5xl">
            حمایت شما
            <br /> زندگی را معنا می دهد
          </h2>
        </div>
        <div className="w-1/2">
          <p className="text-sm">
            برنامه‌هایی را بررسی کنید که مستقیماً بر زندگی خانواده‌ها و جوامع
            تأثیر می‌گذارند. هر کمکی که شما می‌کنید، گامی در جهت ایجاد تغییری
            واقعی و قابل‌اندازه‌گیری است.
          </p>
        </div>
      </div>
      <div className="my-10 space-y-5">
        <div className="rounded-3xl p-5 bg-white flex items-center gap-6">
          <div className="w-1/2 rounded-2xl overflow-hidden relative h-70">
            <Image
              src={"/img/donate-tree.jpeg"}
              fill
              className="object-center object-cover"
              alt="اهدای درخت به بلوچستان"
            />
          </div>
          <div className="w-1/2 space-y-12">
            <h2 className="text-2xl font-bold">
              پویش هر خانه بلوچ یک نهال میوه
            </h2>
            <p className="text-sm pl-20">
              با بیش از ۵۰۰ برنامه محلی، جوامع را از طریق کمک‌های غذایی، حمایت
              پایدار و توانمندسازی تقویت می‌کنیم.
            </p>
            <div className="mt-10">
              <Link
                href="/campaigns/tree"
                className="bg-primary text-white py-3 px-8 rounded-full shadow-xl shadow-primary/40"
              >
                شروع حمایت
              </Link>
            </div>
          </div>
        </div>
        <div className="rounded-3xl p-5 bg-white flex items-center gap-6">
          <div className="w-1/2 rounded-2xl overflow-hidden relative h-70">
            <Image
              src={"/img/donate-school.jpg"}
              fill
              className="object-center object-cover"
              alt="اهدای درخت به بلوچستان"
            />
          </div>
          <div className="w-1/2 space-y-12">
            <h2 className="text-2xl font-bold">دبیرستان دخترانه ایراندخت</h2>
            <p className="text-sm pl-20">
              تاسیس دبیرستان شبانه روزی و تهیه نوشت افزار دانش آموزان 20 پارچه
              آبادی برای سال تحصیلی 1405-1406
            </p>
            <div className="mt-10">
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
