import type { Lang } from '@/i18n';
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

/**
 * Cámaras y posición del robot de cada parada, en el orden del tour.
 * Las coordenadas corresponden a la disposición de `components/room`:
 * si mueves un mueble, actualiza aquí.
 */
const PLACES: Omit<Station, 'label' | 'lines'>[] = [
  { id: 'about', target: [-0.2, 1.3, -2.2], view: [0.9, 0.42, 1], distance: 9.5, robot: [-0.8, 2.1, -0.9] },
  { id: 'experience', target: [0.9, 3.0, -4.8], view: [0.45, 0.15, 1], distance: 6.5, robot: [-0.3, 3.1, -3.5] },
  { id: 'projects', target: [-3.9, 1.1, 1.2], view: [1, 0.5, 0.55], distance: 10, robot: [-3.7, 2.5, 2.8] },
  { id: 'education', target: [-2.4, 3.2, -4.8], view: [0.6, 0.15, 1], distance: 6.5, robot: [-3.4, 3.0, -3.4] },
  { id: 'skills', target: [3.3, 1.9, -4.2], view: [0.55, 0.42, 1], distance: 10.5, robot: [2.1, 2.7, -2.7] },
  { id: 'contact', target: [-4.6, 2.1, 3.8], view: [1, 0.32, 0.25], distance: 10, robot: [-3.3, 1.9, 5.1] },
];

type Script = Record<StationId, { label: string; lines: string[] }>;

/**
 * Guion del robot. Se genera a partir del perfil para que nunca se
 * desincronice, pero puedes reescribir cualquier frase a mano.
 * El robot habla SIEMPRE de Alex en tercera persona: no metas aquí textos
 * del perfil escritos en primera persona (tagline, about, summary…).
 */
