import { useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { Language, ScooterModel } from '../types/scooter';
import { formatPriceUzs, getTelegramOrderUrl } from '../data/scooters';
import { TRANSLATIONS } from '../data/translations';

interface ScooterCardProps {
  scooter: ScooterModel;
  lang: Language;
  onSelect: (scooter: ScooterModel) => void;
}

export function ScooterCard({ scooter, lang, onSelect }: ScooterCardProps) {
  const [imgError, setImgError] = useState(false);
  const t = TRANSLATIONS[lang];
  const priceText = formatPriceUzs(scooter.priceUzs, lang);
  const categoryLabel = t.catalog.categories[scooter.category];
  const telegramUrl = getTelegramOrderUrl(scooter.name, priceText);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-[#131720]">
      {/* Studio Product Image with resilient fallback */}
      <button
        type="button"
        onClick={() => onSelect(scooter)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-[#181D28]"
        aria-label={`${scooter.name} — ${t.catalog.detailsButton}`}
      >
        {!imgError ? (
          <img
            src={scooter.image}
            alt={scooter.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-200 to-zinc-100 p-6 text-center dark:from-zinc-800 dark:to-zinc-900">
            <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
              {scooter.name}
            </span>
            <span className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {categoryLabel}
            </span>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {/* Clean unboxed metadata (Zero-Pill discipline) */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span>{categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {scooter.specs.rangeKm} {t.catalog.rangeUnit}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {scooter.specs.topSpeedKmh} {t.catalog.speedUnit}
            </span>
          </div>

          <h3 className="mt-2 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            <button
              type="button"
              onClick={() => onSelect(scooter)}
              className="text-left hover:text-blue-600 focus-visible:outline-none focus-visible:underline dark:hover:text-blue-400"
            >
              {scooter.name}
            </button>
          </h3>

          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {scooter.tagline[lang]}
          </p>
        </div>

        {/* Price & Action Footer */}
        <div className="mt-5 border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
          <div className="flex items-baseline justify-between gap-3">
            <span className="font-mono text-lg font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
              {priceText}
            </span>
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {scooter.availability[lang]}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-2.5">
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 dark:bg-blue-600 dark:hover:bg-blue-500 dark:focus-visible:ring-offset-[#131720]"
            >
              <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.catalog.buyButton}</span>
            </a>

            <button
              type="button"
              onClick={() => onSelect(scooter)}
              className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-lg border border-zinc-200 bg-transparent px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors duration-150 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <span>{t.catalog.detailsButton}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
