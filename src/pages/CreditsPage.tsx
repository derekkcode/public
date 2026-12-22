import React from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Cpu,
  Layers,
  ShieldCheck,
  Code2,
  Globe,
  Radio,
  Building2,
  Info
} from 'lucide-react';
import { useLang, withBold } from '../i18n';
import type { AppRoute } from '../App';

export interface CreditButton {
  label: string;
  url?: string;
  type?: 'primary' | 'secondary' | 'outline';
  icon?: 'external' | 'globe' | 'code' | 'radio' | 'info';
  onClick?: () => void;
}

export interface CreditMetadataItem {
  label: string;
  value: string;
}

export interface CreditItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Desarrollo' | 'Instrumental' | 'Datos Oficiales' | 'Prevención' | 'Comunidad' | string;
  description: string;
  badge?: string;
  iconType: 'code' | 'cpu' | 'shield' | 'layers' | 'radio' | 'building';
  metadata?: CreditMetadataItem[];
  buttons: CreditButton[];
}

const INITIAL_CREDITS_DATA: CreditItem[] = [
  {
    id: 'dualghost-projects',
    title: 'Dirección y Desarrollo',
    subtitle: 'Dualghost-Projects · Derekcoode',
    category: 'Desarrollo',
    badge: 'Arquitectura',
    iconType: 'code',
    description: 'Diseño integral de la arquitectura web, procesador de datos en tiempo real y panel sismológico táctico para SismosMex.',
    metadata: [
      { label: 'Proyecto', value: 'Dualghost-Projects' },
      { label: 'Sistema', value: 'SismosMex Web' },
      { label: 'Objetivo', value: 'Monitoreo Sísmico Abierto' }
    ],
    buttons: [
      {
        label: 'Abrir Monitor',
        url: 'https://m.sismosmex.com/',
        type: 'primary',
        icon: 'external'
      },
      {
        label: 'Plataforma Web',
        url: 'https://sismosmex.com',
        type: 'secondary',
        icon: 'globe'
      }
    ]
  },
  {
    id: 'raspberry-shake',
    title: 'Instrumentación Ciudadana',
    subtitle: 'Raspberry Shake Community',
    category: 'Instrumental',
    badge: 'Hardware & Red',
    iconType: 'cpu',
    description: 'Geófonos y sismógrafos IoT de la red ciudadana que proporcionan el flujo continuo de señales sísmicas en territorio nacional.',
    metadata: [
      { label: 'Red Instrumental', value: 'Raspberry Shake Global' },
      { label: 'Sensores', value: 'Geófonos 1D / 3D & Acelerómetros' },
      { label: 'Transmisión', value: 'Protocolo SeedLink en tiempo real' }
    ],
    buttons: [
      {
        label: 'Red Raspberry Shake',
        url: 'https://raspberryshake.org/',
        type: 'primary',
        icon: 'globe'
      },
      {
        label: 'Estaciones en Vivo',
        url: 'https://stationview.raspberryshake.org/',
        type: 'secondary',
        icon: 'radio'
      }
    ]
  },
  {
    id: 'ssn-unam',
    title: 'Servicio Sismológico Nacional',
    subtitle: 'Instituto de Geofísica · UNAM',
    category: 'Datos Oficiales',
    badge: 'Fuente Oficial',
    iconType: 'shield',
    description: 'Referencia sismológica oficial de México. Proporciona localización preliminar y revisada, profundidad y magnitud calculada.',
    metadata: [
      { label: 'Institución', value: 'UNAM (Universidad Nacional)' },
      { label: 'Servicio', value: 'SSN México' },
      { label: 'Cobertura', value: 'Territorio Nacional' }
    ],
    buttons: [
      {
        label: 'Portal Oficial SSN',
        url: 'http://www.ssn.unam.mx/',
        type: 'primary',
        icon: 'external'
      },
      {
        label: 'Catálogo de Sismos',
        url: 'http://www2.ssn.unam.mx:8080/catalogo/',
        type: 'secondary',
        icon: 'globe'
      }
    ]
  },
  {
    id: 'proteccion-civil',
    title: 'Protección Civil & Prevención',
    subtitle: 'SSPC · CNPC México',
    category: 'Prevención',
    badge: 'Normativa',
    iconType: 'building',
    description: 'Cultura de autoprotección, simulacros nacionales y protocolos preventivos para la reducción de riesgos de desastre en México.',
    metadata: [
      { label: 'Coordinación', value: 'CNPC México' },
      { label: 'Marco', value: 'Sistema Nacional de Protección Civil' },
      { label: 'Simulacros', value: '19 de Septiembre' }
    ],
    buttons: [
      {
        label: 'Portal CNPC',
        url: 'https://www.gob.mx/cenapred',
        type: 'primary',
        icon: 'external'
      },
      {
        label: 'Simulacro Nacional',
        url: 'https://simulacronacional.sspc.gob.mx/segundosimulacronacional2026/',
        type: 'secondary',
        icon: 'info'
      }
    ]
  },
  {
    id: 'kotoho7',
    title: 'Kotoho7',
    subtitle: 'Inspiración Técnica & Audiovisual',
    category: 'Inspiración',
    badge: 'Inspiración',
    iconType: 'code',
    description: 'Inspirado en el diseño y los efectos de sonido del monitor de interfaz (Scratch SREV).',
    metadata: [
      { label: 'Proyecto', value: 'Scratch SREV' },
      { label: 'Enfoque', value: 'Monitoreo Sísmico' }
    ],
    buttons: [
      { label: 'Ver GitHub', url: 'https://github.com/kotoho7/', type: 'primary', icon: 'globe' },
      { label: 'X (Twitter)', url: 'https://x.com/kotoho76', type: 'secondary', icon: 'external' },
      { label: 'Monitor Japonés', url: 'https://kotoho7.github.io/scratch-realtime-earthquake-viewer-page/', type: 'secondary', icon: 'external' }
    ]
  }
];

