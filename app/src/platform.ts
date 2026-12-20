// Détection de l'environnement : bureau (Electron), téléphone ou tablette tactile, app installée sur l'écran d'accueil.

export const isDesktopApp = navigator.userAgent.includes('Electron');

/** Écran tactile sans souris (iPhone, iPad, Android). */
export const isTouch = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;

/** Ouverte depuis l'icône de l'écran d'accueil (iOS : navigator.standalone). */
export const isStandalone =
  (typeof matchMedia === 'function' && matchMedia('(display-mode: standalone)').matches) ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;

/** Cache hors connexion : version web compilée, servie en HTTPS (ou localhost), hors Electron. */
export const offlineSupported =
  import.meta.env.PROD && !isDesktopApp && location.protocol !== 'file:' && window.isSecureContext && 'serviceWorker' in navigator;

export function registerOfflineCache() {
  if (!offlineSupported) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
  });
}

/** Vrai quand l'app entière est en cache et s'ouvre sans connexion. */
export async function offlineReady(): Promise<boolean> {
  if (!offlineSupported) return false;
  await navigator.serviceWorker.ready;
  return !!navigator.serviceWorker.controller && (await caches.keys()).some((k) => k.startsWith('mathal-'));
}

/** Écran tactile : un toucher hors d'une définition de terme la referme (Safari iOS ne retire pas toujours le focus). */
export function closeTipsOnOutsideTap() {
  if (!isTouch) return;
  document.addEventListener('pointerdown', (e) => {
    const active = document.activeElement as HTMLElement | null;
    if (active?.classList.contains('term') && !active.contains(e.target as Node)) active.blur();
  });
}
