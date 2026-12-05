import React from 'react';
import { ExternalLink } from 'lucide-react';
import smsmxIcon from '../assets/Smsmx.jpg';
import type { AppRoute } from '../App';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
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
      className="border-t border-zinc-900 bg-black py-8 px-4 sm:px-6 lg:px-8 text-xs text-zinc-500"
    >
      <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2.5 cursor-pointer hover:text-zinc-200 transition-colors py-1"
        >
          <img
            src={smsmxIcon}
            alt="SismosMex Logo"
            referrerPolicy="no-referrer"
            className="w-5 h-5 rounded object-cover scale-105"
          />
          <span className="font-bold text-zinc-200">SismosMex</span>
          <span aria-hidden="true" className="text-zinc-700">·</span>
          <span className="font-mono text-zinc-400">Dualghost-Projects</span>
        </a>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex items-center gap-3 sm:gap-5 flex-wrap justify-center"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="hover:text-white cursor-pointer transition-colors py-1 whitespace-nowrap"
          >
            Inicio
          </a>
          <span aria-hidden="true" className="text-zinc-800">·</span>
          <a
            href="/red-de-estaciones"
            onClick={(e) => handleLinkClick(e, '/red-de-estaciones')}
            className="hover:text-white cursor-pointer transition-colors py-1 whitespace-nowrap"
          >
            Red de Estaciones
          </a>
          <span aria-hidden="true" className="text-zinc-800">·</span>
          <a
            href="/creditos"
            onClick={(e) => handleLinkClick(e, '/creditos')}
            className="hover:text-white cursor-pointer transition-colors py-1 whitespace-nowrap"
          >
            Créditos
          </a>
          <span aria-hidden="true" className="text-zinc-800">·</span>
          <a
            href="/colaboradores"
            onClick={(e) => handleLinkClick(e, '/colaboradores')}
            className="hover:text-white cursor-pointer transition-colors py-1 whitespace-nowrap"
          >
            Colaboradores
          </a>
          <span aria-hidden="true" className="text-zinc-800">·</span>
          <a
            href="https://m.sismosmex.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-zinc-300 font-mono inline-flex items-center gap-1 transition-colors py-1 whitespace-nowrap"
          >
            <span>m.sismosmex.com</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </nav>
      </div>
    </footer>
  );
};
