"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ArchivePhoto = {
  id: string;
  src: string;
  alt: string;
  title: string;
  description: string;
};

type ArchiveResponse = {
  data?: Array<{ id: string; title: string; description: string; image: string; alt: string }>;
  error?: { message?: string };
};

export default function ArchiveGallery() {
  const [archivePhotos, setArchivePhotos] = useState<ArchivePhoto[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<ArchivePhoto | null>(null);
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
          setArchivePhotos(result.data.map((photo) => ({
            id: photo.id,
            src: photo.image,
            alt: photo.alt,
            title: photo.title,
            description: photo.description,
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
            <button key={photo.id} type="button" onClick={() => setSelectedPhoto(photo)} className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-white text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" aria-label={`نمایش تصویر: ${photo.title}`}>
              <div className={`relative w-full overflow-hidden bg-background ${index % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                <Image src={photo.src} alt={photo.alt} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" priority={index < 2} className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 via-black/20 to-transparent p-4 pt-14 text-white">
                  <span className="block text-base font-black">{photo.title}</span>
                  <span className="mt-1 block text-xs text-white/80">مشاهده روایت تصویر</span>
                </span>
              </div>
            </button>
          ))}
          {loading && <p role="status" className="rounded-2xl bg-white p-6 text-sm text-black/60">در حال بارگذاری تصاویر...</p>}
          {!loading && !error && !archivePhotos.length && <p className="rounded-2xl bg-white p-6 text-sm leading-7 text-black/60">تصویری برای نمایش در آرشیو ثبت نشده است.</p>}
        </section>
        {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
      </div>

      {selectedPhoto && (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6" onClick={() => setSelectedPhoto(null)}>
          <section role="dialog" aria-modal="true" aria-labelledby="archive-photo-title" aria-describedby="archive-photo-description" className="relative grid max-h-[92dvh] w-full max-w-6xl grid-rows-[minmax(12rem,42dvh)_minmax(0,1fr)] overflow-hidden rounded-2xl bg-white md:grid-rows-1 md:grid-cols-[1.3fr_0.7fr]" onClick={(event) => event.stopPropagation()}>
            <div className="relative min-h-0 bg-black md:min-h-[min(78dvh,760px)]">
              <Image src={selectedPhoto.src} alt={selectedPhoto.alt} fill unoptimized sizes="(max-width: 768px) 100vw, 65vw" className="object-contain" priority />
            </div>
            <div className="relative flex min-h-0 flex-col overflow-y-auto p-5 sm:p-7">
              <button ref={closeButtonRef} type="button" onClick={() => setSelectedPhoto(null)} aria-label="بستن تصویر" className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-full border border-black/10 text-xl transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-primary">×</button>
              <div className="mt-10 md:mt-14">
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
