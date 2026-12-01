import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, Phone, QrCode, Send } from 'lucide-react';
import { PROFILE, SERVICES } from '../data/portfolio';
import { copyToClipboard } from '../utils/clipboard';
import { downloadVCard } from '../utils/vcard';
import { TiltCard } from './TiltCard';

interface ContactSectionProps {
  selectedServiceId: string;
  onChangeServiceId: (id: string) => void;
  onOpenQrModal: () => void;
  onToast: (message: string) => void;
}

const TIMELINES = [
  { id: 'estimate', label: 'Нужна оценка' },
  { id: 'normal', label: '1–4 недели' },
  { id: 'urgent', label: 'Срочно (до 7 дней)' },
];

export function ContactSection({
  selectedServiceId,
  onChangeServiceId,
  onOpenQrModal,
  onToast,
}: ContactSectionProps) {
  const [timeline, setTimeline] = useState<string>('estimate');
  const [note, setNote] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0],
    [selectedServiceId]
  );

  const selectedTimelineLabel = useMemo(
    () => TIMELINES.find((t) => t.id === timeline)?.label || 'Нужна оценка',
    [timeline]
  );

  const generatedMessage = useMemo(() => {
    const parts = [
      `Привет, Юрий! Интересует задача по направлению: «${selectedService.title}».`,
      `Ориентир по срокам: ${selectedTimelineLabel}.`,
    ];
    if (note.trim()) {
      parts.push(`Детали: ${note.trim()}`);
    }
    return parts.join('\n');
  }, [selectedService.title, selectedTimelineLabel, note]);

  const telegramBriefUrl = `${PROFILE.telegramUrl}?text=${encodeURIComponent(generatedMessage)}`;

  const handleCopy = async (key: string, label: string, text: string) => {
    const ok = await copyToClipboard(text);
    if (ok) {
      setCopiedKey(key);
      onToast(`${label} скопирован`);
      setTimeout(() => setCopiedKey(null), 1800);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24" aria-labelledby="contact-title">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.14em] text-cyan-600 dark:text-cyan-400">
            Контакты
          </p>
          <h2
            id="contact-title"
            className="mt-2.5 text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white"
          >
            Быстрый старт обсуждения
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-300">
            {PROFILE.availability} · Самозанятый · Отвечаю в Telegram быстрее всего.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive Brief Builder */}
          <div className="lg:col-span-7">
            <TiltCard accent maxTilt={2.5} className="rounded-[22px] p-6 sm:p-8 h-full">
              <div className="flex h-full flex-col justify-between">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                      Сформировать бриф для Telegram
                    </h3>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                      Выберите направление — сообщение соберётся автоматически.
                    </p>
                  </div>

                  <div>
                    <p className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400 mb-2.5">
                      Направление
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES.map((srv) => {
                        const active = srv.id === selectedService.id;
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => onChangeServiceId(srv.id)}
                            aria-pressed={active}
                            className={`rounded-xl px-3.5 py-2 text-xs font-semibold border transition-all whitespace-nowrap ${
                              active
                                ? 'border-cyan-400/70 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 text-cyan-800 dark:text-white shadow-xs'
                                : 'border-zinc-200/80 dark:border-white/10 bg-zinc-50/70 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:border-cyan-400/40'
                            }`}
                          >
                            {srv.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400 mb-2.5">
                      Сроки
                    </p>
                    <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-zinc-100/90 dark:bg-white/5 p-1 border border-zinc-200/70 dark:border-white/10">
                      {TIMELINES.map((item) => {
                        const active = item.id === timeline;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setTimeline(item.id)}
                            aria-pressed={active}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                              active
                                ? 'bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs'
                                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-note"
                      className="block font-mono-code text-xs text-zinc-500 dark:text-zinc-400 mb-2"
                    >
                      Кратко о задаче (необязательно)
                    </label>
                    <textarea
                      id="brief-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Например: нужен Telegram-бот для записи клиентов с уведомлением в CRM..."
                      className="w-full rounded-xl border border-zinc-200 dark:border-white/15 bg-zinc-50/80 dark:bg-white/5 px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-zinc-200/70 dark:border-white/10 flex flex-wrap items-center gap-3">
                  <a
                    href={telegramBriefUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-5 py-3 text-sm font-bold text-white shadow-[0_10px_28px_-12px_rgba(34,211,238,0.55)] hover:opacity-95 transition-opacity whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Отправить в Telegram</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopy('brief', 'Текст брифа', generatedMessage)}
                    className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/15 bg-zinc-50/70 dark:bg-white/5 px-4 py-3 text-sm font-semibold text-zinc-800 dark:text-zinc-100 hover:border-cyan-400/50 transition-colors whitespace-nowrap"
                  >
                    {copiedKey === 'brief' ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                        <span>Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Копировать текст</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right: Direct Contacts */}
          <div className="lg:col-span-5">
            <TiltCard maxTilt={2.5} className="rounded-[22px] p-6 sm:p-8 h-full">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                    Прямые контакты
                  </h3>

                  <div className="mt-5 divide-y divide-zinc-200/70 dark:divide-white/10 border-y border-zinc-200/70 dark:border-white/10">
                    <a
                      href={PROFILE.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 py-3.5 group"
                    >
                      <div className="flex items-center gap-3">
                        <Send className="w-4 h-4 text-cyan-500" />
                        <div>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">Telegram</p>
                          <p className="text-sm font-semibold text-zinc-950 dark:text-white group-hover:text-cyan-500 dark:group-hover:text-cyan-300 transition-colors">
                            {PROFILE.telegramHandle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-cyan-400" aria-hidden="true" />
                    </a>

                    <div className="flex items-center justify-between gap-3 py-3.5">
                      <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 min-w-0 group">
                        <Mail className="w-4 h-4 text-violet-500 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">Email</p>
                          <p className="text-sm font-semibold text-zinc-950 dark:text-white truncate">
                            {PROFILE.email}
                          </p>
                        </div>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('email', 'Email', PROFILE.email)}
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-cyan-400/50 transition-colors shrink-0"
                      >
                        {copiedKey === 'email' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedKey === 'email' ? 'Ок' : 'Копия'}</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3 py-3.5">
                      <a href={`tel:${PROFILE.phoneRaw}`} className="flex items-center gap-3 min-w-0 group">
                        <Phone className="w-4 h-4 text-pink-500 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">Телефон</p>
                          <p className="text-sm font-semibold text-zinc-950 dark:text-white tabular-nums truncate">
                            {PROFILE.phoneDisplay}
                          </p>
                        </div>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy('phone', 'Телефон', PROFILE.phoneDisplay)}
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-cyan-400/50 transition-colors shrink-0"
                      >
                        {copiedKey === 'phone' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedKey === 'phone' ? 'Ок' : 'Копия'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2 text-sm">
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between py-1.5 text-zinc-700 dark:text-zinc-300 hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors"
                    >
                      <span>GitHub (523uran523)</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.hhUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between py-1.5 text-zinc-700 dark:text-zinc-300 hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors"
                    >
                      <span>Резюме на HeadHunter</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.engeeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between py-1.5 text-zinc-700 dark:text-zinc-300 hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors"
                    >
                      <span>Публикации в Engee</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-zinc-200/70 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      downloadVCard();
                      onToast('Визитка Yury_Yurev.vcf скачана');
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white hover:border-cyan-400/50 transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4 text-cyan-500" aria-hidden="true" />
                    <span>Скачать .vcf</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenQrModal}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white hover:border-violet-400/50 transition-colors whitespace-nowrap"
                  >
                    <QrCode className="w-4 h-4 text-violet-400" aria-hidden="true" />
                    <span>Открыть QR</span>
                  </button>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
