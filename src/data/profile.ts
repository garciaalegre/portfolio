import { type Lang, type Localized, localize } from '@/i18n';
import type { Profile } from './types';

/**
 * ÚNICA FUENTE DE VERDAD del portfolio.
 * Todo lo que aparece en la habitación 3D y en el modo CV (en los dos idiomas) sale de aquí.
 *
 * Los textos que cambian de idioma van como { es: '…', en: '…' }.
 * Lo que es igual en los dos (fechas, niveles, colores, "Docker"…) va tal cual.
 */
const source: Localized<Profile> = {
  name: 'Alex García Alegre',
  shortName: 'Alex',
  role: { es: 'Estudiante de 4º de Ingeniería Informática', en: 'Final-year Computer Engineering student' },
  tagline: {
    es: 'Desarrollo de software, backend, sistemas y redes: me gusta crear aplicaciones, desplegarlas con Linux y Docker y entender la infraestructura por dentro.',
    en: 'Software development, backend, systems and networking: I enjoy building applications, deploying them with Linux and Docker and understanding infrastructure from the inside.',
  },
  location: { es: 'Salamanca, España', en: 'Salamanca, Spain' },
  email: 'alex@garciaalegre.dev',
  githubUser: 'garciaalegre',
  links: [
    { label: 'GitHub', url: 'https://github.com/garciaalegre' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/alex-garcia-alegre/' },
  ],
  // «Perfil» del CV
  about: [
    {
      es: 'Estudiante de último curso de Ingeniería Informática interesado en el desarrollo de software, la administración de sistemas y la seguridad, acostumbrado a aprender por mi cuenta y a llevar proyectos propios de principio a fin.',
      en: 'Final-year Computer Engineering student interested in software development, systems administration and security, used to learning on my own and taking my own projects from start to finish.',
    },
    {
      es: 'Fuera de clase mantengo un homelab propio: contenedores con Docker Compose, DNS propio, acceso remoto por VPN y una Raspberry Pi como servidor multimedia. Es donde aprendo lo que la carrera no da.',
      en: 'Outside class I run my own homelab: containers with Docker Compose, my own DNS, remote access over VPN and a Raspberry Pi as a media server. It’s where I learn what the degree doesn’t teach.',
    },
  ],
  objective: {
    es: 'Prácticas en desarrollo backend o infraestructura, con posibilidad de incorporación.',
    en: 'An internship in backend development or infrastructure, with the possibility of joining the team afterwards.',
  },
  strengths: [
    { es: 'Aprendizaje rápido de tecnologías nuevas', en: 'Picking up new technologies quickly' },
    { es: 'Documentación técnica', en: 'Technical documentation' },
    { es: 'Autonomía en proyectos propios de infraestructura', en: 'Autonomy in my own infrastructure projects' },
  ],
  // «Datos adicionales» del CV
  facts: [
    { label: { es: 'Carné de conducir', en: 'Driving licence' }, value: 'B' },
    { label: { es: 'Disponibilidad', en: 'Availability' }, value: { es: 'Inmediata', en: 'Immediate' } },
  ],
  languages: [
    { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
    {
      name: { es: 'Inglés', en: 'English' },
      level: { es: 'B2 (MCER) · Cambridge English, 2023', en: 'B2 (CEFR) · Cambridge English, 2023' },
    },
  ],
  experience: [
    {
      company: 'Olpe Ingeniería',
      role: { es: 'Ayudante de informática industrial', en: 'Industrial IT Assistant' },
      start: '2026-07',
      end: '2026-09',
      location: { es: 'Burgos, España', en: 'Burgos, Spain' },
      highlights: [
        {
          es: 'Desarrollé sistemas de captación de datos de producción integrando los equipos de planta con una base de datos central.',
          en: 'Built production data acquisition systems that integrate shop-floor equipment with a central database.',
        },
        {
          es: 'Implementé una aplicación completa para la consulta de datos y generación de informes estructurados.',
          en: 'Implemented a complete application for querying data and generating structured reports.',
        },
      ],
      tech: ['.NET Framework', 'Python', 'Microsoft SQL Server', 'TIA Portal V19', 'Siemens S7-1500', 'Omron'],
    },
    {
      company: 'Olpe Ingeniería',
      role: { es: 'Ayudante de electricista industrial', en: 'Industrial Electrician Assistant' },
      start: '2025-07',
      end: '2025-09',
      location: { es: 'Burgos, España', en: 'Burgos, Spain' },
      highlights: [
        { es: 'Realicé el cableado de cuadros eléctricos completos.', en: 'Wired complete electrical panels.' },
        {
          es: 'Trabajé en equipo bajo normativa de prevención de riesgos laborales.',
          en: 'Worked as part of a team under occupational health and safety regulations.',
        },
      ],
      tech: [],
    },
  ],
  education: [
    {
      title: { es: 'Grado en Ingeniería Informática', en: 'BSc in Computer Engineering' },
      center: { es: 'Universidad de Salamanca', en: 'University of Salamanca' },
      start: '2023-09',
      end: '2027-07',
      expected: true,
      subjects: [
        { es: 'Programación', en: 'Programming' },
        { es: 'Sistemas Operativos', en: 'Operating Systems' },
        { es: 'Redes de computadores', en: 'Computer Networks' },
      ],
      thesis: {
        es: 'Sistema de detección de amenazas en equipos mediante análisis de comportamiento (en curso).',
        en: 'Behaviour-based threat detection system for endpoints (in progress).',
      },
    },
  ],
  // Sale en la pared de la habitación; en el CV ya aparece dentro de «Idiomas»
  certifications: [{ name: 'First Certificate in English (B2)', issuer: 'Cambridge English', date: '2023-07' }],
  // Un estante por grupo (máximo 5), un libro por tecnología. Nivel de 1 a 5.
  skills: [
    {
      group: { es: 'Sistemas', en: 'Systems' },
      color: '#5b8de2',
      items: [
        { name: 'Linux', level: 4 },
        { name: 'Docker / Compose', level: 4 },
        { name: 'Raspberry Pi', level: 3 },
        { name: { es: 'Virtualización', en: 'Virtualisation' }, level: 3 },
      ],
    },
    {
      group: { es: 'Redes y herramientas', en: 'Networking & tools' },
      color: '#7bc47f',
      items: [
        { name: { es: 'Redes', en: 'Networking' }, level: 3 },
        { name: 'VPN', level: 3 },
        { name: 'DNS (AdGuard Home)', level: 3 },
        { name: 'Git', level: 3 },
      ],
    },
    {
      group: { es: 'Lenguajes', en: 'Programming' },
      color: '#e2725b',
      items: [
        { name: 'C# / .NET', level: 2 },
        { name: 'Python', level: 2 },
        { name: 'Java', level: 2 },
        { name: 'C', level: 2 },
        { name: 'JavaScript / TypeScript', level: 2 },
      ],
    },
    {
      group: { es: 'Bases de datos', en: 'Databases' },
      color: '#c58be0',
      items: [
        { name: 'SQL', level: 3 },
        { name: 'SQL Server', level: 2 },
        { name: 'MySQL', level: 2 },
        { name: 'MongoDB', level: 2 },
      ],
    },
    {
      group: { es: 'Informática industrial', en: 'Industrial IT' },
      color: '#f2994a',
      items: [
        { name: 'PLC Siemens (TIA Portal)', level: 3 },
        { name: { es: 'Captación de datos', en: 'Data acquisition' }, level: 3 },
        { name: 'OPC UA', level: 3 },
        { name: 'Omron FINS', level: 2 },
      ],
    },
  ],
  projects: [
    {
      name: 'Homelab',
      summary: {
        es: 'Infraestructura propia de servicios autoalojados, con documentación técnica de cada servicio.',
        en: 'My own self-hosted services infrastructure, with technical documentation for every service.',
      },
      highlights: [
        { es: 'Despliegue de contenedores con Docker Compose.', en: 'Container deployment with Docker Compose.' },
        { es: 'DNS propio con AdGuard Home.', en: 'Own DNS with AdGuard Home.' },
        { es: 'Acceso remoto mediante VPN.', en: 'Remote access over VPN.' },
        { es: 'Raspberry Pi como servidor multimedia.', en: 'Raspberry Pi as a media server.' },
      ],
      tech: ['Docker Compose', 'AdGuard Home', 'VPN', 'Raspberry Pi', 'Linux'],
      status: 'en-progreso',
    },
    {
      name: { es: 'Este portfolio', en: 'This portfolio' },
      summary: {
        es: 'Portfolio interactivo en 3D con un robot guía, modo CV accesible y versión en inglés.',
        en: 'Interactive 3D portfolio with a robot guide, an accessible CV mode and a Spanish/English version.',
      },
      highlights: [
        {
          es: 'Astro con islas: el modo CV no carga nada de 3D.',
          en: 'Astro islands: the CV mode loads no 3D at all.',
        },
        {
          es: 'Escena procedural con React Three Fiber, sombreado cartoon y música generada con Web Audio.',
          en: 'Procedural scene with React Three Fiber, toon shading and music generated with Web Audio.',
        },
      ],
      tech: ['Astro', 'React', 'Three.js', 'TypeScript'],
      status: 'publicado',
      repo: 'https://github.com/garciaalegre/portfolio',
    },
  ],
  avatar: {
    skin: '#f3cdb0',
    hair: '#17161a',
    hoodie: '#2f4858',
    pants: '#33415c',
    shoes: '#f4f1de',
    glasses: true,
    beanie: '#1d1c21',
  },
};

const cache = new Map<Lang, Profile>();

export function getProfile(lang: Lang): Profile {
  let p = cache.get(lang);
  if (!p) {
    p = localize<Profile>(source, lang);
    cache.set(lang, p);
  }
  return p;
}
