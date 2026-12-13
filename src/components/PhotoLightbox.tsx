import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxSlide {
  id: string;
  src: string;
  title?: string;
  caption: string;
}

interface PhotoLightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function PhotoLightbox({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: PhotoLightboxProps) {
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const currentSlide = isOpen && activeIndex !== null ? slides[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && slides.length > 1) {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      } else if (event.key === 'ArrowRight' && slides.length > 1) {
        onChangeIndex((activeIndex + 1) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, slides.length, onClose, onChangeIndex]);

  if (!currentSlide || activeIndex === null) return null;

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % slides.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181513]/82 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={currentSlide.title ?? currentSlide.caption}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E3DDD3] bg-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[#E3DDD3] bg-white px-4 py-3 sm:px-6">
          <div className="min-w-0">
            {currentSlide.title && (
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                {currentSlide.title}
              </p>
            )}
            <p className="truncate font-display text-base font-bold text-[#1A1817] sm:text-lg">
              {activeIndex + 1} di {slides.length}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi immagine ingrandita"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#DCD5C7] text-[#57524A] transition-colors hover:border-[#991B1B] hover:text-[#991B1B] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#F3EFE8] p-3 sm:p-6">
          <img
            src={currentSlide.src}
            alt={currentSlide.caption}
            referrerPolicy="no-referrer"
            className="max-h-[66vh] w-auto max-w-full rounded-lg object-contain shadow-sm"
          />

          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Immagine precedente"
                className="absolute left-3 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[#DCD5C7] bg-white/95 text-[#1A1817] shadow-md transition-colors hover:border-[#991B1B] hover:text-[#991B1B] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Immagine successiva"
                className="absolute right-3 top-1/2 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-[#DCD5C7] bg-white/95 text-[#1A1817] shadow-md transition-colors hover:border-[#991B1B] hover:text-[#991B1B] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="border-t border-[#E3DDD3] bg-white px-4 py-3.5 sm:px-6">
          <p className="text-sm leading-relaxed text-[#3D3832]">
            {currentSlide.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
