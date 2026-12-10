import { useEffect, useState } from 'react';
import { Send, X } from 'lucide-react';
import { Language, ScooterModel } from '../types/scooter';
import { formatPriceUzs, getTelegramOrderUrl } from '../data/scooters';
import { TRANSLATIONS } from '../data/translations';

interface ScooterModalProps {
  scooter: ScooterModel | null;
  lang: Language;
  onClose: () => void;
}

export function ScooterModal({ scooter, lang, onClose }: ScooterModalProps) {
  const [selectedColorId, setSelectedColorId] = useState<string>('');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (scooter) {
      setSelectedColorId(scooter.colors[0]?.id ?? '');
      setImgError(false);
    }
  }, [scooter]);

  useEffect(() => {
    if (!scooter) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scooter, onClose]);

  if (!scooter) return null;

  const t = TRANSLATIONS[lang];
  const priceText = formatPriceUzs(scooter.priceUzs, lang);
  const selectedColor =
    scooter.colors.find((c) => c.id === selectedColorId) ?? scooter.colors[0];
  const telegramUrl = getTelegramOrderUrl(
    `${scooter.name}${selectedColor ? ` (${selectedColor.label[lang]})` : ''}`,
    priceText
  );

  const specRows = [
    { label: t.modal.rangeLabel, value: `${scooter.specs.rangeKm} ${t.catalog.rangeUnit}` },
    { label: t.modal.speedLabel, value: `${scooter.specs.topSpeedKmh} ${t.catalog.speedUnit}` },
    { label: t.modal.powerLabel, value: `${scooter.specs.motorWatts} W` },
    {
      label: t.modal.chargeLabel,
      value: scooter.specs.chargeHours.includes('L')
        ? scooter.specs.chargeHours
        : `${scooter.specs.chargeHours} ${t.catalog.chargeUnit}`,
    },
    { label: t.modal.weightLabel, value: `${scooter.specs.weightKg} kg` },
    { label: t.modal.batteryLabel, value: scooter.specs.battery },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scooter-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-[#131720]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t.modal.close}
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white/90 text-zinc-700 transition-colors hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:bg-[#1A202C]/90 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Studio Gallery */}
          <div className="flex items-center justify-center bg-zinc-100 p-6 dark:bg-[#181D28] lg:col-span-6">
            {!imgError ? (
              <img
                src={scooter.image}
                alt={scooter.name}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-zinc-200 dark:bg-zinc-800">
                <span className="text-base font-semibold text-zinc-700 dark:text-zinc-200">
                  {scooter.name}
                </span>
              </div>
            )}
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span>{t.catalog.categories[scooter.category]}</span>
                <span aria-hidden="true">·</span>
                <span>{scooter.availability[lang]}</span>
              </div>

              <h2
                id="scooter-modal-title"
                className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
              >
                {scooter.name}
              </h2>

              <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-blue-600 dark:text-blue-400">
                {priceText}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {scooter.description[lang]}
              </p>

              {/* Color Swatches */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  <span>{t.modal.colorLabel}</span>
                  <span className="text-zinc-900 dark:text-zinc-100">
                    {selectedColor?.label[lang]}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2.5">
                  {scooter.colors.map((color) => {
                    const active = color.id === selectedColor?.id;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setSelectedColorId(color.id)}
                        aria-label={color.label[lang]}
                        className={`flex h-10 items-center gap-2 rounded-lg border px-3 text-xs font-medium transition-colors ${
                          active
                            ? 'border-blue-600 bg-blue-50/70 text-zinc-900 dark:border-blue-500 dark:bg-blue-950/40 dark:text-zinc-50'
                            : 'border-zinc-200 text-zinc-600 hover:border-zinc-300 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-600'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: color.hex }}
                          aria-hidden="true"
                        />
                        <span className="whitespace-nowrap">{color.label[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Specs List */}
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-zinc-200 pt-5 text-sm dark:border-zinc-800">
                {specRows.map((row) => (
                  <div key={row.label}>
                    <dt className="text-xs text-zinc-500 dark:text-zinc-400">{row.label}</dt>
                    <dd className="mt-0.5 font-mono text-sm font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Direct Telegram Purchase CTA */}
            <div className="mt-7 border-t border-zinc-200 pt-5 dark:border-zinc-800">
              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.modal.buyTelegram}</span>
              </a>
              <p className="mt-2 text-center text-xs text-zinc-500 dark:text-zinc-400">
                {t.modal.telegramNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
