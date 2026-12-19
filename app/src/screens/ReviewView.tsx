import { useState } from 'react';
import type { Review } from '../domain/types';
import { Quiz, expectedAnswer, type QuizResult } from '../components/Quiz';
import { Rich } from '../components/Rich';
import { Button } from '../components/Button';
import { localDate } from '../domain/progress';
import { useStore } from '../store';
import type { Go } from '../App';

const SKILLS = ['vocabulaire', 'grammaire', 'conjugaison'] as const;

export function ReviewView({ review, go }: { review: Review; go: Go }) {
  const { update } = useStore();
  const [started, setStarted] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [attempt, setAttempt] = useState(0);

  const done = (r: QuizResult) => {
    setResult(r);
    update((p) => ({ ...p, completed: { ...p.completed, [review.day]: { date: localDate(), score: r.score, total: r.total } } }));
  };

  return (
    <div className="page review">
      <div className="lesson-top">
        <Button variant="ghost" arrow="back" onClick={() => go({ name: 'home' })}>Accueil</Button>
        <span className="eyebrow">Module {review.module} · Semaine {review.week} · Jour {review.day}</span>
      </div>
      <h1 className="page-title">{review.title}</h1>

      {!started && (
        <>
          <p className="lead">{review.intro}</p>
          <Button variant="primary" size="lg" arrow="next" onClick={() => setStarted(true)}>Commencer</Button>
        </>
      )}

      {started && !result && (
        <Quiz key={attempt} exercises={review.exercises} onFinish={done} />
      )}

      {result && (
        <div className="result">
          <p className="result-score">{result.score}<span>/{result.total}</span></p>
          <div className="skill-bars">
            {SKILLS.map((skill) => {
              const idx = review.exercises.map((e, i) => (e.skill === skill ? i : -1)).filter((i) => i >= 0);
              if (!idx.length) return null;
              const ok = idx.filter((i) => !result.missed.includes(i)).length;
              return (
                <div key={skill} className="skill-bar">
                  <span className="skill-name">{skill}</span>
                  <div className="bar">
                    <div className="bar-fill" style={{ width: `${(ok / idx.length) * 100}%` }} />
                  </div>
                  <span>
                    {ok}/{idx.length}
                  </span>
                </div>
              );
            })}
          </div>
          {result.missed.length > 0 && (
            <div className="missed">
              <h3>À revoir</h3>
              <ul>
                {result.missed.map((i) => {
                  const ex = review.exercises[i];
                  return (
                    <li key={i}>
                      <Rich text={ex.prompt} /> → <strong><Rich text={expectedAnswer(ex)} /></strong>
                      <div className="muted">
                        <Rich text={ex.explanation} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          <div className="row">
            <Button onClick={() => { setResult(null); setAttempt(attempt + 1); }}>Refaire le bilan</Button>
            <Button variant="primary" arrow="next" onClick={() => go({ name: 'home' })}>Terminer</Button>
          </div>
        </div>
      )}
    </div>
  );
}
