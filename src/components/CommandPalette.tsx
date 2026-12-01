import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  Download,
  FolderOpen,
  Moon,
  QrCode,
  Search,
  Send,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolio';
import { copyToClipboard } from '../utils/clipboard';
import { downloadVCard } from '../utils/vcard';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenQrModal: () => void;
  onToast: (message: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onSelectProject,
  onOpenQrModal,
  onToast,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const q = query.trim().toLowerCase();

  const quickActions = useMemo(
    () => [
      {
        id: 'qr',
        label: 'Открыть окно QR-визитки',
        icon: QrCode,
        run: () => {
          onClose();
          onOpenQrModal();
        },
      },
      {
        id: 'telegram',
        label: 'Написать в Telegram (@Uran523523)',
        icon: Send,
        run: () => {
          window.open(PROFILE.telegramUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'vcard',
        label: 'Скачать визитку (.vcf)',
        icon: Download,
        run: () => {
          downloadVCard();
          onToast('Визитка Yury_Yurev.vcf скачана');
          onClose();
        },
      },
      {
        id: 'copy-email',
        label: `Скопировать Email (${PROFILE.email})`,
        icon: Copy,
        run: async () => {
          await copyToClipboard(PROFILE.email);
          onToast('Email скопирован');
          onClose();
        },
      },
      {
        id: 'theme',
        label: theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
    ],
    [theme, onToggleTheme, onToast, onOpenQrModal, onClose]
  );

  const sections = useMemo(
    () => [
      { id: 'hero', label: 'Наверх' },
      { id: 'about', label: 'Обо мне и стек' },
      { id: 'services', label: 'Услуги' },
      { id: 'projects', label: 'Портфолио' },
      { id: 'contact', label: 'Контакты и бриф' },
    ],
    []
  );

  const matchedActions = quickActions.filter((a) => !q || a.label.toLowerCase().includes(q));
  const matchedSections = sections.filter((s) => !q || s.label.toLowerCase().includes(q));
  const matchedProjects = PROJECTS.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Быстрая навигация"
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="glass-surface glass-accent relative z-10 w-full max-w-xl overflow-hidden rounded-[22px] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-zinc-200/70 dark:border-white/10 px-4 py-3.5">
          <Search className="w-4 h-4 text-cyan-500 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по проектам, разделам и командам..."
            className="w-full bg-transparent text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть поиск"
            className="rounded-lg p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
          {matchedActions.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Действия
              </p>
              <ul className="space-y-0.5">
                {matchedActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <li key={action.id}>
                      <button
                        type="button"
                        onClick={action.run}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-white/10 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-cyan-500 shrink-0" />
                        <span>{action.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {matchedProjects.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Проекты
              </p>
              <ul className="space-y-0.5">
                {matchedProjects.map((proj) => (
                  <li key={proj.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProject(proj);
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-white/10 transition-colors"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <FolderOpen className="w-4 h-4 text-violet-400 shrink-0" />
                        <span className="truncate font-medium">{proj.title}</span>
                      </span>
                      <span className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
                        {proj.categoryLabel}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {matchedSections.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 font-mono-code text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Разделы
              </p>
              <ul className="space-y-0.5">
                {matchedSections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      onClick={onClose}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100/80 dark:hover:bg-white/10 transition-colors"
                    >
                      <span>{sec.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {matchedActions.length === 0 &&
            matchedProjects.length === 0 &&
            matchedSections.length === 0 && (
              <p className="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                Ничего не найдено по запросу «{query}»
              </p>
            )}
        </div>
      </div>
    </div>
  );
}
