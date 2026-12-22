import React from 'react';
import { Check, ChevronDown, ExternalLink } from 'lucide-react';
import { FEATURED_UPDATE, PREVIOUS_UPDATES } from '../data/updates';
import { useLang } from '../i18n';

export const UpdatesSection: React.FC = () => {
  const { lang, t } = useLang();
  const video = FEATURED_UPDATE.video[lang];

  const formatDate = (date: string) =>
    new Date(`${date}T12:00:00`).toLocaleDateString(lang === 'ja' ? 'ja-JP' : 'es-MX', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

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

      {/* Actualización más reciente, con video */}
      <article className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors">
        <div className="lg:col-span-7 bg-black flex items-center">
          {/* key: al cambiar de idioma se carga el otro video */}
          <video
            key={video.src}
            controls
            playsInline
            preload="none"
            poster={video.poster}
            width={1920}
            height={1080}
            aria-label={t('Video: así se ven ahora los sismos profundos en el monitor')}
            className="w-full h-auto aspect-video"
          >
            <source src={video.src} type="video/mp4" />
          </video>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
              <span className="text-zinc-950 dark:text-white font-bold">{t('Lo más nuevo')}</span>
              <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">·</span>
              <time dateTime={FEATURED_UPDATE.date}>{formatDate(FEATURED_UPDATE.date)}</time>
            </div>

            <h3 className="text-xl font-bold text-zinc-950 dark:text-white tracking-tight text-balance">
              {t(FEATURED_UPDATE.title)}
            </h3>

            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {t(FEATURED_UPDATE.description)}
            </p>

            <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {FEATURED_UPDATE.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-zinc-950 dark:text-white mt-1 shrink-0" />
                  <span>{t(point)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-900 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              {t('El video es una simulación, no un sismo real.')}
            </span>
            <a
              href="https://m.sismosmex.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-950 dark:text-white hover:underline whitespace-nowrap"
            >
              <span>{t('Abrir Monitor')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </article>

      <div className="space-y-4">
        <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-300">{t('Actualizaciones anteriores')}</h3>
        <ol className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 divide-y divide-zinc-200 dark:divide-zinc-800 transition-colors">
          {PREVIOUS_UPDATES.map((note) => (
            <li key={note.title} className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-x-6 gap-y-1.5">
              <time dateTime={note.date} className="text-xs font-mono text-zinc-500 dark:text-zinc-400 sm:pt-1">
                {formatDate(note.date)}
              </time>
              <div className="space-y-1.5 min-w-0">
                <h4 className="text-base font-bold text-zinc-950 dark:text-white">{t(note.title)}</h4>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
                  {t(note.description)}
                </p>
                {note.changes && (
                  <details className="group pt-1">
                    <summary className="inline-flex items-center gap-1.5 py-1.5 text-xs font-bold text-zinc-950 dark:text-white cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:underline">
                      <span>{t('Ver los cambios de la versión 1.1')}</span>
                      <ChevronDown className="w-3.5 h-3.5 transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="mt-2 space-y-2 pl-4 list-disc marker:text-zinc-400 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
                      {note.changes.map((change) => (
                        <li key={change}>{t(change)}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
