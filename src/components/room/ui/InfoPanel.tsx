import { useEffect, useRef } from 'react';
import type { StationId } from '@/data/tour';
import type { Profile } from '@/data/types';
import { formatRange, STATUS_LABEL } from '@/lib/format';
import { useRoom } from '../store';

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

function About({ p }: { p: Profile }) {
  return (
    <>
      <p className="panel-lead">{p.tagline}</p>
      {p.about.map((para) => (
        <p key={para}>{para}</p>
      ))}
      <dl className="facts">
        {p.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
        <div>
          <dt>Idiomas</dt>
          <dd>{p.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}</dd>
        </div>
      </dl>
    </>
  );
}

function Projects({ p }: { p: Profile }) {
  return (
    <>
      {p.projects.map((pr) => (
        <article className="card" key={pr.name}>
          <header className="card-head">
            <h3>{pr.name}</h3>
            <span className={`status status-${pr.status}`}>{STATUS_LABEL[pr.status]}</span>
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
                  Código ↗
                </a>
              )}
              {pr.demo && (
                <a href={pr.demo} target="_blank" rel="noopener">
                  Demo ↗
                </a>
              )}
            </p>
          )}
        </article>
      ))}
      <p className="muted small">Los repositorios de GitHub con el topic «portfolio» aparecen aquí automáticamente.</p>
    </>
  );
}

function Skills({ p }: { p: Profile }) {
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
                <span className="meter" role="img" aria-label={`Nivel ${s.level} de 5`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <i key={n} className={n <= s.level ? 'on' : ''} style={n <= s.level ? { background: g.color } : undefined} />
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

function Education({ p }: { p: Profile }) {
  return (
    <>
      {p.education.map((ed) => (
        <article className="card" key={ed.title}>
          <h3>{ed.title}</h3>
          <p className="muted">
            {ed.center} · {formatRange(ed.start, ed.end)}
          </p>
          {ed.notes && <p>{ed.notes}</p>}
        </article>
      ))}
      {p.certifications.length > 0 && (
        <>
          <h3 className="panel-sub">Certificaciones</h3>
          <ul>
            {p.certifications.map((c) => (
              <li key={c.name}>
                {c.url ? <a href={c.url}>{c.name}</a> : c.name} — {c.issuer} ({c.date})
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

function Experience({ p }: { p: Profile }) {
  if (!p.experience.length) return <p>Aún sin experiencia profesional: ¡buscando la primera!</p>;
  return (
    <ol className="timeline">
      {p.experience.map((e) => (
        <li key={e.company + e.start}>
          <article className="card">
            <h3>{e.role}</h3>
            <p className="muted">
              {e.company} · {e.location} · {formatRange(e.start, e.end)}
            </p>
            <p>{e.summary}</p>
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

function Contact({ p }: { p: Profile }) {
  return (
    <>
      <p className="panel-lead">¿Hablamos? Respondo rápido.</p>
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
          <a href="/cv">Ver / descargar CV</a>
        </li>
      </ul>
    </>
  );
}

const SECTIONS: Record<StationId, (props: { p: Profile }) => React.JSX.Element> = {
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

  useEffect(() => {
    if (panel) heading.current?.focus();
  }, [panel]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') useRoom.getState().openPanel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!panel) return null;
  const Section = SECTIONS[panel];
  const title = panel === 'about' ? data.name : stations.find((s) => s.id === panel)?.label;

  return (
    <aside className="panel" aria-labelledby="panel-title">
      <header className="panel-header">
        <h2 id="panel-title" ref={heading} tabIndex={-1}>
          {title}
        </h2>
        <button type="button" className="panel-close" aria-label="Cerrar ficha" onClick={() => useRoom.getState().openPanel(null)}>
          ×
        </button>
      </header>
      <div className="panel-body">
        <Section p={data} />
      </div>
    </aside>
  );
}
