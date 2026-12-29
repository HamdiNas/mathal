import { useMemo, useState } from 'react';
import { lessons, vocabularyUpTo } from '../content';
import { rules } from '../content/rules';
import { termsSeen } from '../content/terms';
import { ArabicBlock, Rich } from '../components/Rich';
import { RuleSections } from '../components/RuleSections';
import { ListenButton } from '../components/ListenButton';
import { FolderTabs } from '../components/FolderTabs';
import { stripHarakat } from '../domain/arabic';
import type { Lesson } from '../domain/types';
import { useStore } from '../store';

type Tab = 'proverbes' | 'mots' | 'regles' | 'lexique';
const TABS: Tab[] = ['proverbes', 'mots', 'regles', 'lexique'];

/** Un proverbe appris : on cherche le sens de tête avant de l'afficher. */
function ProverbCard({ lesson, harakat }: { lesson: Lesson; harakat: boolean }) {
  const [open, setOpen] = useState(false);
  const p = lesson.proverb;
  return (
    <article className="proverb-card">
      <span className="proverb-day muted">Jour {lesson.day}</span>
      <ArabicBlock text={p.ar} className="proverb-card-ar" harakat={harakat} />
      <div className="chips">
        <ListenButton text={p.ar} />
        <button type="button" className="chip" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Masquer le sens' : 'Voir le sens'}
        </button>
      </div>
      {open && (
        <dl className="reveal">
          <div className="reveal-row"><dt>Traduction littérale</dt><dd>{p.literal}</dd></div>
          <div className="reveal-row"><dt>Sens</dt><dd>{p.meaning}</dd></div>
          {p.equivalentFr && <div className="reveal-row"><dt>En français</dt><dd>{p.equivalentFr}</dd></div>}
          <div className="reveal-row"><dt>Origine</dt><dd><Rich text={p.source} /></dd></div>
        </dl>
      )}
    </article>
  );
}

export function Notebook() {
  const { progress } = useStore();
  const [tab, setTab] = useState<Tab>('proverbes');
  const [q, setQ] = useState('');
  const [openRule, setOpenRule] = useState<string | null>(null);
  const done = useMemo(() => new Set(Object.keys(progress.completed).map(Number)), [progress.completed]);
  const lastDone = Math.max(0, ...done);

  const proverbs = lessons().filter((l) => done.has(l.day));
  const allWords = vocabularyUpTo(done);
  const s = stripHarakat(q.trim().toLowerCase());
  const words = allWords.filter(
    (w) => !s || w.fr.toLowerCase().includes(s) || stripHarakat(w.ar).includes(s) || (w.root ?? '').replace(/ /g, '').includes(s.replace(/ /g, '')),
  );

  // Une règle entre dans le carnet quand la leçon qui l'introduit est terminée.
  const seenRules = rules.filter((r) => lessons().some((l) => l.focus.ruleId === r.id && l.focus.isNew && done.has(l.day)));
  const terms = termsSeen(done);

  return (
    <div className="page">
      <p className="eyebrow">Tout ce que tu as appris</p>
      <h1 className="page-title">Carnet</h1>
      <FolderTabs
        items={[
          { label: 'Proverbes', count: proverbs.length },
          { label: 'Vocabulaire', count: allWords.length },
          { label: 'Règles', count: seenRules.length },
          { label: 'Lexique', count: terms.length },
        ]}
        active={TABS.indexOf(tab)}
        onChange={(i) => setTab(TABS[i])}
      >
        {tab === 'proverbes' && (
          <div className="proverb-list">
            {proverbs.length === 0 && <p className="muted">Les proverbes apparaîtront ici après chaque leçon terminée.</p>}
            {proverbs.map((l) => <ProverbCard key={l.day} lesson={l} harakat={progress.settings.harakat} />)}
          </div>
        )}

        {tab === 'mots' && (
          <>
            <input className="search" placeholder="Chercher : français, arabe, racine…" value={q} onChange={(e) => setQ(e.target.value)} />
            {words.length === 0 && <p className="muted">Les mots apparaîtront ici après chaque leçon terminée.</p>}
            <table className="vocab-table">
              <tbody>
                {words.map((w) => (
                  <tr key={w.id}>
                    <td className="vt-ar"><ArabicBlock text={w.ar} /></td>
                    <td>{w.fr}</td>
                    <td className="muted"><Rich text={[w.type, w.root && `racine ${w.root}`].filter(Boolean).join(' · ')} /></td>
                    <td className="muted">J{w.day}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {tab === 'regles' && (
          <div className="rules-list">
            {seenRules.length === 0 && <p className="muted">Les règles apparaîtront ici dès que tu les auras étudiées.</p>}
            {seenRules.map((r) => (
              <article key={r.id} className="rule-card">
                <button className="rule-card-head" onClick={() => setOpenRule(openRule === r.id ? null : r.id)}>
                  <span className="pill">{r.kind}</span>
                  <strong>{r.title}</strong>
                  <bdi className="ar-inline" dir="rtl" lang="ar">{r.titleAr}</bdi>
                </button>
                <p className="summary"><Rich text={r.summary} /></p>
                {openRule === r.id && <RuleSections sections={r.sections.filter((x) => (x.fromDay ?? 0) <= lastDone)} />}
              </article>
            ))}
          </div>
        )}

        {tab === 'lexique' && (
          <dl className="lexicon">
            {terms.length === 0 && <p className="muted">Les termes de grammaire apparaîtront ici au fil des leçons.</p>}
            {terms.map((t) => (
              <div key={t.id} className="lexicon-row">
                <dt>
                  <strong>{t.term}</strong>
                  <bdi className="ar-inline" dir="rtl" lang="ar">{t.ar}</bdi>
                </dt>
                <dd>
                  <span className="lexicon-fr"><Rich text={t.fr} terms={false} /></span>
                  <span className="muted"><Rich text={t.def} terms={false} /></span>
                </dd>
              </div>
            ))}
          </dl>
        )}
      </FolderTabs>
    </div>
  );
}
