import Image from 'next/image';
import type { Photo } from '@/lib/photos';

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${dark ? 'text-signal' : 'text-signal-dark'}`}>
      {children}
    </p>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: React.ReactNode }) {
  return (
    <section className="bg-forest text-paper">
      <div className="mx-auto max-w-6xl px-5 pb-14 pt-16 sm:pt-20">
        <Eyebrow dark>{eyebrow}</Eyebrow>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
        {intro && <div className="mt-5 max-w-2xl text-lg text-paper/75">{intro}</div>}
      </div>
    </section>
  );
}

export function Figure({ photo, sizes, className = '', preload = false }: { photo: Photo; sizes: string; className?: string; preload?: boolean }) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-lg bg-forest-2">
        <Image src={photo.src} width={photo.w} height={photo.h} alt={photo.alt} sizes={sizes} preload={preload} className="h-full w-full object-cover" />
      </div>
      {photo.caption && (
        <figcaption className="mt-2 text-xs text-muted">
          {photo.caption.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}
        </figcaption>
      )}
    </figure>
  );
}
