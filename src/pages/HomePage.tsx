import React, { useState } from 'react';
import {
  Radio,
  ExternalLink,
  ChevronRight,
  Layers,
  Wifi,
  Cpu,
  Check,
  ShieldCheck,
  ArrowUpRight,
  Activity,
  Gauge,
  Clock
} from 'lucide-react';
import heroMapImg from '../assets/monitor-map.png';
import { SimulacroSection } from '../components/SimulacroSection';
import { UpdatesSection } from '../components/UpdatesSection';
import { useLang, withBold } from '../i18n';
import type { AppRoute } from '../App';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

interface CapabilityTab {
  id: string;
  index: string;
  category: string;
  title: string;
  summary: string;
  details: string;
  metrics: { label: string; value: string }[];
  icon: React.ComponentType<{ className?: string }>;
}

const CAPABILITY_TABS: CapabilityTab[] = [
  {
    id: 'deteccion',
    index: '01.',
    category: 'Detección',
    title: 'Registro Inmediato',
    summary:
      'Visualización de la señal en el momento en que las ondas elásticas alcanzan las estaciones.',
    details:
      'Recepción continua de señales geofónicas y acelerométricas en vivo desde estaciones distribuidas en territorio nacional para observar perturbaciones telúricas al instante.',
    metrics: [
      { label: 'Flujo de señal', value: 'SeedLink / WebSockets' },
      { label: 'Latencia de red', value: '< 200 ms' },
      { label: 'Disponibilidad', value: 'Continua 24/7' }
    ],
    icon: Activity
  },
  {
    id: 'intensidad',
    index: '02.',
    category: 'Intensidad',
    title: 'Escala Mercalli',
    summary:
      'Estimación de intensidad instrumental preliminar (I a X) asociada a la magnitud y profundidad.',
    details:
      'Correlación automática de aceleración pico del terreno (PGA) y velocidad (PGV) registradas por sensores cercanos para estimar la intensidad instrumental en la escala MMI.',
    metrics: [
      { label: 'Escala aplicada', value: 'Mercalli Modificada (I–X)' },
      { label: 'Parámetros', value: 'PGA · PGV · Profundidad' },
      { label: 'Representación', value: 'Mapa interactivo en vivo' }
    ],
    icon: Gauge
  },
  {
    id: 'cronologia',
    index: '03.',
    category: 'Cronología',
    title: 'Historial Sísmico',
    summary:
      'Relación de los eventos telúricos más recientes reportados en el territorio nacional.',
    details:
      'Integración directa de los reportes preliminares y revisados del Servicio Sismológico Nacional (UNAM) con coordenadas epicentrales, profundidad hipocentral y magnitud oficial.',
    metrics: [
      { label: 'Fuente oficial', value: 'SSN · Instituto de Geofísica UNAM' },
      { label: 'Validación', value: 'Magnitud Local y de Momento' },
      { label: 'Cobertura', value: 'República Mexicana' }
    ],
    icon: Clock
  },
  {
    id: 'telemetria',
    index: '04.',
    category: 'Telemetría',
    title: 'Estado de Sensores',
    summary:
      'Monitoreo continuo de la disponibilidad de enlace y latencia de cada nodo sismológico.',
    details:
      'Supervisión en tiempo real de la conectividad de estaciones ciudadanas Raspberry Shake (geófonos 4.5 Hz y acelerómetros triaxiales) conectadas a la plataforma.',
    metrics: [
      { label: 'Instrumentación', value: 'Raspberry Shake 1D / 3D / 4D' },
      { label: 'Protocolos', value: 'Estándares abiertos de telemetría' },
      { label: 'Acceso', value: 'Público y sin restricciones' }
    ],
    icon: Radio
  }
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { lang, t } = useLang();
  const [activeTabId, setActiveTabId] = useState<string>(CAPABILITY_TABS[0].id);
  const activeTab =
    CAPABILITY_TABS.find((tab) => tab.id === activeTabId) || CAPABILITY_TABS[0];
  const ActiveIcon = activeTab.icon;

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

  return (
    <div className="space-y-16 sm:space-y-20 md:space-y-24">
      <SimulacroSection />

      {/* HERO PRINCIPAL — Estilo Cloudflare en negro y blanco con mapa sísmico en blur */}
      <section
        id="hero"
        className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 min-h-[480px] sm:min-h-[560px] lg:min-h-[600px] flex flex-col justify-between items-center text-center px-5 sm:px-10 md:px-16 pt-16 pb-10 sm:pt-24 sm:pb-12 shadow-xl dark:shadow-2xl"
      >
        {/* Capa 1: Foto del mapa sísmico claramente visible con blur suave */}
        <img
          src={heroMapImg}
          alt={t('Mapa sísmico en tiempo real de México en SismosMex')}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center blur-[3px] scale-[1.03] brightness-125 contrast-115 saturate-125 pointer-events-none select-none"
        />

        {/* Capa 2: Velo radial ligero solo detrás del texto para preservar el mapa visible */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_66%_56%_at_50%_46%,rgba(0,0,0,0.74)_0%,rgba(0,0,0,0.28)_64%,rgba(0,0,0,0.44)_100%)] pointer-events-none"
        />

        {/* Capa 3: Trama sutil de puntos (halftone Cloudflare) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hero-dot-matrix opacity-40 pointer-events-none"
        />

        {/* Borde interior sutil */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-2xl sm:rounded-3xl ring-1 ring-inset ring-white/10 pointer-events-none"
        />

        {/* Bloque central de título y descripción */}
        <div className="relative z-10 max-w-4xl mx-auto my-auto flex flex-col items-center space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono tracking-wide text-zinc-200 drop-shadow">
            <span className="text-white font-bold">{t('Sistema Público de Información Sísmica')}</span>
            <span aria-hidden="true" className="text-zinc-500">·</span>
            <span className="text-zinc-300">Dualghost-Projects</span>
          </div>

          <h1
            className="font-bold tracking-tight text-white leading-[1.06] text-balance drop-shadow-[0_2px_18px_rgba(0,0,0,0.75)]"
            style={{ fontSize: lang === 'ja' ? 'clamp(1.8rem, 4.6vw, 3.85rem)' : 'clamp(2.2rem, 4.6vw, 3.85rem)' }}
          >
            {t('Monitoreo Sísmico en Tiempo Real para México')}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-zinc-100 max-w-2xl leading-relaxed font-normal drop-shadow-[0_1px_12px_rgba(0,0,0,0.75)]">
            {withBold(
              t(
                'SismosMex es una plataforma web pública que integra el flujo continuo de estaciones ciudadanas **Raspberry Shake** con los reportes oficiales del **Servicio Sismológico Nacional (SSN)**.'
              ),
              'text-white font-bold'
            )}
          </p>
        </div>

        {/* Botón CTA anclado en la base central */}
        <div className="relative z-10 pt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <a
            id="hero-open-monitor-btn"
            href="https://m.sismosmex.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 min-h-[48px] rounded-full bg-white hover:bg-zinc-200 text-black font-bold text-sm transition-colors duration-150 shadow-xl w-full sm:w-auto whitespace-nowrap"
          >
            <span>{t('Abrir Monitor Sísmico')}</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <a
            href="/red-de-estaciones"
            onClick={(e) => handleRouteClick(e, '/red-de-estaciones')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full border border-zinc-600 hover:border-white bg-black/75 hover:bg-zinc-900 text-zinc-100 hover:text-white font-medium text-sm transition-colors duration-150 backdrop-blur-md w-full sm:w-auto whitespace-nowrap"
          >
            <span>{t('Información de la Red')}</span>
            <ChevronRight className="w-4 h-4 text-zinc-300" />
          </a>
        </div>
      </section>

      {/* TIRA DE TELEMETRÍA Y ALCANCE */}
      <section aria-label={t('Resumen operativo de la red')}>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 dark:divide-zinc-800 transition-colors">
          <div className="p-5 sm:p-6 space-y-1">
            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{t('Transmisión')}</div>
            <div className="text-lg font-bold text-zinc-950 dark:text-white tabular-nums">{t('Tiempo Real')}</div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">{t('Protocolo SeedLink · Latencia < 200 ms')}</div>
          </div>

          <div className="p-5 sm:p-6 space-y-1">
            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{t('Arquitectura')}</div>
            <div className="text-lg font-bold text-zinc-950 dark:text-white tabular-nums">{t('2 Redes Integradas')}</div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">{t('Raspberry Shake + SSN UNAM')}</div>
          </div>

          <div className="p-5 sm:p-6 space-y-1">
            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{t('Intensidad')}</div>
            <div className="text-lg font-bold text-zinc-950 dark:text-white tabular-nums">{t('Escala MMI (I–X)')}</div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">{t('Estimación instrumental preliminar')}</div>
          </div>

          <div className="p-5 sm:p-6 space-y-1">
            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{t('Disponibilidad')}</div>
            <div className="text-lg font-bold text-zinc-950 dark:text-white tabular-nums">{t('Acceso Libre')}</div>
            <div className="text-xs text-zinc-600 dark:text-zinc-400">{t('Consulta pública gratuita en línea')}</div>
          </div>
        </div>
      </section>

      <UpdatesSection onRouteClick={handleRouteClick} />

      {/* SECCIÓN 01: EXPLORADOR INTERACTIVO DE CAPACIDADES Y PROPÓSITO */}
      <section id="sobre-el-proyecto" className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-200 dark:border-zinc-900 pb-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{t('01. Plataforma y capacidades')}</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white tracking-tight text-balance">
              {t('Propósito y funcionalidades del monitor web')}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
            {t('Visualización continua de telemetría sísmica instrumental sin restricciones de acceso ni suscripciones.')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {CAPABILITY_TABS.map((tab) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-colors duration-150 cursor-pointer flex items-start justify-between gap-3 ${
                    isSelected
                      ? 'bg-zinc-950 border-zinc-950 text-white dark:bg-zinc-900 dark:border-white/60 dark:text-white shadow-sm'
                      : 'bg-zinc-50 border-zinc-200 hover:border-zinc-400 text-zinc-700 hover:text-zinc-950 dark:bg-zinc-950 dark:border-zinc-800 dark:hover:border-zinc-600 dark:text-zinc-300 dark:hover:text-white'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                      <span
                        className={
                          isSelected
                            ? 'text-white font-bold'
                            : 'text-zinc-500 dark:text-zinc-500'
                        }
                      >
                        {tab.index}
                      </span>
                      <span
                        className={
                          isSelected
                            ? 'text-zinc-300'
                            : 'text-zinc-600 dark:text-zinc-400'
                        }
                      >
                        {t(tab.category)}
                      </span>
                    </div>
                    <div
                      className={`text-base font-bold ${
                        isSelected ? 'text-white' : 'text-zinc-950 dark:text-white'
                      }`}
                    >
                      {t(tab.title)}
                    </div>
                    <p
                      className={`text-xs leading-relaxed ${
                        isSelected ? 'text-zinc-300 dark:text-zinc-400' : 'text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      {t(tab.summary)}
                    </p>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 mt-1 shrink-0 transition-transform ${
                      isSelected ? 'text-white translate-x-0.5' : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-900 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900 flex items-center justify-center text-zinc-950 dark:text-white shrink-0">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      {activeTab.index} {t(activeTab.category)}
                    </div>
                    <h3 className="text-xl font-bold text-zinc-950 dark:text-white tracking-tight">
                      {t(activeTab.title)}
                    </h3>
                  </div>
                </div>
                <span className="text-xs font-mono text-zinc-500 hidden sm:inline">
                  m.sismosmex.com
                </span>
              </div>

              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {t(activeTab.details)}
              </p>

              <div className="divide-y divide-zinc-200 dark:divide-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-black/60">
                {activeTab.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="px-4 py-3 flex items-center justify-between gap-4 text-xs"
                  >
                    <span className="text-zinc-600 dark:text-zinc-400 font-mono">{t(metric.label)}</span>
                    <span className="text-zinc-950 dark:text-white font-mono font-bold tabular-nums text-right">
                      {t(metric.value)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-900 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-zinc-600 dark:text-zinc-400">
                {t('Visualiza esta función directamente en el visor público.')}
              </span>
              <a
                href="https://m.sismosmex.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-950 dark:text-white hover:underline whitespace-nowrap"
              >
                <span>{t('Abrir Monitor en Vivo')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* 3 pilares de propósito de SismosMex */}
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-zinc-800 transition-colors">
          <div className="p-6 space-y-2.5">
            <div className="w-8 h-8 rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 flex items-center justify-center text-zinc-950 dark:text-white">
              <Radio className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-zinc-950 dark:text-white text-base">{t('Transmisión Continua')}</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t('Recepción constante de señales geofónicas y acelerométricas para la identificación de perturbaciones telúricas en el momento de su ocurrencia.')}
            </p>
          </div>

          <div className="p-6 space-y-2.5">
            <div className="w-8 h-8 rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 flex items-center justify-center text-zinc-950 dark:text-white">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-zinc-950 dark:text-white text-base">{t('Integración de Fuentes')}</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t('Combinación de registros de sismología comunitaria con reportes consolidados del Servicio Sismológico Nacional para verificar coordenadas y profundidad.')}
            </p>
          </div>

          <div className="p-6 space-y-2.5">
            <div className="w-8 h-8 rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 flex items-center justify-center text-zinc-950 dark:text-white">
              <Wifi className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-zinc-950 dark:text-white text-base">{t('Información Libre')}</h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t('Plataforma pública sin costo ni restricciones de acceso para facilitar la consulta técnica y ciudadana sobre la sismicidad en el país.')}
            </p>
          </div>
        </div>
      </section>

      {/* SECCIÓN 02: RED DE ESTACIONES Y FUENTES DE DATOS */}
      <section id="red-de-estaciones" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-200 dark:border-zinc-900 pb-5">
          <div className="space-y-1.5">
            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{t('02. Infraestructura instrumental')}</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white tracking-tight">
              {t('Red de Estaciones y Fuentes de Datos')}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-md leading-relaxed">
            {t('Estructura técnica de los sensores ciudadanos y redes geofísicas que alimentan la plataforma SismosMex.')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-colors">
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 flex items-center justify-center shrink-0">
                  <Cpu className="w-4 h-4 text-zinc-950 dark:text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-950 dark:text-white text-lg">{t('Red Raspberry Shake')}</h3>
                  <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    {t('Sismología Ciudadana · Instrumental IoT')}
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {t('Estaciones sismológicas compactas equipadas con geófonos de velocidad vertical (4.5 Hz) y acelerómetros triaxiales. Operadas por ciudadanos, escuelas e investigadores en territorio mexicano.')}
              </p>
            </div>

            <div className="space-y-2.5 pt-5 border-t border-zinc-200 dark:border-zinc-900 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-zinc-950 dark:text-white mt-0.5 shrink-0" />
                <span>{t('Transmisión en tiempo real con latencia mínima de llegada de onda.')}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-zinc-950 dark:text-white mt-0.5 shrink-0" />
                <span>{t('Detección local del movimiento del suelo y aceleración pico.')}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-zinc-950 dark:text-white mt-0.5 shrink-0" />
                <span>{t('Integración de telemetría a través de protocolos abiertos.')}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-6 sm:p-8 flex flex-col justify-between space-y-6 transition-colors">
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4 text-zinc-950 dark:text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-zinc-950 dark:text-white text-lg">
                    {t('Servicio Sismológico Nacional (SSN)')}
                  </h3>
                  <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    {t('Red Sísmica Oficial de México · UNAM')}
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {t('Red sismológica institucional a cargo del Instituto de Geofísica de la Universidad Nacional Autónoma de México. Aporta los parámetros científicos oficiales de cada evento registrado.')}
              </p>
            </div>

            <div className="space-y-2.5 pt-5 border-t border-zinc-200 dark:border-zinc-900 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-zinc-950 dark:text-white mt-0.5 shrink-0" />
                <span>{t('Validación formal de magnitud (Magnitud de Momento y Magnitud Local).')}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-zinc-950 dark:text-white mt-0.5 shrink-0" />
                <span>{t('Determinación precisa de profundidad hipocentral y coordenadas epicentrales.')}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-zinc-950 dark:text-white mt-0.5 shrink-0" />
                <span>{t('Catálogo sísmico nacional histórico y contemporáneo.')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 03: ECOSISTEMA (enlaces con rutas propias) Y AVISO INSTITUCIONAL */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <a
            href="/creditos"
            onClick={(e) => handleRouteClick(e, '/creditos')}
            className="p-6 sm:p-7 rounded-2xl border border-zinc-200 hover:border-zinc-400 bg-zinc-50 hover:bg-zinc-100/80 dark:border-zinc-800 dark:hover:border-zinc-500 dark:bg-zinc-950 dark:hover:bg-zinc-900/70 text-left transition-colors duration-150 cursor-pointer group space-y-2 block"
          >
            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{t('Sección Oficial · /creditos')}</div>
            <div className="text-lg font-bold text-zinc-950 dark:text-white flex items-center justify-between gap-4">
              <span>{t('Créditos del Proyecto')}</span>
              <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 dark:text-zinc-500 dark:group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0" />
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t('Consulta las tecnologías, redes instrumentales y fuentes científicas que respaldan SismosMex.')}
            </p>
          </a>

          <a
            href="/colaboradores"
            onClick={(e) => handleRouteClick(e, '/colaboradores')}
            className="p-6 sm:p-7 rounded-2xl border border-zinc-200 hover:border-zinc-400 bg-zinc-50 hover:bg-zinc-100/80 dark:border-zinc-800 dark:hover:border-zinc-500 dark:bg-zinc-950 dark:hover:bg-zinc-900/70 text-left transition-colors duration-150 cursor-pointer group space-y-2 block"
          >
            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{t('Sección Oficial · /colaboradores')}</div>
            <div className="text-lg font-bold text-zinc-950 dark:text-white flex items-center justify-between gap-4">
              <span>{t('Red de Colaboradores')}</span>
              <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 dark:text-zinc-500 dark:group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0" />
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t('Conoce al equipo de desarrollo, aliados estratégicos y difusores del monitor sísmico.')}
            </p>
          </a>
        </div>

        {/* Aviso Institucional */}
        <div
          id="aviso-formal"
          className="p-6 sm:p-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex flex-col sm:flex-row sm:items-start gap-4 transition-colors"
        >
          <div className="w-9 h-9 rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 flex items-center justify-center text-zinc-950 dark:text-white shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wide">
              {t('Aviso Institucional')}
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {withBold(
                t(
                  'SismosMex es una herramienta de divulgación, investigación y monitoreo técnico instrumental independiente. **No constituye un sistema de alertamiento sísmico anticipado gubernamental** (como SASMEX). Ante la ocurrencia de cualquier sismo, siga siempre los protocolos de Protección Civil de su localidad y atienda las instrucciones de las autoridades oficiales correspondientes.'
                ),
                'text-zinc-950 dark:text-white font-bold'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* PRE-FOOTER CONVERSION BANNER */}
      <section
        id="acceso-monitor"
        className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-8 sm:p-14 text-center transition-colors"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 surface-dot-matrix opacity-60 dark:opacity-35 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-white/80 dark:from-black/80 dark:via-transparent dark:to-black/80 pointer-events-none"
        />

        <div className="relative z-10 max-w-xl mx-auto space-y-4">
          <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            {t('Dualghost-Projects · Acceso directo en vivo')}
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white tracking-tight text-balance">
            {t('Ingresar al Monitor Sísmico SismosMex')}
          </h2>

          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {t('Consulte la actividad sísmica en tiempo real desde cualquier navegador a través del portal oficial.')}
          </p>

          <div className="pt-2 flex flex-col items-center gap-3">
            <a
              id="cta-open-monitor-bottom"
              href="https://m.sismosmex.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 min-h-[46px] rounded-full bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-black font-bold text-sm transition-colors duration-150 shadow-md w-full sm:w-auto whitespace-nowrap"
            >
              <span>{t('Abrir Monitor')}</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <span className="text-xs font-mono text-zinc-500">
              {t('URL oficial: https://m.sismosmex.com/')}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
