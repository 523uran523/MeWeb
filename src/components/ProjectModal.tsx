import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onDiscussSimilar: (project: ProjectItem) => void;
}

export function ProjectModal({ project, onClose, onDiscussSimilar }: ProjectModalProps) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setActiveImgIndex(0);
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && project.gallery.length > 1) {
        setActiveImgIndex((idx) => (idx + 1) % project.gallery.length);
        setImgError(false);
      } else if (e.key === 'ArrowLeft' && project.gallery.length > 1) {
        setActiveImgIndex((idx) => (idx - 1 + project.gallery.length) % project.gallery.length);
        setImgError(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const images =
    project.gallery.length > 0 ? project.gallery : [{ src: project.cover, caption: project.title }];
  const currentImage = images[activeImgIndex] || images[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="glass-surface glass-accent relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[22px] shadow-2xl">
        {/* Window Chrome Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-zinc-200/70 dark:border-white/10 bg-white/90 dark:bg-[#090c14]/90 backdrop-blur-md px-5 py-3">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-pink-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-lime-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
            </div>
            <span className="ml-2 font-mono-code text-xs text-zinc-500 dark:text-zinc-400 truncate">
              project/{project.id}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/15 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Media Lightbox Stage */}
        <div className="relative bg-zinc-950 border-b border-zinc-200/70 dark:border-white/10">
          <div className="relative aspect-[16/9] w-full overflow-hidden flex items-center justify-center bg-[#04050a]">
            {currentImage?.src && !imgError ? (
              <img
                src={currentImage.src}
                alt={currentImage.caption || project.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-contain"
              />
            ) : (
              <div className="text-sm text-zinc-400">{project.title}</div>
            )}

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setActiveImgIndex((idx) => (idx - 1 + images.length) % images.length);
                    setImgError(false);
                  }}
                  aria-label="Предыдущий скриншот"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white hover:bg-black/85 transition-colors backdrop-blur-md"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveImgIndex((idx) => (idx + 1) % images.length);
                    setImgError(false);
                  }}
                  aria-label="Следующий скриншот"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white hover:bg-black/85 transition-colors backdrop-blur-md"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          <div className="bg-zinc-900/95 px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-zinc-300">
              {currentImage?.caption}
              {images.length > 1 && (
                <span className="ml-2 font-mono-code text-cyan-400 tabular-nums">
                  {activeImgIndex + 1} / {images.length}
                </span>
              )}
            </p>

            {images.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                {images.map((img, idx) => (
                  <button
                    key={img.src + idx}
                    type="button"
                    onClick={() => {
                      setActiveImgIndex(idx);
                      setImgError(false);
                    }}
                    aria-label={`Скриншот ${idx + 1}: ${img.caption}`}
                    className={`relative h-10 w-16 shrink-0 overflow-hidden rounded-md border transition-opacity ${
                      idx === activeImgIndex
                        ? 'border-cyan-400 opacity-100'
                        : 'border-zinc-700 opacity-55 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="font-mono-code text-xs text-zinc-500 dark:text-zinc-400">
              <span className="text-cyan-600 dark:text-cyan-400">{project.categoryLabel}</span>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span className="tabular-nums">{project.year}</span>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span>{project.tags.join(' · ')}</span>
            </p>

            <h2
              id="project-modal-title"
              className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm font-semibold text-brand-gradient">{project.subtitle}</p>
          </div>

          <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.details}
          </p>

          {project.highlights.length > 0 && (
            <div className="pt-4 border-t border-zinc-200/70 dark:border-white/10">
              <h3 className="font-mono-code text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Ключевые решения
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-cyan-500 select-none" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4 border-t border-zinc-200/70 dark:border-white/10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onDiscussSimilar(project)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_24px_-10px_rgba(34,211,238,0.55)] hover:opacity-95 transition-opacity"
            >
              <span>Обсудить похожий проект</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-white/5 px-5 py-2.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 hover:border-cyan-400/50 transition-colors"
              >
                <span>Открыть в Engee</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
