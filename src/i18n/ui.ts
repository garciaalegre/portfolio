import type { Lang } from './index';

/**
 * Textos de la interfaz (los de tu perfil están en data/profile.ts y el guion
 * del robot en data/tour.ts). Cada clave debe existir en los dos idiomas.
 */
const es = {
  // Portada
  heroHello: '👋 Hola, soy',
  heroLoading: 'Preparando la habitación…',
  heroEnter: 'Entrar a la habitación',
  heroCv: 'Ver CV en texto',
  heroNote: 'Un robot te enseñará mi habitación. ¿Prefieres ir al grano? El CV tiene lo mismo, sin animaciones.',
  heroUnsupported: 'Tu navegador no puede mostrar la habitación 3D, pero aquí tienes mi CV completo.',
  homeDescription: (name: string, role: string) => `${name}, ${role.toLowerCase()}. Visita mi habitación interactiva o consulta mi CV.`,
  switchLang: 'English',
  switchLangLabel: 'Read this page in English',

  // CV
  cvTitle: 'CV',
  cvDescription: (name: string, role: string) => `${name} — ${role}. Experiencia, proyectos, formación y conocimientos.`,
  cvBack: '← Habitación 3D',
  cvPrint: 'Descargar PDF',
  cvActions: 'Acciones',
  contact: 'Contacto',
  about: 'Sobre mí',
  experience: 'Experiencia',
  projects: 'Proyectos',
  education: 'Formación',
  certifications: 'Certificaciones',
  skills: 'Conocimientos',
  languages: 'Idiomas',
  facts: 'Datos',
  tech: 'Tecnologías',
  noExperience: 'Buscando mi primera experiencia profesional.',
  code: 'Código',
  demo: 'Demo',
  level: (n: number) => `Nivel ${n} de 5`,

  // Fechas y estados
  months: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'],
  present: 'actualidad',
  status: { publicado: 'Publicado', 'en-progreso': 'En progreso', planeado: 'Planeado' },

  // Habitación: barra superior
  sections: 'Secciones de la habitación',
  overview: 'Vista general',
  back: '← Volver',
  backClosePanel: 'Cerrar la ficha (Esc)',
  backOverview: 'Volver a la vista general (Esc)',
  musicOn: 'Poner música',
  musicOff: 'Quitar la música',
  cvMode: 'Modo CV',

  // Habitación: diálogo
  robotSays: (name: string) => `${name} dice`,
  skip: 'Saltar ▸▸',
  next: 'Siguiente ▸',
  continueTour: 'Seguir el tour',
  startTour: 'Hacer el tour',
  exploreAlone: 'Explorar por mi cuenta',
  howToMove: '¿Cómo me muevo?',
  textCv: 'Ver CV en texto',
  greetingYes: '¡Sí, enséñamela!',
  greetingNo: 'Prefiero explorar solo',
  nextStop: 'Siguiente parada ▸',
  prevStop: '◂ Anterior',
  openPanel: 'Ver ficha',
  exitTour: 'Salir del tour',
  hide: 'Ocultar',
  exploreHint: 'Explora libremente: haz clic en cualquier objeto marcado con un rombo amarillo.',
  tourEnd: '¡Fin del tour! Gracias por la visita.',
  helpQuestion: '¿En qué te ayudo?',
  controls: [
    'Arrastra para girar la habitación y usa la rueda del ratón (o pellizca) para acercarte.',
    'Haz clic en cualquier objeto y te lo explico. Con «← Volver» o la tecla Esc regresas a la vista general.',
    'Si me necesitas, haz clic sobre mí. Y si prefieres leerlo todo seguido, tienes el «Modo CV» arriba a la derecha.',
  ],
  robotHover: '¿Te ayudo?',
  robotHint: '¡Haz clic en mí!',

  // Habitación: ficha
  closePanel: 'Cerrar ficha',
  githubAuto: 'Los repositorios de GitHub con el topic «portfolio» aparecen aquí automáticamente.',
  noExperiencePanel: 'Aún sin experiencia profesional: ¡buscando la primera!',
  contactLead: '¿Hablamos? Respondo rápido.',
  downloadCv: 'Ver / descargar CV',

  // Objetos con texto
  doorSign: 'CONTACTO',
  degreeLabel: 'TÍTULO',
  certificateLabel: 'CERTIFICADO',
  inviteHeading: '¿Tu empresa?',
  inviteBody: 'Este hueco te espera',
};

