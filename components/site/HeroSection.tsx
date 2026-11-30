import { Tree } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="px-5 py-3 sm:px-10 sm:py-5 lg:px-20">
      <div className="relative flex min-h-168 w-full flex-col items-stretch justify-end gap-5 overflow-hidden rounded-4xl p-5 sm:min-h-176 sm:p-8 lg:min-h-160 lg:flex-row lg:items-end lg:justify-between">
        <Image
          src={"/img/hero-bg.png"}
          fill
          sizes="100vw"
          className="absolute right-0 top-0 object-cover object-center"
          alt="Hero Background hamvand"
          quality={100}
        />
        <div className="relative z-10 max-w-3xl">
          <div className="w-fit rounded-full bg-white px-4 py-2 text-xs font-bold text-primary sm:px-5 sm:text-sm">
            <h1>کانون همیاری و نیکوکاری هموند</h1>
          </div>
          <h2 className="my-4 text-3xl font-bold leading-tight text-white sm:my-5 sm:text-4xl lg:text-5xl">
            همراه هموند؛ کمک
            <br />
            رسانی به مناطق نیازمند
          </h2>
          <p className="max-w-2xl text-sm font-light leading-7 text-white sm:text-base sm:leading-8">
            کانون همیاری و نیکوکاری هموند همراه با خیرین نیکوکار در سراسر کشور
            توانسته در استان های بسیاری به یاری مناطق و افراد کم برخوردار برسد.
          </p>
        </div>
        <div className="relative z-10 w-full rounded-3xl bg-white p-5 sm:p-7 lg:w-[36%] lg:rounded-4xl lg:p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <div className="size-3 rounded-full bg-primary shadow-xl shadow-primary/70"></div>
              <h4>کمپین فعال</h4>
            </div>
            <p className="text-sm font-medium">مرداد 1۴۰۵</p>
          </div>
          <div className="mt-5 sm:mt-8">
            <div className="size-15 rounded-full bg-primary/20 flex items-center justify-center">
              <HugeiconsIcon icon={Tree} size={30} className="text-primary" />
            </div>
            <h3 className="my-4 text-2xl font-black sm:my-6 sm:text-3xl lg:text-4xl">
              هرخانه بلوچ، یک نهال میوه
            </h3>
            <p className="my-4 text-sm leading-6 text-gray-500">
              به نام خود یا عزیزتان
              <br /> درخانه هموطن بلوچ یک نهال بکارید
            </p>
            <div className="pt-5">
              <Link href="/donate" className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-7 py-3 text-sm text-white sm:px-9">
                شروع حمایت
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 z-0 bg-linear-to-t from-black/55 via-black/15 to-black/5" />
      </div>
    </section>
  );
}
