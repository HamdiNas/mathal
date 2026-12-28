import type { DayContent } from '../domain/types';

// MODULE 1 — SEMAINE 2 : « Le passé et les prépositions »
// C1 le passé (singulier, pluriel) · G4 prépositions et génitif · rappel G2/G3 : l'adjectif épithète

export const week2: DayContent[] = [
  // ───────────────────────────── JOUR 8 ─────────────────────────────
  {
    kind: 'lecon',
    day: 8,
    week: 2,
    module: 1,
    title: 'Qui sème récolte',
    proverb: {
      ar: 'مَنْ زَرَعَ حَصَدَ',
      literal: 'Qui a semé a récolté.',
      meaning:
        "Chacun recueille le fruit de ses actes : l'effort finit par payer, et le mal revient aussi à celui qui l'a fait. Se dit pour encourager quelqu'un à travailler, ou pour rappeler que l'on subit les conséquences de ce que l'on a fait.",
      equivalentFr: "On récolte ce que l'on a semé.",
      source: 'Proverbe classique très répandu.',
      kind: 'proverbe',
    },
    tokens: [
      { ar: 'مَنْ', fr: 'qui, quiconque', role: 'pronom : « celui qui » (vu au jour 6)' },
      { ar: 'زَرَعَ', fr: 'a semé', role: 'verbe au passé — 3ᵉ pers. masc. sing. (هُوَ)', vocab: 'w2-zaraa' },
      { ar: 'حَصَدَ', fr: 'a récolté', role: 'verbe au passé — 3ᵉ pers. masc. sing. (هُوَ)', vocab: 'w2-hasada' },
    ],
    vocabulary: [
      {
        id: 'w2-zaraa', ar: 'زَرَعَ', fr: 'semer, planter, cultiver', type: 'verbe', root: 'ز ر ع', present: 'يَزْرَعُ',
        family: [
          { ar: 'زِرَاعَةٌ', fr: "l'agriculture" },
          { ar: 'مَزْرَعَةٌ', fr: 'ferme, exploitation agricole' },
          { ar: 'مُزَارِعٌ', fr: 'agriculteur' },
        ],
      },
      {
        id: 'w2-hasada', ar: 'حَصَدَ', fr: 'moissonner, récolter', type: 'verbe', root: 'ح ص د', present: 'يَحْصُدُ',
        note: 'On trouve aussi le présent يَحْصِدُ.',
        family: [
          { ar: 'حَصَادٌ', fr: 'la moisson, la récolte' },
          { ar: 'حَاصِدٌ', fr: 'moissonneur' },
        ],
      },
    ],
    focus: {
      ruleId: 'C1',
      isNew: false,
      intro: [
        'Encore la tournure مَنْ + passé, comme au jour 6 : « quiconque a semé a récolté ». زَرَعَ et حَصَدَ suivent tous les deux le modèle **فَعَلَ**.',
        "Jusqu'ici, tu connais « il » (زَرَعَ) et « elle » (زَرَعَتْ). Aujourd'hui : **je** et **tu**. Bonne nouvelle : le pronom est contenu dans la terminaison du verbe. زَرَعْتُ suffit pour dire « j'ai semé ».",
      ],
      sections: [
        {
          heading: 'Le passé au singulier',
          body: [
            'On garde la base زَرَعـ et on ajoute une **terminaison** propre à chaque personne. Devant ـتُ، ـتَ et ـتِ, la 3ᵉ lettre de la racine (ع) prend un **sukūn**.',
          ],
          table: [
            ['Pronom', 'Passé', 'Traduction'],
            ['أَنَا', 'زَرَعْتُ', "j'ai semé"],
            ['أَنْتَ', 'زَرَعْتَ', 'tu as semé (à un homme)'],
            ['أَنْتِ', 'زَرَعْتِ', 'tu as semé (à une femme)'],
            ['هُوَ', 'زَرَعَ', 'il a semé'],
            ['هِيَ', 'زَرَعَتْ', 'elle a semé'],
          ],
        },
        {
          heading: 'Quatre formes, une seule écriture',
          body: [
            "Sans voyelles, زَرَعْتُ، زَرَعْتَ، زَرَعْتِ et زَرَعَتْ s'écrivent tous زرعت ! La voyelle du ت fait la différence :",
            '• ـُ = je ;',
            '• ـَ = tu, à un homme ;',
            '• ـِ = tu, à une femme ;',
            '• ـْ = elle. Cette fois, le ت porte un sukūn, et le ع garde sa fatḥa.',
          ],
        },
        {
          heading: 'Même recette pour tous les modèles',
          body: ['Les terminaisons sont les mêmes pour tous les verbes. La voyelle du milieu, elle, ne bouge pas :'],
          examples: [
            { ar: 'فَهِمْتُ', fr: "J'ai compris.", note: 'modèle فَعِلَ : la kasra du milieu reste.' },
            { ar: 'صَبَرْتِ', fr: 'Tu as patienté. (à une femme)' },
            { ar: 'حَصَدْتَ', fr: 'Tu as récolté. (à un homme)' },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: "Comment dit-on « j'ai semé » ?",
        choices: ['زَرَعْتَ', 'زَرَعْتُ', 'زَرَعَتْ', 'زَرَعْتِ'],
        answer: 1,
        explanation: 'La terminaison ـْتُ, avec une ḍamma, correspond à أَنَا « je ». زَرَعْتَ = tu (à un homme), زَرَعْتِ = tu (à une femme), زَرَعَتْ = elle.',
      },
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Que signifie حَصَدْتِ ?',
        choices: ['elle a récolté', "j'ai récolté", 'tu as récolté (à une femme)', 'tu as récolté (à un homme)'],
        answer: 2,
        explanation: 'ـْتِ, avec une kasra, correspond à أَنْتِ, « tu » quand on parle à une femme.',
      },
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Tu demandes à un homme : « Tu as compris ? » Quelle forme de فَهِمَ emploies-tu ?',
        choices: ['فَهِمْتَ', 'فَهِمْتِ', 'فَهِمَتْ'],
        answer: 0,
        explanation: 'À un homme, on dit أَنْتَ : terminaison ـْتَ, avec une fatḥa. La question se marque simplement par l\'intonation.',
      },
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Quelle forme signifie « elle a semé » ?',
        choices: ['زَرَعْتُ', 'زَرَعْتِ', 'زَرَعَتْ'],
        answer: 2,
        explanation: 'Pour « elle », le ع garde sa fatḥa et on ajoute ـَتْ, avec un sukūn sur le ت. Dans les autres formes, c\'est le ع qui porte le sukūn.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Que signifie مَزْرَعَةٌ ?',
        choices: ['agriculteur', 'ferme', 'récolte'],
        answer: 1,
        explanation: "مَزْرَعَةٌ = ferme, « le lieu où l'on cultive ». Même racine ز ر ع que زَرَعَ. L'agriculteur se dit مُزَارِعٌ ; la récolte, حَصَادٌ.",
      },
      {
        type: 'saisie', skill: 'conjugaison',
        prompt: "Conjugue زَرَعَ avec أَنَا (j'ai semé).",
        answers: ['زَرَعْتُ'],
        harakat: true,
        hint: 'Terminaison ـْتُ',
        explanation: 'Base زَرَعـ + ـْتُ : زَرَعْتُ. Le ع prend un sukūn et le ت une ḍamma.',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris en arabe : il a récolté.',
        answers: ['حَصَدَ'],
        harakat: false,
        hint: 'Racine ح ص د',
        explanation: 'حَصَدَ = il a récolté, il a moissonné. C\'est la forme de base : passé, 3ᵉ personne du masculin singulier.',
      },
    ],
    culture:
      "On entend souvent ce proverbe en paire avec un autre, construit exactement de la même façon : مَنْ جَدَّ وَجَدَ، وَمَنْ زَرَعَ حَصَدَ « qui s'efforce trouve, et qui sème récolte ». Tu étudieras le premier au jour 12.",
    takeaway:
      'Au passé, le pronom est dans la terminaison : ـْتُ je, ـْتَ tu (masc.), ـْتِ tu (fém.), rien pour il, ـَتْ elle. Seules les voyelles distinguent ces formes.',
  },

  // ───────────────────────────── JOUR 9 ─────────────────────────────
  {
    kind: 'lecon',
    day: 9,
    week: 2,
    module: 1,
    title: "Le temps est d'or",
    proverb: {
      ar: 'الْوَقْتُ مِنْ ذَهَبٍ',
      literal: "Le temps (est) d'or (fait d'or).",
      meaning:
        "Le temps est aussi précieux que l'or : il ne faut pas le gaspiller. Se dit pour inciter à s'y mettre sans attendre, ou pour rappeler qu'un temps perdu ne se rattrape pas.",
      equivalentFr: "Le temps, c'est de l'argent.",
      source: 'Dicton très répandu dans tout le monde arabe.',
      kind: 'proverbe',
    },
    tokens: [
      { ar: 'الْوَقْتُ', fr: 'le temps', role: 'mubtadaʾ — défini — nominatif ـُ', vocab: 'w2-waqt' },
      { ar: 'مِنْ', fr: "de (fait de)", role: 'ḥarf jarr (préposition) : met le nom suivant au génitif', vocab: 'w2-min' },
      { ar: 'ذَهَبٍ', fr: 'or', role: 'génitif indéfini ـٍ après مِنْ — le groupe مِنْ ذَهَبٍ forme le khabar', vocab: 'w2-dhahab' },
    ],
    vocabulary: [
      {
        id: 'w2-waqt', ar: 'وَقْت', fr: 'temps ; moment', type: 'nom', root: 'و ق ت', gender: 'm', plural: 'أَوْقَات',
        family: [
          { ar: 'مُؤَقَّتٌ', fr: 'temporaire, provisoire' },
          { ar: 'تَوْقِيتٌ', fr: 'horaire, heure (officielle)' },
        ],
      },
      {
        id: 'w2-min', ar: 'مِنْ', fr: 'de, depuis ; (fait) de', type: 'particule',
        note: 'Préposition très fréquente. Ne pas confondre avec مَنْ « qui » (jours 6 et 8) : seule la voyelle du م change.',
      },
      {
        id: 'w2-dhahab', ar: 'ذَهَب', fr: 'or (le métal)', type: 'nom', root: 'ذ ه ب', gender: 'm',
        note: 'Mêmes lettres que le verbe ذَهَبَ « il est allé, il est parti ». Le nom ذَهَبٌ et le verbe ذَهَبَ ne diffèrent que par la voyelle finale !',
        family: [{ ar: 'ذَهَبِيٌّ', fr: 'en or, doré' }],
      },
    ],
    focus: {
      ruleId: 'G4',
      isNew: true,
      intro: [
        "Pour la première fois, un mot se termine par ـٍ : ذَهَبٍ. C'est bien un tanwīn (le mot est indéfini), mais avec une **kasra** doublée.",
        "Pourquoi ? Parce qu'il suit مِنْ, une **préposition** (ḥarf jarr). Après une préposition, le nom passe au **génitif**, le cas en kasra.",
        "Remarque aussi le khabar : ce n'est pas un seul mot, mais le groupe مِنْ ذَهَبٍ « d'or ». Un groupe préposition + nom qui sert de khabar s'appelle un **shibh jumla**.",
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi ذَهَبٍ se termine-t-il par ـٍ ?',
        choices: ["Parce qu'il est féminin", "Parce qu'il suit la préposition مِنْ", "Parce qu'il est le mubtadaʾ"],
        answer: 1,
        explanation: 'Après une préposition (ḥarf jarr), le nom se met au génitif. ذَهَبٍ est indéfini : génitif en ـٍ.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Dans الْوَقْتُ مِنْ ذَهَبٍ, quel est le khabar ?',
        choices: ['ذَهَبٍ', 'الْوَقْتُ', 'مِنْ ذَهَبٍ'],
        answer: 2,
        explanation: "Le khabar est tout le groupe préposition + nom : مِنْ ذَهَبٍ « (est) d'or ». C'est un shibh jumla.",
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Complète : فِي ـــــ (dans la maison)',
        choices: ['الْبَيْتِ', 'الْبَيْتُ', 'بَيْتٌ'],
        answer: 0,
        explanation: 'فِي « dans » est une préposition : le nom suivant est au génitif. Défini, il prend ـِ : فِي الْبَيْتِ.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Lequel de ces deux mots signifie « de, depuis » ?',
        choices: ['مَنْ', 'مِنْ'],
        answer: 1,
        explanation: 'مِنْ (avec kasra) = de, depuis. مَنْ (avec fatḥa) = qui, celui qui, comme dans مَنْ صَبَرَ ظَفِرَ.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Que signifie وَقْتٌ ?',
        choices: ['or', 'temps, moment', 'trésor', 'lumière'],
        answer: 1,
        explanation: 'وَقْتٌ = le temps, le moment ; pluriel أَوْقَاتٌ. L\'or se dit ذَهَبٌ.',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: "Écris « d'or » avec les voyelles : la préposition, puis le nom.",
        answers: ['مِنْ ذَهَبٍ'],
        harakat: true,
        hint: 'Génitif indéfini : ـٍ',
        explanation: 'Après مِنْ, ذَهَبٌ passe au génitif. Il est indéfini : ـٍ. On obtient مِنْ ذَهَبٍ.',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris en arabe : le temps.',
        answers: ['الْوَقْتُ'],
        harakat: false,
        hint: 'Racine و ق ت',
        explanation: 'وَقْتٌ = temps ; avec l\'article : الْوَقْتُ.',
      },
    ],
    culture:
      "Un autre dicton célèbre parle du temps : الْوَقْتُ كَالسَّيْفِ إِنْ لَمْ تَقْطَعْهُ قَطَعَكَ « le temps est comme le sabre : si tu ne le tranches pas, il te tranche ». Autrement dit : si tu ne maîtrises pas ton temps, c'est lui qui te domine. Tu y vois déjà une autre préposition, كَـ « comme » : rendez-vous demain !",
    takeaway:
      "Après une préposition (ḥarf jarr), le nom se met au génitif : ـِ s'il est défini, ـٍ s'il est indéfini. Un groupe préposition + nom peut être khabar.",
  },

  // ───────────────────────────── JOUR 10 ─────────────────────────────
  {
    kind: 'lecon',
    day: 10,
    week: 2,
    module: 1,
    title: "Apprendre jeune, c'est graver dans la pierre",
    proverb: {
      ar: 'الْعِلْمُ فِي الصِّغَرِ كَالنَّقْشِ عَلَى الْحَجَرِ',
      motCle: 'كَالنَّقْشِ',
      literal: 'La science dans le jeune âge (est) comme la gravure sur la pierre.',
      meaning:
        "Ce que l'on apprend enfant reste gravé pour toujours, comme une inscription dans la pierre. On le cite pour encourager à instruire les enfants tôt, ou à apprendre dès le plus jeune âge.",
      equivalentFr: "Ce que l'on apprend au berceau dure jusqu'au tombeau.",
      source:
        "Maxime très répandue, avec des variantes (فِي الْحَجَرِ « dans la pierre »). On la présente parfois comme une parole du Prophète, mais cette attribution n'est pas établie.",
      kind: 'proverbe',
    },
    tokens: [
      { ar: 'الْعِلْمُ', fr: 'la science, le savoir', role: 'mubtadaʾ — nominatif (mot vu au jour 1)' },
      { ar: 'فِي', fr: 'dans, en', role: 'ḥarf jarr (préposition)' },
      { ar: 'الصِّغَرِ', fr: 'le jeune âge', role: 'génitif ـِ après فِي — فِي الصِّغَرِ précise de quel savoir on parle', vocab: 'w2-sighar' },
      { ar: 'كَالنَّقْشِ', fr: 'comme la gravure', role: 'كَـ « comme » (préposition collée) + النَّقْشِ au génitif ـِ — ce groupe est le khabar', vocab: 'w2-naqsh' },
      { ar: 'عَلَى', fr: 'sur', role: 'ḥarf jarr (préposition)', vocab: 'w2-ala' },
      { ar: 'الْحَجَرِ', fr: 'la pierre', role: 'génitif ـِ après عَلَى', vocab: 'w2-hajar' },
    ],
    vocabulary: [
      {
        id: 'w2-sighar', ar: 'صِغَر', fr: 'petitesse ; jeune âge, enfance', type: 'nom', root: 'ص غ ر', gender: 'm',
        note: 'Même racine que صَغِيرٌ (petit). Son contraire : كِبَرٌ (grandeur ; grand âge), de la racine de كَبِيرٌ.',
      },
      {
        id: 'w2-naqsh', ar: 'نَقْش', fr: 'gravure, inscription ; motif décoratif', type: 'nom', root: 'ن ق ش', gender: 'm', plural: 'نُقُوش',
        family: [
          { ar: 'نَقَشَ', fr: 'il a gravé' },
          { ar: 'نِقَاشٌ', fr: 'discussion, débat (même racine)' },
        ],
      },
      {
        id: 'w2-hajar', ar: 'حَجَر', fr: 'pierre', type: 'nom', root: 'ح ج ر', gender: 'm', plural: 'أَحْجَار',
        note: 'Autre pluriel très courant : حِجَارَةٌ.',
      },
      {
        id: 'w2-ka', ar: 'كَـ', fr: 'comme, tel que', type: 'particule',
        note: "Préposition d'une seule lettre : elle se colle au mot suivant, sans rien changer à l'article : كَـ + النَّقْشِ → كَالنَّقْشِ.",
      },
      {
        id: 'w2-ala', ar: 'عَلَى', fr: 'sur', type: 'particule',
        note: 'Le ى final se prononce comme un alif (alif maqṣūra).',
      },
    ],
    focus: {
      ruleId: 'G4',
      isNew: false,
      intro: [
        'Ce proverbe contient **trois prépositions** : فِي « dans », كَـ « comme » et عَلَى « sur ». Chacune est suivie d\'un nom défini au **génitif** en ـِ : الصِّغَرِ، النَّقْشِ، الْحَجَرِ.',
        "كَـ ne fait qu'une lettre : elle s'écrit **collée** au mot qui suit. كَالنَّقْشِ est donc un seul mot à l'écrit… mais deux mots pour la grammaire.",
        'Pour lire le proverbe, découpe-le en deux blocs : الْعِلْمُ فِي الصِّغَرِ (le mubtadaʾ et sa précision) | كَالنَّقْشِ عَلَى الْحَجَرِ (le khabar et sa précision).',
      ],
      sections: [
        {
          heading: "Les prépositions d'une lettre",
          body: [
            'Trois prépositions ne font qu\'une lettre et se collent toujours au mot suivant : بِـ « avec, par », لِـ « pour, à », كَـ « comme ».',
            "Devant ال, لِـ fait tomber l'alif de l'article : لِـ + الْوَلَدِ → لِلْوَلَدِ. Avec بِـ et كَـ, l'alif reste écrit, mais ne se prononce pas.",
          ],
          examples: [
            { ar: 'بِالْقَلَمِ', fr: 'avec le stylo' },
            { ar: 'لِلْوَلَدِ', fr: 'pour le garçon' },
            { ar: 'كَالْبَحْرِ', fr: 'comme la mer' },
          ],
        },
        {
          heading: 'Défini ou indéfini : le génitif suit',
          body: ['Après une préposition, le nom est toujours au génitif. Seule la terminaison change selon qu\'il est défini ou indéfini :'],
          examples: [
            { ar: 'عَلَى الْحَجَرِ', fr: 'sur la pierre', note: 'défini → ـِ' },
            { ar: 'عَلَى حَجَرٍ', fr: 'sur une pierre', note: 'indéfini → ـٍ' },
            { ar: 'كَنَقْشٍ', fr: 'comme une gravure', note: 'indéfini → ـٍ' },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Que signifie عَلَى ?',
        choices: ['dans', 'comme', 'sur', 'de'],
        answer: 2,
        explanation: 'عَلَى = sur : عَلَى الْحَجَرِ « sur la pierre ». فِي = dans ; كَـ = comme ; مِنْ = de.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Comment écrit-on كَـ + الْبَحْرِ (comme la mer) ?',
        choices: ['كَ الْبَحْرِ', 'كَالْبَحْرِ', 'كَلْبَحْرِ'],
        answer: 1,
        explanation: "كَـ se colle au mot suivant et l'article ال reste entier : كَالْبَحْرِ. Seule لِـ fait tomber l'alif de l'article (لِلْبَحْرِ).",
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Dans le proverbe, pourquoi الْحَجَرِ se termine-t-il par ـِ ?',
        choices: ['Il suit la préposition عَلَى', 'Il est le khabar', 'Il est masculin'],
        answer: 0,
        explanation: 'عَلَى est une préposition : le nom qui suit est au génitif. Défini par ال, il prend ـِ.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Complète : الْكِتَابُ ـــــ الْبَيْتِ (Le livre est dans la maison.)',
        choices: ['عَلَى', 'كَـ', 'فِي'],
        answer: 2,
        explanation: 'فِي = dans. Le groupe فِي الْبَيْتِ est ici le khabar : un shibh jumla, comme مِنْ ذَهَبٍ hier.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Comment dit-on « sur une pierre » ?',
        choices: ['عَلَى حَجَرٌ', 'عَلَى الْحَجَرٍ', 'عَلَى حَجَرٍ'],
        answer: 2,
        explanation: 'Indéfini + génitif = ـٍ : عَلَى حَجَرٍ. حَجَرٌ est au nominatif, et الْحَجَرٍ mélange ال et tanwīn, ce qui est impossible.',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Écris avec les voyelles : sur la pierre.',
        answers: ['عَلَى الْحَجَرِ'],
        harakat: true,
        hint: 'Après عَلَى, génitif défini : ـِ',
        explanation: 'عَلَى + الْحَجَرِ : le nom défini qui suit la préposition prend la kasra du génitif.',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris en arabe : une pierre.',
        answers: ['حَجَرٌ'],
        harakat: false,
        hint: 'Racine ح ج ر',
        explanation: 'حَجَرٌ = une pierre ; pluriels أَحْجَارٌ ou حِجَارَةٌ.',
      },
    ],
    culture:
      'Remarque la rime : الصِّغَرِ / الْحَجَرِ. Beaucoup de proverbes arabes sont construits en deux moitiés qui riment, comme de petits vers. Cette prose rimée a un nom : السَّجْعُ (*sajʿ*).',
    takeaway:
      "فِي، عَلَى، كَـ… : toute préposition met le nom suivant au génitif. Les prépositions d'une seule lettre (بِـ، لِـ، كَـ) s'écrivent collées au mot.",
  },

  // ───────────────────────────── JOUR 11 ─────────────────────────────
  {
    kind: 'lecon',
    day: 11,
    week: 2,
    module: 1,
    title: 'La pudeur fait partie de la foi',
    proverb: {
      ar: 'الْحَيَاءُ مِنَ الْإِيمَانِ',
      literal: 'La pudeur (est) de la foi.',
      meaning:
        "La pudeur, cette retenue qui empêche de dire ou de faire ce qui est honteux, fait partie de la foi. Le Prophète l'a dit à un homme qui reprochait à son frère d'être trop réservé.",
      source: "Extrait d'un hadith rapporté par al-Bukhârî et Muslim, d'après Ibn ʿUmar.",
      kind: 'hadith',
    },
    tokens: [
      { ar: 'الْحَيَاءُ', fr: 'la pudeur', role: 'mubtadaʾ — défini — nominatif ـُ', vocab: 'w2-hayaa' },
      { ar: 'مِنَ', fr: '(fait partie) de', role: 'ḥarf jarr — مِنْ prend un a de liaison devant ال' },
      { ar: 'الْإِيمَانِ', fr: 'la foi', role: 'génitif ـِ après مِنَ — مِنَ الْإِيمَانِ est le khabar (shibh jumla)', vocab: 'w2-iman' },
    ],
    vocabulary: [
      {
        id: 'w2-hayaa', ar: 'حَيَاء', fr: 'pudeur, réserve, retenue', type: 'nom', root: 'ح ي ي', gender: 'm',
        note: 'Ne pas confondre avec حَيَاةٌ « la vie », de la même racine : حَيَاءٌ finit par une hamza (ء), حَيَاةٌ par un ة.',
      },
      {
        id: 'w2-iman', ar: 'إِيمَان', fr: 'foi', type: 'nom', root: 'أ م ن', gender: 'm',
        note: 'La racine أ م ن porte les idées de sécurité et de confiance.',
        family: [
          { ar: 'آمَنَ', fr: 'il a cru (en)' },
          { ar: 'مُؤْمِنٌ', fr: 'croyant' },
          { ar: 'أَمْنٌ', fr: 'sécurité' },
          { ar: 'أَمَانَةٌ', fr: 'loyauté ; dépôt confié' },
        ],
      },
    ],
    focus: {
      ruleId: 'G4',
      isNew: false,
      intro: [
        "Même construction qu'au jour 9 : un mubtadaʾ (الْحَيَاءُ) suivi d'un khabar formé d'une préposition et d'un nom (مِنَ الْإِيمَانِ). Le khabar est un **shibh jumla**.",
        "Mais regarde la préposition : elle s'écrit مِنَ, avec une **fatḥa**, et non مِنْ ! Devant l'article, deux consonnes sans voyelle se suivraient (le ن de مِنْ et le ل de ال). On ajoute donc une **voyelle de liaison** pour enchaîner : مِنَ الْإِيمَانِ.",
      ],
      sections: [
        {
          heading: 'La voyelle de liaison',
          body: [
            "Quand un mot finit par un sukūn et que le suivant commence par ال, on ajoute une voyelle pour enchaîner. C'est en général une **kasra** ـِ, mais مِنْ prend une **fatḥa** ـَ :",
          ],
          examples: [
            { ar: 'مِنَ الْبَيْتِ', fr: 'de la maison', note: 'liaison en fatḥa' },
            { ar: 'عَنِ الْعِلْمِ', fr: 'au sujet du savoir', note: 'عَنْ « au sujet de » prend une kasra' },
            { ar: 'مِنْ بَيْتٍ', fr: "d'une maison", note: "pas d'ال → pas de changement" },
          ],
        },
        {
          heading: 'Les sens de مِنْ',
          body: ["مِنْ est l'une des prépositions les plus fréquentes. Son sens dépend du contexte :"],
          examples: [
            { ar: 'الْوَقْتُ مِنْ ذَهَبٍ', fr: "Le temps est d'or.", note: 'la matière' },
            { ar: 'الْحَيَاءُ مِنَ الْإِيمَانِ', fr: 'La pudeur fait partie de la foi.', note: "la partie d'un tout" },
            { ar: 'مِنَ الْبَيْتِ إِلَى الْمَدْرَسَةِ', fr: "de la maison à l'école", note: "le point de départ (avec إِلَى « vers, jusqu'à »)" },
          ],
        },
        {
          heading: "À l'oral",
          body: [
            "Le ي de فِي et le ى de عَلَى s'abrègent à l'oral devant ال : فِي الْبَيْتِ, عَلَى الْحَجَرِ. À l'écrit, rien ne change.",
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Pourquoi écrit-on مِنَ (et non مِنْ) dans ce hadith ?',
        choices: ['Parce que الْإِيمَانِ est féminin', "Pour enchaîner avec l'article ال du mot suivant", 'Parce que مِنَ signifie « qui »'],
        answer: 1,
        explanation: "Devant ال, le sukūn de مِنْ se change en voyelle de liaison a : مِنَ الْإِيمَانِ. Devant un mot sans ال, on garde مِنْ (مِنْ ذَهَبٍ).",
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Dans الْحَيَاءُ مِنَ الْإِيمَانِ, quel est le khabar ?',
        choices: ['الْحَيَاءُ', 'الْإِيمَانِ', 'مِنَ الْإِيمَانِ'],
        answer: 2,
        explanation: 'Le khabar est le groupe préposition + nom مِنَ الْإِيمَانِ : un shibh jumla. الْحَيَاءُ est le mubtadaʾ.',
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Laquelle de ces formes est correcte ?',
        choices: ['مِنْ الْبَيْتِ', 'مِنِ الْبَيْتِ', 'مِنَ الْبَيْتِ'],
        answer: 2,
        explanation: 'Devant ال, مِنْ prend la voyelle de liaison a : مِنَ الْبَيْتِ. Le génitif الْبَيْتِ, lui, ne change pas.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Que signifie الْحَيَاءُ ?',
        choices: ['la pudeur', 'la vie', 'la foi', 'la sagesse'],
        answer: 0,
        explanation: 'الْحَيَاءُ = la pudeur, la retenue. Attention : « la vie » se dit الْحَيَاةُ, avec un ة.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Quel mot est de la même racine que إِيمَانٌ ?',
        choices: ['مِنْ', 'مُؤْمِنٌ', 'مَنْ'],
        answer: 1,
        explanation: "مُؤْمِنٌ « croyant » partage la racine أ م ن avec إِيمَانٌ. مِنْ et مَنْ sont de petits mots outils sans lien avec elle.",
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Écris « de la maison » (on en sort) avec les voyelles : la préposition, puis le nom.',
        answers: ['مِنَ الْبَيْتِ'],
        harakat: true,
        hint: 'Attention à la voyelle de liaison de مِنْ',
        explanation: 'مِنْ devient مِنَ devant ال, et الْبَيْتِ se met au génitif : مِنَ الْبَيْتِ.',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris en arabe : la foi.',
        answers: ['الْإِيمَانُ', 'الايمان'],
        harakat: false,
        hint: 'Racine أ م ن',
        explanation: 'إِيمَانٌ = foi ; avec l\'article : الْإِيمَانُ. Après ال, l\'alif de إِيمَانٌ garde sa hamza en dessous (إ).',
      },
    ],
    culture:
      "Le contexte : le Prophète passa près d'un homme des Anṣâr (les habitants de Médine) qui sermonnait son frère parce qu'il était trop réservé. Il lui dit : « Laisse-le, car la pudeur fait partie de la foi. » Dans le texte complet, la phrase commence par فَإِنَّ « car », qui change la voyelle finale de الْحَيَاءُ en الْحَيَاءَ : tu verras pourquoi au module 5.",
    takeaway:
      'Devant ال, مِنْ devient مِنَ (voyelle de liaison). Un groupe préposition + nom peut être khabar : الْحَيَاءُ مِنَ الْإِيمَانِ.',
  },

  // ───────────────────────────── JOUR 12 ─────────────────────────────
  {
    kind: 'lecon',
    day: 12,
    week: 2,
    module: 1,
    title: "Qui s'efforce réussit",
    proverb: {
      ar: 'مَنْ جَدَّ وَجَدَ',
      literal: "Qui s'est efforcé a trouvé.",
      meaning:
        "Celui qui travaille avec sérieux finit par obtenir ce qu'il cherche. Très souvent cité à l'école et en famille pour encourager à l'effort.",
      equivalentFr: "Proche de : « À cœur vaillant rien d'impossible. »",
      source: 'Proverbe classique très connu.',
      kind: 'proverbe',
    },
    tokens: [
      { ar: 'مَنْ', fr: 'qui, quiconque', role: 'pronom : « celui qui »' },
      { ar: 'جَدَّ', fr: "s'est efforcé", role: 'verbe au passé — 3ᵉ pers. masc. sing. — verbe « sourd » (دّ = د + د)', vocab: 'w2-jadda' },
      { ar: 'وَجَدَ', fr: 'a trouvé', role: 'verbe au passé — 3ᵉ pers. masc. sing. — le و fait partie de la racine : ce n\'est pas « et » !', vocab: 'w2-wajada' },
    ],
    vocabulary: [
      {
        id: 'w2-jadda', ar: 'جَدَّ', fr: "s'efforcer, s'appliquer, être sérieux", type: 'verbe', root: 'ج د د', present: 'يَجِدُّ',
        note: 'Verbe « sourd » : ses 2ᵉ et 3ᵉ lettres sont identiques (د د). Elles fusionnent en une seule lettre avec shadda : جَدَّ.',
        family: [
          { ar: 'جِدٌّ', fr: "le sérieux, l'application" },
          { ar: 'جَدِيدٌ', fr: 'nouveau (même racine)' },
          { ar: 'جَدٌّ', fr: 'grand-père (même racine, autres voyelles)' },
        ],
      },
      {
        id: 'w2-wajada', ar: 'وَجَدَ', fr: 'trouver', type: 'verbe', root: 'و ج د', present: 'يَجِدُ',
        note: 'Au passé, وَجَدَ se conjugue comme un verbe régulier. Au présent, le و de la racine disparaît : يَجِدُ (module 2).',
        family: [
          { ar: 'وُجُودٌ', fr: 'existence' },
          { ar: 'مَوْجُودٌ', fr: 'présent, existant' },
        ],
      },
    ],
    focus: {
      ruleId: 'C1',
      isNew: false,
      intro: [
        'Encore مَنْ + deux verbes au passé, comme aux jours 6 et 8. Le proverbe joue sur les sons : جَدَّ / وَجَدَ, presque le même mot avec un و de plus.',
        "Attention, ce و n'est pas « et » : il fait partie de la racine و ج د (trouver). L'écriture ne le montre pas, c'est le sens qui le dit.",
        "Aujourd'hui, on complète le tableau du passé avec le **pluriel** : nous, vous, ils, elles.",
      ],
      sections: [
        {
          heading: 'Le passé au pluriel',
          body: [
            'On garde la base وَجَدـ et on ajoute les terminaisons du pluriel. Comme au singulier, devant une terminaison qui commence par une consonne (ـنَا، ـتُمْ، ـتُنَّ، ـنَ), le د prend un **sukūn**.',
          ],
          table: [
            ['Pronom', 'Passé', 'Traduction'],
            ['نَحْنُ', 'وَجَدْنَا', 'nous avons trouvé'],
            ['أَنْتُمْ', 'وَجَدْتُمْ', 'vous avez trouvé (masc.)'],
            ['أَنْتُنَّ', 'وَجَدْتُنَّ', 'vous avez trouvé (fém.)'],
            ['هُمْ', 'وَجَدُوا', 'ils ont trouvé'],
            ['هُنَّ', 'وَجَدْنَ', 'elles ont trouvé'],
          ],
        },
        {
          heading: 'Trois pièges',
          body: [
            '• ـْنَا (nous) et ـْنَ (elles) se ressemblent : وَجَدْنَا « nous avons trouvé » ≠ وَجَدْنَ « elles ont trouvé ».',
            "• Dans وَجَدُوا, le ا final ne se prononce pas : c'est l'**alif de protection**.",
            '• أَنْتُمْ et هُمْ s\'emploient aussi pour un groupe **mixte** (hommes et femmes). أَنْتُنَّ et هُنَّ sont réservés à un groupe de femmes.',
          ],
        },
        {
          heading: 'Le tableau complet',
          body: ['Voici les dix personnes du passé avec زَرَعَ (le duel viendra au module 3) :'],
          table: [
            ['Personne', 'Singulier', 'Pluriel'],
            ['1ʳᵉ', 'أَنَا زَرَعْتُ', 'نَحْنُ زَرَعْنَا'],
            ['2ᵉ masc.', 'أَنْتَ زَرَعْتَ', 'أَنْتُمْ زَرَعْتُمْ'],
            ['2ᵉ fém.', 'أَنْتِ زَرَعْتِ', 'أَنْتُنَّ زَرَعْتُنَّ'],
            ['3ᵉ masc.', 'هُوَ زَرَعَ', 'هُمْ زَرَعُوا'],
            ['3ᵉ fém.', 'هِيَ زَرَعَتْ', 'هُنَّ زَرَعْنَ'],
          ],
        },
        {
          heading: 'Un verbe à part : جَدَّ',
          body: [
            'جَدَّ est un verbe **sourd** : sa racine ج د د a deux lettres identiques, fondues en une seule avec shadda. Avec هُوَ، هِيَ et هُمْ, tout va bien : جَدَّ، جَدَّتْ، جَدُّوا.',
            'Mais aux personnes dont la terminaison commence par une consonne (je, tu, nous, vous, elles), les deux د se séparent de nouveau. Tu verras ces verbes en détail au module 6.',
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Comment dit-on « nous avons trouvé » ?',
        choices: ['وَجَدْنَ', 'وَجَدُوا', 'وَجَدْنَا', 'وَجَدْتُمْ'],
        answer: 2,
        explanation: 'ـْنَا = nous : وَجَدْنَا. Ne pas confondre avec وَجَدْنَ (elles), sans le ا final.',
      },
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Que signifie كَتَبْنَ ?',
        choices: ['nous avons écrit', 'elles ont écrit', 'ils ont écrit', 'vous avez écrit'],
        answer: 1,
        explanation: 'ـْنَ (sans alif) = elles : كَتَبْنَ. « Nous avons écrit » se dit كَتَبْنَا ; « ils ont écrit », كَتَبُوا.',
      },
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Pourquoi y a-t-il un ا à la fin de وَجَدُوا ?',
        choices: ['Il marque le féminin', "C'est l'alif de protection : il s'écrit mais ne se prononce pas", 'Il indique un nom indéfini'],
        answer: 1,
        explanation: "Le ا de ـُوا (ils) est un « alif de protection » : purement graphique, il ne se prononce pas.",
      },
      {
        type: 'qcm', skill: 'conjugaison',
        prompt: 'Tu demandes à un groupe d\'hommes et de femmes : « Vous avez compris ? » Quelle forme de فَهِمَ emploies-tu ?',
        choices: ['فَهِمْتُنَّ', 'فَهِمْتُمْ', 'فَهِمُوا'],
        answer: 1,
        explanation: 'Pour un groupe mixte, on emploie le masculin pluriel : أَنْتُمْ → فَهِمْتُمْ. فَهِمْتُنَّ s\'adresse à des femmes seulement ; فَهِمُوا = ils ont compris.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Dans وَجَدَ, que représente le و ?',
        choices: ['La conjonction « et »', 'La 1ʳᵉ lettre de la racine', 'La marque du pluriel'],
        answer: 1,
        explanation: 'La racine de وَجَدَ est و ج د : le و en fait partie. Le proverbe joue sur cette ressemblance avec جَدَّ.',
      },
      {
        type: 'saisie', skill: 'conjugaison',
        prompt: 'Conjugue وَجَدَ avec هُمْ (ils ont trouvé).',
        answers: ['وَجَدُوا'],
        harakat: true,
        hint: "N'oublie pas l'alif de protection.",
        explanation: 'Base وَجَدـ + ـُوا : وَجَدُوا. Le ا final s\'écrit mais ne se prononce pas.',
      },
      {
        type: 'saisie', skill: 'conjugaison',
        prompt: 'Conjugue زَرَعَ avec نَحْنُ (nous avons semé).',
        answers: ['زَرَعْنَا'],
        harakat: true,
        hint: 'Terminaison ـْنَا',
        explanation: 'Base زَرَعـ + ـْنَا, avec un sukūn sur le ع : زَرَعْنَا.',
      },
    ],
    culture:
      "Ce jeu sur deux mots presque identiques porte un nom en rhétorique arabe : le جِنَاسٌ (*jinās*, paronomase). Les proverbes en raffolent, car il les rend faciles à retenir.",
    takeaway:
      'Au pluriel du passé : ـْنَا nous, ـْتُمْ vous (masc.), ـْتُنَّ vous (fém.), ـُوا ils, ـْنَ elles. Ne confonds pas ـْنَا (nous) et ـْنَ (elles).',
  },

  // ───────────────────────────── JOUR 13 ─────────────────────────────
  {
    kind: 'lecon',
    day: 13,
    week: 2,
    module: 1,
    title: 'La bonne parole est une aumône',
    proverb: {
      ar: 'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ',
      literal: 'La parole bonne (est) une aumône.',
      meaning:
        "Une parole aimable, un mot qui réconforte ou qui encourage, vaut une aumône : on peut donner sans rien dépenser.",
      source: "Extrait d'un hadith rapporté par al-Bukhârî et Muslim, d'après Abû Hurayra.",
      kind: 'hadith',
    },
    tokens: [
      { ar: 'الْكَلِمَةُ', fr: 'la parole', role: 'nom — défini — féminin — nominatif : début du mubtadaʾ', vocab: 'w2-kalima' },
      { ar: 'الطَّيِّبَةُ', fr: 'bonne', role: 'naʿt de الْكَلِمَةُ : même genre (ة), même définitude (ال), même cas (ـُ)', vocab: 'w2-tayyib' },
      { ar: 'صَدَقَةٌ', fr: 'une aumône', role: 'khabar — indéfini — nominatif ـٌ', vocab: 'w2-sadaqa' },
    ],
    vocabulary: [
      {
        id: 'w2-kalima', ar: 'كَلِمَة', fr: 'mot ; parole', type: 'nom', root: 'ك ل م', gender: 'f', plural: 'كَلِمَات',
        family: [
          { ar: 'كَلَامٌ', fr: 'la parole, les propos' },
          { ar: 'تَكَلَّمَ', fr: 'il a parlé' },
        ],
      },
      {
        id: 'w2-tayyib', ar: 'طَيِّب', fr: 'bon, agréable ; pur', type: 'adjectif', root: 'ط ي ب',
        note: "Au féminin : طَيِّبَةٌ. Se dit d'une personne (gentille, bienveillante), d'un plat (bon), d'une odeur (agréable).",
        family: [{ ar: 'طِيبٌ', fr: 'parfum' }],
      },
      {
        id: 'w2-sadaqa', ar: 'صَدَقَة', fr: 'aumône (volontaire)', type: 'nom', root: 'ص د ق', gender: 'f', plural: 'صَدَقَات',
        note: "À distinguer de الزَّكَاةُ, l'aumône obligatoire.",
        family: [
          { ar: 'صِدْقٌ', fr: 'sincérité, vérité' },
          { ar: 'صَادِقٌ', fr: 'sincère' },
          { ar: 'صَدِيقٌ', fr: 'ami' },
        ],
      },
    ],
    focus: {
      ruleId: 'G3',
      isNew: false,
      intro: [
        "Trois mots… mais toujours deux piliers ! الطَّيِّبَةُ porte ال, comme الْكَلِمَةُ : c'est un **naʿt** (adjectif épithète) qui la qualifie. Ensemble, الْكَلِمَةُ الطَّيِّبَةُ « la bonne parole » forment tout le mubtadaʾ.",
        "صَدَقَةٌ, lui, est indéfini : c'est le khabar. On découpe donc : الْكَلِمَةُ الطَّيِّبَةُ | صَدَقَةٌ.",
      ],
      sections: [
        {
          heading: 'Naʿt ou khabar ? La définitude décide',
          body: ["Avec les mêmes mots, l'article ال change tout :"],
          examples: [
            { ar: 'الْكَلِمَةُ الطَّيِّبَةُ', fr: 'la bonne parole', note: "groupe nominal : l'adjectif reprend ال → naʿt" },
            { ar: 'الْكَلِمَةُ طَيِّبَةٌ', fr: 'La parole est bonne.', note: 'phrase : adjectif indéfini → khabar' },
            { ar: 'كَلِمَةٌ طَيِّبَةٌ', fr: 'une bonne parole', note: 'groupe nominal indéfini : le naʿt est indéfini lui aussi' },
          ],
        },
        {
          heading: "Le naʿt s'accorde en tout",
          body: [
            'Le naʿt suit son nom et prend la même forme que lui : même **genre**, même **définitude**, même **cas**. Après une préposition, il passe donc lui aussi au génitif :',
          ],
          examples: [
            { ar: 'فِي الْبَيْتِ الْكَبِيرِ', fr: 'dans la grande maison', note: 'الْبَيْتِ et الْكَبِيرِ : tous deux au génitif' },
            { ar: 'عَلَى الْحَجَرِ الصَّغِيرِ', fr: 'sur la petite pierre' },
            { ar: 'مِنَ الْمَدْرَسَةِ الْكَبِيرَةِ', fr: 'de la grande école', note: 'féminin + défini + génitif' },
          ],
        },
        {
          heading: 'Un mubtadaʾ en plusieurs mots',
          body: ['Le mubtadaʾ peut être un groupe nom + naʿt. Ici, le khabar est le premier mot **indéfini** qui suit :'],
          examples: [
            { ar: 'الْبَيْتُ الْكَبِيرُ جَمِيلٌ', fr: 'La grande maison est belle.' },
            { ar: 'الْمَدْرَسَةُ الْكَبِيرَةُ جَمِيلَةٌ', fr: 'La grande école est belle.', note: 'naʿt et khabar au féminin' },
          ],
        },
      ],
    },
    exercises: [
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Dans الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ, quel est le khabar ?',
        choices: ['الطَّيِّبَةُ', 'صَدَقَةٌ', 'الْكَلِمَةُ'],
        answer: 1,
        explanation: "صَدَقَةٌ est indéfini : c'est l'information donnée sur « la bonne parole ». الطَّيِّبَةُ, défini comme الْكَلِمَةُ, en est le naʿt.",
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Quel est le rôle de الطَّيِّبَةُ dans le hadith ?',
        choices: ['khabar', 'mubtadaʾ', 'naʿt (adjectif épithète) de الْكَلِمَةُ'],
        answer: 2,
        explanation: "Il suit الْكَلِمَةُ et s'accorde avec lui en genre, en définitude et en cas : c'est un naʿt. Nom + naʿt forment ensemble le mubtadaʾ.",
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Traduis : الْكَلِمَةُ طَيِّبَةٌ',
        choices: ['La bonne parole', 'La parole est bonne.', 'Une bonne parole'],
        answer: 1,
        explanation: "طَيِّبَةٌ est indéfini alors que الْكَلِمَةُ est défini : ce n'est pas un naʿt mais un khabar. C'est une phrase complète.",
      },
      {
        type: 'qcm', skill: 'grammaire',
        prompt: 'Complète : فِي الْبَيْتِ ـــــ (dans la grande maison)',
        choices: ['الْكَبِيرُ', 'كَبِيرٍ', 'الْكَبِيرِ'],
        answer: 2,
        explanation: 'Le naʿt prend la même forme que son nom : défini (ال) et au génitif (ـِ), comme الْبَيْتِ après فِي.',
      },
      {
        type: 'qcm', skill: 'vocabulaire',
        prompt: 'Que signifie صَدَقَةٌ ?',
        choices: ['amitié', 'sincérité', 'aumône', 'parole'],
        answer: 2,
        explanation: "صَدَقَةٌ = aumône (volontaire). Même racine ص د ق : صِدْقٌ (sincérité), صَدِيقٌ (ami).",
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Écris avec les voyelles : une bonne parole.',
        answers: ['كَلِمَةٌ طَيِّبَةٌ'],
        harakat: true,
        hint: 'Nom indéfini + naʿt indéfini, tous deux au nominatif.',
        explanation: "Le nom est indéfini (tanwīn) : le naʿt l'est aussi, et prend ة pour s'accorder au féminin : كَلِمَةٌ طَيِّبَةٌ.",
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Écris avec les voyelles : « la grande école ».',
        answers: ['الْمَدْرَسَةُ الْكَبِيرَةُ'],
        harakat: true,
        hint: 'Le naʿt reprend ال et ة.',
        explanation: "Nom défini → naʿt défini ; nom féminin → naʿt féminin : الْمَدْرَسَةُ الْكَبِيرَةُ. Sans ال sur l'adjectif (الْمَدْرَسَةُ كَبِيرَةٌ), on aurait une phrase : « l'école est grande ».",
      },
    ],
    culture:
      "Le hadith complet énumère des « aumônes » qui ne coûtent rien : rendre la justice entre deux personnes, aider quelqu'un à monter sur sa monture ou à y charger ses affaires, chaque pas vers la prière, écarter de la route ce qui gêne… et « la bonne parole est une aumône ».",
    takeaway:
      "Le naʿt suit le nom et s'accorde avec lui en tout, y compris avec ال. Nom + naʿt forment un seul bloc : الْكَلِمَةُ الطَّيِّبَةُ est tout entier le mubtadaʾ.",
  },

  // ───────────────────────────── JOUR 14 : BILAN ─────────────────────────────
  {
    kind: 'bilan',
    day: 14,
    week: 2,
    module: 1,
    title: 'Bilan de la semaine 2',
    intro:
      "Une semaine bien remplie : tout le passé, les prépositions et le génitif, et l'adjectif épithète. À toi de jouer ! Chaque réponse est expliquée.",
    exercises: [
      { type: 'qcm', skill: 'vocabulaire', prompt: 'حَصَدَ signifie…', choices: ['il a semé', 'il a récolté', 'il a trouvé', "il s'est efforcé"], answer: 1, explanation: 'حَصَدَ = il a récolté (J8 : مَنْ زَرَعَ حَصَدَ). « Il a semé » = زَرَعَ.' },
      { type: 'qcm', skill: 'vocabulaire', prompt: 'نَقْشٌ signifie…', choices: ['pierre', 'jeune âge', 'gravure', 'temps'], answer: 2, explanation: 'نَقْشٌ = gravure, inscription (J10 : كَالنَّقْشِ عَلَى الْحَجَرِ).' },
      { type: 'qcm', skill: 'vocabulaire', prompt: 'Que signifie الْإِيمَانُ ?', choices: ['la foi', 'la pudeur', 'la sécurité', 'la vie'], answer: 0, explanation: 'الْإِيمَانُ = la foi (J11). La pudeur = الْحَيَاءُ ; la sécurité = الْأَمْنُ ; la vie = الْحَيَاةُ.' },
      { type: 'qcm', skill: 'vocabulaire', prompt: 'Quel mot signifie « mot, parole » ?', choices: ['صَدَقَةٌ', 'حَيَاءٌ', 'كَلِمَةٌ'], answer: 2, explanation: 'كَلِمَةٌ = mot, parole (J13). صَدَقَةٌ = aumône ; حَيَاءٌ = pudeur.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Complète : الْكِتَابُ عَلَى ـــــ (Le livre est sur la pierre.)', choices: ['الْحَجَرُ', 'الْحَجَرِ', 'الْحَجَرَ'], answer: 1, explanation: 'Après la préposition عَلَى, le nom est au génitif : ـِ sur un mot défini.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Quel est le khabar de الْكِتَابُ فِي الْبَيْتِ (Le livre est dans la maison) ?', choices: ['فِي الْبَيْتِ', 'الْبَيْتِ', 'الْكِتَابُ'], answer: 0, explanation: 'Le khabar est le groupe préposition + nom فِي الْبَيْتِ : un shibh jumla, comme مِنْ ذَهَبٍ.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Comment écrit-on لِـ + الْوَلَدِ (pour le garçon) ?', choices: ['لِالْوَلَدِ', 'لِ الْوَلَدِ', 'لِلْوَلَدِ'], answer: 2, explanation: "لِـ se colle au mot et fait tomber l'alif de l'article : لِلْوَلَدِ." },
      { type: 'qcm', skill: 'grammaire', prompt: 'Comment dit-on « comme une pierre » ?', choices: ['كَحَجَرٍ', 'كَحَجَرٌ', 'كَالْحَجَرٍ'], answer: 0, explanation: 'كَـ est une préposition collée ; le nom indéfini qui suit prend le génitif ـٍ. Jamais ال et le tanwīn ensemble.' },
      { type: 'qcm', skill: 'grammaire', prompt: 'Traduis : الْكَلِمَةُ الطَّيِّبَةُ', choices: ['La parole est bonne.', 'la bonne parole', 'une bonne parole'], answer: 1, explanation: "L'adjectif reprend ال : c'est un naʿt. Groupe nominal, pas une phrase." },
      { type: 'qcm', skill: 'grammaire', prompt: 'Laquelle de ces formes est correcte ?', choices: ['مِنَ الْإِيمَانِ', 'مِنْ الْإِيمَانِ', 'مِنَ الْإِيمَانُ'], answer: 0, explanation: 'Devant ال, مِنْ prend la voyelle de liaison a ; et le nom qui suit est au génitif ـِ.' },
      { type: 'qcm', skill: 'conjugaison', prompt: "Comment dit-on « j'ai trouvé » ?", choices: ['وَجَدْتَ', 'وَجَدْتُ', 'وَجَدَتْ', 'وَجَدْنَا'], answer: 1, explanation: 'ـْتُ = je : وَجَدْتُ. وَجَدْتَ = tu (masc.) ; وَجَدَتْ = elle ; وَجَدْنَا = nous.' },
      { type: 'qcm', skill: 'conjugaison', prompt: 'Que signifie زَرَعُوا ?', choices: ['nous avons semé', 'elles ont semé', 'ils ont semé', 'vous avez semé'], answer: 2, explanation: "ـُوا = ils (avec l'alif de protection). Nous = زَرَعْنَا ; elles = زَرَعْنَ ; vous = زَرَعْتُمْ." },
      { type: 'qcm', skill: 'conjugaison', prompt: 'Comment dit-on « elles ont récolté » ?', choices: ['حَصَدْنَا', 'حَصَدُوا', 'حَصَدَتْ', 'حَصَدْنَ'], answer: 3, explanation: 'ـْنَ = elles : حَصَدْنَ. Avec ا (حَصَدْنَا), ce serait « nous » ; حَصَدَتْ = elle.' },
      {
        type: 'saisie', skill: 'conjugaison',
        prompt: 'Conjugue كَتَبَ avec أَنْتِ (tu as écrit, à une femme).',
        answers: ['كَتَبْتِ'],
        harakat: true,
        hint: 'Terminaison ـْتِ',
        explanation: 'أَنْتِ → ـْتِ, avec une kasra : كَتَبْتِ.',
      },
      {
        type: 'saisie', skill: 'grammaire',
        prompt: 'Écris avec les voyelles : sur une pierre.',
        answers: ['عَلَى حَجَرٍ'],
        harakat: true,
        hint: 'Génitif indéfini : ـٍ',
        explanation: 'Après عَلَى, le nom indéfini prend le génitif en ـٍ : عَلَى حَجَرٍ.',
      },
      {
        type: 'saisie', skill: 'vocabulaire',
        prompt: 'Écris en arabe : il a trouvé.',
        answers: ['وَجَدَ'],
        harakat: false,
        hint: 'Racine و ج د',
        explanation: 'وَجَدَ = il a trouvé (J12 : مَنْ جَدَّ وَجَدَ).',
      },
    ],
  },
];
