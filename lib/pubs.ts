import data from '@/data/publications.json';

export type Pub = {
  id: number;
  year: number;
  authors: string;
  title: string;
  venue: string;
  doi?: string | null;
  rg?: string;
  pdf?: boolean;
  tags: string[];
  featured: boolean;
  note?: string;
};

export const pubs = (data as Pub[]).slice().sort((a, b) => b.year - a.year || a.id - b.id);

export const TAG_LABELS: Record<string, string> = {
  signals: 'Warning signals & mimicry',
  biogeography: 'Biogeography & speciation',
  phylogenetics: 'Phylogenetics & systematics',
  other: 'Other',
};

// Genus and species names that appear in publication titles. These are set in italics.
// Higher taxa (families, orders, tribes) and "spp." stay upright.
export const SCI_NAMES = [
  'Hyla chrysoscelis/versicolor',
  'Esox americanus vermiculatus',
  'Dendropsophus rubicundulus',
  'Dendropsophus gaucheri',
  'Dendropsophus minutus',
  'Dendropsophus',
  'Dendrobates tinctorius',
  'Dendrobates',
  'Anolis chrysolepis',
  'Anolis equestris',
  'Etheostoma raneyi',
  'Boana liliae',
  'Breviceps',
  'Sorghum bicolor',
  'Ptychadena',
  'Oxyrhopus',
  'Micrurus',
  'Strophurus',
  'Agkistrodon piscivorus',
  'Alophoixus pallidus',
  'Zonosaurus',
  'Tracheloptychus',
  'Didynamipus sjostedti',
  'Corallus',
  'Arctosa sancterosae',
  'Osteocephalus exophthalmus',
  'Osteocephalus',
  'Adenomera andreae',
  'Atelopus',
  'Hyalinobatrachium',
  'Atheris subocularis',
];

const SCI_RX = new RegExp(`(${SCI_NAMES.map((n) => n.replace(/[/]/g, '\\/')).join('|')})(?![a-z])`, 'g');

/** Split a title into plain and scientific-name segments (odd indices are names). */
export function splitTaxa(text: string): string[] {
  return text.split(SCI_RX);
}
