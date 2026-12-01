import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutAndStack } from './components/AboutAndStack';
import { AmbientBackground } from './components/AmbientBackground';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { QrModal } from './components/QrModal';
import { ServicesSection } from './components/ServicesSection';
import { PROJECTS, ProjectCategory, ProjectItem } from './data/portfolio';

function mapCategoryToServiceId(category: ProjectCategory, projectId: string): string {
  if (projectId === 'vpn-kz') return 'infra';
  if (projectId === 'crm-dlia-prodazh') return 'crm';
  switch (category) {
    case 'bots':
      return 'bots';
    case 'web':
      return 'web';
    case 'apps':
      return 'apps';
    case 'engineering':
      return 'engineering';
    default:
      return 'bots';
  }
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('bots');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#05060a' : '#fafafa');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // Ignore private browsing errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash.startsWith('project/')) {
        const id = decodeURIComponent(hash.slice('project/'.length));
        const match = PROJECTS.find((p) => p.id === id) || null;
        setSelectedProject(match);
      } else {
        setSelectedProject(null);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpenProject = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
    try {
      history.pushState({ project: project.id }, '', `#project/${project.id}`);
    } catch {
      // Fallback
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
    if (window.location.hash.startsWith('#project/')) {
      try {
        history.replaceState(null, '', '#projects');
      } catch {
        // Fallback
      }
    }
  }, []);

  const scrollToBriefWithService = useCallback((serviceId: string) => {
    setSelectedServiceId(serviceId);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleDiscussSimilar = useCallback(
    (project: ProjectItem) => {
      const serviceId = mapCategoryToServiceId(project.category, project.id);
      handleCloseProject();
      setTimeout(() => {
        scrollToBriefWithService(serviceId);
      }, 60);
    },
    [handleCloseProject, scrollToBriefWithService]
  );

  return (
    <div className="relative min-h-screen flex flex-col bg-zinc-50 text-zinc-900 dark:bg-[#05060a] dark:text-[#eef2ff]">
      <AmbientBackground />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-zinc-950"
      >
        Перейти к содержимому
      </a>

      <Navbar />

      <main id="main-content" className="relative z-10 flex-1">
        <Hero
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onOpenQrModal={() => setQrModalOpen(true)}
          onToast={showToast}
        />

        <AboutAndStack />

        <ServicesSection onSelectServiceForBrief={scrollToBriefWithService} />

        <ProjectsShowcase onSelectProject={handleOpenProject} />

        <ContactSection
          selectedServiceId={selectedServiceId}
          onChangeServiceId={setSelectedServiceId}
          onOpenQrModal={() => setQrModalOpen(true)}
          onToast={showToast}
        />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseProject}
        onDiscussSimilar={handleDiscussSimilar}
      />

      <QrModal
        open={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        onToast={showToast}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectProject={handleOpenProject}
        onOpenQrModal={() => setQrModalOpen(true)}
        onToast={showToast}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="glass-surface glass-accent fixed bottom-5 right-5 z-50 rounded-xl px-4 py-2.5 text-xs font-semibold text-zinc-950 dark:text-white shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
