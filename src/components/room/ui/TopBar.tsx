import type { Profile } from '@/data/types';
import { otherLang, ROUTES } from '@/i18n';
import { selectStation } from '../Hotspot';
import { useRoom } from '../store';
import { useT } from './useT';

export function TopBar({ data }: { data: Profile }) {
  const mode = useRoom((s) => s.mode);
  const stations = useRoom((s) => s.stations);
  const stationId = useRoom((s) => s.stationId);
  const panel = useRoom((s) => s.panel);
  const sound = useRoom((s) => s.sound);
  const lang = useRoom((s) => s.lang);
  const t = useT();
  const canGoBack = stationId !== null || panel !== null || mode === 'tour';

  if (mode === 'intro') return null;

  return (
    <header className="topbar">
      <button
        type="button"
        className="brand"
        onClick={() => useRoom.getState().goTo(null, 'explore')}
        title={t.overview}
      >
        <strong>{data.shortName}</strong>
        <span>{data.role}</span>
      </button>

      {canGoBack && (
        <button
          type="button"
          className="ui-btn ui-btn--small back-btn"
          onClick={() => useRoom.getState().back()}
          title={panel ? t.backClosePanel : t.backOverview}
        >
          {t.back}
        </button>
      )}

      <nav className="chips" aria-label={t.sections}>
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
          aria-label={sound ? t.musicOff : t.musicOn}
          title={sound ? t.musicOff : t.musicOn}
          onClick={() => useRoom.getState().toggleSound()}
        >
          {sound ? '🔊' : '🔇'}
        </button>
        <a
          className="icon-btn lang-btn"
          href={ROUTES.home[otherLang(lang)]}
          hrefLang={otherLang(lang)}
          title={t.switchLangLabel}
        >
          {otherLang(lang).toUpperCase()}
        </a>
        <a className="ui-btn ui-btn--small" href={ROUTES.cv[lang]}>
          {t.cvMode}
        </a>
      </div>
    </header>
  );
}
