import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { copyToClipboard } from '../utils/clipboard';
import { buildVCardString, downloadVCard } from '../utils/vcard';

interface QrModalProps {
  open: boolean;
  onClose: () => void;
  onToast: (message: string) => void;
}

export function QrModal({ open, onClose, onToast }: QrModalProps) {
  const [mode, setMode] = useState<'telegram' | 'vcard'>('telegram');
  const [qrUrl, setQrUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const payload = mode === 'telegram' ? PROFILE.telegramUrl : buildVCardString();
    QRCode.toDataURL(payload, {
      width: 400,
      margin: 2,
      color: { dark: '#05060a', light: '#ffffff' },
      errorCorrectionLevel: 'M',
    })
      .then(setQrUrl)
      .catch(() => setQrUrl(''));
  }, [open, mode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyLink = async () => {
    const ok = await copyToClipboard(PROFILE.telegramUrl);
    if (ok) {
      setCopied(true);
      onToast('Ссылка на Telegram скопирована');
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="glass-surface glass-accent relative z-10 w-full max-w-md rounded-2xl p-6 sm:p-7 shadow-2xl">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-200/70 dark:border-white/10">
          <div>
            <p className="font-mono-code text-[11px] uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              Быстрый контакт
            </p>
            <h2
              id="qr-modal-title"
              className="mt-0.5 text-lg font-bold text-zinc-950 dark:text-white"
            >
              QR-визитка — {PROFILE.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно QR-визитки"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-col items-center text-center space-y-4">
          <div className="inline-flex items-center gap-1 rounded-xl bg-zinc-100 dark:bg-white/5 p-1 border border-zinc-200/70 dark:border-white/10">
            <button
              type="button"
              onClick={() => setMode('telegram')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                mode === 'telegram'
                  ? 'bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Telegram {PROFILE.telegramHandle}
            </button>
            <button
              type="button"
              onClick={() => setMode('vcard')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                mode === 'vcard'
                  ? 'bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Сохранить контакт (vCard)
            </button>
          </div>

          <div className="rounded-2xl bg-white p-3.5 shadow-lg">
            {qrUrl ? (
              <img
                src={qrUrl}
                alt="QR-код визитки Юрия Юрьева"
                className="h-52 w-52 object-contain"
              />
            ) : (
              <div className="h-52 w-52 flex items-center justify-center text-xs text-zinc-500">
                Генерация QR...
              </div>
            )}
          </div>

          <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-xs leading-relaxed">
            {mode === 'telegram'
              ? 'Отсканируйте камерой телефона, чтобы сразу открыть чат в Telegram.'
              : 'Отсканируйте камерой, чтобы добавить телефон, почту и ссылки Юрия в адресную книгу.'}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-zinc-200/70 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              downloadVCard();
              onToast('Файл Yury_Yurev.vcf скачан');
            }}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-4 py-2.5 text-xs font-semibold text-white hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Скачать .vcf</span>
          </button>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-white/5 px-3 py-2.5 text-xs font-medium text-zinc-800 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Скопировано' : 'Ссылка'}</span>
            </button>
            <a
              href={PROFILE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-white/5 px-3 py-2.5 text-xs font-medium text-zinc-800 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
              aria-label="Открыть Telegram"
            >
              <Send className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
