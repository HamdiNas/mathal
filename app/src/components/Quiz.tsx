import { useState } from 'react';
import type { Exercise, Mcq, Typing } from '../domain/types';
import { isCorrectAnswer } from '../domain/arabic';
import { ArabicBlock, Rich } from './Rich';
import { Button } from './Button';
import { Check, Close } from './Icons';
import { ArabicInput } from './ArabicKeyboard';

export interface QuizResult {
  score: number;
  total: number;
  /** Index des questions ratées. */
  missed: number[];
}

/** Bonne réponse d'un exercice, sous forme de texte (pour les récapitulatifs). */
export const expectedAnswer = (ex: Exercise) => (ex.type === 'qcm' ? ex.choices[ex.answer] : ex.answers[0]);

function McqBody({ ex, picked, onPick }: { ex: Mcq; picked: number | null; onPick: (i: number) => void }) {
  const answered = picked !== null;
  return (
    <div className="choices">
      {ex.choices.map((c, i) => {
        const right = answered && i === ex.answer;
        const wrong = answered && i === picked && picked !== ex.answer;
        return (
          <button
            key={i}
            className={`choice ${right ? 'is-right' : ''} ${wrong ? 'is-wrong' : ''}`}
            onClick={() => !answered && onPick(i)}
            disabled={answered && !right && !wrong}
          >
            <span className="choice-key">
              {right ? <Check width={15} height={15} /> : wrong ? <Close width={15} height={15} /> : String.fromCharCode(65 + i)}
            </span>
            <span className="choice-text">
              <Rich text={c} terms={false} />
            </span>
          </button>
        );
      })}
    </div>
  );
}

function TypingBody({
  ex,
  value,
  setValue,
  checked,
  onCheck,
}: {
  ex: Typing;
  value: string;
  setValue: (v: string) => void;
  checked: boolean | null;
  onCheck: () => void;
}) {
  const [hint, setHint] = useState(false);
  return (
    <div className="typing">
      <p className="typing-mode muted">
        {ex.harakat ? 'Les voyelles comptent : écris-les.' : 'Les voyelles sont facultatives.'}
      </p>
      <ArabicInput value={value} onChange={setValue} onSubmit={() => value.trim() && checked === null && onCheck()} disabled={checked !== null} />
      {checked === false && (
        <p className="typing-expected">
          Réponse attendue : <bdi className="ar-inline" dir="rtl" lang="ar">{ex.answers[0]}</bdi>
        </p>
      )}
      {checked === null && (
        <div className="typing-actions">
          {ex.hint && !hint && <Button variant="ghost" onClick={() => setHint(true)}>Un indice ?</Button>}
          {hint && <span className="muted"><Rich text={ex.hint!} /></span>}
          <Button variant="secondary" onClick={onCheck} disabled={!value.trim()}>Vérifier</Button>
        </div>
      )}
    </div>
  );
}

/** Exercices une question à la fois (QCM ou saisie), avec correction expliquée immédiate. */
export function Quiz({
  exercises,
  onFinish,
  onAnswer,
}: {
  exercises: Exercise[];
  onFinish: (r: QuizResult) => void;
  /** Appelé à chaque réponse validée. */
  onAnswer?: (index: number, ok: boolean) => void;
}) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [typedOk, setTypedOk] = useState<boolean | null>(null);
  const [missed, setMissed] = useState<number[]>([]);

  const ex = exercises[index];
  const answered = ex.type === 'qcm' ? picked !== null : typedOk !== null;
  const correct = ex.type === 'qcm' ? picked === ex.answer : typedOk === true;
  const isLast = index === exercises.length - 1;

  const record = (ok: boolean) => {
    if (!ok) setMissed((m) => [...m, index]);
    onAnswer?.(index, ok);
  };

  const next = () => {
    if (isLast) return onFinish({ score: exercises.length - missed.length, total: exercises.length, missed });
    setIndex(index + 1);
    setPicked(null);
    setTyped('');
    setTypedOk(null);
  };

  return (
    <div className="quiz">
      <div className="quiz-progress">
        <div style={{ width: `${((index + (answered ? 1 : 0)) / exercises.length) * 100}%` }} />
      </div>
      <div className="quiz-head">
        <span className="pill">{ex.type === 'saisie' ? `${ex.skill} · à taper` : ex.skill}</span>
        <span className="quiz-count">{index + 1} / {exercises.length}</span>
      </div>
      <p className="quiz-prompt"><Rich text={ex.prompt} /></p>
      {ex.promptAr && <ArabicBlock text={ex.promptAr} className="quiz-ar" />}

      {ex.type === 'qcm' ? (
        <McqBody key={index} ex={ex} picked={picked} onPick={(i) => { setPicked(i); record(i === ex.answer); }} />
      ) : (
        <TypingBody
          key={index}
          ex={ex}
          value={typed}
          setValue={setTyped}
          checked={typedOk}
          onCheck={() => {
            const ok = isCorrectAnswer(typed, ex.answers, ex.harakat);
            setTypedOk(ok);
            record(ok);
          }}
        />
      )}

      {answered && (
        <div className={`feedback ${correct ? 'ok' : 'ko'}`}>
          <strong>{correct ? 'Juste.' : 'Pas tout à fait.'}</strong> <Rich text={ex.explanation} />
        </div>
      )}
      <div className="quiz-actions">
        <Button variant="primary" arrow="next" onClick={next} disabled={!answered}>
          {isLast ? 'Voir le résultat' : 'Question suivante'}
        </Button>
      </div>
    </div>
  );
}
