import { AlmsIcon, HeartHandshakeIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";

export default function StatGrid() {
  return (
    <section className="px-20 py-5 flex items-center gap-5 w-full h-130">
      <div className="w-1/3 h-full space-y-3">
        <div className="min-h-1/2 h-1/2 rounded-2xl relative overflow-hidden">
          <Image
            src={"/img/charity-donate.png"}
            fill
            className="object-cover object-center"
            alt="همیاری و خیرخواهی"
          />
        </div>
        <div className="h-1/2 bg-white rounded-2xl flex flex-col justify-between p-5">
          <div className="bg-slate-50 rounded-xl p-5 border border-black/10 flex items-center justify-between">
            <h4 className="font-bold text-4xl">120+</h4>
            <h3 className="text-sm">خیرخواه فعال</h3>
          </div>
          <div>
            <h2 className="font-bold text-xl">
              تشکیل شده از بهترین جوامع خیرین
            </h2>
            <p className="text-sm mt-3">
              با بیش از 500 برنامه محلی، جوامع را از طریق کمک‌های غذایی، حمایت
              پایدار و توانمندسازی تقویت می‌کنیم.
            </p>
          </div>
        </div>
      </div>
      <div className="w-1/3 h-full">
        <div className="h-full bg-white rounded-2xl flex flex-col justify-between p-5">
          <HugeiconsIcon icon={AlmsIcon} size={70} className="text-primary" />
          <div>
            <h2 className="font-bold text-xl">حمایت دلسوزانه</h2>
            <p className="text-sm mt-3">
              ما کمک‌های ضروری را با احترام، مراقبت و کرامت به خانواده‌های
              نیازمند می‌رسانیم.
            </p>
          </div>
          <div className="bg-slate-50 rounded-xl p-5 border border-black/10 flex flex-col justify-between">
            <h4 className="font-bold text-5xl">50,000+</h4>
            <h3 className="text-sm mt-20">
              بیش از ۵۰٬۰۰۰ وعده غذا تحویل داده شده است.
            </h3>
          </div>
        </div>
      </div>
      <div className="w-1/3 h-full space-y-3">
        <div className="h-1/2 bg-white rounded-2xl flex flex-col justify-between p-5">
          <HugeiconsIcon
            icon={HeartHandshakeIcon}
            size={70}
            className="text-primary"
          />
          <div>
            <h2 className="font-bold text-xl">شفاف و قابل اعتماد</h2>
            <p className="text-sm mt-3">
              هر کمک شما با گزارش‌دهی شفاف و دقیق، در مسیر درست و برای ایجاد
              تغییری واقعی به کار گرفته می‌شود.
            </p>
          </div>
        </div>
        <div className="min-h-1/2 h-1/2 rounded-2xl relative overflow-hidden">
          <Image
            src={"/img/charity-hand.png"}
            fill
            className="object-cover object-center"
            alt="همیاری و خیرخواهی"
          />
        </div>
      </div>
    </section>
  );
}
