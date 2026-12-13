/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import {
  ArrowRight,
  Camera,
  Film,
  ScrollText,
  Theater,
  Users,
} from 'lucide-react';
import { BackstageSection } from './components/BackstageSection';
import { CharacterModal } from './components/CharacterModal';
import { FooterBar } from './components/FooterBar';
import { PhotoLightbox, type LightboxSlide } from './components/PhotoLightbox';
import { PlaybillScript } from './components/PlaybillScript';
import { ProtagonistsGallery } from './components/ProtagonistsGallery';
import { TheaterProscenium } from './components/TheaterProscenium';
import {
  BUILTIN_STAGE_PHOTOS,
  CHARACTERS,
  DEFAULT_SCRIPT_SCENES,
  DESIGN_SHEET_ASSETS,
} from './data/dossierData';
import type { CharacterId, CharacterProfile } from './types/theater';

type PlaybillTab = 'copione' | 'protagonisti' | 'spettacolo';

export default function App() {
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [activeSceneNum, setActiveSceneNum] = useState(1);
  const [activeTab, setActiveTab] = useState<PlaybillTab>('copione');
  const [selectedCharacterId, setSelectedCharacterId] =
    useState<CharacterId | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    slides: LightboxSlide[];
    index: number;
  } | null>(null);

  const playbillRef = useRef<HTMLElement | null>(null);
  const scriptScenes = DEFAULT_SCRIPT_SCENES;

  const currentScene =
    scriptScenes.find((s) => s.sceneNumber === activeSceneNum) ??
    scriptScenes[0];

  const handleSelectScene = (sceneNumber: number) => {
    if (!curtainOpen) setCurtainOpen(true);
    setActiveSceneNum(sceneNumber);
  };

  const handleSelectTab = (tab: PlaybillTab) => {
    if (!curtainOpen) setCurtainOpen(true);
    setActiveTab(tab);
  };

  const selectedCharacter: CharacterProfile | null =
    CHARACTERS.find((c) => c.id === selectedCharacterId) ?? null;

  const workshopTeaserSlides: LightboxSlide[] = [
    ...BUILTIN_STAGE_PHOTOS.map((photo) => ({
      id: photo.id,
      src: photo.src,
      title: photo.phase,
      caption: photo.caption,
    })),
    ...DESIGN_SHEET_ASSETS.map((sheet) => ({
      id: sheet.id,
      src: sheet.src,
      title: sheet.title,
      caption: sheet.note,
    })),
  ];

  const teaserCards = [
    {
      slideIndex: 0,
      src: BUILTIN_STAGE_PHOTOS[0].src,
      label: BUILTIN_STAGE_PHOTOS[0].phase,
      alt: BUILTIN_STAGE_PHOTOS[0].caption,
      isContain: false,
    },
    {
      slideIndex: 1,
      src: BUILTIN_STAGE_PHOTOS[1].src,
      label: BUILTIN_STAGE_PHOTOS[1].phase,
      alt: BUILTIN_STAGE_PHOTOS[1].caption,
      isContain: false,
    },
    {
      slideIndex: 3,
      src: BUILTIN_STAGE_PHOTOS[3].src,
      label: BUILTIN_STAGE_PHOTOS[3].phase,
      alt: BUILTIN_STAGE_PHOTOS[3].caption,
      isContain: false,
    },
    {
      slideIndex: BUILTIN_STAGE_PHOTOS.length,
      src: DESIGN_SHEET_ASSETS[0].src,
      label: 'Tavola Bozzetto Cast',
      alt: DESIGN_SHEET_ASSETS[0].title,
      isContain: true,
    },
  ];

  const handleOpenFullGallery = () => {
    handleSelectTab('spettacolo');
    playbillRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen theater-auditorium-bg text-[#1A1817]">
      {/* Quiet Classical Theater Masthead */}
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 pt-4 sm:px-6 sm:pt-5">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-xl font-bold italic text-[#1A1817] sm:text-2xl">
            Cisti Fornaio
          </span>
          <span className="hidden text-xs text-[#6E675E] sm:inline">
            Teatro delle Ombre · Decameron VI, 2
          </span>
        </div>

        <p className="text-xs font-medium text-[#78350F]">
          Firenze · Estate 1300
        </p>
      </header>

      <main>
        {/* Central Architectural Theater Proscenium Stage with Opening Curtains */}
        <TheaterProscenium
          curtainOpen={curtainOpen}
          activeScene={currentScene}
          totalScenes={scriptScenes.length}
          onOpenCurtain={() => setCurtainOpen(true)}
          onCloseCurtain={() => setCurtainOpen(false)}
          onSelectScene={handleSelectScene}
        />

        {/* Theater Playbill ("Il Libretto di Sala") directly below the Stage Apron */}
        <section
          ref={playbillRef}
          aria-label="Libretto di Sala"
          className="mx-auto max-w-6xl px-3 pt-6 sm:px-6 sm:pt-8"
        >
          {/* Playbill Navigation Ribbon */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#E3DDD3] pb-3">
            <div
              role="tablist"
              aria-label="Sezioni del Libretto di Sala"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'copione'}
                onClick={() => handleSelectTab('copione')}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'copione'
                    ? 'bg-[#991B1B] text-white shadow-xs'
                    : 'bg-white text-[#4E4840] border border-[#E3DDD3] hover:border-[#991B1B] hover:text-[#991B1B]'
                }`}
              >
                <ScrollText className="h-4 w-4" aria-hidden="true" />
                <span>Copione in Scena</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'protagonisti'}
                onClick={() => handleSelectTab('protagonisti')}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'protagonisti'
                    ? 'bg-[#0F766E] text-white shadow-xs'
                    : 'bg-white text-[#4E4840] border border-[#E3DDD3] hover:border-[#0F766E] hover:text-[#0F766E]'
                }`}
              >
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>I 6 Protagonisti</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'spettacolo'}
                onClick={() => handleSelectTab('spettacolo')}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'spettacolo'
                    ? 'bg-[#B45309] text-white shadow-xs'
                    : 'bg-white text-[#4E4840] border border-[#E3DDD3] hover:border-[#B45309] hover:text-[#B45309]'
                }`}
              >
                <Film className="h-4 w-4" aria-hidden="true" />
                <span>Dietro le Quinte, Foto &amp; Video</span>
              </button>
            </div>

            {!curtainOpen && (
              <button
                type="button"
                onClick={() => setCurtainOpen(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#991B1B] hover:underline cursor-pointer whitespace-nowrap"
              >
                <Theater className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Apri le tende sul palco per iniziare</span>
              </button>
            )}
          </div>

          {/* Active Playbill Content */}
          <div className="pt-6">
            {activeTab === 'copione' && (
              <PlaybillScript
                scenes={scriptScenes}
                activeSceneNum={activeSceneNum}
                onSelectScene={handleSelectScene}
              />
            )}

            {activeTab === 'protagonisti' && (
              <ProtagonistsGallery
                characters={CHARACTERS}
                onSelectCharacter={(char) => setSelectedCharacterId(char.id)}
              />
            )}

            {activeTab === 'spettacolo' && (
              <BackstageSection
                onOpenLightbox={(slides, index) =>
                  setLightboxState({ slides, index })
                }
              />
            )}
          </div>

          {activeTab !== 'spettacolo' && (
            <div className="mt-10 rounded-xl border border-[#E3DDD3] bg-white p-5 shadow-xs sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFECE6] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Camera
                    className="h-5 w-5 text-[#B45309]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#1A1817]">
                      Dal Laboratorio della Classe
                    </h3>
                    <p className="text-xs text-[#6E675E]">
                      Video dello spettacolo, {BUILTIN_STAGE_PHOTOS.length}{' '}
                      fotografie reali e {DESIGN_SHEET_ASSETS.length} tavole
                      bozzetto delle sagome.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleOpenFullGallery}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#B45309]/40 bg-[#FFFBEB] px-3.5 py-2 text-xs font-semibold text-[#92400E] transition-colors hover:bg-[#FEF3C7] cursor-pointer"
                >
                  <span>Guarda il Video e la Galleria</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                {teaserCards.map((card) => (
                  <button
                    key={card.label}
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        slides: workshopTeaserSlides,
                        index: card.slideIndex,
                      })
                    }
                    className="group overflow-hidden rounded-lg border border-[#E3DDD3] bg-[#FAF8F5] text-left transition-all hover:border-[#C59B38] hover:shadow-xs cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-white">
                      <img
                        src={card.src}
                        alt={card.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                          card.isContain ? 'object-contain p-1.5' : 'object-cover'
                        }`}
                      />
                    </div>
                    <p className="truncate px-2.5 py-2 text-xs font-semibold text-[#3D3832]">
                      {card.label}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      <FooterBar />

      <CharacterModal
        character={selectedCharacter}
        onClose={() => setSelectedCharacterId(null)}
      />

      <PhotoLightbox
        slides={lightboxState?.slides ?? []}
        activeIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(index) =>
          setLightboxState((prev) => (prev ? { ...prev, index } : null))
        }
      />
    </div>
  );
}
