import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-zinc-200/70 dark:border-white/10 bg-zinc-100/60 dark:bg-[#040509]/80 backdrop-blur-md">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
        <p>
          © {year} {PROFILE.name} · {PROFILE.city} · {PROFILE.format}
        </p>

        <nav className="flex flex-wrap items-center gap-5" aria-label="Ссылки в подвале">
          <a
            href={PROFILE.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-cyan-300 transition-colors"
          >
            Telegram
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-cyan-300 transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.hhUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 dark:hover:text-cyan-300 transition-colors"
          >
            hh.ru
          </a>
          <a
            href="#hero"
            className="inline-flex items-center gap-1 font-semibold text-zinc-800 dark:text-zinc-200 hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors"
          >
            <span>Наверх</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
