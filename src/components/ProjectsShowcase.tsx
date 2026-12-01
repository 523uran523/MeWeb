import { useMemo, useState } from 'react';
import { ArrowUpRight, Image as ImageIcon, Layers } from 'lucide-react';
import {
  CATEGORY_FILTERS,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolio';
import { TiltCard } from './TiltCard';

interface ProjectsShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectThumbnail({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);

  if (!project.cover || imgError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-cyan-950/50 via-zinc-900 to-violet-950/60 p-6 text-center">
        <Layers className="w-8 h-8 text-cyan-400 mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-zinc-200">{project.title}</span>
      </div>
    );
  }

  return (
    <img
      src={project.cover}
      alt={project.title}
      referrerPolicy="no-referrer"
      loading="lazy"
      decoding="async"
      onError={() => setImgError(true)}
      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
    />
  );
}

export function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: PROJECTS.length };
    for (const p of PROJECTS) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, []);

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-b border-zinc-200/70 dark:border-white/10"
      aria-labelledby="projects-title"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono-code text-xs font-semibold uppercase tracking-[0.14em] text-cyan-600 dark:text-cyan-400">
              Портфолио
            </p>
            <h2
              id="projects-title"
              className="mt-2.5 text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white"
            >
              Избранные проекты и кейсы
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-zinc-100/90 dark:bg-white/5 p-1 border border-zinc-200/80 dark:border-white/10 backdrop-blur-md"
            role="group"
            aria-label="Фильтр проектов по категории"
          >
            {CATEGORY_FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-white/15 text-zinc-950 dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono-code text-[11px] text-zinc-400 dark:text-zinc-500 tabular-nums">
                    {counts[tab.id] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Glassmorphic Bento Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {filteredProjects.map((project, index) => {
            const isHeroBento = filter === 'all' && index < 2;
            const colSpanClass =
              filter === 'all'
                ? isHeroBento
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2'
                : filteredProjects.length <= 2
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2';

            return (
              <div key={project.id} className={colSpanClass}>
                <TiltCard
                  accent={project.featured}
                  maxTilt={3}
                  className="group overflow-hidden rounded-[20px] h-full"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="flex flex-col h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-400"
                  >
                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-zinc-950 border-b border-zinc-200/70 dark:border-white/10">
                      <ProjectThumbnail project={project} />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                      />
                      {project.gallery.length > 1 && (
                        <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg border border-white/15 bg-black/65 px-2.5 py-1 text-[11px] font-mono-code font-medium text-white backdrop-blur-md">
                          <ImageIcon className="w-3 h-3 text-cyan-300" aria-hidden="true" />
                          <span className="tabular-nums">{project.gallery.length}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="font-mono-code">
                            <span className="text-cyan-600 dark:text-cyan-400">
                              {project.categoryLabel}
                            </span>
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span className="tabular-nums">{project.year}</span>
                          </span>
                          <ArrowUpRight
                            className="w-4 h-4 text-zinc-400 group-hover:text-cyan-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="mt-2 text-lg sm:text-xl font-bold tracking-tight text-zinc-950 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                          {project.subtitle}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 line-clamp-3">
                          {project.description}
                        </p>
                      </div>

                      <p className="mt-5 pt-4 border-t border-zinc-200/70 dark:border-white/10 font-mono-code text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                        {project.tags.slice(0, 4).join(' · ')}
                      </p>
                    </div>
                  </button>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
