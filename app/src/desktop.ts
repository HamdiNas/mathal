// Accès aux fonctions du bureau (présentes seulement dans l'application Electron).
import { allDays } from './content';
import { localDate, missedDays, todayDay, type Progress } from './domain/progress';

interface DesktopApi {
  getAutoStart(): Promise<boolean>;
  setAutoStart(on: boolean): Promise<boolean>;
  notify(title: string, body: string): Promise<boolean>;
}

export const desktop: DesktopApi | undefined = (window as unknown as { desktop?: DesktopApi }).desktop;

const NOTIFIED_KEY = 'proverbe-du-jour.notifie-le';

/** Rappel du jour : une notification par jour au plus, seulement s'il reste quelque chose à faire. */
export function remindIfDue(p: Progress) {
  if (!desktop) return;
  const today = localDate();
  if (localStorage.getItem(NOTIFIED_KEY) === today) return;
  const maxDay = allDays[allDays.length - 1].day;
  const t = todayDay(p);
  const todayPending = t <= maxDay && !p.completed[t];
  const late = missedDays(p, maxDay).length;
  if (!todayPending && !late) return;
  const body = [
    todayPending ? `Jour ${t} : ton proverbe du jour t'attend (5 à 10 min).` : 'La séance du jour est faite.',
    late ? `${late} jour${late > 1 ? 's' : ''} à rattraper.` : '',
  ]
    .filter(Boolean)
    .join(' ');
  desktop.notify('Mathal', body);
  localStorage.setItem(NOTIFIED_KEY, today);
}
