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
