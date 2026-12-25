import React from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useLang } from '../i18n';
import type { AppRoute } from '../App';

interface NotFoundPageProps {
  onNavigate: (route: AppRoute) => void;
}

/**
 * El 404 como sismograma: la línea del logo llega plana, dibuja el número y se apaga hacia la derecha.
 * Cada trazo lleva su inicio y su duración en segundos para que la línea avance sin detenerse, y empieza y termina
 * dentro del vecino para que no se note la unión.
 */
const TRACE = [
  { d: 'M2.2 147L112 0V220', start: 0.2, time: 0.36 },
  { d: 'M0 150H172', start: 0.2, time: 0.36 },
  { d: 'M176 150V110C176 40 206 0 245 0S314 40 314 110V150', start: 0.56, time: 0.3 },
  { d: 'M176 150C176 194 206 220 245 220S314 194 314 150', start: 0.56, time: 0.3 },
  { d: 'M318 150H541', start: 0.86, time: 0.4 },
  { d: 'M350.2 147L460 0V220', start: 0.9, time: 0.36 },
  {
    d: 'M545 150L561 206L589 58L618 214L643 98L666 188L687 120L707 172L725 133L743 162L760 141L777 156L793 146L807 150H4000',
    start: 1.26,
    time: 3.6
  }
];

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  const { t } = useLang();

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate('/');
  };

  return (
    <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-6 sm:px-10 py-12 sm:py-14 transition-colors">
      <meta name="robots" content="noindex" />
      <div
        aria-hidden="true"
        className="absolute inset-0 surface-dot-matrix opacity-55 dark:opacity-35 [mask-image:linear-gradient(black_40%,transparent_60%)] pointer-events-none"
      />

      <div className="relative z-10 space-y-9 sm:space-y-10">
        <svg
          viewBox="0 -10 490 240"
          role="img"
          aria-label="404"
          className="trace-404 block w-full max-w-[min(26rem,60vh)] overflow-visible fill-none stroke-zinc-950 dark:stroke-white"
          strokeWidth={19}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-3000 150H-4" />
          {TRACE.map(({ d, start, time }) => (
            <path key={d} d={d} pathLength={1} style={{ animationDelay: `${start}s`, animationDuration: `${time}s` }} />
          ))}
        </svg>

        <div className="max-w-2xl space-y-3">
          <h1
            className="font-bold text-zinc-950 dark:text-white tracking-tight text-balance leading-tight"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
          >
            {t('Esta página no existe')}
          </h1>
          <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed text-pretty">
            {t('Ninguna estación la detecta. Revisa que la dirección esté bien escrita o vuelve al inicio.')}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="/"
            onClick={handleHomeClick}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3 min-h-[46px] rounded-full bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-black font-bold text-sm transition-colors duration-150 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('Volver al Inicio')}</span>
          </a>
          <a
            href="https://m.sismosmex.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3 min-h-[46px] rounded-full border border-zinc-300 hover:border-zinc-500 bg-white hover:bg-zinc-100 text-zinc-800 hover:text-zinc-950 dark:border-zinc-700 dark:hover:border-zinc-500 dark:bg-zinc-950 dark:hover:bg-zinc-900 dark:text-zinc-200 dark:hover:text-white font-medium text-sm transition-colors duration-150 whitespace-nowrap"
          >
            <span>{t('Abrir Monitor Sísmico')}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
