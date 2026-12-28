import { useCallback, useEffect, useState } from 'react';
import { AboutServicesView } from './components/AboutServicesView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ProjectDetailView } from './components/ProjectDetailView';
import { WhatsAppFab } from './components/WhatsAppFab';
import { PROJECTS } from './data/siteData';
import type { HomeSectionId, PageRoute, ServiceName } from './types';

function parseHashRoute(): { route: PageRoute; projectId: string; section?: HomeSectionId } {
  const raw = window.location.hash.replace(/^#/, '');
  if (raw === 'nosotros-servicios') {
    return { route: 'about-services', projectId: PROJECTS[0].id };
  }
  if (raw === 'cotizar' || raw === 'contacto-pagina') {
    return { route: 'contact', projectId: PROJECTS[0].id };
  }
  if (raw.startsWith('proyecto/')) {
    const id = raw.slice('proyecto/'.length);
    const exists = PROJECTS.some((p) => p.id === id);
    return {
      route: 'project-detail',
      projectId: exists ? id : PROJECTS[0].id,
    };
  }
  if (
    raw === 'inicio' ||
    raw === 'nosotros' ||
    raw === 'servicios' ||
    raw === 'proyectos' ||
    raw === 'contacto'
  ) {
    return { route: 'home', projectId: PROJECTS[0].id, section: raw };
  }
  return { route: 'home', projectId: PROJECTS[0].id };
}

export default function App() {
  const initial = parseHashRoute();
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(initial.route);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(initial.projectId);
  const [activeHomeSection, setActiveHomeSection] = useState<HomeSectionId>(
    initial.section ?? 'inicio'
  );
  const [preselectedService, setPreselectedService] = useState<ServiceName | ''>('');
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const updateHash = useCallback((targetHash: string) => {
    if (window.location.hash === targetHash) return;
    try {
      window.history.pushState(null, '', targetHash);
    } catch {
      window.location.hash = targetHash;
    }
  }, []);

  const navigateHomeSection = useCallback(
    (section: HomeSectionId) => {
      setCurrentRoute('home');
      setActiveHomeSection(section);
      updateHash(`#${section}`);
      requestAnimationFrame(() => {
        if (section === 'inicio') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(section);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    },
    [updateHash]
  );

  const navigateRoute = useCallback(
    (route: PageRoute, service?: ServiceName) => {
      if (service) {
        setPreselectedService(service);
      }
      setCurrentRoute(route);
      const targetHash =
        route === 'about-services'
          ? '#nosotros-servicios'
          : route === 'contact'
          ? '#cotizar'
          : '#inicio';
      updateHash(targetHash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateHash]
  );

  const openProjectDetail = useCallback(
    (projectId: string) => {
      setSelectedProjectId(projectId);
      setCurrentRoute('project-detail');
      updateHash(`#proyecto/${projectId}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateHash]
  );

  useEffect(() => {
    if (initial.route === 'home' && initial.section && initial.section !== 'inicio') {
      const el = document.getElementById(initial.section);
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }
    // Run only once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseHashRoute();
      setCurrentRoute(parsed.route);
      if (parsed.route === 'project-detail') {
        setSelectedProjectId(parsed.projectId);
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (parsed.route === 'home' && parsed.section) {
        setActiveHomeSection(parsed.section);
        requestAnimationFrame(() => {
          const el = document.getElementById(parsed.section!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  useEffect(() => {
    if (currentRoute !== 'home') return;
    const sectionIds: HomeSectionId[] = [
      'inicio',
      'nosotros',
      'servicios',
      'proyectos',
      'contacto',
    ];
    const handleScroll = () => {
      const offset = window.scrollY + 180;
      let matched: HomeSectionId = 'inicio';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          matched = id;
        }
      }
      setActiveHomeSection(matched);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentRoute]);

  const activeProject =
    PROJECTS.find((p) => p.id === selectedProjectId) ?? PROJECTS[0];

  useEffect(() => {
    if (currentRoute === 'home') {
      document.title =
        'VIZA INGENIERÍA SPA — Ingeniería y construcción para la industria y la minería';
    } else if (currentRoute === 'about-services') {
      document.title = 'Nosotros y Servicios — VIZA INGENIERÍA SPA';
    } else if (currentRoute === 'project-detail') {
      document.title = `${activeProject.title} — VIZA INGENIERÍA SPA`;
    } else if (currentRoute === 'contact') {
      document.title = 'Contacto y Cotización — VIZA INGENIERÍA SPA';
    }
  }, [currentRoute, activeProject.title]);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Header
        currentRoute={currentRoute}
        activeHomeSection={activeHomeSection}
        onNavigateHomeSection={navigateHomeSection}
        onNavigateRoute={navigateRoute}
      />

      <main className="flex-1">
        {currentRoute === 'home' && (
          <HomeView
            onSelectProject={openProjectDetail}
            onRequestServiceQuote={(service) => navigateRoute('contact', service)}
            onOpenAboutServices={() => navigateRoute('about-services')}
          />
        )}

        {currentRoute === 'about-services' && (
          <AboutServicesView
            onRequestQuote={(service) => navigateRoute('contact', service)}
            onViewProjects={() => navigateHomeSection('proyectos')}
          />
        )}

        {currentRoute === 'project-detail' && (
          <ProjectDetailView
            project={activeProject}
            onGoHome={() => navigateHomeSection('inicio')}
            onBackToProjects={() => navigateHomeSection('proyectos')}
            onSelectProject={openProjectDetail}
            onRequestQuote={(service) => navigateRoute('contact', service)}
          />
        )}

        {currentRoute === 'contact' && (
          <ContactView preselectedService={preselectedService} />
        )}
      </main>

      <Footer
        onNavigateHomeSection={navigateHomeSection}
        onNavigateRoute={navigateRoute}
      />

      <WhatsAppFab />
    </div>
  );
}
