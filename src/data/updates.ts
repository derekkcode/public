/** Notas de actualización del monitor. Para agregar una, ponla al inicio y su japonés en src/i18n/ja.ts */
export interface UpdateNote {
  date: string; // AAAA-MM-DD
  title: string;
  description: string;
  /** Lista larga de cambios, plegada */
  changes?: string[];
}

export const FEATURED_UPDATE = {
  date: '2026-12-21',
  title: 'Sismos profundos: primero la onda P, después la S',
  description:
    'Cuando un sismo nace muy abajo, sus ondas tardan en llegar a la superficie. Ahora el monitor lo muestra tal como pasa.',
  points: [
    'Primero aparece la onda P, la más rápida.',
    'Un anillo se llena mientras la onda S va subiendo. Cuando se completa, la onda S sale a la superficie.',
    'La tarjeta avisa que la intensidad todavía es desconocida.'
  ],
  video: {
    es: { src: '/videos/sismos-profundos-es.mp4', poster: '/videos/sismos-profundos-es.jpg' },
    ja: { src: '/videos/sismos-profundos-ja.mp4', poster: '/videos/sismos-profundos-ja.jpg' }
  }
};

export const PREVIOUS_UPDATES: UpdateNote[] = [
  {
    date: '2026-12-20',
    title: 'Mensajes informativos y varias simulaciones',
    description:
      'Los avisos del monitor salen debajo del reloj y los lee el narrador. También se pueden ver varias simulaciones a la vez.'
  },
  {
    date: '2026-12-19',
    title: 'Sismos fuertes de todo el mundo',
    description:
      'El mapa muestra los sismos de magnitud 7 o más en cualquier país, la cámara sigue mejor a las ondas y los sismos cancelados quedan en gris.'
  },
  {
    date: '2026-12-19',
    title: 'Japonés más natural',
    description: 'Términos como los de los avisos japoneses y una voz nueva para el narrador.'
  },
  {
    date: '2026-12-13',
    title: 'Varios sismos al mismo tiempo',
    description:
      'Cada sismo tiene sus propias ondas y su propia tarjeta. También hay más estaciones de Centroamérica.'
  },
  {
    date: '2026-12-08',
    title: 'Versión 1.1: vigilancia de tsunamis y panel nuevo',
    description:
      'Costas coloreadas con los boletines oficiales, un motor de detección nuevo y otro diseño para el panel lateral.',
    changes: [
      'Nueva vigilancia de tsunamis con los boletines oficiales del Centro de Alerta de Tsunamis de la Marina (México) y del PTWC (Pacífico y Caribe): costas coloreadas según la altura de las olas y hora de llegada a cada estado.',
      'Nuevo motor de detección: compara las estaciones que registraron el sismo con las que debieron registrarlo, para evitar falsas detecciones.',
      'La llegada de la onda P se mide con mayor precisión, para un epicentro más exacto.',
      'Los sismos lejanos de otros países ya no se confunden con sismos locales.',
      'Nueva animación mientras se estima el epicentro: círculos amarillos que parpadean antes de confirmarse el sismo.',
      'Nuevo diseño del panel lateral: sismo en curso, sacudida detectada, último sismo e historial.',
      'Nueva fuente Ubuntu y ajustes para cambiar el tamaño de la interfaz y del texto.'
    ]
  }
];
