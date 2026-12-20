import { useState } from 'react';
import { allDays, dayByNumber } from '../content';
import { dateOfDay, dayStatus, daysBetween, localDate, type DayStatus } from '../domain/progress';
import { stripHarakat } from '../domain/arabic';
import type { DayContent } from '../domain/types';
import { ArrowLeft, ArrowRight, Lock, Stamp } from '../components/Icons';
import { IconButton } from '../components/Button';
import { useStore } from '../store';
import type { Go } from '../App';

const LABEL: Record<DayStatus, string> = {
  fait: 'Fait',
  aujourdhui: "Aujourd'hui",
  'a-rattraper': 'À rattraper',
  ouvert: 'Ouvert',
  'a-venir': 'À venir',
};

/** Texte arabe de la case : le proverbe, son mot-clé s'il est long, ou « révision » pour un bilan. */
const cellText = (d: DayContent) => (d.kind === 'lecon' ? d.proverb.motCle ?? d.proverb.ar : 'مُرَاجَعَةٌ');

const WEEKDAYS = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'];

/** Mois sous forme d'index absolu (année × 12 + mois), pour naviguer facilement. */
const monthIndex = (iso: string) => {
  const [y, m] = iso.split('-').map(Number);
  return y * 12 + (m - 1);
};

/** Le parcours vu comme un vrai calendrier mensuel. Un jour manqué reste rattrapable. */
export function Path({ go }: { go: Go }) {
  const { progress } = useStore();
  const total = allDays.length;
  const first = monthIndex(progress.startDate);
  const last = monthIndex(dateOfDay(progress, total));
  const [month, setMonth] = useState(() => Math.min(last, Math.max(first, monthIndex(localDate()))));

  const year = Math.floor(month / 12);
  const m = month % 12;
  const daysInMonth = new Date(year, m + 1, 0).getDate();
  const offset = (new Date(year, m, 1).getDay() + 6) % 7; // lundi = 0
  const today = localDate();
  // Séances débloquées du mois affiché (liste visible sur téléphone, où les cases sont trop petites).
  const unlocked = Array.from({ length: daysInMonth }, (_, i) => localDate(new Date(year, m, i + 1)))
    .map((iso) => ({ iso, n: daysBetween(progress.startDate, iso) + 1 }))
    .filter(({ n }) => n >= 1 && n <= total && dayStatus(progress, n) !== 'a-venir')
    .reverse();
  const shortDate = (iso: string) => {
    const [yy, mm, dd] = iso.split('-').map(Number);
    return new Date(yy, mm - 1, dd).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
  };
  const title = new Date(year, m, 1).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

  return (
    <div className="page wide">
      <p className="eyebrow">Module 1 · Les fondations</p>
      <h1 className="page-title">Calendrier</h1>
      <p className="lead">Une séance par jour. Un jour manqué reste disponible : tu peux le rattraper quand tu veux.</p>

      <div className="month-bar">
        <h2 className="month-title">{title.charAt(0).toUpperCase() + title.slice(1)}</h2>
        <div className="month-nav">
          <IconButton label="Mois précédent" disabled={month <= first} onClick={() => setMonth(month - 1)}>
            <ArrowLeft />
          </IconButton>
          <IconButton label="Mois suivant" disabled={month >= last} onClick={() => setMonth(month + 1)}>
            <ArrowRight />
          </IconButton>
        </div>
      </div>

      <div className="month-grid" role="grid">
        {WEEKDAYS.map((w) => (
          <span key={w} className="month-weekday">{w}</span>
        ))}
        {Array.from({ length: offset }, (_, i) => (
          <span key={`v${i}`} className="cal-cell is-blank" />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const date = i + 1;
          const iso = localDate(new Date(year, m, date));
          const n = daysBetween(progress.startDate, iso) + 1;
          const content = n >= 1 && n <= total ? dayByNumber(n) : undefined;
          const isToday = iso === today;

          if (!content) {
            return (
              <span key={iso} className={`cal-cell is-outside ${isToday ? 'is-today' : ''}`}>
                <span className="cal-num">{date}</span>
              </span>
            );
          }
          const st = dayStatus(progress, n);
          const kind = content.kind === 'bilan' ? 'Bilan' : 'Leçon';
          return (
            <button
              key={iso}
              className={`cal-cell st-${st} ${isToday ? 'is-today' : ''}`}
              disabled={st === 'a-venir'}
              onClick={() => go({ name: 'day', day: n })}
              title={st === 'fait' ? `${kind} faite — ${content.title}` : `${kind} — ${LABEL[st]}`}
              aria-label={`${date} — ${kind}, ${LABEL[st].toLowerCase()}`}
            >
              <span className="cal-top">
                <span className="cal-num">{date}</span>
                {st === 'fait' && <Stamp className="stamp" />}
              </span>
              {st === 'a-venir' ? (
                <span className="cal-mark"><Lock width={15} height={15} /></span>
              ) : (
                <bdi className="cal-ar" dir="rtl" lang="ar">
                  {progress.settings.harakat ? cellText(content) : stripHarakat(cellText(content))}
                </bdi>
              )}
            </button>
          );
        })}
      </div>

      {unlocked.length > 0 && (
        <ul className="agenda">
          {unlocked.map(({ iso, n }) => {
            const c = dayByNumber(n)!;
            const st = dayStatus(progress, n);
            const text = progress.settings.harakat ? cellText(c) : stripHarakat(cellText(c));
            return (
              <li key={iso}>
                <button className={`agenda-row st-${st}`} onClick={() => go({ name: 'day', day: n })}>
                  <span className="agenda-date">{shortDate(iso)}</span>
                  <bdi className="agenda-ar" dir="rtl" lang="ar">{text}</bdi>
                  <span className="agenda-state">
                    {st === 'fait' ? <Stamp width={26} height={26} className="stamp" /> : LABEL[st]}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <div className="legend">
        <span><i className="dot st-fait" /> Fait</span>
        <span><i className="dot st-aujourdhui" /> Aujourd'hui</span>
        <span><i className="dot st-a-rattraper" /> À rattraper</span>
        <span><i className="dot st-a-venir" /> À venir</span>
      </div>
    </div>
  );
}
