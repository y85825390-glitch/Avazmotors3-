import { useEffect, useMemo, useState } from 'react';
import { Globe, Moon, Send, Sun, ChevronRight } from 'lucide-react';
import {
  HERO_RIDER_IMAGE,
  SCOOTER_MODELS,
  TELEGRAM_BASE_URL,
  TELEGRAM_USERNAME,
  formatPriceUzs,
  getTelegramOrderUrl,
} from './data/scooters';
import { TRANSLATIONS } from './data/translations';
import { Language, ScooterCategory, ScooterModel, ThemeMode } from './types/scooter';
import { ScooterCard } from './components/ScooterCard';
import { ScooterModal } from './components/ScooterModal';
import { ScooterRiderScene } from './components/ScooterRiderScene';

const THEME_STORAGE_KEY = 'avazmoto-theme';
const LANG_STORAGE_KEY = 'avazmoto-lang';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  return 'light';
}

function getInitialLang(): Language {
  if (typeof window === 'undefined') return 'uz';
  const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (saved === 'uz' || saved === 'ru' || saved === 'en') return saved;
  return 'uz';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [category, setCategory] = useState<ScooterCategory>('all');
  const [selectedScooter, setSelectedScooter] = useState<ScooterModel | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  }, [lang]);

  const filteredScooters = useMemo(() => {
    if (category === 'all') return SCOOTER_MODELS;
    return SCOOTER_MODELS.filter((item) => item.category === category);
  }, [category]);

  const categories: { id: ScooterCategory; label: string }[] = [
    { id: 'all', label: t.catalog.categories.all },
    { id: 'pocket', label: t.catalog.categories.pocket },
    { id: 'veloscooter', label: t.catalog.categories.veloscooter },
    { id: 'sport', label: t.catalog.categories.sport },
    { id: 'cargo', label: t.catalog.categories.cargo },
  ];

  const languageOptions: { id: Language; label: string }[] = [
    { id: 'uz', label: "O'zbek" },
    { id: 'ru', label: 'Русский' },
    { id: 'en', label: 'English' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-zinc-900 transition-colors duration-200 dark:bg-[#0B0D11] dark:text-zinc-100">
      {/* Top Bar: Strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/90 bg-[#F8F9FA]/90 backdrop-blur-md transition-colors duration-200 dark:border-zinc-800/90 dark:bg-[#0B0D11]/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 dark:text-zinc-50"
          >
            AvazMoto
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-sm font-medium text-zinc-600 md:flex dark:text-zinc-300"
          >
            <a
              href="#models"
              className="transition-colors hover:text-zinc-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 dark:hover:text-white"
            >
              {t.nav.models}
            </a>
            <a
              href="#comparison"
              className="transition-colors hover:text-zinc-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 dark:hover:text-white"
            >
              {t.nav.comparison}
            </a>
            <a
              href="#benefits"
              className="transition-colors hover:text-zinc-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 dark:hover:text-white"
            >
              {t.nav.benefits}
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-zinc-900 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 dark:hover:text-white"
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* Zone 3: Single primary Telegram Buy CTA */}
          <div className="shrink-0">
            <a
              href={TELEGRAM_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.buyCta}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Section 1: Hero Showcase + Interactive Controls + Live Rider Track */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pt-8">
          {/* Hero Utility Toolbar: Day/Night Mode & Language Switcher */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
            {/* Day / Night Mode Switch */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {t.controls.themeLabel}
              </span>
              <div
                role="group"
                aria-label={t.controls.themeLabel}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-[#131720]"
              >
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  aria-pressed={theme === 'light'}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    theme === 'light'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.controls.themeDay}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  aria-pressed={theme === 'dark'}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    theme === 'dark'
                      ? 'bg-blue-600 text-white'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.controls.themeNight}</span>
                </button>
              </div>
            </div>

            {/* Language Switcher */}
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.controls.langLabel}</span>
              </span>
              <div
                role="group"
                aria-label={t.controls.langLabel}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-[#131720]"
              >
                {languageOptions.map((option) => {
                  const active = lang === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setLang(option.id)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[34px] items-center rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-blue-600 text-white'
                          : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2-Column Split Hero */}
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                {t.hero.kicker}
              </p>

              <h1
                className="mt-3 max-w-xl font-display font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)', lineHeight: 1.08, textWrap: 'balance' }}
              >
                {t.hero.title}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={TELEGRAM_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 dark:bg-blue-600 dark:hover:bg-blue-500"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.hero.primaryBuy}</span>
                </a>

                <a
                  href="#models"
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 transition-colors duration-150 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 dark:border-zinc-700 dark:bg-[#131720] dark:text-zinc-100 dark:hover:bg-zinc-800"
                >
                  <span>{t.hero.secondaryBrowse}</span>
                  <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Hero Photographic Visual: Person Riding a Scooter */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-[#131720]">
                {!heroImgError ? (
                  <img
                    src={HERO_RIDER_IMAGE}
                    alt={t.hero.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="h-full w-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] items-center justify-center bg-gradient-to-br from-zinc-200 to-zinc-300 p-8 text-center dark:from-zinc-800 dark:to-zinc-900">
                    <p className="max-w-xs text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {t.hero.imageAlt}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-Column Highlights Strip below Hero Split */}
          <div className="mt-8 grid grid-cols-2 gap-4 border-y border-zinc-200 py-5 dark:border-zinc-800 lg:grid-cols-4 lg:gap-8">
            {t.hero.highlights.map((item) => (
              <div key={item.label}>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.label}</p>
                <p className="mt-1 font-mono text-base font-semibold tabular-nums text-zinc-900 dark:text-zinc-50 sm:text-lg">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Animated Live Scooter Rider Track right in Hero */}
          <div className="mt-8">
            <ScooterRiderScene theme={theme} caption={t.hero.riderCaption} />
          </div>
        </section>

        {/* Section 2: Scooter Models & Prices in UZS */}
        <section
          id="models"
          className="border-t border-zinc-200 bg-white/60 py-16 transition-colors duration-200 dark:border-zinc-800 dark:bg-[#0E1117]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
                  {t.catalog.heading}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                  {t.catalog.subheading}
                </p>
              </div>

              {/* Category Filter Tabs */}
              <div
                role="tablist"
                aria-label={t.catalog.heading}
                className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-[#131720]"
              >
                {categories.map((cat) => {
                  const active = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(cat.id)}
                      className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-zinc-900 shadow-xs dark:bg-blue-600 dark:text-white'
                          : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3-Column Product Grid */}
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredScooters.map((scooter) => (
                <ScooterCard
                  key={scooter.id}
                  scooter={scooter}
                  lang={lang}
                  onSelect={setSelectedScooter}
                />
              ))}

              {/* Symmetrical 6th Editorial Consultation Card when showing all models */}
              {category === 'all' && (
                <article className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-[#131720]">
                  <div>
                    <div className="flex aspect-[4/3] items-center justify-center rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#181D28]">
                      {/* Minimal technical blueprint SVG of a scooter */}
                      <svg
                        viewBox="0 0 240 140"
                        className="h-full w-full max-w-[200px] text-blue-600 dark:text-blue-400"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="56"
                          cy="102"
                          r="22"
                          stroke="currentColor"
                          strokeWidth="3"
                        />
                        <circle cx="56" cy="102" r="8" stroke="currentColor" strokeWidth="2" />
                        <circle
                          cx="184"
                          cy="102"
                          r="22"
                          stroke="currentColor"
                          strokeWidth="3"
                        />
                        <circle cx="184" cy="102" r="8" stroke="currentColor" strokeWidth="2" />
                        <path
                          d="M48 84C48 70 62 64 80 64H110L122 92H164L150 38L168 34L184 98"
                          stroke="currentColor"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M72 64C72 56 80 52 94 52H112"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        <line
                          x1="24"
                          y1="126"
                          x2="216"
                          y2="126"
                          stroke="currentColor"
                          strokeOpacity="0.3"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                      {t.catalog.consultTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {t.catalog.consultDesc}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                    <p className="font-mono text-sm font-medium text-zinc-500 dark:text-zinc-400">
                      @{TELEGRAM_USERNAME}
                    </p>
                    <a
                      href={getTelegramOrderUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.catalog.consultCta}</span>
                    </a>
                  </div>
                </article>
              )}
            </div>
          </div>
        </section>

        {/* Section 3: Technical Comparison Table & Benefits */}
        <section
          id="comparison"
          className="border-t border-zinc-200 py-16 dark:border-zinc-800"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
              {t.comparison.heading}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
              {t.comparison.subheading}
            </p>

            <div className="mt-8 overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#131720]">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-600 dark:border-zinc-800 dark:bg-[#181D28] dark:text-zinc-300">
                    <th className="px-5 py-3.5">{t.comparison.colModel}</th>
                    <th className="px-4 py-3.5">{t.comparison.colRange}</th>
                    <th className="px-4 py-3.5">{t.comparison.colSpeed}</th>
                    <th className="px-4 py-3.5">{t.comparison.colPower}</th>
                    <th className="px-4 py-3.5">{t.comparison.colCharge}</th>
                    <th className="px-4 py-3.5">{t.comparison.colPrice}</th>
                    <th className="px-5 py-3.5 text-right">{t.comparison.colAction}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {SCOOTER_MODELS.map((model) => {
                    const priceText = formatPriceUzs(model.priceUzs, lang);
                    return (
                      <tr
                        key={model.id}
                        className="transition-colors hover:bg-zinc-50/80 dark:hover:bg-[#181D28]/60"
                      >
                        <td className="px-5 py-4 font-semibold text-zinc-900 dark:text-zinc-50">
                          <button
                            type="button"
                            onClick={() => setSelectedScooter(model)}
                            className="text-left hover:text-blue-600 hover:underline dark:hover:text-blue-400"
                          >
                            {model.name}
                          </button>
                        </td>
                        <td className="px-4 py-4 font-mono tabular-nums text-zinc-700 dark:text-zinc-300">
                          {model.specs.rangeKm} {t.catalog.rangeUnit}
                        </td>
                        <td className="px-4 py-4 font-mono tabular-nums text-zinc-700 dark:text-zinc-300">
                          {model.specs.topSpeedKmh} {t.catalog.speedUnit}
                        </td>
                        <td className="px-4 py-4 font-mono tabular-nums text-zinc-700 dark:text-zinc-300">
                          {model.specs.motorWatts} W
                        </td>
                        <td className="px-4 py-4 font-mono tabular-nums text-zinc-700 dark:text-zinc-300">
                          {model.specs.chargeHours.includes('L')
                            ? model.specs.chargeHours
                            : `${model.specs.chargeHours} ${t.catalog.chargeUnit}`}
                        </td>
                        <td className="px-4 py-4 font-mono font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
                          {priceText}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <a
                            href={getTelegramOrderUrl(model.name, priceText)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap shrink-0 dark:hover:bg-blue-500"
                          >
                            <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.comparison.orderShort}</span>
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Benefits Grid */}
            <div id="benefits" className="mt-16 border-t border-zinc-200 pt-14 dark:border-zinc-800">
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                {t.benefits.heading}
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                {t.benefits.items.map((item, idx) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#131720]"
                  >
                    <p className="font-mono text-xs font-semibold tabular-nums text-blue-600 dark:text-blue-400">
                      0{idx + 1}
                    </p>
                    <h3 className="mt-2.5 text-base font-semibold text-zinc-900 dark:text-zinc-50">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        id="contact"
        className="border-t border-zinc-200 bg-white py-10 transition-colors duration-200 dark:border-zinc-800 dark:bg-[#0B0D11]"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-50">
              AvazMoto
            </p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{t.footer.tagline}</p>
            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-500">{t.footer.rights}</p>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              {t.footer.telegramLabel}: @{TELEGRAM_USERNAME}
            </span>
            <a
              href={TELEGRAM_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 dark:hover:bg-blue-500"
            >
              <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.footer.buyNow}</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Scooter Detail Modal */}
      <ScooterModal
        scooter={selectedScooter}
        lang={lang}
        onClose={() => setSelectedScooter(null)}
      />
    </div>
  );
}
