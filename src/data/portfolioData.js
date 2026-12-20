/**
 * ============================================================================
 * PORTAFOLIO DE MAYCOL SACARI — ARCHIVO CENTRAL DE DATOS
 * ============================================================================
 * Única fuente de verdad para todo el contenido del sitio.
 * ============================================================================
 */

export const PROFILE = {
  name: 'Maycol Sacari',
  handle: '@Maycolsac',
  role: 'Estudiante de Ingeniería de Software',
  badge: 'Ingeniería de Software • Portafolio',
  avatarImage: './images/maycol.png',
  aboutAvatarImage: './images/maycol-about.png',
  aboutCharacterImage: './images/okarun-3.png',
  heroTagline:
    'Desarrollo de software, aplicaciones web y móviles, y arquitectura de bases de datos con enfoque limpio, escalable y moderno.',
  aboutTitle: 'Lo que hago',
  aboutLead:
    'Transformo requerimientos técnicos en soluciones digitales claras, funcionales y mantenibles.',
  aboutParagraphs: [
    'Como estudiante de Ingeniería de Software, me enfoco en el desarrollo full-stack: interfaces web rápidas con React, aplicaciones móviles multiplataforma y modelado relacional eficiente en bases de datos.',
    'Combino buenas prácticas de ingeniería (arquitectura modular, control de versiones con Git y código legible) con experiencias interactivas sobrias y fluidas.',
  ],
  pillars: [
    {
      code: '01',
      title: 'Desarrollo Web & UI 3D',
      description:
        'Interfaces con React, Vite, Tailwind CSS, Framer Motion y escenas interactivas con Spline.',
    },
    {
      code: '02',
      title: 'Apps Móviles',
      description:
        'Aplicaciones multiplataforma con React Native orientadas a rendimiento y experiencia de usuario.',
    },
    {
      code: '03',
      title: 'Backend & Datos',
      description:
        'Lógica de servidor con JavaScript/TypeScript y Python respaldada por esquemas en PostgreSQL.',
    },
  ],
};

/**
 * ============================================================================
 * TEMAS / MODOS DE PERSONAJE (PALETA NEUTRA Y SOBRIA)
 * ============================================================================
 */
export const AURA_THEMES = {
  okarun: {
    id: 'okarun',
    name: 'Okarun',
    shortName: 'Okarun',
    series: 'Dandadan',
    characterName: 'Okarun',
    characterImage: './images/okarun-2.png',
    quote: 'Precisión, velocidad y enfoque constante en cada entrega.',
    primary: '#B89564',
    secondary: '#A1A1AA',
    glow: 'rgba(184, 149, 100, 0.18)',
    secondaryGlow: 'rgba(161, 161, 170, 0.12)',
    surfaceTint: 'rgba(255, 255, 255, 0.04)',
    borderAccent: 'rgba(255, 255, 255, 0.16)',
    effectMode: 'velocity',
  },
  spiderverse: {
    id: 'spiderverse',
    name: 'Spider-Man',
    shortName: 'Spider-Man',
    series: 'Spider-Verse',
    characterName: 'Spider-Man',
    characterImage: './images/spiderman.png',
    quote: 'Versatilidad técnica para resolver problemas desde cualquier ángulo.',
    primary: '#9E4752',
    secondary: '#8599AB',
    glow: 'rgba(158, 71, 82, 0.18)',
    secondaryGlow: 'rgba(133, 153, 171, 0.14)',
    surfaceTint: 'rgba(255, 255, 255, 0.04)',
    borderAccent: 'rgba(255, 255, 255, 0.16)',
    effectMode: 'halftone',
  },
  denji: {
    id: 'denji',
    name: 'Denji',
    shortName: 'Denji',
    series: 'Chainsaw Man',
    characterName: 'Denji',
    characterImage: './images/denji.png',
    quote: 'Determinación directa para construir software sin rodeos.',
    primary: '#B0744F',
    secondary: '#9CA3AF',
    glow: 'rgba(176, 116, 79, 0.18)',
    secondaryGlow: 'rgba(156, 163, 175, 0.13)',
    surfaceTint: 'rgba(255, 255, 255, 0.04)',
    borderAccent: 'rgba(255, 255, 255, 0.16)',
    effectMode: 'chainsaw',
  },
};

/**
 * ============================================================================
 * ESCENAS 3D DE SPLINE (https://app.spline.design/home)
 * ============================================================================
 * Si agregas una URL `.splinecode` aquí, se renderizará el modelo 3D de Spline.
 * Si está vacío (''), se muestra tu retrato interactivo con transformación al
 * pasar el cursor sobre tu foto.
 */
export const SPLINE_SCENES = {
  heroDefault: '',
  byAura: {
    okarun: '',
    spiderverse: '',
    denji: '',
  },
};

