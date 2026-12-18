export type PhaseId = 'enfocar' | 'corregir' | 'innovar' | 'ejecutar';

export type PainOption =
  | 'Márgenes bajos'
  | 'Procesos lentos'
  | 'Desorden operativo'
  | 'Otro';

export type ModalityChoice = 'Remoto' | 'Presencial';
export type ScopeChoice = 'Puntual' | 'Integral';

export interface MethodologyPhase {
  id: PhaseId;
  number: string;
  title: string;
  subtitle: string;
  accentClass: string;
  accentHex: string;
  summary: string;
  bullets: string[];
  neaOutcome: string;
}

export interface ModalityQuadrant {
  id: string;
  modality: ModalityChoice;
  scope: ScopeChoice;
  modalityLabel: string;
  scopeLabel: string;
  title: string;
  subtitle: string;
  accentClass: string;
  bullets: string[];
  idealFor: string;
}

export interface PainPoint {
  id: string;
  index: string;
  title: string;
  painValue: PainOption;
  description: string;
  symptom: string;
  impact: string;
}

export const SYSTEM_DIAGRAM_SRC = '/assets/aistudio/diagrama_5741fd89.jpg';
export const MODALITY_DIAGRAM_SRC = '/assets/aistudio/modalidad_de_trabajo_2e827304.jpg';

export const METHODOLOGY_PHASES: MethodologyPhase[] = [
  {
    id: 'enfocar',
    number: '01',
    title: 'Enfocar',
    subtitle: 'Claridad estratégica',
    accentClass: 'card-accent-teal',
    accentHex: '#0E7C7B',
    summary:
      'Antes de acelerar o invertir en tecnología, alineamos el modelo de negocio con los segmentos y productos que realmente dejan margen.',
    bullets: [
      'Business Model Canvas aplicado a tu realidad comercial',
      'Análisis FODA & PESTEL frente a las asimetrías regionales',
      'Definición nítida de propuesta de valor y unidad económica',
    ],
    neaOutcome: 'Dejás de dispersar capital y equipo en líneas que facturan volumen pero no generan caja.',
  },
  {
    id: 'corregir',
    number: '02',
    title: 'Corregir',
    subtitle: 'Eficiencia y salud interna',
    accentClass: 'card-accent-steel',
    accentHex: '#4B6584',
    summary:
      'Detectamos dónde se traba la operación, dónde se duplican tareas y qué costos ocultos están comiendo la rentabilidad.',
    bullets: [
      'Mapeo de procesos críticos de punta a punta',
      'Análisis de datos operativos, mermas y tiempos muertos',
      'Gestión del cambio para alinear mandos medios y equipo',
    ],
    neaOutcome: 'Visibilidad real sobre costos, responsabilidades claras y menos urgencias diarias en dirección.',
  },
  {
    id: 'innovar',
    number: '03',
    title: 'Innovar',
    subtitle: 'Evolución pragmática',
    accentClass: 'card-accent-cyan',
    accentHex: '#0891B2',
    summary:
      'Incorporamos tecnología, automatización e Inteligencia Artificial sobre procesos ya ordenados para multiplicar la capacidad sin inflar la estructura.',
    bullets: [
      'Automatización de flujos administrativos e IA aplicada',
      'Adopción de buenas prácticas y tableros de control claros',
      'Optimización operativa sin inversiones sobredimensionadas',
    ],
    neaOutcome: 'Equipos liberados de carga manual repetitiva y decisiones respaldadas por tableros en tiempo real.',
  },
  {
    id: 'ejecutar',
    number: '04',
    title: 'Ejecutar',
    subtitle: 'Garantía de resultados',
    accentClass: 'card-accent-navy',
    accentHex: '#0F1E36',
    summary:
      'Un plan guardado en una carpeta no cambia el balance. Bajamos la estrategia a piso de planta, depósito u oficina junto a tu gente.',
    bullets: [
      'Disciplina operativa con enfoque Lean Six Sigma',
      'Gestión de proyectos con hitos medibles y responsables',
      'Acompañamiento directo de equipos en la implementación',
    ],
    neaOutcome: 'Mejoras sostenidas en el tiempo que se reflejan directamente en el margen operativo neto.',
  },
];

