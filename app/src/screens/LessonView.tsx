import { useState } from 'react';
import type { Lesson, Word } from '../domain/types';
import { ruleById } from '../content/rules';
import { ArabicBlock, Rich } from '../components/Rich';
import { RuleSections } from '../components/RuleSections';
import { NewTerms } from '../components/NewTerms';
import { visibleRuleSections } from '../content/terms';
import { Quiz, type QuizResult } from '../components/Quiz';
import { Button } from '../components/Button';
import { ListenButton } from '../components/ListenButton';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { FolderTabs } from '../components/FolderTabs';
import { Eye, EyeOff } from '../components/Icons';
import { localDate } from '../domain/progress';
import { useStore } from '../store';
import type { Go } from '../App';

const STEPS = ['Proverbe', 'Mot à mot', 'Vocabulaire', 'Règle', 'Exercices', 'À retenir'];
const GENDER = { m: 'masculin', f: 'féminin' } as const;

function WordCard({ w }: { w: Word }) {
  const meta = [
    w.type,
    w.gender && GENDER[w.gender],
    w.root && `racine ${w.root}`,
    w.plural && `pluriel ${w.plural}`,
    w.present && `présent ${w.present}`,
  ].filter(Boolean) as string[];
  return (
    <div className="word-card">
      <div className="word-head">
        <div>
          <div className="word-fr">{w.fr}</div>
          <div className="word-meta">
            {meta.map((m, i) => (
              <span key={i} className="tag"><Rich text={m} /></span>
            ))}
          </div>
        </div>
        <ArabicBlock text={w.ar} className="word-ar" />
      </div>
      {w.note && <p className="word-note"><Rich text={w.note} /></p>}
      {w.family && (
        <div className="family">
          <span className="family-label">Même famille</span>
          {w.family.map((f, i) => (
            <span key={i} className="family-item"><Rich text={f.ar} /> <span className="muted">{f.fr}</span></span>
          ))}
        </div>
      )}
    </div>
  );
}

interface ProverbState {
  harakat: boolean;
  attempt: string;
  reveal: 0 | 1 | 2;
}

/**
 * Étape 1 : le proverbe seul. L'apprenant cherche d'abord, puis révèle (traduction, puis sens).
 * L'état vit dans la leçon : on le retrouve en revenant sur cet onglet.
 */
function ProverbStep({ lesson, state, set }: { lesson: Lesson; state: ProverbState; set: (s: Partial<ProverbState>) => void }) {
  const { harakat, attempt, reveal } = state;
  const p = lesson.proverb;

  return (
    <div className="proverb-step">
      <div className="proverb-stage">
        <ArabicBlock text={p.ar} className="proverb-ar" harakat={harakat} />
        <div className="chips">
          <ListenButton text={p.ar} />
          <button type="button" className="chip" onClick={() => set({ harakat: !harakat })}>
            {harakat ? <EyeOff width={15} height={15} /> : <Eye width={15} height={15} />}
            {harakat ? 'Masquer les voyelles' : 'Afficher les voyelles'}
          </button>
        </div>
      </div>

      {reveal === 0 && (
        <div className="think">
          <h3 className="think-title">À toi d'abord</h3>
          <p className="muted">Lis le proverbe et essaie de le traduire avant de regarder la réponse. Même partiellement : c'est en cherchant qu'on retient.</p>
          <textarea
            className="attempt"
            placeholder="Ta traduction (facultatif)…"
            value={attempt}
            onChange={(e) => set({ attempt: e.target.value })}
            rows={2}
          />
          <div className="think-actions">
            <Button variant="primary" arrow="next" onClick={() => set({ reveal: 1 })}>Révéler la traduction</Button>
          </div>
        </div>
      )}

      {reveal >= 1 && (
        <dl className="reveal">
          {attempt.trim() && (
            <div className="reveal-row mine">
              <dt>Ta proposition</dt>
              <dd>{attempt}</dd>
            </div>
          )}
          <div className="reveal-row">
            <dt>Traduction littérale</dt>
            <dd className="reveal-main">{p.literal}</dd>
          </div>
          {reveal === 1 && (
            <div className="think-actions">
              <p className="muted">Et selon toi, que veut dire ce proverbe ? Dans quelle situation le dirait-on ?</p>
              <Button arrow="next" onClick={() => set({ reveal: 2 })}>Voir le sens</Button>
            </div>
          )}
          {reveal === 2 && (
            <>
              <div className="reveal-row"><dt>Sens</dt><dd>{p.meaning}</dd></div>
              {p.equivalentFr && <div className="reveal-row"><dt>En français</dt><dd>{p.equivalentFr}</dd></div>}
              <div className="reveal-row"><dt>Origine</dt><dd><Rich text={p.source} /></dd></div>
            </>
          )}
        </dl>
      )}
    </div>
  );
}

