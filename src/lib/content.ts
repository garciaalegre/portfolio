import { getProfile } from '@/data/profile';
import type { Profile, Project } from '@/data/types';
import type { Lang } from '@/i18n';
import { fetchGithubProjects } from './github';

let remote: Promise<Project[]> | undefined;
const cached = new Map<Lang, Promise<Profile>>();

/**
 * Perfil final que consumen las páginas: datos manuales + repos de GitHub.
 * Los proyectos manuales tienen prioridad si coinciden de nombre o de repo.
 * La API de GitHub se consulta una sola vez por build, sea cual sea el idioma.
 */
export function getPortfolioData(lang: Lang): Promise<Profile> {
  let data = cached.get(lang);
  if (!data) {
    data = (async () => {
      const profile = getProfile(lang);
      remote ??= fetchGithubProjects(profile.githubUser);
      const repos = await remote;
      const names = new Set(profile.projects.map((p) => p.name.toLowerCase()));
      const urls = new Set(profile.projects.map((p) => p.repo?.toLowerCase()).filter(Boolean));
      return {
        ...profile,
        projects: [
          ...profile.projects,
          ...repos.filter((p) => !names.has(p.name.toLowerCase()) && !urls.has(p.repo?.toLowerCase())),
        ],
      };
    })();
    cached.set(lang, data);
  }
  return data;
}
