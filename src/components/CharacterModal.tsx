import { useEffect } from 'react';
import { Scissors, X } from 'lucide-react';
import type { CharacterProfile } from '../types/theater';
import { CharacterSilhouette } from './ShadowSilhouettes';

interface CharacterModalProps {
  character: CharacterProfile | null;
  onClose: () => void;
}

export function CharacterModal({ character, onClose }: CharacterModalProps) {
  useEffect(() => {
    if (!character) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [character, onClose]);

  if (!character) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1A1817]/55 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="character-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-[#DFD8CC] bg-white text-[#1A1817] shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Strip */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#EAE4D8] bg-white/95 px-5 py-4 backdrop-blur-md sm:px-7">
          <div className="min-w-0 pr-4">
            <p
              className="truncate text-xs font-semibold tracking-wider uppercase"
              style={{ color: character.theme.accentHex }}
            >
              {character.eraTag}
            </p>
            <h3
              id="character-modal-title"
              className="mt-0.5 truncate font-display text-xl font-bold text-[#1A1817] sm:text-2xl"
            >
              {character.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi scheda personaggio"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#DCD5C7] text-[#57524A] transition-colors hover:border-[#991B1B] hover:text-[#991B1B] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7">
          <div className="grid gap-6 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <div
                className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-xl border border-[#EAE4D8] p-4"
                style={{
                  backgroundColor: character.theme.cardBgHex,
                  backgroundImage: `radial-gradient(circle at 50% 46%, ${character.theme.glowRgba} 0%, transparent 74%)`,
                }}
              >
                <CharacterSilhouette
                  id={character.id}
                  lensGlowColor="#FFFDF9"
                  className="h-full w-full text-[#181513]"
                />
                <span className="absolute bottom-3 left-3 text-xs font-medium text-[#57524A]">
                  Sagoma fissa su asticella
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between space-y-5 sm:col-span-7">
              <div>
                <p
                  className="text-sm font-semibold"
                  style={{ color: character.theme.accentHex }}
                >
                  {character.roleTitle}
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#3D3832]">
                  {character.summary}
                </p>
              </div>

              <dl className="divide-y divide-[#EFECE6] border-y border-[#E6E0D4] text-sm">
                <div className="py-3.5">
                  <dt className="text-xs font-medium uppercase tracking-wider text-[#6E675E]">
                    Oggetto Simbolo
                  </dt>
                  <dd className="mt-1 text-[#1A1817]">
                    {character.symbolicObject}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#6E675E]">
                    <Scissors
                      className="h-3.5 w-3.5"
                      style={{ color: character.theme.accentHex }}
                      aria-hidden="true"
                    />
                    <span>La Sagoma in Cartoncino</span>
                  </dt>
                  <dd className="mt-1.5 leading-relaxed text-[#4E4840]">
                    {character.puppetMechanism}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


