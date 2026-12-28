import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { HomeSectionId, PageRoute } from '../types';

interface HeaderProps {
  currentRoute: PageRoute;
  activeHomeSection: HomeSectionId;
  onNavigateHomeSection: (section: HomeSectionId) => void;
  onNavigateRoute: (route: PageRoute) => void;
}

export function Header({
  currentRoute,
  activeHomeSection,
  onNavigateHomeSection,
  onNavigateRoute,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: {
    id: string;
    label: string;
    isActive: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'inicio',
      label: 'Inicio',
      isActive: currentRoute === 'home' && activeHomeSection === 'inicio',
      onClick: () => {
        onNavigateHomeSection('inicio');
        setMobileOpen(false);
      },
    },
    {
      id: 'nosotros',
      label: 'Nosotros',
      isActive:
        currentRoute === 'about-services' ||
        (currentRoute === 'home' && activeHomeSection === 'nosotros'),
      onClick: () => {
        onNavigateRoute('about-services');
        setMobileOpen(false);
      },
    },
    {
      id: 'servicios',
      label: 'Servicios',
      isActive:
        currentRoute === 'about-services' ||
        (currentRoute === 'home' && activeHomeSection === 'servicios'),
      onClick: () => {
        if (currentRoute === 'home') {
          onNavigateHomeSection('servicios');
        } else {
          onNavigateRoute('about-services');
        }
        setMobileOpen(false);
      },
    },
    {
      id: 'proyectos',
      label: 'Proyectos',
      isActive:
        currentRoute === 'project-detail' ||
        (currentRoute === 'home' && activeHomeSection === 'proyectos'),
      onClick: () => {
        onNavigateHomeSection('proyectos');
        setMobileOpen(false);
      },
    },
    {
      id: 'contacto',
      label: 'Contacto',
      isActive:
        currentRoute === 'contact' ||
        (currentRoute === 'home' && activeHomeSection === 'contacto'),
      onClick: () => {
        onNavigateRoute('contact');
        setMobileOpen(false);
      },
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-20 md:h-24 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => {
            onNavigateHomeSection('inicio');
            setMobileOpen(false);
          }}
          aria-label="Ir al inicio de VIZA Ingeniería SPA"
          className="cursor-pointer shrink-0 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          <BrandLogo variant="light" />
        </button>

        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              aria-current={item.isActive ? 'page' : undefined}
              className={`cursor-pointer font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ease-out border-b-2 py-1 ${
                item.isActive
                  ? 'text-light-secondary border-light-secondary'
                  : 'text-light-on-surface border-transparent hover:text-light-secondary hover:border-light-secondary/40'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => {
              onNavigateRoute('contact');
              setMobileOpen(false);
            }}
            className="cursor-pointer inline-flex items-center justify-center px-gutter-md md:px-gutter-lg py-gutter-sm md:py-2.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary transition-colors duration-150 ease-out"
          >
            Cotizar
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="cursor-pointer lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant bg-light-surface text-light-primary hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 ease-out"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface"
        >
          <nav
            aria-label="Navegación móvil"
            className="max-w-7xl mx-auto px-gutter-md py-gutter-md flex flex-col gap-gutter-xs"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                aria-current={item.isActive ? 'page' : undefined}
                className={`cursor-pointer text-left px-gutter-md py-gutter-sm rounded font-label text-label-lg min-h-[44px] flex items-center transition-colors duration-150 ${
                  item.isActive
                    ? 'text-light-secondary bg-light-surface-container-low'
                    : 'text-light-primary hover:bg-light-surface-container-low'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
