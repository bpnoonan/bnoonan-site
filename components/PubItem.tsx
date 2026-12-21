import { splitTaxa, type Pub } from '@/lib/pubs';

function Title({ text }: { text: string }) {
  return <>{splitTaxa(text).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</>;
}

function Authors({ text }: { text: string }) {
  // Bold the author's own name wherever it appears.
  const parts = text.split(/(Noonan,?\s*B\.?\s*P?\.?|B\.\s?P\.\s?Noonan\*?)/g);
  return (
    <>
      {parts.map((p, i) =>
        /Noonan/.test(p) ? <strong key={i} className="font-semibold text-ink">{p}</strong> : <span key={i}>{p}</span>,
      )}
    </>
  );
}

export function PubItem({ pub, compact = false }: { pub: Pub; compact?: boolean }) {
  return (
    <article className="group">
      <h3 className={`font-display leading-snug text-ink ${compact ? 'text-lg' : 'text-[1.1rem]'}`}>
        {pub.doi ? (
          <a href={`https://doi.org/${pub.doi}`} className="decoration-signal-dark/40 underline-offset-4 hover:underline">
            <Title text={pub.title} />
          </a>
        ) : (
          <Title text={pub.title} />
        )}
      </h3>
      {!compact && (
        <p className="mt-1 text-sm text-muted">
          <Authors text={pub.authors} /> ({pub.year})
        </p>
      )}
      <p className="mt-0.5 text-sm italic text-muted">
        {pub.venue}
        {compact && <span className="not-italic"> · {pub.year}</span>}
      </p>
      {pub.note && <p className="mt-0.5 text-xs text-muted">{pub.note}</p>}
      <div className="mt-1.5 flex flex-wrap gap-2 text-xs">
        {pub.doi && (
          <a href={`https://doi.org/${pub.doi}`} className="rounded border border-moss/25 px-2 py-0.5 text-moss hover:border-signal-dark hover:bg-signal/15">
            Journal
          </a>
        )}
        {pub.rg && (
          <a href={pub.rg} className="rounded border border-moss/25 px-2 py-0.5 text-moss hover:border-signal-dark hover:bg-signal/15">
            {pub.pdf ? 'PDF (ResearchGate)' : 'ResearchGate'}
          </a>
        )}
      </div>
    </article>
  );
}
