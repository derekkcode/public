import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Home,
  Award,
  Users,
  Radio,
  History,
  ExternalLink,
  ArrowUpRight,
  ChevronRight,
  Activity
} from 'lucide-react';
import smsmxIcon from '../assets/Smsmx.png';
import { useLang } from '../i18n';
import type { AppRoute } from '../App';

interface MenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

export const MenuModal: React.FC<MenuModalProps> = ({
  isOpen,
  onClose,
  currentRoute,
  onNavigate
}) => {
  const { t } = useLang();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = 'unset';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      onClose();
      return;
    }
    e.preventDefault();
    onNavigate(route);
    onClose();
  };

  const navItems: {
    route: AppRoute;
    index: string;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      route: '/',
      index: '01.',
      title: 'Inicio',
      description: 'Presentación del monitor sísmico y panorama general',
      icon: Home
    },
    {
      route: '/novedades',
      index: '02.',
      title: 'Novedades',
      description: 'Cambios del monitor, con fecha y video',
      icon: History
    },
    {
      route: '/red-de-estaciones',
      index: '03.',
      title: 'Red de Estaciones',
      description: 'Infraestructura Raspberry Shake y datos oficiales del SSN',
      icon: Radio
    },
    {
      route: '/creditos',
      index: '04.',
      title: 'Créditos',
      description: 'Atribución técnica, instrumental y fuentes oficiales',
      icon: Award
    },
    {
      route: '/colaboradores',
      index: '05.',
      title: 'Colaboradores',
      description: 'Equipo de desarrollo, aliados y difusores de SismosMex',
      icon: Users
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="fullscreen-menu-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="fixed inset-0 z-50 bg-white/95 dark:bg-black/95 backdrop-blur-2xl flex flex-col justify-between overflow-y-auto"
        >
          <header className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-900">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden shrink-0">
                <img
                  src={smsmxIcon}
                  alt="SismosMex"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain invert dark:invert-0"
                />
              </div>
              <span className="text-base font-bold tracking-tight text-zinc-950 dark:text-white">
                SismosMex
              </span>
            </div>

            <button
              id="close-fullscreen-menu"
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2 min-h-[40px] rounded-full border border-zinc-200 hover:border-zinc-400 bg-zinc-50 hover:bg-zinc-100 text-zinc-800 hover:text-black dark:border-zinc-800 dark:hover:border-zinc-500 dark:bg-zinc-950 dark:hover:bg-zinc-900 dark:text-zinc-200 dark:hover:text-white text-xs font-medium transition-colors cursor-pointer"
              aria-label={t('Cerrar Menú')}
            >
              <span>{t('Cerrar')}</span>
              <X className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
            </button>
          </header>

          <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 flex-1 flex flex-col justify-center space-y-4">
            <div className="text-xs font-mono text-zinc-500 pb-1">
              {t('Navegación del sitio')}
            </div>

            <nav className="space-y-2.5">
              {navItems.map((item) => {
                const isCurrent = currentRoute === item.route;
                const IconComponent = item.icon;

                return (
                  <a
                    key={item.route}
                    href={item.route}
                    onClick={(e) => handleLinkClick(e, item.route)}
                    className={`w-full group text-left p-4 sm:p-5 rounded-2xl border transition-all duration-150 cursor-pointer flex items-center justify-between gap-4 ${
                      isCurrent
                        ? 'bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-black dark:border-white'
                        : 'bg-zinc-50 hover:bg-zinc-100 text-zinc-800 hover:text-zinc-950 border-zinc-200 hover:border-zinc-400 dark:bg-zinc-950 dark:hover:bg-zinc-900 dark:text-zinc-200 dark:hover:text-white dark:border-zinc-800 dark:hover:border-zinc-600'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          isCurrent
                            ? 'bg-white text-black dark:bg-black dark:text-white'
                            : 'bg-white border border-zinc-200 text-zinc-900 dark:bg-zinc-900 dark:border-zinc-800 dark:text-white'
                        }`}
                      >
                        <IconComponent className="w-4 h-4" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs font-mono tabular-nums ${
                              isCurrent
                                ? 'text-zinc-300 dark:text-zinc-600'
                                : 'text-zinc-500'
                            }`}
                          >
                            {item.index}
                          </span>
                          <h2 className="text-base sm:text-lg font-bold tracking-tight truncate">
                            {t(item.title)}
                          </h2>
                        </div>
                        <p
                          className={`text-xs mt-0.5 line-clamp-1 ${
                            isCurrent
                              ? 'text-zinc-300 dark:text-zinc-700'
                              : 'text-zinc-600 dark:text-zinc-400'
                          }`}
                        >
                          {t(item.description)}
                        </p>
                      </div>
                    </div>

                    <ChevronRight
                      className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                        isCurrent
                          ? 'text-white dark:text-black'
                          : 'text-zinc-500 group-hover:text-zinc-950 dark:group-hover:text-white'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            <div className="pt-2">
              <a
                href="https://m.sismosmex.com/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="w-full flex items-center justify-between p-4 sm:p-5 rounded-2xl border border-zinc-200 hover:border-zinc-400 bg-zinc-50 hover:bg-zinc-100 text-zinc-950 dark:border-zinc-800 dark:hover:border-zinc-500 dark:bg-zinc-950 dark:hover:bg-zinc-900 dark:text-white transition-all group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm sm:text-base font-bold flex items-center gap-1.5 truncate">
                      <span>{t('Abrir Monitor Sísmico')}</span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors" />
                    </div>
                    <div className="text-xs text-zinc-600 dark:text-zinc-400 font-mono truncate">
                      m.sismosmex.com
                    </div>
                  </div>
                </div>

                <ExternalLink className="w-4 h-4 text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white shrink-0" />
              </a>
            </div>
          </main>

          <footer className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4 border-t border-zinc-200 dark:border-zinc-900 flex items-center justify-between text-xs text-zinc-500">
            <span>SismosMex · Dualghost-Projects</span>
            <span>{t('ESC para cerrar')}</span>
          </footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
