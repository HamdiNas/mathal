// Détection de l'environnement : bureau (Electron), téléphone ou tablette tactile, app installée sur l'écran d'accueil.

export const isDesktopApp = navigator.userAgent.includes('Electron');

/** Écran tactile sans souris (iPhone, iPad, Android). */
export const isTouch = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;

/** Ouverte depuis l'icône de l'écran d'accueil (iOS : navigator.standalone). */
export const isStandalone =
  (typeof matchMedia === 'function' && matchMedia('(display-mode: standalone)').matches) ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;

/** Hors connexion : met l'application en cache (version web servie en HTTPS uniquement). */
export function registerOfflineCache() {
  if (isDesktopApp || !('serviceWorker' in navigator) || location.protocol !== 'https:') return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

/** Écran tactile : un toucher hors d'une définition de terme la referme (Safari iOS ne retire pas toujours le focus). */
export function closeTipsOnOutsideTap() {
  if (!isTouch) return;
  document.addEventListener('pointerdown', (e) => {
    const active = document.activeElement as HTMLElement | null;
    if (active?.classList.contains('term') && !active.contains(e.target as Node)) active.blur();
  });
}
