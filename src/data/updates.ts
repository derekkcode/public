/**
 * Novedades del monitor, de la más reciente a la más antigua.
 * La más nueva es FEATURED_UPDATE; al llegar otra, pasa al inicio de UPDATES. Su japonés va en src/i18n/ja-novedades.ts.
 * Las versiones con número llevan el mismo texto que el aviso de actualizaciones del monitor.
 */
export type VideoLang = 'es' | 'en' | 'ja';

export interface UpdateVideoInfo {
  /** Sin idioma ni extensión: /videos/nombre lee nombre-es.mp4 y su portada nombre-es.jpg */
  path: string;
  /** Idiomas de la narración */
  langs: VideoLang[];
  /** Descripción para lectores de pantalla */
  label: string;
}

export interface UpdateNote {
  /** AAAA-MM-DD; sin fecha en las versiones anteriores al registro de cambios */
  date?: string;
  version?: string;
  title: string;
  /** Resumen para la página principal */
  description?: string;
  changes: string[];
  video?: UpdateVideoInfo;
}

export const FEATURED_UPDATE = {
  date: '2026-12-23',
  title: 'Nuevo diseño de mapa y menos avisos por ruido',
  description:
    'El mapa muestra el relieve del fondo del mar y los distritos de cada estado. Y con la opción nueva "Ignorar sacudidas sin reportes", las alertas se reservan para eventos reales.',
  points: [
    'Los estados van con línea gruesa y los distritos con línea delgada.',
    'Si prefieres el mapa anterior, activa "Mapa clásico" en Ajustes.',
    '"Ignorar sacudidas sin reportes" viene activada por defecto y se puede apagar en Ajustes.',
    'Si una estación se sacude sin reporte sísmico, el panel no se abre solo, el mapa no se mueve y el narrador no habla.',
    'El punto de esa estación sí cambia de color en el mapa.',
    'Cuando hay un sismo, el monitor avisa como siempre.'
  ],
  video: {
    path: '/videos/nuevo-mapa',
    langs: ['es', 'ja'],
    label: 'Video: el nuevo diseño de mapa y la opción "Ignorar sacudidas sin reportes"'
  } as UpdateVideoInfo
};

