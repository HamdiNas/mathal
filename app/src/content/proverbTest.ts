// Matière du test sur les proverbes, par jour de leçon.

export interface ProverbTestItem {
  /** Sens en une phrase courte (choix multiple). */
  sens: string;
  /** Situation à laquelle le proverbe répond. */
  situation: string;
  /** Mots que l'on peut masquer (tels qu'ils figurent dans le mot à mot, sans particule collée). */
  trous: string[];
  /** Deux proverbes du même thème ne servent jamais de piège l'un pour l'autre : les deux pourraient convenir. */
  theme: 'savoir' | 'parole' | 'effort' | 'foi' | 'moyens' | 'contentement' | 'metier' | 'sante' | 'amour' | 'habitude' | 'voisin';
}

export const PROVERB_TEST: Record<number, ProverbTestItem> = {
  1: {
    theme: 'savoir', trous: ['الْعِلْمُ', 'نُورٌ', 'ظَلَامٌ'],
    sens: 'Apprendre éclaire la vie ; ne pas savoir laisse dans le noir.',
    situation: "Tu veux montrer la différence entre une personne instruite et une autre qui refuse d'apprendre.",
  },
  2: {
    theme: 'parole', trous: ['الصَّمْتُ', 'حِكْمَةٌ'],
    sens: 'Savoir se taire est une preuve de sagesse.',
    situation: "On provoque ton ami. Il choisit de ne pas répondre, et tu l'approuves.",
  },
  3: {
    theme: 'effort', trous: ['الْحَرَكَةُ', 'بَرَكَةٌ'],
    sens: 'Celui qui bouge et agit attire le bien.',
    situation: "Un ami reste chez lui à attendre que les choses arrivent. Tu l'encourages à sortir et à s'activer.",
  },
  4: {
    theme: 'moyens', trous: ['الْعَيْنُ', 'بَصِيرَةٌ', 'قَصِيرَةٌ'],
    sens: "On voit ce qu'il faudrait faire, mais on n'en a pas les moyens.",
    situation: "On te propose un beau projet. Tu aimerais participer, mais tu n'as pas l'argent.",
  },
  5: {
    theme: 'contentement', trous: ['الْقَنَاعَةُ', 'كَنْزٌ', 'يَفْنَى'],
    sens: "Se satisfaire de ce qu'on a est une richesse qui dure.",
    situation: 'Ton voisin possède peu de choses, ne réclame jamais rien et se dit comblé.',
  },
  6: {
    theme: 'effort', trous: ['صَبَرَ', 'ظَفِرَ'],
    sens: "Celui qui tient bon dans l'attente finit par l'emporter.",
    situation: 'Un ami attend une réponse depuis des mois et pense abandonner. Tu lui dis de tenir encore un peu.',
  },
  8: {
    theme: 'effort', trous: ['زَرَعَ', 'حَصَدَ'],
    sens: 'Chacun recueille le fruit de ses actes.',
    situation: "Quelqu'un a négligé ses amis pendant des années et s'étonne de se retrouver seul.",
  },
  9: {
    theme: 'effort', trous: ['الْوَقْتُ', 'ذَهَبٍ'],
    sens: 'Chaque heure est précieuse : il ne faut pas la gaspiller.',
    situation: 'Un collègue perd ses matinées sur son téléphone alors que le travail attend.',
  },
  10: {
    theme: 'savoir', trous: ['الصِّغَرِ', 'الْحَجَرِ'],
    sens: "Ce qu'on apprend enfant reste pour la vie.",
    situation: 'Des parents hésitent à inscrire leur fille de cinq ans à un cours de langue.',
  },
  11: {
    theme: 'foi', trous: ['الْحَيَاءُ', 'الْإِيمَانِ'],
    sens: 'La retenue et la décence font partie de la croyance.',
    situation: "On reproche à un croyant d'être trop réservé. Tu prends sa défense avec un hadith.",
  },
  12: {
    theme: 'effort', trous: ['جَدَّ', 'وَجَدَ'],
    sens: "Celui qui s'applique finit par obtenir ce qu'il cherche.",
    situation: "Une élève a travaillé sérieusement toute l'année et vient de réussir son examen.",
  },
  13: {
    theme: 'parole', trous: ['الطَّيِّبَةُ', 'صَدَقَةٌ'],
    sens: 'Un mot gentil vaut un don.',
    situation: "Quelqu'un regrette de ne rien pouvoir donner. Tu lui rappelles qu'un mot aimable compte aussi.",
  },
  15: {
    theme: 'effort', trous: ['الصَّبْرُ', 'مِفْتَاحُ', 'الْفَرَجِ'],
    sens: "Supporter l'épreuve sans perdre espoir mène au soulagement.",
    situation: "Un proche traverse une période très dure. Tu veux l'aider à garder espoir.",
  },
  16: {
    theme: 'metier', trous: ['بَابُ', 'النَّجَّارِ', 'مُخَلَّعٌ'],
    sens: 'On met son savoir-faire au service des autres et on néglige ses propres affaires.',
    situation: 'Un informaticien répare les ordinateurs de tout le quartier, mais le sien est en panne depuis un an.',
  },
  17: {
    theme: 'foi', trous: ['الطُّهُورُ', 'شَطْرُ'],
    sens: 'Être propre et pur tient une place immense dans la croyance.',
    situation: 'Tu expliques pourquoi un croyant prend tant de soin à se laver avant la prière.',
  },
  18: {
    theme: 'effort', trous: ['سَارَ', 'الدَّرْبِ', 'وَصَلَ'],
    sens: 'Avancer régulièrement dans la bonne direction mène au but.',
    situation: "Tu apprends l'arabe un peu chaque jour, et tu sais que tu finiras par y arriver.",
  },
  19: {
    theme: 'parole', trous: ['لِسَانُكَ', 'حِصَانُكَ'],
    sens: 'Il faut maîtriser ses paroles, sinon elles nous font tomber.',
    situation: "Un ami s'attire des ennuis parce qu'il parle sans réfléchir.",
  },
  20: {
    theme: 'sante', trous: ['الصِّحَّةُ', 'تَاجٌ', 'رُؤُوسِ'],
    sens: "On ne mesure la valeur d'un corps bien portant que lorsqu'on tombe malade.",
    situation: "Après une semaine à l'hôpital, un ami te dit qu'il ne savait pas la chance qu'il avait avant.",
  },
  22: {
    theme: 'amour', trous: ['الْقِرْدُ', 'أُمِّهِ', 'غَزَالٌ'],
    sens: "On ne voit pas les défauts de ceux qu'on aime.",
    situation: "Une femme affirme que son fils est le plus beau de l'école. Tout le monde sourit.",
  },
  23: {
    theme: 'parole', trous: ['خَيْرُ', 'الْكَلَامِ', 'قَلَّ'],
    sens: "Les meilleurs propos sont courts et disent l'essentiel.",
    situation: 'En réunion, une collègue a tout expliqué en deux phrases. Tu la félicites.',
  },
  24: {
    theme: 'foi', trous: ['الدِّينُ', 'النَّصِيحَةُ'],
    sens: "Le cœur de la croyance est de vouloir sincèrement le bien d'autrui.",
    situation: 'Un croyant te signale franchement une erreur, pour ton bien et sans arrière-pensée. Tu cites un hadith.',
  },
  25: {
    theme: 'foi', trous: ['أَخُو'],
    sens: 'Les croyants se doivent entraide et loyauté.',
    situation: "Des fidèles se mobilisent pour une famille de leur communauté qu'ils ne connaissent même pas. Tu cites un hadith.",
  },
  26: {
    theme: 'habitude', trous: ['عَادَتْ', 'حَلِيمَةُ', 'الْقَدِيمَةِ'],
    sens: 'On finit par retomber dans ses vieux travers.',
    situation: "Un ami avait juré d'arrêter de fumer. Un mois plus tard, il a déjà repris.",
  },
  27: {
    theme: 'voisin', trous: ['الْجَارُ', 'قَبْلَ', 'الدَّارِ'],
    sens: 'Mieux vaut savoir qui habite à côté avant de choisir où vivre.',
    situation: "Un couple veut acheter un logement sans s'être renseigné sur les gens du quartier.",
  },
};
