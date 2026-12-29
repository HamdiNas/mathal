import { useMemo, useState } from 'react';
import { lessons, vocabularyUpTo, type VocabEntry } from '../content';
import { PROVERB_TEST } from '../content/proverbTest';
import { Quiz, type QuizResult } from '../components/Quiz';
import { ArabicBlock } from '../components/Rich';
import { Button } from '../components/Button';
import { PERIODS, buildTest, cleanFr, testPool, type BuiltTest } from '../domain/vocabTest';
import { buildProverbTest, proverbEntries, type ProverbEntry } from '../domain/proverbTest';
import { useStore } from '../store';
import type { Go } from '../App';

export type TestKind = 'mots' | 'proverbes';
type Item = VocabEntry | ProverbEntry;

const TEXTS = {
  mots: {
    title: 'Test de vocabulaire', unit: 'mot', which: 'Quels mots ?', count: 'Combien de mots ?', sizes: [10, 20, 30],
    lead: "Une moitié des mots est à écrire en arabe, l'autre est en choix multiple.",
    missed: 'Les mots ratés reviendront en premier au prochain test.',
  },
  proverbes: {
    title: 'Test sur les proverbes', unit: 'proverbe', which: 'Quels proverbes ?', count: 'Combien de proverbes ?', sizes: [5, 10, 20],
    lead: "Une moitié est à compléter en arabe. Pour l'autre, retrouve le sens du proverbe, ou celui qui convient à une situation.",
    missed: 'Les proverbes ratés reviendront en premier au prochain test.',
  },
};
const s = (n: number) => (n > 1 ? 's' : '');

/** Test sur ce qui a déjà été appris (mots ou proverbes). Ne compte pas comme une leçon : le parcours n'est pas modifié. */
export function TestView({ kind, go }: { kind: TestKind; go: Go }) {
  const { progress, update } = useStore();
  const t = TEXTS[kind];
  const learned = useMemo<Item[]>(() => {
    const done = new Set(Object.keys(progress.completed).map(Number));
    return kind === 'mots' ? vocabularyUpTo(done) : proverbEntries(lessons().filter((l) => done.has(l.day)));
  }, [progress.completed, kind]);
  const [days, setDays] = useState(0);
  const [size, setSize] = useState(Infinity);
  const [test, setTest] = useState<BuiltTest<Item> | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);

  const pool = testPool(learned, progress, days);
  const again = pool.filter((x) => progress.aRevoir.includes(x.id)).length;
  const sizes = t.sizes.filter((n) => n < pool.length);
  const count = size < pool.length ? size : pool.length;

  const start = () => {
    const missed = progress.aRevoir;
    setTest(
      kind === 'mots'
        ? buildTest(pool as VocabEntry[], count, missed, learned as VocabEntry[], vocabularyUpTo(new Set(lessons().map((l) => l.day))))
        : buildProverbTest(pool as ProverbEntry[], count, missed, learned as ProverbEntry[], proverbEntries(lessons())),
    );
    setAttempt(attempt + 1);
    setResult(null);
    document.querySelector('.main')?.scrollTo(0, 0);
  };
  const answered = (i: number, ok: boolean) => {
    const id = test!.items[i].id;
    update((p) => ({ ...p, aRevoir: ok ? p.aRevoir.filter((x) => x !== id) : [...new Set([...p.aRevoir, id])] }));
  };

  return (
    <div className="page review">
      <div className="lesson-top">
        <Button variant="ghost" arrow="back" onClick={() => go({ name: 'home' })}>Accueil</Button>
        {test && !result && <span className="eyebrow">{test.items.length} {t.unit}{s(test.items.length)}</span>}
      </div>
      <h1 className="page-title">{t.title}</h1>

      {!test && (
        <>
          <p className="lead">{t.lead}</p>
          <div className="setting">
            <h3>{t.which}</h3>
            <div className="options">
              {PERIODS.map((o) => {
                const n = testPool(learned, progress, o.days).length;
                return (
                  <button key={o.days} className="option" aria-pressed={days === o.days} disabled={n === 0} onClick={() => setDays(o.days)}>
                    <span>{o.label}</span>
                    <span className="option-count">{n} {t.unit}{s(n)}</span>
                  </button>
                );
              })}
            </div>
            {again > 0 && <p className="muted small">{again} {t.unit}{s(again)} raté{s(again)} lors d'un test : {again > 1 ? 'ils reviennent' : 'il revient'} en premier.</p>}
          </div>
          <div className="setting">
            <h3>{t.count}</h3>
            <div className="segmented">
              {sizes.map((n) => (
                <button key={n} className={count === n ? 'active' : ''} onClick={() => setSize(n)}>{n}</button>
              ))}
              <button className={count === pool.length ? 'active' : ''} onClick={() => setSize(Infinity)}>Tous ({pool.length})</button>
            </div>
          </div>
          <div className="row test-start">
            <Button variant="primary" size="lg" arrow="next" onClick={start} disabled={!count}>Commencer le test</Button>
          </div>
        </>
      )}

      {test && !result && <Quiz key={attempt} exercises={test.exercises} onAnswer={answered} onFinish={setResult} />}

      {test && result && (
        <div className="result">
          <p className="result-score">{result.score}<span>/{result.total}</span></p>
          <p>{result.missed.length === 0 ? 'Sans faute.' : t.missed}</p>
          {result.missed.length > 0 && (
            <div className="missed">
              <h3>À revoir</h3>
              <ul className={kind === 'mots' ? 'missed-words' : 'missed-proverbs'}>
                {result.missed.map((i) => {
                  const x = test.items[i];
                  return 'lesson' in x ? (
                    <li key={i}>
                      <ArabicBlock text={x.lesson.proverb.ar} />
                      <span>{PROVERB_TEST[x.day].sens}</span>
                    </li>
                  ) : (
                    <li key={i}>
                      <span>{cleanFr(x.fr)}</span>
                      <ArabicBlock text={x.ar} />
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          <div className="row">
            <Button onClick={() => { setTest(null); setResult(null); }}>Nouveau test</Button>
            <Button variant="primary" arrow="next" onClick={() => go({ name: 'home' })}>Terminer</Button>
          </div>
        </div>
      )}
    </div>
  );
}
