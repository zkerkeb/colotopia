/**
 * The first French catalogue was seeded without accents ("Sapin de Noel decore a imprimer").
 * Restore them when publishing; the database and the mobile feed keep their stored values.
 * Only words with a single possible spelling belong in WORDS. Ambiguous ones need a phrase.
 */
const WORDS = new Map(`
accordéon ailée ailées amérique âne araignée araignées arène attentionnée aventurière
bébé bébés bélier bethléem bibliothécaire boréale boulangère
cathédrale chaîne château châteaux chaumière cheminée chèvre comète créateur créative crêpes crête crinière
décor décoré décorée décoratif décoration décorations déco désert détaillé détaillée détaillés détective déterminée drôle
éclot écureuil écureuils écuyère égypte égyptien électricienne électrique élégant élégante éléphant éléphants
enchanté enchantée énergie enneigées entraînement entrecroisées enveloppée épice épices épineux espiègle étang été étoile étoiles
fantôme fantômes fée fées féroce fête fêtes flûte forêt forêts française fusée fusées
gâteau gâteaux géant géante gémeaux géométrie géométrique géométriques glacée grèce
hantée hélicoptère hérisson hérissons héros héroïne
île îles infirmière ingénieure inspirée
jardinière karaté karatéka
légumes mécanicienne méditation méduse mélodieux mères mosaïque mosaïques mouchetée
noël norvège océan océans orchidée orchidées ornées
pachycéphalosaure pâques passionnée père planète planètes pompière près primevère primevères ptérodactyle
qualité rivière sacrée samouraï scène shérif sirène sirènes sorcière sorcières système
télécharge télescope tempête tête théière traîneau très trésor trésors tricératops
vélo vélociraptor vétérinaire zèbre
`.trim().split(/\s+/).map(word => [strip(word), word]));

const TYPOS = new Map([['encante', 'enchanté'], ['ensoleilee', 'ensoleillée'], ['telepate', 'télépathe']]);

const PHRASES: [RegExp, string][] = [
  [/\bmosai que\b/gi, 'mosaïque'],
  [/\betats-unis\b/gi, 'États-Unis'],
  [/\b(tasse de|cérémonie du) the\b/gi, '$1 thé'],
  [/\b(dans le) pre\b/gi, '$1 pré'],
  [/\b(donut) glace\b/gi, '$1 glacé'],
  [/\b(super-h[eé]ros) masque\b/gi, '$1 masqué'],
  [/\b(lotus) sacre\b/gi, '$1 sacré'],
  [/\b(village) hante\b/gi, '$1 hanté'],
  [/\b(skieur|chalet|hiver) enneige\b/gi, '$1 enneigé'],
  [/\b(arc-en-ciel|poisson|hippocampe|vitrail) colore\b/gi, '$1 coloré'],
  [/\bcote (?=bretonne\b)/g, 'côte '],
  [/\bCote (?=bretonne\b)/g, 'Côte '],
  [/\ba (?=(?:imprimer|colorier|fabriquer|découper|la|velo|vapeur|queue|crete)\b|l['’])/g, 'à '],
  [/\b3 a (?=8 ans\b)/g, '3 à '],
  // "Tapis d automne", "Licorne et l arc-en-ciel"
  [/(?<=[a-zà-ÿ] )([dl]) (?=(?:h(?:alloween|iver)|[aeiouéèêîœ][a-zà-ÿ]{2,}))/g, "$1'"],
];

function strip(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function restoreFrenchAccents(value: string): string {
  let text = value.normalize('NFC');
  for (const [pattern, replacement] of PHRASES) text = text.replace(pattern, replacement);
  return text.replace(/[A-Za-zÀ-ÖØ-öø-ÿ]+/g, word => {
    const lower = word.toLowerCase();
    const restored = WORDS.get(lower) ?? TYPOS.get(lower);
    if (!restored) return word;
    return word[0] === lower[0] ? restored : restored[0].toUpperCase() + restored.slice(1);
  });
}