export const MODALITY_QUADRANTS: ModalityQuadrant[] = [
  {
    id: 'remoto-puntual',
    modality: 'Remoto',
    scope: 'Puntual',
    modalityLabel: 'Remoto · Agilidad sin distancias',
    scopeLabel: 'Consultas e informes puntuales',
    title: 'Asesoría exprés y revisión de tableros',
    subtitle: 'Intervención rápida por videollamada para destrabar decisiones.',
    accentClass: 'card-accent-teal',
    bullets: [
      'Diagnóstico rápido en videollamada 1:1 o con responsables',
      'Análisis de métricas clave, costos y márgenes',
      'Recomendaciones inmediatas accionables',
    ],
    idealFor: 'Ideal para validar una decisión estratégica o detectar fugas puntuales en pocos días.',
  },
  {
    id: 'presencial-puntual',
    modality: 'Presencial',
    scope: 'Puntual',
    modalityLabel: 'Presencial · En el terreno',
    scopeLabel: 'Consultas e informes puntuales',
    title: 'Inspección de procesos y auditoría in situ',
    subtitle: 'Relevamiento directo en tu empresa para ver lo que los números no muestran.',
    accentClass: 'card-accent-steel',
    bullets: [
      'Recorrido de planta, depósito u oficinas comerciales',
      'Entrevistas en terreno con responsables de área',
      'Informe ejecutivo de cuellos de botella y prioridades',
    ],
    idealFor: 'Ideal cuando sentís fricción operativa en el día a día y necesitás una mirada externa objetiva.',
  },
  {
    id: 'remoto-integral',
    modality: 'Remoto',
    scope: 'Integral',
    modalityLabel: 'Remoto · Agilidad sin distancias',
    scopeLabel: 'Proyectos integrales',
    title: 'Seguimiento de mejora continua y gestión a distancia',
    subtitle: 'Acompañamiento estructurado por hitos para ordenar procesos e incorporar IA.',
    accentClass: 'card-accent-cyan',
    bullets: [
      'Reuniones periódicas de avance con dirección y líderes',
      'Automatización de flujos operativos con IA y tableros',
      'Control de KPI compartidos semana a semana',
    ],
    idealFor: 'Ideal para empresas del NEA que buscan orden y automatización continua con ritmo ágil.',
  },
  {
    id: 'presencial-integral',
    modality: 'Presencial',
    scope: 'Integral',
    modalityLabel: 'Presencial · En el terreno',
    scopeLabel: 'Proyectos integrales',
    title: 'Liderazgo de transformación operativa codo a codo',
    subtitle: 'Transformación integral dentro de la empresa junto a tu directorio y equipos.',
    accentClass: 'card-accent-navy',
    bullets: [
      'Talleres prácticos de optimización Lean con el personal',
      'Acompañamiento presencial en planta y oficinas',
      'Gestión del cambio real hasta consolidar el nuevo estándar',
    ],
    idealFor: 'Ideal para empresas en expansión o reestructuración que necesitan ejecución garantizada.',
  },
];

export const NEA_PAIN_POINTS: PainPoint[] = [
  {
    id: 'fugas',
    index: '01',
    title: 'Fugas de dinero ocultas',
    painValue: 'Márgenes bajos',
    description:
      'Mermas no medidas, retrabajos silenciosos, compras urgentes sin planificación y desvíos en costos logísticos que erosionan la rentabilidad aunque las ventas acompañen.',
    symptom: 'Facturás igual o más que el año pasado, pero a fin de mes la caja queda cada vez más justa.',
    impact: 'Auditoría de procesos y matriz de costos para recuperar margen retenido puertas adentro.',
  },
  {
    id: 'incendios',
    index: '02',
    title: 'Procesos que dependen de "apagar incendios"',
    painValue: 'Procesos lentos',
    description:
      'Cuando cada excepción escala al dueño o a los gerentes, la dirección pierde foco estratégico y el negocio queda atrapado en la urgencia permanente.',
    symptom: 'Si te ausentás una semana, las decisiones operativas se frenan o se resuelven a criterio individual.',
    impact: 'Estandarización Lean y tableros de seguimiento simples para delegar con control real.',
  },
  {
    id: 'resistencia',
    index: '03',
    title: 'Resistencia operativa a los cambios',
    painValue: 'Desorden operativo',
    description:
      'Herramientas que nadie usa, planillas paralelas y medidas que se anuncian en directorio pero mueren en la rutina por falta de acompañamiento en el terreno.',
    symptom: 'Ya intentaste implementar software o nuevas reglas, pero el equipo vuelve a trabajar "como siempre".',
    impact: 'Gestión del cambio codo a codo con responsables de área e implementación gradual medible.',
  },
];
