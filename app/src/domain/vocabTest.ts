// Test de vocabulaire : choisit des mots déjà appris et fabrique les questions.
import type { VocabEntry } from '../content/index.ts';
import type { Exercise } from './types';
import { hasArabic, stripHarakat } from './arabic.ts';
import { daysBetween, localDate, type Progress } from './progress.ts';

/** Leçons faites dans les N derniers jours ; 0 = depuis le début. */
export const PERIODS = [
  { days: 7, label: '7 derniers jours' },
  { days: 14, label: '2 dernières semaines' },
  { days: 30, label: 'Dernier mois' },
  { days: 0, label: 'Depuis le début' },
];

/** Éléments de la période, plus ceux ratés lors d'un test précédent (ils reviennent jusqu'à être réussis). */
export function testPool<T extends { id: string; day: number }>(learned: T[], p: Progress, days: number, today = localDate()): T[] {
  return learned.filter((w) => {
    const r = p.completed[w.day];
    return p.aRevoir.includes(w.id) || (!!r && (!days || daysBetween(r.date, today) < days));
  });
}

/** Sens français sans les précisions en arabe (elles donneraient la réponse) ni les notes littérales. */
export const cleanFr = (fr: string) =>
  fr.replace(/\s*\([^)]*\)/g, (m) => (hasArabic(m) || m.includes('litt.') ? '' : m)).replace(/\s+/g, ' ').trim();

const senses = (fr: string) => cleanFr(fr).replace(/\([^)]*\)/g, '').toLowerCase().split(/[;,?]/).map((s) => s.trim()).filter(Boolean);
const sameSense = (a: VocabEntry, b: VocabEntry) => senses(a.fr).some((s) => senses(b.fr).includes(s));

const LITTLE = ['particule', 'pronom', 'conjonction'];
const family = (w: VocabEntry) => (LITTLE.includes(w.type) ? 'petit mot' : w.type);

/** Autres mots justes, vus dans les exemples des leçons. */
const ALSO: Record<string, string[]> = { 'w4-dar': ['بَيْت'] };

/** Un affixe (كَـ, ـكَ) ou un mot d'une lettre ne se demande pas à l'écrit. */
export const isTypeable = (w: VocabEntry) => !w.ar.includes('ـ') && stripHarakat(w.ar).length > 1;

export function acceptedAnswers(w: VocabEntry): string[] {
  const base = [w.ar, ...(ALSO[w.id] ?? [])];
  // Alif initial sans hamza : toléré, comme dans les leçons.
  const all = base.flatMap((a) => (/^[أإ]/.test(a) ? [a, a.replace(/^[أإ]/, 'ا')] : [a]));
  return w.type === 'nom' || w.type === 'adjectif' ? [...all, ...all.map((a) => 'ال' + a)] : all;
}

export function shuffle<T>(list: T[], rnd: () => number = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const explain = (w: VocabEntry) =>
  [
    `${w.ar} = ${cleanFr(w.fr)}.`,
    w.plural && `Pluriel : ${w.plural}.`,
    w.present && `Présent : ${w.present}.`,
    w.root && `Racine : ${w.root}.`,
    `Vu au jour ${w.day}.`,
  ].filter(Boolean).join(' ');

function typing(w: VocabEntry): Exercise {
  const fr = cleanFr(w.fr);
  // Un verbe s'apprend au passé avec « il » : on le dit, sinon la forme attendue est ambiguë.
  const infinitive = w.type === 'verbe' && !/^il /.test(fr);
  return {
    type: 'saisie', skill: 'vocabulaire', harakat: false,
    prompt: infinitive ? `Écris en arabe le verbe « ${fr} », au passé avec « il ».` : `Écris en arabe : « ${fr} » (${w.type}).`,
    answers: acceptedAnswers(w),
    hint: w.root ? `Racine ${w.root}` : `Vu au jour ${w.day}`,
    explanation: explain(w),
  };
}

function choice(w: VocabEntry, toFrench: boolean, learned: VocabEntry[], all: VocabEntry[], rnd: () => number): Exercise {
  const show = (x: VocabEntry) => (toFrench ? cleanFr(x.fr) : x.ar);
  const others: VocabEntry[] = [];
  const add = (list: VocabEntry[]) => {
    for (const x of shuffle(list, rnd)) {
      if (others.length === 3) return;
      if (x.id !== w.id && !sameSense(x, w) && !others.some((o) => o.id === x.id || sameSense(o, x))) others.push(x);
    }
  };
  // Pièges de même nature d'abord, pris dans les mots connus.
  add(learned.filter((x) => family(x) === family(w)));
  add(learned);
  add(all);
  const options = shuffle([w, ...others], rnd);
  return {
    type: 'qcm', skill: 'vocabulaire',
    prompt: toFrench ? `Que signifie ${w.ar} ?` : `Comment dit-on « ${cleanFr(w.fr)} » ?`,
    choices: options.map(show),
    answer: options.indexOf(w),
    explanation: explain(w),
  };
}

/** Un test prêt à passer : la question n° i porte sur items[i]. */
export interface BuiltTest<T> {
  items: T[];
  exercises: Exercise[];
}

/** Éléments ratés d'abord, puis tirage au sort. */
export function pick<T extends { id: string }>(pool: T[], count: number, missed: string[], rnd: () => number): T[] {
  const again = shuffle(pool.filter((x) => missed.includes(x.id)), rnd);
  const rest = shuffle(pool.filter((x) => !missed.includes(x.id)), rnd);
  return [...again, ...rest].slice(0, count);
}

/** Mots ratés d'abord, puis tirage au sort. Une moitié à écrire, l'autre en choix multiple dans les deux sens. */
export function buildTest(
  pool: VocabEntry[], count: number, missed: string[], learned: VocabEntry[], all: VocabEntry[], rnd: () => number = Math.random,
): BuiltTest<VocabEntry> {
  const words = pick(pool, count, missed, rnd);
  const toType = new Set(shuffle(words.filter(isTypeable), rnd).slice(0, Math.round(words.length / 2)).map((w) => w.id));
  let n = 0;
  return {
    items: words,
    exercises: words.map((w) => (toType.has(w.id) ? typing(w) : choice(w, n++ % 2 === 0, learned, all, rnd))),
  };
}
