import { useState } from 'react';
import { Camera, Expand, ExternalLink, Film, PenTool } from 'lucide-react';
import {
  BUILTIN_STAGE_PHOTOS,
  DESIGN_SHEET_ASSETS,
  STAGE_PROPS,
  STAGE_VIDEO_CONFIG,
} from '../data/dossierData';
import type { LightboxSlide } from './PhotoLightbox';

interface BackstageSectionProps {
  onOpenLightbox: (slides: LightboxSlide[], startIndex: number) => void;
}

export function BackstageSection({ onOpenLightbox }: BackstageSectionProps) {
  const [useDriveFallback, setUseDriveFallback] = useState(false);

  const designSlides: LightboxSlide[] = DESIGN_SHEET_ASSETS.map((sheet) => ({
    id: sheet.id,
    src: sheet.src,
    title: sheet.title,
    caption: sheet.note,
  }));

  const photoSlides: LightboxSlide[] = BUILTIN_STAGE_PHOTOS.map((photo) => ({
    id: photo.id,
    src: photo.src,
    title: photo.phase,
    caption: photo.caption,
  }));

  return (
    <div className="space-y-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-widest uppercase text-[#B45309]">
          Dietro le Quinte &amp; Scenografia
        </p>
        <h2 className="mt-1 font-display text-3xl font-bold italic text-[#1A1817] sm:text-4xl">
          Il Nostro Spettacolo &amp; Laboratorio
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#57524A] sm:text-base">
          Guarda il video della recita, esplora le fotografie reali delle prove
          in classe con il telo e le sagome fisse, e scopri le tavole bozzetto
          e gli oggetti di scena.
        </p>
      </div>

      {/* Video della Recita (Native HTML5 Player via Range-capable stream proxy + Drive fallback) */}
      <div className="rounded-xl border border-[#E3DDD3] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFECE6] pb-4">
          <div className="flex items-center gap-2.5">
            <Film className="h-5 w-5 text-[#0F766E]" aria-hidden="true" />
            <h3 className="font-display text-2xl font-bold text-[#1A1817]">
              Video della Recita
            </h3>
          </div>

          <a
            href={STAGE_VIDEO_CONFIG.viewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#0F766E]/35 bg-[#F0FDFA] px-3 py-1.5 text-xs font-semibold text-[#0F766E] transition-colors hover:bg-[#CCFBF1]"
          >
            <span>Apri su Google Drive</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mx-auto mt-5 max-w-4xl">
          <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#E3DDD3] bg-[#181513]">
            {useDriveFallback ? (
              <iframe
                src={STAGE_VIDEO_CONFIG.embedUrl}
                title="Video della Recita – Cisti Fornaio"
                allow="autoplay; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <video
                src={STAGE_VIDEO_CONFIG.streamUrl}
                poster={STAGE_VIDEO_CONFIG.posterSrc}
                controls
                playsInline
                preload="metadata"
                onError={() => setUseDriveFallback(true)}
                className="h-full w-full bg-[#181513] object-contain"
              >
                Il tuo browser non supporta la riproduzione video diretta.
              </video>
            )}
          </div>
          <p className="mt-2.5 text-xs text-[#6E675E]">
            Usa i comandi del player per mettere in pausa, scorrere la scena o
            aprire a schermo intero.
          </p>
        </div>
      </div>

      {/* Stage / Teatrino Real Photo Gallery */}
      <div className="rounded-xl border border-[#E3DDD3] bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2.5 border-b border-[#EFECE6] pb-4">
          <Camera className="h-5 w-5 text-[#991B1B]" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl font-bold text-[#1A1817]">
              Foto del Teatrino e delle Prove ({BUILTIN_STAGE_PHOTOS.length})
            </h3>
            <p className="text-xs text-[#6E675E]">
              Tocca una fotografia per ingrandirla e scorrere l’intero
              laboratorio di classe.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BUILTIN_STAGE_PHOTOS.map((photo, index) => (
            <figure
              key={photo.id}
              className="group overflow-hidden rounded-xl border border-[#E3DDD3] bg-[#FAF8F5] transition-all hover:border-[#C59B38] hover:shadow-sm"
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(photoSlides, index)}
                className="relative block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-[#C59B38] cursor-pointer"
                aria-label={`Ingrandisci: ${photo.phase}`}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#181513]/70 text-white opacity-90 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
              <figcaption className="px-3.5 py-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B45309]">
                  {photo.phase}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4E4840]">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Tavole Bozzetto dei Personaggi */}
      <div className="rounded-xl border border-[#E3DDD3] bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2.5 border-b border-[#EFECE6] pb-4">
          <PenTool className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl font-bold text-[#1A1817]">
              Tavole Bozzetto delle Sagome
            </h3>
            <p className="text-xs text-[#6E675E]">
              Studi grafici iniziali di personaggi, forno e fiaschi realizzati
              prima del taglio su cartoncino rigido.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {DESIGN_SHEET_ASSETS.map((sheet, index) => (
            <article
              key={sheet.id}
              className={`flex flex-col justify-between overflow-hidden rounded-xl border border-[#E3DDD3] bg-[#FAF8F5] ${
                index === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
              }`}
            >
              <button
                type="button"
                onClick={() => onOpenLightbox(designSlides, index)}
                className="group relative flex h-72 w-full items-center justify-center border-b border-[#E3DDD3] bg-white p-3 focus-visible:outline-2 focus-visible:outline-[#1D4ED8] cursor-pointer sm:h-80"
                aria-label={`Ingrandisci ${sheet.title}`}
              >
                <img
                  src={sheet.src}
                  alt={sheet.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-[#E3DDD3] bg-[#FAF8F5]/95 px-2.5 py-1 text-[11px] font-semibold text-[#1A1817] shadow-xs">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>Ingrandisci tavola</span>
                </span>
              </button>
              <div className="p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                  {sheet.subtitle}
                </p>
                <h4 className="mt-1 font-display text-lg font-bold text-[#1A1817]">
                  {sheet.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4E4840]">
                  {sheet.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Balanced 3-Column Stage Props */}
      <div className="grid gap-5 sm:grid-cols-3">
        {STAGE_PROPS.map((prop, index) => {
          const accentColor =
            index === 0
              ? 'text-[#B45309]'
              : index === 1
                ? 'text-[#1D4ED8]'
                : 'text-[#0F766E]';
          return (
            <div
              key={prop.id}
              className="flex flex-col justify-between rounded-xl border border-[#E3DDD3] bg-white p-5 shadow-xs"
            >
              <div>
                <p className={`text-xs font-semibold ${accentColor}`}>
                  {prop.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#1A1817]">
                  {prop.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57524A]">
                  {prop.description}
                </p>
              </div>
              <p className="mt-4 border-t border-[#EFECE6] pt-3 text-xs leading-relaxed text-[#6E675E]">
                {prop.lightingTip}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}




