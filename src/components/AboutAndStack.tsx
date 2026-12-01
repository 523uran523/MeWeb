import { PROFILE, STACK_GROUPS, TIMELINE } from '../data/portfolio';
import { TiltCard } from './TiltCard';

export function AboutAndStack() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-b border-zinc-200/70 dark:border-white/10"
      aria-labelledby="about-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Bio + Glass Stack Matrix */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.14em] text-cyan-600 dark:text-cyan-400">
                Обо мне
              </p>
              <h2
                id="about-title"
                className="mt-2.5 text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white"
              >
                Инженерная база и практичный подход к продуктам
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-2xl">
                <p className="text-zinc-900 dark:text-zinc-100 text-lg leading-relaxed">
                  {PROFILE.aboutLead}
                </p>
                <p>{PROFILE.aboutSecondary}</p>
              </div>
            </div>

            {/* Stack Grid with subtle glass surfaces */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STACK_GROUPS.map((group) => (
                <TiltCard key={group.title} maxTilt={3} className="rounded-2xl p-5">
                  <h3 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                    {group.items.map((item, idx) => (
                      <span key={item}>
                        {item}
                        {idx < group.items.length - 1 && (
                          <span className="mx-1.5 text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </TiltCard>
              ))}
            </div>
          </div>

          {/* Right: Glass Timeline Card */}
          <div className="lg:col-span-5">
            <TiltCard accent maxTilt={3} className="rounded-[22px] p-6 sm:p-8">
              <h3 className="font-mono-code text-xs font-semibold uppercase tracking-[0.14em] text-violet-600 dark:text-violet-400">
                Путь и образование
              </h3>

              <ol className="mt-6 relative space-y-6 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-[2px] before:rounded-full before:bg-gradient-to-b before:from-cyan-400 before:via-violet-500 before:to-pink-500">
                {TIMELINE.map((item) => (
                  <li key={item.period + item.title} className="relative pl-6">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1.5 h-3 w-3 rounded-full border-2 border-cyan-400 bg-white dark:bg-[#05060a]"
                    />
                    <p className="font-mono-code text-xs text-cyan-600 dark:text-cyan-400 tabular-nums">
                      {item.period}
                    </p>
                    <p className="mt-0.5 text-base font-bold text-zinc-950 dark:text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-7 pt-5 border-t border-zinc-200/70 dark:border-white/10 flex items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                <span>Владимир · ВлГУ</span>
                <a
                  href={PROFILE.hhUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-zinc-900 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
                >
                  Резюме на hh.ru →
                </a>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
