import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, IMAGES } from '../data/aureliaData';
import { EditorialImage } from './EditorialImage';

export function StoryAndGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);
  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;
  const tallPhoto = GALLERY_ITEMS[0];
  const rightPhotos = GALLERY_ITEMS.slice(1);

  return (
    <>
      {/* 5. Our Story */}
      <section
        id="our-story"
        className="py-20 lg:py-28 bg-[#1c1b1b] border-t border-[#362f25]"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-sm border border-[#362f25] bg-[#101010]">
              <EditorialImage
                src={IMAGES.storyInterior}
                alt="AURELIA luxury dining room interior with dark charcoal walls, brass sconces, and candlelit tables"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#c6a66b]">
              Our Story
            </span>
            <h2 className="font-headline text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.16] tracking-[-0.01em] text-[#f5f0e8] text-balance font-normal">
              More Than Dining. An Experience.
            </h2>
            <p className="text-base lg:text-[17px] leading-[1.7] text-[#b4aa9b]">
              Founded in the heart of Chennai, AURELIA was conceived as an intimate sanctuary where
              modern gastronomy meets timeless architectural calm.
            </p>
            <p className="text-sm lg:text-[15px] leading-[1.7] text-[#b4aa9b]">
              Every evening unfolds at a deliberate pace—thirty-two seats bathed in warm
              candlelight, bespoke tableware crafted by local artisans, and a tasting narrative
              shaped by the rhythm of the seasons.
            </p>
            <div className="pt-4 mt-1 border-t border-[#362f25] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#f5f0e8]/80">
              <span>Private Dining Salon</span>
              <span aria-hidden="true" className="text-[#c6a66b]">
                ·
              </span>
              <span>Artisan Stoneware</span>
              <span aria-hidden="true" className="text-[#c6a66b]">
                ·
              </span>
              <span>Curated Wine Cellar</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Gallery (Asymmetric Editorial Photo Grid) */}
      <section id="gallery" className="py-20 lg:py-28 bg-[#101010] border-t border-[#362f25]">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2.5">
              <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#c6a66b]">
                Atmosphere &amp; Detail
              </span>
              <h2 className="font-headline text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.16] tracking-[-0.01em] text-[#f5f0e8] text-balance font-normal">
                Inside AURELIA
              </h2>
            </div>
            <p className="text-sm lg:text-[15px] leading-[1.65] text-[#b4aa9b] max-w-sm">
              Moments from the dining room, the kitchen pass, and the evening table. Click any
              frame to view full size.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="group relative lg:col-span-5 overflow-hidden rounded-sm border border-[#362f25] bg-[#1c1b1b] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] cursor-pointer"
            >
              <EditorialImage
                src={tallPhoto.image}
                alt={tallPhoto.alt}
                className="w-full aspect-[3/4] lg:aspect-auto lg:h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#101010]/85 via-[#101010]/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="font-headline text-lg text-[#f5f0e8]">{tallPhoto.title}</p>
              </div>
            </button>

            <div className="lg:col-span-7 grid grid-cols-12 gap-6">
              {rightPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx + 1)}
                  className={`group relative overflow-hidden rounded-sm border border-[#362f25] bg-[#1c1b1b] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6a66b] cursor-pointer ${photo.layoutClass}`}
                >
                  <EditorialImage
                    src={photo.image}
                    alt={photo.alt}
                    className={`w-full ${photo.aspectClass} object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#101010]/85 via-[#101010]/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="font-headline text-base text-[#f5f0e8]">{photo.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Fullscreen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#101010]/95 backdrop-blur-md p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
        >
          <div
            className="w-full max-w-5xl flex items-center justify-between mb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-mono text-xs tracking-[0.2em] text-[#c6a66b] tabular-nums">
              {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
              {String(GALLERY_ITEMS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery viewer"
              className="w-10 h-10 inline-flex items-center justify-center rounded-sm border border-[#362f25] text-[#f5f0e8] hover:border-[#c6a66b] hover:text-[#c6a66b] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            className="relative w-full max-w-5xl flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photograph"
              className="hidden sm:inline-flex mr-4 shrink-0 w-11 h-11 items-center justify-center rounded-sm border border-[#362f25] bg-[#1c1b1b] text-[#f5f0e8] hover:border-[#c6a66b] hover:text-[#c6a66b] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex-1 overflow-hidden rounded-sm border border-[#362f25] bg-[#1c1b1b]">
              <EditorialImage
                src={activePhoto.image}
                alt={activePhoto.alt}
                className="w-full max-h-[70vh] object-contain bg-[#101010]"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photograph"
              className="hidden sm:inline-flex ml-4 shrink-0 w-11 h-11 items-center justify-center rounded-sm border border-[#362f25] bg-[#1c1b1b] text-[#f5f0e8] hover:border-[#c6a66b] hover:text-[#c6a66b] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            className="w-full max-w-5xl mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-center sm:text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-headline text-xl text-[#f5f0e8] font-normal">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-[#b4aa9b] mt-1">{activePhoto.caption}</p>
            </div>
            <div className="flex sm:hidden justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={showPrev}
                className="px-4 py-2 border border-[#362f25] text-xs uppercase tracking-[0.18em] text-[#f5f0e8] rounded-sm"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={showNext}
                className="px-4 py-2 border border-[#362f25] text-xs uppercase tracking-[0.18em] text-[#f5f0e8] rounded-sm"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
