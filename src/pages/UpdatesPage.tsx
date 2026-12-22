import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { FeaturedUpdate } from '../components/FeaturedUpdate';
import { UpdateVideo } from '../components/UpdateVideo';
import { UPDATES } from '../data/updates';
import { formatDate, useLang } from '../i18n';
import type { AppRoute } from '../App';

interface UpdatesPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const UpdatesPage: React.FC<UpdatesPageProps> = ({ onNavigate }) => {
  const { lang, t } = useLang();

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate('/');
  };

  return (
    <div className="space-y-12 sm:space-y-14">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-900 pb-4 gap-3">
        <a
          href="/"
          onClick={handleHomeClick}
          className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-full border border-zinc-200 hover:border-zinc-400 bg-zinc-50 hover:bg-zinc-100 text-zinc-700 hover:text-zinc-950 dark:border-zinc-800 dark:hover:border-zinc-500 dark:bg-zinc-950 dark:hover:bg-zinc-900 dark:text-zinc-300 dark:hover:text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('Volver al Inicio')}</span>
        </a>
        <div className="text-xs font-mono text-zinc-500 truncate">SismosMex · /novedades</div>
      </div>

      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-6 sm:px-10 py-10 sm:py-14 transition-colors">
        <div
          aria-hidden="true"
          className="absolute inset-0 surface-dot-matrix opacity-55 dark:opacity-35 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/35 to-white/85 dark:from-black/75 dark:via-black/35 dark:to-black/75 pointer-events-none"
        />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            {t('Historial de cambios · m.sismosmex.com')}
          </div>
          <h1
            className="font-bold text-zinc-950 dark:text-white tracking-tight text-balance leading-tight"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
          >
            {t('Novedades del monitor')}
          </h1>
          <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {t('Los cambios del monitor SismosMex, del más reciente al más antiguo.')}
          </p>
        </div>
      </section>

      <FeaturedUpdate />

      <section className="space-y-5">
        <h2 className="text-sm font-bold text-zinc-800 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-900 pb-3">
          {t('Actualizaciones anteriores')}
        </h2>

        <ol className="divide-y divide-zinc-200 dark:divide-zinc-900">
          {UPDATES.map((note) => (
            <li key={note.title} className="py-7 first:pt-2 last:pb-0 grid grid-cols-1 md:grid-cols-[12rem_1fr] gap-x-8 gap-y-3">
              <div className="md:sticky md:top-24 self-start flex md:flex-col items-center md:items-start gap-2.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {note.date ? (
                  <time dateTime={note.date}>{formatDate(note.date, lang)}</time>
                ) : (
                  <span>{t('Versión anterior')}</span>
                )}
                {note.version && (
                  <span className="px-2 py-0.5 rounded-full border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold tabular-nums">
                    {note.version}
                  </span>
                )}
              </div>

              <div className="space-y-3 min-w-0 max-w-3xl">
                <h3 className="text-lg font-bold text-zinc-950 dark:text-white tracking-tight">{t(note.title)}</h3>
                <ul className="space-y-2 pl-4 list-disc marker:text-zinc-400 dark:marker:text-zinc-600 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {note.changes.map((change) => (
                    <li key={change}>{t(change)}</li>
                  ))}
                </ul>
                {note.video && (
                  <div className="max-w-xl rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
                    <UpdateVideo video={note.video} />
                  </div>
                )}
                {note.video && (
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">{t('El video es una simulación, no un sismo real.')}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};
