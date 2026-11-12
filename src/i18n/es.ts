import type { ProductSlug } from '../config';
import type { SolutionId } from './index';

export interface LineBlock {
  title: string;
  subtitle: string;
  photoAlt: string;
  chips: { label: string; to: ProductSlug | 'solution' }[];
  cta: string;
}

const es = {
  langName: 'Español',
  meta: {
    title: 'NecApp | Soluciones tecnológicas para análisis vestibular y de movimiento',
    description:
      'Asesoramiento, software y equipos de Vicon y NeuroEars, instalación, capacitación y soporte local para el análisis vestibular y el análisis de movimiento.',
  },
  nav: {
    solutions: 'Soluciones',
    audience: 'Para quién',
    process: 'Cómo trabajamos',
    about: 'Nosotros',
    contact: 'Contacto',
    cta: 'Contáctenos',
    home: 'Inicio',
    skip: 'Saltar al contenido',
    language: 'Idioma',
  },
  hero: {
    prefix: 'Soluciones tecnológicas ',
    lines: ['a la medida de su institución', 'para el análisis vestibular', 'para el análisis de movimiento', 'con acompañamiento local'],
    title: 'Soluciones tecnológicas a la medida de su institución',
    lead: 'Lo asesoramos, le proveemos el software y los equipos que necesita, los instalamos y capacitamos a su equipo. Después seguimos cerca, con soporte, visitas y respuesta a sus consultas.',
    primary: 'Hablar con un especialista',
    secondary: 'Ver soluciones',
  },
  stage: {
    label: 'Monitor de señales',
    caption: 'Ilustración con datos de ejemplo',
    hint: 'Desliza sobre la curva para leer los valores',
    signals: {
      pulse: 'Pulso',
      gait: 'Marcha',
      nystagmus: 'Nistagmo',
      gaze: 'Fijación',
      report: 'Informe',
    },
    readout: {
      pulse: (bpm: number) => `${bpm} latidos por minuto`,
      gait: (pct: number, deg: number, phase: string) =>
        `Rodilla ${deg}° · ${pct}% del ciclo · ${phase}`,
      stance: 'Apoyo',
      swing: 'Balanceo',
      nystagmus: (t: string, v: number) => `${t} s · fase lenta ${v} °/s`,
      gaze: (t: string, err: string) => `${t} s · error de fijación ${err}°`,
      report: (pct: number, l: number, r: number) => `${pct}% del ciclo · izquierda ${l}° · derecha ${r}°`,
    },
    axis: {
      gait: 'Flexión de rodilla en el ciclo de marcha',
      nystagmus: 'Posición horizontal del ojo',
      gaze: 'Cabeza y mirada en ejercicio VOR x1',
      pulse: 'Health solution · Software & application',
      report: 'Rodilla izquierda y derecha frente a la banda normal',
    },
  },
  proof: {
    title: 'Distribuidores oficiales',
    line: 'Soporte local en su idioma',
    inUse: 'Ya en uso en hospitales de referencia de Buenos Aires.',
  },
  home: {
    lines: {
      vestibular: {
        title: 'Análisis vestibular',
        subtitle: 'Evaluación y rehabilitación del paciente vestibular, con realidad virtual y seguimiento ocular.',
        photoAlt: 'Profesional evaluando a una paciente con el visor de Anna',
        chips: [
          { label: 'Anna', to: 'anna' },
          { label: 'Thera', to: 'thera' },
        ],
        cta: 'Ver la solución',
      },
      motion: {
        title: 'Análisis de movimiento y marcha',
        subtitle: 'Sensores inerciales para medir en el campo o laboratorios con cámaras: el catálogo completo de Vicon.',
        photoAlt: 'Atleta con marcadores de captura de movimiento en posición de largada',
        chips: [
          { label: 'Capture.U + Blue Trident', to: 'captureu' },
          { label: 'Nexus', to: 'nexus' },
          { label: '+ todo el catálogo Vicon', to: 'solution' },
        ],
        cta: 'Ver la solución',
      },
    } as Record<SolutionId, LineBlock>,
  },
  solutions: {
    photos: {
      anna: 'Profesional evaluando a una paciente con el visor de Anna',
      thera: 'Paciente haciendo rehabilitación vestibular con el visor de Thera',
      nexus: 'Atleta con marcadores de captura de movimiento en posición de largada',
      polygon: 'Informe de análisis de marcha en Polygon',
      captureu: 'Análisis de movimiento con tableta',
      reports: 'Informe de análisis de marcha en Polygon',
    },
    more: (name: string) => `Conocer ${name}`,
    quote: 'Pedir cotización',
    consult: 'Consultar',
    pages: {
      vestibular: {
        title: 'Equilibrio y vértigo',
        lead: 'Anna y Thera forman un circuito para el paciente vestibular: una asiste en la evaluación y la otra acompaña la rehabilitación. Lo adaptamos a su servicio y a los equipos que ya tiene.',
        stepsTitle: 'Cómo lo acompañamos',
        steps: [
          ['Asesoramiento', 'Conversamos sobre su servicio, los pacientes que atiende y los equipos con los que cuenta.'],
          ['Propuesta a medida', 'Armamos la combinación de productos y el alcance que corresponden a su caso.'],
          ['Implementación y acompañamiento', 'Instalación, capacitación del equipo y soporte local en su idioma.'],
        ],
        featuredTitle: 'Los productos de esta solución',
        featured: ['anna', 'thera'],
      },
      motion: {
        title: 'Análisis de movimiento',
        lead: 'Vicon es el estándar para medir cómo se mueve el cuerpo. Le ayudamos a elegir y a poner en marcha lo que su laboratorio necesita, desde la captura hasta el informe.',
        stepsTitle: 'Cómo lo acompañamos',
        steps: [
          ['Asesoramiento', 'Conversamos sobre qué quiere medir, en qué espacio y con qué equipos cuenta.'],
          ['Propuesta a medida', 'Armamos la combinación de productos y el alcance que corresponden a su caso.'],
          ['Implementación y acompañamiento', 'Instalación, capacitación del equipo y soporte local en su idioma.'],
        ],
        featuredTitle: 'Los productos de esta solución',
        featured: ['captureu', 'nexus', 'reports'],
        moreTitle: 'Más del catálogo de Vicon',
      },
    },
  },
  audience: {
    lead: 'Para',
    words: ['hospitales', 'universidades', 'alto rendimiento', 'consultorios'],
    photoAlts: ['Profesional evaluando a una paciente con el visor de Anna', 'Corredora en plena arrancada sobre una pista', 'Atleta con marcadores de captura de movimiento en posición de largada', 'Profesional realizando rehabilitación vestibular con Thera en el consultorio'],
    title: 'Para quién',
    groups: [
      {
        name: 'Hospitales y centros de rehabilitación',
        rows: [
          ['Otorrinolaringología y neurología', 'Anna · Thera'],
          ['Fonoaudiología y audiología', 'Anna · Thera'],
          ['Laboratorios de marcha', 'Nexus · Cámaras'],
        ],
      },
      {
        name: 'Universidades e investigación',
        rows: [
          ['Biomecánica y ciencias del movimiento', 'Nexus · Cámaras'],
          ['Investigación vestibular', 'Anna · Thera'],
        ],
      },
      {
        name: 'Deporte y alto rendimiento',
        rows: [
          ['Análisis del gesto deportivo', 'Capture.U'],
          ['Laboratorios de biomecánica deportiva', 'Nexus · Cámaras'],
        ],
      },
      {
        name: 'Profesionales independientes',
        rows: [
          ['Kinesiología vestibular', 'Anna · Thera'],
          ['Kinesiología en consultorio', 'Capture.U'],
        ],
      },
    ],
  },
  products: {
    title: 'Nuestros productos',
    text: 'Cuatro herramientas de fabricantes de referencia, con el mismo equipo local detrás para instalarlas, enseñar a usarlas y responder cuando hace falta.',
    stackLabel: 'Productos de NecApp',
    hint: 'Arrastre la tarjeta del frente o espere a que cambie sola.',
  },
  process: {
    title: 'Cómo trabajamos',
    text: 'Le entregamos el sistema funcionando, con su equipo capacitado y alguien que responde en su idioma cuando lo necesite.',
    stages: [
      {
        name: 'Antes de decidir',
        rows: [
          ['Asesoramiento con un especialista', 'Orientación inicial'],
          ['Relevamiento de su necesidad', 'Según su servicio'],
          ['Propuesta a medida', 'Por escrito'],
          ['Demostración si la solicita', 'Opcional'],
        ],
      },
      {
        name: 'Implementación',
        rows: [
          ['Provisión de software y equipos', 'Licencias legítimas'],
          ['Instalación y configuración', 'Llave en mano'],
          ['Capacitación del equipo', 'En su idioma'],
        ],
      },
      {
        name: 'Después',
        rows: [
          ['Soporte técnico local', 'En su idioma'],
          ['Visitas y respuesta a consultas', 'Cuando lo requiera'],
          ['Seguimiento, ampliaciones y renovaciones', 'NecApp'],
        ],
      },
    ],
    result: ['Sistema funcionando', 'Equipo capacitado'],
  },
  clients: {
    title: 'Quienes ya lo usan',
  },
  about: {
    title: 'Quiénes somos',
    paragraphs: [
      'NecApp nació para acercar a Latinoamérica el software médico que usan los centros de referencia del mundo.',
      'Somos distribuidores oficiales de Vicon y NeuroEars. Cada licencia que vendemos es legítima.',
      'Pero el software solo sirve si alguien lo usa bien. Por eso no terminamos en la venta: instalamos, capacitamos a su equipo y seguimos disponibles en su idioma.',
    ],
    company: (legal: string, year: number | null, city: string | null) =>
      `NecApp es una empresa de ${legal}${year ? `, fundada en ${year}` : ''}${city ? ` en ${city}` : ''}.`,
    sign: 'Equipo NecApp',
  },
  contact: {
    title: 'Hable con un especialista',
    statement: 'Cuéntenos qué necesita evaluar, rehabilitar o medir y le armamos una propuesta.',
    whatsapp: 'Escribir por WhatsApp',
    email: 'Enviar un email',
    or: '¿Prefiere hablar directo?',
  },
  form: {
    name: 'Nombre y apellido',
    email: 'Email',
    phone: 'Teléfono',
    optional: 'opcional',
    institution: 'Institución o consultorio',
    role: 'Su rol',
    roles: [
      'Médico o médica',
      'Kinesiología o fisioterapia',
      'Fonoaudiología o audiología',
      'Investigación o docencia',
      'Dirección o compras',
      'Otro',
    ],
    country: 'País',
    product: 'Producto de interés',
    productUnknown: 'Todavía no lo sé',
    reason: '¿Qué necesita?',
    reasons: { advice: 'Asesoramiento', quote: 'Una propuesta o cotización', brochure: 'El folleto' },
    message: 'Mensaje',
    messagePlaceholder: 'Por ejemplo: el servicio, la cantidad de pacientes o el equipo que ya tienen.',
    submit: 'Enviar solicitud',
    sending: 'Enviando…',
    success: 'Gracias. Recibimos su solicitud y le respondemos a la brevedad.',
    error: 'No pudimos enviar el formulario. Revise su conexión e inténtelo de nuevo, o escríbanos por WhatsApp.',
    required: 'Complete este campo.',
    invalidEmail: 'Revise el email: parece incompleto.',
    privacy: 'Usamos sus datos solo para responder esta consulta.',
    brochureTitle: 'Descargar el folleto',
    brochureText: 'Déjenos su email y le enviamos el folleto completo.',
    brochureSubmit: 'Recibir el folleto',
    brochureSuccess: 'Listo. Le enviamos el folleto a su email.',
    quoteTitle: 'Pedir cotización',
    pending: 'Formulario en configuración: mientras tanto, escríbanos por WhatsApp o email.',
  },
  catalog: {
    markerless: { name: 'Nexus Markerless', text: 'Captura de movimiento sin marcadores con cámaras Vanguard, que también permite capturar con y sin marcadores en el mismo ensayo. Los keypoints se pueden exportar.' },
    shogun: { name: 'Shōgun', text: 'Captura y animación de personajes para cine, series, videojuegos, producción virtual y VTubers, con integración a Unreal Engine, Maya y MotionBuilder.' },
    tracker: { name: 'Tracker', text: 'Seguimiento de objetos en tiempo real para ingeniería, robótica, drones y realidad virtual, con integración a ROS, Python, MATLAB, Unity y Unreal.' },
    cameras: { name: 'Cámaras', text: 'Familias Valkyrie, Vero, Vanguard y Viper para cada tipo de espacio y de uso, desde laboratorios de marcha hasta realidad virtual y captura sin marcadores.' },
    sync: { name: 'Sincronización y accesorios', text: 'Lock Lab, Beacon y marcadores para integrar plataformas de fuerza, EMG y sensores inerciales con el sistema de cámaras.' },
    sdk: { name: 'DataStream SDK y plugins', text: 'Transmisión de datos en vivo a programas propios y plugins para Unreal, Unity, MotionBuilder, ROS 2 y LabVIEW.' },
  },
  product: {
    gallery: 'Así se ve',
    back: 'Todas las soluciones',
    by: 'Desarrollado por',
    anmat: 'Registrado en ANMAT',
    type: 'Tipo',
    regulatory: 'Registro',
    fda: (n: string) => `Autorización FDA 510(k) ${n}`,
    features: 'Qué hace',
    audience: 'Para quién es',
    needs: 'Qué necesita',
    related: 'Se complementa con',
    pages: {
      anna: {
        name: 'Anna',
        maker: 'NeuroEars',
        tagline: 'Evaluación vestibular con realidad virtual',
        class: 'Software médico Clase II',
        lead: 'Anna es un software de videonistagmografía que funciona con un visor de realidad virtual y cámaras infrarrojas. Registra los movimientos de los ojos, marca los nistagmos y genera el informe. La revisión y la confirmación quedan a cargo del profesional.',
        features: [
          'Registro de ambos ojos con visor de realidad virtual y cámaras infrarrojas, sin cuarto oscuro',
          'Pruebas basales, oculomotoras, posicionales y calórica',
          'Prueba de impulso cefálico (vHIT)',
          'Vertical y horizontal visual subjetiva',
          'El algoritmo marca los nistagmos y el profesional puede examinarlos, editarlos y confirmarlos',
          'Menús de pruebas personalizables para cada servicio',
          'Informe con comentarios, exportable a PDF, Excel o imagen',
        ],
        audience: [
          'Otorrinolaringología',
          'Neurología',
          'Audiología y fonoaudiología',
        ],
        needs: [
          'Visor de realidad virtual con cámaras de seguimiento ocular',
          'PC y monitor',
          'Profesional capacitado en la prueba y la interpretación de resultados',
        ],
        note: 'Anna asiste al profesional en la evaluación de trastornos vestibulares. El diagnóstico es siempre responsabilidad del médico.',
        gallery: [
          'Prueba basal: nistagmo espontáneo',
          'Prueba oculomotora: nistagmo optocinético',
          'Vertical y horizontal visual subjetiva',
          'Prueba calórica',
          'Prueba de impulso cefálico (vHIT)',
        ],
        related: 'thera',
      },
      thera: {
        name: 'Thera',
        maker: 'NeuroEars',
        tagline: 'Rehabilitación vestibular con realidad virtual',
        class: 'Software médico',
        lead: 'Thera ofrece ejercicios de rehabilitación vestibular en realidad virtual, con seguimiento ocular, y reúne en un mismo lugar los cuestionarios y la historia de cada paciente.',
        features: [
          'Ejercicios de rehabilitación en entorno de realidad virtual',
          'Ejercicios con seguimiento ocular',
          'Cuestionarios como el VADL, con el historial de cada paciente',
          'Módulos de vertical y horizontal visual subjetiva (VVS y HVS)',
          'Historia del paciente y sus resultados',
        ],
        audience: [
          'Kinesiología y fisioterapia vestibular',
          'Centros de rehabilitación',
          'Otorrinolaringología y neurología',
        ],
        needs: [
          'Visor de realidad virtual con seguimiento ocular',
          'Profesional capacitado o supervisión de uno',
        ],
        note: 'Thera es una herramienta complementaria para el profesional. No está destinada a diagnosticar y las decisiones de tratamiento corresponden siempre al profesional de la salud.',
        gallery: [
          'Ejercicio de rehabilitación en entorno virtual',
          'Cuestionario VADL',
          'Historial de cuestionarios del paciente',
          'Vertical y horizontal visual subjetiva',
          'Resultados de vertical y horizontal visual subjetiva',
        ],
        related: 'anna',
      },
      captureu: {
        name: 'Capture.U + Blue Trident',
        maker: 'Vicon',
        tagline: 'Análisis de movimiento en el campo con sensores inerciales',
        class: 'App iOS con sensores inerciales',
        lead: 'Capture.U es la aplicación de Vicon para analizar movimiento en el campo. Junto con los sensores Blue Trident muestra los datos en tiempo real, superpuestos sobre el video.',
        features: [
          'Grabación en el sensor, con hasta 20 sensores, o en el iPhone o iPad',
          'Gráficos en vivo sobre el video, con umbrales y alerta sonora',
          'Visualización de esqueleto en realidad aumentada sobre el video',
          'Módulo Learn con ejercicios guiados para entender cómo funciona un sensor inercial',
          'Exportación a CSV, MP4, PDF y X1D, el formato de Vicon para llevar los datos a Nexus',
          'Blue Trident: doble acelerómetro, giroscopio y magnetómetro, resistente al agua (IP68) y con Bluetooth 5',
        ],
        audience: [
          'Kinesiología y preparación física',
          'Entrenadores y clubes deportivos',
          'Docencia e investigación aplicada',
        ],
        needs: [
          'Sensores Blue Trident',
          'iPhone o iPad con iOS 14 o superior: la aplicación es solo para iOS',
          'Capture.U Desktop, en Windows o macOS, para descargar datos y actualizar el firmware',
        ],
        note: 'Capture.U es una herramienta de campo, entrenamiento, seguimiento y docencia. No es una herramienta de diagnóstico clínico. Cuando se necesita un modelo biomecánico validado clínicamente, Vicon recomienda Nexus con cámaras.',
        gallery: [
          'Análisis de movimiento con tableta',
        ],
        related: 'nexus',
      },
      nexus: {
        name: 'Nexus',
        maker: 'Vicon',
        tagline: 'Captura y análisis de movimiento 3D',
        class: 'Software de análisis biomecánico',
        lead: 'Nexus es el software de laboratorio de Vicon para ciencias de la vida: controla las cámaras, captura el movimiento en 3D, lo procesa y calcula modelos biomecánicos para el análisis de la marcha, la rehabilitación y la investigación.',
        features: [
          'Conexión, calibración y captura con sistemas de cámaras Vicon',
          'Modelos Plug-in Gait, Conventional Gait Model 2 y Oxford Foot Model, además de modelos propios',
          'Parámetros de marcha: cadencia, velocidad, largo de paso y de zancada, tiempos y apoyo',
          'Integración con plataformas de fuerza, EMG, eye tracking Tobii, video y sensores Blue Trident',
          'Nexus Markerless, un agregado para capturar sin marcadores con cámaras Vanguard',
          'Reportes en PDF con Nexus Reports',
        ],
        audience: [
          'Laboratorios de análisis clínico de la marcha',
          'Investigación en biomecánica',
          'Biomecánica deportiva y rendimiento',
          'Ciencia animal',
        ],
        needs: [
          'Sistema de cámaras de captura de movimiento Vicon',
          'PC con Windows 11 de 64 bits (Windows 10 es compatible). No funciona en Mac ni en Linux',
          'Equipo capacitado en la colocación de marcadores y el procesamiento',
        ],
        note: 'La calidad del análisis depende de la correcta colocación de marcadores. Por eso la capacitación es parte de cada implementación.',
        gallery: [
          'Captura con marcadores en el laboratorio',
          'Marcadores sobre el cuerpo para el modelo biomecánico',
          'Cámaras de captura de movimiento',
          'Cámara Vicon',
          'Análisis de movimiento con tableta',
        ],
        related: 'polygon',
      },
      reports: {
        name: 'Nexus Reports',
        maker: 'Vicon',
        tagline: 'Reportes en PDF dentro de Nexus',
        class: 'Módulo de reportes de Nexus',
        lead: 'Nexus Reports es el generador de reportes en PDF de Nexus. Se arrastran y se sueltan gráficos, video, imágenes, vistas 3D y notas hasta armar el reporte.',
        features: [
          'Armado de reportes arrastrando y soltando gráficos, video, imágenes, vistas 3D y notas',
          'Plantillas de marcha, movimiento funcional, cambio de dirección, lanzamiento de béisbol y comparativo',
          'Salida en PDF, dentro del mismo flujo de trabajo de Nexus',
        ],
        audience: [
          'Laboratorios de análisis de la marcha',
          'Biomecánica deportiva e investigación',
          'Equipos de rehabilitación',
        ],
        needs: [
          'Vicon Nexus',
          'PC con Windows',
        ],
        note: 'Nexus Reports no es un dispositivo médico ni sirve para diagnóstico. Se usa dentro de Nexus.',
        gallery: [
          'Informe de análisis de marcha en Polygon',
        ],
        related: 'nexus',
      },
      polygon: {
        name: 'Polygon',
        maker: 'Vicon',
        tagline: 'Informes clínicos de marcha',
        class: 'Software de informes',
        lead: 'Polygon toma los datos procesados en Nexus y los convierte en informes de análisis de marcha claros, listos para el equipo médico y para el paciente.',
        features: [
          'Informes de marcha según prácticas clínicas establecidas',
          'Importación del modelo cinemático procesado en Nexus',
          'Gráficos comparables entre lados y sesiones',
          'Pensado para comunicar resultados al equipo médico y al paciente',
        ],
        audience: [
          'Laboratorios de análisis clínico de la marcha',
          'Equipos de ortopedia y rehabilitación',
          'Investigación en biomecánica',
        ],
        needs: ['Datos procesados en Vicon Nexus', 'PC con Windows'],
        note: 'Polygon trabaja junto con Nexus: la captura y el procesamiento se hacen en Nexus y el informe en Polygon.',
        gallery: [
          'Informe de análisis de marcha en Polygon',
          'Captura de carrera en el laboratorio',
          'Análisis de la marcha en cinta',
        ],
        related: 'nexus',
      },
    },
  },
  footer: {
    legal: 'NecApp es una empresa de Necod Argentina SRL.',
    marks: 'Vicon, Nexus, Polygon, Capture.U, Blue Trident, NeuroEars, Anna y Thera son marcas de sus respectivos titulares.',
    rights: 'Todos los derechos reservados.',
  },
  cookies: {
    text: 'Usamos cookies de medición para saber qué contenidos son útiles. ¿Nos permite usarlas?',
    accept: 'Aceptar',
    reject: 'Rechazar',
  },
  whatsappFloat: 'Escríbanos por WhatsApp',
};

export default es;
export type Dict = typeof es;
