import { ArrowUpRight } from 'lucide-react';
import type { CharacterProfile } from '../types/theater';
import { CharacterSilhouette } from './ShadowSilhouettes';

interface ProtagonistsGalleryProps {
  characters: CharacterProfile[];
  onSelectCharacter: (character: CharacterProfile) => void;
}

export function ProtagonistsGallery({
  characters,
  onSelectCharacter,
}: ProtagonistsGalleryProps) {
  return (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-widest uppercase text-[#0F766E]">
          Compagnia delle Ombre · 6 Sagome Fisse
        </p>
        <h2 className="mt-1 font-display text-3xl font-bold italic text-[#1A1817] sm:text-4xl">
          I Protagonisti dello Spettacolo
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#57524A] sm:text-base">
          Tocca una sagoma per leggere la descrizione del personaggio e i
          dettagli della figura in cartoncino.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {characters.map((char, index) => (
          <button
            key={char.id}
            type="button"
            onClick={() => onSelectCharacter(char)}
            className="group relative flex flex-col overflow-hidden rounded-xl border border-[#E3DDD3] bg-white text-left shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#C59B38] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C59B38] cursor-pointer"
          >
            {/* Colored Paper-Mat Shadow Frame */}
            <div
              className="relative flex h-60 w-full items-center justify-center overflow-hidden border-b border-[#EFECE6] p-5"
              style={{ backgroundColor: char.theme.cardBgHex }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-85 transition-opacity duration-200 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at 50% 48%, ${char.theme.glowRgba} 0%, transparent 74%)`,
                }}
              />
              <CharacterSilhouette
                id={char.id}
                lensGlowColor="#FFFDF9"
                className="relative z-10 h-full w-full text-[#181513] transition-transform duration-200 group-hover:scale-[1.04]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="text-xs tabular-nums text-[#6E675E]">
                  0{index + 1} · {char.puppetJointsSummary}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-[#1A1817] transition-colors group-hover:text-[#991B1B]">
                  {char.name}
                </h3>
                <p
                  className="mt-0.5 text-xs font-semibold uppercase tracking-wide"
                  style={{ color: char.theme.accentHex }}
                >
                  {char.roleTitle}
                </p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#57524A]">
                  {char.summary}
                </p>
              </div>

              <div
                className="mt-4 flex items-center justify-between border-t border-[#EFECE6] pt-3 text-xs font-semibold"
                style={{ color: char.theme.accentHex }}
              >
                <span>Leggi descrizione</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

