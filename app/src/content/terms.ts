import type { Lesson, RuleSection } from '../domain/types';
import { glossary, termsIn } from './glossary';
import { lessons } from './index';
import { ruleById } from './rules';

/** Sections de règle visibles dans une leçon (celles d'une notion nouvelle, filtrées par jour). */
export const visibleRuleSections = (lesson: Lesson): RuleSection[] => {
  if (lesson.focus.sections) return lesson.focus.sections;
  if (!lesson.focus.isNew) return [];
  return ruleById(lesson.focus.ruleId).sections.filter((s) => (s.fromDay ?? 0) <= lesson.day);
};

const lessonText = (l: Lesson): string =>
  [
    ...l.tokens.map((t) => t.role),
    ...l.focus.intro,
    ...visibleRuleSections(l).flatMap((s) => [s.heading ?? '', ...s.body, ...(s.examples ?? []).map((e) => e.note ?? '')]),
    ...l.exercises.flatMap((e) => [e.prompt, e.explanation]),
    l.takeaway,
    l.culture ?? '',
  ].join('\n');

/** Jour de première apparition de chaque terme du lexique, calculé sur le contenu. */
const firstDay = new Map<string, number>();
for (const l of lessons()) for (const t of termsIn(lessonText(l))) if (!firstDay.has(t.id)) firstDay.set(t.id, l.day);

/** Termes vus pour la première fois ce jour-là, dans l'ordre du lexique. */
export const newTermsOn = (day: number) => glossary.filter((t) => firstDay.get(t.id) === day);

/** Termes déjà rencontrés dans les jours terminés. */
export const termsSeen = (done: Set<number>) => glossary.filter((t) => done.has(firstDay.get(t.id) ?? -1));
