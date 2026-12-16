import { useEffect, useRef } from 'react';
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

// Progress includes the approach to the sticky stage and the travel past its top.
export function useTabletMotion() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rail = track.current!;
    const pin = rail.querySelector<HTMLElement>('.device-pin')!;
    const device = rail.querySelector<HTMLElement>('.demo')!;
    const hero = rail.closest<HTMLElement>('.hero')!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0,
      start = 0,
      distance = 1,
      initial = 0.8,
      tilt = 0,
      radius = 0,
      depth = 0,
      previous = -1,
      disposed = false;
    function paint() {
      raf = 0;
      if (motion.matches || disposed) return;
      const p = clamp((start - rail.getBoundingClientRect().top) / (start + distance));
      if (p === previous) return;
      previous = p;
      const turn = ease(clamp(p / 0.89)),
        zoom = ease(p);
      const size = initial + (1 - initial) * zoom;
      const lift = depth * Math.sin(Math.PI * p) ** 2;
      device.style.transform = `perspective(${Math.max(1650, innerWidth * 1.55)}px) translateY(${lift}px) rotateX(${tilt * (1 - turn)}deg) scale(${size})`;
      device.style.setProperty('--round', radius * (1 - ease(clamp((p - 0.65) / 0.35))) + 'px');
      device.style.setProperty('--shine', String(0.64 * Math.sin(Math.PI * p)));
      device.style.setProperty('--sweep', -58 + 225 * p + '%');
      pin.classList.toggle('arrived', p >= 0.999);
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(paint);
    }
    function measure() {
      if (disposed) return;
      previous = -1;
      if (motion.matches) {
        device.style.removeProperty('transform');
        pin.classList.remove('arrived');
        return;
      }
      const w = hero.clientWidth,
        small = w <= 760;
      distance = Math.round(Math.min(innerHeight * (small ? 0.44 : 0.64), 700));
      hero.style.setProperty('--travel', distance + 'px');
      initial = small ? 0.878 : Math.min(0.856, Math.max(0.56, 1090 / w));
      tilt = small ? 6 : 12;
      depth = Math.min(innerHeight * 0.078, 84);
      radius = small ? 17 : 24;
      start = Math.max(1, rail.getBoundingClientRect().top + scrollY);
      paint();
    }
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('pageshow', measure);
    motion.addEventListener('change', measure);
    void document.fonts.ready.then(measure);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      window.removeEventListener('pageshow', measure);
      motion.removeEventListener('change', measure);
    };
  }, []);
  return track;
}
