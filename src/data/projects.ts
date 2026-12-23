export type ProjectCategory =
  | "Full-Stack & Producto"
  | "IA & Herramientas"
  | "Fintech & Sistemas";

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
  blueprintVariant?: "mcp" | "coins";
  screenshots?: {
    src: string;
    alt: string;
    caption: string;
  }[];
  problem: string;
  productDecisions: string[];
  architectureNotes: string[];
  outcomes: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "chrono-parking",
    code: "CASO 01",
    title: "Chrono Parking",
    category: "Full-Stack & Producto",
    year: "2024–2026",
    role: "Cofundador · Full-Stack & Producto",
    client: "ChronoSoft Colombia",
    impactMetric: "3 sedes activas · < 3s por ingreso",
    tagline: "De la barrera y la cámara LPR al cierre contable sin descuadres.",
    summary:
      "Plataforma SaaS integral de parqueaderos con lectura automática de placas, agente local de impresión térmica de alta velocidad, tarifas flexibles, mensualidades y analítica en tiempo real.",
    stack: ["Next.js", "React + Vite", "NestJS", "PostgreSQL", "Docker", "ESC/POS", "LPR"],
    liveUrl: "https://chronosoft.com.co/chrono-park",
    screenshots: [
      {
        src: "/work/chrono-park-dashboard.png",
        alt: "Panel analítico real de Chrono Parking con transacciones e ingresos por tipo de vehículo",
        caption: "Panel ejecutivo: transacciones, ticket promedio e ingresos por tipo de vehículo.",
      },
      {
        src: "/work/chrono-park-home.png",
        alt: "Panel principal de módulos operativos de Chrono Parking",
        caption: "Panel operativo: mensualidades, convenios, ingresos/salidas, cobro y cierres.",
      },
    ],
    problem:
      "Los parqueaderos tradicionales pierden dinero silenciosamente por filas en horas pico, errores manuales al digitar placas, tarifas complejas mal aplicadas y cierres de turno imposibles de auditar.",
    productDecisions: [
      "Flujo de portería orientado a teclado para registrar entradas en menos de 3 segundos con cero clics innecesarios.",
      "Separación clara entre operación en turno (alto contraste para casetas) y analítica gerencial en vivo.",
      "Arquitectura modular que agrupa mensualidades, convenios, listas blanca/negra y arqueos sin abrumar al operario.",
    ],
    architectureNotes: [
      "Agente local de impresión térmica (58mm/80mm) conectado al flujo web con logos optimizados de ~4 KB.",
      "Integración con cámaras LPR para reconocimiento automático de placa y clasificación de vehículo.",
      "Backend en NestJS + PostgreSQL contenedorizado en Docker con trazabilidad completa de turnos y pagos.",
    ],
    outcomes: [
      "3 parqueaderos operando activamente en producción con Chrono Parking.",
      "Registro de ingreso y tiquete térmico impreso en menos de 3 segundos.",
      "Arqueo de caja exacto por operario con despliegue en 2 a 5 días hábiles.",
    ],
  },
  {
    slug: "chrono-pos",
    code: "CASO 02",
    title: "Chrono POS",
    category: "Full-Stack & Producto",
    year: "2025–2026",
    role: "Cofundador · Full-Stack & Frontend",
    client: "ChronoSoft Colombia",
    impactMetric: "Cobro en 3 clics · Caja conciliada",
    tagline: "Punto de venta veloz para que el cajero mire al cliente, no a menús confusos.",
    summary:
      "Sistema POS para comercios con búsqueda instantánea de catálogo, inventario sincronizado en tiempo real, múltiples medios de pago y cierres de caja exactos por turno.",
    stack: ["Angular", "Next.js", "TypeScript", "NestJS", "PostgreSQL", "Docker"],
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
        caption: "Gestión de ítems con indicadores de inventario activo, impuestos y filtros rápidos.",
      },
    ],
    problem:
      "Los puntos de venta heredados saturan al cajero con formularios lentos y fallan al conciliar pagos mixtos (efectivo, transferencias y datáfono) al final del turno.",
    productDecisions: [
      "Diseño dividido en 2 zonas claras: búsqueda rápida de catálogo a la izquierda y carrito/cobro persistente a la derecha.",
      "Indicadores inmediatos de estado de caja, ventas del día y transacciones visibles sin salir de la pantalla de cobro.",
      "Gestión de catálogo e inventario optimizada para actualizar precios, categorías e impuestos en segundos.",
    ],
    architectureNotes: [
      "Arquitectura modular preparada para operación multisede e inventario sincronizado en PostgreSQL.",
      "Conciliación automática de medios de pago en apertura, movimientos y cierre de turno.",
    ],
    outcomes: [
      "Curva de aprendizaje menor a 1 hora para nuevos cajeros.",
      "Cierres de turno exactos separando efectivo, tarjetas y transferencias.",
    ],
  },
  {
    slug: "chrono-mcp",
    code: "CASO 03",
    title: "Chrono UI & Servidor MCP",
    category: "IA & Herramientas",
    year: "2025–2026",
    role: "Cofundador · Full-Stack / AI Developer",
    client: "ChronoSoft Colombia",
    impactMetric: "Contexto exacto para agentes IA",
    tagline: "Conectando el sistema de diseño directamente a agentes de desarrollo vía MCP.",
    summary:
      "Servidor Model Context Protocol (MCP) propio y ecosistema de herramientas de IA que expone tokens, componentes y patrones reales de ChronoSoft para generar interfaces consistentes sin improvisación.",
    stack: ["TypeScript", "Node.js", "MCP", "Next.js", "Tailwind CSS", "Agentes de IA", "n8n"],
    liveUrl: "https://ui.chronosoft.com.co",
    blueprintVariant: "mcp",
    problem:
      "Al usar asistentes de programación para construir nuevas pantallas y módulos SaaS, los modelos solían inventar clases, romper la consistencia visual o desconocer los contratos internos de cada componente.",
    productDecisions: [
      "Diseño de herramientas MCP atómicas para consultar catálogo de componentes, props reales, tokens de color y ejemplos listos para usar.",
      "Integración fluida con el flujo diario de desarrollo para reducir retrabajo manual en revisiones de interfaz.",
      "Estandarización de guías de arquitectura y accesibilidad consumibles tanto por humanos como por agentes de IA.",
    ],
    architectureNotes: [
      "Servidor MCP en TypeScript / Node.js con esquemas tipados y respuestas estructuradas de bajo consumo de tokens.",
      "Sincronización directa con la fuente de verdad de Chrono UI y automatización de tareas operativas con n8n.",
    ],
    outcomes: [
      "Generación de pantallas y módulos consistentes con el sistema de diseño desde el primer intento.",
      "Menor tiempo de iteración al lanzar nuevas funcionalidades en Chrono Parking y Chrono POS.",
      "Base reutilizable para flujos con agentes de IA conectados a herramientas internas.",
    ],
  },
  {
    slug: "coins-pay",
    code: "CASO 04",
    title: "Coins Pay & Sistema de Diseño",
    category: "Fintech & Sistemas",
    year: "2024–2025",
    role: "Full-Stack Developer · Sistema de Diseño",
    client: "Coins Tech Colombia",
    impactMetric: "100–200 pagos/día · +10 interfaces",
    tagline: "Pagos web móviles con Wompi y un sistema de diseño unificado en AWS.",
    summary:
      "Experiencia web de pago para sesiones de parqueo en múltiples sedes sin descargar apps, acompañada de un sistema de diseño que estandarizó más de 10 interfaces operativas y administrativas.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Wompi", "AWS", "Sistema de Diseño"],
    liveUrl: "https://pay.coins-colombia.com",
    blueprintVariant: "coins",
    problem:
      "Los usuarios debían pagar sesiones de parqueo desde su celular en segundos sin instalar apps, mientras los paneles internos crecían sin consistencia visual ni componentes compartidos.",
    productDecisions: [
      "Flujo de pago móvil con fricción mínima: escanear QR, validar tarifa y pagar con Wompi en pocos toques.",
      "Sistema de diseño reutilizable con tokens y componentes accesibles que unificó +10 pantallas internas y de cliente.",
      "Optimización de peso y carga progresiva para operar con señal débil en sótanos y parqueaderos.",
    ],
    architectureNotes: [
      "Integración segura con pasarela Wompi, webhooks de confirmación y manejo multi-sede.",
      "Despliegue escalable en AWS con tiempos de respuesta estables bajo picos de salida.",
    ],
    outcomes: [
      "100 a 200 transacciones diarias estables en producción.",
      "Consistencia visual y mayor velocidad de entrega en más de 10 interfaces.",
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
