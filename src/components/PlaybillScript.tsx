import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy } from 'lucide-react';
import { PAMPINEA_PROLOGUE } from '../data/dossierData';
import type { ScriptScene } from '../types/theater';

interface PlaybillScriptProps {
  scenes: ScriptScene[];
  activeSceneNum: number;
  onSelectScene: (sceneNumber: number) => void;
}

export function PlaybillScript({
  scenes,
  activeSceneNum,
  onSelectScene,
}: PlaybillScriptProps) {
  const [copiedScene, setCopiedScene] = useState(false);

  const activeScene =
    scenes.find((s) => s.sceneNumber === activeSceneNum) ?? scenes[0];

  const handleSceneChange = (num: number) => {
    onSelectScene(num);
  };

  const handleCopyScene = async () => {
    const lines = activeScene.blocks
      .map((b) =>
        b.type === 'stage-direction'
          ? `[${b.text}]`
          : `${b.speaker}: ${b.direction ? `${b.direction} ` : ''}${b.text}`
      )
      .join('\n');
    const fullText = `Scena ${activeScene.sceneNumber} — ${activeScene.title}\nScena: ${activeScene.setting}\n\n${lines}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedScene(true);
      window.setTimeout(() => setCopiedScene(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="space-y-6">
      {/* 8-Scene Selector Rail */}
      <div className="border-b border-[#E3DDD3] pb-4">
        <div
          role="tablist"
          aria-label="Seleziona scena sul palco"
          className="flex gap-2 overflow-x-auto pb-1"
        >
          {scenes.map((scene) => {
            const isActive = scene.sceneNumber === activeSceneNum;
            return (
              <button
                key={scene.sceneNumber}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSceneChange(scene.sceneNumber)}
                className={`min-h-[40px] shrink-0 rounded-md border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                  isActive
                    ? 'border-[#991B1B] bg-[#991B1B] text-white'
                    : 'border-[#DCD5C7] bg-white text-[#4E4840] hover:border-[#991B1B] hover:text-[#991B1B]'
                }`}
              >
                {scene.sceneNumber}. {scene.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pampinea's Epigraph on Scene 1 */}
      {activeSceneNum === 1 && (
        <div className="rounded-xl border border-[#E3DDD3] bg-[#FFFDF7] px-5 py-4 shadow-xs">
          <p className="text-[11px] font-bold tracking-widest uppercase text-[#B45309]">
            Prologo di Pampinea · {PAMPINEA_PROLOGUE.citation}
          </p>
          <p className="playbill-dropcap mt-2 font-display text-lg italic leading-relaxed text-[#1A1817] sm:text-xl">
            {PAMPINEA_PROLOGUE.quote}
          </p>
        </div>
      )}

      {/* Scene Script Folio */}
      <article className="rounded-xl border border-[#E3DDD3] bg-white p-5 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFECE6] pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#991B1B] tabular-nums">
              Scena {activeScene.sceneNumber} di {scenes.length}
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold italic text-[#1A1817] sm:text-4xl">
              {activeScene.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCopyScene}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#DCD5C7] bg-[#FAF8F5] px-3.5 py-2 text-xs font-medium text-[#4E4840] transition-colors hover:border-[#B45309] hover:text-[#B45309] cursor-pointer whitespace-nowrap"
          >
            {copiedScene ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#0F766E]" />
                <span>Copiata</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copia scena</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-5">
            <p className="rounded-lg border border-[#E6E0D4] bg-[#FAF8F5] px-4 py-3 text-sm italic leading-relaxed text-[#57524A]">
              <span className="font-semibold not-italic text-[#991B1B]">
                Indicazione scenica:{' '}
              </span>
              {activeScene.setting}
            </p>

            <div className="mt-6 max-w-3xl space-y-4">
              {activeScene.blocks.map((block, idx) => {
                if (block.type === 'stage-direction') {
                  return (
                    <p
                      key={idx}
                      className="py-1 text-sm font-medium italic text-[#0F766E]"
                    >
                      — {block.text}
                    </p>
                  );
                }

                const hasFamousLine = block.text.includes('mandato ad Arno');

                const speakerColor = block.speaker.includes('RACHELE')
                  ? 'text-[#0F766E]'
                  : block.speaker.includes('GERI')
                    ? 'text-[#991B1B]'
                    : block.speaker.includes('SERVO')
                      ? 'text-[#C2410C]'
                      : block.speaker.includes('PAMPINEA')
                        ? 'text-[#1D4ED8]'
                        : 'text-[#B45309]';

                return (
                  <div
                    key={idx}
                    className={`rounded-lg p-3.5 sm:p-4 ${
                      hasFamousLine
                        ? 'border border-[#D97706]/50 bg-[#FFFBEB]'
                        : 'border border-[#EFECE6] bg-[#FCFAF7]'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span
                        className={`font-display text-lg font-bold tracking-wide ${speakerColor}`}
                      >
                        {block.speaker}
                      </span>
                      {block.direction && (
                        <span className="text-xs italic text-[#6E675E]">
                          {block.direction}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#1A1817] sm:text-base">
                      {block.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        {/* Prev / Next Scene Controls */}
        <div className="mt-8 flex items-center justify-between border-t border-[#EFECE6] pt-5">
          <button
            type="button"
            disabled={activeSceneNum <= 1}
            onClick={() => handleSceneChange(activeSceneNum - 1)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#DCD5C7] bg-[#FAF8F5] px-4 py-2 text-xs font-medium text-[#1A1817] transition-colors hover:border-[#991B1B] hover:text-[#991B1B] disabled:opacity-35 cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Scena precedente</span>
          </button>

          <button
            type="button"
            disabled={activeSceneNum >= scenes.length}
            onClick={() => handleSceneChange(activeSceneNum + 1)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#DCD5C7] bg-[#FAF8F5] px-4 py-2 text-xs font-medium text-[#1A1817] transition-colors hover:border-[#991B1B] hover:text-[#991B1B] disabled:opacity-35 cursor-pointer disabled:cursor-default"
          >
            <span>Scena successiva</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </article>
    </div>
  );
}
