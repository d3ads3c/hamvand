"use client";

import {
  AiVisionRecognitionIcon,
  AnalyticsUpIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Vision = {
  title: string;
  text: string;
};

const visions: Vision[] = [
  {
    title: "چشم‌انداز بیرونی",
    text: "در مناطق هدف کانون هموند به واسطه اقدامات کانون و سایر دست اندرکاران، دختران و پسران به ویژه دختران بازمانده از تحصیل از زندگی ---- برخوردارند. زمینه برای افزایش تعداد متخصصان آماده است. افراد محلی از اعتماد به نفس بالاتری بهره مند هستند. إرآمد آنها افزایش یافته و در عین حال ساکنان توجه خاصی به محیط زیست داشته و فرهنگ محلی ارتقاع یافته است",
  },
  {
    title: "چشم‌انداز درونی",
    text: "کانون هموند زیرساخت های خود را در همه زمینه ها تقویت کرده است. ارتباطات سازمان یافته ای دارد و با ---- داخلی و خارجی ارتباط برقرارکرده است. در عین حال ساختار منسجمی در هموند ایجاد شده و توان آن برای جذب کمک عا بیشتر شده است. ",
  },
];

export default function MissionSection() {
  const [selectedVision, setSelectedVision] = useState<Vision | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedVision) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedVision(null);
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      previousFocus?.focus();
    };
  }, [selectedVision]);

  return (
    <section className="px-5 py-12 sm:px-10 sm:py-16 lg:px-20">
      <div className="mx-auto">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="w-fit rounded-full bg-primary/10 px-4 py-2 text-sm font-bold text-primary">
              درباره مسیر هموند
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
              چشم‌انداز هموند
            </h2>
            <p className="mt-4 text-sm leading-7 text-black/60 sm:text-base sm:leading-8">
              همراه هم هستیم تا فرصت‌های بهتر و آینده‌ای روشن‌تر برای همه
              بسازیم.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 md:w-full md:max-w-max">
            <article className="rounded-2xl border border-black/5 bg-white p-4 sm:p-5">
              <p className="text-2xl font-black text-primary sm:text-3xl">
                ۱۲,۰۰۰+
              </p>
              <h3 className="mt-1 text-xs leading-6 text-black/60 sm:text-sm">
                کودکان حمایت‌شده
              </h3>
            </article>
          </div>
        </div>

        <div className="mt-7 grid gap-4 lg:grid-cols-12">
          <div className="relative min-h-90 overflow-hidden rounded-3xl bg-black sm:min-h-110 lg:col-span-5 lg:min-h-140">
            <Image
              src="/img/build-school.webp"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
              alt="دست‌هایی که برای کمک و همیاری کنار هم قرار گرفته‌اند"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-black/5" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <span className="inline-flex rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-bold backdrop-blur-sm">
                امید، آموزش، همراهی
              </span>
              <h3 className="mt-4 max-w-md text-2xl font-black leading-snug sm:text-3xl">
                آینده‌ای بهتر، با قدم‌های کوچک و همراهی همدلانه
              </h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-white/80">
                هر همراهی می‌تواند راهی تازه برای رشد و توانمندی یک جامعه باز
                کند.
              </p>
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-7">
            <section
              aria-labelledby="hamvand-vision-heading"
              className="rounded-3xl border border-black/5 bg-white p-5 sm:p-7"
            >
              <div className="flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <HugeiconsIcon icon={AiVisionRecognitionIcon} size={27} />
                </span>
                <div>
                  <p className="text-xs font-bold text-primary">رو به آینده</p>
                  <h3
                    id="hamvand-vision-heading"
                    className="mt-1 text-xl font-black"
                  >
                    چشم‌انداز ما از پایان 1405 تا پایان 1407
                  </h3>
                </div>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {visions.map((vision, index) => (
                  <article
                    key={vision.title}
                    className="flex flex-col rounded-2xl bg-background p-4 sm:p-5"
                  >
                    <span className="text-xs font-black text-primary">
                      {new Intl.NumberFormat("fa-IR", {
                        minimumIntegerDigits: 2,
                      }).format(index + 1)}
                    </span>
                    <h4 className="mt-2 font-bold">{vision.title}</h4>
                    <p className="mt-2 line-clamp-5 text-sm leading-6 text-black/65">
                      {vision.text}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedVision(vision)}
                      aria-label={`بیشتر بخوانید: ${vision.title}`}
                      className="mt-4 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-primary/25 px-4 py-2 text-sm font-bold text-primary transition-colors hover:border-primary hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      بیشتر بخوانید
                      <span aria-hidden="true">←</span>
                    </button>
                  </article>
                ))}
              </div>
            </section>

            <article className="rounded-3xl bg-primary p-5 text-white sm:p-7">
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                  <HugeiconsIcon icon={AnalyticsUpIcon} size={27} />
                </span>
                <div>
                  <p className="text-xs font-bold text-white/70">تعهد ما</p>
                  <h3 className="mt-1 text-xl font-black">ماموریت هموند</h3>
                  <p className="mt-3 text-xs md:text-sm leading-7 text-white/85">
                    کانون همیاری و نیکوکاری هموند یک گروه هدفمند مرکب از افراد
                    علاقه مند است که در جهت ارتقای سطح زندگی مردم مناطق محروم در
                    استان های هدف (تهران، سیستان و بلوچسنان و خوزستان) از طریق
                    مدرسه سازی، ارتقای کیفیت آموزشی، کارآفرینی و توانمندی تلاش
                    می کند.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>

      {selectedVision && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedVision(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="vision-dialog-title"
            className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelectedVision(null)}
              aria-label="بستن متن چشم‌انداز"
              className="absolute left-5 top-5 flex size-10 items-center justify-center rounded-full bg-background text-xl transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary sm:left-7 sm:top-7"
            >
              ×
            </button>
            <p className="text-sm font-bold text-primary">چشم‌انداز هموند</p>
            <h2
              id="vision-dialog-title"
              className="mt-3 pl-12 text-2xl font-black"
            >
              {selectedVision.title}
            </h2>
            <p className="mt-5 text-sm leading-8 text-black/70 sm:text-base">
              {selectedVision.text}
            </p>
          </section>
        </div>
      )}
    </section>
  );
}