export function LessonView({ lesson, go }: { lesson: Lesson; go: Go }) {
  const { progress, update } = useStore();
  const [proverb, setProverb] = useState<ProverbState>({ harakat: progress.settings.harakat, attempt: '', reveal: 0 });
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [selected, setSelected] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);
  // Exercices commencés (au moins une réponse) : les quitter remet tout à zéro, donc on prévient.
  const [started, setStarted] = useState(false);
  const [leavingTo, setLeavingTo] = useState<number | null>(null);
  const [showFullRule, setShowFullRule] = useState(false);
  const rule = ruleById(lesson.focus.ruleId);
  const token = lesson.tokens[selected];

  const goStep = (i: number, sure = false) => {
    if (i === step) return;
    if (step === 4 && started && !result && !sure) return setLeavingTo(i);
    setLeavingTo(null);
    setStarted(false);
    setStep(i);
    setMaxStep((m) => Math.max(m, i));
    document.querySelector('.main')?.scrollTo(0, 0);
  };

  const finish = () => {
    if (result)
      update((p) => ({
        ...p,
        completed: { ...p.completed, [lesson.day]: { date: localDate(), score: result.score, total: result.total } },
      }));
    go({ name: 'home' });
  };

  const canNext = step !== 4 || result !== null;
  const tabs = STEPS.map((label, i) => ({
    label,
    done: i < maxStep,
    // On avance d'une étape à la fois ; « À retenir » ne s'ouvre qu'une fois les exercices faits.
    disabled: i > maxStep && !(i === maxStep + 1 && (i !== 5 || result !== null)),
  }));

  return (
    <div className="page lesson">
      <div className="lesson-top">
        <Button variant="ghost" arrow="back" onClick={() => go({ name: 'home' })}>Accueil</Button>
        <span className="eyebrow">Module {lesson.module} · Semaine {lesson.week} · Jour {lesson.day}</span>
      </div>

      <FolderTabs items={tabs} active={step} onChange={goStep}>
        {step === 0 && <ProverbStep lesson={lesson} state={proverb} set={(s) => setProverb((p) => ({ ...p, ...s }))} />}

        {step === 1 && (
          <section>
            <p className="muted center">Sélectionne un mot pour voir son rôle dans la phrase.</p>
            <div className="gloss" dir="rtl">
              {lesson.tokens.map((t, i) => (
                <button key={i} className={`gloss-word ${i === selected ? 'sel' : ''}`} onClick={() => setSelected(i)}>
                  <span className="gloss-ar" lang="ar">{t.ar}</span>
                  <span className="gloss-fr" dir="ltr">{t.fr}</span>
                </button>
              ))}
            </div>
            <div className="token-detail">
              <div>
                <div className="token-fr">{token.fr}</div>
                <div className="token-role"><Rich text={token.role} /></div>
              </div>
              <ArabicBlock text={token.ar} className="token-ar" />
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="words">
            {lesson.vocabulary.map((w) => <WordCard key={w.id} w={w} />)}
          </section>
        )}

        {step === 3 && (
          <section className="rule">
            <NewTerms day={lesson.day} />
            <span className={`pill ${lesson.focus.isNew ? 'pill-dark' : ''}`}>
              {lesson.focus.isNew ? 'Nouvelle notion' : 'Rappel'} · {rule.kind}
            </span>
            <h2 className="rule-title">
              {rule.title} <bdi className="ar-inline title-ar" dir="rtl" lang="ar">{rule.titleAr}</bdi>
            </h2>
            <div className="rule-intro">
              {lesson.focus.intro.map((p, i) => <p key={i}><Rich text={p} /></p>)}
            </div>
            {visibleRuleSections(lesson).length > 0 ? (
              <RuleSections sections={visibleRuleSections(lesson)} />
            ) : (
              <p className="summary"><Rich text={rule.summary} /></p>
            )}
            {!lesson.focus.isNew && (
              <div className="full-rule">
                <Button variant="ghost" onClick={() => setShowFullRule(!showFullRule)}>
                  {showFullRule ? 'Masquer la règle complète' : 'Revoir la règle complète'}
                </Button>
                {showFullRule && <RuleSections sections={rule.sections.filter((s) => (s.fromDay ?? 0) <= lesson.day)} />}
              </div>
            )}
          </section>
        )}

        {step === 4 && (
          <section>
            {result ? (
              <div className="result">
                <p className="result-score">{result.score}<span>/{result.total}</span></p>
                <p>{result.score === result.total ? 'Sans faute.' : "Bien joué. Les erreurs font partie de l'apprentissage."}</p>
                <Button variant="ghost" onClick={() => { setStarted(false); setResult(null); }}>Recommencer les exercices</Button>
              </div>
            ) : (
              <Quiz key={lesson.day} exercises={lesson.exercises} onAnswer={() => setStarted(true)} onFinish={setResult} />
            )}
          </section>
        )}

        {step === 5 && (
          <section className="takeaway-step">
            <ArabicBlock text={lesson.proverb.ar} className="proverb-ar small" />
            <p className="takeaway-title">{lesson.title}</p>
            <div className="takeaway"><Rich text={lesson.takeaway} /></div>
            {lesson.culture && (
              <div className="culture">
                <h3>Le saviez-vous ?</h3>
                <p><Rich text={lesson.culture} /></p>
              </div>
            )}
            <NewTerms day={lesson.day} compact />
          </section>
        )}
      </FolderTabs>

      {leavingTo !== null && (
        <ConfirmDialog
          title="Quitter les exercices ?"
          body="Si tu consultes la leçon maintenant, tu recommenceras les exercices à la première question."
          confirm="Quitter"
          cancel="Continuer"
          onConfirm={() => goStep(leavingTo, true)}
          onCancel={() => setLeavingTo(null)}
        />
      )}

      <div className="lesson-nav">
        <Button variant="ghost" arrow="back" onClick={() => goStep(step - 1)} disabled={step === 0}>Précédent</Button>
        {step < 5 ? (
          <Button variant="primary" arrow="next" onClick={() => goStep(step + 1)} disabled={!canNext}>
            {step === 4 && !result ? 'Termine les exercices' : 'Suivant'}
          </Button>
        ) : (
          <Button variant="primary" arrow="next" onClick={finish}>Terminer la leçon</Button>
        )}
      </div>
    </div>
  );
}
