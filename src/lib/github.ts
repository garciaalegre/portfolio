import type { Project } from '@/data/types';

interface GithubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
}

/** Solo se muestran los repos marcados con este topic en GitHub. */
const PORTFOLIO_TOPIC = 'portfolio';

/**
 * Descarga en tiempo de build los repos públicos con el topic `portfolio`.
 * Nunca rompe el build: ante cualquier error devuelve [].
 * Define GITHUB_TOKEN en el entorno para evitar el límite de 60 peticiones/hora.
 */
export async function fetchGithubProjects(user: string): Promise<Project[]> {
  if (!user) return [];

  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  const token = import.meta.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`, {
      headers,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.warn(`[github] ${res.status} ${res.statusText} — se omiten los repos`);
      return [];
    }
    const repos = (await res.json()) as GithubRepo[];
    return repos
      .filter((r) => !r.fork && !r.archived && r.topics?.includes(PORTFOLIO_TOPIC))
      .map((r) => ({
        name: r.name,
        summary: r.description ?? '',
        highlights: [],
        tech: [r.language, ...(r.topics ?? []).filter((t) => t !== PORTFOLIO_TOPIC)].filter(
          (t): t is string => Boolean(t),
        ),
        status: 'publicado' as const,
        repo: r.html_url,
        demo: r.homepage || undefined,
        fromGithub: true,
      }));
  } catch (err) {
    console.warn('[github] no se pudo consultar la API:', (err as Error).message);
    return [];
  }
}
