export type Project = {
  title: string;
  description: string;
  role: string;
  focus: string;
  tags: readonly string[];
  outcomes?: readonly string[];
};

export const site = {
  person: {
    name: 'Alicia',
    role: 'Product / UX Content / Product Designer',
    location: 'Remoto · Chile',
    contact: {
      email: 'hola@alicia.design',
      emailHref: 'mailto:hola@alicia.design',
      linkedinHref: 'https://www.linkedin.com/in/alicia',
    },
  },
  hero: {
    kicker: 'Diseño + contenido + producto, con foco en impacto',
    title: 'Hola, soy Alicia y diseño productos que funcionan.',
    subtitle:
      'Trabajo con equipos para convertir estrategia en experiencias claras: desde el descubrimiento y la narrativa, hasta decisiones de producto, diseño y contenido que se sostienen en datos.',
    aside:
      'Me muevo cómoda entre discovery, definición y entrega. Mi fuerte: aterrizar lo complejo, alinear criterios y dejar un producto mejor que ayer.',
    highlights: [
      'Pensamiento de producto (priorizar, medir, iterar)',
      'UX writing y estrategia de contenido',
      'Diseño de flujos y sistemas escalables',
    ],
    stats: [
      { label: 'Foco', value: 'claridad + resultados' },
      { label: 'Trabajo con', value: 'PM, Dev, Data, Marketing' },
      { label: 'Modo', value: 'end-to-end, colaborativo' },
    ],
  },
  about: {
    summary:
      'Soy Product Designer con perfil híbrido: diseño interacción y UI, pero también defino estructura, tono y criterios de contenido. Me importa el impacto: que el producto sea más fácil de entender, más rápido de usar y más confiable para tomar decisiones.',
    principles: [
      {
        title: 'Criterio antes que “pantallas”',
        description:
          'Parto por entender objetivos, restricciones y señales de éxito. El diseño es la consecuencia.',
      },
      {
        title: 'Lenguaje como parte del sistema',
        description:
          'El contenido no se “rellena” al final: modela comportamiento, reduce dudas y mejora conversión.',
      },
      {
        title: 'Colaboración real',
        description:
          'Facilito decisiones con equipos: workshops, mapas, prototipos y entregables accionables.',
      },
      {
        title: 'Entrega medible',
        description:
          'Defino qué cambia, cómo se prueba y cómo se mide: antes y después.',
      },
    ],
  },
  services: {
    intro:
      'Puedo integrarme a tu equipo o acompañar proyectos puntuales. Mi aporte es unir estrategia, contenido y diseño para mover métricas y mejorar experiencia.',
    items: [
      {
        title: 'Product Design',
        description:
          'Diseño de flujos, IA, UI y prototipos. Decisiones justificadas y handoff ordenado.',
        tags: ['Flows', 'UI', 'Prototipos', 'Design systems'],
      },
      {
        title: 'UX Content / Content Strategy',
        description:
          'Microcopy, voz y tono, estructura de contenido, mensajes de error y vacíos, onboarding.',
        tags: ['UX writing', 'Voz y tono', 'Onboarding', 'Contenido'],
      },
      {
        title: 'Product thinking',
        description:
          'Definición de problema, hipótesis, priorización, trade-offs y criterios de éxito.',
        tags: ['Discovery', 'Métricas', 'Priorización', 'Estrategia'],
      },
      {
        title: 'Research & discovery',
        description:
          'Entrevistas, síntesis, journeys y pruebas rápidas para reducir riesgo y alinear al equipo.',
        tags: ['Entrevistas', 'Journey maps', 'Testing', 'Insights'],
      },
    ],
  },
  projects: {
    intro:
      'Ejemplos (modulares) listos para escalar a casos completos con contexto, proceso y resultados. Aquí priorizo mostrar el tipo de impacto y el rol que suelo tomar.',
    items: [
      {
        title: 'Rediseño de onboarding para producto B2B',
        description:
          'Simplifiqué el flujo inicial y el contenido clave para que las personas entiendan valor y actúen más rápido.',
        role: 'Product Designer + UX Content',
        focus: 'Onboarding, microcopy, reducción de fricción',
        tags: ['Onboarding', 'UX writing', 'Prototipos', 'Activation'],
        outcomes: [
          'Reduje pasos y decisiones ambiguas con copy + UI más explícitos.',
          'Alineé a PM/Dev en criterios de “listo” y medición post-lanzamiento.',
          'Dejé un patrón reusable para futuras incorporaciones de features.',
        ],
      },
      {
        title: 'Sistema de mensajes, estados y errores',
        description:
          'Estandaricé estados vacíos, errores y feedback para mejorar comprensión y reducir tickets.',
        role: 'UX Content + Design systems (colaborando con Frontend)',
        focus: 'Consistencia, accesibilidad, confianza',
        tags: ['Design system', 'Contenido', 'Accesibilidad', 'UI patterns'],
        outcomes: [
          'Unifiqué tono y estructura: qué pasó, por qué importa, qué hacer ahora.',
          'Mejoré legibilidad y contraste en componentes críticos (error/success).',
        ],
      },
      {
        title: 'Arquitectura de información para sección “Cuenta”',
        description:
          'Reorganicé navegación y contenido para que tareas frecuentes se encuentren sin fricción.',
        role: 'Product Designer',
        focus: 'IA, navegación, contenido orientado a tareas',
        tags: ['IA', 'Navegación', 'Usabilidad', 'Contenido'],
        outcomes: [
          'Ordené por tareas (no por jerga interna) y reduje duplicidad de opciones.',
          'Definí etiquetas claras y microcopy consistente para settings sensibles.',
        ],
      },
      {
        title: 'Discovery para feature de pagos (MVP)',
        description:
          'Facilité discovery para definir alcance, riesgos y un MVP medible sin sobre-diseñar.',
        role: 'Facilitación + Product thinking',
        focus: 'Discovery, priorización, definición de MVP',
        tags: ['Discovery', 'Workshops', 'Priorización', 'MVP'],
        outcomes: [
          'Consolidé insights en hipótesis, escenarios y métricas de éxito.',
          'Aterrizamos un MVP con trade-offs explícitos y plan de iteración.',
        ],
      },
    ],
  },
  contact: {
    title: 'Si necesitas claridad y criterio, conversemos.',
    description:
      'Me interesan productos con complejidad real: flujos críticos, contenido sensible y decisiones que requieren alineamiento entre equipos.',
    availability:
      'Disponible para proyectos, consultoría o roles de Product/UX Content Design. Ideal si buscas alguien que conecte estrategia, contenido y producto con ejecución cuidada.',
  },
} as const;
