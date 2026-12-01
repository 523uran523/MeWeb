import { FormEvent, useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Command,
  Copy,
  Download,
  ExternalLink,
  Maximize2,
  Moon,
  QrCode,
  Sun,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { copyToClipboard } from '../utils/clipboard';
import { buildVCardString, downloadVCard } from '../utils/vcard';
import { TiltCard } from './TiltCard';

interface BusinessCardProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
  onOpenQrModal: () => void;
  onToast: (message: string) => void;
}

type CardTab = 'terminal' | 'card' | 'qr';
type QrMode = 'telegram' | 'vcard';

interface TermEntry {
  cmd: string;
  out: string;
  tone?: 'cyan' | 'violet' | 'lime' | 'muted';
}

const INITIAL_HISTORY: TermEntry[] = [
  { cmd: 'whoami', out: 'yury.yurev — engineer & full-stack developer', tone: 'muted' },
  { cmd: 'stack', out: 'Python · Julia · C++ · TypeScript · Verilog · Go', tone: 'cyan' },
  { cmd: 'focus', out: 'bots · web · crm · apps · dsp & fpga', tone: 'violet' },
  { cmd: 'status', out: 'open to projects · remote · self-employed', tone: 'lime' },
];

export function BusinessCard({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
  onOpenQrModal,
  onToast,
}: BusinessCardProps) {
  const [tab, setTab] = useState<CardTab>('terminal');
  const [qrMode, setQrMode] = useState<QrMode>('telegram');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [history, setHistory] = useState<TermEntry[]>(INITIAL_HISTORY);
  const [cmdInput, setCmdInput] = useState('');
  const termScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const payload = qrMode === 'telegram' ? PROFILE.telegramUrl : buildVCardString();

    QRCode.toDataURL(payload, {
      width: 320,
      margin: 2,
      color: { dark: '#05060a', light: '#ffffff' },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [qrMode]);

  useEffect(() => {
    if (termScrollRef.current) {
      termScrollRef.current.scrollTop = termScrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCopy = async (label: string, value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedField(label);
      onToast(`${label} скопирован`);
      setTimeout(() => setCopiedField(null), 1800);
    }
  };

  const runCommand = (raw: string) => {
    const clean = raw.trim().toLowerCase();
    if (!clean) return;

    if (clean === 'clear') {
      setHistory([]);
      return;
    }

    if (clean === 'help') {
      setHistory((prev) => [
        ...prev,
        {
          cmd: raw,
          out: 'commands: whoami · stack · projects · qr · vcard · contact · theme · clear',
          tone: 'cyan',
        },
      ]);
      return;
    }

    if (clean === 'whoami') {
      setHistory((prev) => [
        ...prev,
        { cmd: raw, out: 'Юрий Юрьев, инженер-программист (ООО «Ритм», Владимир)', tone: 'muted' },
      ]);
      return;
    }

    if (clean === 'stack') {
      setHistory((prev) => [
        ...prev,
        { cmd: raw, out: 'Python · Julia · C++ · TypeScript · Verilog · Go · Flutter', tone: 'cyan' },
      ]);
      return;
    }

    if (clean === 'projects') {
      setHistory((prev) => [...prev, { cmd: raw, out: 'scrolling to #projects...', tone: 'lime' }]);
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (clean === 'contact') {
      setHistory((prev) => [
        ...prev,
        { cmd: raw, out: `tg: ${PROFILE.telegramHandle} · email: ${PROFILE.email}`, tone: 'violet' },
      ]);
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (clean === 'qr') {
      setHistory((prev) => [...prev, { cmd: raw, out: 'opening QR window...', tone: 'lime' }]);
      onOpenQrModal();
      return;
    }

    if (clean === 'vcard') {
      downloadVCard();
      onToast('Визитка Yury_Yurev.vcf скачана');
      setHistory((prev) => [...prev, { cmd: raw, out: 'downloaded Yury_Yurev.vcf', tone: 'lime' }]);
      return;
    }

    if (clean === 'theme') {
      onToggleTheme();
      setHistory((prev) => [...prev, { cmd: raw, out: 'theme toggled', tone: 'cyan' }]);
      return;
    }

    setHistory((prev) => [
      ...prev,
      { cmd: raw, out: `unknown command "${clean}". try "help"`, tone: 'muted' },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!cmdInput.trim()) return;
    runCommand(cmdInput);
    setCmdInput('');
  };

  return (
    <div className="relative h-full">
      {/* Main Interactive Glass Window */}
      <TiltCard
        accent
        maxTilt={3.5}
        className="rounded-[22px] shadow-[0_30px_80px_-30px_rgba(34,211,238,0.28),0_0_110px_-45px_rgba(139,92,246,0.45)] h-full"
      >
        <div className="flex h-full flex-col justify-between">
          {/* Window Chrome Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-zinc-200/70 dark:border-white/10">
            <div className="flex items-center gap-2 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-pink-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-lime-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              </div>
              <span className="ml-1.5 font-mono-code text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                yury@dev: ~/portfolio
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onOpenCommandPalette}
                title="Быстрые команды (Ctrl+K)"
                aria-label="Открыть окно быстрых команд"
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200/80 dark:border-white/15 bg-zinc-100/70 dark:bg-white/5 px-2 py-1 text-[11px] font-mono-code text-zinc-700 dark:text-zinc-300 hover:border-cyan-400/50 transition-colors"
              >
                <Command className="w-3 h-3" />
                <span>K</span>
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
                title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200/80 dark:border-white/15 bg-zinc-100/70 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:border-cyan-400/50 transition-colors"
              >
                {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Window Mode Switcher */}
          <div className="px-4 pt-3">
            <div
              className="inline-flex items-center gap-1 rounded-xl bg-zinc-100 dark:bg-white/5 p-1 border border-zinc-200/70 dark:border-white/10"
              role="tablist"
              aria-label="Окна карточки"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'terminal'}
                onClick={() => setTab('terminal')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  tab === 'terminal'
                    ? 'bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                <Terminal className="w-3.5 h-3.5 text-cyan-500" aria-hidden="true" />
                <span>Терминал</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'card'}
                onClick={() => setTab('card')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  tab === 'card'
                    ? 'bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                Контакты
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'qr'}
                onClick={() => setTab('qr')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  tab === 'qr'
                    ? 'bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                <QrCode className="w-3.5 h-3.5 text-violet-400" aria-hidden="true" />
                <span>QR-код</span>
              </button>
            </div>
          </div>

          {/* Window Content Body */}
          <div className="flex-1 px-5 py-4 flex flex-col justify-between">
            {tab === 'terminal' && (
              <div className="flex flex-col justify-between h-full space-y-3">
                <div
                  ref={termScrollRef}
                  className="max-h-56 overflow-y-auto pr-1 space-y-2 font-mono-code text-[13px] leading-relaxed"
                >
                  {history.map((entry, idx) => (
                    <div key={idx}>
                      <p className="text-zinc-900 dark:text-zinc-100">
                        <span className="text-cyan-600 dark:text-cyan-400 mr-2">&gt;</span>
                        {entry.cmd}
                      </p>
                      <p
                        className={
                          entry.tone === 'cyan'
                            ? 'text-cyan-700 dark:text-cyan-300'
                            : entry.tone === 'violet'
                              ? 'text-violet-700 dark:text-violet-300'
                              : entry.tone === 'lime'
                                ? 'text-emerald-700 dark:text-lime-300 font-medium'
                                : 'text-zinc-600 dark:text-zinc-400'
                        }
                      >
                        {entry.out}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2.5 pt-2 border-t border-zinc-200/70 dark:border-white/10">
                  <div className="flex flex-wrap gap-1.5">
                    {['projects', 'qr', 'vcard', 'contact', 'help'].map((cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={() => runCommand(cmd)}
                        className="rounded-md border border-zinc-200 dark:border-white/10 bg-zinc-100/80 dark:bg-white/5 px-2 py-0.5 font-mono-code text-[11px] text-zinc-700 dark:text-zinc-300 hover:border-cyan-400/60 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
                      >
                        {cmd}
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleSubmit} className="flex items-center gap-2 font-mono-code text-xs">
                    <span className="text-cyan-600 dark:text-cyan-400">&gt;</span>
                    <input
                      type="text"
                      value={cmdInput}
                      onChange={(e) => setCmdInput(e.target.value)}
                      placeholder="введите команду (help, qr, vcard)..."
                      aria-label="Командная строка"
                      className="w-full bg-transparent text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
                    />
                  </form>
                </div>
              </div>
            )}

            {tab === 'card' && (
              <div className="space-y-3 py-1">
                <div className="flex items-center justify-between gap-3 pb-2 border-b border-zinc-200/70 dark:border-white/10">
                  <div>
                    <p className="font-bold text-zinc-950 dark:text-white">{PROFILE.name}</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {PROFILE.role} · {PROFILE.city}
                    </p>
                  </div>
                  <a
                    href={PROFILE.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/15 px-2.5 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/25 transition-colors"
                  >
                    <span>Telegram</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/70 dark:border-white/10 bg-zinc-50/70 dark:bg-white/5 px-3.5 py-2.5">
                    <div className="min-w-0">
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Email</p>
                      <p className="font-medium text-zinc-900 dark:text-zinc-100 truncate">
                        {PROFILE.email}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('Email', PROFILE.email)}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-white/10"
                    >
                      {copiedField === 'Email' ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedField === 'Email' ? 'Ок' : 'Копия'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/70 dark:border-white/10 bg-zinc-50/70 dark:bg-white/5 px-3.5 py-2.5">
                    <div className="min-w-0">
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Телефон</p>
                      <p className="font-medium text-zinc-900 dark:text-zinc-100 tabular-nums truncate">
                        {PROFILE.phoneDisplay}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('Телефон', PROFILE.phoneDisplay)}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-white/10"
                    >
                      {copiedField === 'Телефон' ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedField === 'Телефон' ? 'Ок' : 'Копия'}</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {tab === 'qr' && (
              <div className="flex flex-col items-center justify-center text-center space-y-3 py-1">
                <div className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 dark:bg-white/5 p-1">
                  <button
                    type="button"
                    onClick={() => setQrMode('telegram')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      qrMode === 'telegram'
                        ? 'bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    Telegram
                  </button>
                  <button
                    type="button"
                    onClick={() => setQrMode('vcard')}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      qrMode === 'vcard'
                        ? 'bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    vCard
                  </button>
                </div>

                <div className="rounded-xl bg-white p-2.5 shadow-md">
                  {qrDataUrl && (
                    <img
                      src={qrDataUrl}
                      alt="QR-код визитки"
                      className="h-36 w-36 object-contain"
                    />
                  )}
                </div>

                <button
                  type="button"
                  onClick={onOpenQrModal}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-600 dark:text-cyan-400 hover:underline"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Развернуть QR-окно</span>
                </button>
              </div>
            )}
          </div>

          {/* Window Footer Bar */}
          <div className="px-5 py-3 border-t border-zinc-200/70 dark:border-white/10 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                downloadVCard();
                onToast('Визитка Yury_Yurev.vcf скачана');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-cyan-500" />
              <span>Скачать .vcf</span>
            </button>

            <button
              type="button"
              onClick={onOpenQrModal}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-violet-600 dark:hover:text-violet-300 transition-colors whitespace-nowrap"
            >
              <QrCode className="w-3.5 h-3.5 text-violet-400" />
              <span>QR-окно</span>
            </button>
          </div>
        </div>
      </TiltCard>

      {/* Interactive Satellite Mini-Windows ("Доп окна") on Desktop */}
      <button
        type="button"
        onClick={onOpenQrModal}
        aria-label="Открыть окно QR-визитки"
        className="hidden xl:flex glass-surface absolute -top-4 -right-4 z-20 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-mono-code font-semibold text-cyan-600 dark:text-cyan-300 shadow-lg hover:border-cyan-400/60 hover:-translate-y-0.5 transition-all"
      >
        <QrCode className="w-3.5 h-3.5" aria-hidden="true" />
        <span>QR · vCard</span>
      </button>

      <a
        href="#projects"
        className="hidden xl:flex glass-surface absolute -bottom-4 -left-4 z-20 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-mono-code font-semibold text-violet-600 dark:text-violet-300 shadow-lg hover:border-violet-400/60 hover:-translate-y-0.5 transition-all"
      >
        <span>Bot API · FPGA · DSP</span>
      </a>
    </div>
  );
}
