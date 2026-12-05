import React from 'react';
import { Menu, ExternalLink, Activity } from 'lucide-react';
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
    'relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-sm';

  return (
    <header
      id="site-header"
      className="sticky top-0 z-40 w-full bg-black/90 backdrop-blur-xl border-b border-zinc-900"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-md"
        >
          <span className="w-8 h-8 rounded-lg border border-zinc-800 bg-zinc-950 flex items-center justify-center overflow-hidden p-1 shrink-0 group-hover:border-zinc-500 transition-colors">
            <img
              src="/smsmx.png"
              alt="SismosMex"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.currentTarget as HTMLElement).style.display = 'none';
                const fallback = e.currentTarget.parentElement?.querySelector('.brand-fallback');
                if (fallback) (fallback as HTMLElement).style.display = 'flex';
              }}
            />
            <span className="brand-fallback hidden w-full h-full items-center justify-center">
              <Activity className="w-4 h-4 text-white" />
            </span>
          </span>
          <span className="text-base font-bold tracking-tight text-white">
            SismosMex
          </span>
        </a>

        {/* Zone 2: Clean Direct Navigation Links with distinct URLs */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className={`${navLinkBase} ${
              currentRoute === '/'
                ? 'text-white after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-white'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Inicio
          </a>

          <a
            href="/red-de-estaciones"
            onClick={(e) => handleLinkClick(e, '/red-de-estaciones')}
            className={`${navLinkBase} ${
              currentRoute === '/red-de-estaciones'
                ? 'text-white after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-white'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Red de Estaciones
          </a>

          <a
            href="/creditos"
            onClick={(e) => handleLinkClick(e, '/creditos')}
            className={`${navLinkBase} ${
              currentRoute === '/creditos'
                ? 'text-white after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-white'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Créditos
          </a>

          <a
            href="/colaboradores"
            onClick={(e) => handleLinkClick(e, '/colaboradores')}
            className={`${navLinkBase} ${
              currentRoute === '/colaboradores'
                ? 'text-white after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-white'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Colaboradores
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            id="header-open-monitor"
            href="https://m.sismosmex.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[40px] rounded-full bg-white hover:bg-zinc-200 text-black font-bold text-xs sm:text-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            <span>Abrir Monitor</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            id="header-menu-btn"
            type="button"
            onClick={onOpenMenu}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-zinc-800 hover:border-zinc-500 bg-zinc-950 text-zinc-200 hover:text-white transition-colors duration-150 cursor-pointer shrink-0"
            aria-label="Abrir Menú"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
