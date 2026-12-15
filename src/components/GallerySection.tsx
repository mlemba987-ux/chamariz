import {useCallback, useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {BUSINESS_CONFIG} from '../config/business';
import {GALLERY_ITEMS, type GalleryItem} from '../data/galleryData';
import {SafeImage} from './SafeImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] ?? null : null;

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    });
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % GALLERY_ITEMS.length;
    });
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  return (
    <section id="galeria" className="bg-[#131316] py-24 sm:py-32 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C9A96E]">
              Galeria
            </p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#F5F0E6] text-balance">
              Estética, ambiente e inspiração à mesa.
            </h2>
          </div>

          {!BUSINESS_CONFIG.photography.isAuthenticEstablishmentMedia && (
            <p className="text-xs leading-relaxed text-[#8E867A] max-w-sm">
              {BUSINESS_CONFIG.photography.notice}
            </p>
          )}
        </div>

        {/* Grelha editorial assimétrica */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Ampliar fotografia: ${item.title}`}
              className={`group relative overflow-hidden border border-white/10 bg-[#0B0B0C] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E] ${item.aspectClass}`}
            >
              <SafeImage
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/92 via-[#0B0B0C]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-200"
              />
              <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center border border-white/20 bg-[#0B0B0C]/75 text-[#F5F0E6] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-200">
                <Expand className="h-4 w-4" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                <p className="text-xs tracking-[0.16em] uppercase text-[#C9A96E]">
                  {item.category}
                </p>
                <p className="mt-1 font-editorial text-xl sm:text-2xl text-[#F5F0E6]">
                  {item.title}
                </p>
                <p className="mt-1.5 hidden sm:block text-xs leading-relaxed text-[#C2B9AA] line-clamp-2 max-w-lg">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox acessível e confortável em ecrãs móveis */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0C]/95 backdrop-blur-md p-3 sm:p-8"
          onClick={handleClose}
        >
          <div
            className="relative w-full max-w-5xl bg-[#131316] border border-white/15 overflow-hidden flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 sm:px-6 py-3.5">
              <div className="flex items-center gap-3 text-xs text-[#C2B9AA] min-w-0">
                <span className="text-[#C9A96E] uppercase tracking-[0.16em] shrink-0">
                  {selectedItem.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate text-[#F5F0E6] font-medium">{selectedItem.title}</span>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="text-xs text-[#8E867A] tabular-nums">
                  {selectedIndex + 1} / {GALLERY_ITEMS.length}
                </span>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Fechar galeria"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-[#F5F0E6] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative bg-[#0B0B0C] flex items-center justify-center flex-1 min-h-0 overflow-hidden">
              <SafeImage
                src={selectedItem.src}
                alt={selectedItem.alt}
                className="max-h-[65vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Fotografia anterior"
                className="hidden sm:inline-flex absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center border border-white/20 bg-[#0B0B0C]/75 text-[#F5F0E6] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Fotografia seguinte"
                className="hidden sm:inline-flex absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center border border-white/20 bg-[#0B0B0C]/75 text-[#F5F0E6] hover:border-[#C9A96E] hover:text-[#C9A96E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="border-t border-white/10 px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#C2B9AA] leading-relaxed">
                {selectedItem.caption}
              </p>

              {/* Controlos móveis dedicados para toque fácil */}
              <div className="flex sm:hidden items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex-1 min-h-11 inline-flex items-center justify-center gap-2 border border-white/15 px-4 text-xs text-[#F5F0E6] hover:border-[#C9A96E]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Anterior</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 min-h-11 inline-flex items-center justify-center gap-2 border border-white/15 px-4 text-xs text-[#F5F0E6] hover:border-[#C9A96E]"
                >
                  <span>Seguinte</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
