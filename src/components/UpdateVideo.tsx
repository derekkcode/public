import React, { useState } from 'react';
import type { UpdateVideoInfo, VideoLang } from '../data/updates';
import { useLang } from '../i18n';

const NAMES: Record<VideoLang, string> = { es: 'Español', en: 'English', ja: '日本語' };

/** Video de una actualización, con botones para escoger el idioma de la narración */
export const UpdateVideo: React.FC<{ video: UpdateVideoInfo }> = ({ video }) => {
  const { lang, t } = useLang();
  const [chosen, setChosen] = useState<VideoLang | null>(null);

  // Sin elegir nada: el idioma de la página o, si no hay video en ese idioma, inglés.
  // La página no está en inglés, así que a quien usa el navegador en inglés también se le ofrece ese
  const prefersEnglish = lang === 'es' && navigator.language?.toLowerCase().startsWith('en');
  const wanted = [prefersEnglish ? 'en' : lang, lang, 'en'].find((l) => video.langs.includes(l as VideoLang));
  const active = chosen ?? (wanted as VideoLang | undefined) ?? video.langs[0];
  const base = `${video.path}-${active}`;

  return (
    <div className="w-full bg-black">
      {/* key: al cambiar de idioma se carga el otro video */}
      <video
        key={base}
        controls
        playsInline
        preload="none"
        poster={`${base}.jpg`}
        width={1920}
        height={1080}
        lang={active}
        aria-label={t(video.label)}
        className="w-full h-auto aspect-video"
      >
        <source src={`${base}.mp4`} type="video/mp4" />
      </video>

      <div role="group" aria-label={t('Idioma del video')} className="flex items-center gap-2 px-4 py-3">
        <span aria-hidden="true" className="text-xs text-zinc-400 mr-1">
          {t('Idioma del video')}
        </span>
        {video.langs.map((l) => (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={l === active}
            onClick={() => setChosen(l)}
            className={`px-3.5 min-h-[36px] rounded-full border text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${
              l === active
                ? 'border-white bg-white text-black'
                : 'border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-zinc-400 hover:text-white'
            }`}
          >
            {NAMES[l]}
          </button>
        ))}
      </div>
    </div>
  );
};
