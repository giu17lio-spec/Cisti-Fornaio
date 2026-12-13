import { ArrowUp } from 'lucide-react';

export function FooterBar() {
  return (
    <footer className="mt-16 border-t border-[#DDD6C7] bg-[#F1EDE4] py-10 text-[#1A1817]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#D8D0C0] pb-7 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-xl font-bold italic text-[#1A1817]">
              Cisti Fornaio – Teatro delle Ombre
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#57524A]">
              Locandina digitale di sala · Ispirata al Decameron (VI, 2) di
              Giovanni Boccaccio.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-md border border-[#CCC3B3] bg-white px-4 py-2 text-xs font-medium text-[#1A1817] transition-colors hover:border-[#991B1B] hover:text-[#991B1B] cursor-pointer whitespace-nowrap sm:self-auto"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Torna al Palco</span>
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#57524A]">
          <span>Firenze, Anno Domini 1300 · Bottega di Santa Maria Ughi</span>
          <span>Spettacolo scolastico di Teatro delle Ombre</span>
        </div>
      </div>
    </footer>
  );
}

