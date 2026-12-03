import { useEffect, useRef } from 'react';
import type { StationId } from '@/data/tour';
import type { Profile } from '@/data/types';
import { type Lang, ROUTES } from '@/i18n';
import type { UI } from '@/i18n/ui';
import { formatMonth, formatRange, statusLabel } from '@/lib/format';
import { useRoom } from '../store';
import { useT } from './useT';

interface SectionProps {
  p: Profile;
  t: UI;
  lang: Lang;
}

function Tags({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ul className="tags">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function About({ p, t }: SectionProps) {
  return (
    <>
      <p className="panel-lead">{p.tagline}</p>
      {p.about.map((para) => (
        <p key={para}>{para}</p>
      ))}
      <p>
        <strong>{t.objective}:</strong> {p.objective}
      </p>
      <p>
        <strong>{t.strengths}:</strong> {p.strengths.join(' · ')}
      </p>
      <dl className="facts">
        {p.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
        <div>
          <dt>{t.languages}</dt>
          <dd>{p.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}</dd>
        </div>
      </dl>
    </>
  );
}

function Projects({ p, t, lang }: SectionProps) {
  return (
    <>
      {p.projects.map((pr) => (
        <article className="card" key={pr.name}>
          <header className="card-head">
            <h3>{pr.name}</h3>
            <span className={`status status-${pr.status}`}>{statusLabel(pr.status, lang)}</span>
          </header>
          <p>{pr.summary}</p>
          {pr.highlights.length > 0 && (
            <ul>
              {pr.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}
          <Tags items={pr.tech} />
          {(pr.repo || pr.demo) && (
            <p className="card-links">
              {pr.repo && (
                <a href={pr.repo} target="_blank" rel="noopener">
                  {t.code} ↗
                </a>
              )}
              {pr.demo && (
                <a href={pr.demo} target="_blank" rel="noopener">
                  {t.demo} ↗
                </a>
              )}
            </p>
          )}
        </article>
      ))}
      <p className="muted small">{t.githubAuto}</p>
    </>
  );
}

function Skills({ p, t }: SectionProps) {
  return (
    <>
      {p.skills.map((g) => (
        <section key={g.group} className="skill-group">
          <h3>
            <span className="swatch" style={{ background: g.color }} aria-hidden="true" />
            {g.group}
          </h3>
          <ul className="skills">
            {g.items.map((s) => (
              <li key={s.name}>
                <span>{s.name}</span>
                <span className="meter" role="img" aria-label={t.level(s.level)}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <i
                      key={n}
                      className={n <= s.level ? 'on' : ''}
                      style={n <= s.level ? { background: g.color } : undefined}
                    />
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

function Education({ p, t, lang }: SectionProps) {
  return (
    <>
      {p.education.map((ed) => (
        <article className="card" key={ed.title}>
          <h3>{ed.title}</h3>
          <p className="muted">
            {ed.center} · {formatRange(ed.start, ed.end, lang, ed.expected)}
          </p>
          {ed.subjects && (
            <p>
              <strong>{t.subjects}:</strong> {ed.subjects.join(', ')}.
            </p>
          )}
          {ed.thesis && (
            <p>
              <strong>{t.thesis}:</strong> {ed.thesis}
            </p>
          )}
          {ed.notes && <p>{ed.notes}</p>}
        </article>
      ))}
      {p.certifications.length > 0 && (
        <>
          <h3 className="panel-sub">{t.certifications}</h3>
          <ul>
            {p.certifications.map((c) => (
              <li key={c.name}>
                {c.url ? <a href={c.url}>{c.name}</a> : c.name} — {c.issuer} ({formatMonth(c.date, lang)})
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

function Experience({ p, t, lang }: SectionProps) {
  if (!p.experience.length) return <p>{t.noExperiencePanel}</p>;
  return (
    <ol className="timeline">
      {p.experience.map((e) => (
        <li key={e.company + e.start}>
          <article className="card">
            <h3>{e.role}</h3>
            <p className="muted">
              {e.company} · {e.location} · {formatRange(e.start, e.end, lang)}
            </p>
            {e.summary && <p>{e.summary}</p>}
            <ul>
              {e.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <Tags items={e.tech} />
          </article>
        </li>
      ))}
    </ol>
  );
}

function Contact({ p, t, lang }: SectionProps) {
  return (
    <>
      <p className="panel-lead">{t.contactLead}</p>
      <a className="ui-btn ui-btn--primary ui-btn--block" href={`mailto:${p.email}`}>
        ✉️ {p.email}
      </a>
      <ul className="contact-links">
        {p.links.map((l) => (
          <li key={l.url}>
            <a href={l.url} target="_blank" rel="me noopener">
              {l.label} ↗
            </a>
          </li>
        ))}
        <li>
          <a href={ROUTES.cv[lang]}>{t.downloadCv}</a>
        </li>
      </ul>
    </>
  );
}

const SECTIONS: Record<StationId, (props: SectionProps) => React.JSX.Element> = {
  about: About,
  projects: Projects,
  skills: Skills,
  education: Education,
  experience: Experience,
  contact: Contact,
};

export function InfoPanel({ data }: { data: Profile }) {
  const panel = useRoom((s) => s.panel);
  const stations = useRoom((s) => s.stations);
  const heading = useRef<HTMLHeadingElement>(null);
  const lang = useRoom((s) => s.lang);
  const t = useT();

  useEffect(() => {
    if (panel) heading.current?.focus();
  }, [panel]);

  if (!panel) return null;
  // Fuera del tour, cerrar la ficha devuelve a la vista general; en el tour se sigue en la parada
  const close = () => {
    const s = useRoom.getState();
    if (s.mode === 'tour') s.openPanel(null);
    else s.goTo(null, 'explore');
  };
  const Section = SECTIONS[panel];
  const title = panel === 'about' ? data.name : stations.find((s) => s.id === panel)?.label;

  return (
    <aside className="panel" aria-labelledby="panel-title">
      <header className="panel-header">
        <h2 id="panel-title" ref={heading} tabIndex={-1}>
          {title}
        </h2>
        <button type="button" className="panel-close" aria-label={t.closePanel} onClick={close}>
          ×
        </button>
      </header>
      <div className="panel-body">
        <Section p={data} t={t} lang={lang} />
      </div>
    </aside>
  );
}
