// Contrôle du test de vocabulaire : tire de nombreux tests et vérifie chaque question.
import { lessons, vocabularyUpTo } from '../src/content/index.ts';
import { hasArabic, isCorrectAnswer } from '../src/domain/arabic.ts';
import { defaultProgress, type Progress } from '../src/domain/progress.ts';
import { buildTest, testPool } from '../src/domain/vocabTest.ts';

const all = vocabularyUpTo(new Set(lessons().map((l) => l.day)));
const errors = new Set<string>();
let questions = 0;

for (let round = 0; round < 400; round++) {
  const lastDay = 1 + (round % 28);
  const learned = vocabularyUpTo(new Set(Array.from({ length: lastDay }, (_, i) => i + 1)));
  const missed = learned.filter((_, i) => i % 7 === round % 7).map((w) => w.id);
  const count = [10, 20, 30, learned.length][round % 4];
  const t = buildTest(learned, count, missed, learned, all);
  if (t.exercises.length !== Math.min(count, learned.length)) errors.add(`J${lastDay} : mauvais nombre de questions`);
  if (new Set(t.words.map((w) => w.id)).size !== t.words.length) errors.add(`J${lastDay} : mot en double`);
  const nMissed = Math.min(missed.length, t.words.length);
  if (!t.words.slice(0, nMissed).every((w) => missed.includes(w.id))) errors.add(`J${lastDay} : les mots ratés ne sont pas en premier`);

  t.exercises.forEach((ex, i) => {
    questions++;
    const w = t.words[i];
    if (ex.type === 'saisie') {
      if (hasArabic(ex.prompt)) errors.add(`${w.id} : l'énoncé contient de l'arabe (${ex.prompt})`);
      if (!isCorrectAnswer(w.ar, ex.answers, ex.harakat)) errors.add(`${w.id} : sa propre réponse est refusée`);
    } else {
      if (ex.choices.length !== 4 || new Set(ex.choices).size !== 4) errors.add(`${w.id} : choix en double ou manquants`);
      if (ex.answer < 0) errors.add(`${w.id} : bonne réponse absente`);
      if (hasArabic(ex.prompt) && ex.choices.some(hasArabic)) errors.add(`${w.id} : de l'arabe donne la réponse`);
    }
  });
}

// Périodes : par date de leçon, et les mots ratés reviennent quelle que soit la période.
const p: Progress = { ...defaultProgress(), completed: { 1: { date: '2026-11-01', score: 1, total: 1 }, 8: { date: '2026-12-20', score: 1, total: 1 } }, aRevoir: ['nur'] };
const learned = vocabularyUpTo(new Set([1, 8]));
const ids = testPool(learned, p, 14, '2026-12-29').map((w) => w.id).join();
if (ids !== 'nur,w2-zaraa,w2-hasada') errors.add(`période de 14 jours : ${ids}`);
if (testPool(learned, p, 0, '2026-12-29').length !== learned.length) errors.add('depuis le début : des mots manquent');

if (errors.size) {
  console.error([...errors].join('\n'));
  process.exit(1);
}
console.log(`✓ Test de vocabulaire valide : ${questions} questions tirées.`);
