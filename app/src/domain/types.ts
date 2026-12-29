// Modèle de contenu pédagogique.
// Tout texte arabe est ENTIÈREMENT vocalisé (tashkīl), terminaisons casuelles comprises.

/** Exemple bilingue utilisé dans les règles et les explications. */
export interface Example {
  ar: string;
  fr: string;
  /** Remarque courte affichée sous l'exemple. */
  note?: string;
}

export type FocusKind = 'grammaire' | 'conjugaison';

/** Une notion (règle de grammaire ou chantier de conjugaison). */
export interface Rule {
  id: string; // ex. "G1", "C1"
  kind: FocusKind;
  title: string;
  titleAr: string;
  /** Résumé en une phrase, affiché dans le carnet et les rappels. */
  summary: string;
  sections: RuleSection[];
}

export interface RuleSection {
  /** La section n'apparaît (leçon d'introduction, carnet) qu'à partir de ce jour. */
  fromDay?: number;
  heading?: string;
  /** Paragraphes. Le texte entre **astérisques** est mis en gras, l'arabe entre ‹chevrons› est rendu en police arabe. */
  body: string[];
  examples?: Example[];
  /** Tableau simple (ex. conjugaison). La première ligne est l'en-tête. */
  table?: string[][];
}

/** Un mot du proverbe, dans l'ordre de lecture (de droite à gauche). */
export interface Token {
  ar: string;
  fr: string;
  /** Rôle grammatical, ex. "mubtada' (sujet) — nominatif". */
  role: string;
  /** Identifiant du mot de vocabulaire correspondant, s'il y en a un. */
  vocab?: string;
}

export type WordType = 'nom' | 'adjectif' | 'verbe' | 'particule' | 'pronom' | 'conjonction';

export interface Word {
  id: string;
  ar: string;
  fr: string;
  type: WordType;
  /** Racine, lettres séparées par des espaces : "ع ل م". */
  root?: string;
  gender?: 'm' | 'f';
  plural?: string;
  /** Pour un verbe : le présent (3ᵉ pers. masc. sing.), ex. "يَصْبِرُ". */
  present?: string;
  note?: string;
  /** Famille de mots de la même racine. */
  family?: Example[];
}

export interface Mcq {
  type: 'qcm';
  /** Consigne en français. */
  prompt: string;
  /** Texte arabe mis en avant sous la consigne (facultatif). */
  promptAr?: string;
  choices: string[];
  /** Index de la bonne réponse dans `choices`. */
  answer: number;
  /** Explication affichée après la réponse (bonne ou mauvaise). */
  explanation: string;
  /** Catégorie pour les statistiques des bilans. */
  skill: 'vocabulaire' | 'grammaire' | 'conjugaison' | 'proverbe';
  /** Exercice trop facile, mis de côté pour une future version « débutant » : jamais affiché. */
  niveau?: 'debutant';
}

/** Exercice à taper en arabe (clavier virtuel fourni). */
export interface Typing {
  type: 'saisie';
  prompt: string;
  /** Texte arabe mis en avant sous la consigne (facultatif). */
  promptAr?: string;
  /** Réponses acceptées, entièrement vocalisées. */
  answers: string[];
  /**
   * true : les voyelles comptent (terminaisons casuelles, conjugaison…) ;
   * false : on compare sans les voyelles (vocabulaire).
   */
  harakat: boolean;
  /** Indice facultatif, affiché à la demande. */
  hint?: string;
  explanation: string;
  skill: 'vocabulaire' | 'grammaire' | 'conjugaison' | 'proverbe';
  /** Exercice trop facile, mis de côté pour une future version « débutant » : jamais affiché. */
  niveau?: 'debutant';
}

export type Exercise = Mcq | Typing;

/** Terme de grammaire expliqué au survol et lors de sa première apparition. */
export interface GlossaryTerm {
  id: string;
  /** Translittération utilisée dans les textes, ex. « mubtadaʾ ». */
  term: string;
  ar: string;
  /** Équivalent français en quelques mots. */
  fr: string;
  /** Définition simple, 1 à 2 phrases. */
  def: string;
  /** Formes repérées dans les textes (la translittération est toujours incluse). */
  match?: string[];
}

/** Provenance d'un texte. Les textes religieux ne sont retenus que si leur chaîne de transmission est fiable. */
export type SourceKind = 'proverbe' | 'maxime' | 'poesie' | 'coran' | 'hadith';

export interface Proverb {
  ar: string;
  /** Mot-clé affiché dans le calendrier quand le proverbe est trop long pour la case. */
  motCle?: string;
  /** Traduction mot à mot / littérale. */
  literal: string;
  /** Sens et usage. */
  meaning: string;
  /** Équivalent français, s'il existe. */
  equivalentFr?: string;
  /** Provenance : proverbe populaire, maxime, vers de poésie… */
  source: string;
  /** Type de source. Pour 'hadith' : uniquement des hadiths authentiques (ṣaḥīḥ ou ḥasan), avec la référence dans `source`. */
  kind?: SourceKind;
}

export interface Lesson {
  kind: 'lecon';
  day: number; // 1..364
  week: number;
  module: number;
  title: string;
  proverb: Proverb;
  tokens: Token[];
  vocabulary: Word[];
  focus: {
    ruleId: string;
    /** true = notion introduite ce jour ; false = rappel/approfondissement. */
    isNew: boolean;
    /** Texte propre à la leçon (ce qu'on observe dans le proverbe). */
    intro: string[];
    /** Sections supplémentaires (approfondissement, piège…). Si absent et isNew, on affiche la règle complète. */
    sections?: RuleSection[];
  };
  exercises: Exercise[];
  /** Le saviez-vous ? — culture, origine, nuance. */
  culture?: string;
  /** Ce qu'il faut retenir, en une ou deux phrases. */
  takeaway: string;
}

export interface Review {
  kind: 'bilan';
  day: number;
  week: number;
  module: number;
  title: string;
  intro: string;
  exercises: Exercise[];
}

export type DayContent = Lesson | Review;
