import React, { useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Code2,
  ChevronRight,
  FolderGit2,
  Youtube,
  Video
} from 'lucide-react';
import { ProjectsModal, ProjectItem } from '../components/ProjectsModal';
import { useLang } from '../i18n';
import type { AppRoute } from '../App';

interface CollaboratorBanner {
  id: string;
  name: string;
  handle?: string;
  cardType: 'desarrollador' | 'aliado' | 'colaborador' | 'Partner' | string;
  badgeLabel: string;
  description: string;
  avatarText: string;
  avatarImage?: string;
  highlight?: boolean;
  projects?: ProjectItem[];
  youtubeUrl?: string;
  tiktokUrl?: string;
  xUrl?: string;
}

const COLLABORATORS_DATA: CollaboratorBanner[] = [
  {
    id: 'derek-a',
    name: 'Derek A.',
    handle: 'Derekcoode',
    cardType: 'desarrollador',
    badgeLabel: 'Desarrollador Principal',
    description: 'Desarrollador principal de SismosMex y creador de la arquitectura técnica del sistema Dualghost-Projects.',
    avatarText: 'DA',
    avatarImage: '/yo.jpg',
    highlight: true,
    projects: [
      {
        id: 'sismosmex-monitor',
        name: 'SismosMex Monitor',
        description: 'Plataforma sismológica web en tiempo real para México.',
        url: 'https://m.sismosmex.com/',
        status: 'En Producción',
        tag: 'Dualghost-Projects'
      }
    ]
  },
  {
    id: 'adrian-h',
    name: 'Adrian H.',
    handle: 'SismosMP',
    cardType: 'Partner',
    badgeLabel: 'Partner',
    description: 'Partner y apoyo en el monitor sísmico.',
    avatarText: 'AH',
    avatarImage: '/adri.jpeg?v=2',
    projects: [
      {
        id: 'sismos-mp-app',
        name: 'SismosMP',
        description: 'Receptor sismico.',
        url: 'https://sismosmp.app',
        status: 'Activo',
        tag: 'Red Aliada'
      },
      {
        id: 'sismos-mp-wa-group',
        name: 'SismosMP grupo de WhatsApp',
        description: 'Grupo de WhatsApp publico.',
        url: 'https://chat.whatsapp.com/Ky7EbJvQWpR8q6GwAEcKp5',
        status: 'Activo',
        tag: 'Red Aliada'
      },
      {
        id: 'sismos-mp-difusion',
        name: 'SMP GRUPO DE DIFUSIÓN OFICIAL',
        description: 'Grupo de WhatsApp publico.',
        url: 'https://chat.whatsapp.com/FaM5Pf38cG80i7e2fpc7FA',
        status: 'Activo',
        tag: 'Red Aliada'
      }
    ]
  },
  {
    id: 'mau',
    name: 'Mau',
    handle: 'QuakeCheckMX',
    cardType: 'colaborador',
    badgeLabel: 'COLABORADOR',
    description: 'promocionador de nuestro proyecto.',
    avatarText: 'M',
    avatarImage: '/conejito.jpg',
    youtubeUrl: 'https://www.youtube.com/@QuakeCheckMX/'
  },
  {
    id: 'mateo-j',
    name: 'Mateo J.',
    handle: 'mateo_jimenez4276',
    cardType: 'colaborador',
    badgeLabel: 'COLABORADOR',
    description: 'Promocionador de nuestro proyecto.',
    avatarText: 'MJ',
    avatarImage: '/mateo.jpeg',
    tiktokUrl: 'https://www.tiktok.com/@mateo_jimenez4276?_r=1&_t=ZS-99sVQzT3Dz2'
  },
  {
    id: 'yuto',
    name: 'ゆーと',
    handle: 'm4qk9_yuchan',
    cardType: 'colaborador',
    badgeLabel: 'COLABORADOR',
    description: 'Colaborador en traducción del monitor y página principal en japonés.',
    avatarText: 'ゆ',
    avatarImage: '/yuto.jpg',
    xUrl: 'https://x.com/m4qk9_yuchan'
  }
];

interface CollaboratorsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const CollaboratorsPage: React.FC<CollaboratorsPageProps> = ({ onNavigate }) => {
  const { lang, t } = useLang();
  const [activeProjectsModal, setActiveProjectsModal] = useState<{
    isOpen: boolean;
    name: string;
    projects: ProjectItem[];
  }>({
    isOpen: false,
    name: '',
    projects: []
  });

  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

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

