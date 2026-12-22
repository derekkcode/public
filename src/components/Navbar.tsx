import React from 'react';
import { Menu, ExternalLink, Activity } from 'lucide-react';
import smsmxIcon from '../assets/Smsmx.png';
import { useLang } from '../i18n';
import type { AppRoute } from '../App';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  onOpenMenu
}) => {
  const { lang, setLang, t } = useLang();
  const otherLang = lang === 'ja' ? 'es' : 'ja';

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  const navLinkBase =
    'relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/70 dark:focus-visible:ring-white/70 rounded-sm';

  return (
    <header
      id="site-header"
      className="sticky top-0 z-40 w-full bg-white/60 dark:bg-black/20 backdrop-blur-[8px] border-b border-zinc-200/70 dark:border-zinc-800/50 transition-colors"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/70 dark:focus-visible:ring-white/70 rounded-md"
        >
          <span className="w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden shrink-0">
            <img
              src={smsmxIcon}
              alt="SismosMex"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain invert dark:invert-0 transition-[filter] duration-200"
              onError={(e) => {
                (e.currentTarget as HTMLElement).style.display = 'none';
                const fallback = e.currentTarget.parentElement?.querySelector('.brand-fallback');
                if (fallback) (fallback as HTMLElement).style.display = 'flex';
              }}
            />
            <span className="brand-fallback hidden w-full h-full items-center justify-center">
              <Activity className="w-4 h-4 text-zinc-900 dark:text-white" />
            </span>
          </span>
          <span className="max-[349px]:hidden text-base font-bold tracking-tight text-zinc-950 dark:text-white">
            SismosMex
          </span>
        </a>

        {/* Zone 2: Clean Direct Navigation Links with distinct URLs */}
        <nav
          aria-label={t('Navegación principal')}
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`${navLinkBase} ${
              currentRoute === '/'
                ? 'text-zinc-950 dark:text-white after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-zinc-950 dark:after:bg-white'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            {t('Inicio')}
          </a>

          <a
            href="/novedades"
            onClick={(e) => handleLinkClick(e, '/novedades')}
            className={`${navLinkBase} ${
              currentRoute === '/novedades'
                ? 'text-zinc-950 dark:text-white after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-zinc-950 dark:after:bg-white'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            {t('Novedades')}
          </a>

          <a
            href="/red-de-estaciones"
            onClick={(e) => handleLinkClick(e, '/red-de-estaciones')}
            className={`${navLinkBase} ${
              currentRoute === '/red-de-estaciones'
                ? 'text-zinc-950 dark:text-white after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-zinc-950 dark:after:bg-white'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            {t('Red de Estaciones')}
          </a>

          <a
            href="/creditos"
            onClick={(e) => handleLinkClick(e, '/creditos')}
            className={`${navLinkBase} ${
              currentRoute === '/creditos'
                ? 'text-zinc-950 dark:text-white after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-zinc-950 dark:after:bg-white'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            {t('Créditos')}
          </a>

          <a
            href="/colaboradores"
            onClick={(e) => handleLinkClick(e, '/colaboradores')}
            className={`${navLinkBase} ${
              currentRoute === '/colaboradores'
                ? 'text-zinc-950 dark:text-white after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-zinc-950 dark:after:bg-white'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            {t('Colaboradores')}
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            id="header-lang-btn"
            type="button"
            lang={otherLang}
            onClick={() => setLang(otherLang)}
            className="inline-flex items-center justify-center px-2 sm:px-3.5 h-10 rounded-full border border-zinc-200 hover:border-zinc-400 bg-white/80 text-zinc-800 hover:text-black dark:border-zinc-800 dark:hover:border-zinc-500 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:text-white text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/80 dark:focus-visible:ring-white/80"
            aria-label={otherLang === 'ja' ? '日本語で表示' : 'Ver en español'}
          >
            {otherLang === 'ja' ? '日本語' : 'Español'}
          </button>

          <a
            id="header-open-monitor"
            href="https://m.sismosmex.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 min-h-[40px] rounded-full bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-black font-bold text-xs sm:text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/80 dark:focus-visible:ring-white/80"
          >
            <span className="hidden min-[430px]:inline">{t('Abrir Monitor')}</span>
            <span className="min-[430px]:hidden">{t('Monitor')}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            id="header-menu-btn"
            type="button"
            onClick={onOpenMenu}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-200 hover:border-zinc-400 bg-white/80 text-zinc-800 hover:text-black dark:border-zinc-800 dark:hover:border-zinc-500 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:text-white transition-colors duration-150 cursor-pointer shrink-0"
            aria-label={t('Abrir Menú')}
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
