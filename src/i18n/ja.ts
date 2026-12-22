/**
 * Textos en japonés. La clave es el texto en español tal como aparece en la página.
 * Página principal traducida por ゆーと (https://x.com/m4qk9_yuchan).
 * Falta que revise: notas de actualización, detalles de las tarjetas 02 a 04, Créditos y Colaboradores.
 *
 * "Intensidad" es la escala Mercalli (MMI), distinta de la escala japonesa: se escribe 強度, no 震度.
 * En las notas de actualización sí se usa 震度, porque el monitor en japonés muestra la escala Shindo.
 */
export const JA: Record<string, string> = {
  // Navegación
  'Inicio': 'ホーム',
  'Red de Estaciones': '観測点ネットワーク',
  'Créditos': 'クレジット',
  'Colaboradores': '協力者',
  'Monitor': 'モニター',
  'Abrir Monitor': 'モニターを開く',
  'Abrir Monitor Sísmico': '地震モニターを開く',
  'Abrir Menú': 'メニューを開く',
  'Cerrar Menú': 'メニューを閉じる',
  'Cerrar': '閉じる',
  'ESC para cerrar': 'ESCで閉じる',
  'Navegación principal': 'メインナビゲーション',
  'Navegación del sitio': 'サイトナビゲーション',
  'Enlaces del pie de página': 'フッターのリンク',
  'Volver al Inicio': 'ホームに戻る',
  'Presentación del monitor sísmico y panorama general': '地震モニターの紹介と概要',
  'Infraestructura Raspberry Shake y datos oficiales del SSN': 'Raspberry Shake の観測網と SSN の公式データ',
  'Atribución técnica, instrumental y fuentes oficiales': '技術・観測機器・公式情報源の出典',
  'Equipo de desarrollo, aliados y difusores de SismosMex': 'SismosMex の開発チーム、パートナー、広報担当',

  // Títulos de la pestaña
  'SismosMex - Monitor Sísmico': 'SismosMex - 地震モニター',
  'Red de Estaciones · SismosMex': '観測点ネットワーク・SismosMex',
  'Créditos · SismosMex': 'クレジット・SismosMex',
  'Colaboradores · SismosMex': '協力者・SismosMex',
  'Dualghost-Projects: monitoreo sísmico público en tiempo real con la red de estaciones Raspberry Shake y SSN.':
    'Dualghost-Projects：Raspberry Shake の観測点ネットワークと SSN による、公開リアルタイム地震モニタリング。',

  // Portada (\u200b marca dónde se puede partir el título en pantallas angostas)
  'Mapa sísmico en tiempo real de México en SismosMex': 'SismosMex のメキシコのリアルタイム地震マップ',
  'Sistema Público de Información Sísmica': '公共地震情報システム',
  'Monitoreo Sísmico en Tiempo Real para México': 'メキシコのためのリアルタイム\u200b地震モニタリング',
  'SismosMex es una plataforma web pública que integra el flujo continuo de estaciones ciudadanas **Raspberry Shake** con los reportes oficiales del **Servicio Sismológico Nacional (SSN)**.':
    'SismosMex は、市民観測点 **Raspberry Shake** の連続ストリームと、**国立地震学サービス（SSN）**の公式報告を統合した、公開ウェブプラットフォームです。',
  'Información de la Red': 'ネットワーク情報',
  'Resumen operativo de la red': 'ネットワークの運用概要',
  'Transmisión': '伝送',
  'Tiempo Real': 'リアルタイム',
  'Protocolo SeedLink · Latencia < 200 ms': 'SeedLink プロトコル・遅延 200ms 未満',
  'Arquitectura': '構成',
  '2 Redes Integradas': '統合された2つのネットワーク',
  'Raspberry Shake + SSN UNAM': 'Raspberry Shake + SSN（メキシコ国立自治大学）',
  'Intensidad': '強度',
  'Escala MMI (I–X)': 'MMIスケール（I〜X）',
  'Estimación instrumental preliminar': '機器による速報推定',
  'Disponibilidad': '利用可否',
  'Acceso Libre': '自由にアクセス可能',
  'Consulta pública gratuita en línea': 'オンラインで無料公開',

  // Notas de actualización
  'Novedades': '新着情報',
  'Notas de actualización': 'アップデート情報',
  'Los cambios más recientes del monitor en m.sismosmex.com.': 'm.sismosmex.com のモニターの最新の変更点です。',
  'Lo más nuevo': '最新',
  'Ver todas las novedades': 'すべての新着情報を見る',
  'Novedades · SismosMex': '新着情報・SismosMex',
  'Cambios del monitor, con fecha y video': 'モニターの変更点を日付と動画で紹介',
  'Historial de cambios · m.sismosmex.com': '変更履歴・m.sismosmex.com',
  'Novedades del monitor': 'モニターの新着情報',
  'Los cambios del monitor SismosMex, del más reciente al más antiguo.': 'SismosMex モニターの変更点を、新しい順にまとめています。',
  'Versión anterior': '以前のバージョン',
  'Actualizaciones anteriores': 'これまでのアップデート',
  'El video es una simulación, no un sismo real.': '動画はシミュレーションです。実際の地震ではありません。',
  'Video: así se ven ahora los sismos profundos en el monitor': '動画：モニターでの深発地震の新しい表示',
  'Sismos profundos: primero la onda P, después la S': '深発地震：まずP波、そのあとにS波',
  'Cuando un sismo nace muy abajo, sus ondas tardan en llegar a la superficie. Ahora el monitor lo muestra tal como pasa.':
    '震源が深い地震では、揺れの波が地表に届くまで時間がかかります。その様子を、モニターでそのまま見られるようになりました。',
  'Primero aparece la onda P, la más rápida.': 'まず、速いP波が表示されます。',
  'Un anillo se llena mientras la onda S va subiendo. Cuando se completa, la onda S sale a la superficie.':
    'S波が上がってくる間、リングが満ちていきます。いっぱいになると、S波が地表に出てきます。',
  'La tarjeta avisa que la intensidad todavía es desconocida.': '震度がまだ不明であることを、カードでお知らせします。',

  // 01. Plataforma y capacidades
  '01. Plataforma y capacidades': '01. プラットフォームと機能',
  'Propósito y funcionalidades del monitor web': 'ウェブモニターの目的と機能',
  'Visualización continua de telemetría sísmica instrumental sin restricciones de acceso ni suscripciones.':
    'アクセス制限も登録もなしに、地震観測テレメトリを常時表示します。',
  'Detección': '検知',
  'Registro Inmediato': '即時記録',
  'Visualización de la señal en el momento en que las ondas elásticas alcanzan las estaciones.':
    '地震波が観測点に到達した瞬間の信号を表示します。',
  'Recepción continua de señales geofónicas y acelerométricas en vivo desde estaciones distribuidas en territorio nacional para observar perturbaciones telúricas al instante.':
    '全国に分布する観測点から、ジオフォンと加速度計の信号をライブで常時受信し、地盤の揺れを即座に観測します。',
  'Flujo de señal': '信号ストリーム',
  'Latencia de red': 'ネットワーク遅延',
  '< 200 ms': '200ms 未満',
  'Continua 24/7': '24時間365日常時',
  'Escala Mercalli': 'メルカリ震度階級',
  'Estimación de intensidad instrumental preliminar (I a X) asociada a la magnitud y profundidad.':
    'マグニチュードと深さに対応する、機器による強度の速報推定（I〜X）です。',
  'Correlación automática de aceleración pico del terreno (PGA) y velocidad (PGV) registradas por sensores cercanos para estimar la intensidad instrumental en la escala MMI.':
    '近くのセンサーが記録した地盤の最大加速度（PGA）と最大速度（PGV）を自動で対応づけ、MMIスケールの強度を推定します。',
  'Escala aplicada': '使用スケール',
  'Mercalli Modificada (I–X)': '改正メルカリ（I〜X）',
  'Parámetros': 'パラメータ',
  'PGA · PGV · Profundidad': 'PGA・PGV・深さ',
  'Representación': '表示形式',
  'Mapa interactivo en vivo': 'ライブの対話型マップ',
  'Cronología': '年表',
  'Historial Sísmico': '地震履歴',
  'Relación de los eventos telúricos más recientes reportados en el territorio nacional.':
    '国内で報告された最新の地震イベント一覧です。',
  'Integración directa de los reportes preliminares y revisados del Servicio Sismológico Nacional (UNAM) con coordenadas epicentrales, profundidad hipocentral y magnitud oficial.':
    '国立地震学サービス（UNAM）の速報と確定報告を直接取り込み、震央座標、震源の深さ、公式マグニチュードを表示します。',
  'Fuente oficial': '公式情報源',
  'SSN · Instituto de Geofísica UNAM': 'SSN・UNAM地球物理研究所',
  'Validación': '検証',
  'Magnitud Local y de Momento': 'ローカル・モーメントマグニチュード',
  'Cobertura': '対象範囲',
  'República Mexicana': 'メキシコ全土',
  'Telemetría': 'テレメトリ',
  'Estado de Sensores': 'センサーの状態',
  'Monitoreo continuo de la disponibilidad de enlace y latencia de cada nodo sismológico.':
    '各地震観測ノードの接続状態と遅延を常時監視します。',
  'Supervisión en tiempo real de la conectividad de estaciones ciudadanas Raspberry Shake (geófonos 4.5 Hz y acelerómetros triaxiales) conectadas a la plataforma.':
    'プラットフォームに接続された市民観測点 Raspberry Shake（4.5Hz ジオフォンと3軸加速度計）の接続状況を、リアルタイムで監視します。',
  'Instrumentación': '観測機器',
  'Protocolos': 'プロトコル',
  'Estándares abiertos de telemetría': 'オープンなテレメトリ標準',
  'Acceso': 'アクセス',
  'Público y sin restricciones': '公開・制限なし',
  'Visualiza esta función directamente en el visor público.': 'この機能は公開ビューアで直接確認できます。',
  'Abrir Monitor en Vivo': 'ライブモニターを開く',
  'Transmisión Continua': '常時伝送',
  'Recepción constante de señales geofónicas y acelerométricas para la identificación de perturbaciones telúricas en el momento de su ocurrencia.':
    'ジオフォンと加速度計の信号を常時受信し、揺れが発生したその瞬間に検出します。',
  'Integración de Fuentes': '情報源の統合',
  'Combinación de registros de sismología comunitaria con reportes consolidados del Servicio Sismológico Nacional para verificar coordenadas y profundidad.':
    '市民地震学の記録と国立地震学サービスの確定報告を組み合わせ、座標と深さを検証します。',
  'Información Libre': '自由な情報',
  'Plataforma pública sin costo ni restricciones de acceso para facilitar la consulta técnica y ciudadana sobre la sismicidad en el país.':
    '国内の地震活動について、技術者も市民も調べやすくするための、無料でアクセス制限のない公開プラットフォームです。',

  // 02. Infraestructura instrumental
  '02. Infraestructura instrumental': '02. 観測インフラ',
  'Red de Estaciones y Fuentes de Datos': '観測点ネットワークとデータ源',
  'Estructura técnica de los sensores ciudadanos y redes geofísicas que alimentan la plataforma SismosMex.':
    'SismosMex プラットフォームを支える市民センサーと地球物理ネットワークの技術構成です。',
  'Red Raspberry Shake': 'Raspberry Shake ネットワーク',
  'Sismología Ciudadana · Instrumental IoT': '市民地震学・IoT観測機器',
  'Estaciones sismológicas compactas equipadas con geófonos de velocidad vertical (4.5 Hz) y acelerómetros triaxiales. Operadas por ciudadanos, escuelas e investigadores en territorio mexicano.':
    '鉛直速度ジオフォン（4.5Hz）と3軸加速度計を備えた小型地震観測点です。メキシコ国内で市民、学校、研究者によって運用されています。',
  'Transmisión en tiempo real con latencia mínima de llegada de onda.':
    '波の到達遅延を最小にしたリアルタイム伝送。',
  'Detección local del movimiento del suelo y aceleración pico.': '地盤の動きと最大加速度の現地検出。',
  'Integración de telemetría a través de protocolos abiertos.': 'オープンプロトコルによるテレメトリ統合。',
  'Servicio Sismológico Nacional (SSN)': '国立地震学サービス（SSN）',
  'Red Sísmica Oficial de México · UNAM': 'メキシコ公式地震観測網・メキシコ国立自治大学',
  'Red sismológica institucional a cargo del Instituto de Geofísica de la Universidad Nacional Autónoma de México. Aporta los parámetros científicos oficiales de cada evento registrado.':
    'メキシコ国立自治大学地球物理研究所が管轄する公的地震観測網です。記録された各イベントの公式な科学パラメータを提供します。',
  'Validación formal de magnitud (Magnitud de Momento y Magnitud Local).':
    'マグニチュードの公式検証（モーメントマグニチュードとローカルマグニチュード）。',
  'Determinación precisa de profundidad hipocentral y coordenadas epicentrales.':
    '震源の深さと震央座標の正確な決定。',
  'Catálogo sísmico nacional histórico y contemporáneo.': '歴史的・現代的な全国地震カタログ。',

  // Enlaces, aviso y cierre
  'Sección Oficial · /creditos': '公式セクション・/creditos',
  'Créditos del Proyecto': 'プロジェクトのクレジット',
  'Consulta las tecnologías, redes instrumentales y fuentes científicas que respaldan SismosMex.':
    'SismosMex を支える技術、観測ネットワーク、科学的情報源を確認できます。',
  'Sección Oficial · /colaboradores': '公式セクション・/colaboradores',
  'Red de Colaboradores': '協力者ネットワーク',
  'Conoce al equipo de desarrollo, aliados estratégicos y difusores del monitor sísmico.':
    '地震モニターの開発チーム、戦略的パートナー、広報担当を紹介します。',
  'Aviso Institucional': '公式のお知らせ',
  'SismosMex es una herramienta de divulgación, investigación y monitoreo técnico instrumental independiente. **No constituye un sistema de alertamiento sísmico anticipado gubernamental** (como SASMEX). Ante la ocurrencia de cualquier sismo, siga siempre los protocolos de Protección Civil de su localidad y atienda las instrucciones de las autoridades oficiales correspondientes.':
    'SismosMex は、普及・研究・機器による技術的モニタリングのための独立したツールです。**政府の地震早期警報システム（SASMEX など）ではありません。**地震が発生した際は、常にお住まいの地域の市民防災プロトコルに従い、関係する公式機関の指示に注意してください。',
  'Dualghost-Projects · Acceso directo en vivo': 'Dualghost-Projects・ライブへ直接アクセス',
  'Ingresar al Monitor Sísmico SismosMex': 'SismosMex 地震モニターに入る',
  'Consulte la actividad sísmica en tiempo real desde cualquier navegador a través del portal oficial.':
    '公式ポータルから、どのブラウザでもリアルタイムの地震活動を確認できます。',
  'URL oficial: https://m.sismosmex.com/': '公式URL：https://m.sismosmex.com/',

  // Créditos
  'Atribución y reconocimiento · Dualghost-Projects': '出典と謝辞・Dualghost-Projects',
  'Reconocimiento formal a las tecnologías, redes instrumentales y fuentes científicas que hacen posible la operación continua de **SismosMex**.':
    '**SismosMex** の継続的な運用を可能にしている技術、観測ネットワーク、科学的情報源への謝辞です。',
  'Desarrollo': '開発',
  'Dirección y Desarrollo': 'ディレクションと開発',
  'Diseño integral de la arquitectura web, procesador de datos en tiempo real y panel sismológico táctico para SismosMex.':
    'SismosMex のウェブ構成、リアルタイムデータ処理、地震モニターパネルの総合設計。',
  'Proyecto': 'プロジェクト',
  'Sistema': 'システム',
  'Objetivo': '目的',
  'Monitoreo Sísmico Abierto': 'オープンな地震モニタリング',
  'Plataforma Web': 'ウェブサイト',
  'Instrumental': '観測機器',
  'Hardware & Red': 'ハードウェアとネットワーク',
  'Instrumentación Ciudadana': '市民による観測',
  'Geófonos y sismógrafos IoT de la red ciudadana que proporcionan el flujo continuo de señales sísmicas en territorio nacional.':
    '国内の地震信号を連続して届ける、市民ネットワークのIoTジオフォンと地震計。',
  'Red Instrumental': '観測ネットワーク',
  'Sensores': 'センサー',
  'Geófonos 1D / 3D & Acelerómetros': '1D / 3D ジオフォンと加速度計',
  'Protocolo SeedLink en tiempo real': 'SeedLink プロトコル（リアルタイム）',
  'Estaciones en Vivo': 'ライブ観測点',
  'Datos Oficiales': '公式データ',
  'Fuente Oficial': '公式情報源',
  'Servicio Sismológico Nacional': '国立地震学サービス',
  'Instituto de Geofísica · UNAM': '地球物理研究所・UNAM',
  'Referencia sismológica oficial de México. Proporciona localización preliminar y revisada, profundidad y magnitud calculada.':
    'メキシコの公式な地震情報源です。速報と確定の震源位置、深さ、マグニチュードを提供します。',
  'Institución': '機関',
  'UNAM (Universidad Nacional)': 'UNAM（メキシコ国立自治大学）',
  'Servicio': 'サービス',
  'SSN México': 'SSN メキシコ',
  'Territorio Nacional': 'メキシコ全土',
  'Portal Oficial SSN': 'SSN 公式サイト',
  'Catálogo de Sismos': '地震カタログ',
  'Prevención': '防災',
  'Normativa': '制度',
  'Protección Civil & Prevención': '市民保護と防災',
  'SSPC · CNPC México': 'SSPC・CNPC メキシコ',
  'Cultura de autoprotección, simulacros nacionales y protocolos preventivos para la reducción de riesgos de desastre en México.':
    'メキシコの災害リスクを減らすための、自助の文化、全国防災訓練、予防プロトコル。',
  'Coordinación': '調整機関',
  'CNPC México': 'CNPC メキシコ',
  'Marco': '枠組み',
  'Sistema Nacional de Protección Civil': '国家市民保護システム',
  'Simulacros': '防災訓練',
  '19 de Septiembre': '9月19日',
  'Portal CNPC': 'CNPC サイト',
  'Simulacro Nacional': '全国防災訓練',
  'Inspiración': 'インスピレーション',
  'Inspiración Técnica & Audiovisual': '技術・映像・音響の着想元',
  'Inspirado en el diseño y los efectos de sonido del monitor de interfaz (Scratch SREV).':
    'モニターの画面デザインと効果音は、Scratch版 SREV に着想を得ています。',
  'Enfoque': '分野',
  'Monitoreo Sísmico': '地震モニタリング',
  'Ver GitHub': 'GitHub を見る',
  'Monitor Japonés': '日本のモニター',
  '¿Deseas conocer a los colaboradores del equipo?': 'チームの協力者について知りたいですか？',
  'Revisa los perfiles de desarrollo, aliados técnicos y difusores de la red.':
    '開発者、技術パートナー、広報担当のプロフィールをご覧ください。',
  'Ver Colaboradores': '協力者を見る',

  // Colaboradores
  'Equipo y red de apoyo · Dualghost-Projects': 'チームとサポートネットワーク・Dualghost-Projects',
  'Colaboradores de SismosMex': 'SismosMex の協力者',
  'Equipo de desarrollo, alianzas estratégicas, soporte técnico y difusión para la plataforma de monitoreo sísmico.':
    '地震モニタリングプラットフォームの開発チーム、戦略的提携、技術サポート、広報を担うメンバーです。',
  'Integrantes del proyecto': 'プロジェクトのメンバー',
  'Desarrollador Principal': 'メイン開発者',
  'Desarrollador principal de SismosMex y creador de la arquitectura técnica del sistema Dualghost-Projects.':
    'SismosMex のメイン開発者。Dualghost-Projects のシステムの技術構成を設計しました。',
  'Partner': 'パートナー',
  'Partner y apoyo en el monitor sísmico.': '地震モニターのパートナー兼サポート。',
  'COLABORADOR': '協力者',
  'promocionador de nuestro proyecto.': '私たちのプロジェクトの広報担当。',
  'Promocionador de nuestro proyecto.': '私たちのプロジェクトの広報担当。',
  'Colaborador en traducción del monitor y página principal en japonés.': 'モニターとメインページの日本語訳を担当。',
  'Red SismosMex': 'SismosMex ネットワーク',
  'Core Team': 'コアチーム',
  'Ver proyectos': 'プロジェクトを見る',
  'Canal de YouTube': 'YouTube チャンネル',
  'Visualiza la red en tiempo real': 'ネットワークをリアルタイムで見る',
  'Accede directamente al monitor sísmico público interactivo.': '公開中の対話型地震モニターに直接アクセスできます。',
  'Iniciativas y plataformas asociadas': '関連する取り組みとプラットフォーム',
  'Cerrar ventana': 'ウィンドウを閉じる',
  'Abrir enlace': 'リンクを開く',
  'Activo': '公開中',
  'En Producción': '運用中',
  'Red Aliada': '提携ネットワーク',
  'Plataforma sismológica web en tiempo real para México.': 'メキシコのためのリアルタイム地震ウェブプラットフォーム。',
  'Receptor sismico.': '地震受信アプリ。',
  'SismosMP grupo de WhatsApp': 'SismosMP の WhatsApp グループ',
  'Grupo de WhatsApp publico.': '公開 WhatsApp グループ。',
  'SMP GRUPO DE DIFUSIÓN OFICIAL': 'SMP 公式配信グループ'
};
