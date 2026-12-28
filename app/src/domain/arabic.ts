// Outils pour le texte arabe.

/** Plages Unicode de l'écriture arabe (lettres, voyelles, tatwīl, formes de présentation). */
const AR = '\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF';

/** Une suite de mots arabes, espaces intérieurs compris. */
export const ARABIC_RUN = new RegExp(`[${AR}]+(?:[\\s\\u00A0]+[${AR}]+)*`, 'g');

/** Une voyelle seule, posée sur un trait : ـُ. Affichée plus grand pour rester lisible. */
export const VOWEL_SIGN = /^\u0640[\u064B-\u0652]+$/;

const HAS_ARABIC = new RegExp(`[${AR}]`);
export const hasArabic = (s: string) => HAS_ARABIC.test(s);

/** Voyelles brèves, tanwīn, shadda, sukūn, alif suscrit. */
const HARAKAT = /[ً-ْٰ]/g;
export const stripHarakat = (s: string) => s.replace(HARAKAT, '');

/**
 * Normalise une saisie pour la comparer à la réponse attendue.
 * - Ordre des signes unifié (NFC), tatwīl et espaces superflus supprimés.
 * - Le sukūn est ignoré, ainsi que les voyelles « de lecture » devant une lettre longue
 *   (ـَ devant ا/ى, ـُ devant و, ـِ devant ي) : elles sont facultatives à l'écrit.
 * - Avec `harakat: false`, toutes les voyelles sont ignorées.
 */
export function normalizeAnswer(s: string, harakat: boolean): string {
  let t = s.normalize('NFC').replace(/ـ/g, '').replace(/\s+/g, ' ').trim();
  t = t.replace(/ْ/g, '');
  t = t.replace(/َ(?=[اى])/g, '').replace(/ُ(?=و(?![ً-ّ]))/g, '').replace(/ِ(?=ي(?![ً-ّ]))/g, '');
  if (!harakat) t = stripHarakat(t);
  return t;
}

export const isCorrectAnswer = (input: string, answers: string[], harakat: boolean) =>
  answers.some((a) => normalizeAnswer(a, harakat) === normalizeAnswer(input, harakat));
