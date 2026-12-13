import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Theater } from 'lucide-react';
import type { ScriptScene, StageLightingMood } from '../types/theater';
import { StageSceneIllustration } from './ShadowSilhouettes';

interface TheaterProsceniumProps {
  curtainOpen: boolean;
  activeScene: ScriptScene;
  totalScenes: number;
  onOpenCurtain: () => void;
  onCloseCurtain: () => void;
  onSelectScene: (sceneNumber: number) => void;
}

const MOOD_TAG: Record<StageLightingMood, string> = {
  'oven-amber': 'Luce del Forno · Mattina',
  'banquet-indigo': 'Palazzo Spini · Banchetto',
  'arno-teal': 'Lungo l’Arno · In Corsa',
  'finale-crimson': 'Brindisi Finale · Palazzo Spini',
};

function BalconyBoxesSide({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';

  return (
    <div
      aria-hidden="true"
      className={`hidden w-20 shrink-0 flex-col justify-between bg-gradient-to-b from-[#EFEAE0] via-[#F6F2EA] to-[#E5DDD0] py-3 px-2 md:flex lg:w-28 lg:px-3 ${
        isLeft ? 'border-r-2 border-[#C59B38]' : 'border-l-2 border-[#C59B38]'
      }`}
    >
      {/* Upper Royal Box — Sapphire Indigo Velvet */}
      <div className="relative flex flex-1 flex-col justify-end overflow-hidden rounded-t-full border-2 border-[#C59B38]/80 bg-gradient-to-b from-[#1E3A5F] via-[#244773] to-[#172C47] shadow-inner mb-2.5">
        {/* Miniature warm sconce glow */}
        <div
          className="absolute top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full opacity-80"
          style={{
            background:
              'radial-gradient(circle, rgba(254,240,138,0.95) 0%, rgba(245,158,11,0) 72%)',
          }}
        />
        <div className="mx-auto mb-1 h-2 w-1.5 rounded-full bg-[#FEF08A]" />
        {/* Brass & Ivory Balcony Parapet */}
        <div className="border-t-2 border-[#D4AF37] bg-gradient-to-b from-[#FAF7F0] to-[#DFD5C5] px-1.5 py-2">
          <div className="flex justify-around">
            <span className="h-2.5 w-1 rounded-full bg-[#C59B38]" />
            <span className="h-2.5 w-1 rounded-full bg-[#C59B38]" />
            <span className="h-2.5 w-1 rounded-full bg-[#C59B38]" />
          </div>
        </div>
      </div>

      {/* Lower Proscenium Box — Ruby Velvet */}
      <div className="relative flex flex-1 flex-col justify-end overflow-hidden rounded-t-full border-2 border-[#C59B38]/80 bg-gradient-to-b from-[#881337] via-[#9F1239] to-[#680E29] shadow-inner">
        <div
          className="absolute top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full opacity-80"
          style={{
            background:
              'radial-gradient(circle, rgba(254,240,138,0.95) 0%, rgba(245,158,11,0) 72%)',
          }}
        />
        <div className="mx-auto mb-1 h-2 w-1.5 rounded-full bg-[#FEF08A]" />
        <div className="border-t-2 border-[#D4AF37] bg-gradient-to-b from-[#FAF7F0] to-[#DFD5C5] px-1.5 py-2">
          <div className="flex justify-around">
            <span className="h-2.5 w-1 rounded-full bg-[#C59B38]" />
            <span className="h-2.5 w-1 rounded-full bg-[#C59B38]" />
            <span className="h-2.5 w-1 rounded-full bg-[#C59B38]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function TheaterProscenium({
  curtainOpen,
  activeScene,
  totalScenes,
  onOpenCurtain,
  onCloseCurtain,
  onSelectScene,
}: TheaterProsceniumProps) {
  return (
    <section
      aria-label="Palcoscenico Centrale del Teatro"
      className="mx-auto w-full max-w-6xl px-2 pt-3 sm:px-5 sm:pt-5"
    >
      {/* Sculpted Architectural Architrave & Crest */}
      <div className="relative mx-auto flex max-w-2xl flex-col items-center">
        <div className="flex items-center gap-3 border-x-2 border-t-2 border-[#C59B38] bg-gradient-to-b from-[#FAF7F2] to-[#EDE5D6] px-6 py-1.5 shadow-xs">
          <span className="h-2 w-2 rotate-45 bg-[#991B1B]" aria-hidden="true" />
          <p className="font-display text-xs font-bold tracking-[0.2em] uppercase text-[#7C2D12] sm:text-sm">
            Teatro delle Ombre · Firenze 1300
          </p>
          <span className="h-2 w-2 rotate-45 bg-[#991B1B]" aria-hidden="true" />
        </div>
      </div>

      {/* Main Classical Auditorium Frame */}
      <div className="relative overflow-hidden border-2 border-[#C59B38] bg-[#F4EFE6] shadow-[0_26px_70px_rgba(30,24,20,0.14)]">
        {/* Gilded Proscenium Cornice Header */}
        <div className="relative z-30 flex items-center justify-between gap-3 border-b-2 border-[#C59B38] bg-gradient-to-r from-[#E8DFCF] via-[#FAF7F2] to-[#E8DFCF] px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider uppercase text-[#78350F]">
            <span className="inline-block h-2 w-2 rounded-full bg-[#C59B38]" />
            <span className="hidden sm:inline">Boccascena di Sala</span>
            <span className="sm:hidden">Palco</span>
          </div>

          <p className="truncate font-display text-sm font-bold italic text-[#991B1B] sm:text-base">
            {curtainOpen
              ? `Scena ${activeScene.sceneNumber}: ${activeScene.title}`
              : 'Sipario in attesa della prima scena'}
          </p>

          <button
            type="button"
            onClick={curtainOpen ? onCloseCurtain : onOpenCurtain}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 border border-[#C59B38] bg-white px-3 py-1 text-[11px] font-semibold text-[#78350F] transition-colors hover:border-[#991B1B] hover:text-[#991B1B] cursor-pointer whitespace-nowrap"
          >
            <Theater className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{curtainOpen ? 'Chiudi Sipario' : 'Apri Sipario'}</span>
          </button>
        </div>

        {/* Theater Stage flanked by Two-Tier Royal Balcony Boxes */}
        <div className="relative flex items-stretch bg-[#E6DDD0]">
          <BalconyBoxesSide side="left" />

          {/* Slender Fluted Pilaster on small screens */}
          <div
            aria-hidden="true"
            className="w-2.5 shrink-0 border-r border-[#C59B38]/70 bg-gradient-to-r from-[#D9CCB5] to-[#F4EFE6] md:hidden"
          />

          {/* Central Proscenium Stage Opening */}
          <div className="relative flex-1 overflow-hidden bg-[#FFFDF9]">
            <div className="relative aspect-[16/10] min-h-[270px] w-full sm:aspect-[21/9] max-h-[470px]">
              {/* Backlit Shadow Theater Screen (8 Illustrated Scenes) */}
              <StageSceneIllustration
                sceneNumber={activeScene.sceneNumber}
                mood={activeScene.mood}
              />

              {/* Top Scalloped Velvet Valance (Mantovana) */}
              <svg
                viewBox="0 0 1200 66"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-30 h-8 w-full drop-shadow-[0_6px_12px_rgba(30,8,12,0.35)] sm:h-11"
              >
                <defs>
                  <linearGradient id="valanceSilk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6D0F24" />
                    <stop offset="55%" stopColor="#9F1239" />
                    <stop offset="100%" stopColor="#7F1D1D" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 0 H1200 V28 Q1125 58 1050 28 Q975 58 900 28 Q825 58 750 28 Q675 58 600 28 Q525 58 450 28 Q375 58 300 28 Q225 58 150 28 Q75 58 0 28 Z"
                  fill="url(#valanceSilk)"
                />
                <path
                  d="M0 28 Q75 58 150 28 Q225 58 300 28 Q375 58 450 28 Q525 58 600 28 Q675 58 750 28 Q825 58 900 28 Q975 58 1050 28 Q1125 58 1200 28"
                  fill="none"
                  stroke="#EAB308"
                  strokeWidth="3.5"
                />
              </svg>

              {/* Left Animated Velvet Curtain with Shaped Tied-Back Silhouette */}
              <motion.div
                initial={false}
                animate={{
                  x: curtainOpen ? '-83%' : '0%',
                  skewX: curtainOpen ? '-3deg' : '0deg',
                }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[52%] origin-top-left"
              >
                <svg
                  viewBox="0 0 400 400"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-[10px_0_24px_rgba(30,8,14,0.48)]"
                >
                  <defs>
                    <linearGradient id="leftCurtainFolds" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#580C1D" />
                      <stop offset="16%" stopColor="#9F1239" />
                      <stop offset="28%" stopColor="#6D0F24" />
                      <stop offset="45%" stopColor="#BE123C" />
                      <stop offset="58%" stopColor="#7F1D1D" />
                      <stop offset="76%" stopColor="#9F1239" />
                      <stop offset="90%" stopColor="#681022" />
                      <stop offset="100%" stopColor="#B91C1C" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 0 H400 C392 140 385 215 398 400 H0 Z"
                    fill="url(#leftCurtainFolds)"
                  />
                  {/* Golden braided edge trim */}
                  <path
                    d="M398 0 C390 140 383 215 396 400"
                    fill="none"
                    stroke="#FACC15"
                    strokeWidth="5"
                  />
                  {/* Golden tie-back cord & tassel */}
                  <path
                    d="M325 224 Q368 232 392 216"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <circle cx="388" cy="222" r="7" fill="#FACC15" />
                </svg>
              </motion.div>

              {/* Right Animated Velvet Curtain with Shaped Tied-Back Silhouette */}
              <motion.div
                initial={false}
                animate={{
                  x: curtainOpen ? '83%' : '0%',
                  skewX: curtainOpen ? '3deg' : '0deg',
                }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[52%] origin-top-right"
              >
                <svg
                  viewBox="0 0 400 400"
                  preserveAspectRatio="none"
                  className="h-full w-full drop-shadow-[-10px_0_24px_rgba(30,8,14,0.48)]"
                >
                  <defs>
                    <linearGradient id="rightCurtainFolds" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#B91C1C" />
                      <stop offset="12%" stopColor="#681022" />
                      <stop offset="28%" stopColor="#9F1239" />
                      <stop offset="45%" stopColor="#7F1D1D" />
                      <stop offset="60%" stopColor="#BE123C" />
                      <stop offset="76%" stopColor="#6D0F24" />
                      <stop offset="88%" stopColor="#9F1239" />
                      <stop offset="100%" stopColor="#580C1D" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 0 H400 V400 H2 C15 215 8 140 0 0 Z"
                    fill="url(#rightCurtainFolds)"
                  />
                  <path
                    d="M2 0 C10 140 17 215 4 400"
                    fill="none"
                    stroke="#FACC15"
                    strokeWidth="5"
                  />
                  <path
                    d="M8 216 Q32 232 75 224"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <circle cx="12" cy="222" r="7" fill="#FACC15" />
                </svg>
              </motion.div>

              {/* Closed-Curtain Opening Spotlight & Title */}
              <AnimatePresence>
                {!curtainOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 48%, rgba(254, 240, 138, 0.28) 0%, rgba(45, 10, 18, 0.42) 72%)',
                    }}
                  >
                    <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#FEF08A] drop-shadow sm:text-xs">
                      Adattamento dal Decameron · Giornata VI, 2
                    </p>
                    <h1 className="mt-2 font-display text-4xl font-bold italic tracking-wide text-[#FFFDF9] drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)] sm:text-6xl">
                      Cisti Fornaio
                    </h1>
                    <p className="mt-2 font-display text-base text-[#FEF3C7] drop-shadow sm:text-xl">
                      Un’ombra di nobiltà nella Firenze del Trecento
                    </p>
                    <button
                      type="button"
                      onClick={onOpenCurtain}
                      className="mt-6 inline-flex min-h-[48px] items-center gap-2.5 border-2 border-[#FDE047] bg-[#FFFDF9] px-7 py-3 text-sm font-bold tracking-wide text-[#881337] shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-[1.03] hover:bg-[#FEF9C3] active:scale-[0.98] cursor-pointer whitespace-nowrap"
                    >
                      <Theater className="h-4 w-4" aria-hidden="true" />
                      <span>Apri il Sipario</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Stage Prev/Next Scene Controls when Curtain is Open */}
              {curtainOpen && (
                <>
                  <button
                    type="button"
                    disabled={activeScene.sceneNumber <= 1}
                    onClick={() => onSelectScene(activeScene.sceneNumber - 1)}
                    aria-label="Scena precedente sul palco"
                    className="absolute left-5 top-1/2 z-30 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#C59B38] bg-[#FFFDF9]/95 text-[#1A1817] shadow-lg transition-all hover:border-[#991B1B] hover:text-[#991B1B] disabled:opacity-35 sm:left-12 cursor-pointer disabled:cursor-default"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    disabled={activeScene.sceneNumber >= totalScenes}
                    onClick={() => onSelectScene(activeScene.sceneNumber + 1)}
                    aria-label="Scena successiva sul palco"
                    className="absolute right-5 top-1/2 z-30 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#C59B38] bg-[#FFFDF9]/95 text-[#1A1817] shadow-lg transition-all hover:border-[#991B1B] hover:text-[#991B1B] disabled:opacity-35 sm:right-12 cursor-pointer disabled:cursor-default"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="w-2.5 shrink-0 border-l border-[#C59B38]/70 bg-gradient-to-l from-[#D9CCB5] to-[#F4EFE6] md:hidden"
          />

          <BalconyBoxesSide side="right" />
        </div>

        {/* Wooden Stage Apron & Brass Footlight Hoods (La Ribalta) */}
        <div className="relative border-t-2 border-[#C59B38] bg-gradient-to-b from-[#9A5D34] via-[#7A4422] to-[#582E14] px-4 py-2.5 text-[#FFFDF9] sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs">
              <span className="font-display text-sm font-bold tracking-wide text-[#FEF08A] tabular-nums">
                {curtainOpen
                  ? `Scena ${activeScene.sceneNumber} di ${totalScenes}`
                  : 'Sipario Chiuso'}
              </span>
              <span aria-hidden="true" className="text-[#FDE68A]/50">
                ·
              </span>
              <span className="font-medium text-[#FFFDF9]/90">
                {curtainOpen
                  ? MOOD_TAG[activeScene.mood ?? 'oven-amber']
                  : 'Teatro delle Ombre'}
              </span>
            </div>

            {/* Quick Scene Switcher Dots / Numbers directly on the Stage Apron */}
            <div
              className="flex items-center gap-1.5"
              role="group"
              aria-label="Cambio rapido scena dal palco"
            >
              {Array.from({ length: totalScenes }, (_, idx) => {
                const num = idx + 1;
                const isActive = curtainOpen && activeScene.sceneNumber === num;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => onSelectScene(num)}
                    aria-label={`Vai alla scena ${num}`}
                    aria-current={isActive ? 'step' : undefined}
                    className={`flex h-7 w-7 items-center justify-center text-[11px] font-bold tabular-nums transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#FEF08A] text-[#582E14] shadow-[0_0_12px_rgba(254,240,138,0.85)]'
                        : 'border border-[#FDE68A]/35 bg-[#44220D]/55 text-[#FEF3C7] hover:border-[#FEF08A] hover:bg-[#582E14]'
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>

            {/* Brass Footlights */}
            <div aria-hidden="true" className="hidden items-center gap-3.5 lg:flex">
              {[0, 1, 2, 3, 4].map((lamp) => (
                <span
                  key={lamp}
                  className="h-2.5 w-4 rounded-t-full border border-[#F59E0B] bg-[#FEF08A] shadow-[0_-4px_12px_rgba(254,240,138,0.95)]"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Front Platea Limestone Balustrade */}
        <div
          aria-hidden="true"
          className="flex items-center justify-between border-t border-[#C59B38]/60 bg-gradient-to-b from-[#EDE6D8] to-[#E2D9C8] px-6 py-1.5"
        >
          <span className="h-1 flex-1 bg-[repeating-linear-gradient(90deg,#C59B38_0px,#C59B38_6px,transparent_6px,transparent_18px)] opacity-45" />
          <span className="px-4 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#78350F]/75">
            Platea
          </span>
          <span className="h-1 flex-1 bg-[repeating-linear-gradient(90deg,#C59B38_0px,#C59B38_6px,transparent_6px,transparent_18px)] opacity-45" />
        </div>
      </div>
    </section>
  );
}
