'use client';

import { useMemo, useState } from 'react';
import { PubItem } from '@/components/PubItem';
import { TAG_LABELS, type Pub } from '@/lib/pubs';

export function PubList({ pubs }: { pubs: Pub[] }) {
  const [tag, setTag] = useState<string>('all');
  const [q, setQ] = useState('');

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return pubs.filter(
      (p) =>
        (tag === 'all' || p.tags.includes(tag)) &&
        (!needle || `${p.title} ${p.authors} ${p.venue} ${p.year}`.toLowerCase().includes(needle)),
    );
  }, [pubs, tag, q]);

  const tags = ['all', ...Object.keys(TAG_LABELS).filter((t) => t !== 'other')];

  return (
    <div>
      <div className="sticky top-[52px] z-30 -mx-5 border-b border-moss/15 bg-paper/95 px-5 py-4 backdrop-blur">
        <div className="flex flex-wrap items-center gap-2">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              aria-pressed={tag === t}
              className={`rounded-full border px-3 py-1 text-sm transition ${
                tag === t ? 'border-forest bg-forest text-paper' : 'border-moss/25 text-moss hover:border-moss'
              }`}
            >
              {t === 'all' ? 'All' : TAG_LABELS[t]}
            </button>
          ))}
          <label className="ml-auto w-full sm:w-64">
            <span className="sr-only">Search publications</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search title, author, journal…"
              className="w-full rounded-full border border-moss/25 bg-white px-4 py-1.5 text-sm outline-none focus:border-signal-dark"
            />
          </label>
        </div>
        <p className="mt-2 text-xs text-muted" aria-live="polite">
          {shown.length} of {pubs.length} publications
        </p>
      </div>

      <div className="mt-6">
        <ul className="divide-y divide-moss/15">
          {shown.map((p) => (
            <li key={p.id} className="py-6">
              <PubItem pub={p} />
            </li>
          ))}
        </ul>
        {shown.length === 0 && <p className="py-12 text-muted">No publications match.</p>}
      </div>
    </div>
  );
}
