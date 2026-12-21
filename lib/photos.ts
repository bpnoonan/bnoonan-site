export type Photo = { src: string; w: number; h: number; alt: string; caption?: string };

const p = (name: string, w: number, h: number, alt: string, caption?: string): Photo => ({
  src: `/photos/${name}.jpg`, w, h, alt, caption,
});

// In captions, wrap scientific names in *asterisks* to italicize them.
export const photos = {
  tinctoriusYellowHead: p('tinctorius-yellow-head', 1800, 1350, 'Dyeing poison frog with a black body, pale blue reticulation and a yellow head', '*Dendrobates tinctorius*'),
  tinctoriusBlue: p('tinctorius-blue', 1800, 1350, 'All-blue morph of the dyeing poison frog with black spots on leaf litter', '*Dendrobates tinctorius*, blue morph'),
  tinctoriusReticulate: p('tinctorius-yellow-reticulate', 1800, 1173, 'Dyeing poison frog with yellow reticulated pattern on a dark leaf', '*Dendrobates tinctorius*'),
  clayModels: p('clay-models', 1350, 1800, 'Tray of clay frog models painted in local and novel color patterns', 'Clay models used in field predation experiments'),
  auratusGreen: p('auratus-green-black', 1626, 1800, 'Green-and-black poison frog perched on a rock', '*Dendrobates auratus*'),
  auratusBlackGreen: p('auratus-black-green', 1350, 1800, 'Black poison frog with bright green bands in leaf litter', '*Dendrobates auratus*'),
  auratusBrown: p('auratus-brown-bronze', 1800, 1350, 'Brown and bronze color form of the green-and-black poison frog', '*Dendrobates auratus*, brown–bronze form'),
  auratusSpotted: p('auratus-dark-spotted', 1350, 1800, 'Dark poison frog with green spots among dead leaves', '*Dendrobates auratus*'),
  aposematicSnake: p('aposematic-snake', 1800, 1173, 'Red and black banded pipe snake, Anilius scytale, coiled on a leaf', '*Anilius scytale*'),
  pitviper: p('pitviper', 1800, 1197, 'Two-striped forest pitviper, Bothrops bilineatus, coiled on a branch', '*Bothrops bilineatus*'),
  glassFrogs: p('glass-frogs', 1350, 1800, 'Two translucent green glass frogs on a fern', 'Glass frogs (Centrolenidae)'),
  frogWithYoung: p('frog-carrying-young', 1800, 1350, 'Stefania evansi carrying developing young on its back', '*Stefania evansi* carrying its young'),
  fieldCamp: p('field-camp', 1800, 1350, 'Researcher processing samples at a table in a forest field camp', 'Field camp'),
  briceField: p('brice-guiana-shield', 1800, 1350, 'Brice Noonan standing on a rock outcrop above an expanse of rainforest', 'Brice Noonan in the field'),
  students: p('students-field-course', 1800, 1800, 'A group of students standing among the buttress roots of a giant tropical tree', 'Students on a tropical field course'),
};
