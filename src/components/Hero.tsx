import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, QrCode } from 'lucide-react';
import { KEY_METRICS, PROFILE } from '../data/portfolio';
import { BusinessCard } from './BusinessCard';
import { TiltCard } from './TiltCard';

interface HeroProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenQrModal: () => void;
  onToast: (message: string) => void;
}

const MARQUEE_ITEMS = [
  'Сайты и лендинги',
  'Telegram- и MAX-боты',
  'CRM-системы и личные кабинеты',
  'Приложения Windows и Android',
  'ЦОС, ПЛИС и Engee / Julia',
  'Сетевая инфраструктура WireGuard',
];

function AnimatedCounter({ raw }: { raw: string }) {
  const [display, setDisplay] = useState(raw);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(raw);
      return;
    }

    const match = raw.match(/^([\d,]+)(.*)$/);
    if (!match) {
      setDisplay(raw);
      return;
    }

    const numStr = match[1];
    const suffix = match[2] || '';
    const hasComma = numStr.includes(',');
    const target = parseFloat(numStr.replace(',', '.'));
    const decimals = hasComma ? (numStr.split(',')[1]?.length ?? 1) : 0;

    let raf = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      const formatted = decimals > 0 ? val.toFixed(decimals).replace('.', ',') : String(Math.round(val));
      setDisplay(formatted + suffix);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(raw);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [raw]);

  return <>{display}</>;
}

export function Hero({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenQrModal,
  onToast,
}: HeroProps) {
  return (
    <section
      id="hero"
      className="relative border-b border-zinc-200/70 dark:border-white/10"
      aria-labelledby="hero-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20">
        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="font-mono-code text-xs sm:text-sm font-medium text-cyan-600 dark:text-cyan-400">
                {PROFILE.availability} · {PROFILE.city} · Удалённо
              </p>

              <h1
                id="hero-title"
                className="mt-4 text-[clamp(2.25rem,5.2vw,4.1rem)] font-extrabold leading-[1.04] tracking-tight text-zinc-950 dark:text-white"
              >
                Создаю{' '}
                <span className="text-brand-gradient">сайты, ботов и приложения</span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
                {PROFILE.leadHero}
              </p>
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={PROFILE.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_32px_-12px_rgba(34,211,238,0.6)] hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                >
                  <span>Обсудить проект</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-white/15 bg-white/75 dark:bg-white/5 px-6 py-3.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-cyan-500/40 dark:hover:border-cyan-400/40 transition-colors whitespace-nowrap shrink-0 backdrop-blur-md"
                >
                  <span>Смотреть работы</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onOpenQrModal}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-white/15 bg-white/75 dark:bg-white/5 px-4 py-3.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-violet-500/40 dark:hover:border-violet-400/40 transition-colors whitespace-nowrap shrink-0 backdrop-blur-md"
                >
                  <QrCode className="w-4 h-4 text-violet-500 dark:text-violet-400" aria-hidden="true" />
                  <span>QR-визитка</span>
                </button>
              </div>

              <p className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400">
                {PROFILE.city} · работаю удалённо · самозанятый
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Glass Dev Workspace */}
          <div className="lg:col-span-5">
            <BusinessCard
              theme={theme}
              onToggleTheme={onToggleTheme}
              onOpenCommandPalette={onOpenCommandPalette}
              onOpenQrModal={onOpenQrModal}
              onToast={onToast}
            />
          </div>
        </div>

        {/* Full-width 4-column Glass Stat Cards with Animated Gradient Counters */}
        <dl className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {KEY_METRICS.map((metric) => (
            <TiltCard key={metric.label} className="rounded-2xl p-5 sm:p-6">
              <dt className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums text-brand-gradient">
                <AnimatedCounter raw={metric.value} />
              </dt>
              <dd className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-snug">
                {metric.label}
              </dd>
            </TiltCard>
          ))}
        </dl>
      </div>

      {/* Subtle Marquee Ribbon */}
      <div
        className="border-t border-zinc-200/70 dark:border-white/10 bg-zinc-100/70 dark:bg-white/[0.02] py-2.5 overflow-hidden select-none"
        aria-hidden="true"
      >
        <div className="animate-marquee text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center whitespace-nowrap">
              <span className="px-4">{item}</span>
              <span className="text-zinc-300 dark:text-zinc-700">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
