import { useCallback, useEffect, useRef, useState } from 'react';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/** Revela el texto letra a letra. `skip()` lo muestra entero de golpe. */
export function useTypewriter(text: string, { cps = 42, instant = false } = {}) {
  const [count, setCount] = useState(instant ? text.length : 0);
  const raf = useRef(0);

  useEffect(() => {
    if (instant) {
      setCount(text.length);
      return;
    }
    setCount(0);
    const start = performance.now();
    const tick = (now: number) => {
      const n = Math.min(text.length, Math.floor(((now - start) / 1000) * cps));
      setCount(n);
      if (n < text.length) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [text, cps, instant]);

  const done = count >= text.length;
  const skip = useCallback(() => {
    cancelAnimationFrame(raf.current);
    setCount(text.length);
  }, [text]);

  return { shown: text.slice(0, count), done, skip };
}
