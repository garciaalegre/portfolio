import { lazy, Suspense, useEffect, useState } from 'react';
import type { Profile } from '@/data/types';
import type { Lang } from '@/i18n';

// three.js y la escena van en su propio chunk (≈250 KB comprimido)
const RoomApp = lazy(() => import('./RoomApp'));

/** El visitante ha pedido ahorrar datos (Chrome/Android: «Ahorro de datos» / «Modo Lite»). */
function wantsSaveData() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return connection?.saveData === true;
}

/**
 * Isla React de la portada. Normalmente descarga la habitación nada más abrir
 * la página para que «Entrar» esté listo cuanto antes. Con el ahorro de datos
 * activado espera a que el visitante la pida:
 *   room:deferred → (lo emite esta isla) la portada ofrece «Cargar la habitación»
 *   room:load     → (lo emite la portada) empieza la descarga
 */
export default function RoomExperience(props: { data: Profile; lang: Lang }) {
  const [load, setLoad] = useState(() => !wantsSaveData());

  useEffect(() => {
    if (load) return;
    window.__roomDeferred = true;
    window.dispatchEvent(new Event('room:deferred'));
    const start = () => setLoad(true);
    window.addEventListener('room:load', start, { once: true });
    return () => window.removeEventListener('room:load', start);
  }, [load]);

  if (!load) return null;
  return (
    <Suspense fallback={null}>
      <RoomApp {...props} />
    </Suspense>
  );
}
