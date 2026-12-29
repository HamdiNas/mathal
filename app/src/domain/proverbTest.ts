// Test sur les proverbes : complète le proverbe, retrouve son sens, ou choisis celui qui convient à une situation.
import { PROVERB_TEST } from '../content/proverbTest.ts';
import type { Exercise, Lesson } from './types';
import { stripHarakat } from './arabic.ts';
import { pick, shuffle, type BuiltTest } from './vocabTest.ts';

export interface ProverbEntry {
  /** Préfixé : la liste des éléments à revoir contient aussi des mots. */
  id: string;
  day: number;
  lesson: Lesson;
}

export const proverbEntries = (list: Lesson[]): ProverbEntry[] =>
  list.filter((l) => PROVERB_TEST[l.day]).map((l) => ({ id: `proverbe-${l.day}`, day: l.day, lesson: l }));

export const isProverbId = (id: string) => id.startsWith('proverbe-');

const literal = (l: Lesson) => l.proverb.literal.replace(/\.$/, '');
const explain = (e: ProverbEntry) => `Mot à mot : « ${literal(e.lesson)} ». ${PROVERB_TEST[e.day].sens} Vu au jour ${e.day}.`;

function complete(e: ProverbEntry, rnd: () => number): Exercise {
  const hidden = shuffle(PROVERB_TEST[e.day].trous, rnd)[0];
  const plain = stripHarakat(hidden);
  // Hamza de l'alif initial : tolérée si elle manque, comme dans les leçons.
  const loose = plain.replace(/^(ال)?[أإ]/, '$1ا');
  return {
    type: 'saisie', skill: 'proverbe', harakat: false,
    prompt: 'Complète le proverbe avec le mot qui manque.',
    promptAr: e.lesson.tokens.map((t) => (t.ar === hidden ? 'ـــــ' : t.ar)).join(' '),
    answers: loose === plain ? [hidden] : [hidden, loose],
    hint: `Mot à mot : « ${literal(e.lesson)} »`,
    explanation: explain(e),
  };
}

function choose(e: ProverbEntry, askSense: boolean, learned: ProverbEntry[], all: ProverbEntry[], rnd: () => number): Exercise {
  const item = PROVERB_TEST[e.day];
  const others: ProverbEntry[] = [];
  for (const x of [...shuffle(learned, rnd), ...shuffle(all, rnd)]) {
    if (others.length === 3) break;
    if (PROVERB_TEST[x.day].theme !== item.theme && !others.some((o) => o.id === x.id)) others.push(x);
  }
  const options = shuffle([e, ...others], rnd);
  const base = { type: 'qcm' as const, skill: 'proverbe' as const, answer: options.indexOf(e), explanation: explain(e) };
  return askSense
    ? { ...base, prompt: 'Que veut dire ce proverbe ?', promptAr: e.lesson.proverb.ar, choices: options.map((o) => PROVERB_TEST[o.day].sens) }
    : { ...base, prompt: `${item.situation} Quel proverbe convient ?`, choices: options.map((o) => o.lesson.proverb.ar) };
}

/** Proverbes ratés d'abord. Une moitié à compléter, l'autre en choix multiple (sens et situations en alternance). */
export function buildProverbTest(
  pool: ProverbEntry[], count: number, missed: string[], learned: ProverbEntry[], all: ProverbEntry[], rnd: () => number = Math.random,
): BuiltTest<ProverbEntry> {
  const items = pick(pool, count, missed, rnd);
  const toComplete = new Set(shuffle(items, rnd).slice(0, Math.round(items.length / 2)).map((e) => e.id));
  let n = Math.floor(rnd() * 2);
  return {
    items,
    exercises: items.map((e) => (toComplete.has(e.id) ? complete(e, rnd) : choose(e, n++ % 2 === 0, learned, all, rnd))),
  };
}
