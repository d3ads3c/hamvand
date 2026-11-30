import { AlmsIcon, HeartHandshakeIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";

export default function StatGrid() {
  return (
    <section className="flex w-full flex-col gap-4 px-5 py-5 sm:px-10 lg:h-130 lg:flex-row lg:items-center lg:gap-5 lg:px-20">
      <div className="w-full space-y-3 lg:h-full lg:w-1/3">
        <div className="relative aspect-4/3 overflow-hidden rounded-2xl lg:aspect-auto lg:h-1/2 lg:min-h-1/2">
          <Image
            src={"/img/charity-donate.png"}
            fill
            className="object-cover object-center"
            alt="همیاری و خیرخواهی"
          />
        </div>
        <div className="flex min-h-75 flex-col justify-between gap-6 rounded-2xl bg-white p-5 sm:p-6 lg:h-1/2 lg:min-h-1/2">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/10 bg-slate-50 p-4 sm:p-5">
            <h4 className="text-3xl font-bold sm:text-4xl">200+</h4>
            <h3 className="text-sm">خیرخواه فعال</h3>
          </div>
          <div>
            <h2 className="font-bold text-xl">
              تشکیل شده از بهترین جوامع خیرین
            </h2>
            <p className="text-sm mt-3">
              با پروژه های تعریف شده تلاش می کنیم مدرسه بسازیم، از مدارس ساخته
              شده پشتیبانی کنیم و سطح آموزش را بالا ببریم. کار آفرین باشیم و در
              ارتقاء توانمندی خانواده های هدف بکوشیم.
            </p>
          </div>
        </div>
      </div>
      <div className="w-full lg:h-full lg:w-1/3">
        <div className="flex min-h-110 flex-col justify-between gap-6 rounded-2xl bg-white p-5 sm:p-6 lg:h-full lg:min-h-123">
          <HugeiconsIcon
            icon={AlmsIcon}
            size={56}
            className="text-primary sm:size-17.5"
          />
          <div>
            <h2 className="font-bold text-xl">حمایت دلسوزانه</h2>
            <p className="text-sm mt-3">
              ما کمک‌های ضروری را با احترام، مراقبت و کرامت به خانواده‌های
              نیازمند می‌رسانیم.
            </p>
          </div>
          <div className="flex min-h-36 flex-col justify-between gap-5 rounded-xl border border-black/10 bg-slate-50 p-4 sm:p-5">
            <h4 className="text-4xl font-bold sm:text-5xl">20,000+</h4>
            <h3 className="mt-4 text-sm sm:mt-8 lg:mt-20 lg:pl-15">
              بیش از 20,000 ارسال کتب های درسی و غیردرسی، فرهنگنامه، کفش، نوشت
              افزار و ... ارسال شده است
            </h3>
          </div>
        </div>
      </div>
      <div className="w-full space-y-3 lg:h-full lg:w-1/3">
        <div className="flex min-h-75 flex-col justify-between gap-6 rounded-2xl bg-white p-5 sm:p-6 lg:h-1/2 lg:min-h-1/2">
          <HugeiconsIcon
            icon={HeartHandshakeIcon}
            size={56}
            className="text-primary sm:size-17.5"
          />
          <div>
            <h2 className="font-bold text-xl">شفاف و قابل اعتماد</h2>
            <p className="text-sm mt-3">
              هر کمک شما با گزارش‌دهی شفاف و دقیق، در مسیر درست و برای ایجاد
              تغییری واقعی به کار گرفته می‌شود.
            </p>
          </div>
        </div>
        <div className="relative aspect-4/3 overflow-hidden rounded-2xl lg:aspect-auto lg:h-1/2 lg:min-h-1/2">
          <Image
            src={"/img/handshake.webp"}
            fill
            className="object-cover object-center"
            alt="همیاری و خیرخواهی"
          />
        </div>
      </div>
    </section>
  );
}
