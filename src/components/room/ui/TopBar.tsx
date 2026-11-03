import type { Profile } from '@/data/types';
import { selectStation } from '../Hotspot';
import { useRoom } from '../store';

export function TopBar({ data }: { data: Profile }) {
  const mode = useRoom((s) => s.mode);
  const stations = useRoom((s) => s.stations);
  const stationId = useRoom((s) => s.stationId);
  const voice = useRoom((s) => s.voice);
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  if (mode === 'intro') return null;

  return (
    <header className="topbar">
      <button type="button" className="brand" onClick={() => useRoom.getState().goTo(null, 'explore')} title="Vista general">
        <strong>{data.shortName}</strong>
        <span>{data.role}</span>
      </button>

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
        {canSpeak && (
          <button
            type="button"
            className="icon-btn"
            aria-pressed={voice}
            aria-label={voice ? 'Silenciar al robot' : 'Activar la voz del robot'}
            title={voice ? 'Silenciar al robot' : 'Activar la voz del robot'}
            onClick={() => useRoom.getState().toggleVoice()}
          >
            {voice ? '🔊' : '🔇'}
          </button>
        )}
        <a className="ui-btn ui-btn--small" href="/cv">
          Modo CV
        </a>
      </div>
    </header>
  );
}
