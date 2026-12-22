import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { JA } from './ja';
import { JA_UPDATES } from './ja-novedades';

export type Lang = 'es' | 'ja';

const DICTIONARY: Record<string, string> = { ...JA, ...JA_UPDATES };
const STORAGE_KEY = 'sismosmex_web_lang';

// Orden: enlace con ?lang=ja, lo que la persona eligió antes y el idioma del navegador
function getInitialLang(): Lang {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (fromUrl === 'ja' || fromUrl === 'es') {
      localStorage.setItem(STORAGE_KEY, fromUrl);
      return fromUrl;
    }
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ja' || saved === 'es') return saved;
  } catch {
    // Sin almacenamiento: se usa el idioma del navegador
  }
  return navigator.language?.toLowerCase().startsWith('ja') ? 'ja' : 'es';
}

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Recibe el texto en español y lo devuelve en el idioma activo */
  t: (es: string) => string;
}

const LangContext = createContext<LangContextValue>({ lang: 'es', setLang: () => {}, t: (es) => es });

export const LangProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  const setLang = useCallback((next: Lang) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Sin almacenamiento: el cambio dura esta visita
    }
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url);
    }
    setLangState(next);
  }, []);

  const t = useCallback((es: string) => (lang === 'ja' ? DICTIONARY[es] ?? es : es), [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        'content',
        t('Dualghost-Projects: monitoreo sísmico público en tiempo real con la red de estaciones Raspberry Shake y SSN.')
      );
  }, [lang, t]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
};

export const useLang = () => useContext(LangContext);

/** Fecha AAAA-MM-DD escrita en el idioma activo */
export const formatDate = (date: string, lang: Lang) =>
  new Date(`${date}T12:00:00`).toLocaleDateString(lang === 'ja' ? 'ja-JP' : 'es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

/** Convierte las partes entre **asteriscos** en texto resaltado */
export function withBold(text: string, className: string): React.ReactNode[] {
  return text.split('**').map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className={className}>
        {part}
      </strong>
    ) : (
      <React.Fragment key={index}>{part}</React.Fragment>
    )
  );
}
