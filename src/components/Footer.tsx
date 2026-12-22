import React from 'react';
import { ExternalLink } from 'lucide-react';
import smsmxIcon from '../assets/Smsmx.png';
import { useLang } from '../i18n';
import type { AppRoute } from '../App';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLang();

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

  return (
    <footer
      id="site-footer"
      className="border-t border-zinc-200 dark:border-zinc-900 bg-white dark:bg-black py-8 px-4 sm:px-6 lg:px-8 text-xs text-zinc-500 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2.5 cursor-pointer hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors py-1"
        >
          <img
            src={smsmxIcon}
            alt="SismosMex Logo"
            referrerPolicy="no-referrer"
            className="w-5 h-5 object-contain invert dark:invert-0"
          />
          <span className="font-bold text-zinc-900 dark:text-zinc-200">SismosMex</span>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <span className="font-mono text-zinc-500 dark:text-zinc-400">Dualghost-Projects</span>
        </a>

        <nav
          aria-label={t('Enlaces del pie de página')}
          className="flex items-center gap-3 sm:gap-5 flex-wrap justify-center"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="hover:text-zinc-950 dark:hover:text-white cursor-pointer transition-colors py-1 whitespace-nowrap"
          >
            {t('Inicio')}
          </a>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-800">·</span>
          <a
            href="/novedades"
            onClick={(e) => handleLinkClick(e, '/novedades')}
            className="hover:text-zinc-950 dark:hover:text-white cursor-pointer transition-colors py-1 whitespace-nowrap"
          >
            {t('Novedades')}
          </a>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-800">·</span>
          <a
            href="/red-de-estaciones"
            onClick={(e) => handleLinkClick(e, '/red-de-estaciones')}
            className="hover:text-zinc-950 dark:hover:text-white cursor-pointer transition-colors py-1 whitespace-nowrap"
          >
            {t('Red de Estaciones')}
          </a>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-800">·</span>
          <a
            href="/creditos"
            onClick={(e) => handleLinkClick(e, '/creditos')}
            className="hover:text-zinc-950 dark:hover:text-white cursor-pointer transition-colors py-1 whitespace-nowrap"
          >
            {t('Créditos')}
          </a>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-800">·</span>
          <a
            href="/colaboradores"
            onClick={(e) => handleLinkClick(e, '/colaboradores')}
            className="hover:text-zinc-950 dark:hover:text-white cursor-pointer transition-colors py-1 whitespace-nowrap"
          >
            {t('Colaboradores')}
          </a>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-800">·</span>
          <a
            href="https://m.sismosmex.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-950 hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300 font-mono inline-flex items-center gap-1 transition-colors py-1 whitespace-nowrap"
          >
            <span>m.sismosmex.com</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </nav>
      </div>
    </footer>
  );
};
