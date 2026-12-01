import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolio';
import { TiltCard } from './TiltCard';

interface ServicesSectionProps {
  onSelectServiceForBrief: (serviceId: string) => void;
}

export function ServicesSection({ onSelectServiceForBrief }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-16 sm:py-24 border-b border-zinc-200/70 dark:border-white/10"
      aria-labelledby="services-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.14em] text-cyan-600 dark:text-cyan-400">
            Услуги
          </p>
          <h2
            id="services-title"
            className="mt-2.5 text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white"
          >
            Чем могу помочь вашему проекту
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            Беру задачи под ключ или подключаюсь к команде: от проектирования архитектуры и прототипа до публикации и поддержки.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => (
            <li key={service.id} className="h-full">
              <TiltCard maxTilt={4} className="rounded-2xl p-6 h-full">
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono-code text-sm font-bold text-brand-gradient tabular-nums">
                        {service.num}.
                      </span>
                      <span className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                        {service.typicalScope}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-200/70 dark:border-white/10 flex items-center justify-between gap-3">
                    <p className="font-mono-code text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                      {service.stack.join(' · ')}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectServiceForBrief(service.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:text-violet-600 dark:hover:text-violet-300 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Обсудить</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
