import {
  AiVisionRecognitionIcon,
  AnalyticsUpIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";

export default function MissionSection() {
  return (
    <section className="grid grid-cols-1 gap-4 px-5 py-8 sm:px-10 lg:grid-cols-3 lg:px-20 lg:py-10">
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-[440px]">
        <Image
          src={"/img/helping-hand.webp"}
          fill
          className="object-cover object-center"
          alt="کمک به نیازمندان"
        />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <div className="flex min-h-24 items-center justify-between gap-4 rounded-2xl bg-white p-5">
          <p className="text-2xl font-black sm:text-3xl">۸,۵۰۰+</p>
          <h3 className="text-sm">کمک‌های پزشکی ارائه‌شده</h3>
        </div>
        <div className="flex min-h-[320px] flex-col justify-between gap-6 rounded-2xl bg-white p-5 sm:col-span-2 sm:p-6 lg:col-span-1">
          <div className="space-y-4">
            <HugeiconsIcon
              icon={AiVisionRecognitionIcon}
              size={70}
              className="text-primary"
            />
            <h2 className="text-xl font-bold">چشم انداز هموند</h2>
          </div>
          <p className="text-sm">
            ما تلاش می‌کنیم آینده‌ای بسازیم که در آن هر کودک فرصت یادگیری داشته
            باشد، هر خانواده به نیازهای اساسی دسترسی داشته باشد و هر جامعه
            بتواند با امید و امنیت رشد کند.
          </p>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        <div className="flex min-h-24 items-center justify-between gap-4 rounded-2xl bg-white p-5">
          <p className="text-2xl font-black sm:text-3xl">1۲,۰۰۰+</p>
          <h3 className="text-sm">کودکان حمایت شده</h3>
        </div>
        <div className="flex min-h-[320px] flex-col justify-between gap-6 rounded-2xl bg-white p-5 sm:col-span-2 sm:p-6 lg:col-span-1">
          <div className="space-y-4">
            <HugeiconsIcon
              icon={AnalyticsUpIcon}
              size={70}
              className="text-primary"
            />
            <h2 className="text-xl font-bold">ماموریت هموند</h2>
          </div>
          <p className="text-sm">
            ما متعهدیم از جوامع آسیب‌پذیر حمایت کنیم تا با ارائه غذا، آموزش،
            مراقبت‌های بهداشتی و منابع ضروری، آن‌ها بتوانند با شفقت و کرامت
            زندگی کنند و آینده‌ای بهتر بسازند.
          </p>
        </div>
      </div>
    </section>
  );
}
