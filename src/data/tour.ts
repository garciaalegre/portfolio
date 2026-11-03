import type { Profile } from './types';

export type StationId = 'about' | 'experience' | 'projects' | 'education' | 'skills' | 'contact';

export type Vec3 = [number, number, number];

export interface Station {
  id: StationId;
  label: string;
  /** Punto que mira la cámara */
  target: Vec3;
  /** Dirección desde la que mira la cámara (se normaliza) */
  view: Vec3;
  /** Distancia de la cámara al objetivo */
  distance: number;
  /** Dónde flota el robot: a la izquierda del objeto en pantalla (el panel sale a la derecha) */
  robot: Vec3;
  /** Guion del robot (una burbuja por línea) */
  lines: string[];
}

/** Vista general de la habitación (antes y después del tour). */
export const OVERVIEW = {
  target: [0, 1.6, -0.4] as Vec3,
  view: [1, 0.78, 1] as Vec3,
  distance: 25,
  robot: [-1.5, 2.3, -1.0] as Vec3,
};

export const ROBOT_NAME = 'Bit';

export function greetingLines(p: Profile): string[] {
  return [
    `¡Hola! Soy ${ROBOT_NAME}, el asistente de ${p.shortName}. Bienvenido a su habitación.`,
    'Cada objeto que ves aquí cuenta algo sobre él. Si en algún momento te pierdes, haz clic sobre mí.',
    '¿Te hago un tour rápido?',
  ];
}

/**
 * Estaciones del tour en orden. Las coordenadas corresponden a la
 * disposición de `components/room` — si mueves un mueble, actualiza aquí.
 * El texto se genera a partir del perfil para que nunca se desincronice.
 */
export function buildStations(p: Profile): Station[] {
  const current = p.experience.find((e) => e.end === null) ?? p.experience[0];
  const mainProject = p.projects[0];
  const topSkills = p.skills.flatMap((g) => g.items).sort((a, b) => b.level - a.level).slice(0, 4);
  const degree = p.education[0];

  return [
    {
      id: 'about',
      label: 'Sobre mí',
      target: [-0.2, 1.3, -2.2],
      view: [0.9, 0.42, 1],
      distance: 9.5,
      robot: [-0.8, 2.1, -0.9],
      lines: [
        `Este es ${p.shortName}. ${p.role}.`,
        p.tagline,
        `Abre la ficha para conocerle un poco mejor.`,
      ],
    },
    {
      id: 'experience',
      label: 'Experiencia',
      target: [0.9, 3.0, -4.8],
      view: [0.45, 0.15, 1],
      distance: 6.5,
      robot: [-0.3, 3.1, -3.5],
      lines: [
        'En el corcho guarda las notas de cada sitio donde ha trabajado.',
        current
          ? `Lo más reciente: ${current.role} en ${current.company}.`
          : 'De momento está buscando su primera experiencia. ¡Quizá contigo!',
      ],
    },
    {
      id: 'projects',
      label: 'Proyectos',
      target: [-3.9, 1.1, 1.2],
      view: [1, 0.5, 0.55],
      distance: 10,
      robot: [-3.7, 2.5, 2.8],
      lines: [
        mainProject
          ? `¿Ves ese ThinkCentre con las lucecitas? Es su ${mainProject.name.toLowerCase()}.`
          : 'Aquí está su servidor: el laboratorio donde prueba de todo.',
        mainProject ? mainProject.summary : 'Pronto habrá proyectos publicados aquí.',
        `Tiene ${p.projects.length} proyecto${p.projects.length === 1 ? '' : 's'} en la lista. Ábrelos para ver los detalles.`,
      ],
    },
    {
      id: 'education',
      label: 'Formación',
      target: [-2.4, 3.2, -4.8],
      view: [0.6, 0.15, 1],
      distance: 6.5,
      robot: [-3.4, 3.0, -3.4],
      lines: [
        degree ? `En la pared, su orla. Estudia ${degree.title} en ${degree.center}.` : 'En la pared, sus títulos.',
        p.certifications.length
          ? `Además tiene ${p.certifications.length} certificación(es). Las verás en la ficha.`
          : 'Al lado irán colgando las certificaciones que vaya sacando.',
      ],
    },
    {
      id: 'skills',
      label: 'Conocimientos',
      target: [3.3, 1.9, -4.2],
      view: [0.55, 0.42, 1],
      distance: 10.5,
      robot: [2.1, 2.7, -2.7],
      lines: [
        'Cada estante de esta librería es un área de conocimiento, y cada libro una tecnología.',
        `Los que más ha leído: ${topSkills.map((s) => s.name).join(', ')}.`,
      ],
    },
    {
      id: 'contact',
      label: 'Contacto',
      target: [-4.6, 2.1, 3.8],
      view: [1, 0.32, 0.25],
      distance: 10,
      robot: [-3.3, 1.9, 5.1],
      lines: [
        'Y esta es la puerta. Siempre está abierta para nuevas oportunidades.',
        `Puedes escribirle a ${p.email}. ¡Gracias por la visita!`,
      ],
    },
  ];
}
