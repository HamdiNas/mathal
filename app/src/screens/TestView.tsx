import { useMemo, useState } from 'react';
import { lessons, vocabularyUpTo } from '../content';
import { Quiz, type QuizResult } from '../components/Quiz';
import { ArabicBlock } from '../components/Rich';
import { Button } from '../components/Button';
import { PERIODS, buildTest, cleanFr, testPool, type VocabTest } from '../domain/vocabTest';
import { useStore } from '../store';
import type { Go } from '../App';

const SIZES = [10, 20, 30];
const s = (n: number) => (n > 1 ? 's' : '');

/** Test de vocabulaire sur les mots déjà appris. Ne compte pas comme une leçon : le parcours n'est pas modifié. */
export function TestView({ go }: { go: Go }) {
  const { progress, update } = useStore();
  const learned = useMemo(() => vocabularyUpTo(new Set(Object.keys(progress.completed).map(Number))), [progress.completed]);
  const [days, setDays] = useState(0);
  const [size, setSize] = useState(Infinity);
  const [test, setTest] = useState<VocabTest | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);

  const pool = testPool(learned, progress, days);
  const again = pool.filter((w) => progress.aRevoir.includes(w.id)).length;
  const sizes = SIZES.filter((n) => n < pool.length);
  const count = size < pool.length ? size : pool.length;

  const start = () => {
    setTest(buildTest(pool, count, progress.aRevoir, learned, vocabularyUpTo(new Set(lessons().map((l) => l.day)))));
    setAttempt(attempt + 1);
    setResult(null);
    document.querySelector('.main')?.scrollTo(0, 0);
  };
  const answered = (i: number, ok: boolean) => {
    const id = test!.words[i].id;
    update((p) => ({ ...p, aRevoir: ok ? p.aRevoir.filter((x) => x !== id) : [...new Set([...p.aRevoir, id])] }));
  };

  return (
    <div className="page review">
      <div className="lesson-top">
        <Button variant="ghost" arrow="back" onClick={() => go({ name: 'home' })}>Accueil</Button>
        {test && !result && <span className="eyebrow">{test.words.length} mot{s(test.words.length)}</span>}
      </div>
      <h1 className="page-title">Test de vocabulaire</h1>

      {!test && (
        <>
          <p className="lead">Une moitié des mots est à écrire en arabe, l'autre est en choix multiple.</p>
          <div className="setting">
            <h3>Quels mots ?</h3>
            <div className="options">
              {PERIODS.map((o) => {
                const n = testPool(learned, progress, o.days).length;
                return (
                  <button key={o.days} className="option" aria-pressed={days === o.days} disabled={n === 0} onClick={() => setDays(o.days)}>
                    <span>{o.label}</span>
                    <span className="option-count">{n} mot{s(n)}</span>
                  </button>
                );
              })}
            </div>
            {again > 0 && <p className="muted small">{again} mot{s(again)} raté{s(again)} lors d'un test : {again > 1 ? 'ils reviennent' : 'il revient'} en premier.</p>}
          </div>
          <div className="setting">
            <h3>Combien de mots ?</h3>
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
          <p>{result.missed.length === 0 ? 'Sans faute.' : 'Les mots ratés reviendront en premier au prochain test.'}</p>
          {result.missed.length > 0 && (
            <div className="missed">
              <h3>À revoir</h3>
              <ul className="missed-words">
                {result.missed.map((i) => (
                  <li key={i}>
                    <span>{cleanFr(test.words[i].fr)}</span>
                    <ArabicBlock text={test.words[i].ar} />
                  </li>
                ))}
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