export const UPDATES: UpdateNote[] = [
  {
    date: '2026-12-22',
    title: 'Nueva vista para teléfono y ajustes nuevos',
    description:
      'En el teléfono, el mapa es más grande y las tarjetas van en dos columnas. Los ajustes también son nuevos, en el teléfono y en la computadora.',
    changes: [
      'Desliza el panel hacia arriba para ver más. Toca la pestaña y vuelve a bajar.',
      'Cuando hay un sismo, la pestaña Tiempo Real se abre sola.',
      'La leyenda de colores se abre con un botón y ya no tapa el mapa.',
      'La velocidad del narrador ya funciona con todas las voces.',
      'La guía "Cómo usar el monitor" explica cada parte de la pantalla.',
      'Desde el monitor puedes unirte a la comunidad en Discord y WhatsApp.'
    ],
    video: {
      path: '/videos/vista-telefono',
      langs: ['es', 'en', 'ja'],
      label: 'Video: la nueva vista para teléfono y los ajustes nuevos'
    }
  },
  {
    date: '2026-12-21',
    title: 'Sismos profundos: primero la onda P, después la S',
    description:
      'Cuando un sismo nace muy abajo, sus ondas tardan en llegar a la superficie. Ahora el monitor lo muestra tal como pasa.',
    changes: [
      'Primero aparece la onda P, la más rápida.',
      'Un anillo se llena mientras la onda S va subiendo. Cuando se completa, la onda S sale a la superficie.',
      'La tarjeta avisa que la intensidad todavía es desconocida.'
    ],
    video: {
      path: '/videos/sismos-profundos',
      langs: ['es', 'ja'],
      label: 'Video: así se ven ahora los sismos profundos en el monitor'
    }
  },
  {
    date: '2026-12-20',
    title: 'Mensajes informativos y varias simulaciones',
    description:
      'Los avisos del monitor salen debajo del reloj y los lee el narrador. También se pueden ver varias simulaciones a la vez.',
    changes: [
      'Un recuadro de color debajo del reloj muestra los avisos del monitor, y el narrador los lee en el idioma elegido.',
      'Hasta 5 simulaciones a la vez, cada una con su tarjeta y sus ondas.',
      'Cuando hay una versión nueva, el monitor avisa y se actualiza solo.'
    ]
  },
  {
    date: '2026-12-19',
    title: 'Sismos fuertes de todo el mundo',
    description:
      'El mapa muestra los sismos de magnitud 7 o más en cualquier país, la cámara sigue mejor a las ondas y los sismos cancelados quedan en gris.',
    changes: [
      'Los sismos de magnitud 7 o más de cualquier país se muestran en un mapa del mundo y el narrador los anuncia.',
      'La cámara se acerca a donde hay actividad y, al declararse el sismo, se aleja hasta mostrar toda la zona donde se siente.',
      'Un sismo cancelado queda en gris con el aviso "Este sismo ha sido cancelado." y el narrador lo dice.'
    ]
  },
  {
    date: '2026-12-19',
    title: 'Japonés más natural',
    description:
      'Términos como los de los avisos japoneses y una voz nueva para el narrador.',
    changes: [
      'La escala Shindo se escribe con 弱 y 強 (5弱, 5強), como en los avisos japoneses.',
      'Con el monitor en japonés, los lugares también se escriben en japonés.',
      'La narración en japonés siempre dice el Shindo y tiene una voz nueva.'
    ]
  },
  {
    date: '2026-12-18',
    title: 'Monitor más ligero y estable',
    description:
      'Cada página abierta usa mucho menos internet y las sacudidas siguen llegando al instante.',
    changes: [
      'Cada página abierta pasó de usar unos 115 KB por segundo a cerca de 1 KB.',
      'México y Guatemala se actualizan cada segundo, y una sacudida llega al instante.',
      'Una conexión lenta ya no afecta a las demás.'
    ]
  },
  {
    date: '2026-12-14',
    title: 'Profundidades más realistas',
    changes: [
      'La profundidad ya no se queda en 0 km. Si los datos no alcanzan para calcularla se usa 10 km, como hacen el SSN y el USGS.'
    ]
  },
  {
    date: '2026-12-13',
    title: 'Varios sismos al mismo tiempo',
    changes: [
      'Con dos o tres sismos a la vez, cada uno tiene sus ondas y su tarjeta, y concluye a su tiempo.',
      'El ruido de una estación lejana ya no aumenta la intensidad de un sismo pequeño.',
      'La intensidad de los reportes del SSN se estima con la magnitud y la profundidad.',
      'Los epicentros llevan el nombre de la localidad real más cercana, también fuera de México.',
      'El narrador lee la información del SSN cuando actualiza un reporte.',
      'La alerta sísmica tiene su propio sonido.'
    ]
  },
  {
    date: '2026-12-13',
    title: 'Más estaciones y menos ruido',
    changes: [
      'Centroamérica pasó de unas 30 a unas 100 estaciones recibiendo datos.',
      'Nueva estación TXMV en Tequisquiapan, Querétaro.',
      'Una estación quieta ya no marca intensidad ni suena por su propio ruido.',
      'Sensibilidad corregida en tres Raspberry Shake de Guatemala y Honduras, y en otras estaciones con datos oficiales.'
    ]
  },
  {
    date: '2026-12-13',
    title: 'Simulaciones con datos reales',
    changes: [
      'La aceleración simulada se ajustó con 1161 mediciones de 146 sismos de México y Centroamérica.',
      'Toma en cuenta que el suelo del Valle de México amplifica las ondas.',
      'El tsunami simulado solo llega a las costas que le corresponden.'
    ]
  },
  {
    date: '2026-12-12',
    title: 'Narrador renovado y leyenda nueva',
    changes: [
      'El narrador habla al estilo de la televisión japonesa, adaptado a México: epicentro, intensidad máxima estimada y reporte final.',
      'La voz y los sonidos funcionan en más navegadores, también en iPhone y iPad.',
      'Leyenda nueva para cambiar entre Mercalli y Shindo.',
      'Las costas con alerta de tsunami parpadean en el mapa.',
      'Sonidos nuevos para los ajustes del SSN y los sismos fuertes.'
    ]
  },
  {
    date: '2026-12-10',
    title: 'Simulador de sismos y tsunamis',
    changes: [
      'Simulación realista de sismos: las ondas salen del hipocentro y la red los detecta como uno real.',
      'Un sismo simulado de magnitud 7 o más en el mar genera su alerta de tsunami, con altura y hora de llegada.',
      'El mapa se colorea con hexágonos solo donde se siente el sismo.',
      'Cada estación toma el color exacto de su intensidad, y cada nivel tiene su sonido.',
      'El monitor graba los sismos que confirma, para poder reproducirlos después.'
    ]
  },
  {
    date: '2026-12-08',
    title: 'Visor de estaciones renovado',
    changes: [
      'Las gráficas muestran 60 segundos de señal con la hora, y la escala se ajusta a cada estación.',
      'Durante un sismo marcan la llegada de las ondas P y S a esa estación, con cuenta regresiva.',
      'Nueva voz en español para el narrador.'
    ]
  },
  {
    date: '2026-12-08',
    version: 'v1.1',
    title: 'Vigilancia de tsunamis y panel nuevo',
    changes: [
      'Nueva vigilancia de tsunamis con los boletines oficiales del Centro de Alerta de Tsunamis de la Marina (México) y del PTWC (Pacífico y Caribe): costas coloreadas según la altura de las olas y hora de llegada a cada estado.',
      'Nuevo motor de detección: compara las estaciones que registraron el sismo con las que debieron registrarlo, para evitar falsas detecciones.',
      'La llegada de la onda P se mide con mayor precisión, para un epicentro más exacto.',
      'Los sismos lejanos de otros países ya no se confunden con sismos locales.',
      'Nueva animación mientras se estima el epicentro: círculos amarillos que parpadean antes de confirmarse el sismo.',
      'Nuevo pulso en la estación que detecta movimiento, con el color de su intensidad. Sale una vez y solo se repite si la intensidad aumenta.',
      'Las ondas sísmicas y la X del epicentro se muestran por encima de las estaciones, y la X parpadea durante el sismo.',
      'Nuevo diseño del panel lateral: sismo en curso, sacudida detectada, último sismo e historial.',
      'Durante un sismo confirmado, el mapa se colorea con hexágonos según la intensidad esperada y la que registran las estaciones, solo donde se siente; se quitó el contorno de los estados en alerta.',
      'Al terminar la alerta sísmica, el sismo en curso ya no desaparece del mapa.',
      'El sonido meow suena al confirmarse un sismo moderado o mayor; se quitó el sonido de sismo extremo.',
      'Nueva fuente Ubuntu y ajustes para cambiar el tamaño de la interfaz y del texto.',
      'Se eliminó el recuadro de coincidencia de estaciones.'
    ]
  },
  {
    date: '2026-11-07',
    title: 'Detección de sismos más débiles',
    changes: [
      'Un sismo pequeño cerca de pocas estaciones ya se puede detectar: antes hacían falta al menos 6 sitios.',
      'Un posible sismo se muestra aparte y solo se confirma con evidencia de más estaciones, de la onda S o del SSN.',
      'Magnitud calculada con la amplitud que registra cada estación.'
    ]
  },
  {
    date: '2026-11-04',
    version: 'v1.0',
    title: 'Menos detecciones falsas',
    changes: [
      'Detección: un sismo solo se declara con al menos 6 sitios independientes y RMS de residuos de 1 s.',
      'Corrección del RMS de epicentro por grados de libertad (n-4), para evitar falsos epicentros con pocos sitios.',
      'Al adjuntar disparos a un evento preliminar se verifica el tiempo de llegada P (tolerancia de 3 s).',
      'Historial de sismos en MongoDB con respaldo del SSN; el historial ya no se borra por ausencia de datos.',
      'Los sismos de USGS anteriores a la última limpieza del historial se ignoran.',
      'Zoom automático que sigue solo ondas sísmicas; Costa Rica requiere detección confirmada por el servidor.',
      'El narrador solo habla durante un sismo activo; se eliminó la alerta por aceleración sin sismo declarado.',
      'El narrador ya no se solapa; mejoras de interfaz, ajustes y catálogo de estaciones.',
      'Corrección del build de despliegue del servidor.'
    ]
  },
  {
    date: '2026-11-01',
    title: 'Tres idiomas y ajustes nuevos',
    changes: [
      'Monitor completo en español, inglés y japonés, con una voz del narrador para cada idioma.',
      'Ajustes para elegir la escala (Mercalli o Shindo) y la forma de los números.',
      '267 estaciones más de México y Centroamérica en el catálogo.',
      'El mapa sigue las ondas del sismo de forma automática.'
    ]
  },
  {
    version: 'v8.6.0',
    title: 'Motor de detección y versión para celular',
    changes: [
      'Nuevo motor sismológico de alta precisión en tiempo real con inversión hipocentral optimizada.',
      'Modelo de tiempos de viaje 1D esférico (IASP91 / AK135) con curvatura terrestre y refracción en Moho (fases Pg y Pn).',
      'Asociación predictiva de onda S con relación de Wadati (Vp/Vs = 1.732) y confirmación física instantánea.',
      'Visualización de ShakeMap dinámico con isoseistas concéntricas de intensidad Mercalli en tiempo real sobre el mapa.',
      'Estimador proxy Mwp para evitar la saturación de magnitud en terremotos de gran energía.',
      'Muestreo espacial continuo mediante distribución Sunflower Spiral de Vogel (Golden Angle) para eliminación de sesgos de grilla.',
      'Función de pérdida Pseudo-Huber robusta para inmunidad ante retrasos de red, fluctuaciones de telemetría y anomalías de datos.',
      'Escalado dinámico de clusters sísmicos (Niveles 1, 2 y 3) con emisión secuencial de reportes de refinamiento continuo.',
      'Estimación matemática del tiempo de origen t0 mediante mediana estadística robusta.',
      'Nueva interfaz adaptativa para teléfonos móviles con pantalla dividida (mapa interactivo y dock inferior).',
      'Navegación móvil simplificada con acceso directo a Información y Tiempo Real.',
      'Visualización dual en móvil con panel de intensidades e historial sísmico simultáneo.',
      'Enfoque y encuadre automático de cámara al seleccionar cualquier sismo del historial en teléfonos móviles.',
      'Ampliación del nivel de zoom y centrado de precisión para eventos sísmicos internacionales en América.',
      'Optimización de sensibilidad y filtrado anti-ruido para la red sísmica institucional.'
    ]
  }
];