const SCRIPTS: Record<Lang, { greeting: (p: Profile) => string[]; stations: (p: Profile) => Script }> = {
  es: {
    greeting: (p) => [
      `¡Hola! Soy ${ROBOT_NAME}, el asistente de ${p.shortName}. Bienvenido a su habitación.`,
      'Cada objeto que ves aquí cuenta algo sobre él. Si en algún momento te pierdes, haz clic sobre mí.',
      '¿Te hago un tour rápido?',
    ],
    stations: (p) => {
      const { current, mainProject, topSkills, degree } = facts(p);
      const certs = p.certifications.length;
      return {
        about: {
          label: 'Sobre mí',
          lines: [
            `Este es ${p.shortName}. ${p.role}.`,
            'Lo suyo es desarrollar software, el backend, los sistemas y las redes: crear aplicaciones, desplegarlas con Linux y Docker y entender la infraestructura por dentro.',
            `Ahora busca ${lowerFirst(p.objective)} Abre la ficha para conocerle mejor.`,
          ],
        },
        experience: {
          label: 'Experiencia',
          lines: [
            'En el corcho guarda las notas de cada sitio donde ha trabajado.',
            current
              ? `Lo más reciente: ${current.role} en ${current.company}.`
              : 'De momento está buscando su primera experiencia. ¡Quizá contigo!',
          ],
        },
        projects: {
          label: 'Proyectos',
          lines: [
            mainProject
              ? `¿Ves ese rack con lucecitas? Es su ${mainProject.name.toLowerCase()}.`
              : 'Aquí está su servidor: el laboratorio donde prueba de todo.',
            mainProject
              ? `Ahí monta y prueba sus servicios: ${list(mainProject.tech.slice(0, 3), 'y')}. Y lo documenta todo.`
              : 'Pronto habrá proyectos publicados aquí.',
            `Tiene ${p.projects.length} proyecto${p.projects.length === 1 ? '' : 's'} en la lista. Ábrelos para ver los detalles.`,
          ],
        },
        education: {
          label: 'Formación',
          lines: [
            degree
              ? `En la pared, su orla. Estudia el ${degree.title} en la ${degree.center}.`
              : 'En la pared, sus títulos.',
            ...(degree?.subjects ? [`Sus asignaturas preferidas: ${list(degree.subjects, 'y')}.`] : []),
            certs
              ? `Al lado cuelga ${certs === 1 ? 'su certificado' : `sus ${certs} certificados`}. Los verás en la ficha.`
              : 'Al lado irán colgando las certificaciones que vaya sacando.',
          ],
        },
        skills: {
          label: 'Conocimientos',
          lines: [
            'Cada estante de esta librería es un área de conocimiento, y cada libro una tecnología.',
            `Los que más ha leído: ${list(topSkills, 'y')}.`,
          ],
        },
        contact: {
          label: 'Contacto',
          lines: [
            'Y esta es la puerta. Siempre está abierta para nuevas oportunidades.',
            `Puedes escribirle a ${p.email}. ¡Gracias por la visita!`,
          ],
        },
      };
    },
  },
  en: {
    greeting: (p) => [
      `Hi! I’m ${ROBOT_NAME}, ${p.shortName}’s assistant. Welcome to his room.`,
      'Every object here tells you something about him. If you ever get lost, just click on me.',
      'Shall I give you a quick tour?',
    ],
    stations: (p) => {
      const { current, mainProject, topSkills, degree } = facts(p);
      const certs = p.certifications.length;
      return {
        about: {
          label: 'About me',
          lines: [
            `This is ${p.shortName}. ${p.role}.`,
            'His thing is software development, backend, systems and networking: building applications, deploying them with Linux and Docker and understanding infrastructure from the inside.',
            `He’s looking for ${lowerFirst(p.objective)} Open the details to get to know him better.`,
          ],
        },
        experience: {
          label: 'Experience',
          lines: [
            'He keeps a note on the corkboard for every place he’s worked at.',
            current
              ? `Most recent: ${current.role} at ${current.company}.`
              : 'He’s still looking for his first job. Maybe with you!',
          ],
        },
        projects: {
          label: 'Projects',
          lines: [
            mainProject
              ? `See that rack with the blinking lights? That’s his ${mainProject.name.toLowerCase()}.`
              : 'Here’s his server: the lab where he tries everything out.',
            mainProject
              ? `That’s where he builds and tests his services: ${list(mainProject.tech.slice(0, 3), 'and')}. And he documents everything.`
              : 'Published projects will show up here soon.',
            `He has ${p.projects.length} project${p.projects.length === 1 ? '' : 's'} on the list. Open them for the details.`,
          ],
        },
        education: {
          label: 'Education',
          lines: [
            degree
              ? `On the wall, his class photo. He’s studying a ${degree.title} at the ${degree.center}.`
              : 'On the wall, his degrees.',
            ...(degree?.subjects ? [`His favourite subjects: ${list(degree.subjects, 'and')}.`] : []),
            certs
              ? `Next to it hangs ${certs === 1 ? 'his certificate' : `his ${certs} certificates`}. You’ll find them in the details.`
              : 'Certifications will hang next to it as he earns them.',
          ],
        },
        skills: {
          label: 'Skills',
          lines: [
            'Each shelf in this bookcase is a field of knowledge, and each book a technology.',
            `His most-read ones: ${list(topSkills, 'and')}.`,
          ],
        },
        contact: {
          label: 'Contact',
          lines: [
            'And this is the door. It’s always open to new opportunities.',
            `You can write to him at ${p.email}. Thanks for visiting!`,
          ],
        },
      };
    },
  },
};

function facts(p: Profile) {
  return {
    current: p.experience.find((e) => e.end === null) ?? p.experience[0],
    mainProject: p.projects[0],
    topSkills: p.skills
      .flatMap((g) => g.items)
      .sort((a, b) => b.level - a.level)
      .slice(0, 4)
      .map((s) => s.name),
    degree: p.education[0],
  };
}

/** "Prácticas en…" → "prácticas en…" (para meterlo a mitad de frase) */
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** "a, b y c" / "a, b and c" */
function list(items: string[], and: string) {
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${and} ${items.at(-1)}`;
}

export const greetingLines = (p: Profile, lang: Lang) => SCRIPTS[lang].greeting(p);

export function buildStations(p: Profile, lang: Lang): Station[] {
  const script = SCRIPTS[lang].stations(p);
  return PLACES.map((place) => ({ ...place, ...script[place.id] }));
}
