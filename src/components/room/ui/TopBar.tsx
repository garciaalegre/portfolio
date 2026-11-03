import type { Profile } from '@/data/types';
import { selectStation } from '../Hotspot';
import { useRoom } from '../store';

export function TopBar({ data }: { data: Profile }) {
  const mode = useRoom((s) => s.mode);
  const stations = useRoom((s) => s.stations);
  const stationId = useRoom((s) => s.stationId);
  const panel = useRoom((s) => s.panel);
  const sound = useRoom((s) => s.sound);
  const canGoBack = stationId !== null || panel !== null || mode === 'tour';

  if (mode === 'intro') return null;

  return (
    <header className="topbar">
      <button type="button" className="brand" onClick={() => useRoom.getState().goTo(null, 'explore')} title="Vista general">
        <strong>{data.shortName}</strong>
        <span>{data.role}</span>
      </button>

      {canGoBack && (
        <button
          type="button"
          className="ui-btn ui-btn--small back-btn"
          onClick={() => useRoom.getState().back()}
          title={panel ? 'Cerrar la ficha (Esc)' : 'Volver a la vista general (Esc)'}
        >
          ← Volver
        </button>
      )}

      <nav className="chips" aria-label="Secciones de la habitación">
        {stations.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`chip ${stationId === s.id ? 'chip--active' : ''}`}
            aria-current={stationId === s.id ? 'true' : undefined}
            onClick={() => selectStation(s.id)}
          >
            {s.label}
          </button>
        ))}
      </nav>

      <div className="topbar-actions">
        <button
          type="button"
          className="icon-btn"
          aria-pressed={sound}
          aria-label={sound ? 'Quitar la música' : 'Poner música'}
          title={sound ? 'Quitar la música' : 'Poner música'}
          onClick={() => useRoom.getState().toggleSound()}
        >
          {sound ? '🔊' : '🔇'}
        </button>
        <a className="ui-btn ui-btn--small" href="/cv">
          Modo CV
        </a>
      </div>
    </header>
  );
}
