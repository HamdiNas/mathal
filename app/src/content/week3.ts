import type { DayContent } from '../domain/types';

// MODULE 1 — SEMAINE 3 : « Relier les noms : l'annexion »
// G5 l'annexion (iḍāfa) · rappels G4 prépositions et génitif · C1 le passé

export const week3: DayContent[] = [
  // ───────────────────────────── JOUR 15 ─────────────────────────────
  {
    kind: 'lecon',
    day: 15,
    week: 3,
    module: 1,
    title: 'La patience est la clé de la délivrance',
    proverb: {
      ar: 'الصَّبْرُ مِفْتَاحُ الْفَرَجِ',
      literal: 'La patience (est) la clé de la délivrance.',
      meaning:
        "Celui qui supporte une épreuve sans perdre espoir finit par en voir l'issue. On le dit pour consoler ou encourager quelqu'un qui traverse une période difficile.",
      equivalentFr: 'Proche de : « Après la pluie, le beau temps. »',
      source:
        "Proverbe parmi les plus cités du monde arabe. On l'entend parfois présenté comme une parole du Prophète, mais cette attribution n'est pas établie : c'est un proverbe.",
      kind: 'proverbe',
    },
    tokens: [
      { ar: 'الصَّبْرُ', fr: 'la patience', role: 'mubtadaʾ — défini (ال) — nominatif ـُ (famille de صَبَرَ, vu au J6)' },
      { ar: 'مِفْتَاحُ', fr: 'la clé', role: 'khabar ET muḍāf (1ᵉʳ terme de l\'annexion) — ni ال ni tanwīn — nominatif ـُ', vocab: 'w3-miftah' },
      { ar: 'الْفَرَجِ', fr: 'de la délivrance', role: 'muḍāf ilayh (2ᵉ terme de l\'annexion) — génitif ـِ', vocab: 'w3-faraj' },
    ],
    vocabulary: [
      {
        id: 'w3-miftah', ar: 'مِفْتَاح', fr: 'clé', type: 'nom', root: 'ف ت ح', gender: 'm', plural: 'مَفَاتِيح',
        note: 'Le schème مِفْعَال désigne souvent un instrument : مِفْتَاحٌ, c\'est « ce qui sert à ouvrir ».',
        family: [
          { ar: 'فَتَحَ', fr: 'il a ouvert' },
          { ar: 'مَفْتُوحٌ', fr: 'ouvert' },
          { ar: 'الْفَاتِحَةُ', fr: "l'Ouvrante (1ʳᵉ sourate du Coran)" },
        ],
      },
      {
        id: 'w3-faraj', ar: 'فَرَج', fr: 'délivrance, soulagement (après une épreuve), issue heureuse', type: 'nom', root: 'ف ر ج', gender: 'm',
        family: [
          { ar: 'فَرَّجَ', fr: 'il a dissipé (un souci, une peine)' },
          { ar: 'اِنْفِرَاجٌ', fr: 'détente, dénouement (d\'une crise)' },
        ],
      },
    ],
    focus: {
      ruleId: 'G5',
      isNew: true,
      intro: [
        "Le khabar de ce proverbe n'est pas un seul mot mais **deux noms collés** : مِفْتَاحُ الْفَرَجِ, « la clé de la délivrance ». Aucun mot pour traduire « de » : c'est l'ordre des mots qui crée le lien.",
        'Regarde مِفْتَاحُ : ni ال, ni tanwīn, une simple ـُ. Et الْفَرَجِ se termine par ـِ, la voyelle du génitif, comme après une préposition. Voici l\'**annexion** (iḍāfa).',
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Dans مِفْتَاحُ الْفَرَجِ, quel mot est le muḍāf (le 1ᵉʳ terme) ?',
        choices: ['مِفْتَاحُ', 'الْفَرَجِ'],
        answer: 0,
        explanation: 'Le muḍāf est la chose précisée, « la clé ». Il vient en premier, sans ال ni tanwīn. الْفَرَجِ est le muḍāf ilayh, le complément.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi الْفَرَجِ se termine-t-il par ـِ ?',
        choices: ["C'est le muḍāf ilayh : il est toujours au génitif", 'Parce qu\'il est féminin', "Parce qu'il est le mubtadaʾ"],
        answer: 0,
        explanation: 'Le 2ᵉ terme d\'une annexion (muḍāf ilayh) est toujours au génitif, quelle que soit la fonction de l\'ensemble dans la phrase. فَرَجٌ est d\'ailleurs masculin.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Quelle forme est correcte pour « la clé de la maison » ?',
        choices: ['مِفْتَاحُ الْبَيْتِ', 'الْمِفْتَاحُ الْبَيْتِ', 'مِفْتَاحٌ الْبَيْتِ', 'مِفْتَاحُ الْبَيْتُ'],
        answer: 0,
        explanation: 'Le muḍāf (مِفْتَاحُ) n\'a ni ال ni tanwīn ; le muḍāf ilayh (الْبَيْتِ) est au génitif ـِ. Les autres formes enfreignent l\'une de ces deux règles.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Quelle est la fonction de l\'annexion مِفْتَاحُ الْفَرَجِ dans le proverbe ?',
        choices: ['khabar', 'mubtadaʾ', 'complément après une préposition'],
        answer: 0,
        explanation: 'الصَّبْرُ est le mubtadaʾ ; مِفْتَاحُ الْفَرَجِ est ce qu\'on en dit, le khabar. C\'est pourquoi مِفْتَاحُ est au nominatif ـُ.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'مِفْتَاحٌ vient de la racine ف ت ح. Que signifie فَتَحَ ?',
        choices: ['il a ouvert', 'il a fermé', 'il a trouvé'],
        answer: 0,
        explanation: 'فَتَحَ = il a ouvert. Le مِفْتَاحٌ est l\'instrument qui sert à ouvrir ; ce qui est ouvert est مَفْتُوحٌ.',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Écris « la clé de la porte » (porte = بَابٌ).',
        answers: ['مِفْتَاحُ الْبَابِ', 'مِفْتَاحَ الْبَابِ', 'مِفْتَاحِ الْبَابِ'],
        harakat: true,
        hint: 'Le 1ᵉʳ terme perd ال et le tanwīn ; le 2ᵉ se met au génitif.',
        explanation: 'مِفْتَاحُ الْبَابِ : le muḍāf sans ال ni tanwīn, le muḍāf ilayh au génitif ـِ. Sans phrase autour, la voyelle finale de مِفْتَاح peut varier selon sa fonction ; celle de الْبَابِ, jamais.',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris le mot arabe qui signifie « clé ».',
        answers: ['مِفْتَاحٌ', 'الْمِفْتَاحُ'],
        harakat: false,
        explanation: 'مِفْتَاحٌ, de la racine ف ت ح (ouvrir). Pluriel : مَفَاتِيحُ.',
      },
    ],
    culture:
      'Le فَرَجٌ a même donné un genre littéraire : au Xᵉ siècle, le juge al-Tanūkhī a réuni dans الْفَرَجُ بَعْدَ الشِّدَّةِ (« La délivrance après l\'épreuve ») des centaines d\'anecdotes où une situation désespérée finit bien. Remarque que ce titre contient lui aussi une annexion : بَعْدَ الشِّدَّةِ.',
    takeaway:
      'Pour dire « le X de Y », on colle deux noms : le 1ᵉʳ (muḍāf) sans ال ni tanwīn, le 2ᵉ (muḍāf ilayh) au génitif : مِفْتَاحُ الْفَرَجِ.',
  },

  // ───────────────────────────── JOUR 16 ─────────────────────────────
  {
    kind: 'lecon',
    day: 16,
    week: 3,
    module: 1,
    title: 'La porte du menuisier est branlante',
    proverb: {
      ar: 'بَابُ النَّجَّارِ مُخَلَّعٌ',
      literal: 'La porte du menuisier (est) disloquée.',
      meaning:
        "Le menuisier passe ses journées à réparer les portes des autres et néglige la sienne. Se dit de quelqu'un qui met son savoir-faire au service de tous, sauf de lui-même et des siens.",
      equivalentFr: 'Les cordonniers sont les plus mal chaussés.',
      source: 'Proverbe populaire répandu dans tout le monde arabe.',
      kind: 'proverbe',
    },
    tokens: [
      { ar: 'بَابُ', fr: 'la porte', role: 'mubtadaʾ ET muḍāf — ni ال ni tanwīn, mais défini — nominatif ـُ', vocab: 'w3-bab' },
      { ar: 'النَّجَّارِ', fr: 'du menuisier', role: 'muḍāf ilayh — défini (ال) — génitif ـِ', vocab: 'w3-najjar' },
      { ar: 'مُخَلَّعٌ', fr: 'disloquée, branlante', role: 'khabar — adjectif au masculin, accordé avec بَابُ — nominatif indéfini ـٌ', vocab: 'w3-mukhallaa' },
    ],
    vocabulary: [
      {
        id: 'w3-bab', ar: 'بَاب', fr: 'porte ; chapitre (d\'un livre)', type: 'nom', root: 'ب و ب', gender: 'm', plural: 'أَبْوَاب',
        note: 'Le ا du milieu cache un و de la racine : il réapparaît au pluriel, أَبْوَابٌ.',
        family: [{ ar: 'بَوَّابٌ', fr: 'portier, concierge' }],
      },
      {
        id: 'w3-najjar', ar: 'نَجَّار', fr: 'menuisier, charpentier', type: 'nom', root: 'ن ج ر', gender: 'm', plural: 'نَجَّارُون',
        note: 'Le schème فَعَّال (2ᵉ consonne doublée, puis ā long) désigne souvent un métier : خَبَّازٌ boulanger, حَدَّادٌ forgeron.',
        family: [{ ar: 'نِجَارَةٌ', fr: 'menuiserie (le métier)' }],
      },
      {
        id: 'w3-mukhallaa', ar: 'مُخَلَّع', fr: 'disloqué, branlant, dont les planches se disjoignent', type: 'adjectif', root: 'خ ل ع',
        note: 'Forme de participe (module 7), de la racine خ ل ع qui exprime l\'idée d\'arracher, d\'ôter.',
        family: [{ ar: 'خَلَعَ', fr: 'il a ôté (un vêtement), il a arraché' }],
      },
    ],
    focus: {
      ruleId: 'G5',
      isNew: false,
      intro: [
        'Cette fois, l\'annexion est le **mubtadaʾ** : بَابُ النَّجَّارِ. Et بَابُ n\'a ni ال ni tanwīn… pourtant on traduit « **la** porte du menuisier », pas « une porte ».',
        'C\'est le muḍāf ilayh qui décide : comme النَّجَّارِ est défini, toute l\'annexion l\'est. Elle peut donc servir de mubtadaʾ, et le khabar مُخَلَّعٌ reste indéfini, comme d\'habitude.',
      ],
      sections: [
        {
          heading: 'Défini ou indéfini ? Le 2ᵉ terme décide',
          body: ['Le muḍāf ne porte jamais ال. Il devient défini si le muḍāf ilayh est défini, et reste indéfini sinon :'],
          examples: [
            { ar: 'بَابُ الْبَيْتِ', fr: 'la porte de la maison', note: '2ᵉ terme défini → toute l\'annexion est définie.' },
            { ar: 'بَابُ بَيْتٍ', fr: 'une porte de maison', note: '2ᵉ terme indéfini (génitif ـٍ) → l\'annexion est indéfinie.' },
          ],
        },
        {
          heading: 'Annexion ou adjectif ?',
          body: ['Ne confonds pas deux groupes de deux mots qui se ressemblent :'],
          examples: [
            { ar: 'الْبَابُ الْكَبِيرُ', fr: 'la grande porte', note: 'naʿt : les deux mots ont ال et le même cas.' },
            { ar: 'بَابُ النَّجَّارِ', fr: 'la porte du menuisier', note: 'annexion : 1ᵉʳ terme sans ال, 2ᵉ terme au génitif.' },
          ],
        },
        {
          heading: 'Le piège à éviter',
          body: [
            'On n\'écrit **jamais** الْبَابُ النَّجَّارِ ni بَابٌ النَّجَّارِ : le muḍāf perd à la fois l\'article et le tanwīn.',
            'Et le khabar s\'accorde avec le **muḍāf**, le vrai sujet, pas avec le mot qui le complète :',
          ],
          examples: [
            { ar: 'بَابُ الْمَدْرَسَةِ كَبِيرٌ', fr: "La porte de l'école est grande.", note: 'كَبِيرٌ s\'accorde avec بَابُ (masc.), pas avec الْمَدْرَسَةِ (fém.).' },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Comment traduire بَابُ النَّجَّارِ ?',
        choices: ['la porte du menuisier', 'une porte de menuisier', 'le menuisier de la porte'],
        answer: 0,
        explanation: 'Le muḍāf (بَابُ) vient en premier : « la porte ». Comme النَّجَّارِ est défini, toute l\'annexion est définie : « la porte du menuisier ».',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Quelle forme est correcte ?',
        choices: ['بَابُ النَّجَّارِ', 'الْبَابُ النَّجَّارِ', 'بَابٌ النَّجَّارِ', 'بَابُ النَّجَّارُ'],
        answer: 0,
        explanation: 'Le muḍāf n\'a ni ال (الْبَابُ) ni tanwīn (بَابٌ), et le muḍāf ilayh est au génitif (النَّجَّارِ, pas النَّجَّارُ).',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: "Complète : بَابُ الْمَدْرَسَةِ ـــــ (La porte de l'école est grande.)",
        choices: ['كَبِيرٌ', 'كَبِيرَةٌ'],
        answer: 0,
        explanation: 'Ce qui est grand, c\'est la porte : le khabar s\'accorde avec بَابُ, masculin. Le féminin de الْمَدْرَسَةِ ne compte pas ici.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Que signifie الْبَابُ الْكَبِيرُ ?',
        choices: ['la grande porte', 'la porte du grand', 'La porte est grande.'],
        answer: 0,
        explanation: 'Les deux mots ont ال et le même cas : c\'est un nom suivi de son adjectif (naʿt), pas une annexion. « La porte du grand » se dirait بَابُ الْكَبِيرِ.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'نَجَّارٌ désigne…',
        choices: ['un menuisier', 'un forgeron', 'un portier'],
        answer: 0,
        explanation: 'نَجَّارٌ = menuisier. Le forgeron se dit حَدَّادٌ, le portier بَوَّابٌ : même schème فَعَّال, celui des métiers.',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Écris le mubtadaʾ du proverbe : « la porte du menuisier ».',
        answers: ['بَابُ النَّجَّارِ'],
        harakat: true,
        hint: 'Mubtadaʾ → nominatif pour le 1ᵉʳ terme ; le 2ᵉ reste au génitif.',
        explanation: 'بَابُ : mubtadaʾ, donc nominatif ـُ, sans ال ni tanwīn. النَّجَّارِ : muḍāf ilayh, donc génitif ـِ.',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris le pluriel de بَابٌ (des portes).',
        answers: ['أَبْوَابٌ'],
        harakat: false,
        explanation: 'بَابٌ → أَبْوَابٌ : le و de la racine ب و ب réapparaît au pluriel.',
      },
    ],
    culture:
      'بَابٌ signifie aussi « chapitre ». Les grands recueils de hadiths et les traités de grammaire anciens sont divisés en أَبْوَابٌ, souvent nommés par une annexion : بَابُ الصَّبْرِ « le chapitre de la patience ».',
    takeaway:
      'Le muḍāf n\'a jamais ال, mais il est défini si le muḍāf ilayh l\'est : بَابُ النَّجَّارِ = « la porte du menuisier ». Un khabar adjectif s\'accorde avec le muḍāf.',
  },

  // ───────────────────────────── JOUR 17 ─────────────────────────────
  {
    kind: 'lecon',
    day: 17,
    week: 3,
    module: 1,
    title: 'La purification est la moitié de la foi',
    proverb: {
      ar: 'الطُّهُورُ شَطْرُ الْإِيمَانِ',
      literal: 'La purification (est) la moitié de la foi.',
      meaning:
        'La purification, et en particulier les ablutions qui précèdent la prière, occupe une place considérable dans la foi : le hadith la compare à sa moitié. On le cite pour souligner l\'importance de la pureté et de la propreté.',
      source:
        'Hadith rapporté par Muslim (Ṣaḥīḥ, n° 223), d\'après Abū Mālik al-Ashʿarī. C\'est le début d\'un hadith plus long, qui continue : وَالْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ « et la louange à Dieu remplit la balance »…',
      kind: 'hadith',
    },
    tokens: [
      { ar: 'الطُّهُورُ', fr: 'la purification', role: 'mubtadaʾ — défini (ال devant la lettre solaire ط) — nominatif ـُ', vocab: 'w3-tuhur' },
      { ar: 'شَطْرُ', fr: 'la moitié', role: 'khabar ET muḍāf — ni ال ni tanwīn — nominatif ـُ', vocab: 'w3-shatr' },
      { ar: 'الْإِيمَانِ', fr: 'de la foi', role: 'muḍāf ilayh — génitif ـِ (mot vu en semaine 2)' },
    ],
    vocabulary: [
      {
        id: 'w3-tuhur', ar: 'طُهُور', fr: 'purification (ablutions, purification rituelle)', type: 'nom', root: 'ط ه ر', gender: 'm',
        note: 'Avec une fatḥa, طَهُورٌ désigne l\'eau qui sert à se purifier. Les voyelles changent tout !',
        family: [
          { ar: 'طَاهِرٌ', fr: 'pur' },
          { ar: 'طَهَارَةٌ', fr: 'pureté, propreté rituelle' },
          { ar: 'تَطَهَّرَ', fr: "il s'est purifié" },
        ],
      },
      {
        id: 'w3-shatr', ar: 'شَطْر', fr: 'moitié ; partie', type: 'nom', root: 'ش ط ر', gender: 'm',
        note: 'Synonyme courant : نِصْفٌ. En poésie, شَطْرٌ désigne chacune des deux moitiés d\'un vers (l\'hémistiche).',
      },
    ],
    focus: {
      ruleId: 'G5',
      isNew: false,
      intro: [
        'Même structure qu\'au jour 15 : un mubtadaʾ (الطُّهُورُ) suivi d\'un khabar en annexion (شَطْرُ الْإِيمَانِ).',
        'Regarde les terminaisons : شَطْرُ porte ـُ parce qu\'il est khabar (nominatif) ; الْإِيمَانِ porte ـِ parce qu\'il est muḍāf ilayh (génitif). **Deux mots collés, deux cas différents** : chacun suit sa propre logique.',
      ],
      sections: [
        {
          heading: 'Le muḍāf change de cas, le muḍāf ilayh jamais',
          body: [
            'Le muḍāf prend le cas de sa **fonction** dans la phrase. Le muḍāf ilayh, lui, reste au génitif quoi qu\'il arrive :',
          ],
          examples: [
            { ar: 'الصَّبْرُ مِفْتَاحُ الْفَرَجِ', fr: 'La patience est la clé de la délivrance.', note: 'مِفْتَاحُ est khabar → nominatif.' },
            { ar: 'بَابُ النَّجَّارِ مُخَلَّعٌ', fr: 'La porte du menuisier est branlante.', note: 'بَابُ est mubtadaʾ → nominatif.' },
            { ar: 'فِي بَيْتِ النَّجَّارِ', fr: 'dans la maison du menuisier', note: 'بَيْتِ suit فِي → génitif. Et النَّجَّارِ reste au génitif.' },
          ],
        },
        {
          heading: 'Quand le 2ᵉ terme est indéfini',
          body: ['Le muḍāf ilayh peut être indéfini : il prend alors le tanwīn du génitif ـٍ, et toute l\'annexion devient indéfinie.'],
          examples: [
            { ar: 'مِفْتَاحُ بَيْتٍ', fr: 'une clé de maison' },
            { ar: 'شَطْرُ يَوْمٍ', fr: 'une demi-journée (litt. « une moitié de jour »)' },
          ],
        },
        {
          heading: 'Lire une annexion en 3 temps',
          body: [
            '1. Repère un nom **sans ال ni tanwīn**, suivi d\'un nom au **génitif** → c\'est une annexion.',
            '2. Traduis « le 1ᵉʳ **de** le 2ᵉ » : شَطْرُ الْإِيمَانِ → « la moitié de la foi ».',
            '3. Cherche la fonction du 1ᵉʳ terme dans la phrase : c\'est elle qui donne sa voyelle finale.',
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Dans الطُّهُورُ شَطْرُ الْإِيمَانِ, quel mot est au génitif ?',
        choices: ['الْإِيمَانِ', 'شَطْرُ', 'الطُّهُورُ'],
        answer: 0,
        explanation: 'الْإِيمَانِ est le muḍāf ilayh : génitif ـِ. Les deux autres mots sont au nominatif ـُ (mubtadaʾ et khabar).',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi شَطْرُ porte-t-il une ḍamma ?',
        choices: ["Parce qu'il est khabar : nominatif", "Parce qu'il est muḍāf ilayh", "Parce qu'il suit une préposition"],
        answer: 0,
        explanation: 'Le muḍāf prend le cas de sa fonction. شَطْرُ est le khabar de الطُّهُورُ : il est donc au nominatif.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Comment dit-on « une clé de maison » ?',
        choices: ['مِفْتَاحُ بَيْتٍ', 'مِفْتَاحٌ بَيْتٍ', 'الْمِفْتَاحُ بَيْتٍ'],
        answer: 0,
        explanation: 'Le muḍāf reste sans ال ni tanwīn, même quand l\'annexion est indéfinie. C\'est le muḍāf ilayh بَيْتٍ qui porte le tanwīn.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Dans le hadith, شَطْرٌ signifie…',
        choices: ['la moitié', 'la purification', 'la foi', 'la clé'],
        answer: 0,
        explanation: 'شَطْرٌ = moitié, partie. Son synonyme le plus courant est نِصْفٌ.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Quel mot appartient à la même famille que الطُّهُورُ ?',
        choices: ['طَاهِرٌ', 'طَيِّبٌ', 'ظَهْرٌ'],
        answer: 0,
        explanation: 'طُهُورٌ et طَاهِرٌ partagent la racine ط ه ر. طَيِّبٌ vient de ط ي ب ; ظَهْرٌ commence par ظ, une autre lettre.',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Écris le khabar du hadith : « la moitié de la foi ».',
        answers: ['شَطْرُ الْإِيمَانِ'],
        harakat: true,
        hint: 'Khabar → nominatif pour le 1ᵉʳ terme ; génitif pour le 2ᵉ.',
        explanation: 'شَطْرُ : khabar, nominatif ـُ, sans ال ni tanwīn. الْإِيمَانِ : muḍāf ilayh, génitif ـِ.',
      },
    ],
    culture:
      'On entend souvent النَّظَافَةُ مِنَ الْإِيمَانِ « la propreté fait partie de la foi ». Cette formule populaire ne figure pas sous cette forme dans les recueils de hadiths authentiques ; le texte authentique sur ce thème est celui du jour, rapporté par Muslim.',
    takeaway:
      'Dans une annexion, le muḍāf prend le cas de sa fonction (ici khabar → nominatif) ; le muḍāf ilayh reste toujours au génitif : شَطْرُ الْإِيمَانِ.',
  },

  // ───────────────────────────── JOUR 18 ─────────────────────────────
  {
    kind: 'lecon',
    day: 18,
    week: 3,
    module: 1,
    title: 'Qui suit le chemin arrive',
    proverb: {
      ar: 'مَنْ سَارَ عَلَى الدَّرْبِ وَصَلَ',
      literal: 'Qui a marché sur le chemin est arrivé.',
      meaning:
        'Celui qui avance avec régularité sur la bonne voie finit par atteindre son but. On le dit pour encourager la persévérance, pas à pas.',
      source: 'Proverbe très répandu, de la même famille que مَنْ جَدَّ وَجَدَ « qui s\'efforce trouve ».',
      kind: 'proverbe',
    },
    tokens: [
      { ar: 'مَنْ', fr: 'qui, quiconque', role: 'pronom : « celui qui » (vu au J6)' },
      { ar: 'سَارَ', fr: 'a marché', role: 'verbe au passé — 3ᵉ pers. masc. sing. — verbe « concave »', vocab: 'w3-sara' },
      { ar: 'عَلَى', fr: 'sur', role: 'ḥarf jarr (préposition)' },
      { ar: 'الدَّرْبِ', fr: 'le chemin', role: 'nom au génitif ـِ après عَلَى', vocab: 'w3-darb' },
      { ar: 'وَصَلَ', fr: 'est arrivé', role: 'verbe au passé — 3ᵉ pers. masc. sing.', vocab: 'w3-wasala' },
    ],
    vocabulary: [
      {
        id: 'w3-sara', ar: 'سَارَ', fr: 'marcher, aller, avancer ; voyager', type: 'verbe', root: 'س ي ر', present: 'يَسِيرُ',
        note: 'Verbe « concave » : la lettre du milieu de sa racine (ي) est faible et devient ا au passé « il ». Aux autres personnes, elle change : سِرْتُ « j\'ai marché ». Ces verbes ont leur module (module 5).',
        family: [
          { ar: 'سَيْرٌ', fr: 'marche, circulation' },
          { ar: 'مَسِيرَةٌ', fr: 'marche, parcours' },
          { ar: 'سَيَّارَةٌ', fr: 'voiture' },
        ],
      },
      {
        id: 'w3-darb', ar: 'دَرْب', fr: 'chemin, sentier', type: 'nom', root: 'د ر ب', gender: 'm', plural: 'دُرُوب',
        note: 'Synonymes : طَرِيقٌ, سَبِيلٌ.',
      },
      {
        id: 'w3-wasala', ar: 'وَصَلَ', fr: 'arriver ; parvenir (وَصَلَ إِلَى : arriver à)', type: 'verbe', root: 'و ص ل', present: 'يَصِلُ',
        note: 'Au présent, le و initial disparaît : يَصِلُ (module 5). Au passé, en revanche, il se conjugue comme un verbe régulier.',
        family: [
          { ar: 'وُصُولٌ', fr: 'arrivée' },
          { ar: 'صِلَةٌ', fr: 'lien, relation' },
          { ar: 'مُوَاصَلَاتٌ', fr: 'transports, communications' },
        ],
      },
    ],
    focus: {
      ruleId: 'C1',
      isNew: false,
      intro: [
        'Comme مَنْ صَبَرَ ظَفِرَ (J6) et مَنْ جَدَّ وَجَدَ (semaine 2), ce proverbe suit le modèle « مَنْ + passé, passé » : quiconque fait ceci obtient cela.',
        'Entre les deux verbes, un groupe préposition + nom : عَلَى الدَّرْبِ, avec الدَّرْبِ au génitif (G4).',
        'وَصَلَ est régulier au passé : il se conjugue exactement comme كَتَبَ. سَارَ, lui, cache une surprise.',
      ],
      sections: [
        {
          heading: 'وَصَلَ au passé',
          body: ['وَصَلَ suit le modèle فَعَلَ et prend les terminaisons que tu connais :'],
          table: [
            ['Pronom', 'Passé', 'Traduction'],
            ['أَنَا', 'وَصَلْتُ', 'je suis arrivé(e)'],
            ['أَنْتَ', 'وَصَلْتَ', 'tu es arrivé'],
            ['أَنْتِ', 'وَصَلْتِ', 'tu es arrivée'],
            ['هُوَ', 'وَصَلَ', 'il est arrivé'],
            ['هِيَ', 'وَصَلَتْ', 'elle est arrivée'],
            ['نَحْنُ', 'وَصَلْنَا', 'nous sommes arrivé(e)s'],
            ['أَنْتُمْ', 'وَصَلْتُمْ', 'vous êtes arrivés'],
            ['أَنْتُنَّ', 'وَصَلْتُنَّ', 'vous êtes arrivées'],
            ['هُمْ', 'وَصَلُوا', 'ils sont arrivés'],
            ['هُنَّ', 'وَصَلْنَ', 'elles sont arrivées'],
          ],
        },
        {
          heading: 'سَارَ, un verbe « concave »',
          body: [
            'Dans سَارَ, le ا du milieu n\'est pas une vraie lettre de la racine : il remplace un ي (racine س ي ر). On appelle ces verbes **concaves** (أَجْوَفُ, « creux »), car leur lettre du milieu est faible.',
            'Avec « il, elle, ils », le ا reste : سَارَ, سَارَتْ, سَارُوا. Mais devant une terminaison qui commence par une consonne, il disparaît et la 1ʳᵉ lettre prend une autre voyelle (voir les exemples ci-dessous).',
            'Pas d\'inquiétude : ces verbes auront leur module (module 5). Pour l\'instant, sache seulement les reconnaître.',
          ],
          examples: [
            { ar: 'سَارَ', fr: 'il a marché' },
            { ar: 'سِرْتُ', fr: "j'ai marché", note: 'le ا a disparu' },
            { ar: 'سِرْنَا', fr: 'nous avons marché' },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Comment dit-on « elle est arrivée » ?',
        choices: ['وَصَلَتْ', 'وَصَلْتُ', 'وَصَلُوا'],
        answer: 0,
        explanation: 'Pour « elle », on ajoute ـَتْ : وَصَلَتْ. وَصَلْتُ = je suis arrivé ; وَصَلُوا = ils sont arrivés.',
      },
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'وَصَلْنَا signifie…',
        choices: ['nous sommes arrivés', 'elles sont arrivées', 'vous êtes arrivés'],
        answer: 0,
        explanation: 'ـْنَا = nous. Attention à وَصَلْنَ (sans ا final) = elles sont arrivées ; « vous » se dit وَصَلْتُمْ.',
      },
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Quelle est la racine de سَارَ ?',
        choices: ['س ي ر', 'س ا ر', 'س ر'],
        answer: 0,
        explanation: 'Le ا de سَارَ remplace un ي : la racine est س ي ر, comme dans سَيْرٌ (marche) ou سَيَّارَةٌ (voiture).',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi الدَّرْبِ se termine-t-il par ـِ ?',
        choices: ['Il suit la préposition عَلَى : génitif', "C'est le muḍāf ilayh d'une annexion", "Il est le fāʿil de سَارَ"],
        answer: 0,
        explanation: 'Ici, pas d\'annexion : c\'est la préposition عَلَى qui met الدَّرْبِ au génitif (G4).',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'دَرْبٌ signifie…',
        choices: ['chemin', 'porte', 'voyage', 'clé'],
        answer: 0,
        explanation: 'دَرْبٌ = chemin, sentier (pluriel دُرُوبٌ). Synonymes : طَرِيقٌ, سَبِيلٌ.',
      },
      {
        type: 'saisie', skill: 'conjugaison',
        prompt: 'Conjugue وَصَلَ au passé : « ils sont arrivés ».',
        answers: ['وَصَلُوا'],
        harakat: true,
        hint: 'Comme كَتَبُوا, avec le ا final muet.',
        explanation: 'وَصَلُوا : terminaison ـُوا de « ils », avec l\'alif de protection qui ne se prononce pas.',
      },
      {
        type: 'saisie', skill: 'conjugaison',
        prompt: 'Conjugue وَصَلَ au passé : « je suis arrivé ».',
        answers: ['وَصَلْتُ'],
        harakat: true,
        explanation: 'وَصَلْتُ : la dernière lettre de la racine (ل) prend un sukūn devant la terminaison ـتُ de « je ».',
      },
    ],
    culture:
      'سَيَّارَةٌ (voiture) est bien plus ancien que l\'automobile : dans le Coran (sourate Yūsuf), le mot désigne une caravane de voyageurs, ceux qui « vont » ensemble. On l\'a repris à l\'époque moderne pour la voiture.',
    takeaway:
      'وَصَلَ se conjugue au passé comme كَتَبَ : وَصَلْتُ، وَصَلَتْ، وَصَلُوا… سَارَ est un verbe concave : son ا disparaît devant une terminaison en consonne (سِرْتُ).',
  },

  // ───────────────────────────── JOUR 19 ─────────────────────────────
  {
    kind: 'lecon',
    day: 19,
    week: 3,
    module: 1,
    title: 'Ta langue est ton cheval',
    proverb: {
      ar: 'لِسَانُكَ حِصَانُكَ',
      literal: 'Ta langue (est) ton cheval.',
      meaning:
        'Ta langue est comme un cheval : bien tenue, elle te porte ; laissée libre, elle t\'emballe et te jette à terre. Un appel à surveiller ses paroles.',
      equivalentFr: 'Proche de : « Il faut tourner sept fois sa langue dans sa bouche avant de parler. »',
      source:
        'Proverbe populaire. Sa version longue : لِسَانُكَ حِصَانُكَ، إِنْ صُنْتَهُ صَانَكَ، وَإِنْ خُنْتَهُ خَانَكَ « Ta langue est ton cheval : si tu le préserves, il te préserve ; si tu le trahis, il te trahit. »',
      kind: 'proverbe',
    },
    tokens: [
      { ar: 'لِسَانُكَ', fr: 'ta langue', role: 'mubtadaʾ — annexion : لِسَانُ (muḍāf, nominatif ـُ) + ـكَ (pronom suffixe « toi »)', vocab: 'w3-lisan' },
      { ar: 'حِصَانُكَ', fr: 'ton cheval', role: 'khabar — même structure : حِصَانُ (nominatif ـُ) + ـكَ', vocab: 'w3-hisan' },
    ],
    vocabulary: [
      {
        id: 'w3-lisan', ar: 'لِسَان', fr: 'langue (l\'organe) ; langue, langage', type: 'nom', root: 'ل س ن', gender: 'm', plural: 'أَلْسِنَة',
        note: 'Désigne aussi une langue parlée : لِسَانٌ عَرَبِيٌّ « une langue arabe » (expression coranique). Le célèbre dictionnaire d\'Ibn Manẓūr s\'intitule لِسَانُ الْعَرَبِ, « la langue des Arabes » : une annexion !',
      },
      {
        id: 'w3-hisan', ar: 'حِصَان', fr: 'cheval', type: 'nom', root: 'ح ص ن', gender: 'm', plural: 'أَحْصِنَة',
        family: [{ ar: 'حِصْنٌ', fr: 'forteresse' }],
      },
      {
        id: 'w3-ka', ar: 'ـكَ', fr: 'ton, ta, tes (à un homme) ; te, toi', type: 'pronom',
        note: 'Pronom suffixe : il se colle à la fin du mot. Pour une femme : ـكِ.',
      },
    ],
    focus: {
      ruleId: 'G5',
      isNew: false,
      intro: [
        'Deux mots, deux annexions ! Dans لِسَانُكَ, le 1ᵉʳ terme est لِسَانُ (« la langue ») et le 2ᵉ est ـكَ (« toi ») : un **pronom suffixe** collé au nom. « La langue de toi », c\'est-à-dire « ta langue ».',
        'Les règles de l\'annexion s\'appliquent : لِسَانُ n\'a ni ال ni tanwīn, et il est défini grâce au pronom. Mubtadaʾ et khabar sont au nominatif : on voit la ـُ juste avant le suffixe.',
      ],
      sections: [
        {
          heading: 'Les pronoms suffixes du singulier',
          body: ['Ils se collent au nom comme un 2ᵉ terme d\'annexion. Exemple avec بَيْتٌ (maison), au nominatif :'],
          table: [
            ['Suffixe', 'Sens', 'Exemple', 'Traduction'],
            ['ـِي', 'mon, ma', 'بَيْتِي', 'ma maison'],
            ['ـكَ', 'ton, ta (à un homme)', 'بَيْتُكَ', 'ta maison'],
            ['ـكِ', 'ton, ta (à une femme)', 'بَيْتُكِ', 'ta maison'],
            ['ـهُ', 'son, sa (à lui)', 'بَيْتُهُ', 'sa maison (à lui)'],
            ['ـهَا', 'son, sa (à elle)', 'بَيْتُهَا', 'sa maison (à elle)'],
          ],
        },
        {
          heading: 'Trois remarques',
          body: [
            '• Un nom suivi d\'un pronom suffixe est **défini** : jamais d\'ال ni de tanwīn. الْبَيْتُكَ et بَيْتٌكَ sont impossibles.',
            '• Le nom garde sa voyelle de cas devant le suffixe (بَيْتُكَ), sauf devant ـِي, qui l\'absorbe : بَيْتِي.',
            '• Après une kasra, ـهُ devient ـهِ : فِي بَيْتِهِ.',
          ],
          examples: [
            { ar: 'لِسَانُكِ حِصَانُكِ', fr: 'Ta langue est ton cheval.', note: 'Le proverbe adressé à une femme : ـكِ.' },
            { ar: 'فِي بَيْتِهِ', fr: 'dans sa maison (à lui)', note: 'بَيْتِ au génitif après فِي, donc ـهُ devient ـهِ.' },
            { ar: 'فِي بَيْتِهَا', fr: 'dans sa maison (à elle)', note: 'ـهَا ne change pas.' },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Dans لِسَانُكَ, que représente ـكَ ?',
        choices: ['« toi » (un homme) : ta langue', '« moi » : ma langue', '« lui » : sa langue'],
        answer: 0,
        explanation: 'ـكَ est le pronom suffixe de la 2ᵉ personne du masculin : لِسَانُكَ = « ta langue », quand on parle à un homme.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Comment dit-on « ma langue » ?',
        choices: ['لِسَانِي', 'لِسَانُكَ', 'لِسَانُهُ', 'اللِّسَانِي'],
        answer: 0,
        explanation: 'ـِي = mon, ma. Le nom perd son ال et sa voyelle de cas devant ـِي : لِسَانِي.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Comment adresser le proverbe à une femme ?',
        choices: ['لِسَانُكِ حِصَانُكِ', 'لِسَانُكَ حِصَانُكَ', 'لِسَانُهَا حِصَانُهَا'],
        answer: 0,
        explanation: 'Pour une femme, « ton » se dit ـكِ (avec kasra). لِسَانُهَا حِصَانُهَا signifierait « sa langue est son cheval » (à elle).',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'بَيْتُهَا signifie…',
        choices: ['sa maison (à elle)', 'sa maison (à lui)', 'ta maison'],
        answer: 0,
        explanation: 'ـهَا = son, sa, quand le possesseur est féminin. « Sa maison (à lui) » se dit بَيْتُهُ.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'حِصَانٌ signifie…',
        choices: ['cheval', 'forteresse', 'langue', 'chemin'],
        answer: 0,
        explanation: 'حِصَانٌ = cheval (pluriel أَحْصِنَةٌ). La forteresse se dit حِصْنٌ, de la même racine ح ص ن.',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Écris « son cheval » (à lui), au nominatif.',
        answers: ['حِصَانُهُ'],
        harakat: true,
        hint: 'حِصَانٌ perd son tanwīn, garde sa ḍamma, et reçoit ـهُ.',
        explanation: 'حِصَانُهُ : le nom au nominatif ـُ, sans tanwīn, suivi du pronom suffixe ـهُ « lui ».',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris le mot arabe qui signifie « langue ».',
        answers: ['لِسَانٌ', 'اللِّسَانُ'],
        harakat: false,
        explanation: 'لِسَانٌ : la langue (l\'organe) et aussi la langue parlée. Pluriel : أَلْسِنَةٌ.',
      },
    ],
    culture:
      'La version longue rime et contient des verbes concaves, comme سَارَ hier : صُنْتَهُ vient de صَانَ (préserver), خُنْتَهُ de خَانَ (trahir). Le ـهُ collé à ces verbes est encore un pronom suffixe : il signifie « le », c\'est-à-dire le cheval.',
    takeaway:
      'Un pronom suffixe peut être le 2ᵉ terme d\'une annexion : لِسَانُكَ « ta langue ». Le nom perd ال et tanwīn mais garde sa voyelle de cas : ـِي، ـكَ، ـكِ، ـهُ، ـهَا.',
  },

  // ───────────────────────────── JOUR 20 ─────────────────────────────
  {
    kind: 'lecon',
    day: 20,
    week: 3,
    module: 1,
    title: 'La santé est une couronne',
    proverb: {
      ar: 'الصِّحَّةُ تَاجٌ عَلَى رُؤُوسِ الْأَصِحَّاءِ',
      motCle: 'تَاجٌ',
      literal: 'La santé (est) une couronne sur les têtes des bien-portants.',
      meaning:
        'Les gens en bonne santé portent un bien précieux sans même le voir ; seuls les malades en mesurent la valeur. La version complète le dit : … لَا يَرَاهُ إِلَّا الْمَرْضَى « … que seuls les malades voient ».',
      source: 'Maxime très célèbre dans tout le monde arabe.',
      kind: 'proverbe',
    },
    tokens: [
      { ar: 'الصِّحَّةُ', fr: 'la santé', role: 'mubtadaʾ — défini — féminin (ة) — nominatif ـُ', vocab: 'w3-sihha' },
      { ar: 'تَاجٌ', fr: 'une couronne', role: 'khabar — nom masculin — nominatif indéfini ـٌ', vocab: 'w3-taj' },
      { ar: 'عَلَى', fr: 'sur', role: 'ḥarf jarr (préposition)' },
      { ar: 'رُؤُوسِ', fr: 'les têtes', role: 'génitif ـِ après عَلَى… ET muḍāf : ni ال ni tanwīn', vocab: 'w3-ras' },
      { ar: 'الْأَصِحَّاءِ', fr: 'des bien-portants', role: 'muḍāf ilayh — génitif ـِ', vocab: 'w3-sahih' },
    ],
    vocabulary: [
      {
        id: 'w3-sihha', ar: 'صِحَّة', fr: 'santé', type: 'nom', root: 'ص ح ح', gender: 'f',
        family: [{ ar: 'صَحَّ', fr: 'il a été sain ; il a été exact' }],
      },
      { id: 'w3-taj', ar: 'تَاج', fr: 'couronne', type: 'nom', root: 'ت و ج', gender: 'm', plural: 'تِيجَان' },
      {
        id: 'w3-ras', ar: 'رَأْس', fr: 'tête', type: 'nom', root: 'ر أ س', gender: 'm', plural: 'رُؤُوس',
        family: [
          { ar: 'رَئِيسٌ', fr: 'chef, président' },
          { ar: 'رَئِيسِيٌّ', fr: 'principal' },
        ],
      },
      {
        id: 'w3-sahih', ar: 'صَحِيح', fr: 'bien-portant, en bonne santé ; correct, authentique', type: 'adjectif', root: 'ص ح ح', plural: 'أَصِحَّاء',
        note: 'Au sens de « bien-portant », il a le pluriel أَصِحَّاءُ. Au sens d\'« authentique », tu le retrouves dans صَحِيحُ الْبُخَارِيِّ, le recueil de hadiths d\'al-Bukhārī.',
      },
    ],
    focus: {
      ruleId: 'G5',
      isNew: false,
      intro: [
        'Le khabar تَاجٌ est suivi d\'un groupe préposition + nom : عَلَى رُؤُوسِ… Après عَلَى, رُؤُوسِ se met au génitif, comme tu l\'as appris (G4).',
        'Mais رُؤُوسِ n\'a ni ال ni tanwīn : c\'est aussi le **muḍāf** d\'une annexion, رُؤُوسِ الْأَصِحَّاءِ « les têtes des bien-portants ». Un même mot peut être à la fois **majrūr** après une préposition et muḍāf.',
        'Les deux derniers mots sont donc au génitif, mais pas pour la même raison : رُؤُوسِ à cause de عَلَى, الْأَصِحَّاءِ parce qu\'il est muḍāf ilayh.',
      ],
      sections: [
        {
          heading: 'Préposition + annexion',
          body: ['Schéma très fréquent : préposition → muḍāf (génitif, sans ال) → muḍāf ilayh (génitif).'],
          examples: [
            { ar: 'عَلَى رُؤُوسِ الْأَصِحَّاءِ', fr: 'sur les têtes des bien-portants' },
            { ar: 'فِي بَيْتِ النَّجَّارِ', fr: 'dans la maison du menuisier' },
            { ar: 'مِنْ بَابِ الْبَيْتِ', fr: 'par la porte de la maison' },
          ],
        },
        {
          heading: 'Deux pluriels « brisés »',
          body: [
            'رُؤُوسٌ est le pluriel de رَأْسٌ, et أَصِحَّاءُ celui de صَحِيحٌ. Aucune terminaison ajoutée : c\'est l\'intérieur du mot qui change. Ces **pluriels brisés** sont très nombreux ; ils seront étudiés au module 3. Tu en as déjà croisé : كُنُوزٌ, أَبْوَابٌ.',
          ],
          examples: [
            { ar: 'رَأْسٌ ← رُؤُوسٌ', fr: 'tête → têtes' },
            { ar: 'صَحِيحٌ ← أَصِحَّاءُ', fr: 'bien-portant → bien-portants', note: 'Ce pluriel ne prend jamais de tanwīn : on verra pourquoi plus tard.' },
            { ar: 'بَابٌ ← أَبْوَابٌ', fr: 'porte → portes' },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi رُؤُوسِ est-il au génitif ?',
        choices: ['Il suit la préposition عَلَى', "C'est le muḍāf ilayh", "C'est le mubtadaʾ"],
        answer: 0,
        explanation: 'رُؤُوسِ vient juste après عَلَى : la préposition le met au génitif. Il est lui-même muḍāf, pas muḍāf ilayh.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Et pourquoi الْأَصِحَّاءِ est-il au génitif ?',
        choices: ['C\'est le muḍāf ilayh de رُؤُوسِ', 'Il suit directement عَلَى', "C'est le khabar"],
        answer: 0,
        explanation: 'الْأَصِحَّاءِ complète رُؤُوسِ (« les têtes des bien-portants ») : c\'est le muḍāf ilayh, toujours au génitif.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Comment dit-on « dans la maison du menuisier » ?',
        choices: ['فِي بَيْتِ النَّجَّارِ', 'فِي الْبَيْتِ النَّجَّارِ', 'فِي بَيْتُ النَّجَّارِ', 'فِي بَيْتٍ النَّجَّارِ'],
        answer: 0,
        explanation: 'بَيْتِ : génitif après فِي, sans ال ni tanwīn (muḍāf). النَّجَّارِ : muḍāf ilayh au génitif.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Quel est le singulier de رُؤُوسٌ ?',
        choices: ['رَأْسٌ', 'رَئِيسٌ', 'تَاجٌ'],
        answer: 0,
        explanation: 'رَأْسٌ (tête) → رُؤُوسٌ (têtes). رَئِيسٌ (chef) vient de la même racine, mais c\'est un autre mot.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'تَاجٌ signifie…',
        choices: ['couronne', 'tête', 'santé', 'trésor'],
        answer: 0,
        explanation: 'تَاجٌ = couronne (pluriel تِيجَانٌ).',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Écris « sur la tête du menuisier ».',
        answers: ['عَلَى رَأْسِ النَّجَّارِ'],
        harakat: true,
        hint: 'عَلَى + muḍāf au génitif sans ال + muḍāf ilayh au génitif.',
        explanation: 'عَلَى رَأْسِ النَّجَّارِ : رَأْسِ au génitif après عَلَى, sans ال ni tanwīn car muḍāf ; النَّجَّارِ au génitif car muḍāf ilayh.',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris « la santé ».',
        answers: ['الصِّحَّةُ'],
        harakat: false,
        explanation: 'الصِّحَّةُ : ص est une lettre solaire, le ل de l\'article ne se prononce pas et ص porte une shadda.',
      },
    ],
    culture:
      'صَحِيحٌ signifie aussi « authentique ». Les deux recueils de hadiths les plus réputés sont appelés الصَّحِيحَانِ, « les deux Ṣaḥīḥ » : celui d\'al-Bukhārī et celui de Muslim, d\'où vient le hadith du jour 17.',
    takeaway:
      'Après une préposition, un muḍāf se met au génitif, et son muḍāf ilayh aussi : عَلَى رُؤُوسِ الْأَصِحَّاءِ. Le muḍāf garde sa règle d\'or : ni ال ni tanwīn.',
  },

  // ───────────────────────────── JOUR 21 : BILAN ─────────────────────────────
  {
    kind: 'bilan',
    day: 21,
    week: 3,
    module: 1,
    title: 'Bilan de la semaine 3',
    intro:
      'Une semaine entière pour relier les noms : clés, portes, langues et couronnes ! Vérifions que « le X de Y » n\'a plus de secret pour toi. Chaque réponse est expliquée.',
    exercises: [
      { type: 'qcm', skill: 'vocabulaire', prompt: 'مِفْتَاحٌ signifie…', choices: ['clé', 'porte', 'couronne', 'chemin'], answer: 0, explanation: 'مِفْتَاحٌ = clé (J15 : الصَّبْرُ مِفْتَاحُ الْفَرَجِ).' },
      { type: 'qcm', skill: 'vocabulaire', prompt: 'Quel mot signifie « menuisier » ?', choices: ['نَجَّارٌ', 'حِصَانٌ', 'لِسَانٌ'], answer: 0, explanation: 'نَجَّارٌ = menuisier (J16). حِصَانٌ = cheval ; لِسَانٌ = langue.' },
      { type: 'qcm', skill: 'vocabulaire', prompt: 'Le pluriel de رَأْسٌ est…', choices: ['رُؤُوسٌ', 'أَبْوَابٌ', 'أَصِحَّاءُ'], answer: 0, explanation: 'رَأْسٌ → رُؤُوسٌ, un pluriel brisé. أَبْوَابٌ est le pluriel de بَابٌ, أَصِحَّاءُ celui de صَحِيحٌ.' },
      { type: 'qcm', skill: 'vocabulaire', prompt: 'شَطْرٌ signifie…', choices: ['moitié', 'purification', 'délivrance'], answer: 0, explanation: 'شَطْرٌ = moitié (J17 : الطُّهُورُ شَطْرُ الْإِيمَانِ).' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Dans مِفْتَاحُ الْفَرَجِ, quel mot est le muḍāf ilayh ?', choices: ['الْفَرَجِ', 'مِفْتَاحُ'], answer: 0, explanation: 'Le muḍāf ilayh est le 2ᵉ terme, le complément : الْفَرَجِ, au génitif.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Quelle forme est impossible ?', choices: ['الْبَابُ النَّجَّارِ', 'بَابُ النَّجَّارِ', 'الْبَابُ الْكَبِيرُ'], answer: 0, explanation: 'Le muḍāf ne prend jamais ال. الْبَابُ الْكَبِيرُ est correct : c\'est un nom suivi de son adjectif (naʿt).' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Traduis : بَابُ الْبَيْتِ', choices: ['la porte de la maison', 'une porte de maison', 'la maison de la porte'], answer: 0, explanation: 'Le 2ᵉ terme est défini, donc toute l\'annexion l\'est : « la porte de la maison ».' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Traduis : بَابُ بَيْتٍ', choices: ['une porte de maison', 'la porte de la maison', 'La porte est une maison.'], answer: 0, explanation: 'Le 2ᵉ terme est indéfini (ـٍ), donc l\'annexion l\'est aussi : « une porte de maison ».' },
      { type: 'qcm', skill: 'grammaire', prompt: "Complète : بَابُ الْمَدْرَسَةِ ـــــ (La porte de l'école est ouverte.)", choices: ['مَفْتُوحٌ', 'مَفْتُوحَةٌ', 'الْمَفْتُوحُ'], answer: 0, explanation: 'Le khabar s\'accorde avec le muḍāf بَابُ, masculin, et reste indéfini.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Comment dit-on « sa maison » (à elle) ?', choices: ['بَيْتُهَا', 'بَيْتُهُ', 'بَيْتُكِ', 'بَيْتِي'], answer: 0, explanation: 'ـهَا = son, sa (à elle). بَيْتُهُ = sa maison (à lui) ; بَيْتُكِ = ta maison (à une femme) ; بَيْتِي = ma maison.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Dans عَلَى رُؤُوسِ الْأَصِحَّاءِ, combien de noms sont au génitif ?', choices: ['deux', 'un', 'aucun'], answer: 0, explanation: 'رُؤُوسِ (après la préposition عَلَى) et الْأَصِحَّاءِ (muḍāf ilayh) : deux génitifs, pour deux raisons différentes.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Quelle phrase est correcte ? (La purification est la moitié de la foi.)', choices: ['الطُّهُورُ شَطْرُ الْإِيمَانِ', 'الطُّهُورُ الشَّطْرُ الْإِيمَانِ', 'الطُّهُورُ شَطْرُ الْإِيمَانُ'], answer: 0, explanation: 'Le muḍāf شَطْرُ n\'a pas d\'ال, et le muḍāf ilayh الْإِيمَانِ est au génitif.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Pourquoi لِسَانُكَ n\'a-t-il ni ال ni tanwīn ?', choices: ['Le pronom suffixe ـكَ en fait le 1ᵉʳ terme d\'une annexion', 'Parce que c\'est un verbe', 'Parce qu\'il est au génitif'], answer: 0, explanation: 'Avec un pronom suffixe, le nom devient muḍāf : il est défini et perd ال et tanwīn.' },
      { type: 'qcm', skill: 'conjugaison', prompt: 'Comment dit-on « nous sommes arrivés » ?', choices: ['وَصَلْنَا', 'وَصَلْنَ', 'وَصَلُوا'], answer: 0, explanation: 'ـْنَا = nous. وَصَلْنَ = elles sont arrivées ; وَصَلُوا = ils sont arrivés.' },
      { type: 'qcm', skill: 'conjugaison', prompt: 'Pourquoi le ا de سَارَ disparaît-il dans سِرْتُ ?', choices: ['سَارَ est un verbe concave : sa lettre du milieu est faible', "C'est une faute d'orthographe", 'Parce que le verbe est au présent'], answer: 0, explanation: 'Dans les verbes concaves, le ا du milieu disparaît devant une terminaison en consonne : سَارَ → سِرْتُ (module 5).' },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Écris « la clé de la maison », comme mubtadaʾ (nominatif).',
        answers: ['مِفْتَاحُ الْبَيْتِ'],
        harakat: true,
        explanation: 'مِفْتَاحُ : nominatif, sans ال ni tanwīn. الْبَيْتِ : muḍāf ilayh au génitif.',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Écris « ton cheval » (à un homme), au nominatif.',
        answers: ['حِصَانُكَ'],
        harakat: true,
        explanation: 'حِصَانُكَ : nom au nominatif ـُ, sans tanwīn, + pronom suffixe ـكَ.',
      },
      {
        type: 'saisie', skill: 'conjugaison',
        prompt: 'Conjugue وَصَلَ au passé : « elle est arrivée ».',
        answers: ['وَصَلَتْ'],
        harakat: true,
        explanation: 'Pour « elle », on ajoute ـَتْ : وَصَلَتْ.',
      },
    ],
  },
];
