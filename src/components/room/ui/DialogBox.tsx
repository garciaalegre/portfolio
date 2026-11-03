import { useEffect, useState } from 'react';
import { ROBOT_NAME } from '@/data/tour';
import { useRoom } from '../store';
import { useRobotVoice, useTypewriter } from './hooks';

function RobotFace() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="dialog-face">
      <line x1="24" y1="4" x2="24" y2="10" stroke="#6b6378" strokeWidth="2" />
      <circle cx="24" cy="4" r="3" fill="#ff8a65" />
      <circle cx="24" cy="27" r="17" fill="#fff3e6" stroke="#2a1730" strokeWidth="2" />
      <rect x="11" y="18" width="26" height="15" rx="7.5" fill="#1c1530" />
      <rect x="16" y="22" width="4" height="6" rx="2" fill="#6ff7ff" />
      <rect x="28" y="22" width="4" height="6" rx="2" fill="#6ff7ff" />
    </svg>
  );
}

interface Action {
  label: string;
  onClick: () => void;
  primary?: boolean;
}

export function DialogBox({ reducedMotion }: { reducedMotion: boolean }) {
  const mode = useRoom((s) => s.mode);
  const lines = useRoom((s) => s.lines);
  const lineIndex = useRoom((s) => s.lineIndex);
  const stationId = useRoom((s) => s.stationId);
  const panel = useRoom((s) => s.panel);
  const [hidden, setHidden] = useState(false);

  const text = lines[lineIndex] ?? '';
  const { shown, done, skip } = useTypewriter(text, { instant: reducedMotion });
  useRobotVoice(text);

  useEffect(() => setHidden(false), [lines]);
  useEffect(() => useRoom.getState().setTalking(!done), [done]);

  const isLast = lineIndex >= lines.length - 1;
  const store = useRoom.getState;

  const actions: Action[] = [];
  if (!done) {
    actions.push({ label: 'Saltar ▸▸', onClick: skip });
  } else if (!isLast) {
    actions.push({ label: 'Siguiente ▸', onClick: () => store().nextLine(), primary: true });
  } else if (mode === 'greeting') {
    actions.push(
      { label: '¡Sí, enséñamela!', onClick: () => store().goTo('about', 'tour'), primary: true },
      { label: 'Prefiero explorar solo', onClick: () => store().goTo(null, 'explore') },
    );
  } else if (mode === 'tour') {
    actions.push(
      { label: 'Siguiente parada ▸', onClick: () => store().nextStation(), primary: true },
      { label: 'Ver ficha', onClick: () => store().openPanel(stationId) },
    );
  } else if (mode === 'explore' && stationId && panel !== stationId) {
    actions.push({ label: 'Ver ficha', onClick: () => store().openPanel(stationId), primary: true });
  } else if (mode === 'explore' && !stationId) {
    actions.push({ label: 'Hacer el tour', onClick: () => store().goTo('about', 'tour') });
  }

  // Teclado: Enter / → para avanzar (salvo cuando el foco está en un botón)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('button, a, input, textarea')) return;
      if (e.key !== 'Enter' && e.key !== 'ArrowRight') return;
      const primary = actions.find((a) => a.primary) ?? actions[0];
      primary?.onClick();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (mode === 'intro' || !text || hidden) return null;

  return (
    <section className={`dialog ${panel ? 'dialog--with-panel' : ''}`} aria-label={`${ROBOT_NAME} dice`}>
      <div className="dialog-name">
        <RobotFace />
        <span>{ROBOT_NAME}</span>
      </div>
      <p className="dialog-text" onClick={done ? undefined : skip}>
        {shown}
        {!done && <span className="caret" aria-hidden="true" />}
      </p>
      {/* El texto completo, una sola vez, para lectores de pantalla */}
      <p className="sr-only" aria-live="polite">
        {done ? text : ''}
      </p>
      <div className="dialog-actions">
        {actions.map((a) => (
          <button key={a.label} type="button" className={a.primary ? 'ui-btn ui-btn--primary' : 'ui-btn'} onClick={a.onClick}>
            {a.label}
          </button>
        ))}
        {mode === 'tour' && (
          <button type="button" className="ui-link" onClick={() => store().goTo(null, 'explore')}>
            Salir del tour
          </button>
        )}
        {mode === 'explore' && done && (
          <button type="button" className="ui-link" onClick={() => setHidden(true)}>
            Ocultar
          </button>
        )}
      </div>
      <span className="dialog-progress" aria-hidden="true">
        {lines.length > 1 && `${lineIndex + 1}/${lines.length}`}
      </span>
    </section>
  );
}
