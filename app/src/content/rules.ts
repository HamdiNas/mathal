import type { Rule } from '../domain/types';

// Notions du module 1. Le texte arabe est détecté automatiquement à l'affichage.

export const rules: Rule[] = [
  {
    id: 'G1',
    kind: 'grammaire',
    title: 'La phrase nominale',
    titleAr: 'الْجُمْلَةُ الِاسْمِيَّةُ',
    summary:
      "Une phrase nominale commence par un nom : le sujet (mubtadaʾ) + ce qu'on en dit (khabar). Le verbe « être » au présent ne s'exprime pas.",
    sections: [
      {
        body: [
          'En arabe, une phrase peut commencer par un **nom** : on l\'appelle **phrase nominale** (الْجُمْلَةُ الِاسْمِيَّةُ).',
          'Elle repose sur deux piliers :',
          '• le **mubtadaʾ** (الْمُبْتَدَأُ, « ce par quoi on commence ») : le sujet dont on parle ;',
          "• le **khabar** (الْخَبَرُ, « l'information ») : ce que l'on dit de ce sujet.",
          '**Le verbe « être » au présent n\'existe pas en arabe.** On pose simplement le sujet puis l\'information : الْعِلْمُ نُورٌ = « la science [est] lumière ».',
        ],
      },
      {
        heading: 'Le cas nominatif',
        body: [
          'Le mubtadaʾ et le khabar sont tous les deux au **nominatif** (مَرْفُوعٌ, *marfūʿ*). On le reconnaît à la voyelle finale **u** :',
          '• ـُ (ḍamma) sur un mot défini : الْبَيْتُ ;',
          '• ـٌ (ḍamma + tanwīn, « -un ») sur un mot indéfini : كَبِيرٌ.',
        ],
        examples: [
          { ar: 'الْبَيْتُ كَبِيرٌ', fr: 'La maison est grande.' },
          { ar: 'الْوَلَدُ صَغِيرٌ', fr: "L'enfant est petit." },
          { ar: 'الْبَابُ مَفْتُوحٌ', fr: 'La porte est ouverte.' },
        ],
      },
      {
        heading: 'La méthode en 3 temps',
        body: [
          '1. Repère le premier nom (souvent avec ال) → c\'est le **mubtadaʾ**.',
          '2. Ce qui suit et complète le sens → c\'est le **khabar**.',
          '3. En français, ajoute « est » entre les deux.',
        ],
      },
    ],
  },
  {
    id: 'G2',
    kind: 'grammaire',
    title: 'Défini et indéfini',
    titleAr: 'الْمَعْرِفَةُ وَالنَّكِرَةُ',
    summary:
      'ال rend un nom défini (le, la, les) ; le tanwīn (ـٌ ـٍ ـً) le rend indéfini (un, une). Jamais les deux à la fois.',
    sections: [
      {
        body: [
          "**L'article ال** se colle au début du mot et le rend **défini**. Il est invariable : même forme au masculin, au féminin, au singulier et au pluriel.",
          '**Le tanwīn** (التَّنْوِينُ) est la voyelle finale « doublée » (ـٌ ـٍ ـً). Il marque l\'**indéfini**.',
          'Un nom ne porte **jamais** ال et le tanwīn en même temps : الْكِتَابٌ est impossible.',
        ],
        examples: [
          { ar: 'كِتَابٌ ← الْكِتَابُ', fr: 'un livre → le livre' },
          { ar: 'حِكْمَةٌ ← الْحِكْمَةُ', fr: 'une sagesse → la sagesse' },
        ],
      },
      {
        heading: 'Phrase… ou simple groupe de mots ?',
        body: [
          "C'est la définitude qui fait la différence entre une phrase complète et un simple groupe nominal :",
        ],
        examples: [
          { ar: 'الْبَيْتُ كَبِيرٌ', fr: 'La maison est grande.', note: 'Phrase : mubtadaʾ défini + khabar indéfini.' },
          { ar: 'الْبَيْتُ الْكَبِيرُ', fr: 'La grande maison.', note: "Groupe nominal : l'adjectif reprend ال. Ce n'est pas une phrase." },
          { ar: 'بَيْتٌ كَبِيرٌ', fr: 'Une grande maison.', note: 'Groupe nominal indéfini.' },
        ],
      },
      {
        heading: 'Les noms pris au sens général',
        body: [
          'Comme en français (« **le** silence est d\'or »), un nom pris au sens général reçoit ال : الصَّمْتُ « le silence » (en général), الْعِلْمُ « la science ».',
          '**À retenir** : dans une phrase nominale simple, le mubtadaʾ est **défini** et le khabar **indéfini**.',
        ],
      },
    ],
  },
  {
    id: 'G3',
    kind: 'grammaire',
    title: 'Masculin et féminin',
    titleAr: 'الْمُذَكَّرُ وَالْمُؤَنَّثُ',
    summary:
      'La marque du féminin est le plus souvent ة. Un khabar adjectif s\'accorde en genre avec le mubtadaʾ ; un khabar nom garde son propre genre.',
    sections: [
      {
        body: [
          "L'arabe a deux genres : **masculin** (مُذَكَّرٌ) et **féminin** (مُؤَنَّثٌ). Pas de neutre.",
          'Par défaut, un nom est masculin. La marque la plus fréquente du féminin est le **tāʾ marbūṭa** ة en fin de mot.',
        ],
        examples: [
          { ar: 'نُورٌ', fr: 'lumière', note: 'masculin' },
          { ar: 'حِكْمَةٌ', fr: 'sagesse', note: 'féminin (ة)' },
          { ar: 'حَرَكَةٌ', fr: 'mouvement', note: 'féminin (ة) — alors que « mouvement » est masculin en français !' },
        ],
      },
      {
        heading: "Former le féminin d'un adjectif",
        body: ["On ajoute simplement ة à l'adjectif masculin :"],
        examples: [
          { ar: 'كَبِيرٌ ← كَبِيرَةٌ', fr: 'grand → grande' },
          { ar: 'صَغِيرٌ ← صَغِيرَةٌ', fr: 'petit → petite' },
          { ar: 'جَمِيلٌ ← جَمِيلَةٌ', fr: 'beau → belle' },
        ],
      },
      {
        heading: "L'accord du khabar",
        body: ['Quand le khabar est un **adjectif**, il prend le genre du mubtadaʾ :'],
        examples: [
          { ar: 'الْبَيْتُ كَبِيرٌ', fr: 'La maison est grande.', note: 'بَيْتٌ est masculin en arabe.' },
          { ar: 'الْمَدْرَسَةُ كَبِيرَةٌ', fr: "L'école est grande.", note: 'مَدْرَسَةٌ est féminin.' },
        ],
      },
    ],
  },
  {
    id: 'C1',
    kind: 'conjugaison',
    title: 'Le passé',
    titleAr: 'الْفِعْلُ الْمَاضِي',
    summary:
      'Le verbe arabe repose sur une racine de 3 consonnes. Sa forme de base est le passé à la 3ᵉ personne du masculin singulier : صَبَرَ « il a patienté ».',
    sections: [
      {
        heading: 'La racine',
        body: [
          'Presque tous les verbes arabes reposent sur **trois consonnes**, la **racine** (جَذْرٌ), qui porte le sens général :',
          '• ص ب ر → idée de patience ;',
          "• ك ت ب → idée d'écrire.",
          'Les voyelles et les lettres ajoutées autour de la racine précisent le sens : كَتَبَ il a écrit, كِتَابٌ un livre, كَاتِبٌ un écrivain.',
        ],
      },
      {
        heading: 'La forme de base',
        body: [
          'La forme la plus simple d\'un verbe est le **passé à la 3ᵉ personne du masculin singulier** : صَبَرَ « il a patienté ».',
          'C\'est sous cette forme qu\'un verbe figure dans le dictionnaire. Là où le français dit « le verbe *écrire* », l\'arabe dit « le verbe كَتَبَ » (« il a écrit »).',
        ],
      },
      {
        heading: 'Les 3 modèles du passé',
        body: [
          'La 1ʳᵉ et la 3ᵉ consonne portent toujours un **a**. La voyelle de la 2ᵉ consonne varie : elle s\'apprend avec chaque verbe. Les grammairiens arabes utilisent la racine ف ع ل (« faire ») comme modèle :',
        ],
        table: [
          ['Modèle', 'Exemples'],
          ['فَعَلَ (a-a-a)', 'صَبَرَ patienter · كَتَبَ écrire · زَرَعَ semer'],
          ['فَعِلَ (a-i-a)', 'ظَفِرَ triompher · فَهِمَ comprendre · شَرِبَ boire'],
          ['فَعُلَ (a-u-a)', 'كَبُرَ grandir · كَرُمَ être généreux'],
        ],
      },
      {
        heading: 'Il / elle',
        body: ['Pour passer de « il » à « elle », on ajoute ـَتْ à la fin du verbe :'],
        table: [
          ['Personne', 'Pronom', 'Verbe', 'Traduction'],
          ['3ᵉ masc. sing.', 'هُوَ', 'صَبَرَ', 'il a patienté'],
          ['3ᵉ fém. sing.', 'هِيَ', 'صَبَرَتْ', 'elle a patienté'],
        ],
      },
      {
        body: ['Le tableau complet (je, tu, nous, vous, ils…) arrive en semaine 2.'],
      },
      {
        fromDay: 8,
        heading: 'Le passé au singulier',
        body: [
          'On garde la base du verbe (كَتَبـ) et on ajoute une **terminaison** propre à chaque personne. Devant une terminaison qui commence par une consonne, la dernière lettre de la racine prend un **sukūn** : كَتَبْتُ.',
        ],
        table: [
          ['Pronom', 'Passé', 'Traduction'],
          ['أَنَا', 'كَتَبْتُ', "j'ai écrit"],
          ['أَنْتَ', 'كَتَبْتَ', 'tu as écrit (masc.)'],
          ['أَنْتِ', 'كَتَبْتِ', 'tu as écrit (fém.)'],
          ['هُوَ', 'كَتَبَ', 'il a écrit'],
          ['هِيَ', 'كَتَبَتْ', 'elle a écrit'],
        ],
      },
      {
        fromDay: 12,
        heading: 'Le passé au pluriel',
        body: [
          'Même principe au pluriel. Le ا final de كَتَبُوا ne se prononce pas : c\'est un « alif de protection » qui s\'écrit, c\'est tout.',
        ],
        table: [
          ['Pronom', 'Passé', 'Traduction'],
          ['نَحْنُ', 'كَتَبْنَا', 'nous avons écrit'],
          ['أَنْتُمْ', 'كَتَبْتُمْ', 'vous avez écrit (masc.)'],
          ['أَنْتُنَّ', 'كَتَبْتُنَّ', 'vous avez écrit (fém.)'],
          ['هُمْ', 'كَتَبُوا', 'ils ont écrit'],
          ['هُنَّ', 'كَتَبْنَ', 'elles ont écrit'],
        ],
      },
      {
        fromDay: 12,
        body: ['Le **duel** (« vous deux », « eux deux ») a ses propres formes : il arrivera au module 3.'],
      },
    ],
  },
  {
    id: 'G4',
    kind: 'grammaire',
    title: 'Les prépositions et le génitif',
    titleAr: 'حُرُوفُ الْجَرِّ',
    summary:
      'Après une préposition (فِي، مِنْ، عَلَى، بِـ، لِـ، كَـ…), le nom se met au génitif (majrūr) : voyelle i, ـِ ou ـٍ.',
    sections: [
      {
        body: [
          'Une **préposition** (حَرْفُ جَرٍّ, *ḥarf jarr*) relie un nom au reste de la phrase : « dans », « sur », « de »…',
          'Le nom qui la suit se met au **génitif** (مَجْرُورٌ, *majrūr*), le cas en **i** :',
          '• ـِ (kasra) sur un mot défini : فِي الْبَيْتِ ;',
          '• ـٍ (kasra + tanwīn, « -in ») sur un mot indéfini : مِنْ ذَهَبٍ.',
        ],
        examples: [
          { ar: 'فِي الْبَيْتِ', fr: 'dans la maison' },
          { ar: 'مِنْ ذَهَبٍ', fr: "en or (litt. « d'or »)" },
          { ar: 'عَلَى الْحَجَرِ', fr: 'sur la pierre' },
        ],
      },
      {
        heading: 'Les prépositions à connaître',
        table: [
          ['Préposition', 'Sens', 'Exemple'],
          ['فِي', 'dans, en', 'فِي الْبَيْتِ'],
          ['مِنْ', 'de, depuis ; fait de', 'مِنْ ذَهَبٍ'],
          ['إِلَى', "vers, jusqu'à", 'إِلَى الْبَيْتِ'],
          ['عَلَى', 'sur', 'عَلَى الْحَجَرِ'],
          ['بِـ', 'avec, par, au moyen de', 'بِالْقَلَمِ'],
          ['لِـ', 'pour, à (appartenance)', 'لِلْوَلَدِ'],
          ['كَـ', 'comme', 'كَالنَّقْشِ'],
        ],
        body: [
          'Les trois dernières ne font qu\'une lettre : elles s\'écrivent **collées** au mot suivant. Devant ال, لِـ fait disparaître l\'alif : لِـ + الْوَلَدِ → لِلْوَلَدِ.',
        ],
      },
      {
        heading: 'Une préposition + un nom peut être khabar',
        body: [
          'Le khabar n\'est pas toujours un seul mot : un groupe préposition + nom peut jouer ce rôle. Les grammairiens l\'appellent **shibh jumla** (شِبْهُ جُمْلَةٍ, « quasi-phrase »).',
        ],
        examples: [{ ar: 'الْوَقْتُ مِنْ ذَهَبٍ', fr: "Le temps est d'or.", note: 'khabar = مِنْ ذَهَبٍ' }],
      },
      {
        heading: 'La voyelle de liaison',
        body: [
          'Devant ال, le sukūn final d\'une préposition se change en voyelle pour enchaîner : مِنْ devient مِنَ (مِنَ الْإِيمَانِ), عَنْ devient عَنِ.',
        ],
      },
    ],
  },
  {
    id: 'G5',
    kind: 'grammaire',
    title: "L'annexion",
    titleAr: 'الْإِضَافَةُ',
    summary:
      '« Le X de Y » : deux noms collés. Le 1ᵉʳ (muḍāf) perd ال et le tanwīn ; le 2ᵉ (muḍāf ilayh) se met toujours au génitif.',
    sections: [
      {
        body: [
          'Pour dire « la clé de la délivrance », l\'arabe n\'utilise pas de mot pour « de » : il **colle deux noms**. C\'est l\'**annexion** (الْإِضَافَةُ, *iḍāfa*).',
          '• le 1ᵉʳ nom, le **muḍāf** (الْمُضَافُ, « l\'annexé ») : la chose possédée ou précisée ;',
          '• le 2ᵉ nom, le **muḍāf ilayh** (الْمُضَافُ إِلَيْهِ, « ce à quoi on annexe ») : le complément. Il est **toujours au génitif**.',
        ],
        examples: [
          { ar: 'مِفْتَاحُ الْفَرَجِ', fr: 'la clé de la délivrance' },
          { ar: 'بَابُ الْبَيْتِ', fr: 'la porte de la maison' },
          { ar: 'كِتَابُ وَلَدٍ', fr: "le livre d'un garçon", note: '2ᵉ terme indéfini → génitif ـٍ' },
        ],
      },
      {
        heading: 'La règle d\'or du 1ᵉʳ terme',
        body: [
          'Le muḍāf ne prend **jamais** ال, ni le tanwīn. Il est pourtant **défini** dès que le 2ᵉ terme l\'est : بَابُ الْبَيْتِ = « **la** porte de la maison ».',
        ],
      },
      {
        heading: 'Les cas',
        body: [
          'Le muḍāf prend le cas de sa fonction dans la phrase (nominatif s\'il est mubtadaʾ ou khabar, génitif après une préposition…). Le muḍāf ilayh, lui, reste **toujours au génitif**.',
        ],
        examples: [
          { ar: 'الصَّبْرُ مِفْتَاحُ الْفَرَجِ', fr: 'La patience est la clé de la délivrance.', note: 'مِفْتَاحُ : khabar, nominatif · الْفَرَجِ : génitif' },
        ],
      },
      {
        fromDay: 19,
        heading: 'Avec un pronom suffixe',
        body: [
          'Le 2ᵉ terme peut être un **pronom suffixe**, collé au nom : لِسَانُكَ « ta langue » (litt. « la langue de toi »).',
        ],
        table: [
          ['Suffixe', 'Sens', 'Exemple'],
          ['ـِي', 'mon, ma', 'كِتَابِي'],
          ['ـكَ', 'ton, ta (à un homme)', 'كِتَابُكَ'],
          ['ـكِ', 'ton, ta (à une femme)', 'كِتَابُكِ'],
          ['ـهُ', 'son, sa (à lui)', 'كِتَابُهُ'],
          ['ـهَا', 'son, sa (à elle)', 'كِتَابُهَا'],
        ],
      },
    ],
  },
];

export const ruleById = (id: string): Rule => {
  const rule = rules.find((r) => r.id === id);
  if (!rule) throw new Error(`Règle inconnue : ${id}`);
  return rule;
};
