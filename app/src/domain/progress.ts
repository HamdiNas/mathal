// Progression de l'apprenant, stockée localement (localStorage), sans serveur.

export type UnlockMode = 'quotidien' | 'libre';
export type ArSize = 'm' | 'l' | 'xl';
/** Sur écran tactile : clavier arabe de l'app (avec les voyelles) ou clavier du téléphone. */
export type KeyboardMode = 'app' | 'systeme';

export interface DayResult {
  /** Date de réalisation (AAAA-MM-JJ, heure locale). */
  date: string;
  score: number;
  total: number;
}

export interface Settings {
  /** Afficher les voyelles du proverbe par défaut. */
  harakat: boolean;
  arSize: ArSize;
  unlock: UnlockMode;
  keyboard: KeyboardMode;
}

export interface Progress {
  version: 1;
  /** Date du premier lancement : le jour 1 du parcours. */
  startDate: string;
  completed: Record<number, DayResult>;
  settings: Settings;
}

const KEY = 'proverbe-du-jour.v1';

export const localDate = (d = new Date()) => {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

const toDay = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d) / 86_400_000;
};
export const daysBetween = (a: string, b: string) => toDay(b) - toDay(a);

export const defaultProgress = (): Progress => ({
  version: 1,
  startDate: localDate(),
  completed: {},
  settings: { harakat: true, arSize: 'l', unlock: 'quotidien', keyboard: 'app' },
});

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultProgress();
    const p = JSON.parse(raw) as Progress;
    return { ...defaultProgress(), ...p, settings: { ...defaultProgress().settings, ...p.settings } };
  } catch {
    return defaultProgress();
  }
}

export const saveProgress = (p: Progress) => localStorage.setItem(KEY, JSON.stringify(p));

/** Le jour du parcours qui correspond à aujourd'hui (jour 1 = date de début). */
export const todayDay = (p: Progress, today = localDate()) => Math.max(1, daysBetween(p.startDate, today) + 1);

/** Date calendaire (AAAA-MM-JJ) d'un jour du parcours. */
export function dateOfDay(p: Progress, day: number): string {
  const [y, m, d] = p.startDate.split('-').map(Number);
  return localDate(new Date(y, m - 1, d + day - 1));
}

/** Dernier jour accessible : en mode quotidien, celui d'aujourd'hui ; les jours passés restent ouverts (rattrapage). */
export function lastUnlockedDay(p: Progress, today = localDate()): number {
  return p.settings.unlock === 'libre' ? Infinity : todayDay(p, today);
}

export const isUnlocked = (p: Progress, day: number, today = localDate()) => day <= lastUnlockedDay(p, today);

export type DayStatus = 'fait' | 'aujourdhui' | 'a-rattraper' | 'ouvert' | 'a-venir';

/** Statut d'un jour, vu comme une case de calendrier. */
export function dayStatus(p: Progress, day: number, today = localDate()): DayStatus {
  if (p.completed[day]) return 'fait';
  const t = todayDay(p, today);
  if (day === t) return 'aujourdhui';
  if (day < t) return 'a-rattraper';
  return isUnlocked(p, day, today) ? 'ouvert' : 'a-venir';
}

/** Jours passés non faits, du plus ancien au plus récent. */
export function missedDays(p: Progress, maxDay: number, today = localDate()): number[] {
  const t = Math.min(todayDay(p, today) - 1, maxDay);
  const out: number[] = [];
  for (let d = 1; d <= t; d++) if (!p.completed[d]) out.push(d);
  return out;
}

/** Série de jours consécutifs avec au moins une séance, jusqu'à aujourd'hui (ou hier). */
export function streak(p: Progress, today = localDate()): number {
  const dates = new Set(Object.values(p.completed).map((r) => r.date));
  let n = 0;
  let cursor = toDay(today);
  if (!dates.has(today)) cursor -= 1; // la série n'est pas perdue tant que la journée n'est pas finie
  const fmt = (dayNum: number) => new Date(dayNum * 86_400_000).toISOString().slice(0, 10);
  while (dates.has(fmt(cursor))) {
    n++;
    cursor--;
  }
  return n;
}
