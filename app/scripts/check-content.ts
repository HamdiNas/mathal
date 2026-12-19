// Contrôle automatique du contenu pédagogique : `npm run check`.
// Attrape les erreurs mécaniques (références cassées, réponses hors limites, ال + tanwīn…).
import { allDays } from '../src/content/index.ts';
import { rules } from '../src/content/rules.ts';

const errors: string[] = [];
const err = (day: number, msg: string) => errors.push(`J${day} : ${msg}`);

const TANWIN = /[ً-ٍ]/;
const PUNCT = /[،؛.!?:«»"]/g;
/** Un mot ne peut pas porter à la fois l'article ال et le tanwīn. */
const alPlusTanwin = (text: string) =>
  text.split(/\s+/).filter((w) => /^(?:[وفبكل][َ-ِ]?)?ال/.test(w) && TANWIN.test(w));

const days = new Set<number>();
const vocabIds = new Set<string>();

for (const d of allDays) {
  if (days.has(d.day)) err(d.day, 'jour en double');
  days.add(d.day);
  if (d.week !== Math.ceil(d.day / 7)) err(d.day, `semaine incohérente (${d.week})`);

  for (const [i, ex] of d.exercises.entries()) {
    if (ex.type === 'saisie') {
      if (!ex.answers.length) err(d.day, `exercice ${i + 1} : aucune réponse acceptée`);
      continue;
    }
    if (ex.answer < 0 || ex.answer >= ex.choices.length) err(d.day, `exercice ${i + 1} : réponse hors limites`);
    if (new Set(ex.choices).size !== ex.choices.length) err(d.day, `exercice ${i + 1} : choix en double`);
  }

  if (d.kind !== 'lecon') continue;
  if (d.proverb.kind === 'hadith' && !/(Bukh|Muslim|Ab[uû] D[aâ]w|Tirmidh|Nas[aâ]|Ibn M[aâ]ja)/i.test(d.proverb.source))
    err(d.day, 'hadith sans référence de recueil dans source');
  if (!rules.some((r) => r.id === d.focus.ruleId)) err(d.day, `règle inconnue ${d.focus.ruleId}`);

  const joined = d.tokens.map((t) => t.ar).join(' ');
  if (joined !== d.proverb.ar.replace(PUNCT, '').replace(/\s+/g, ' ').trim())
    err(d.day, `le mot à mot ne reconstitue pas le proverbe :\n   ${joined}\n   ${d.proverb.ar}`);

  for (const w of d.vocabulary) {
    if (vocabIds.has(w.id)) err(d.day, `identifiant de vocabulaire en double : ${w.id}`);
    vocabIds.add(w.id);
    if (w.type === 'verbe' && !w.root) err(d.day, `verbe sans racine : ${w.ar}`);
  }
  for (const t of d.tokens)
    if (t.vocab && !d.vocabulary.some((w) => w.id === t.vocab)) err(d.day, `mot à mot → vocabulaire absent : ${t.vocab}`);

  const texts = [d.proverb.ar, ...d.tokens.map((t) => t.ar), ...(d.focus.sections ?? []).flatMap((s) => s.examples?.map((e) => e.ar) ?? [])];
  for (const t of texts) for (const w of alPlusTanwin(t)) err(d.day, `ال + tanwīn : ${w}`);
}

for (const r of rules)
  for (const s of r.sections) for (const e of s.examples ?? []) for (const w of alPlusTanwin(e.ar)) errors.push(`Règle ${r.id} : ال + tanwīn : ${w}`);

if (errors.length) {
  console.error(`✗ ${errors.length} problème(s) :\n` + errors.map((e) => ' - ' + e).join('\n'));
  process.exit(1);
}
const expected = Array.from({ length: allDays.length }, (_, i) => i + 1);
if (allDays.some((d, i) => d.day !== expected[i])) errors.push('jours non consécutifs : ' + allDays.map((d) => d.day).join(','));
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`✓ Contenu valide : ${allDays.length} jours, ${vocabIds.size} mots, ${rules.length} règles.`);
