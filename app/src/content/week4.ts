import type { DayContent } from '../domain/types';

// MODULE 1 — SEMAINE 4 : « Consolidation : tout le module en action »
// Synthèse G1 à G5 + C1 · khabar défini · les « cinq noms » · premier contact avec la phrase verbale · ẓarf

export const week4: DayContent[] = [
  // ───────────────────────────── JOUR 22 ─────────────────────────────
  {
    kind: 'lecon',
    day: 22,
    week: 4,
    module: 1,
    title: 'Aux yeux de sa mère, le singe est une gazelle',
    proverb: {
      ar: 'الْقِرْدُ فِي عَيْنِ أُمِّهِ غَزَالٌ',
      literal: "Le singe, dans l'œil de sa mère, (est) une gazelle.",
      meaning:
        "Aux yeux d'une mère, son petit est toujours le plus beau. Plus largement : on ne voit pas les défauts de ceux qu'on aime. Se dit avec le sourire d'un parent qui trouve son enfant parfait.",
      equivalentFr: "Proche de : « L'amour est aveugle. »",
      source: 'Proverbe populaire très répandu dans le monde arabe.',
      kind: 'proverbe',
    },
    tokens: [
      { ar: 'الْقِرْدُ', fr: 'le singe', role: 'mubtadaʾ — défini — nominatif ـُ', vocab: 'w4-qird' },
      { ar: 'فِي', fr: 'dans', role: 'ḥarf jarr (préposition) : met le nom suivant au génitif' },
      { ar: 'عَيْنِ', fr: "l'œil (de)", role: 'génitif ـِ après فِي — et muḍāf : ni ال ni tanwīn' },
      { ar: 'أُمِّهِ', fr: 'sa mère (à lui)', role: 'muḍāf ilayh de عَيْنِ (génitif ـِ) + pronom suffixe ـهِ « de lui »', vocab: 'w4-umm' },
      { ar: 'غَزَالٌ', fr: 'une gazelle', role: 'khabar — indéfini — nominatif ـٌ', vocab: 'w4-ghazal' },
    ],
    vocabulary: [
      {
        id: 'w4-qird', ar: 'قِرْد', fr: 'singe', type: 'nom', root: 'ق ر د', gender: 'm', plural: 'قُرُود',
        family: [{ ar: 'قِرْدَةٌ', fr: 'guenon (singe femelle)' }],
      },
      {
        id: 'w4-umm', ar: 'أُمّ', fr: 'mère', type: 'nom', root: 'أ م م', gender: 'f', plural: 'أُمَّهَات',
        note: 'Féminin sans ة : le sens suffit. Avec un pronom : أُمُّهُ « sa mère » au nominatif, أُمِّهِ au génitif.',
        family: [
          { ar: 'أُمَّةٌ', fr: 'nation, communauté' },
          { ar: 'إِمَامٌ', fr: 'imam ; guide' },
        ],
      },
      {
        id: 'w4-ghazal', ar: 'غَزَال', fr: 'gazelle', type: 'nom', root: 'غ ز ل', gender: 'm', plural: 'غِزْلَان',
        note: 'Masculin en arabe, alors que « gazelle » est féminin en français.',
        family: [{ ar: 'غَزَلٌ', fr: 'poésie amoureuse (le genre du ghazal)' }],
      },
    ],
    focus: {
      ruleId: 'G5',
      isNew: false,
      intro: [
        "Ce proverbe est une **phrase nominale** : le mubtadaʾ الْقِرْدُ au début, le khabar غَزَالٌ à la fin. Entre les deux, un groupe précise « aux yeux de qui » : فِي عَيْنِ أُمِّهِ.",
        "Ce petit groupe réunit tout le module : une préposition (فِي) qui met عَيْنِ au génitif, puis une **annexion en chaîne** : عَيْنِ ← أُمِّ ← ـهِ, « l'œil de la mère de lui ».",
      ],
      sections: [
        {
          heading: 'Une annexion en chaîne',
          body: [
            "Un muḍāf ilayh peut être, à son tour, le muḍāf d'un autre nom. On obtient une chaîne où chaque maillon met le suivant au génitif :",
          ],
          table: [
            ['Mot', 'Rôle', 'Marque'],
            ['عَيْنِ', 'après فِي ; muḍāf de أُمِّ', 'génitif ـِ, ni ال ni tanwīn'],
            ['أُمِّ', 'muḍāf ilayh de عَيْنِ ; muḍāf de ـهِ', 'génitif ـِ, ni ال ni tanwīn'],
            ['ـهِ', 'muḍāf ilayh de أُمِّ', 'pronom suffixe « de lui »'],
          ],
          examples: [
            { ar: 'بَابُ بَيْتِ الْمُعَلِّمِ', fr: "la porte de la maison de l'enseignant", note: 'Seul le dernier maillon porte ال.' },
            { ar: 'مِفْتَاحُ بَابِ الْبَيْتِ', fr: 'la clé de la porte de la maison' },
          ],
        },
        {
          heading: 'ـهُ devient ـهِ',
          body: [
            'Tu l\'as déjà aperçu : le pronom « son, sa (à lui) » s\'écrit ـهُ… sauf juste après une **kasra** ou un **ي** : il devient alors ـهِ, plus facile à prononcer. Le sens ne change pas.',
            'Le pronom ـهَا (« à elle ») ne change jamais.',
          ],
          examples: [
            { ar: 'أُمُّهُ كَرِيمَةٌ', fr: 'Sa mère est généreuse.', note: 'nominatif ـُ → ـهُ' },
            { ar: 'فِي عَيْنِ أُمِّهِ', fr: 'aux yeux de sa mère', note: 'génitif ـِ → ـهِ' },
            { ar: 'فِي كِتَابِهَا', fr: 'dans son livre (à elle)', note: 'ـهَا reste ـهَا' },
          ],
        },
        {
          heading: 'Où est le khabar ?',
          body: [
            'Ici, فِي عَيْنِ أُمِّهِ n\'est **pas** le khabar : il précise seulement le point de vue. Fais le test : enlève-le. الْقِرْدُ غَزَالٌ reste une phrase complète (et bien fausse !). Le khabar, c\'est غَزَالٌ, au nominatif.',
            'Compare avec الْوَقْتُ مِنْ ذَهَبٍ : là, sans مِنْ ذَهَبٍ, il ne reste rien à dire du temps. Le shibh jumla y est bien le khabar.',
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Quel est le khabar de ce proverbe ?',
        promptAr: 'الْقِرْدُ فِي عَيْنِ أُمِّهِ غَزَالٌ',
        choices: ['الْقِرْدُ', 'فِي عَيْنِ أُمِّهِ', 'غَزَالٌ'],
        answer: 2,
        explanation: "غَزَالٌ est ce qu'on affirme du singe : c'est le khabar, au nominatif indéfini. فِي عَيْنِ أُمِّهِ précise seulement « aux yeux de qui ».",
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi عَيْنِ se termine-t-il par une kasra ?',
        choices: ['Parce qu\'il suit la préposition فِي', 'Parce qu\'il est muḍāf ilayh', 'Parce qu\'il est féminin'],
        answer: 0,
        explanation: 'Après une préposition, le nom se met au génitif. عَيْنِ est aussi muḍāf (de أُمِّ), d\'où l\'absence de ال et de tanwīn ; mais sa kasra vient de فِي.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi le pronom s\'écrit-il ـهِ et non ـهُ dans أُمِّهِ ?',
        choices: ['Parce que la mère est une femme', 'Parce qu\'il suit une kasra', 'Parce que le mot est au pluriel'],
        answer: 1,
        explanation: 'ـهُ devient ـهِ juste après une kasra (ou un ي). أُمِّ est au génitif, donc ـهِ. Le pronom renvoie au singe : « sa mère, à lui ».',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Complète : الْوَلَدُ فِي ـــــ (L\'enfant est dans sa maison, à lui.)',
        choices: ['بَيْتُهُ', 'بَيْتِهِ', 'الْبَيْتِهِ', 'بَيْتِهَا'],
        answer: 1,
        explanation: 'Après فِي : génitif ـِ, et le pronom ـهُ devient ـهِ. Jamais de ال sur un nom qui porte un pronom suffixe. بَيْتِهَا voudrait dire « sa maison, à elle ».',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Quel mot appartient à la même racine que أُمٌّ ?',
        choices: ['أُمَّةٌ', 'غَزَالٌ', 'عَيْنٌ'],
        answer: 0,
        explanation: 'أُمٌّ et أُمَّةٌ partagent la racine أ م م, comme إِمَامٌ.',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris en arabe « un singe ».',
        answers: ['قِرْدٌ'],
        harakat: false,
        explanation: 'قِرْدٌ = un singe (pluriel قُرُودٌ).',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Complète : ـــــ كَرِيمَةٌ (Sa mère, à lui, est généreuse.)',
        answers: ['أُمُّهُ'],
        harakat: true,
        hint: 'Mubtadaʾ → nominatif ـُ, puis le pronom « de lui ».',
        explanation: 'أُمُّهُ est mubtadaʾ, donc au nominatif : ـُ. Pas de kasra devant le pronom, il reste ـهُ.',
      },
    ],
    culture:
      'La gazelle est l\'image classique de la beauté dans la poésie arabe : on y compare les yeux de la bien-aimée à ceux de la gazelle. Le mot français « gazelle » est d\'ailleurs emprunté à l\'arabe غَزَالٌ.',
    takeaway:
      'Dans une annexion en chaîne, chaque maillon met le suivant au génitif, et seul le dernier peut porter ال. Le pronom ـهُ devient ـهِ après une kasra : أُمِّهِ.',
  },

  // ───────────────────────────── JOUR 23 ─────────────────────────────
  {
    kind: 'lecon',
    day: 23,
    week: 4,
    module: 1,
    title: 'La meilleure parole est brève et parlante',
    proverb: {
      ar: 'خَيْرُ الْكَلَامِ مَا قَلَّ وَدَلَّ',
      literal: 'Le meilleur de la parole (est) ce qui (est) peu (abondant) et (qui) indique (le sens).',
      meaning:
        "Les meilleurs propos sont courts et disent l'essentiel. Se dit pour louer une réponse concise, ou pour inviter poliment un bavard à abréger.",
      equivalentFr: 'Proche de : « Les plus courtes plaisanteries sont les meilleures. »',
      source: "Maxime très célèbre sur l'art de bien parler.",
      kind: 'proverbe',
    },
    tokens: [
      { ar: 'خَيْرُ', fr: 'le meilleur (de)', role: 'mubtadaʾ et muḍāf — ni ال ni tanwīn — nominatif ـُ', vocab: 'w4-khayr' },
      { ar: 'الْكَلَامِ', fr: 'la parole', role: 'muḍāf ilayh — génitif ـِ', vocab: 'w4-kalam' },
      { ar: 'مَا', fr: 'ce qui', role: 'début du khabar : « ce qui » (pronom relatif, module 4)', vocab: 'w4-ma' },
      { ar: 'قَلَّ', fr: 'est peu (abondant)', role: 'verbe au passé, 3ᵉ masc. sing. — verbe « sourd » (ق ل ل)', vocab: 'w4-qalla' },
      { ar: 'وَدَلَّ', fr: 'et indique', role: 'وَ + verbe au passé, 3ᵉ masc. sing. — verbe « sourd » (د ل ل)', vocab: 'w4-dalla' },
    ],
    vocabulary: [
      {
        id: 'w4-khayr', ar: 'خَيْر', fr: 'bien ; meilleur', type: 'nom', root: 'خ ي ر', gender: 'm',
        note: 'Seul, الْخَيْرُ = le bien. Suivi d\'un nom au génitif, خَيْرُ = « le meilleur de » : خَيْرُ النَّاسِ « le meilleur des gens ».',
        family: [
          { ar: 'اِخْتَارَ', fr: 'il a choisi' },
          { ar: 'اِخْتِيَارٌ', fr: 'choix' },
        ],
      },
      {
        id: 'w4-kalam', ar: 'كَلَام', fr: 'parole, propos, discours', type: 'nom', root: 'ك ل م', gender: 'm',
        note: 'Nom collectif : « la parole » en général. Un seul mot se dit كَلِمَةٌ.',
        family: [
          { ar: 'كَلِمَةٌ', fr: 'mot, parole' },
          { ar: 'تَكَلَّمَ', fr: 'il a parlé' },
        ],
      },
      {
        id: 'w4-ma', ar: 'مَا', fr: 'ce qui, ce que', type: 'pronom',
        note: 'Ici, pronom relatif « ce qui ». مَا a d\'autres emplois (« quoi ? », négation) : tu les découvriras aux modules 3 et 4.',
      },
      {
        id: 'w4-qalla', ar: 'قَلَّ', fr: 'être peu nombreux, être en petite quantité ; diminuer', type: 'verbe', root: 'ق ل ل', present: 'يَقِلُّ',
        family: [
          { ar: 'قَلِيلٌ', fr: 'peu, peu nombreux' },
          { ar: 'أَقَلُّ', fr: 'moins ; le moins' },
        ],
      },
      {
        id: 'w4-dalla', ar: 'دَلَّ', fr: 'indiquer, montrer (دَلَّ عَلَى : indiquer qqch., signifier)', type: 'verbe', root: 'د ل ل', present: 'يَدُلُّ',
        family: [
          { ar: 'دَلِيلٌ', fr: 'guide ; preuve' },
          { ar: 'دَلَالَةٌ', fr: 'signification, indice' },
        ],
      },
    ],
    focus: {
      ruleId: 'G5',
      isNew: false,
      intro: [
        'Le proverbe s\'ouvre sur une annexion : خَيْرُ الْكَلَامِ « le meilleur de la parole ». خَيْرُ est le muḍāf : ni ال, ni tanwīn, et il est au nominatif parce que l\'annexion entière est le mubtadaʾ. الْكَلَامِ, muḍāf ilayh, est au génitif.',
        'Le khabar, c\'est tout le reste : مَا قَلَّ وَدَلَّ « ce qui est bref et dit l\'essentiel ». مَا signifie « ce qui » ; il est suivi de deux verbes au passé.',
      ],
      sections: [
        {
          heading: 'Le cas du muḍāf change, celui du muḍāf ilayh jamais',
          body: [
            'Le muḍāf prend le cas de sa fonction dans la phrase. Le muḍāf ilayh, lui, reste toujours au génitif :',
          ],
          examples: [
            { ar: 'خَيْرُ الْكَلَامِ', fr: 'le meilleur de la parole', note: 'mubtadaʾ → nominatif ـُ' },
            { ar: 'الصَّبْرُ مِفْتَاحُ الْفَرَجِ', fr: 'La patience est la clé de la délivrance.', note: 'khabar → nominatif ـُ' },
            { ar: 'فِي خَيْرِ الْكَلَامِ', fr: 'dans la meilleure des paroles', note: 'après فِي → génitif ـِ' },
          ],
        },
        {
          heading: 'Des verbes « sourds »',
          body: [
            'Les racines de قَلَّ (ق ل ل) et de دَلَّ (د ل ل) ont deux dernières lettres **identiques**. Au lieu d\'écrire قَلَلَ, on écrit une seule lettre surmontée d\'une **shadda** : قَلَّ. On appelle ces verbes **sourds** (en arabe مُضَعَّفٌ, « redoublé »).',
            'Pour « il » et « elle », rien de difficile : قَلَّ / قَلَّتْ, دَلَّ / دَلَّتْ. Devant les autres terminaisons, les deux lettres se séparent à nouveau (دَلَلْتُ « j\'ai indiqué ») : ce sera pour le module 6.',
          ],
          examples: [
            { ar: 'مَنْ جَدَّ وَجَدَ', fr: "Qui s'efforce trouve.", note: 'جَدَّ (ج د د) est aussi un verbe sourd.' },
          ],
        },
        {
          heading: 'Un passé à valeur générale',
          body: [
            'Comme après مَنْ (« qui patiente triomphe »), le passé qui suit مَا exprime ici une vérité générale. En français, on le traduit par un présent : « ce qui **est** bref et **dit** l\'essentiel ».',
            'Et remarque la rime قَلَّ / دَلَّ : encore un écho sonore pour mieux retenir.',
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Dans خَيْرُ الْكَلَامِ, quel mot est le muḍāf ?',
        choices: ['خَيْرُ', 'الْكَلَامِ'],
        answer: 0,
        explanation: 'خَيْرُ est le 1ᵉʳ terme : sans ال ni tanwīn. الْكَلَامِ est le muḍāf ilayh, au génitif.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi خَيْرُ porte-t-il une ḍamma ?',
        choices: ['Parce que l\'annexion est mubtadaʾ', 'Parce qu\'il est muḍāf ilayh', 'Parce qu\'il suit une préposition'],
        answer: 0,
        explanation: 'Le muḍāf prend le cas de sa fonction. Ici, خَيْرُ الْكَلَامِ est le mubtadaʾ : nominatif ـُ.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Complète : فِي ـــــ الْكَلَامِ (dans la meilleure des paroles)',
        choices: ['خَيْرُ', 'خَيْرِ', 'الْخَيْرِ', 'خَيْرٍ'],
        answer: 1,
        explanation: 'Après فِي : génitif ـِ. Et comme خَيْرِ est muḍāf, il ne prend ni ال ni tanwīn.',
      },
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Quelle est la racine de دَلَّ ?',
        choices: ['د ل', 'د ل ل', 'د ا ل'],
        answer: 1,
        explanation: 'La shadda cache une lettre doublée : دَلَّ = دَلَلَ. La racine a bien trois lettres : د ل ل.',
      },
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Comment dit-on « elle a indiqué » ?',
        choices: ['دَلَّتْ', 'دَلَتْ', 'دَلَّةٌ'],
        answer: 0,
        explanation: 'On garde la base دَلَّ et on ajoute ـَتْ : دَلَّتْ. La shadda reste.',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris l\'adjectif « peu nombreux », de la même racine que قَلَّ.',
        answers: ['قَلِيلٌ'],
        harakat: false,
        hint: 'Même modèle que كَبِيرٌ.',
        explanation: 'قَلِيلٌ (racine ق ل ل), sur le modèle de كَبِيرٌ ou طَوِيلٌ.',
      },
      {
        type: 'saisie', skill: 'conjugaison',
        prompt: 'Écris « nous avons semé », avec les voyelles.',
        answers: ['زَرَعْنَا'],
        harakat: true,
        explanation: 'Terminaison ـْنَا pour « nous », avec un sukūn sur la dernière lettre de la racine : زَرَعْنَا.',
      },
    ],
    culture:
      'La rhétorique arabe classique, الْبَلَاغَةُ, fait de la concision (الْإِيجَازُ) l\'une des plus hautes qualités du discours. Ce proverbe en est lui-même un exemple : quatre mots, et tout est dit.',
    takeaway:
      'Le muḍāf prend le cas de sa fonction (ici nominatif, car mubtadaʾ) ; le muḍāf ilayh reste toujours au génitif. Les verbes « sourds » (قَلَّ، دَلَّ) écrivent leurs deux lettres identiques avec une shadda.',
  },

  // ───────────────────────────── JOUR 24 ─────────────────────────────
  {
    kind: 'lecon',
    day: 24,
    week: 4,
    module: 1,
    title: "La religion, c'est le bon conseil",
    proverb: {
      ar: 'الدِّينُ النَّصِيحَةُ',
      literal: 'La religion (est) le conseil sincère.',
      meaning:
        "Le cœur de la religion est la sincérité envers autrui : vouloir son bien et le lui dire. نَصِيحَةٌ dépasse le simple « conseil » : c'est une bienveillance loyale, sans arrière-pensée.",
      source: 'Hadith rapporté par Muslim (d\'après Tamîm ad-Dârî).',
      kind: 'hadith',
    },
    tokens: [
      { ar: 'الدِّينُ', fr: 'la religion', role: 'mubtadaʾ — défini (ال devant lettre solaire) — nominatif ـُ', vocab: 'w4-din' },
      { ar: 'النَّصِيحَةُ', fr: 'le bon conseil', role: 'khabar — défini lui aussi ! — nominatif ـُ', vocab: 'w4-nasiha' },
    ],
    vocabulary: [
      {
        id: 'w4-din', ar: 'دِين', fr: 'religion', type: 'nom', root: 'د ي ن', gender: 'm', plural: 'أَدْيَان',
        note: 'Ne pas confondre avec دَيْنٌ « dette » : mêmes lettres, autres voyelles.',
        family: [{ ar: 'دِينِيٌّ', fr: 'religieux' }],
      },
      {
        id: 'w4-nasiha', ar: 'نَصِيحَة', fr: 'conseil (sincère) ; bienveillance loyale', type: 'nom', root: 'ن ص ح', gender: 'f', plural: 'نَصَائِح',
        family: [{ ar: 'نَاصِحٌ', fr: 'qui conseille, conseiller sincère' }],
      },
      {
        id: 'w4-nasaha', ar: 'نَصَحَ', fr: 'conseiller (quelqu\'un), donner un conseil sincère', type: 'verbe', root: 'ن ص ح', present: 'يَنْصَحُ',
        note: 'Modèle فَعَلَ (a-a-a), régulier : نَصَحْتُ « j\'ai conseillé ».',
      },
    ],
    focus: {
      ruleId: 'G1',
      isNew: false,
      intro: [
        'Deux mots, deux ال : الدِّينُ et النَّصِيحَةُ sont tous les deux **définis**. Pourtant, c\'est bien une phrase complète, avec un mubtadaʾ et un khabar.',
        'Pourquoi pas un groupe nominal ? Parce que النَّصِيحَةُ est un **nom**, pas un adjectif : il ne peut pas être naʿt de الدِّينُ. D\'ailleurs, un naʿt de الدِّينُ (masculin) ne serait pas féminin. Il ne reste qu\'une lecture : « la religion **est** le bon conseil ».',
      ],
      sections: [
        {
          heading: 'Quand le khabar est défini',
          body: [
            'D\'habitude, le khabar est indéfini : il attribue une qualité au mubtadaʾ. Quand il est **défini**, la phrase prend une nuance forte : elle **identifie** les deux termes, comme si l\'un résumait l\'autre. On sent une insistance, presque une exclusivité.',
            'En français, on rend bien cette nuance par « c\'est » : la religion, **c\'est** le bon conseil.',
          ],
          examples: [
            { ar: 'الْعِلْمُ نُورٌ', fr: 'La science est une lumière.', note: 'khabar indéfini : une qualité parmi d\'autres' },
            { ar: 'الدِّينُ النَّصِيحَةُ', fr: "La religion, c'est le bon conseil.", note: 'khabar défini : identification, insistance' },
          ],
        },
        {
          heading: 'Phrase ou groupe nominal ? Le piège',
          body: [
            'Avec un **adjectif** accordé, deux mots définis forment un simple groupe nominal (nom + naʿt) : ce n\'est pas une phrase.',
            'Avec deux **noms** qui ne peuvent pas se qualifier l\'un l\'autre, c\'est une phrase nominale.',
          ],
          examples: [
            { ar: 'الْكَلِمَةُ الطَّيِّبَةُ', fr: 'la bonne parole', note: 'nom + adjectif accordé : groupe nominal' },
            { ar: 'الدِّينُ النَّصِيحَةُ', fr: "La religion, c'est le bon conseil.", note: 'deux noms : phrase nominale' },
            { ar: 'دِينُ النَّصِيحَةِ', fr: 'la religion du conseil', note: 'annexion : 1ᵉʳ terme sans ال, 2ᵉ au génitif' },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Dans الدِّينُ النَّصِيحَةُ, quel mot est le khabar ?',
        choices: ['الدِّينُ', 'النَّصِيحَةُ'],
        answer: 1,
        explanation: 'الدِّينُ est le sujet dont on parle (mubtadaʾ) ; النَّصِيحَةُ est ce qu\'on en dit (khabar).',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: "Qu'a d'inhabituel ce khabar ?",
        choices: ['Il est défini', 'Il est au génitif', 'Il est placé en premier'],
        answer: 0,
        explanation: 'Le khabar est d\'habitude indéfini (نُورٌ، حِكْمَةٌ…). Ici il porte ال : la phrase identifie fortement les deux termes.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Quelle est la meilleure traduction de الدِّينُ النَّصِيحَةُ ?',
        choices: ['La religion du conseil', "La religion, c'est le bon conseil.", 'Le bon conseil religieux'],
        answer: 1,
        explanation: 'Ce n\'est pas une annexion : الدِّينُ porte ال, ce qu\'un muḍāf ne fait jamais, et النَّصِيحَةُ est au nominatif, pas au génitif. C\'est une phrase nominale à khabar défini.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Lequel de ces groupes est une phrase complète ?',
        choices: ['الْكَلِمَةُ الطَّيِّبَةُ', 'الدِّينُ النَّصِيحَةُ', 'بَابُ الْبَيْتِ'],
        answer: 1,
        explanation: 'الْكَلِمَةُ الطَّيِّبَةُ = nom + naʿt (« la bonne parole ») ; بَابُ الْبَيْتِ = annexion (« la porte de la maison »). Seul الدِّينُ النَّصِيحَةُ affirme quelque chose.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'دَيْنٌ (avec fatḥa puis sukūn) signifie…',
        choices: ['religion', 'dette', 'conseil'],
        answer: 1,
        explanation: 'دِينٌ (avec kasra et ي long) = religion ; دَيْنٌ (avec fatḥa et sukūn) = dette. Les voyelles changent tout.',
      },
      {
        type: 'saisie', skill: 'conjugaison',
        prompt: 'Écris « j\'ai conseillé », avec les voyelles.',
        answers: ['نَصَحْتُ'],
        harakat: true,
        explanation: 'Terminaison ـْتُ pour « je », avec un sukūn sur la dernière lettre de la racine : نَصَحْتُ.',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris en arabe le mot « conseil » (indéfini).',
        answers: ['نَصِيحَةٌ'],
        harakat: false,
        explanation: 'نَصِيحَةٌ, de la racine ن ص ح, comme le verbe نَصَحَ.',
      },
    ],
    culture:
      'Le hadith continue. Les compagnons demandent : قُلْنَا : لِمَنْ ؟ « Envers qui ? » (لِـ + مَنْ). Le Prophète répond : « Envers Dieu, Son Livre, Son Messager, les dirigeants des musulmans et l\'ensemble d\'entre eux. » La نَصِيحَةٌ y prend donc un sens très large : la sincérité et la loyauté envers chacun. Ce hadith est le 7ᵉ des célèbres « Quarante hadiths » de l\'imam an-Nawawî.',
    takeaway:
      'Le khabar est d\'ordinaire indéfini, mais il peut être défini : la phrase identifie alors les deux termes (« X, c\'est Y »). Deux noms définis au nominatif peuvent donc former une phrase.',
  },

  // ───────────────────────────── JOUR 25 ─────────────────────────────
  {
    kind: 'lecon',
    day: 25,
    week: 4,
    module: 1,
    title: 'Le musulman est le frère du musulman',
    proverb: {
      ar: 'الْمُسْلِمُ أَخُو الْمُسْلِمِ',
      literal: 'Le musulman (est) frère du musulman.',
      meaning:
        'Les croyants sont liés comme des frères : ils se doivent loyauté, entraide et protection. Le hadith pose un lien qui dépasse la parenté de sang.',
      source: "Hadith rapporté par al-Bukhârî et Muslim (d'après Ibn ʿUmar).",
      kind: 'hadith',
    },
    tokens: [
      { ar: 'الْمُسْلِمُ', fr: 'le musulman', role: 'mubtadaʾ — défini — nominatif ـُ', vocab: 'w4-muslim' },
      { ar: 'أَخُو', fr: 'frère (de)', role: 'khabar et muḍāf — nominatif marqué par و (l\'un des « cinq noms »)', vocab: 'w4-akh' },
      { ar: 'الْمُسْلِمِ', fr: 'du musulman', role: 'muḍāf ilayh — génitif ـِ', vocab: 'w4-muslim' },
    ],
    vocabulary: [
      {
        id: 'w4-muslim', ar: 'مُسْلِم', fr: 'musulman (litt. « celui qui se soumet » à Dieu)', type: 'nom', root: 'س ل م', gender: 'm', plural: 'مُسْلِمُون',
        note: 'Féminin : مُسْلِمَةٌ. Le pluriel مُسْلِمُونَ est un pluriel régulier (module 3).',
        family: [
          { ar: 'إِسْلَامٌ', fr: 'islam (soumission à Dieu)' },
          { ar: 'سَلَامٌ', fr: 'paix' },
        ],
      },
      {
        id: 'w4-akh', ar: 'أَخ', fr: 'frère', type: 'nom', root: 'أ خ و', gender: 'm', plural: 'إِخْوَة',
        note: 'Autre pluriel : إِخْوَانٌ, surtout pour des frères au sens large (amis, compagnons). Annexé, le mot allonge sa voyelle : أَخُو، أَخَا، أَخِي.',
        family: [
          { ar: 'أُخْتٌ', fr: 'sœur' },
          { ar: 'أُخُوَّةٌ', fr: 'fraternité' },
        ],
      },
      {
        id: 'w4-ab', ar: 'أَب', fr: 'père', type: 'nom', root: 'أ ب و', gender: 'm', plural: 'آبَاء',
        note: 'Comme أَخٌ, l\'un des « cinq noms » : أَبُو بَكْرٍ « Abû Bakr », litt. « le père de Bakr ».',
      },
    ],
    focus: {
      ruleId: 'G5',
      isNew: false,
      intro: [
        'Le khabar de ce hadith est une annexion : أَخُو الْمُسْلِمِ « (le) frère du musulman ». Le muḍāf ilayh الْمُسْلِمِ est au génitif, comme prévu.',
        'Mais regarde le muḍāf : on attendait أَخُ, avec une simple ḍamma… et on lit أَخُو, avec un و ! Ce n\'est pas une faute : أَخٌ fait partie d\'un petit groupe de noms qui **allongent** leur voyelle de cas quand ils sont annexés.',
      ],
      sections: [
        {
          heading: 'Les « cinq noms »',
          body: [
            'Les grammairiens arabes les appellent الْأَسْمَاءُ الْخَمْسَةُ, « les cinq noms ». Les deux à retenir sont أَبٌ (père) et أَخٌ (frère). Quand ils sont **annexés**, leur voyelle de cas devient une voyelle longue :',
          ],
          table: [
            ['Cas', 'أَخٌ annexé', 'أَبٌ annexé'],
            ['nominatif (u)', 'أَخُو', 'أَبُو'],
            ['accusatif (a)', 'أَخَا', 'أَبَا'],
            ['génitif (i)', 'أَخِي', 'أَبِي'],
          ],
          examples: [
            { ar: 'أَخُو الْوَلَدِ كَبِيرٌ', fr: 'Le frère du garçon est grand.', note: 'mubtadaʾ → nominatif : أَخُو' },
            { ar: 'كِتَابُ أَخِي الْوَلَدِ', fr: 'le livre du frère du garçon', note: 'muḍāf ilayh de كِتَابُ → génitif : أَخِي' },
            { ar: 'أَبُو بَكْرٍ', fr: 'Abû Bakr (litt. « le père de Bakr »)' },
          ],
        },
        {
          body: [
            'L\'accusatif (le cas en « a ») viendra au module 2. Pour l\'instant, il suffit de **reconnaître** ces formes : un و, un ا ou un ي après أَخ ou أَب annonce une annexion.',
            'Sans annexion, rien de spécial : أَخٌ « un frère », الْأَخُ « le frère », مِنْ أَخٍ « d\'un frère ».',
          ],
        },
        {
          heading: 'Avec un pronom suffixe',
          body: [
            'La voyelle longue reste devant un pronom : أَخُوكَ « ton frère », أَخُوهُ « son frère » (au nominatif) ; مِنْ أَخِيهِ « de son frère » (au génitif). Remarque : après le ي, ـهُ devient ـهِ, comme dans أُمِّهِ.',
            'Seule exception : avec ـِي « mon », on dit simplement أَخِي « mon frère », quel que soit le cas.',
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Quel est le khabar de الْمُسْلِمُ أَخُو الْمُسْلِمِ ?',
        choices: ['الْمُسْلِمُ', 'أَخُو الْمُسْلِمِ', 'الْمُسْلِمِ'],
        answer: 1,
        explanation: "C'est l'annexion entière أَخُو الْمُسْلِمِ qui est le khabar : « (le) frère du musulman ».",
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi lit-on أَخُو et non أَخُ ?',
        choices: ["Parce que c'est un pluriel", 'Parce que أَخٌ allonge sa voyelle de cas quand il est annexé', 'Parce que le و signifie « et »'],
        answer: 1,
        explanation: 'أَخٌ est l\'un des « cinq noms ». Annexé et au nominatif, il devient أَخُو.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Complète : كِتَابُ ـــــ الْوَلَدِ (le livre du frère du garçon)',
        choices: ['أَخُو', 'أَخِي', 'أَخَا', 'الْأَخِ'],
        answer: 1,
        explanation: 'Le frère est muḍāf ilayh de كِتَابُ, donc au génitif ; annexé à son tour à الْوَلَدِ, il prend la forme longue : أَخِي.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'أَبُو بَكْرٍ signifie littéralement…',
        choices: ['le père de Bakr', 'Bakr est un père', 'mon père Bakr'],
        answer: 0,
        explanation: 'أَبُو est le muḍāf (forme longue de أَبٌ au nominatif), بَكْرٍ le muḍāf ilayh au génitif : « le père de Bakr ».',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Quel mot de la même racine que مُسْلِمٌ signifie « paix » ?',
        choices: ['سَلَامٌ', 'إِسْلَامٌ', 'مُسْلِمَةٌ'],
        answer: 0,
        explanation: 'سَلَامٌ = paix ; إِسْلَامٌ = islam ; مُسْلِمَةٌ = musulmane. Les trois partagent la racine س ل م.',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Complète : ـــــ الْوَلَدِ كَبِيرٌ (Le frère du garçon est grand.)',
        answers: ['أَخُو'],
        harakat: true,
        hint: 'Mubtadaʾ annexé : pense à la voyelle longue.',
        explanation: 'Mubtadaʾ → nominatif ; annexé à الْوَلَدِ → forme longue : أَخُو.',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris en arabe « une sœur ».',
        answers: ['أُخْتٌ'],
        harakat: false,
        explanation: 'أُخْتٌ = sœur, de la même racine que أَخٌ.',
      },
    ],
    culture:
      'Le hadith continue : لَا يَظْلِمُهُ وَلَا يُسْلِمُهُ « il ne lui fait pas de tort et ne l\'abandonne pas », puis وَمَنْ كَانَ فِي حَاجَةِ أَخِيهِ كَانَ اللَّهُ فِي حَاجَتِهِ « celui qui s\'occupe du besoin de son frère, Dieu s\'occupe du sien ». Tu y reconnais أَخِيهِ : génitif après حَاجَةِ, et ـهِ après le ي. Remarque aussi يُسْلِمُهُ « il l\'abandonne » : même racine س ل م que مُسْلِمٌ.',
    takeaway:
      'أَبٌ et أَخٌ annexés marquent le cas par une voyelle longue : أَخُو / أَبُو au nominatif, أَخِي / أَبِي au génitif. Une annexion entière peut servir de khabar.',
  },

  // ───────────────────────────── JOUR 26 ─────────────────────────────
  {
    kind: 'lecon',
    day: 26,
    week: 4,
    module: 1,
    title: 'Halîma est revenue à sa vieille habitude',
    proverb: {
      ar: 'عَادَتْ حَلِيمَةُ لِعَادَتِهَا الْقَدِيمَةِ',
      motCle: 'حَلِيمَةُ',
      literal: 'Est revenue Halîma à son habitude ancienne.',
      meaning:
        'Se dit de quelqu\'un qui, après avoir fait mine de changer, retombe dans ses travers ou ses vieilles manies.',
      equivalentFr: 'Chassez le naturel, il revient au galop.',
      source:
        "Proverbe très répandu dans tout le monde arabe. Plusieurs anecdotes, d'authenticité incertaine, prétendent expliquer qui était Halîma.",
      kind: 'proverbe',
    },
    tokens: [
      { ar: 'عَادَتْ', fr: 'est revenue', role: 'verbe au passé, 3ᵉ fém. sing. (ـَتْ) — en tête : phrase verbale', vocab: 'w4-ada' },
      { ar: 'حَلِيمَةُ', fr: 'Halîma', role: 'fāʿil (sujet du verbe) — nominatif ـُ, sans tanwīn (nom propre féminin)', vocab: 'w4-halim' },
      { ar: 'لِعَادَتِهَا', fr: 'à son habitude', role: 'لِـ + عَادَةِ (génitif, muḍāf) + ـهَا (muḍāf ilayh : « d\'elle »)', vocab: 'w4-aada' },
      { ar: 'الْقَدِيمَةِ', fr: 'ancienne', role: 'naʿt de عَادَتِهَا : féminin, défini, génitif', vocab: 'w4-qadim' },
    ],
    vocabulary: [
      {
        id: 'w4-ada', ar: 'عَادَ', fr: 'revenir, retourner (عَادَ إِلَى / لِـ : revenir à)', type: 'verbe', root: 'ع و د', present: 'يَعُودُ',
        note: 'Verbe « concave » : la 2ᵉ lettre de la racine (و) devient un alif. Il ne se conjugue pas tout à fait comme كَتَبَ (عُدْتُ « je suis revenu ») : tu l\'étudieras au module 5.',
      },
      {
        id: 'w4-aada', ar: 'عَادَة', fr: 'habitude, coutume', type: 'nom', root: 'ع و د', gender: 'f', plural: 'عَادَات',
        family: [
          { ar: 'عَادِيٌّ', fr: 'ordinaire, habituel' },
          { ar: 'عِيدٌ', fr: 'fête (qui revient chaque année)' },
        ],
      },
      {
        id: 'w4-qadim', ar: 'قَدِيم', fr: 'ancien, vieux (pour une chose)', type: 'adjectif', root: 'ق د م',
        family: [
          { ar: 'قَدَمٌ', fr: 'pied' },
          { ar: 'جَدِيدٌ', fr: 'nouveau (le contraire — autre racine)' },
        ],
      },
      {
        id: 'w4-halim', ar: 'حَلِيم', fr: 'indulgent, doux, maître de soi', type: 'adjectif', root: 'ح ل م',
        note: 'Le prénom حَلِيمَةُ en est le féminin : « la douce, l\'indulgente ».',
        family: [
          { ar: 'حِلْمٌ', fr: 'indulgence, maîtrise de soi' },
          { ar: 'حُلْمٌ', fr: 'rêve (même racine, autres voyelles)' },
        ],
      },
    ],
    focus: {
      ruleId: 'C1',
      isNew: false,
      intro: [
        'Pour la première fois, la phrase commence par un **verbe** : عَادَتْ « elle est revenue ». Une phrase qui commence par un verbe s\'appelle une **phrase verbale** (الْجُمْلَةُ الْفِعْلِيَّةُ).',
        'Le verbe porte la terminaison ـَتْ du féminin, car son sujet est une femme : حَلِيمَةُ. Ce sujet, placé **après** le verbe, s\'appelle le fāʿil, « celui qui fait l\'action ». Comme le mubtadaʾ, il est au nominatif.',
        'La fin du proverbe rassemble tout le module : la préposition لِـ, une annexion avec pronom (عَادَتِهَا « son habitude ») et un naʿt bien accordé (الْقَدِيمَةِ).',
      ],
      sections: [
        {
          heading: 'Phrase verbale : verbe + fāʿil',
          body: [
            'Dans un récit, l\'ordre le plus naturel en arabe est **verbe → sujet**. Le fāʿil se met au nominatif.',
            'Le verbe s\'accorde en genre avec son fāʿil : masculin → عَادَ ; féminin → عَادَتْ. Tu étudieras la phrase verbale en détail au module 2.',
          ],
          examples: [
            { ar: 'كَتَبَ الْوَلَدُ', fr: 'Le garçon a écrit.', note: 'fāʿil masculin → كَتَبَ' },
            { ar: 'كَتَبَتْ فَاطِمَةُ', fr: 'Fatima a écrit.', note: 'fāʿil féminin → ـَتْ' },
          ],
        },
        {
          heading: 'Un nom propre sans tanwīn',
          body: [
            'حَلِيمَةُ n\'a qu\'une ḍamma, sans tanwīn : c\'est un nom propre féminin. Ces noms, appelés **diptotes**, ne prennent jamais le tanwīn. Ils n\'en sont pas moins définis : un nom propre désigne une personne précise.',
            'Au génitif, ils prennent même une fatḥa : مِنْ فَاطِمَةَ « de Fatima ». Nous y reviendrons au module 11.',
          ],
        },
        {
          heading: 'لِعَادَتِهَا الْقَدِيمَةِ, pièce par pièce',
          table: [
            ['Élément', 'Rôle', 'Marque'],
            ['لِـ', 'préposition « à »', 'met le nom suivant au génitif'],
            ['عَادَةِ', 'nom au génitif ; muḍāf', 'kasra, ni ال ni tanwīn'],
            ['ـهَا', 'muḍāf ilayh : « d\'elle »', 'ـهَا ne change jamais'],
            ['الْقَدِيمَةِ', 'naʿt de عَادَتِهَا', 'féminin, défini, génitif'],
          ],
          body: [
            'Deux détails : le ة redevient un ت ordinaire devant un pronom suffixe (عَادَةٌ → عَادَتُهَا) ; et comme عَادَتِهَا est défini grâce au pronom, son naʿt prend ال.',
          ],
          examples: [
            { ar: 'كَلِمَتُهَا الطَّيِّبَةُ', fr: 'sa bonne parole (à elle)', note: 'ة → ت devant ـهَا ; naʿt défini' },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Par quoi commence ce proverbe ?',
        choices: ["Par un nom : c'est une phrase nominale", "Par un verbe : c'est une phrase verbale"],
        answer: 1,
        explanation: 'عَادَتْ est un verbe au passé : la phrase est verbale. Son sujet, حَلِيمَةُ, vient après : c\'est le fāʿil.',
      },
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Pourquoi le verbe est-il عَادَتْ et non عَادَ ?',
        choices: ['Parce que son fāʿil, حَلِيمَةُ, est féminin', 'Parce qu\'il est au pluriel', 'Parce qu\'il est suivi de لِـ'],
        answer: 0,
        explanation: 'Le verbe s\'accorde en genre avec son fāʿil. Halîma est une femme : on ajoute ـَتْ.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi الْقَدِيمَةِ porte-t-il ال ?',
        choices: ['Parce qu\'il qualifie عَادَتِهَا, défini par le pronom', 'Parce qu\'il est au génitif', 'Parce qu\'il est khabar'],
        answer: 0,
        explanation: 'Le naʿt s\'accorde en définitude : عَادَتِهَا est défini (pronom suffixe), donc l\'adjectif prend ال. Il est aussi féminin et au génitif, comme son nom.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi حَلِيمَةُ n\'a-t-il pas de tanwīn ?',
        choices: ['C\'est un nom propre féminin : il ne prend jamais le tanwīn', 'Parce qu\'il est muḍāf', 'C\'est une erreur de vocalisation'],
        answer: 0,
        explanation: 'Les noms propres féminins comme حَلِيمَةُ ou فَاطِمَةُ sont diptotes : jamais de tanwīn.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Quel est le contraire de قَدِيمٌ ?',
        choices: ['جَدِيدٌ', 'كَبِيرٌ', 'طَوِيلٌ'],
        answer: 0,
        explanation: 'قَدِيمٌ (ancien) ↔ جَدِيدٌ (nouveau).',
      },
      {
        type: 'saisie', skill: 'conjugaison',
        prompt: 'Mets au féminin : زَرَعَ الرَّجُلُ → ـــــ الْمَرْأَةُ (La femme a semé.)',
        answers: ['زَرَعَتْ', 'زَرَعَتِ'],
        harakat: true,
        explanation: 'Le fāʿil est féminin : on ajoute ـَتْ au verbe. (Devant ال, on prononce زَرَعَتِ الْمَرْأَةُ, avec une kasra de liaison.)',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Complète avec قَدِيمٌ bien accordé : فِي الْبَيْتِ ـــــ (dans la vieille maison)',
        answers: ['الْقَدِيمِ'],
        harakat: true,
        hint: 'Le naʿt copie le nom : défini, génitif.',
        explanation: 'الْبَيْتِ est défini, masculin et au génitif (après فِي) : son naʿt l\'est aussi, الْقَدِيمِ.',
      },
    ],
    culture:
      'Le proverbe joue sur une seule racine, ع و د : عَادَتْ « elle est revenue » et عَادَةٌ « habitude ». Les lexicographes arabes expliquent ce lien : l\'habitude, c\'est ce à quoi l\'on revient sans cesse. Le mot عِيدٌ « fête » vient de la même racine : la fête est ce qui revient chaque année.',
    takeaway:
      'Une phrase qui commence par un verbe est une phrase verbale : le sujet (fāʿil) suit le verbe, au nominatif, et le verbe prend ـَتْ si ce sujet est féminin. Le naʿt copie son nom : genre, définitude et cas.',
  },

  // ───────────────────────────── JOUR 27 ─────────────────────────────
  {
    kind: 'lecon',
    day: 27,
    week: 4,
    module: 1,
    title: 'Le voisin avant la maison',
    proverb: {
      ar: 'الْجَارُ قَبْلَ الدَّارِ',
      literal: 'Le voisin (est) avant la maison.',
      meaning:
        "Avant de choisir une maison, renseigne-toi sur les voisins : ce sont eux qui feront ta vie au quotidien. Un bon voisinage compte plus que la demeure elle-même.",
      source: 'Proverbe classique, toujours très employé.',
      kind: 'proverbe',
    },
    tokens: [
      { ar: 'الْجَارُ', fr: 'le voisin', role: 'mubtadaʾ — défini — nominatif ـُ', vocab: 'w4-jar' },
      { ar: 'قَبْلَ', fr: 'avant', role: 'ẓarf (adverbe de temps ou de lieu) — finit par une fatḥa — début du khabar', vocab: 'w4-qabla' },
      { ar: 'الدَّارِ', fr: 'la maison', role: 'complément de قَبْلَ, au génitif ـِ, comme un muḍāf ilayh', vocab: 'w4-dar' },
    ],
    vocabulary: [
      {
        id: 'w4-jar', ar: 'جَار', fr: 'voisin', type: 'nom', root: 'ج و ر', gender: 'm', plural: 'جِيرَان',
        note: 'Féminin : جَارَةٌ « voisine ».',
        family: [
          { ar: 'جِوَارٌ', fr: 'voisinage' },
          { ar: 'مُجَاوِرٌ', fr: 'voisin, adjacent' },
        ],
      },
      {
        id: 'w4-qabla', ar: 'قَبْلَ', fr: 'avant', type: 'nom', root: 'ق ب ل',
        note: 'En grammaire arabe, c\'est un nom employé comme ẓarf (adverbe de temps ou de lieu). Son contraire : بَعْدَ « après ».',
        family: [
          { ar: 'قَبِلَ', fr: 'il a accepté (mêmes lettres, autres voyelles)' },
          { ar: 'مُسْتَقْبَلٌ', fr: 'avenir' },
        ],
      },
      {
        id: 'w4-dar', ar: 'دَار', fr: 'demeure, maison', type: 'nom', root: 'د و ر', gender: 'f', plural: 'دُور',
        note: 'Féminin sans ة. Autre pluriel, plus littéraire : دِيَارٌ.',
        family: [
          { ar: 'دَارَ', fr: 'il a tourné' },
          { ar: 'دَائِرَةٌ', fr: 'cercle' },
        ],
      },
    ],
    focus: {
      ruleId: 'G4',
      isNew: false,
      intro: [
        'Une phrase nominale très courte : le mubtadaʾ الْجَارُ, puis le khabar قَبْلَ الدَّارِ « avant la maison ».',
        'قَبْلَ n\'est pas une préposition comme فِي ou مِنْ : c\'est un **ẓarf** (ظَرْفٌ), un nom qui situe dans le temps ou l\'espace. Il se termine par une fatḥa : قَبْلَ.',
        'Mais il se comporte exactement comme le muḍāf d\'une annexion : le nom qui le suit, الدَّارِ, se met au génitif.',
      ],
      sections: [
        {
          heading: 'Les ẓarf les plus courants',
          table: [
            ['ẓarf', 'Sens', 'Exemple'],
            ['قَبْلَ', 'avant', 'قَبْلَ الدَّارِ'],
            ['بَعْدَ', 'après', 'بَعْدَ الصَّبْرِ'],
            ['عِنْدَ', 'chez, auprès de', 'عِنْدَ الْبَابِ'],
            ['تَحْتَ', 'sous', 'تَحْتَ الْحَجَرِ'],
            ['فَوْقَ', 'au-dessus de', 'فَوْقَ الرُّؤُوسِ'],
          ],
          body: [
            'Tous se terminent par une fatḥa et mettent le nom suivant au génitif. Une seule exception à la fatḥa : derrière une préposition, ils passent eux-mêmes au génitif. مِنْ قَبْلِ « d\'avant » : logique !',
          ],
        },
        {
          heading: 'Avec un pronom suffixe',
          body: ['Comme un muḍāf, un ẓarf peut prendre un pronom suffixe :'],
          examples: [
            { ar: 'قَبْلَكَ', fr: 'avant toi (homme)' },
            { ar: 'عِنْدَهَا', fr: 'chez elle' },
            { ar: 'بَعْدَهُ', fr: 'après lui' },
          ],
        },
        {
          heading: 'ẓarf + nom = shibh jumla',
          body: [
            'Comme فِي الْبَيْتِ ou مِنْ ذَهَبٍ, le groupe ẓarf + nom peut être khabar. Les grammairiens le rangent lui aussi parmi les shibh jumla.',
          ],
          examples: [
            { ar: 'الْجَارُ قَبْلَ الدَّارِ', fr: 'Le voisin passe avant la maison.' },
            { ar: 'الْكِتَابُ تَحْتَ الْحَجَرِ', fr: 'Le livre est sous la pierre.' },
            { ar: 'الْفَرَجُ بَعْدَ الصَّبْرِ', fr: 'La délivrance vient après la patience.' },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Quel est le khabar de الْجَارُ قَبْلَ الدَّارِ ?',
        choices: ['الْجَارُ', 'قَبْلَ الدَّارِ', 'الدَّارِ'],
        answer: 1,
        explanation: 'Le khabar est le groupe entier قَبْلَ الدَّارِ (ẓarf + nom) : un shibh jumla.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi الدَّارِ est-il au génitif ?',
        choices: ['Parce qu\'il suit le ẓarf قَبْلَ, qui fonctionne comme un muḍāf', 'Parce qu\'il est féminin', 'Parce qu\'il est mubtadaʾ'],
        answer: 0,
        explanation: 'Le nom qui suit un ẓarf se met au génitif, exactement comme un muḍāf ilayh.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Complète : الْكِتَابُ تَحْتَ ـــــ (Le livre est sous la pierre.)',
        choices: ['الْحَجَرُ', 'الْحَجَرِ', 'حَجَرٌ'],
        answer: 1,
        explanation: 'Après le ẓarf تَحْتَ : génitif. الْحَجَرِ est défini, d\'où la kasra simple.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Comment dit-on « avant toi » (à un homme) ?',
        choices: ['قَبْلَكَ', 'قَبْلُكَ', 'قَبْلِكَ'],
        answer: 0,
        explanation: 'Le ẓarf garde sa fatḥa et reçoit le pronom ـكَ : قَبْلَكَ. On ne trouve قَبْلِكَ qu\'après une préposition : مِنْ قَبْلِكَ.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Quel mot signifie « après » ?',
        choices: ['بَعْدَ', 'قَبْلَ', 'عِنْدَ', 'تَحْتَ'],
        answer: 0,
        explanation: 'بَعْدَ = après ; قَبْلَ = avant ; عِنْدَ = chez ; تَحْتَ = sous.',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Complète : ـــــ الدَّارِ (après la maison)',
        answers: ['بَعْدَ'],
        harakat: true,
        explanation: 'بَعْدَ, comme tous les ẓarf, se termine par une fatḥa.',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris en arabe « un voisin ».',
        answers: ['جَارٌ'],
        harakat: false,
        explanation: 'جَارٌ = voisin (pluriel جِيرَانٌ).',
      },
    ],
    culture:
      'On entend souvent la suite : وَالرَّفِيقُ قَبْلَ الطَّرِيقِ « et le compagnon avant la route ». Le voisin tient une grande place dans la culture arabe et musulmane : selon un hadith rapporté par al-Bukhârî et Muslim, le Prophète a dit que l\'ange Gabriel n\'avait cessé de lui recommander le voisin, au point qu\'il crut que celui-ci allait hériter.',
    takeaway:
      'قَبْلَ، بَعْدَ، عِنْدَ، تَحْتَ، فَوْقَ sont des ẓarf : ils finissent par une fatḥa et mettent le nom suivant au génitif, comme un muḍāf. Le groupe ẓarf + nom peut être khabar.',
  },

  // ───────────────────────────── JOUR 28 : BILAN DU MODULE 1 ─────────────────────────────
  {
    kind: 'bilan',
    day: 28,
    week: 4,
    module: 1,
    title: 'Bilan du module 1',
    intro:
      "Quatre semaines, cinq notions de grammaire et tout le passé : c'est l'heure du grand bilan ! Les questions vont du plus simple au plus exigeant. Chaque réponse est expliquée : prends le temps de lire les explications.",
    exercises: [
      { type: 'qcm', skill: 'grammaire', prompt: 'Dans الْعِلْمُ نُورٌ, quel mot est le mubtadaʾ ?', choices: ['الْعِلْمُ', 'نُورٌ'], answer: 0, explanation: 'الْعِلْمُ ouvre la phrase : c\'est ce dont on parle. نُورٌ est le khabar.' },
      { type: 'qcm', skill: 'vocabulaire', prompt: 'مِفْتَاحٌ signifie…', choices: ['clé', 'porte', 'trésor', 'couronne'], answer: 0, explanation: 'مِفْتَاحٌ = clé (الصَّبْرُ مِفْتَاحُ الْفَرَجِ). Porte = بَابٌ, trésor = كَنْزٌ, couronne = تَاجٌ.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Quelle forme est impossible ?', choices: ['الْبَابُ', 'بَابٌ', 'الْبَابٌ'], answer: 2, explanation: 'Jamais ال et le tanwīn sur le même mot.' },
      { type: 'qcm', skill: 'vocabulaire', prompt: 'Que signifie لِسَانٌ ?', choices: ['langue', 'cheval', 'tête', 'main'], answer: 0, explanation: 'لِسَانٌ = langue (لِسَانُكَ حِصَانُكَ). Cheval = حِصَانٌ, tête = رَأْسٌ, main = يَدٌ.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Complète : الشَّمْسُ ـــــ (Le soleil est grand.)', choices: ['كَبِيرٌ', 'كَبِيرَةٌ'], answer: 1, explanation: 'شَمْسٌ est féminin sans ة : le khabar adjectif prend ة.' },
      { type: 'qcm', skill: 'conjugaison', prompt: 'Comment dit-on « j\'ai semé » ?', choices: ['زَرَعْتُ', 'زَرَعَتْ', 'زَرَعْنَا'], answer: 0, explanation: 'ـْتُ = je : زَرَعْتُ. زَرَعَتْ = elle a semé ; زَرَعْنَا = nous avons semé.' },
      { type: 'saisie', skill: 'vocabulaire', prompt: 'Écris en arabe « la patience ».', answers: ['الصَّبْرُ', 'صَبْرٌ'], harakat: false, explanation: 'الصَّبْرُ (racine ص ب ر), comme le verbe صَبَرَ « il a patienté ».' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Après une préposition, le nom se met…', choices: ['au nominatif (u)', 'au génitif (i)', 'sans changement'], answer: 1, explanation: 'Préposition → génitif : ـِ (défini) ou ـٍ (indéfini).' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Complète : الْوَقْتُ مِنْ ـــــ (Le temps est d\'or.)', choices: ['ذَهَبٌ', 'ذَهَبٍ', 'الذَّهَبُ'], answer: 1, explanation: 'Après مِنْ : génitif. Le mot est indéfini, donc tanwīn ـٍ.' },
      { type: 'qcm', skill: 'conjugaison', prompt: 'Que signifie كَتَبُوا ?', choices: ['ils ont écrit', 'nous avons écrit', 'vous avez écrit', 'elles ont écrit'], answer: 0, explanation: 'ـُوا = ils (le ا ne se prononce pas). Nous = كَتَبْنَا, vous = كَتَبْتُمْ, elles = كَتَبْنَ.' },
      { type: 'saisie', skill: 'conjugaison', prompt: 'Écris « nous avons récolté », avec les voyelles.', answers: ['حَصَدْنَا'], harakat: true, explanation: 'Terminaison ـْنَا pour « nous » : حَصَدْنَا.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Comment dit-on « la porte de la maison » ?', choices: ['الْبَابُ الْبَيْتِ', 'بَابُ الْبَيْتِ', 'بَابٌ الْبَيْتُ'], answer: 1, explanation: 'Annexion : le muḍāf بَابُ perd ال et le tanwīn ; le muḍāf ilayh الْبَيْتِ se met au génitif.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Que signifie لِسَانُكِ ?', choices: ['ta langue (à un homme)', 'ta langue (à une femme)', 'sa langue (à elle)', 'ma langue'], answer: 1, explanation: 'ـكِ (avec kasra) s\'adresse à une femme. À un homme : لِسَانُكَ ; « sa langue, à elle » : لِسَانُهَا ; « ma langue » : لِسَانِي.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Comment dit-on « la bonne parole » ?', choices: ['الْكَلِمَةُ طَيِّبَةٌ', 'الْكَلِمَةُ الطَّيِّبَةُ', 'كَلِمَةُ الطَّيِّبَةِ'], answer: 1, explanation: 'Le naʿt s\'accorde en tout : الْكَلِمَةُ الطَّيِّبَةُ. Le 1ᵉʳ choix est une phrase (« la parole est bonne »), le 3ᵉ une annexion.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Dans الصِّحَّةُ تَاجٌ عَلَى رُؤُوسِ الْأَصِحَّاءِ, à quel cas est رُؤُوسِ ?', choices: ['nominatif', 'génitif'], answer: 1, explanation: 'رُؤُوسِ suit la préposition عَلَى : génitif. Il est aussi muḍāf de الْأَصِحَّاءِ, d\'où l\'absence de ال et de tanwīn.' },
      { type: 'saisie', skill: 'grammaire', prompt: 'Complète : عَلَى ـــــ (sur la pierre)', answers: ['الْحَجَرِ'], harakat: true, explanation: 'Après عَلَى : génitif. Mot défini → kasra simple : الْحَجَرِ.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Complète : فِي ـــــ (dans son livre, à lui)', choices: ['كِتَابُهُ', 'كِتَابِهِ', 'الْكِتَابِهِ'], answer: 1, explanation: 'Après فِي : génitif ـِ ; et après une kasra, ـهُ devient ـهِ. Jamais ال avec un pronom suffixe.' },
      { type: 'qcm', skill: 'conjugaison', prompt: 'Complète : ـــــ فَاطِمَةُ. (Fatima a patienté.)', choices: ['صَبَرَ', 'صَبَرَتْ', 'صَبَرْتِ'], answer: 1, explanation: 'Phrase verbale : le fāʿil فَاطِمَةُ est féminin, le verbe prend ـَتْ. صَبَرْتِ = « tu as patienté » (à une femme).' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Comment dit-on « sa vieille maison » (à elle) ?', choices: ['بَيْتُهَا الْقَدِيمُ', 'بَيْتُهَا قَدِيمٌ', 'الْبَيْتُهَا الْقَدِيمُ'], answer: 0, explanation: 'بَيْتُهَا est défini par le pronom : son naʿt prend ال. بَيْتُهَا قَدِيمٌ est une phrase : « sa maison est vieille ».' },
      { type: 'saisie', skill: 'grammaire', prompt: 'À partir de يَدٌ, écris « ta main » (à une femme), au nominatif.', answers: ['يَدُكِ'], harakat: true, hint: 'Nominatif ـُ, puis le pronom de la 2ᵉ personne féminin.', explanation: 'يَدُ + ـكِ : يَدُكِ. La ḍamma du nominatif reste avant le pronom.' },
    ],
  },
];