  const handleOpenProjects = (name: string, projects?: ProjectItem[]) => {
    if (!projects || projects.length === 0) return;
    setActiveProjectsModal({
      isOpen: true,
      name,
      projects
    });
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
          SismosMex · /colaboradores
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
            {t('Equipo y red de apoyo · Dualghost-Projects')}
          </div>
          <h1
            className="font-bold text-zinc-950 dark:text-white tracking-tight text-balance leading-tight"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 3rem)' }}
          >
            {t('Colaboradores de SismosMex')}
          </h1>
          <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl">
            {t('Equipo de desarrollo, alianzas estratégicas, soporte técnico y difusión para la plataforma de monitoreo sísmico.')}
          </p>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-900 pb-3">
          <h2 className="text-sm font-bold text-zinc-800 dark:text-zinc-300">
            {t('Integrantes del proyecto')}
          </h2>
          <span className="text-xs font-mono text-zinc-500 tabular-nums">
            {COLLABORATORS_DATA.length}{lang === 'ja' ? '名' : ' perfiles activos'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5">
          {COLLABORATORS_DATA.map((collab) => {
            const isDeveloper = collab.cardType === 'desarrollador';
            const showImage = Boolean(collab.avatarImage && !failedAvatars[collab.id]);

            return (
              <article
                key={collab.id}
                id={`collaborator-card-${collab.id}`}
                className={`relative overflow-hidden rounded-2xl border p-5 sm:p-7 transition-colors duration-150 ${
                  isDeveloper
                    ? 'border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950'
                    : 'border-zinc-200 bg-zinc-50 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6">
                  <div className="flex items-start gap-4 sm:gap-5 min-w-0">
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border flex items-center justify-center font-mono font-bold text-lg shrink-0 overflow-hidden ${
                        isDeveloper
                          ? 'bg-white border-zinc-300 text-zinc-950 dark:bg-zinc-900 dark:border-zinc-600 dark:text-white'
                          : 'bg-white border-zinc-200 text-zinc-700 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300'
                      }`}
                    >
                      {showImage ? (
                        <img
                          src={collab.avatarImage}
                          alt={collab.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                          loading="lazy"
                          onError={() =>
                            setFailedAvatars((prev) => ({ ...prev, [collab.id]: true }))
                          }
                        />
                      ) : isDeveloper ? (
                        <Code2 className="w-6 h-6 text-zinc-950 dark:text-white" />
                      ) : (
                        collab.avatarText
                      )}
                    </div>

                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight truncate">
                          {collab.name}
                        </h3>
                        {collab.handle && (
                          <span className="text-xs sm:text-sm font-mono text-zinc-500 dark:text-zinc-400 truncate">
                            @{collab.handle.replace(/^@/, '')}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        <span
                          className={
                            isDeveloper
                              ? 'text-zinc-950 dark:text-white font-bold'
                              : 'text-zinc-700 dark:text-zinc-300'
                          }
                        >
                          {t(collab.badgeLabel)}
                        </span>
                        {isDeveloper && (
                          <>
                            <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">·</span>
                            <span>{t('Core Team')}</span>
                          </>
                        )}
                        <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">·</span>
                        <span className="text-zinc-500">{t('Red SismosMex')}</span>
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 max-w-2xl leading-relaxed pt-1">
                        {t(collab.description)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0 w-full md:w-auto">
                    {collab.projects && collab.projects.length > 0 && (
                      <button
                        type="button"
                        id={`btn-projects-${collab.id}`}
                        onClick={() => handleOpenProjects(collab.name, collab.projects)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full border border-zinc-300 hover:border-zinc-950 bg-white hover:bg-zinc-100 text-zinc-950 dark:border-zinc-700 dark:hover:border-white dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-white font-medium text-xs transition-colors cursor-pointer whitespace-nowrap w-full sm:w-auto group"
                      >
                        <FolderGit2 className="w-4 h-4 text-zinc-600 group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-white" />
                        <span>{t('Ver proyectos')}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    )}

                    {collab.youtubeUrl && (
                      <a
                        id={`btn-yt-${collab.id}`}
                        href={collab.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full border border-red-200 hover:border-red-400 bg-red-50 hover:bg-red-100 text-red-700 hover:text-red-900 dark:border-red-900/60 dark:hover:border-red-500 dark:bg-red-950/35 dark:hover:bg-red-950/60 dark:text-red-200 dark:hover:text-white font-medium text-xs transition-colors whitespace-nowrap w-full sm:w-auto cursor-pointer"
                      >
                        <Youtube className="w-4 h-4 text-red-600 dark:text-red-500" />
                        <span>{t('Canal de YouTube')}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-red-500 dark:text-red-400/80" />
                      </a>
                    )}

                    {collab.tiktokUrl && (
                      <a
                        id={`btn-tiktok-${collab.id}`}
                        href={collab.tiktokUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full border border-zinc-300 hover:border-zinc-950 bg-white hover:bg-zinc-100 text-zinc-900 hover:text-black dark:border-zinc-700 dark:hover:border-white dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-100 dark:hover:text-white font-medium text-xs transition-colors whitespace-nowrap w-full sm:w-auto cursor-pointer"
                      >
                        <Video className="w-4 h-4 text-zinc-950 dark:text-white" />
                        <span>TikTok</span>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                      </a>
                    )}

                    {collab.xUrl && (
                      <a
                        id={`btn-x-${collab.id}`}
                        href={collab.xUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full border border-zinc-300 hover:border-zinc-950 bg-white hover:bg-zinc-100 text-zinc-900 hover:text-black dark:border-zinc-700 dark:hover:border-white dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-100 dark:hover:text-white font-medium text-xs transition-colors whitespace-nowrap w-full sm:w-auto cursor-pointer"
                      >
                        <span>X (Twitter)</span>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                      </a>
                    )}

                    {isDeveloper && (
                      <a
                        href="https://m.sismosmex.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-black font-bold text-xs transition-colors whitespace-nowrap w-full sm:w-auto"
                      >
                        <span>SismosMex</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-5 p-6 sm:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 transition-colors">
        <div className="space-y-1">
          <div className="text-base font-bold text-zinc-950 dark:text-white">
            {t('Visualiza la red en tiempo real')}
          </div>
          <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            {t('Accede directamente al monitor sísmico público interactivo.')}
          </div>
        </div>
        <a
          href="https://m.sismosmex.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded-full bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-black font-bold text-xs transition-colors whitespace-nowrap w-full sm:w-auto shrink-0"
        >
          <span>{t('Abrir Monitor')}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>

      <ProjectsModal
        isOpen={activeProjectsModal.isOpen}
        onClose={() => setActiveProjectsModal((prev) => ({ ...prev, isOpen: false }))}
        collaboratorName={activeProjectsModal.name}
        projects={activeProjectsModal.projects}
      />
    </div>
  );
};
