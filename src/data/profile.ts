import type { Profile } from './types';

/**
 * ÚNICA FUENTE DE VERDAD del portfolio.
 * Todo lo que aparece en la habitación 3D y en el modo CV sale de aquí.
 * Busca "TODO" y sustituye los datos de ejemplo por los tuyos.
 */
export const profile: Profile = {
  name: 'Tu Nombre Apellido', // TODO
  shortName: 'Tu Nombre', // TODO
  role: 'Estudiante de Ingeniería Informática',
  tagline: 'Me gusta entender cómo funcionan las cosas por dentro: de la red al código.',
  location: 'España', // TODO: ciudad
  email: 'hola@tunombre.dev', // TODO
  githubUser: '', // TODO: tu usuario de GitHub (deja vacío para no consultar la API)
  links: [
    { label: 'GitHub', url: 'https://github.com/' }, // TODO
    { label: 'LinkedIn', url: 'https://www.linkedin.com/' }, // TODO
  ],
  about: [
    'Soy estudiante de Ingeniería Informática con especial interés en sistemas, redes y desarrollo de software.',
    'Fuera de clase monto y rompo cosas en mi homelab: virtualización, contenedores, monitorización y automatización.',
    'Busco unas prácticas donde aprender de un equipo real y aportar desde el primer día.',
  ],
  facts: [
    { label: 'Ubicación', value: 'España' }, // TODO
    { label: 'Disponibilidad', value: 'Prácticas · 2027' }, // TODO
    { label: 'Modalidad', value: 'Presencial / híbrido / remoto' },
  ],
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'B2' }, // TODO
  ],
  experience: [
    // TODO: sustituye por tu experiencia real
    {
      company: 'Empresa de ejemplo',
      role: 'Soporte técnico (media jornada)',
      start: '2024-06',
      end: '2024-09',
      location: 'España',
      summary: 'Soporte a usuarios y mantenimiento de equipos en una oficina de ~40 personas.',
      highlights: [
        'Resolución de incidencias de hardware, software y red.',
        'Despliegue de equipos y documentación de procedimientos.',
      ],
      tech: ['Windows', 'Active Directory', 'Redes'],
    },
  ],
  education: [
    {
      title: 'Grado en Ingeniería Informática',
      center: 'Universidad de ejemplo', // TODO
      start: '2022-09',
      end: null,
      notes: 'Mención / especialidad: TODO',
    },
    {
      title: 'Bachillerato Tecnológico',
      center: 'IES de ejemplo', // TODO
      start: '2020-09',
      end: '2022-06',
    },
  ],
  certifications: [
    // TODO: añade certificaciones (Cisco, AWS, idiomas…)
  ],
  skills: [
    {
      group: 'Lenguajes',
      color: '#e2725b',
      items: [
        { name: 'Java', level: 4 },
        { name: 'Python', level: 4 },
        { name: 'C', level: 3 },
        { name: 'SQL', level: 3 },
        { name: 'TypeScript', level: 2 },
      ],
    },
    {
      group: 'Sistemas',
      color: '#5b8de2',
      items: [
        { name: 'Linux', level: 4 },
        { name: 'Docker', level: 3 },
        { name: 'Proxmox', level: 3 },
        { name: 'Bash', level: 3 },
      ],
    },
    {
      group: 'Redes',
      color: '#7bc47f',
      items: [
        { name: 'TCP/IP', level: 4 },
        { name: 'VLANs', level: 3 },
        { name: 'VPN (WireGuard)', level: 3 },
        { name: 'DNS', level: 3 },
      ],
    },
    {
      group: 'Desarrollo',
      color: '#c58be0',
      items: [
        { name: 'Git', level: 4 },
        { name: 'POO', level: 4 },
        { name: 'APIs REST', level: 3 },
        { name: 'Testing', level: 2 },
      ],
    },
    {
      group: 'Herramientas',
      color: '#f2c14e',
      items: [
        { name: 'VS Code', level: 4 },
        { name: 'Grafana', level: 2 },
        { name: 'Ansible', level: 2 },
      ],
    },
  ],
  projects: [
    {
      name: 'Homelab',
      summary:
        'Infraestructura doméstica sobre un Lenovo ThinkCentre para aprender sistemas y redes en un entorno real.',
      highlights: [
        'Hipervisor Proxmox con máquinas virtuales y contenedores LXC.',
        'Servicios en Docker detrás de un proxy inverso con HTTPS.',
        'Acceso remoto seguro mediante VPN WireGuard.',
        'Monitorización con Grafana + Prometheus y copias de seguridad automatizadas.',
      ],
      tech: ['Proxmox', 'Docker', 'WireGuard', 'Grafana', 'Linux'],
      status: 'en-progreso',
    },
    {
      name: 'Este portfolio',
      summary: 'Portfolio interactivo en 3D con un robot guía y modo CV accesible.',
      highlights: [
        'Astro con islas: 0 KB de JS en el modo CV.',
        'Escena procedural con React Three Fiber y sombreado cartoon.',
      ],
      tech: ['Astro', 'React', 'Three.js', 'TypeScript'],
      status: 'publicado',
    },
  ],
  avatar: {
    // TODO: ajusta los colores para que el dibujo se parezca a ti
    skin: '#f1c7a5',
    hair: '#3b2a20',
    hoodie: '#2f4858',
    pants: '#33415c',
    shoes: '#f4f1de',
    glasses: false,
  },
};
