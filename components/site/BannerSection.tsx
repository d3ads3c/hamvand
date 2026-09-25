import Image from "next/image";
import Link from "next/link";

export default function BannerSection() {
  return (
    <section className="px-20 py-5">
      <div className="bg-white rounded-4xl p-3 flex flex-col h-120 overflow-hidden justify-end relative">
        <Image
          src={"/img/banner-hands.jpg"}
          fill
          className="object-cover object-center"
          sizes="100%"
          quality={100}
          alt="کمک و نیکوکاری"
        />
        <div className="bg-white rounded-3xl p-5 z-10 w-1/3 shadow-xl">
          <div className="bg-primary/10 rounded-full font-bold mx-auto text-sm w-fit py-3 px-5 text-primary">
            <p>در ارتباط باشید</p>
          </div>
          <h3 className="text-center font-black text-2xl my-4">
            از اخبار و کمپین های کانون هموند سریع باخبر بشوید!
          </h3>
          <div className="w-fit mx-auto pt-5 pb-3">
            <Link
              href={"#"}
              className="bg-primary py-3 px-8 text-sm rounded-full mx-auto hover:scale-110 duration-200 text-white shadow-xl shadow-primary/40"
            >
              ورود به اپلیکیشن
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
