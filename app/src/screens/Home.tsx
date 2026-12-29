import { allDays, dayByNumber, lessons, vocabularyUpTo } from '../content';
import { isProverbId } from '../domain/proverbTest';
import { ArabicBlock } from '../components/Rich';
import { Button } from '../components/Button';
import { dateOfDay, missedDays, streak, todayDay } from '../domain/progress';
import { useStore } from '../store';
import type { Go } from '../App';

const fmtDate = (iso: string, opts: Intl.DateTimeFormatOptions) => {
  const [y, m, d] = iso.split('-').map(Number);
  const s = new Date(y, m - 1, d).toLocaleDateString('fr-FR', opts);
  return s.charAt(0).toUpperCase() + s.slice(1);
};

export function Home({ go }: { go: Go }) {
  const { progress } = useStore();
  const maxDay = allDays[allDays.length - 1].day;
  const t = todayDay(progress);
  const today = t <= maxDay ? dayByNumber(t) : undefined;
  const todayDone = today ? !!progress.completed[today.day] : false;
  const missed = missedDays(progress, maxDay);
  const doneDays = new Set(Object.keys(progress.completed).map(Number));
  const s = streak(progress);
  const learned = vocabularyUpTo(doneDays).length;
  const tests = [
    { kind: 'mots', title: 'Teste tes mots', n: learned, unit: 'mot', again: progress.aRevoir.filter((id) => !isProverbId(id)).length },
    {
      kind: 'proverbes', title: 'Teste tes proverbes', unit: 'proverbe',
      n: lessons().filter((l) => doneDays.has(l.day)).length,
      again: progress.aRevoir.filter(isProverbId).length,
    },
  ] as const;

  return (
    <div className="page home">
      <p className="eyebrow">{fmtDate(dateOfDay(progress, t), { weekday: 'long', day: 'numeric', month: 'long' })}</p>

      {today && !todayDone && (
        <>
          <h1 className="hero-title">{today.kind === 'lecon' ? 'Le proverbe du jour' : 'Le bilan de la semaine'}</h1>
          <article className="hero-card">
            <div className="hero-meta">
              <span>Module {today.module}</span>
              <span>Semaine {today.week}</span>
              <span>Jour {today.day}</span>
            </div>
            {today.kind === 'lecon' ? (
              <ArabicBlock text={today.proverb.ar} className="hero-proverb" harakat={progress.settings.harakat} />
            ) : (
              <p className="hero-review">{today.exercises.length} questions pour faire le point.</p>
            )}
            <div className="hero-foot">
              <span className="muted">{today.kind === 'lecon' ? '5 à 10 minutes' : 'Environ 10 minutes'}</span>
              <Button variant="primary" size="lg" arrow="next" onClick={() => go({ name: 'day', day: today.day })}>
                {today.kind === 'lecon' ? 'Commencer' : 'Faire le bilan'}
              </Button>
            </div>
          </article>
        </>
      )}

      {today && todayDone && (
        <>
          <h1 className="hero-title">{missed.length ? 'Le jour est fait.' : "C'est tout pour aujourd'hui."}</h1>
          <article className="hero-card quiet">
            <p>
              {missed.length
                ? 'Il te reste des jours à rattraper, juste en dessous.'
                : 'Rendez-vous demain pour le prochain proverbe. Tu peux relire ton carnet en attendant.'}
            </p>
            <div className="hero-foot">
              <span />
              <Button arrow="next" onClick={() => go({ name: 'notebook' })}>Ouvrir le carnet</Button>
            </div>
          </article>
        </>
      )}

      {!today && (
        <>
          <h1 className="hero-title">Le module 1 est terminé.</h1>
          <article className="hero-card quiet">
            <p>Le module 2 est en préparation. Tu peux refaire les leçons depuis le calendrier.</p>
            <div className="hero-foot">
              <span />
              <Button arrow="next" onClick={() => go({ name: 'path' })}>Voir le calendrier</Button>
            </div>
          </article>
        </>
      )}

      {missed.length > 0 && (
        <section className="catchup">
          <h2 className="section-title">À rattraper</h2>
          <p className="muted small">Conseil : fais-les dans l'ordre, chaque leçon s'appuie sur la précédente.</p>
          <ul className="catchup-list">
            {missed.map((d) => {
              const c = dayByNumber(d)!;
              return (
                <li key={d}>
                  <button className="catchup-row" onClick={() => go({ name: 'day', day: d })}>
                    <span className="catchup-date">{fmtDate(dateOfDay(progress, d), { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                    <span className="catchup-day">Jour {d}</span>
                    {c.kind === 'lecon' ? (
                      <bdi className="catchup-ar" dir="rtl" lang="ar">{c.proverb.ar}</bdi>
                    ) : (
                      <span className="catchup-ar catchup-title">{c.title}</span>
                    )}
                    <span className="catchup-go">Rattraper</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {learned > 0 && (
        <section className="test-cards">
          {tests.map((x) => (
            <div key={x.kind} className="test-card">
              <div>
                <h2>{x.title}</h2>
                <p className="muted small">
                  {x.n} {x.unit}{x.n > 1 && 's'} appris{x.again > 0 && `, dont ${x.again} à revoir`}
                </p>
              </div>
              <Button arrow="next" aria-label={`${x.title} : commencer`} onClick={() => go({ name: 'test', kind: x.kind })}>Tester</Button>
            </div>
          ))}
        </section>
      )}

      <div className="stats">
        <div className="stat"><span className="stat-value">{s}</span><span className="stat-label">{s > 1 ? 'jours de suite' : 'jour de suite'}</span></div>
        <div className="stat"><span className="stat-value">{doneDays.size}<span className="stat-of"> / {Math.min(t, maxDay)}</span></span><span className="stat-label">jours faits</span></div>
        <div className="stat"><span className="stat-value">{learned}</span><span className="stat-label">mots appris</span></div>
      </div>
    </div>
  );
}
