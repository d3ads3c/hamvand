import { Tree } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="px-20 py-5">
      <div className="rounded-4xl w-full h-150 p-8 relative flex justify-between items-end overflow-hidden">
        <Image
          src={"/img/hero-bg.png"}
          fill
          className="object-center object-cover absolute top-0 right-0"
          alt="Hero Background hamvand"
          quality={100}
        />
        <div className="z-10">
          <div className="bg-white w-fit text-primary text-sm font-bold rounded-full py-2 px-5">
            <h1>کانون همیاری و نیکوکاری هموند</h1>
          </div>
          <h2 className="text-5xl leading-15 font-bold my-5 text-white">
            همراه هموند؛ کمک
            <br />
            رسانی به مناطق نیازمند
          </h2>
          <p className="text-sm font-light text-white w-2/3">
            کانون همیاری و نیکوکاری هموند همراه با خیرین نیکوکار در سراسر کشور
            توانسته در استان های بسیاری به یاری مناطق و افراد کم برخوردار برسد.
          </p>
        </div>
        <div className="z-10 bg-white rounded-4xl w-1/3 p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <div className="size-3 rounded-full bg-primary shadow-xl shadow-primary/70"></div>
              <h4>کمپین فعال</h4>
            </div>
            <p className="text-sm font-medium">مرداد ۱۴۰۵</p>
          </div>
          <div className="mt-8">
            <div className="size-15 rounded-full bg-primary/20 flex items-center justify-center">
              <HugeiconsIcon icon={Tree} size={30} className="text-primary" />
            </div>
            <h3 className="font-black my-6 text-4xl">
              هرخانه بلوچ، یک نهال میوه
            </h3>
            <p className="my-4 text-gray-500 text-sm">
              به نام خود یا عزیزتان
              <br /> درخانه هموطن بلوچ یک نهال بکارید
            </p>
            <div className="pt-5">
              <Link
                href={"/donate"}
                className="bg-primary shadow-xl shadow-primary/50 text-sm rounded-full py-3 px-9 text-white"
              >
                شروع حمایت
              </Link>
            </div>
          </div>
        </div>
        <div className="z-5 absolute top-0 right-0 w-full h-full bg-linear-0 from-black/50 to-black/10"></div>
      </div>
    </section>
  );
}
