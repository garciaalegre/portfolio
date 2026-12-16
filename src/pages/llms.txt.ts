import type { APIRoute } from 'astro';
import { ROUTES } from '@/i18n';
import { getPortfolioData } from '@/lib/content';
import { formatRange, statusLabel } from '@/lib/format';

/**
 * /llms.txt (https://llmstxt.org): resumen en Markdown para asistentes de IA.
 * Sale de los mismos datos que el CV, así que nunca se queda desactualizado.
 */
export const GET: APIRoute = async ({ site }) => {
  const p = await getPortfolioData('es');
  const url = (path: string) => new URL(path, site).href;
  const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');

  const text = [
    `# ${p.name}`,
    `> ${p.role}. ${p.tagline}`,
    p.about.join('\n\n'),
    `**Objetivo:** ${p.objective}\n**Ubicación:** ${p.location}\n**Contacto:** ${p.email}`,

    '## Páginas',
    list([
      `[CV completo en español](${url(ROUTES.cv.es)}): perfil, formación, experiencia, proyectos y conocimientos`,
      `[CV in English](${url(ROUTES.cv.en)}): the same CV in English`,
      `[Habitación 3D interactiva](${url(ROUTES.home.es)}): la misma información presentada por un robot guía`,
      ...p.links.map((l) => `[${l.label}](${l.url})`),
    ]),

    '## Formación',
    list(
      p.education.map((e) =>
        [
          `${e.title}, ${e.center}: ${formatRange(e.start, e.end, 'es', e.expected)}`,
          e.subjects && `Asignaturas preferidas: ${e.subjects.join(', ')}`,
          e.thesis && `TFG: ${e.thesis}`,
        ]
          .filter(Boolean)
          .join('. '),
      ),
    ),

    '## Experiencia',
    list(
      p.experience.map(
        (e) =>
          `${e.role} en ${e.company}, ${e.location}: ${formatRange(e.start, e.end, 'es')}. ${e.highlights.join(' ')}` +
          (e.tech.length ? ` Tecnologías: ${e.tech.join(', ')}.` : ''),
      ),
    ),

    '## Proyectos',
    list(
      p.projects.map(
        (pr) =>
          `${pr.repo ? `[${pr.name}](${pr.repo})` : pr.name} (${statusLabel(pr.status, 'es').toLowerCase()}): ${pr.summary}` +
          (pr.tech.length ? ` Tecnologías: ${pr.tech.join(', ')}.` : ''),
      ),
    ),

    '## Conocimientos',
    list(p.skills.map((g) => `${g.group}: ${g.items.map((i) => i.name).join(', ')}`)),

    '## Idiomas',
    list(p.languages.map((l) => `${l.name}: ${l.level}`)),
  ].join('\n\n');

  return new Response(text + '\n', { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
