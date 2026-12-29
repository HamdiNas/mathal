import { useEffect, useRef, type RefObject } from 'react';

const START = 10; // px avant de décider si le geste est horizontal
const COMMIT = 60; // px pour tourner la page

/** Zones où un glissement horizontal a déjà un autre sens (clavier, saisie, tableau qui défile…). */
function isReserved(target: Element, root: Element) {
  if (target.closest('input, textarea, .kbd, .lesson-nav, .folder-tabs, dialog')) return true;
  for (let el: Element | null = target; el && el !== root; el = el.parentElement)
    if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true;
  return false;
}

/**
 * Tourner les pages au doigt, comme un livre : vers la gauche = page suivante, vers la droite = précédente.
 * Le contenu suit le doigt ; `canGo` indique si la page visée est ouverte.
 */
export function useSwipe(page: RefObject<HTMLElement | null>, canGo: (dir: 1 | -1) => boolean, go: (dir: 1 | -1) => void) {
  const latest = useRef({ canGo, go });
  useEffect(() => { latest.current = { canGo, go }; });

  useEffect(() => {
    // On écoute toute la zone de lecture : le geste marche aussi sous un panneau court.
    const root = page.current?.closest<HTMLElement>('.main');
    if (!root) return;
    let g: { id: number; x: number; y: number; t: number; dx: number; on: boolean } | null = null;

    const release = () => {
      const el = page.current;
      if (el) {
        el.style.transition = 'transform 0.25s var(--ease)';
        el.style.transform = '';
        el.parentElement?.classList.remove('is-swiping');
      }
      g = null;
    };
    const down = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' || !e.isPrimary || !(e.target instanceof Element) || isReserved(e.target, root)) return;
      g = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, dx: 0, on: false };
    };
    const move = (e: PointerEvent) => {
      if (!g || e.pointerId !== g.id) return;
      const dx = e.clientX - g.x;
      const dy = e.clientY - g.y;
      if (!g.on) {
        if (Math.hypot(dx, dy) < START) return;
        if (Math.abs(dx) < Math.abs(dy) * 1.3 || !getSelection()?.isCollapsed) { g = null; return; }
        g.on = true;
        page.current?.parentElement?.classList.add('is-swiping');
      }
      g.dx = dx;
      const el = page.current;
      if (!el) return;
      el.style.transition = 'none';
      // Page fermée : le contenu résiste au lieu de suivre.
      el.style.transform = `translateX(${dx * (latest.current.canGo(dx < 0 ? 1 : -1) ? 1 : 0.2)}px)`;
    };
    const up = (e: PointerEvent) => {
      if (!g || e.pointerId !== g.id) return;
      const { dx, on, t } = g;
      if (!on) { g = null; return; }
      release();
      // Le doigt se lève parfois sur un bouton : ce n'est pas un appui.
      const swallow = (c: MouseEvent) => { c.preventDefault(); c.stopPropagation(); };
      root.addEventListener('click', swallow, { capture: true, once: true });
      setTimeout(() => root.removeEventListener('click', swallow, true), 80);
      const fast = Math.abs(dx) > 30 && Math.abs(dx) / Math.max(1, e.timeStamp - t) > 0.5;
      const dir = dx < 0 ? 1 : -1;
      if ((Math.abs(dx) > COMMIT || fast) && latest.current.canGo(dir)) latest.current.go(dir);
    };
    const cancel = (e: PointerEvent) => { if (g && e.pointerId === g.id) release(); };

    root.addEventListener('pointerdown', down);
    root.addEventListener('pointermove', move);
    root.addEventListener('pointerup', up);
    root.addEventListener('pointercancel', cancel);
    return () => {
      root.removeEventListener('pointerdown', down);
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerup', up);
      root.removeEventListener('pointercancel', cancel);
    };
  }, [page]);
}
