import type { GlossaryTerm } from '../domain/types';

// Lexique des termes de grammaire. Chaque terme est souligné dans les textes (définition au survol)
// et présenté en encadré le jour de sa première apparition. Ce jour est calculé automatiquement.

export const glossary: GlossaryTerm[] = [
  {
    id: 'jumla-ismiyya', term: 'phrase nominale', ar: 'الْجُمْلَةُ الِاسْمِيَّةُ', fr: 'phrase qui commence par un nom',
    def: 'Phrase qui commence par un nom et se compose d\'un mubtadaʾ et d\'un khabar, sans verbe « être ».',
    match: ['phrase nominale', 'phrases nominales'],
  },
  {
    id: 'mubtada', term: 'mubtadaʾ', ar: 'الْمُبْتَدَأُ', fr: 'le sujet (de la phrase nominale)',
    def: 'Le nom par lequel commence la phrase nominale : ce dont on parle, ce que l\'on va définir ou décrire. À ne pas confondre avec le fāʿil, « celui qui fait l\'action » dans une phrase verbale.',
  },
  {
    id: 'khabar', term: 'khabar', ar: 'الْخَبَرُ', fr: "l'information, le prédicat",
    def: 'Ce que l\'on dit du mubtadaʾ. Dans الْعِلْمُ نُورٌ, le khabar est نُورٌ.',
  },
  {
    id: 'fail', term: 'fāʿil', ar: 'الْفَاعِلُ', fr: "le sujet du verbe, l'agent",
    def: 'Celui qui fait l\'action, dans une phrase verbale. Il peut être contenu dans le verbe : صَبَرَ = « il a patienté ».',
  },
  {
    id: 'marfu', term: 'nominatif', ar: 'مَرْفُوعٌ', fr: 'cas en « u »',
    def: 'Le cas du mubtadaʾ, du khabar et du fāʿil. Marque : ـُ (défini) ou ـٌ (indéfini).',
    match: ['nominatif', 'marfūʿ'],
  },
  {
    id: 'majrur', term: 'génitif', ar: 'مَجْرُورٌ', fr: 'cas en « i »',
    def: 'Le cas du nom après une préposition et du 2ᵉ terme d\'une annexion. Marque : ـِ (défini) ou ـٍ (indéfini).',
    match: ['génitif', 'majrūr'],
  },
  {
    id: 'tanwin', term: 'tanwīn', ar: 'التَّنْوِينُ', fr: 'voyelle finale doublée',
    def: 'Voyelle finale doublée (ـٌ ـٍ ـً), prononcée -un, -in, -an. Elle marque un nom indéfini.',
  },
  {
    id: 'marifa', term: 'défini', ar: 'مَعْرِفَةٌ', fr: 'déterminé (le, la)',
    def: 'Un nom est défini quand il porte ال, un pronom suffixe, ou qu\'il est le 1ᵉʳ terme d\'une annexion définie. Son contraire : indéfini (نَكِرَةٌ).',
    match: ['défini', 'indéfini'],
  },
  {
    id: 'harakat', term: 'ḍamma', ar: 'الضَّمَّةُ', fr: 'voyelle brève u (ـُ)',
    def: 'Petite boucle au-dessus de la lettre : son « u ». Marque du nominatif.',
  },
  {
    id: 'kasra', term: 'kasra', ar: 'الْكَسْرَةُ', fr: 'voyelle brève i (ـِ)',
    def: 'Petit trait sous la lettre : son « i ». Marque du génitif.',
  },
  {
    id: 'fatha', term: 'fatḥa', ar: 'الْفَتْحَةُ', fr: 'voyelle brève a (ـَ)',
    def: 'Petit trait au-dessus de la lettre : son « a ».',
  },
  {
    id: 'sukun', term: 'sukūn', ar: 'السُّكُونُ', fr: 'absence de voyelle (ـْ)',
    def: 'Petit rond au-dessus de la lettre : la consonne ne porte aucune voyelle.',
  },
  {
    id: 'ta-marbuta', term: 'tāʾ marbūṭa', ar: 'التَّاءُ الْمَرْبُوطَةُ', fr: 'le « ة » du féminin',
    def: 'Lettre ة en fin de mot, la marque la plus fréquente du féminin : حِكْمَةٌ, كَبِيرَةٌ.',
  },
  {
    id: 'naat', term: 'naʿt', ar: 'النَّعْتُ', fr: "l'adjectif épithète",
    def: 'Adjectif placé après le nom qu\'il qualifie. Il s\'accorde avec lui en genre, en nombre, en définitude et en cas : الْكَلِمَةُ الطَّيِّبَةُ.',
    match: ['naʿt', 'adjectif épithète'],
  },
  {
    id: 'fil-madi', term: 'passé', ar: 'الْفِعْلُ الْمَاضِي', fr: 'le temps du passé (accompli)',
    def: 'Temps de l\'action accomplie. Sa forme « il » (صَبَرَ) est la forme de base du verbe, celle du dictionnaire.',
    match: ['al-māḍī'],
  },
  {
    id: 'jadhr', term: 'jadhr', ar: 'الْجَذْرُ', fr: 'la racine',
    def: 'Les trois consonnes qui portent le sens de toute une famille de mots : ك ت ب → كَتَبَ, كِتَابٌ, كَاتِبٌ.',
  },
  {
    id: 'harf-jarr', term: 'ḥarf jarr', ar: 'حَرْفُ جَرٍّ', fr: 'une préposition',
    def: 'Petit mot (فِي، مِنْ، عَلَى، بِـ…) qui met le nom suivant au génitif.',
  },
  {
    id: 'shibh-jumla', term: 'shibh jumla', ar: 'شِبْهُ جُمْلَةٍ', fr: '« quasi-phrase »',
    def: 'Groupe préposition + nom (مِنْ ذَهَبٍ) qui peut jouer le rôle de khabar.',
  },
  {
    id: 'idafa', term: 'iḍāfa', ar: 'الْإِضَافَةُ', fr: "l'annexion (« le X de Y »)",
    def: 'Deux noms collés pour dire « le X de Y » : مِفْتَاحُ الْفَرَجِ, « la clé de la délivrance ».',
    match: ['iḍāfa', 'annexion'],
  },
  {
    id: 'mudaf-ilayh', term: 'muḍāf ilayh', ar: 'الْمُضَافُ إِلَيْهِ', fr: "le 2ᵉ terme de l'annexion",
    def: 'Le complément dans une annexion (« de Y »). Il est toujours au génitif.',
  },
  {
    id: 'mudaf', term: 'muḍāf', ar: 'الْمُضَافُ', fr: "le 1ᵉʳ terme de l'annexion",
    def: 'La chose possédée ou précisée (« le X »). Elle ne prend jamais ال ni le tanwīn.',
  },
  {
    id: 'jumla-filiyya', term: 'phrase verbale', ar: 'الْجُمْلَةُ الْفِعْلِيَّةُ', fr: 'phrase qui commence par un verbe',
    def: 'Phrase qui commence par un verbe, suivi de son fāʿil : عَادَتْ حَلِيمَةُ « Halîma est revenue ». Elle sera étudiée au module 2.',
    match: ['phrase verbale', 'phrases verbales'],
  },
  {
    id: 'zarf', term: 'ẓarf', ar: 'الظَّرْفُ', fr: 'complément de temps ou de lieu',
    def: 'Mot qui situe dans le temps ou l\'espace (قَبْلَ avant, بَعْدَ après, فَوْقَ au-dessus…). Le nom qui le suit se met au génitif, comme dans une annexion.',
  },
  {
    id: 'diptote', term: 'diptote', ar: 'الْمَمْنُوعُ مِنَ الصَّرْفِ', fr: 'nom « à deux cas », sans tanwīn',
    def: 'Nom qui ne prend jamais le tanwīn (beaucoup de noms propres, certains pluriels) : حَلِيمَةُ et non حَلِيمَةٌ.',
    match: ['diptote', 'diptotes'],
  },
  {
    id: 'damir', term: 'pronom suffixe', ar: 'الضَّمِيرُ الْمُتَّصِلُ', fr: 'pronom collé au mot',
    def: 'Pronom qui se colle à la fin d\'un nom (ـكَ, ـهُ, ـهَا…) pour dire « ton », « son »… : لِسَانُكَ.',
    match: ['pronom suffixe', 'pronoms suffixes'],
  },
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Toutes les formes repérables, les plus longues d'abord (« muḍāf ilayh » avant « muḍāf »). */
const forms = glossary
  .flatMap((t) => [t.term, ...(t.match ?? [])].map((f) => ({ f, t })))
  .filter((x, i, all) => all.findIndex((y) => y.f === x.f) === i)
  .sort((a, b) => b.f.length - a.f.length);

const byForm = new Map(forms.map((x) => [x.f.toLowerCase(), x.t]));

/** Repère les termes du lexique (mot entier, insensible à la casse). */
export const TERM_RE = new RegExp(`(?<![\\p{L}])(${forms.map((x) => escape(x.f)).join('|')})(?![\\p{L}])`, 'giu');

export const termFor = (form: string) => byForm.get(form.toLowerCase());

export const termsIn = (text: string): GlossaryTerm[] => {
  const found: GlossaryTerm[] = [];
  for (const m of text.matchAll(TERM_RE)) {
    const t = termFor(m[1]);
    if (t && !found.includes(t)) found.push(t);
  }
  return found;
};
