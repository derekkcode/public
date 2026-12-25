import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { MenuModal } from './components/MenuModal';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { UpdatesPage } from './pages/UpdatesPage';
import { CreditsPage } from './pages/CreditsPage';
import { CollaboratorsPage } from './pages/CollaboratorsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { useLang } from './i18n';

/** '/404' es cualquier dirección que no existe */
export type AppRoute = '/' | '/novedades' | '/red-de-estaciones' | '/creditos' | '/colaboradores' | '/404';

function parseRouteFromPathname(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  switch (normalized) {
    case '/':
    case '/index.html':
      return '/';
    case '/red-de-estaciones':
      return '/red-de-estaciones';
    case '/novedades':
      return '/novedades';
    case '/creditos':
      return '/creditos';
    case '/colaboradores':
      return '/colaboradores';
    default:
      return '/404';
  }
}

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'SismosMex - Monitor Sísmico',
  '/red-de-estaciones': 'Red de Estaciones · SismosMex',
  '/novedades': 'Novedades · SismosMex',
  '/creditos': 'Créditos · SismosMex',
  '/colaboradores': 'Colaboradores · SismosMex',
  '/404': 'Página no encontrada · SismosMex'
};

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    parseRouteFromPathname(window.location.pathname)
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLang();

  // Sync light (default) / dark mode automatically with browser prefers-color-scheme
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = (isDark: boolean) => {
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    };

    applyTheme(mediaQuery.matches);

    const handleThemeChange = (e: MediaQueryListEvent) => {
      applyTheme(e.matches);
    };

    mediaQuery.addEventListener('change', handleThemeChange);
    return () => mediaQuery.removeEventListener('change', handleThemeChange);
  }, []);

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(parseRouteFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = t(ROUTE_TITLES[currentRoute]);
  }, [currentRoute, t]);

  // Update scroll position on route change
  useEffect(() => {
    if (currentRoute === '/red-de-estaciones') {
      const timer = window.setTimeout(() => {
        const target = document.getElementById('red-de-estaciones');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentRoute]);

  const handleNavigate = useCallback(
    (route: AppRoute) => {
      if (window.location.pathname !== route) {
        window.history.pushState({}, '', route);
      }

      if (route === '/red-de-estaciones' && currentRoute === '/red-de-estaciones') {
        const target = document.getElementById('red-de-estaciones');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      setCurrentRoute(route);
    },
    [currentRoute]
  );

  const isHomeOrStations =
    currentRoute === '/' || currentRoute === '/red-de-estaciones';

  return (
    <div
      id="sismosmex-app"
      className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-zinc-100 flex flex-col selection:bg-zinc-200 selection:text-zinc-950 dark:selection:bg-zinc-800 dark:selection:text-white transition-colors duration-200"
    >
      <Navbar
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        onOpenMenu={() => setIsMenuOpen(true)}
      />

      <MenuModal
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
      />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-16 sm:pb-24">
        {isHomeOrStations && <HomePage onNavigate={handleNavigate} />}
        {currentRoute === '/novedades' && <UpdatesPage onNavigate={handleNavigate} />}
        {currentRoute === '/creditos' && <CreditsPage onNavigate={handleNavigate} />}
        {currentRoute === '/colaboradores' && <CollaboratorsPage onNavigate={handleNavigate} />}
        {currentRoute === '/404' && <NotFoundPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
