import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Activity, FolderGit2, ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n';

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  url: string;
  status?: string;
  tag?: string;
}

interface ProjectsModalProps {
  isOpen: boolean;
  onClose: () => void;
  collaboratorName: string;
  projects: ProjectItem[];
}

export const ProjectsModal: React.FC<ProjectsModalProps> = ({
  isOpen,
  onClose,
  collaboratorName,
  projects
}) => {
  const { lang, t } = useLang();

  useEffect(() => {
    if (isOpen) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="projects-modal-backdrop"
          className="fixed inset-0 z-50 bg-black/45 dark:bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl p-5 sm:p-7 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-900 pb-4 gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white flex items-center justify-center shrink-0">
                  <FolderGit2 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-zinc-950 dark:text-white tracking-tight truncate">
                    {lang === 'ja' ? `${collaboratorName} のプロジェクト` : `Proyectos de ${collaboratorName}`}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 truncate">
                    {t('Iniciativas y plataformas asociadas')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full border border-zinc-200 hover:border-zinc-400 bg-zinc-50 hover:bg-zinc-100 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:hover:border-zinc-500 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-400 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                aria-label={t('Cerrar ventana')}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-zinc-200 dark:divide-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50 dark:bg-black/60">
              {projects.map((project) => (
                <div key={project.id} className="p-4 sm:p-5 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white border border-zinc-200 text-zinc-900 dark:bg-zinc-900 dark:border-zinc-800 dark:text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Activity className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <h4 className="font-bold text-zinc-950 dark:text-white text-sm">
                          {t(project.name)}
                        </h4>
                        {project.tag && (
                          <span className="text-xs text-zinc-500">· {t(project.tag)}</span>
                        )}
                      </div>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {t(project.description)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pl-11">
                    <span className="text-xs font-mono text-zinc-500">
                      {t(project.status || 'Activo')}
                    </span>

                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-full bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-black text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{t('Abrir enlace')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-zinc-500">
              <span>SismosMex · Dualghost-Projects</span>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 min-h-[38px] rounded-full border border-zinc-200 hover:border-zinc-400 bg-zinc-50 hover:bg-zinc-100 text-zinc-700 hover:text-zinc-950 dark:border-zinc-800 dark:hover:border-zinc-500 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-300 dark:hover:text-white transition-colors cursor-pointer text-xs font-medium"
              >
                {t('Cerrar')}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
