import type { DayContent, Lesson, Word } from '../domain/types';
import { week1 } from './week1.ts';
import { week2 } from './week2.ts';
import { week3 } from './week3.ts';
import { week4 } from './week4.ts';

/** Tout le contenu disponible, trié par jour. */
// Les exercices marqués « débutant » sont conservés dans les fichiers mais retirés de cette version.
export const allDays: DayContent[] = [...week1, ...week2, ...week3, ...week4]
  .map((d) => ({ ...d, exercises: d.exercises.filter((e) => e.niveau !== 'debutant') }) as DayContent)
  .sort((a, b) => a.day - b.day);

export const dayByNumber = (day: number): DayContent | undefined => allDays.find((d) => d.day === day);

export const lessons = (): Lesson[] => allDays.filter((d): d is Lesson => d.kind === 'lecon');

/** Mot de vocabulaire + jour où il a été introduit. */
export interface VocabEntry extends Word {
  day: number;
}

export const vocabularyUpTo = (days: Set<number>): VocabEntry[] =>
  lessons()
    .filter((l) => days.has(l.day))
    .flatMap((l) => l.vocabulary.map((w) => ({ ...w, day: l.day })));
