import { ThemeMode } from '../types/scooter';

interface ScooterRiderSceneProps {
  theme: ThemeMode;
  caption: string;
}

export function ScooterRiderScene({ theme, caption }: ScooterRiderSceneProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className="relative overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100/80 transition-colors duration-200 dark:border-zinc-800 dark:bg-[#11151E]"
      aria-label={caption}
    >
      {/* Sky / skyline silhouette strip */}
      <div className="relative h-28 w-full overflow-hidden sm:h-32">
        {/* Sun in day mode / Moon in night mode */}
        <div
          className={`pointer-events-none absolute right-8 top-4 h-7 w-7 rounded-full transition-all duration-300 ${
            isDark
              ? 'bg-zinc-200 shadow-[0_0_24px_rgba(226,232,240,0.35)]'
              : 'bg-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.45)]'
          }`}
          aria-hidden="true"
        />

        {/* Subtle architectural skyline */}
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute bottom-7 left-0 h-16 w-full text-zinc-200/90 dark:text-zinc-800/70"
          aria-hidden="true"
        >
          <path
            d="M0 120V68h42V40h54v28h36V22h68v46h48V50h40v18h62V30h58v38h32V46h70v22h44V18h64v50h50V44h48v24h56V34h74v34h42V52h60v16h54V26h66v42h46V48h86v72H0z"
            fill="currentColor"
          />
        </svg>

        {/* Asphalt lane & moving road markings */}
        <div className="absolute bottom-0 left-0 right-0 h-8 border-t border-zinc-300 bg-zinc-800 dark:border-zinc-700 dark:bg-[#07090D]">
          <div className="animate-road-dash flex h-full w-[200%] items-center gap-10 px-4">
            {Array.from({ length: 28 }).map((_, idx) => (
              <span
                key={idx}
                className="h-1 w-8 shrink-0 rounded-full bg-zinc-400/70 dark:bg-zinc-600/80"
              />
            ))}
          </div>
        </div>

        {/* Moving scooter & rider */}
        <div className="animate-scooter-cruise absolute bottom-3 left-0 z-10 will-change-transform">
          <div className="animate-rider-bob relative flex items-end">
            {/* Night headlight beam */}
            {isDark && (
              <div
                className="pointer-events-none absolute -right-24 bottom-6 h-10 w-28 origin-left bg-gradient-to-r from-amber-200/55 via-amber-100/20 to-transparent"
                style={{ clipPath: 'polygon(0 38%, 100% 0%, 100% 100%, 0 62%)' }}
                aria-hidden="true"
              />
            )}

            <svg
              width="126"
              height="82"
              viewBox="0 0 126 82"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-sm"
              aria-hidden="true"
            >
              {/* Rear wheel */}
              <g className="animate-wheel-spin">
                <circle cx="28" cy="65" r="12" fill="#18181B" stroke="#52525B" strokeWidth="2.5" />
                <circle cx="28" cy="65" r="5" fill="#A1A1AA" />
                <line x1="28" y1="56" x2="28" y2="74" stroke="#71717A" strokeWidth="1.5" />
                <line x1="19" y1="65" x2="37" y2="65" stroke="#71717A" strokeWidth="1.5" />
              </g>

              {/* Front wheel */}
              <g className="animate-wheel-spin">
                <circle cx="96" cy="65" r="12" fill="#18181B" stroke="#52525B" strokeWidth="2.5" />
                <circle cx="96" cy="65" r="5" fill="#A1A1AA" />
                <line x1="96" y1="56" x2="96" y2="74" stroke="#71717A" strokeWidth="1.5" />
                <line x1="87" y1="65" x2="105" y2="65" stroke="#71717A" strokeWidth="1.5" />
              </g>

              {/* Scooter chassis & deck */}
              <path
                d="M24 55C24 48 31 44 41 44H56L62 56H83L77 32L86 30L96 63"
                stroke="#2563EB"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M22 49C22 43 29 41 43 41H55L58 55H80L79 44L89 45L94 58H24Z"
                fill="#1D4ED8"
              />
              {/* Seat */}
              <path
                d="M33 41C33 38 37 36 44 36H56C58 36 59 38 59 41H33Z"
                fill="#27272A"
              />
              {/* Handlebar & headlamp */}
              <path
                d="M77 32L74 22L81 20"
                stroke="#3F3F46"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="85" y="29" width="6" height="5" rx="2" fill={isDark ? '#FDE68A' : '#E4E4E7'} />

              {/* Rider legs */}
              <path
                d="M49 40L64 46L63 57"
                stroke={isDark ? '#CBD5E1' : '#1E293B'}
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Rider shoe */}
              <path
                d="M61 57H70"
                stroke="#F8FAFC"
                strokeWidth="4"
                strokeLinecap="round"
              />

              {/* Rider torso & jacket */}
              <path
                d="M47 40L54 20L63 22L56 41Z"
                fill="#334155"
              />
              {/* Rider arm reaching handlebar */}
              <path
                d="M55 23L67 27L75 23"
                stroke="#475569"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Rider head & modern helmet */}
              <circle cx="59" cy="13" r="6.5" fill="#F1C27D" />
              <path
                d="M52 13C52 8.5 55.5 5.5 60 5.5C64.2 5.5 67 8.5 66.5 12.5H57L54 16C52.7 15.2 52 14.2 52 13Z"
                fill="#0F172A"
              />
              {/* Helmet visor */}
              <path
                d="M61 9.5H66.5C66.8 11 66.5 12.2 65.5 13H61V9.5Z"
                fill="#38BDF8"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Caption strip */}
      <div className="flex items-center justify-between border-t border-zinc-200 bg-white/80 px-4 py-2 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-[#131720] dark:text-zinc-400">
        <span>{caption}</span>
        <span className="font-mono tabular-nums text-zinc-500 dark:text-zinc-500">
          25–105 km/h
        </span>
      </div>
    </div>
  );
}
