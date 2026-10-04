import Image from "next/image";
import Link from "next/link";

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
          <div className="mx-auto w-fit rounded-full bg-primary/10 px-4 py-2.5 text-xs font-bold text-primary sm:px-5 sm:py-3 sm:text-sm">
            <p>در ارتباط باشید</p>
          </div>
          <h3 className="my-4 text-center text-xl font-black leading-snug sm:text-2xl">
            از اخبار و کمپین های کانون هموند سریع باخبر بشوید!
          </h3>
          <div className="w-fit mx-auto pt-5 pb-3">
            <Link
              href={"#"}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-7 py-3 text-sm text-white transition-transform duration-200 hover:scale-105 sm:px-8"
            >
              ورود به اپلیکیشن
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
