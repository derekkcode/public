import React from 'react';
import { ChevronRight } from 'lucide-react';
import { FeaturedUpdate } from './FeaturedUpdate';
import { UPDATES } from '../data/updates';
import { formatDate, useLang } from '../i18n';
import type { AppRoute } from '../App';

interface UpdatesSectionProps {
  onRouteClick: (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => void;
}

/** Novedades de la página principal: la más reciente con video y un resumen de las siguientes */
export const UpdatesSection: React.FC<UpdatesSectionProps> = ({ onRouteClick }) => {
  const { lang, t } = useLang();
  const recent = UPDATES.filter((note) => note.description).slice(0, 4);

  return (
    <section id="novedades" className="space-y-8 scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-200 dark:border-zinc-900 pb-5">
        <div className="space-y-1.5">
          <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{t('Novedades')}</div>
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white tracking-tight">
            {t('Notas de actualización')}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
          {t('Los cambios más recientes del monitor en m.sismosmex.com.')}
        </p>
      </div>

      <FeaturedUpdate />

      <div className="space-y-4">
        <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-300">{t('Actualizaciones anteriores')}</h3>
        <ol className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 divide-y divide-zinc-200 dark:divide-zinc-800 transition-colors">
          {recent.map((note) => (
            <li key={note.title} className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-x-6 gap-y-1.5">
              <time dateTime={note.date} className="text-xs font-mono text-zinc-500 dark:text-zinc-400 sm:pt-1">
                {formatDate(note.date!, lang)}
              </time>
              <div className="space-y-1.5 min-w-0">
                <h4 className="text-base font-bold text-zinc-950 dark:text-white">{t(note.title)}</h4>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
                  {t(note.description!)}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <a
          href="/novedades"
          onClick={(e) => onRouteClick(e, '/novedades')}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-full border border-zinc-300 hover:border-zinc-950 bg-white hover:bg-zinc-100 text-zinc-950 dark:border-zinc-700 dark:hover:border-white dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-white font-medium text-sm transition-colors w-full sm:w-auto"
        >
          <span>{t('Ver todas las novedades')}</span>
          <ChevronRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
