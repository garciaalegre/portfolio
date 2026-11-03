import { profile } from '@/data/profile';
import type { Profile } from '@/data/types';
import { fetchGithubProjects } from './github';

let cached: Promise<Profile> | undefined;

/**
 * Perfil final que consumen las páginas: datos manuales + repos de GitHub.
 * Los proyectos manuales tienen prioridad si coinciden de nombre con un repo.
 */
export function getPortfolioData(): Promise<Profile> {
  cached ??= (async () => {
    const remote = await fetchGithubProjects(profile.githubUser);
    const manualNames = new Set(profile.projects.map((p) => p.name.toLowerCase()));
    return {
      ...profile,
      projects: [...profile.projects, ...remote.filter((p) => !manualNames.has(p.name.toLowerCase()))],
    };
  })();
  return cached;
}
