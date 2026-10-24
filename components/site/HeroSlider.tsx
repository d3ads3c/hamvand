"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    category: "محیط زیست و معیشت پایدار",
    title: "هر خانه بلوچ، یک نهال میوه",
    description:
      "با تهیه نهال میوه در برنامه کاشت محلی همراه شوید؛ قدمی برای طبیعت زنده‌تر و آینده‌ای پایدارتر.",
    image: "/img/donate-tree.jpeg",
    alt: "نهال میوه برای کمپین هر خانه بلوچ یک نهال میوه",
    href: "/campaigns/tree",
    action: "مشاهده پویش",
  },
  {
    category: "آموزش",
    title: "فرصت یادگیری، آینده‌ای روشن‌تر",
    description:
      "با پویش دبیرستان دخترانه ایراندخت، از آموزش و تهیه نوشت‌افزار برای دانش‌آموزان ۲۰ آبادی حمایت کنید.",
    image: "/img/donate-school.jpg",
    alt: "فضای آموزشی برای کمپین دبیرستان دخترانه ایراندخت",
    href: "/campaigns/school",
    action: "حمایت از آموزش",
  },
  {
    category: "سلامت و رفاه",
    title: "همراه خانواده‌ها در روزهای دشوار",
    description:
      "پشتیبانی از نیازهای ضروری، با توجه به شرایط هر جامعه و حفظ کرامت خانواده‌ها دنبال می‌شود.",
    image: "/img/helping-hand.webp",
    alt: "دست‌هایی در کنار هم برای پشتیبانی از خانواده‌ها",
    href: "/programs",
    action: "آشنایی با برنامه‌ها",
  },
  {
    category: "همراهی و مشارکت",
    title: "با هم، قدمی برای تغییر برمی‌داریم",
    description:
      "زمان، دانش و همراهی مالی شما می‌تواند بخشی از مسیر حمایت از جوامع کم‌برخوردار باشد.",
    image: "/img/banner-hands.jpg",
    alt: "دستانی در کنار هم برای همراهی و مشارکت",
    href: "/donate",
    action: "مشارکت در همیاری",
  },
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const activeSlide = slides[activeIndex];

  useEffect(() => {
    if (isPaused || hasFocus || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(intervalId);
  }, [hasFocus, isPaused]);

  function moveSlide(direction: number) {
    setActiveIndex((currentIndex) => (currentIndex + direction + slides.length) % slides.length);
  }

  return (
    <section className="px-5 py-3 sm:px-10 sm:py-5 lg:px-20" aria-label="روایت‌های هموند">
      <div
        dir="rtl"
        className="relative flex min-h-130 w-full flex-col justify-end overflow-hidden rounded-4xl p-5 sm:min-h-145 sm:p-8 lg:min-h-155 lg:p-12"
        aria-roledescription="carousel"
        onFocus={() => setHasFocus(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
        }}
      >
        <Image
          key={activeSlide.image}
          src={activeSlide.image}
          fill
          sizes="100vw"
          priority={activeIndex === 0}
          className="absolute inset-0 object-cover object-center"
          alt={activeSlide.alt}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/30 to-black/5" />

        <div className="relative z-10 max-w-3xl pb-24 text-white sm:pb-28">
          <p className="mb-4 w-fit rounded-full bg-white px-4 py-2 text-xs font-bold text-primary sm:text-sm">
            {activeSlide.category}
          </p>
          {activeIndex === 0 ? (
            <h1 className="text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
              {activeSlide.title}
            </h1>
          ) : (
            <h2 className="text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
              {activeSlide.title}
            </h2>
          )}
          <p className="mt-4 max-w-2xl text-sm leading-7 text-white/90 sm:mt-5 sm:text-base sm:leading-8">
            {activeSlide.description}
          </p>
          <Link
            href={activeSlide.href}
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-7 sm:px-9"
          >
            {activeSlide.action}
          </Link>
        </div>

        <div className="absolute inset-x-5 bottom-5 z-10 flex items-center justify-between gap-3 sm:inset-x-8 sm:bottom-8 lg:inset-x-12 lg:bottom-10">
          <div className="flex items-center gap-2" aria-label="انتخاب اسلاید">
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`رفتن به اسلاید ${index + 1}: ${slide.title}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all ${index === activeIndex ? "w-8 bg-white" : "w-2.5 bg-white/55 hover:bg-white"}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => moveSlide(-1)}
              aria-label="اسلاید قبلی"
              className="flex size-10 items-center justify-center rounded-full border border-white/50 bg-black/20 text-2xl text-white backdrop-blur-sm transition-colors hover:bg-black/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => moveSlide(1)}
              aria-label="اسلاید بعدی"
              className="flex size-10 items-center justify-center rounded-full border border-white/50 bg-black/20 text-2xl text-white backdrop-blur-sm transition-colors hover:bg-black/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              ›
            </button>
          </div>
        </div>
          <span className="sr-only" aria-live="off">
          اسلاید {activeIndex + 1} از {slides.length}: {activeSlide.title}
        </span>
      </div>
    </section>
  );
}