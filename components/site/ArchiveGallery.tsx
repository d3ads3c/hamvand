"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ArchivePhoto = {
  src: string;
  alt: string;
  title: string;
  description: string;
  category: string;
  aspect: string;
};

const archivePhotos: ArchivePhoto[] = [
  {
    src: "/img/donate-school.jpg",
    alt: "دانش‌آموزان و فضای آموزشی",
    title: "آینده از کلاس درس آغاز می‌شود",
    description: "دسترسی به فضای امن و امکانات آموزشی، فرصت یادگیری را برای کودکان و نوجوانان بیشتر می‌کند. هموند برای همراهی پایدار با آموزش در جوامع محلی تلاش می‌کند.",
    category: "آموزش",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/img/donate-tree.jpeg",
    alt: "نهال جوان در برنامه کاشت درخت",
    title: "هر نهال، امیدی برای فردا",
    description: "نهال‌کاری با انتخاب گونه‌های متناسب با اقلیم و مراقبت پیوسته معنا پیدا می‌کند. این تصویر یادآور قدم‌های کوچک برای طبیعتی زنده‌تر است.",
    category: "محیط زیست",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/img/helping-hand.webp",
    alt: "دست‌هایی که در کنار هم برای همیاری آمده‌اند",
    title: "همراهی، از کنار هم بودن شروع می‌شود",
    description: "تغییرهای ماندگار با مشارکت افراد و گروه‌های محلی شکل می‌گیرند؛ با شنیدن نیازها و ساختن راه‌حل در کنار یکدیگر.",
    category: "همیاری",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/img/charity-hand.png",
    alt: "نمادی از دست یاری و مهربانی",
    title: "دست‌های مهربان، اثرهای ماندگار",
    description: "هر نوع همراهی، از زمان و دانش تا حمایت مالی، می‌تواند به قدمی روشن در مسیر توانمندسازی تبدیل شود.",
    category: "همراهی",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/img/charity-donate.png",
    alt: "نمادی از مشارکت در فعالیت‌های نیکوکارانه",
    title: "سهمی کوچک، تغییری جمعی",
    description: "وقتی نیت خوب با برنامه‌ریزی و شفافیت همراه شود، کمک‌ها می‌توانند به پشتیبانی مؤثر و پایدار برای جامعه تبدیل شوند.",
    category: "مشارکت",
    aspect: "aspect-[4/3]",
  },
  {
    src: "/img/banner-hands.jpg",
    alt: "دستانی در کنار هم برای رساندن پیامی مشترک",
    title: "یک پیام ساده برای همراهی بیشتر",
    description: "پیام‌های کوچکِ امید و قدردانی می‌توانند آدم‌ها را به هم نزدیک‌تر کنند و یادآور ارزش کار جمعی باشند.",
    category: "جامعه",
    aspect: "aspect-[4/5]",
  },
];

export default function ArchiveGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<ArchivePhoto | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedPhoto) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedPhoto(null);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedPhoto]);

  return (
    <main className="min-h-dvh px-5 pb-20 pt-10 sm:px-10 sm:pt-16 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <p className="text-sm font-bold text-primary">روایت تصویری هموند</p>
          <h1 className="mt-3 text-4xl font-black leading-tight sm:text-6xl">آرشیو همراهی‌ها</h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-black/60 sm:text-base sm:leading-8">لحظه‌هایی از یادگیری، همیاری و مراقبت از طبیعت؛ برای دیدن جزئیات هر تصویر روی آن بزنید.</p>
        </header>

        <section aria-label="گالری تصاویر فعالیت‌های هموند" className="mt-9 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {archivePhotos.map((photo, index) => (
            <button key={photo.src} type="button" onClick={() => setSelectedPhoto(photo)} className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-white text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" aria-label={`نمایش تصویر: ${photo.title}`}>
              <div className={`relative w-full overflow-hidden bg-background ${photo.aspect}`}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" priority={index < 2} className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-primary">{photo.category}</span>
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 via-black/20 to-transparent p-4 pt-14 text-white">
                  <span className="block text-base font-black">{photo.title}</span>
                  <span className="mt-1 block text-xs text-white/80">مشاهده روایت تصویر</span>
                </span>
              </div>
            </button>
          ))}
        </section>
        <p className="mt-5 text-xs leading-6 text-black/40">تصاویر و شرح‌ها برای نمایش ساختار آرشیو در نسخه نمونه استفاده شده‌اند.</p>
      </div>

      {selectedPhoto && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6" onClick={() => setSelectedPhoto(null)}>
          <section role="dialog" aria-modal="true" aria-labelledby="archive-photo-title" aria-describedby="archive-photo-description" className="relative grid max-h-[92dvh] w-full max-w-6xl grid-rows-[minmax(12rem,42dvh)_minmax(0,1fr)] overflow-hidden rounded-2xl bg-white md:grid-rows-1 md:grid-cols-[1.3fr_0.7fr]" onClick={(event) => event.stopPropagation()}>
            <div className="relative min-h-0 bg-black md:min-h-[min(78dvh,760px)]">
              <Image src={selectedPhoto.src} alt={selectedPhoto.alt} fill sizes="(max-width: 768px) 100vw, 65vw" className="object-contain" priority />
            </div>
            <div className="relative flex min-h-0 flex-col overflow-y-auto p-5 sm:p-7">
              <button ref={closeButtonRef} type="button" onClick={() => setSelectedPhoto(null)} aria-label="بستن تصویر" className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-full border border-black/10 text-xl transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-primary">×</button>
              <div className="mt-10 md:mt-14">
                <p className="text-xs font-bold text-primary">{selectedPhoto.category}</p>
                <h2 id="archive-photo-title" className="mt-3 text-2xl font-black leading-9">{selectedPhoto.title}</h2>
                <p id="archive-photo-description" className="mt-4 text-sm leading-8 text-black/65">{selectedPhoto.description}</p>
              </div>
              <p className="mt-auto pt-8 text-xs leading-5 text-black/40">کانون همیاری و نیکوکاری هموند</p>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
