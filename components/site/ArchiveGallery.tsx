"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ArchiveMedia = {
  id: string;
  src: string;
  mediaType: "image" | "video";
  alt: string;
  title: string;
  description: string;
};

type ArchiveResponse = {
  data?: Array<{ id: string; title: string; description: string; image: string; mediaType: "image" | "video"; alt: string }>;
  error?: { message?: string };
};

export default function ArchiveGallery() {
  const [archiveMedia, setArchiveMedia] = useState<ArchiveMedia[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<ArchiveMedia | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/v1/public/archive", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json() as ArchiveResponse;
        if (!response.ok || !result.data) {
          throw new Error(result.error?.message || "دریافت آرشیو انجام نشد.");
        }
        if (active) {
          setArchiveMedia(result.data.map((media) => ({
            id: media.id,
            src: media.image,
            mediaType: media.mediaType,
            alt: media.alt,
            title: media.title,
            description: media.description,
          })));
        }
      })
      .catch((fetchError: unknown) => {
        if (active) setError(fetchError instanceof Error ? fetchError.message : "دریافت آرشیو انجام نشد.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedMedia) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedMedia(null);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedMedia]);

  return (
    <main className="min-h-dvh px-5 pb-20 pt-10 sm:px-10 sm:pt-16 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <p className="text-sm font-bold text-primary">روایت تصویری هموند</p>
          <h1 className="mt-3 text-4xl font-black leading-tight sm:text-6xl">آرشیو همراهی‌ها</h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-black/60 sm:text-base sm:leading-8">لحظه‌هایی از یادگیری، همیاری و مراقبت از طبیعت؛ برای دیدن جزئیات هر عکس یا ویدیو روی آن بزنید.</p>
        </header>

        <section aria-label="گالری رسانه‌های فعالیت‌های هموند" className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {archiveMedia.map((media, index) => (
            <button key={media.id} type="button" onClick={() => setSelectedMedia(media)} className="group block w-full overflow-hidden rounded-2xl bg-white text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" aria-label={`نمایش ${media.mediaType === "video" ? "ویدیو" : "تصویر"}: ${media.title}`}>
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-background">
                {media.mediaType === "video" ? (
                  <video src={media.src} aria-label={media.alt} muted playsInline preload="metadata" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                ) : (
                  <Image src={media.src} alt={media.alt} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" priority={index < 2} className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                )}
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 via-black/20 to-transparent p-4 pt-14 text-white">
                  <span className="block text-base font-black">{media.title}</span>
                  <span className="mt-1 block text-xs text-white/80">مشاهده روایت {media.mediaType === "video" ? "ویدیویی" : "تصویر"}</span>
                </span>
              </div>
            </button>
          ))}
          {loading && <p role="status" className="rounded-2xl bg-white p-6 text-sm text-black/60">در حال بارگذاری آرشیو...</p>}
          {!loading && !error && !archiveMedia.length && <p className="rounded-2xl bg-white p-6 text-sm leading-7 text-black/60">رسانه‌ای برای نمایش در آرشیو ثبت نشده است.</p>}
        </section>
        {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
      </div>

      {selectedMedia && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6" onClick={() => setSelectedMedia(null)}>
          <section role="dialog" aria-modal="true" aria-labelledby="archive-media-title" aria-describedby="archive-media-description" className="relative grid max-h-[92dvh] w-full max-w-6xl grid-rows-[minmax(12rem,42dvh)_minmax(0,1fr)] overflow-hidden rounded-2xl bg-white md:grid-rows-1 md:grid-cols-[1.3fr_0.7fr]" onClick={(event) => event.stopPropagation()}>
            <div className="relative min-h-0 bg-black md:min-h-[min(78dvh,760px)]">
              {selectedMedia.mediaType === "video" ? (
                <video src={selectedMedia.src} aria-label={selectedMedia.alt} controls playsInline preload="metadata" className="absolute inset-0 size-full object-contain" />
              ) : (
                <Image src={selectedMedia.src} alt={selectedMedia.alt} fill unoptimized sizes="(max-width: 768px) 100vw, 65vw" className="object-contain" priority />
              )}
            </div>
            <div className="relative flex min-h-0 flex-col overflow-y-auto p-5 sm:p-7">
              <button ref={closeButtonRef} type="button" onClick={() => setSelectedMedia(null)} aria-label="بستن رسانه" className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-full border border-black/10 text-xl transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-primary">×</button>
              <div className="mt-10 md:mt-14">
                <h2 id="archive-media-title" className="mt-3 text-2xl font-black leading-9">{selectedMedia.title}</h2>
                <p id="archive-media-description" className="mt-4 text-sm leading-8 text-black/65">{selectedMedia.description}</p>
              </div>
              <p className="mt-auto pt-8 text-xs leading-5 text-black/40">کانون همیاری و نیکوکاری هموند</p>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
