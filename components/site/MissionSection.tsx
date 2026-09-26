import {
  AiVisionRecognitionIcon,
  AnalyticsUpIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";

export default function MissionSection() {
  return (
    <section className="px-20 py-10 h-110 flex gap-3">
      <div className="w-1/3 h-full overflow-hidden relative rounded-2xl">
        <Image
          src={"/img/helping-hand.webp"}
          fill
          className="object-cover object-center"
          alt="کمک به نیازمندان"
        />
      </div>
      <div className="w-1/3 h-full space-y-3">
        <div className="h-1/4 bg-white flex items-center justify-between rounded-2xl p-5">
          <p className="font-black text-3xl">۸,۵۰۰+</p>
          <h3 className="text-sm">کمک‌های پزشکی ارائه‌شده</h3>
        </div>
        <div className="h-3/4 bg-white rounded-2xl flex flex-col justify-between p-5">
          <div className="space-y-5">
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
      <div className="w-1/3 h-full space-y-3">
        <div className="h-1/4 bg-white flex items-center justify-between rounded-2xl p-5">
          <p className="font-black text-3xl">1۲,۰۰۰+</p>
          <h3 className="text-sm">کودکان حمایت شده</h3>
        </div>
        <div className="h-3/4 bg-white rounded-2xl flex flex-col justify-between p-5">
          <div className="space-y-5">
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
