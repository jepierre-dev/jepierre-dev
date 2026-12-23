export type ProjectCategory = "Product & UX" | "Full-Stack" | "Industrial & Hardware";

export interface CaseStudy {
  slug: string;
  code: string;
  title: string;
  category: ProjectCategory;
  year: string;
  role: string;
  client: string;
  impactMetric: string;
  tagline: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
  screenshots?: {
    src: string;
    alt: string;
    caption: string;
  }[];
  problem: string;
  uxDecisions: string[];
  architectureNotes: string[];
  outcomes: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "chrono-parking",
    code: "CASE 01",
    title: "Chrono Parking",
    category: "Product & UX",
    year: "2024–2026",
    role: "Cofundador · UX & Full-Stack",
    client: "ChronoSoft Colombia",
    impactMetric: "< 3s por ingreso · LPR + Tiquetes",
    tagline: "De la barrera y la cámara LPR al cierre contable sin descuadres.",
    summary:
      "Plataforma integral de parqueaderos con lectura automática de placas, impresión térmica local de alta velocidad, tarifas flexibles, mensualidades y analítica en tiempo real.",
    stack: ["Next.js", "React + Vite", "NestJS", "PostgreSQL", "Docker", "ESC/POS"],
    liveUrl: "https://chronosoft.com.co/chrono-park",
    screenshots: [
      {
        src: "/work/chrono-park-dashboard.png",
        alt: "Dashboard analítico real de Chrono Parking con transacciones e ingresos por tipo de vehículo",
        caption: "Dashboard ejecutivo: transacciones, ticket promedio e ingresos por tipo de vehículo.",
      },
      {
        src: "/work/chrono-park-home.png",
        alt: "Panel principal de módulos operativos de Chrono Parking",
        caption: "Hub operativo: mensualidades, convenios, ingresos/salidas, cobro y cierres.",
      },
    ],
    problem:
      "Los parqueaderos tradicionales pierden dinero silenciosamente por filas en horas pico, errores manuales al digitar placas, tarifas complejas mal aplicadas y cierres de turno imposibles de auditar.",
    uxDecisions: [
      "Flujo de portería diseñado para operar con teclado en menos de 3 segundos y cero clics innecesarios.",
      "Separación clara entre operación en turno (modo de alto contraste para casetas) y analítica gerencial.",
      "Jerarquía visual modular que agrupa mensualidades, convenios, listas blanca/negra y arqueos sin abrumar al operario.",
    ],
    architectureNotes: [
      "Agente local de impresión térmica (58mm/80mm) conectado al flujo web con logos optimizados de ~4 KB.",
      "Integración con cámaras LPR para captura automática de placa y tipo de vehículo.",
      "Backend estructurado en NestJS + PostgreSQL con trazabilidad completa de turnos y pagos.",
    ],
    outcomes: [
      "Registro de ingreso y tiquete impreso en menos de 3 segundos.",
      "Arqueo de caja exacto por operario con historial auditable.",
      "Puesta en marcha en parqueaderos reales en 2 a 5 días hábiles.",
    ],
  },
  {
    slug: "aurum-suite",
    code: "CASE 02",
    title: "AURUM Suite & API",
    category: "Industrial & Hardware",
    year: "2025–2026",
    role: "Full-Stack & UX Lead",
    client: "Sun Valley Investments",
    impactMetric: "2h/día ahorradas · +50 usuarios",
    tagline: "Trazabilidad minera de punta a punta conectando laboratorio, básculas y planta.",
    summary:
      "Ecosistema web/móvil y backend en tiempo real que conecta básculas camioneras, elevadoras, impresoras y laboratorio bajo control de acceso RBAC.",
    stack: ["Flutter", "Dart", "NestJS", "PostgreSQL", "WebSockets", "Azure"],
    problem:
      "La trazabilidad del procesamiento de oro dependía de registros manuales desconectados entre básculas, laboratorio y compras, generando reprocesos diarios de más de 2 horas para el equipo.",
    uxDecisions: [
      "Interfaces táctiles en Flutter pensadas para operación en planta industrial con lectura rápida bajo condiciones reales de campo.",
      "Estados en vivo vía WebSockets para ver lecturas de básculas e impresiones sin recargar pantallas.",
      "Control de acceso RBAC limpio: cada rol ve exactamente las acciones y datos que necesita para su turno.",
    ],
    architectureNotes: [
      "Integración directa en tiempo real con impresoras, básculas camioneras y elevadoras.",
      "API robusta en NestJS + PostgreSQL desplegada en Microsoft Azure.",
      "Automatización de compras y titulaciones con validación de punta a punta.",
    ],
    outcomes: [
      "Ahorro comprobado de 2 horas diarias para más de 10 personas en compras y titulaciones.",
      "Más de 50 usuarios operando sobre una única fuente de verdad en producción.",
      "Reducción drástica de errores de transcripción entre planta y laboratorio.",
    ],
  },
  {
    slug: "chrono-pos",
    code: "CASE 03",
    title: "Chrono POS",
    category: "Product & UX",
    year: "2025–2026",
    role: "Cofundador · Product & Frontend",
    client: "ChronoSoft Colombia",
    impactMetric: "Cobro en 3 clics · Caja conciliada",
    tagline: "Punto de venta veloz para que el cajero mire al cliente, no a menús confusos.",
    summary:
      "Sistema POS para retail y comercios con búsqueda instantánea de catálogo, inventario en tiempo real, múltiples medios de pago y cierres de caja por turno.",
    stack: ["Angular", "Next.js", "TypeScript", "NestJS", "PostgreSQL"],
    liveUrl: "https://chronosoft.com.co/chrono-pos",
    screenshots: [
      {
        src: "/work/chrono-pos-sales.png",
        alt: "Pantalla real de punto de venta y facturación de Chrono POS",
        caption: "Vista de caja: catálogo filtrable, carrito en vivo y selector de medios de pago.",
      },
      {
        src: "/work/chrono-pos-catalog.png",
        alt: "Administración real de catálogo e inventario en Chrono POS",
        caption: "Gestión de ítems con KPIs de inventario activo, impuestos y filtros rápidos.",
      },
    ],
    problem:
      "Los puntos de venta heredados saturan al cajero con formularios lentos y fallan al conciliar pagos mixtos (efectivo, transferencias y datáfono) al final del turno.",
    uxDecisions: [
      "Layout dividido en 2 zonas claras: búsqueda rápida de catálogo a la izquierda y carrito/cobro persistente a la derecha.",
      "Indicadores inmediatos de estado de caja, ventas del día y transacciones visibles sin salir de la venta.",
      "Flujo de alta de productos y categorías limpio para que un administrador actualice precios en segundos.",
    ],
    architectureNotes: [
      "Arquitectura modular preparada para operación multisede e inventario sincronizado.",
      "Separación automática de medios de pago en apertura y cierre de turno.",
    ],
    outcomes: [
      "Curva de aprendizaje menor a 1 hora para nuevos cajeros.",
      "Cierres de turno exactos separando efectivo, tarjetas y transferencias.",
    ],
  },
  {
    slug: "coins-pay",
    code: "CASE 04",
    title: "Coins Pay & Design System",
    category: "Full-Stack",
    year: "2024–2025",
    role: "Full-Stack & Design System Lead",
    client: "Coins Tech Colombia",
    impactMetric: "100–200 tx/día · +10 interfaces",
    tagline: "Pagos web mobile-first con Wompi y un sistema de diseño unificado.",
    summary:
      "Experiencia web de pago para sesiones de parqueo en múltiples sedes, acompañada de un Design System que estandarizó más de 10 interfaces operativas y administrativas.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Wompi", "AWS"],
    problem:
      "Los usuarios debían pagar sesiones de parqueo desde su celular en segundos sin instalar apps, mientras los paneles internos crecían sin consistencia visual ni patrones compartidos.",
    uxDecisions: [
      "Flujo mobile-first de fricción mínima: escanear, verificar tarifa y pagar con Wompi en pocos toques.",
      "Creación de un Design System reutilizable que redujo la inconsistencia y aceleró el desarrollo de +10 pantallas.",
      "Optimización de assets y tiempos de carga para conexiones móviles en sótanos y parqueaderos.",
    ],
    architectureNotes: [
      "Integración segura con pasarela Wompi para pagos en múltiples sedes.",
      "Backend y servicios optimizados desplegados en AWS.",
    ],
    outcomes: [
      "100 a 200 transacciones diarias estables en producción.",
      "Consistencia visual y mejor usabilidad en más de 10 interfaces internas y de cliente.",
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
