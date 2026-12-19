import type { DayContent } from '../domain/types';

// MODULE 1 — SEMAINE 1 : « Dire ce que sont les choses »
// G1 phrase nominale · G2 défini/indéfini · G3 masculin/féminin · C1 le passé

export const week1: DayContent[] = [
  // ───────────────────────────── JOUR 1 ─────────────────────────────
  {
    kind: 'lecon',
    day: 1,
    week: 1,
    module: 1,
    title: 'La science est lumière',
    proverb: {
      ar: 'الْعِلْمُ نُورٌ وَالْجَهْلُ ظَلَامٌ',
      literal: 'La science (est) lumière et l\'ignorance (est) obscurité.',
      meaning:
        "Le savoir éclaire la vie et permet de voir clair ; l'ignorance laisse dans le noir. On le cite pour encourager à étudier.",
      source: 'Dicton très répandu dans tout le monde arabe.',
    },
    tokens: [
      { ar: 'الْعِلْمُ', fr: 'la science', role: 'mubtadaʾ (sujet) de la 1ʳᵉ phrase — nominatif ـُ', vocab: 'ilm' },
      { ar: 'نُورٌ', fr: 'lumière', role: 'khabar (information) — nominatif indéfini ـٌ', vocab: 'nur' },
      { ar: 'وَالْجَهْلُ', fr: "et l'ignorance", role: 'وَ « et » (toujours collé) + mubtadaʾ de la 2ᵉ phrase', vocab: 'jahl' },
      { ar: 'ظَلَامٌ', fr: 'obscurité', role: 'khabar — nominatif indéfini ـٌ', vocab: 'zalam' },
    ],
    vocabulary: [
      {
        id: 'ilm', ar: 'عِلْم', fr: 'science, savoir, connaissance', type: 'nom', root: 'ع ل م', gender: 'm', plural: 'عُلُوم',
        family: [
          { ar: 'عَالِمٌ', fr: 'savant' },
          { ar: 'مُعَلِّمٌ', fr: 'enseignant' },
          { ar: 'تَعَلَّمَ', fr: 'il a appris' },
        ],
      },
      {
        id: 'nur', ar: 'نُور', fr: 'lumière', type: 'nom', root: 'ن و ر', gender: 'm', plural: 'أَنْوَار',
        family: [
          { ar: 'مُنِيرٌ', fr: 'lumineux' },
          { ar: 'مَنَارَةٌ', fr: 'phare ; minaret' },
        ],
      },
      {
        id: 'jahl', ar: 'جَهْل', fr: 'ignorance', type: 'nom', root: 'ج ه ل', gender: 'm',
        family: [
          { ar: 'جَاهِلٌ', fr: 'ignorant' },
          { ar: 'جَهِلَ', fr: 'il a ignoré' },
        ],
      },
      {
        id: 'zalam', ar: 'ظَلَام', fr: 'obscurité, ténèbres', type: 'nom', root: 'ظ ل م', gender: 'm',
        family: [
          { ar: 'مُظْلِمٌ', fr: 'sombre' },
          { ar: 'ظُلْمٌ', fr: 'injustice (même racine)' },
        ],
      },
      {
        id: 'wa', ar: 'وَ', fr: 'et', type: 'conjonction',
        note: "S'écrit toujours collé au mot qui suit : وَالْجَهْلُ.",
      },
    ],
    focus: {
      ruleId: 'G1',
      isNew: true,
      intro: [
        'Ce proverbe contient **deux phrases** reliées par وَ « et »… et **aucun verbe** !',
        'Dans الْعِلْمُ نُورٌ, on parle de الْعِلْمُ (le sujet) et on dit de lui qu\'il est نُورٌ (lumière). Le français a besoin du verbe « est » ; l\'arabe, non.',
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Dans الْعِلْمُ نُورٌ, quel mot est le mubtadaʾ (le sujet) ?',
        choices: ['الْعِلْمُ', 'نُورٌ'],
        answer: 0,
        explanation: 'الْعِلْمُ est le nom par lequel la phrase commence, celui dont on parle : c\'est le mubtadaʾ. نُورٌ est l\'information donnée sur lui : le khabar.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Que signifie ظَلَامٌ ?',
        choices: ['lumière', 'obscurité', 'ignorance', 'science'],
        answer: 1,
        explanation: 'ظَلَامٌ = obscurité, ténèbres. C\'est le contraire de نُورٌ (lumière).',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Comment traduire الْجَهْلُ ظَلَامٌ ?',
        choices: ["L'ignorance obscure", "L'ignorance est obscurité", 'Une obscure ignorance'],
        answer: 1,
        explanation: 'C\'est une phrase nominale : mubtadaʾ + khabar. Le verbe « être » est sous-entendu, il faut l\'ajouter en français.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        niveau: 'debutant',
        prompt: 'Quelle terminaison indique que نُورٌ est au nominatif indéfini ?',
        choices: ['ـٌ (-un)', 'ـً (-an)', 'ـٍ (-in)'],
        answer: 0,
        explanation: 'Le nominatif se reconnaît au son « u ». Sur un mot indéfini, il est doublé (tanwīn) : ـٌ « -un ».',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Quel mot appartient à la même famille (même racine) que عِلْمٌ ?',
        choices: ['عَالِمٌ', 'نُورٌ', 'جَهْلٌ'],
        answer: 0,
        explanation: 'عِلْمٌ et عَالِمٌ partagent la racine ع ل م. Le savant, c\'est « celui qui possède le savoir ».',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris en arabe : « lumière ».',
        answers: ['نُورٌ'],
        harakat: false,
        hint: 'Racine ن و ر.',
        explanation: 'نُورٌ, de la racine ن و ر.',
      },
    ],
    culture:
      'La lumière est l\'une des images préférées de la littérature arabe pour parler de la connaissance. Le mot مَنَارَةٌ (phare, et aussi minaret) vient de la même racine que نُورٌ : c\'est « le lieu d\'où vient la lumière ».',
    takeaway:
      'Pas de verbe « être » au présent en arabe : le sujet (mubtadaʾ) et l\'information (khabar) se suivent, tous deux au nominatif.',
  },

  // ───────────────────────────── JOUR 2 ─────────────────────────────
  {
    kind: 'lecon',
    day: 2,
    week: 1,
    module: 1,
    title: 'Le silence est sagesse',
    proverb: {
      ar: 'الصَّمْتُ حِكْمَةٌ',
      literal: 'Le silence (est) sagesse.',
      meaning:
        'Savoir se taire est une preuve de sagesse : on évite les paroles qu\'on regretterait. Se cite quand quelqu\'un choisit de ne pas répondre.',
      equivalentFr: 'Le silence est d\'or.',
      source:
        'Maxime très répandue. Une version ancienne, que la tradition attribue à Luqmân le Sage, dit : الصَّمْتُ حُكْمٌ وَقَلِيلٌ فَاعِلُهُ « le silence est sagesse, et rares sont ceux qui le pratiquent ».',
    },
    tokens: [
      { ar: 'الصَّمْتُ', fr: 'le silence', role: 'mubtadaʾ — défini par ال — nominatif ـُ', vocab: 'samt' },
      { ar: 'حِكْمَةٌ', fr: 'sagesse', role: 'khabar — indéfini (tanwīn) — nominatif ـٌ', vocab: 'hikma' },
    ],
    vocabulary: [
      {
        id: 'samt', ar: 'صَمْت', fr: 'silence', type: 'nom', root: 'ص م ت', gender: 'm',
        note: 'Synonyme très courant : سُكُوتٌ.',
        family: [
          { ar: 'صَامِتٌ', fr: 'silencieux, muet' },
          { ar: 'صَمَتَ', fr: "il s'est tu" },
        ],
      },
      {
        id: 'hikma', ar: 'حِكْمَة', fr: 'sagesse ; maxime', type: 'nom', root: 'ح ك م', gender: 'f', plural: 'حِكَم',
        note: 'Au pluriel, حِكَمٌ désigne les maximes, les paroles de sagesse : un genre littéraire arabe à part entière.',
        family: [
          { ar: 'حَكِيمٌ', fr: 'sage' },
          { ar: 'حُكْمٌ', fr: 'jugement ; pouvoir' },
          { ar: 'مَحْكَمَةٌ', fr: 'tribunal' },
        ],
      },
    ],
    focus: {
      ruleId: 'G2',
      isNew: true,
      intro: [
        'Observe les deux mots : الصَّمْتُ commence par ال et finit par une simple ـُ. حِكْمَةٌ n\'a pas ال, mais finit par une voyelle doublée ـٌ.',
        'Le premier est **défini** (« le silence »), le second **indéfini** (« une sagesse », ou simplement « sagesse »).',
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Lequel de ces mots est indéfini ?',
        choices: ['الصَّمْتُ', 'حِكْمَةٌ', 'الْعِلْمُ'],
        answer: 1,
        explanation: 'حِكْمَةٌ porte le tanwīn (ـٌ) et n\'a pas ال : il est indéfini. Les deux autres commencent par ال.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Mets كِتَابٌ au défini.',
        choices: ['الْكِتَابٌ', 'الْكِتَابُ', 'كِتَابُ'],
        answer: 1,
        explanation: 'On ajoute ال et le tanwīn disparaît : الْكِتَابُ. Un mot ne porte jamais ال et le tanwīn en même temps.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Que signifie الْبَيْتُ الْكَبِيرُ ?',
        choices: ['La maison est grande.', 'La grande maison', 'Une grande maison'],
        answer: 1,
        explanation: 'Les deux mots sont définis : l\'adjectif suit le nom et reprend ال. C\'est un groupe nominal, pas une phrase.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Et الْبَيْتُ كَبِيرٌ ?',
        choices: ['La maison est grande.', 'La grande maison', 'Une grande maison'],
        answer: 0,
        explanation: 'Mubtadaʾ défini + khabar indéfini : c\'est une phrase nominale complète, avec le verbe « être » sous-entendu.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'حِكْمَةٌ signifie…',
        choices: ['silence', 'sagesse', 'jugement', 'lumière'],
        answer: 1,
        explanation: 'حِكْمَةٌ = sagesse. Le sage se dit حَكِيمٌ, de la même racine ح ك م.',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Mets بَيْتٌ au défini, avec les voyelles.',
        answers: ['الْبَيْتُ'],
        harakat: true,
        hint: 'On ajoute ال… et le tanwīn disparaît.',
        explanation: 'ال + simple ḍamma : الْبَيْتُ. Jamais ال et le tanwīn ensemble.',
      },
    ],
    culture:
      'Les Arabes distinguent le مَثَلٌ (proverbe populaire, souvent né d\'une anecdote) et la حِكْمَةٌ (maxime de sagesse, souvent attribuée à un sage). Cette application puise dans les deux.',
    takeaway:
      'ال = défini (le, la) ; tanwīn ـٌ = indéfini (un, une) ; jamais les deux ensemble. Dans une phrase nominale simple : mubtadaʾ défini + khabar indéfini.',
  },

  // ───────────────────────────── JOUR 3 ─────────────────────────────
  {
    kind: 'lecon',
    day: 3,
    week: 1,
    module: 1,
    title: 'Le mouvement est bénédiction',
    proverb: {
      ar: 'الْحَرَكَةُ بَرَكَةٌ',
      literal: 'Le mouvement (est) bénédiction.',
      meaning:
        "Celui qui agit, se déplace et travaille attire le bien ; l'inaction n'apporte rien. Se dit pour encourager quelqu'un à se mettre en route, ou pour saluer une personne active.",
      equivalentFr: 'Proche de : « Aide-toi, le ciel t\'aidera. »',
      source: 'Dicton populaire très répandu.',
    },
    tokens: [
      { ar: 'الْحَرَكَةُ', fr: 'le mouvement', role: 'mubtadaʾ — défini — féminin (ة) — nominatif', vocab: 'haraka' },
      { ar: 'بَرَكَةٌ', fr: 'bénédiction', role: 'khabar — indéfini — féminin (ة) — nominatif', vocab: 'baraka' },
    ],
    vocabulary: [
      {
        id: 'haraka', ar: 'حَرَكَة', fr: 'mouvement ; (en grammaire) voyelle brève', type: 'nom', root: 'ح ر ك', gender: 'f', plural: 'حَرَكَات',
        note: 'En grammaire, حَرَكَةٌ désigne aussi une voyelle brève (ـَ ـُ ـِ) : c\'est elle qui « met en mouvement » la consonne.',
        family: [
          { ar: 'تَحَرَّكَ', fr: 'il a bougé' },
          { ar: 'مُتَحَرِّكٌ', fr: 'mobile, en mouvement' },
        ],
      },
      {
        id: 'baraka', ar: 'بَرَكَة', fr: 'bénédiction, grâce, abondance', type: 'nom', root: 'ب ر ك', gender: 'f', plural: 'بَرَكَات',
        note: 'Même racine, autres voyelles : بِرْكَةٌ = bassin. Les voyelles changent tout !',
        family: [
          { ar: 'مُبَارَكٌ', fr: 'béni' },
          { ar: 'بَارَكَ', fr: 'il a béni' },
        ],
      },
    ],
    focus: {
      ruleId: 'G3',
      isNew: true,
      intro: [
        'Les deux mots finissent par la même lettre : ة, le **tāʾ marbūṭa**. C\'est la marque la plus fréquente du **féminin**.',
        'Remarque aussi la rime حَرَكَة / بَرَكَة : les proverbes arabes adorent ces échos sonores, qui aident à les retenir.',
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Lequel de ces mots est féminin ?',
        choices: ['نُورٌ', 'بَرَكَةٌ', 'عِلْمٌ', 'صَمْتٌ'],
        answer: 1,
        explanation: 'بَرَكَةٌ se termine par ة, la marque du féminin. Les trois autres sont masculins.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Quel est le féminin de كَبِيرٌ ?',
        choices: ['كَبِيرَةٌ', 'كَبِيرٌ', 'كَبِيرَتٌ'],
        answer: 0,
        explanation: 'On ajoute ة : كَبِيرَةٌ. En fin de mot, le tāʾ du féminin s\'écrit ة et non ت.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Complète : الْمَدْرَسَةُ ـــــ (L\'école est grande.)',
        choices: ['كَبِيرٌ', 'كَبِيرَةٌ', 'الْكَبِيرَةُ'],
        answer: 1,
        explanation: 'مَدْرَسَةٌ est féminin, donc l\'adjectif khabar prend ة. Et il reste indéfini (sinon on obtiendrait « la grande école »).',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'حَرَكَةٌ a deux sens. Lesquels ?',
        choices: ['mouvement / voyelle brève', 'bénédiction / abondance', 'silence / mutisme'],
        answer: 0,
        explanation: 'حَرَكَةٌ = mouvement, et en grammaire, voyelle brève (fatḥa, ḍamma, kasra).',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Quel mot signifie « béni » ?',
        choices: ['مُبَارَكٌ', 'بِرْكَةٌ', 'مُتَحَرِّكٌ'],
        answer: 0,
        explanation: 'مُبَارَكٌ (béni) vient de la racine ب ر ك, comme بَرَكَةٌ. بِرْكَةٌ = bassin ; مُتَحَرِّكٌ = mobile.',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Mets au féminin, avec les voyelles : جَمِيلٌ.',
        answers: ['جَمِيلَةٌ'],
        harakat: true,
        explanation: 'On ajoute ة, et le tanwīn passe sur ة : جَمِيلَةٌ.',
      },
    ],
    culture:
      'La racine ب ر ك s\'entend partout : عِيدٌ مُبَارَكٌ (« fête bénie ») est la formule pour souhaiter une bonne fête, et مَبْرُوكٌ (« félicitations ! ») en vient aussi.',
    takeaway:
      'ة en fin de mot = féminin. Pour mettre un adjectif au féminin, on lui ajoute ة : كَبِيرٌ → كَبِيرَةٌ.',
  },

  // ───────────────────────────── JOUR 4 ─────────────────────────────
  {
    kind: 'lecon',
    day: 4,
    week: 1,
    module: 1,
    title: "L'œil voit, la main est courte",
    proverb: {
      ar: 'الْعَيْنُ بَصِيرَةٌ وَالْيَدُ قَصِيرَةٌ',
      motCle: 'الْعَيْنُ وَالْيَدُ',
      literal: "L'œil (est) clairvoyant et la main (est) courte.",
      meaning:
        "« Je vois bien ce qu'il faudrait faire, mais je n'en ai pas les moyens. » Se dit quand on est conscient d'une situation sans pouvoir agir, souvent faute d'argent.",
      equivalentFr: "« Ce n'est pas l'envie qui manque, ce sont les moyens. »",
      source: 'Proverbe populaire très répandu.',
    },
    tokens: [
      { ar: 'الْعَيْنُ', fr: "l'œil", role: 'mubtadaʾ — féminin… sans ة !', vocab: 'ayn' },
      { ar: 'بَصِيرَةٌ', fr: 'clairvoyant', role: 'khabar (adjectif) — accordé au féminin', vocab: 'basir' },
      { ar: 'وَالْيَدُ', fr: 'et la main', role: 'وَ + mubtadaʾ — féminin sans ة', vocab: 'yad' },
      { ar: 'قَصِيرَةٌ', fr: 'courte', role: 'khabar (adjectif) — accordé au féminin', vocab: 'qasir' },
    ],
    vocabulary: [
      {
        id: 'ayn', ar: 'عَيْن', fr: 'œil ; source (d\'eau)', type: 'nom', root: 'ع ي ن', gender: 'f', plural: 'عُيُون',
        note: 'Féminin sans ة. C\'est aussi le nom de la lettre ع.',
      },
      {
        id: 'basir', ar: 'بَصِير', fr: 'clairvoyant, qui voit clair', type: 'adjectif', root: 'ب ص ر',
        note: 'Au féminin, بَصِيرَةٌ peut aussi être un nom : « clairvoyance, discernement ». Ici, c\'est l\'adjectif accordé avec الْعَيْنُ.',
        family: [{ ar: 'بَصَرٌ', fr: 'la vue' }],
      },
      {
        id: 'yad', ar: 'يَد', fr: 'main', type: 'nom', root: 'ي د ي', gender: 'f', plural: 'أَيْدٍ',
        note: 'Féminin sans ة. La 3ᵉ lettre de la racine (ي) a disparu au singulier.',
      },
      {
        id: 'qasir', ar: 'قَصِير', fr: 'court ; petit (de taille)', type: 'adjectif', root: 'ق ص ر',
        family: [{ ar: 'طَوِيلٌ', fr: 'long, grand (le contraire — autre racine)' }],
      },
    ],
    focus: {
      ruleId: 'G3',
      isNew: false,
      intro: [
        'عَيْنٌ et يَدٌ n\'ont pas de ة… et pourtant ils sont **féminins** ! La preuve : leurs adjectifs prennent la marque du féminin, بَصِيرَةٌ et قَصِيرَةٌ.',
      ],
      sections: [
        {
          heading: 'Les féminins sans ة',
          body: [
            'Certains noms sont féminins sans en porter la marque. Il faut les apprendre ; les plus importants :',
            '• **les parties du corps qui vont par paires** : عَيْنٌ œil, يَدٌ main, أُذُنٌ oreille, رِجْلٌ pied, jambe ;',
            '• **quelques noms très courants** : شَمْسٌ soleil, أَرْضٌ terre, دَارٌ demeure, نَفْسٌ âme, حَرْبٌ guerre.',
          ],
        },
        {
          heading: "L'accord, règle d'or",
          body: ['Un khabar adjectif prend le genre **réel** du mubtadaʾ, pas son apparence :'],
          examples: [
            { ar: 'الْعَيْنُ بَصِيرَةٌ', fr: "L'œil est clairvoyant.", note: 'عَيْنٌ est féminin → adjectif en ة.' },
            { ar: 'الشَّمْسُ جَمِيلَةٌ', fr: 'Le soleil est beau.', note: '« Soleil » est masculin en français, شَمْسٌ est féminin en arabe.' },
            { ar: 'الْوَلَدُ قَصِيرٌ', fr: 'Le garçon est petit.', note: 'وَلَدٌ est masculin → pas de ة.' },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Quel est le genre de يَدٌ ?',
        choices: ['masculin', 'féminin'],
        answer: 1,
        explanation: 'يَدٌ est féminin, bien qu\'il n\'ait pas de ة : c\'est une partie du corps qui va par paire.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Complète : الشَّمْسُ ـــــ (Le soleil est beau.)',
        choices: ['جَمِيلٌ', 'جَمِيلَةٌ'],
        answer: 1,
        explanation: 'شَمْسٌ est féminin en arabe : l\'adjectif khabar prend donc ة.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi بَصِيرَةٌ se termine-t-il par ة dans le proverbe ?',
        choices: ["Parce que c'est un pluriel", "Parce qu'il s'accorde avec الْعَيْنُ, qui est féminin", "Parce qu'il est défini"],
        answer: 1,
        explanation: 'Le khabar adjectif s\'accorde en genre avec le mubtadaʾ. الْعَيْنُ est féminin, donc بَصِيرٌ devient بَصِيرَةٌ.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Quel est le contraire de قَصِيرٌ ?',
        choices: ['طَوِيلٌ', 'كَبِيرٌ', 'بَصِيرٌ'],
        answer: 0,
        explanation: 'قَصِيرٌ (court) ↔ طَوِيلٌ (long).',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'عَيْنٌ signifie « œil » et aussi…',
        choices: ["source (d'eau)", 'main', 'lumière'],
        answer: 0,
        explanation: 'عَيْنٌ désigne aussi une source d\'eau. On le retrouve dans de nombreux noms de lieux du monde arabe : Aïn…',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Complète en accordant قَصِيرٌ : الْيَدُ ـــــ (La main est courte.)',
        answers: ['قَصِيرَةٌ'],
        harakat: true,
        hint: 'يَدٌ est féminin, même sans ة.',
        explanation: 'يَدٌ est féminin : l\'adjectif khabar prend ة, et reste indéfini (tanwīn).',
      },
    ],
    culture:
      'La lettre ع s\'appelle justement عَيْنٌ : dans l\'alphabet phénicien, ancêtre lointain de l\'alphabet arabe, cette lettre était dessinée comme un œil.',
    takeaway:
      'Certains noms sont féminins sans ة (عَيْنٌ، يَدٌ، شَمْسٌ، أَرْضٌ…). Un khabar adjectif prend toujours le genre réel du mubtadaʾ.',
  },

  // ───────────────────────────── JOUR 5 ─────────────────────────────
  {
    kind: 'lecon',
    day: 5,
    week: 1,
    module: 1,
    title: 'Le contentement est un trésor',
    proverb: {
      ar: 'الْقَنَاعَةُ كَنْزٌ لَا يَفْنَى',
      literal: 'Le contentement (est) un trésor (qui) ne s\'épuise pas.',
      meaning:
        "Celui qui se contente de ce qu'il a est riche pour toujours : ce trésor-là ne s'épuise jamais, contrairement à l'argent.",
      equivalentFr: 'Contentement passe richesse.',
      source: 'Maxime très célèbre dans tout le monde arabe.',
    },
    tokens: [
      { ar: 'الْقَنَاعَةُ', fr: 'le contentement', role: 'mubtadaʾ — féminin (ة) — nominatif', vocab: 'qanaa' },
      { ar: 'كَنْزٌ', fr: 'un trésor', role: 'khabar — un NOM masculin — nominatif indéfini', vocab: 'kanz' },
      { ar: 'لَا', fr: 'ne… pas', role: 'particule de négation', vocab: 'la' },
      { ar: 'يَفْنَى', fr: "s'épuise", role: 'verbe au présent ; لَا يَفْنَى qualifie كَنْزٌ, comme un adjectif', vocab: 'yafna' },
    ],
    vocabulary: [
      {
        id: 'qanaa', ar: 'قَنَاعَة', fr: 'contentement, sobriété (se satisfaire de ce qu\'on a)', type: 'nom', root: 'ق ن ع', gender: 'f',
        family: [
          { ar: 'قَنِعَ', fr: "il s'est contenté" },
          { ar: 'قَانِعٌ', fr: 'satisfait, sobre' },
          { ar: 'مُقْتَنِعٌ', fr: 'convaincu' },
        ],
      },
      { id: 'kanz', ar: 'كَنْز', fr: 'trésor', type: 'nom', root: 'ك ن ز', gender: 'm', plural: 'كُنُوز' },
      {
        id: 'la', ar: 'لَا', fr: 'ne… pas ; non', type: 'particule',
        note: 'Négation du présent. Nous l\'étudierons en détail au module 3.',
      },
      {
        id: 'yafna', ar: 'يَفْنَى', fr: "il s'épuise, il disparaît", type: 'verbe', root: 'ف ن ي',
        note: 'Forme du présent (module 2). Son passé est فَنِيَ. Pour l\'instant, retiens l\'expression لَا يَفْنَى : « qui ne s\'épuise pas, inépuisable ».',
      },
    ],
    focus: {
      ruleId: 'G3',
      isNew: false,
      intro: [
        'Rappel : الْقَنَاعَةُ (le mubtadaʾ) est **féminin**… et pourtant le khabar كَنْزٌ est **masculin**. Contradiction avec la leçon d\'hier ?',
        'Non ! L\'accord en genre ne concerne que les **adjectifs**. كَنْزٌ est un **nom** : il a son propre genre, qui ne change pas.',
      ],
      sections: [
        {
          heading: 'Khabar adjectif ou khabar nom ?',
          body: ['• **Khabar adjectif** → il s\'accorde avec le mubtadaʾ.', '• **Khabar nom** → il garde son genre propre.'],
          examples: [
            { ar: 'الْعَيْنُ بَصِيرَةٌ', fr: "L'œil est clairvoyant.", note: 'adjectif → accord au féminin' },
            { ar: 'الْقَنَاعَةُ كَنْزٌ', fr: 'Le contentement est un trésor.', note: 'nom masculin → pas d\'accord' },
            { ar: 'الصَّمْتُ حِكْمَةٌ', fr: 'Le silence est sagesse.', note: 'mubtadaʾ masculin, khabar nom féminin' },
          ],
        },
        {
          heading: 'La semaine en 3 points',
          body: [
            '1. Phrase nominale = mubtadaʾ + khabar, sans verbe « être ».',
            '2. Mubtadaʾ défini (ال), khabar indéfini (tanwīn), tous deux au nominatif.',
            '3. Un khabar adjectif s\'accorde en genre ; un khabar nom, non.',
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Dans الْقَنَاعَةُ كَنْزٌ, pourquoi كَنْزٌ ne prend-il pas de ة ?',
        choices: ['C\'est une erreur dans le proverbe', 'C\'est un nom : il garde son genre propre', 'Parce que الْقَنَاعَةُ est masculin'],
        answer: 1,
        explanation: 'Seuls les adjectifs s\'accordent. كَنْزٌ est un nom masculin et le reste, quel que soit le genre du mubtadaʾ.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Complète : الْيَدُ ـــــ (La main est courte.)',
        choices: ['قَصِيرٌ', 'قَصِيرَةٌ'],
        answer: 1,
        explanation: 'قَصِيرٌ est un adjectif et يَدٌ est féminin : l\'adjectif prend ة.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Laquelle de ces phrases est correcte ?',
        choices: ['الصَّمْتُ حِكْمَةٌ', 'الصَّمْتٌ حِكْمَةٌ', 'الصَّمْتُ الْحِكْمَةٌ'],
        answer: 0,
        explanation: 'Les deux autres mettent ال et le tanwīn sur le même mot, ce qui est impossible.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Que signifie لَا يَفْنَى ?',
        choices: ["qui ne s'épuise pas", 'qui brille', 'qui est caché'],
        answer: 0,
        explanation: 'لَا = ne… pas ; يَفْنَى = il s\'épuise. Un trésor « qui ne s\'épuise pas » : inépuisable.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'كُنُوزٌ est le pluriel de…',
        choices: ['كَنْزٌ', 'قَنَاعَةٌ', 'نُورٌ'],
        answer: 0,
        explanation: 'كَنْزٌ (un trésor) → كُنُوزٌ (des trésors). C\'est un « pluriel brisé » : on le verra au module 3.',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Traduis en arabe, avec les voyelles : « Le silence est sagesse. »',
        answers: ['الصَّمْتُ حِكْمَةٌ'],
        harakat: true,
        hint: 'Mubtadaʾ défini + khabar indéfini.',
        explanation: 'الصَّمْتُ (défini, ـُ) + حِكْمَةٌ (indéfini, ـٌ). Aucun verbe « être ».',
      },
    ],
    takeaway:
      'Seul un khabar ADJECTIF s\'accorde en genre avec le mubtadaʾ. Un khabar NOM garde son propre genre.',
  },

  // ───────────────────────────── JOUR 6 ─────────────────────────────
  {
    kind: 'lecon',
    day: 6,
    week: 1,
    module: 1,
    title: 'Qui patiente triomphe',
    proverb: {
      ar: 'مَنْ صَبَرَ ظَفِرَ',
      literal: 'Qui a patienté a triomphé.',
      meaning:
        "Celui qui sait patienter finit par obtenir ce qu'il veut. Se dit pour encourager quelqu'un dans une épreuve ou un long effort.",
      equivalentFr: 'Tout vient à point à qui sait attendre.',
      source: 'Proverbe classique très connu.',
    },
    tokens: [
      { ar: 'مَنْ', fr: 'qui, quiconque', role: 'pronom : « celui qui »', vocab: 'man' },
      { ar: 'صَبَرَ', fr: 'a patienté', role: 'verbe au passé — 3ᵉ pers. masc. sing.', vocab: 'sabara' },
      { ar: 'ظَفِرَ', fr: 'a triomphé', role: 'verbe au passé — 3ᵉ pers. masc. sing.', vocab: 'zafira' },
    ],
    vocabulary: [
      {
        id: 'man', ar: 'مَنْ', fr: 'qui ? ; celui qui, quiconque', type: 'pronom',
        note: 'Ne pas confondre avec مِنْ (de, depuis) : seule la voyelle change !',
      },
      {
        id: 'sabara', ar: 'صَبَرَ', fr: 'patienter, être patient, endurer', type: 'verbe', root: 'ص ب ر', present: 'يَصْبِرُ',
        family: [
          { ar: 'صَبْرٌ', fr: 'la patience' },
          { ar: 'صَابِرٌ', fr: 'patient' },
        ],
      },
      {
        id: 'zafira', ar: 'ظَفِرَ', fr: 'triompher ; obtenir (ظَفِرَ بِـ : obtenir qqch.)', type: 'verbe', root: 'ظ ف ر', present: 'يَظْفَرُ',
        note: 'Même racine, autres voyelles : ظُفْرٌ = ongle.',
        family: [
          { ar: 'ظَفَرٌ', fr: 'victoire, succès' },
          { ar: 'مُظَفَّرٌ', fr: 'victorieux' },
        ],
      },
    ],
    focus: {
      ruleId: 'C1',
      isNew: true,
      intro: [
        'Premier proverbe avec des **verbes** ! صَبَرَ et ظَفِرَ sont au **passé**, sous leur forme la plus simple : « il a patienté », « il a triomphé ».',
        'Regarde les voyelles : صَبَرَ fait **a-a-a**, mais ظَفِرَ fait **a-i-a**. La voyelle du milieu change d\'un verbe à l\'autre : c\'est ce que nous allons voir.',
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'conjugaison',
        niveau: 'debutant',
        prompt: 'Quelle est la racine de صَبَرَ ?',
        choices: ['ص ب ر', 'ص ب', 'ص ر ب'],
        answer: 0,
        explanation: 'Trois consonnes, dans l\'ordre : ص ب ر. Elles portent l\'idée de patience.',
      },
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Comment dit-on « elle a patienté » ?',
        choices: ['صَبَرَ', 'صَبَرَتْ', 'صَبْرٌ'],
        answer: 1,
        explanation: 'Pour « elle », on ajoute ـَتْ : صَبَرَتْ.',
      },
      {
        type: 'qcm', skill: 'conjugaison',
        niveau: 'debutant',
        prompt: 'Quel est le modèle de ظَفِرَ ?',
        choices: ['فَعَلَ (a-a-a)', 'فَعِلَ (a-i-a)', 'فَعُلَ (a-u-a)'],
        answer: 1,
        explanation: 'La 2ᵉ consonne (ف) porte un i (kasra) : ظَفِرَ suit le modèle فَعِلَ, comme فَهِمَ et شَرِبَ.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'صَبْرٌ (avec un sukūn sur le ب) signifie…',
        choices: ['il a patienté', 'la patience', 'patient'],
        answer: 1,
        explanation: 'Mêmes lettres, autres voyelles : صَبَرَ (verbe) « il a patienté », صَبْرٌ (nom) « la patience ».',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Dans le proverbe, que signifie مَنْ ?',
        choices: ['de, depuis', 'qui, celui qui', 'et'],
        answer: 1,
        explanation: 'مَنْ (avec fatḥa) = qui, celui qui. مِنْ (avec kasra) = de, depuis.',
      },
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Que signifie فَهِمَتْ ?',
        choices: ['il a compris', 'elle a compris', 'la compréhension'],
        answer: 1,
        explanation: 'La terminaison ـَتْ indique « elle » : فَهِمَتْ = elle a compris.',
      },
      {
        type: 'saisie', skill: 'conjugaison',
        prompt: 'Écris « elle a triomphé », avec les voyelles (verbe ظَفِرَ).',
        answers: ['ظَفِرَتْ'],
        harakat: true,
        explanation: 'On garde la base ظَفِرَ (modèle a-i-a) et on ajoute ـَتْ : ظَفِرَتْ.',
      },
    ],
    culture:
      'Après مَنْ au sens de « quiconque », le passé prend une valeur **générale**, presque d\'éternelle vérité : « qui patiente triomphe », hier, aujourd\'hui et demain. Les proverbes adorent cette tournure : مَنْ جَدَّ وَجَدَ « qui s\'efforce trouve », مَنْ زَرَعَ حَصَدَ « qui sème récolte »… Tu les retrouveras la semaine prochaine.',
    takeaway:
      'Un verbe repose sur une racine de 3 consonnes. Forme de base = passé « il » (صَبَرَ). Pour « elle », on ajoute ـَتْ (صَبَرَتْ).',
  },

  // ───────────────────────────── JOUR 7 : BILAN ─────────────────────────────
  {
    kind: 'bilan',
    day: 7,
    week: 1,
    module: 1,
    title: 'Bilan de la semaine 1',
    intro:
      'Six proverbes, trois notions de grammaire et un premier pas en conjugaison. Voyons ce qui est acquis ! Pas de stress : chaque réponse est expliquée.',
    exercises: [
      { type: 'qcm', skill: 'vocabulaire', prompt: 'نُورٌ signifie…', choices: ['lumière', 'obscurité', 'trésor', 'sagesse'], answer: 0, explanation: 'نُورٌ = lumière (J1 : الْعِلْمُ نُورٌ).' },
      { type: 'qcm', skill: 'vocabulaire', prompt: 'Comment dit-on « la sagesse » ?', choices: ['الْحِكْمَةُ', 'الْحَرَكَةُ', 'الْبَرَكَةُ'], answer: 0, explanation: 'الْحِكْمَةُ = la sagesse ; الْحَرَكَةُ = le mouvement ; الْبَرَكَةُ = la bénédiction.' },
      { type: 'qcm', skill: 'vocabulaire', prompt: 'قَصِيرٌ signifie…', choices: ['court', 'clairvoyant', 'grand', 'beau'], answer: 0, explanation: 'قَصِيرٌ = court, petit de taille. Son contraire : طَوِيلٌ.' },
      { type: 'qcm', skill: 'vocabulaire', prompt: 'Quel mot signifie « trésor » ?', choices: ['كَنْزٌ', 'قَنَاعَةٌ', 'ظَلَامٌ'], answer: 0, explanation: 'كَنْزٌ = trésor (pluriel كُنُوزٌ).' },
      { type: 'qcm', skill: 'vocabulaire', prompt: 'جَهْلٌ est le contraire de…', choices: ['عِلْمٌ', 'نُورٌ', 'صَمْتٌ'], answer: 0, explanation: 'جَهْلٌ (ignorance) ↔ عِلْمٌ (savoir).' },
      { type: 'qcm', skill: 'vocabulaire', prompt: 'ظَفِرَ signifie…', choices: ['il a triomphé', 'il a patienté', 'il a compris'], answer: 0, explanation: 'ظَفِرَ = il a triomphé (J6 : مَنْ صَبَرَ ظَفِرَ).' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Dans الصَّمْتُ حِكْمَةٌ, quel mot est le khabar ?', choices: ['الصَّمْتُ', 'حِكْمَةٌ'], answer: 1, explanation: 'حِكْمَةٌ est l\'information donnée sur le sujet الصَّمْتُ : c\'est le khabar.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Quelle forme est impossible ?', choices: ['الْكِتَابُ', 'كِتَابٌ', 'الْكِتَابٌ'], answer: 2, explanation: 'Jamais ال et le tanwīn sur le même mot.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Traduis : الْبَابُ كَبِيرٌ', choices: ['La porte est grande.', 'La grande porte', 'Une grande porte'], answer: 0, explanation: 'Mubtadaʾ défini + khabar indéfini = phrase nominale.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Complète : الْأَرْضُ ـــــ (La terre est belle.)', choices: ['جَمِيلٌ', 'جَمِيلَةٌ'], answer: 1, explanation: 'أَرْضٌ est féminin sans ة : l\'adjectif khabar prend ة.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Quel mot est féminin bien qu\'il n\'ait pas de ة ?', choices: ['بَيْتٌ', 'يَدٌ', 'كِتَابٌ'], answer: 1, explanation: 'يَدٌ (main) est féminin, comme les parties du corps qui vont par paires.' },
      { type: 'qcm', skill: 'conjugaison', prompt: 'Racine ك ت ب. Comment dit-on « il a écrit » ?', choices: ['كَتَبَ', 'كَتَبَتْ', 'كِتَابٌ'], answer: 0, explanation: 'Forme de base, modèle فَعَلَ : كَتَبَ.' },
      { type: 'qcm', skill: 'conjugaison', prompt: 'Que signifie زَرَعَتْ ?', choices: ['il a semé', 'elle a semé', 'la culture'], answer: 1, explanation: 'ـَتْ = elle.' },
      { type: 'qcm', skill: 'conjugaison', niveau: 'debutant', prompt: 'Quelle est la racine de كِتَابٌ (livre) ?', choices: ['ك ت ب', 'ك ت ا ب', 'ت ب'], answer: 0, explanation: 'Le ا est une lettre ajoutée : la racine reste ك ت ب, comme dans كَتَبَ.' },
      { type: 'saisie', skill: 'vocabulaire', prompt: 'Écris en arabe : « la science, le savoir ».', answers: ['الْعِلْمُ'], harakat: false, explanation: 'الْعِلْمُ, racine ع ل م.' },
      { type: 'saisie', skill: 'grammaire', prompt: 'Mets au féminin, avec les voyelles : كَبِيرٌ (grand).', answers: ['كَبِيرَةٌ'], harakat: true, explanation: 'كَبِيرٌ + ة → كَبِيرَةٌ.' },
      { type: 'saisie', skill: 'conjugaison', prompt: 'Écris « elle a compris », avec les voyelles (verbe فَهِمَ).', answers: ['فَهِمَتْ'], harakat: true, explanation: 'ـَتْ = elle : فَهِمَتْ.' },
    ],
  },
];
