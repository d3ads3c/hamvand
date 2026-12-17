import Image from "next/image";
import { InstagramIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export default function BannerSection() {
  return (
    <section className="px-5 py-4 sm:px-10 sm:py-5 lg:px-20">
      <div className="relative flex min-h-120 flex-col justify-end overflow-hidden rounded-4xl bg-white p-3 sm:min-h-136 sm:p-5 lg:min-h-152">
        <Image
          src={"/img/banner-hands.jpg"}
          fill
          className="object-cover object-center"
          sizes="100vw"
          quality={100}
          alt="کمک و نیکوکاری"
        />
        <div className="relative z-10 w-full rounded-3xl bg-white p-5 sm:max-w-xl sm:p-7 lg:w-[38%] lg:p-8">
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-linear-to-r from-fuchsia-600/10 via-pink-500/10 to-amber-400/15 px-4 py-2.5 text-xs font-bold text-pink-700 sm:px-5 sm:py-3 sm:text-sm">
            <HugeiconsIcon icon={InstagramIcon} size={18} />
            <p>صفحه اینستاگرام هموند</p>
          </div>
          <h3 className="my-4 text-center text-xl font-black leading-snug sm:text-2xl">
            از اخبار، کمپین‌ها و روایت‌های نیکوکاری هموند باخبر شوید
          </h3>
          <div className="mx-auto w-fit pt-5 pb-3">
            <a
              href="https://instagram.com/k_hamvand"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-linear-to-tr from-fuchsia-600 via-pink-500 to-amber-400 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-pink-500/20 transition-transform duration-200 hover:scale-105 sm:px-8"
              aria-label="مشاهده صفحه اینستاگرام هموند"
            >
              ورود به اینستاگرام
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
