export interface Link {
  label: string;
  url: string;
}

export interface Experience {
  company: string;
  role: string;
  /** Formato YYYY-MM */
  start: string;
  /** Formato YYYY-MM, o null si es el puesto actual */
  end: string | null;
  location: string;
  /** Frase de contexto opcional (el CV real no la lleva) */
  summary?: string;
  highlights: string[];
  tech: string[];
}

export interface Education {
  title: string;
  center: string;
  start: string;
  end: string | null;
  /** true si la fecha de fin es la prevista (se muestra «(previsto)») */
  expected?: boolean;
  /** Asignaturas preferidas */
  subjects?: string[];
  /** Trabajo de fin de grado */
  thesis?: string;
  notes?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface SkillGroup {
  group: string;
  /** Color del lomo del libro en la estantería */
  color: string;
  items: { name: string; level: 1 | 2 | 3 | 4 | 5 }[];
}

export type ProjectStatus = 'publicado' | 'en-progreso' | 'planeado';

export interface Project {
  name: string;
  summary: string;
  highlights: string[];
  tech: string[];
  status: ProjectStatus;
  repo?: string;
  demo?: string;
  /** true si viene de la API de GitHub */
  fromGithub?: boolean;
}

export interface AvatarLook {
  skin: string;
  hair: string;
  hoodie: string;
  pants: string;
  shoes: string;
  /** Gafas sí/no */
  glasses: boolean;
  /** Color del gorro de lana; sin definir = sin gorro */
  beanie?: string;
}

export interface Profile {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  githubUser: string;
  links: Link[];
  about: string[];
  /** Qué busco (se muestra como «Objetivo») */
  objective: string;
  /** Puntos fuertes («Soy bueno en») */
  strengths: string[];
  facts: { label: string; value: string }[];
  languages: { name: string; level: string }[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  skills: SkillGroup[];
  projects: Project[];
  avatar: AvatarLook;
}
