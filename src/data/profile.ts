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
  role: { es: 'Estudiante de 4º Curso de Ingeniería Informática', en: 'Final-year Computer Engineering student' },
  tagline: {
    es: 'Conecto la planta con los sistemas de información: PLCs Siemens, captación de datos, Linux, Docker y SQL.',
    en: 'I connect the shop floor with information systems: Siemens PLCs, data acquisition, Linux, Docker and SQL.',
  },
  location: { es: 'Salamanca, España', en: 'Salamanca, Spain' },
  email: 'alex@garciaalegre.dev',
  githubUser: 'garciaalegre',
  links: [
    { label: 'GitHub', url: 'https://github.com/garciaalegre' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/alex-garcia-alegre/' },
  ],
  about: [
    {
      es: 'Soy estudiante de último curso de Ingeniería Informática en la Universidad de Salamanca y busco prácticas en Salamanca a partir del 1 de febrero de 2027.',
      en: 'I’m a final-year Computer Engineering student at the University of Salamanca, looking for an internship in Salamanca from 1 February 2027.',
    },
    {
      es: 'Este verano he trabajado como ayudante de informática industrial en OLPE Ingeniería (Burgos), desarrollando sistemas de captación de datos conectados a PLCs y una aplicación con base de datos para consultarlos. El verano anterior trabajé allí como ayudante de electricista industrial, así que también conozco la capa física.',
      en: 'This summer I worked as an industrial IT assistant at OLPE Ingeniería (Burgos), building data acquisition systems connected to PLCs and a database application to query that data. The summer before, I worked there as an industrial electrician assistant, so I also know the physical layer.',
    },
    {
      es: 'Fuera de la carrera mantengo un homelab propio: servicios en Docker Compose, DNS con AdGuard Home, acceso remoto por VPN y una Raspberry Pi como servidor multimedia, todo documentado. Es donde aprendo lo que la carrera no da.',
      en: 'Outside university I run my own homelab: services on Docker Compose, DNS with AdGuard Home, remote access over VPN and a Raspberry Pi as a media server, all documented. It’s where I learn what the degree doesn’t teach.',
    },
    {
      es: 'Uso la IA como herramienta de trabajo diaria para aprender y desarrollar más rápido, pero siempre entendiendo y verificando lo que implemento.',
      en: 'I use AI as an everyday tool to learn and build faster, always understanding and verifying what I implement.',
    },
  ],
  facts: [
    { label: { es: 'Ubicación', en: 'Location' }, value: { es: 'Salamanca, España', en: 'Salamanca, Spain' } },
    {
      label: { es: 'Disponibilidad', en: 'Availability' },
      value: { es: 'Prácticas desde el 1 de febrero de 2027', en: 'Internship from 1 February 2027' },
    },
    { label: { es: 'Modalidad', en: 'Work mode' }, value: { es: 'Presencial · Híbrido · En remoto', en: 'On-site · Hybrid · Remote' } },
  ],
  languages: [
    { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
    { name: { es: 'Inglés', en: 'English' }, level: 'B2 (Cambridge First)' },
  ],
  experience: [
    {
      company: 'OLPE Ingeniería',
      role: { es: 'Ayudante de informática industrial', en: 'Industrial IT Assistant' },
      start: '2026-07',
      end: '2026-09',
      location: { es: 'Burgos · Presencial', en: 'Burgos, Spain · On-site' },
      summary: {
        es: 'Segunda etapa en la empresa, en el área de informática: proyectos de digitalización de planta que unen el nivel de planta (OT) con los sistemas de información (IT).',
        en: 'Second stint at the company, this time in IT: plant digitalisation projects bridging the shop floor (OT) and information systems (IT).',
      },
      highlights: [
        {
          es: 'Sistemas de captación de datos de producción conectados a PLCs Siemens S7-1200 y S7-1500 vía OPC UA.',
          en: 'Production data acquisition systems connected to Siemens S7-1200 and S7-1500 PLCs over OPC UA.',
        },
        { es: 'Integración de PLCs Omron mediante el protocolo FINS.', en: 'Integration of Omron PLCs using the FINS protocol.' },
        { es: 'Programación y modificación de PLCs Siemens con TIA Portal V19.', en: 'Programming and modifying Siemens PLCs with TIA Portal V19.' },
        {
          es: 'Aplicación en .NET (C#) con base de datos SQL Server para consulta y generación de informes.',
          en: '.NET (C#) application with a SQL Server database for querying data and generating reports.',
        },
        {
          es: 'Uso de IA para aprender más rápido tecnologías nuevas para mí, validando y comprendiendo cada solución.',
          en: 'Used AI to get up to speed with technologies new to me, validating and understanding every solution.',
        },
      ],
      tech: ['Siemens S7-1200/1500', 'TIA Portal V19', 'OPC UA', 'Omron FINS', 'C# / .NET', 'SQL Server'],
    },
    {
      company: 'OLPE Ingeniería',
      role: { es: 'Ayudante de electricista industrial', en: 'Industrial Electrician Assistant' },
      start: '2025-07',
      end: '2025-09',
      location: { es: 'Burgos · Presencial', en: 'Burgos, Spain · On-site' },
      summary: {
        es: 'Instalaciones y mantenimiento eléctrico en entorno industrial, a jornada completa.',
        en: 'Full-time electrical installation and maintenance in an industrial setting.',
      },
      highlights: [
        { es: 'Cableado de cuadros eléctricos y bandejas.', en: 'Wiring electrical panels and cable trays.' },
        {
          es: 'Trabajo en equipo bajo normativa de prevención de riesgos laborales.',
          en: 'Teamwork under occupational health and safety regulations.',
        },
        {
          es: 'Empecé sin experiencia en el sector y me adapté rápido; conocer la capa física me ha sido muy útil después en informática industrial.',
          en: 'I started with no experience in the field and adapted quickly; knowing the physical layer later proved very useful in industrial IT.',
        },
      ],
      tech: [
        { es: 'Cuadros eléctricos', en: 'Electrical panels' },
        { es: 'Cableado', en: 'Wiring' },
        { es: 'Electricidad industrial', en: 'Industrial electrics' },
        { es: 'PRL', en: 'Health & safety' },
      ],
    },
  ],
  education: [
    {
      title: { es: 'Grado en Ingeniería Informática', en: 'BSc in Computer Engineering' },
      center: { es: 'Universidad de Salamanca', en: 'University of Salamanca' },
      start: '2023-09',
      end: '2027-05',
      notes: {
        es: 'Último curso · Nota media 7,84/10 (180 ECTS superados). Bases de datos, redes, desarrollo de aplicaciones, ciberseguridad y gestión de proyectos.',
        en: 'Final year · GPA 7.84/10 (180 ECTS completed). Databases, networking, application development, cybersecurity and project management.',
      },
    },
  ],
  certifications: [{ name: 'First Certificate in English (B2)', issuer: 'Cambridge English', date: '2023-07' }],
  // Un estante por grupo (máximo 5), un libro por tecnología. Nivel de 1 a 5: sé honesto.
  skills: [
    {
      group: { es: 'Informática industrial', en: 'Industrial IT' },
      color: '#f2994a',
      items: [
        { name: 'PLC Siemens (TIA Portal)', level: 4 },
        { name: { es: 'Captación de datos', en: 'Data acquisition' }, level: 4 },
        { name: 'OPC UA', level: 3 },
        { name: 'Omron FINS', level: 2 },
      ],
    },
    {
      group: { es: 'Sistemas', en: 'Systems' },
      color: '#5b8de2',
      items: [
        { name: 'Linux', level: 4 },
        { name: 'Docker / Compose', level: 4 },
        { name: 'Raspberry Pi', level: 3 },
      ],
    },
    {
      group: { es: 'Bases de datos', en: 'Databases' },
      color: '#c58be0',
      items: [
        { name: 'SQL', level: 4 },
        { name: 'SQL Server', level: 3 },
      ],
    },
    {
      group: { es: 'Lenguajes', en: 'Programming' },
      color: '#e2725b',
      items: [
        { name: 'C# / .NET', level: 3 },
        { name: 'Python', level: 3 },
        { name: 'Java', level: 3 },
        { name: 'C', level: 3 },
        { name: { es: 'Desarrollo web', en: 'Web development' }, level: 3 },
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
  ],
  projects: [
    {
      name: 'Homelab',
      summary: {
        es: 'Mi laboratorio en casa para aprender sistemas y redes en un entorno real, todo documentado.',
        en: 'My home lab for learning systems and networking in a real environment, fully documented.',
      },
      highlights: [
        { es: 'Servicios autoalojados con Docker Compose.', en: 'Self-hosted services with Docker Compose.' },
        { es: 'DNS para toda la red con AdGuard Home.', en: 'Network-wide DNS with AdGuard Home.' },
        { es: 'Acceso remoto seguro por VPN.', en: 'Secure remote access over VPN.' },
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
        { es: 'Astro con islas: el modo CV no carga nada de 3D.', en: 'Astro islands: the CV mode loads no 3D at all.' },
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
    hair: '#2a1c15',
    hoodie: '#2f4858',
    pants: '#33415c',
    shoes: '#f4f1de',
    glasses: true,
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