/**
 * ============================================================================
 * STACK TÉCNICO
 * ============================================================================
 */
export const SKILLS = [
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    rank: 'Principal',
    level: 70,
    iconKey: 'react',
    summary:
      'Componentes reutilizables, hooks personalizados, manejo de estado y animaciones fluidas.',
    tags: ['Hooks', 'Vite', 'Framer Motion', 'Tailwind'],
  },
  {
    id: 'js-ts',
    name: 'JavaScript / TypeScript',
    category: 'Lenguaje Core',
    rank: 'Principal',
    level: 60,
    iconKey: 'code',
    summary:
      'Programación asíncrona, tipado estático seguro, consumo de APIs REST y arquitectura limpia.',
    tags: ['ES2024', 'TypeScript', 'Async/Await', 'APIs REST'],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Backend & Lógica',
    rank: 'Avanzado',
    level: 80,
    iconKey: 'python',
    summary:
      'Desarrollo de servicios backend, automatización de tareas y resolución algorítmica.',
    tags: ['FastAPI', 'Scripting', 'Estructuras', 'POO'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Bases de Datos',
    rank: 'Avanzado',
    level: 68,
    iconKey: 'database',
    summary:
      'Diseño relacional normalizado, consultas complejas, índices y modelado transaccional.',
    tags: ['SQL', 'Modelado ER', 'Índices', 'Integridad'],
  },
  {
    id: 'react-native',
    name: 'React Native',
    category: 'Desarrollo Móvil',
    rank: 'Avanzado',
    level: 50,
    iconKey: 'smartphone',
    summary:
      'Construcción de aplicaciones móviles iOS y Android con navegación fluida y UI adaptable.',
    tags: ['Expo', 'Navigation', 'AsyncStorage', 'Mobile UI'],
  },
  {
    id: 'git-github',
    name: 'Git / GitHub',
    category: 'Flujo & Control',
    rank: 'Principal',
    level: 60,
    iconKey: 'git',
    summary:
      'Flujos con ramas, Pull Requests, control de versiones y despliegue en GitHub Pages.',
    tags: ['Git Flow', 'Actions CI/CD', 'GitHub Pages', 'Reviews'],
  },
];

/**
 * ============================================================================
 * PROYECTOS (ARQUITECTURA INCREMENTAL)
 * ============================================================================
 */
export const PROJECTS = [
  {
    id: 'morseya',
    episode: 'HackODS 2026',
    title: 'MorseYa',
    subtitle: 'Comunicación que se siente',
    context: 'ODS 10 · Reducción de las desigualdades',
    description:
      'MVP funcional de comunicación asistiva para Android. Convierte código Morse en texto y voz sintetizada, y transforma mensajes escritos —también mediante el dictado del teclado— en patrones de vibración cortos y largos. El reconocimiento de voz nativo sigue en desarrollo.',
    highlights: [
      {
        label: 'Morse → voz',
        description: 'Pasa de pulsos Morse a texto y voz sintetizada.',
      },
      {
        label: 'Texto → vibración',
        description: 'Convierte mensajes escritos o dictados en pulsos táctiles.',
      },
      {
        label: 'Diseño accesible',
        description: 'Controles táctiles simples y una interfaz de alto contraste.',
      },
    ],
    technologies: ['React Native', 'Expo SDK 58', 'TypeScript', 'expo-speech', 'Vibration API', 'EAS Build'],
    repoUrl: 'https://github.com/reyesrocio/morseya',
    liveUrl: '',
    previewImage: './images/morseya-preview.svg',
    splinePreviewUrl: '',
    status: 'MVP · En desarrollo',
    accentHint: 'Android • Comunicación asistiva',
  },
];

/**
 * ============================================================================
 * REDES SOCIALES Y CONTACTO
 * ============================================================================
 */
export const CONTACT = {
  heading: 'Conectemos y construyamos software de calidad',
  subheading:
    'Disponible para colaborar en proyectos de desarrollo, prácticas de ingeniería y aplicaciones web o móviles.',
  github: {
    label: 'GitHub',
    username: '@Maycolsac',
    url: 'https://github.com/Maycolsac',
  },
  instagram: {
    label: 'Instagram',
    username: '@maayy_2006',
    url: 'https://www.instagram.com/maayy_2006/',
  },
  linkedin: {
    label: 'LinkedIn',
    username: 'Maycol Sacari',
    url: '',
  },
  email: {
    label: 'Correo Electrónico',
    address: 'maycolboo01@gmail.com',
    active: true,
  },
  phone: {
    label: 'Teléfono',
    display: '910 780 007',
    href: 'tel:+51910780007',
    active: true,
  },
};