interface CreditsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const CreditsPage: React.FC<CreditsPageProps> = ({ onNavigate }) => {
  const { t } = useLang();

  const handleRouteClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(route);
  };

  const renderIcon = (iconType: string) => {
    switch (iconType) {
      case 'code':
        return <Code2 className="w-4 h-4 text-zinc-950 dark:text-white" />;
      case 'cpu':
        return <Cpu className="w-4 h-4 text-zinc-950 dark:text-white" />;
      case 'shield':
        return <ShieldCheck className="w-4 h-4 text-zinc-950 dark:text-white" />;
      case 'building':
        return <Building2 className="w-4 h-4 text-zinc-950 dark:text-white" />;
      case 'radio':
        return <Radio className="w-4 h-4 text-zinc-950 dark:text-white" />;
      default:
        return <Layers className="w-4 h-4 text-zinc-950 dark:text-white" />;
    }
  };

  const renderButtonIcon = (icon?: string) => {
    switch (icon) {
      case 'external':
        return <ExternalLink className="w-3.5 h-3.5" />;
      case 'globe':
        return <Globe className="w-3.5 h-3.5" />;
      case 'code':
        return <Code2 className="w-3.5 h-3.5" />;
      case 'radio':
        return <Radio className="w-3.5 h-3.5" />;
      case 'info':
        return <Info className="w-3.5 h-3.5" />;
      default:
        return <ExternalLink className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="space-y-12 sm:space-y-14">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-900 pb-4 gap-3">
        <a
          href="/"
          onClick={(e) => handleRouteClick(e, '/')}
          className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-full border border-zinc-200 hover:border-zinc-400 bg-zinc-50 hover:bg-zinc-100 text-zinc-700 hover:text-zinc-950 dark:border-zinc-800 dark:hover:border-zinc-500 dark:bg-zinc-950 dark:hover:bg-zinc-900 dark:text-zinc-300 dark:hover:text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t('Volver al Inicio')}</span>
        </a>

        <div className="text-xs font-mono text-zinc-500 truncate">
          SismosMex · /creditos
        </div>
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
            {t('Atribución y reconocimiento · Dualghost-Projects')}
          </div>
          <h1
            className="font-bold text-zinc-950 dark:text-white tracking-tight text-balance leading-tight"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
          >
            {t('Créditos del Proyecto')}
          </h1>
          <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {withBold(
              t(
                'Reconocimiento formal a las tecnologías, redes instrumentales y fuentes científicas que hacen posible la operación continua de **SismosMex**.'
              ),
              'text-zinc-950 dark:text-white font-bold'
            )}
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {INITIAL_CREDITS_DATA.map((credit) => (
          <article
            key={credit.id}
            id={`credit-card-${credit.id}`}
            className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 flex items-center justify-center shrink-0">
                  {renderIcon(credit.iconType)}
                </div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-zinc-700 dark:text-zinc-300 font-mono">
                    <span>{t(credit.category)}</span>
                    {credit.badge && (
                      <>
                        <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">·</span>
                        <span className="text-zinc-500 dark:text-zinc-400">{t(credit.badge)}</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-bold text-zinc-950 dark:text-white text-lg leading-snug">
                    {t(credit.title)}
                  </h2>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono truncate">
                    {t(credit.subtitle)}
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {t(credit.description)}
              </p>

              {credit.metadata && credit.metadata.length > 0 && (
                <div className="space-y-1.5 pt-3 border-t border-zinc-200 dark:border-zinc-900 text-xs">
                  {credit.metadata.map((meta, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between py-1 border-b border-zinc-200/70 dark:border-zinc-900/70 last:border-0 gap-3"
                    >
                      <span className="text-zinc-500 font-mono shrink-0">{t(meta.label)}</span>
                      <span className="text-zinc-800 dark:text-zinc-200 font-mono tabular-nums text-right truncate">
                        {t(meta.value)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {credit.buttons && credit.buttons.length > 0 && (
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-900 flex flex-wrap items-center gap-2.5">
                {credit.buttons.map((btn, btnIdx) => {
                  const isPrimary = btn.type === 'primary';
                  const baseClasses = isPrimary
                    ? 'bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-black font-bold'
                    : 'border border-zinc-300 hover:border-zinc-500 bg-white hover:bg-zinc-100 text-zinc-800 hover:text-zinc-950 dark:border-zinc-800 dark:hover:border-zinc-500 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-200 dark:hover:text-white font-medium';

                  return (
                    <a
                      key={btnIdx}
                      id={`btn-credit-${credit.id}-${btnIdx}`}
                      href={btn.url || '#'}
                      target={btn.url ? '_blank' : undefined}
                      rel={btn.url ? 'noopener noreferrer' : undefined}
                      onClick={btn.onClick}
                      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] rounded-full text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${baseClasses}`}
                    >
                      <span>{t(btn.label)}</span>
                      {renderButtonIcon(btn.icon)}
                    </a>
                  );
                })}
              </div>
            )}
          </article>
        ))}
      </section>

      <section className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-5 p-6 sm:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 transition-colors">
        <div className="space-y-1">
          <div className="text-base font-bold text-zinc-950 dark:text-white">
            {t('¿Deseas conocer a los colaboradores del equipo?')}
          </div>
          <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            {t('Revisa los perfiles de desarrollo, aliados técnicos y difusores de la red.')}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
          <a
            href="/colaboradores"
            onClick={(e) => handleRouteClick(e, '/colaboradores')}
            className="px-5 py-2.5 min-h-[44px] inline-flex items-center justify-center rounded-full border border-zinc-300 hover:border-zinc-500 bg-white hover:bg-zinc-100 text-zinc-800 hover:text-zinc-950 dark:border-zinc-800 dark:hover:border-zinc-500 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-200 dark:hover:text-white font-medium text-xs transition-colors cursor-pointer whitespace-nowrap text-center"
          >
            {t('Ver Colaboradores')}
          </a>

          <a
            href="https://m.sismosmex.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded-full bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-black font-bold text-xs transition-colors whitespace-nowrap"
          >
            <span>{t('Abrir Monitor')}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
};