export type UI = typeof es;

const en: UI = {
  heroHello: '👋 Hi, I’m',
  heroLoading: 'Getting the room ready…',
  heroEnter: 'Enter the room',
  heroCv: 'View text CV',
  heroNote: 'A robot will show you around my room. In a hurry? The CV has the same content, no animations.',
  heroUnsupported: 'Your browser can’t display the 3D room, but here is my full CV.',
  homeDescription: (name, role) => `${name}, ${role.toLowerCase()}. Visit my interactive room or read my CV.`,
  switchLang: 'Español',
  switchLangLabel: 'Ver esta página en español',

  cvTitle: 'CV',
  cvDescription: (name, role) => `${name} — ${role}. Experience, projects, education and skills.`,
  cvBack: '← 3D room',
  cvPrint: 'Download PDF',
  cvActions: 'Actions',
  contact: 'Contact',
  about: 'About me',
  experience: 'Experience',
  projects: 'Projects',
  education: 'Education',
  certifications: 'Certifications',
  skills: 'Skills',
  languages: 'Languages',
  facts: 'Details',
  tech: 'Technologies',
  noExperience: 'Looking for my first professional experience.',
  code: 'Code',
  demo: 'Demo',
  level: (n) => `Level ${n} of 5`,

  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  present: 'present',
  status: { publicado: 'Live', 'en-progreso': 'In progress', planeado: 'Planned' },

  sections: 'Room sections',
  overview: 'Overview',
  back: '← Back',
  backClosePanel: 'Close the panel (Esc)',
  backOverview: 'Back to the overview (Esc)',
  musicOn: 'Play music',
  musicOff: 'Stop music',
  cvMode: 'CV mode',

  robotSays: (name) => `${name} says`,
  skip: 'Skip ▸▸',
  next: 'Next ▸',
  continueTour: 'Continue the tour',
  startTour: 'Take the tour',
  exploreAlone: 'Explore on my own',
  howToMove: 'How do I move around?',
  textCv: 'View text CV',
  greetingYes: 'Yes, show me!',
  greetingNo: 'I’ll explore on my own',
  nextStop: 'Next stop ▸',
  prevStop: '◂ Previous',
  openPanel: 'Open details',
  exitTour: 'Leave the tour',
  hide: 'Hide',
  exploreHint: 'Explore freely: click any object marked with a yellow diamond.',
  tourEnd: 'That’s the end of the tour! Thanks for visiting.',
  helpQuestion: 'How can I help?',
  controls: [
    'Drag to rotate the room and use the mouse wheel (or pinch) to zoom in.',
    'Click any object and I’ll tell you about it. «← Back» or the Esc key takes you back to the overview.',
    'If you need me, click on me. And if you’d rather read it all at once, «CV mode» is at the top right.',
  ],
  robotHover: 'Need help?',
  robotHint: 'Click me!',

  closePanel: 'Close panel',
  githubAuto: 'GitHub repositories tagged with the «portfolio» topic show up here automatically.',
  noExperiencePanel: 'No professional experience yet: looking for my first!',
  contactLead: 'Let’s talk! I reply quickly.',
  downloadCv: 'View / download CV',

  doorSign: 'CONTACT',
  degreeLabel: 'DEGREE',
  certificateLabel: 'CERTIFICATE',
  inviteHeading: 'Your company?',
  inviteBody: 'This spot is waiting for you',
};

export const UI_TEXT: Record<Lang, UI> = { es, en };
