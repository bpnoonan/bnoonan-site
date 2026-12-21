import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui';
import { PubList } from '@/components/PubList';
import { pubs } from '@/lib/pubs';

export const metadata: Metadata = { title: 'Publications' };

export default function Publications() {
  return (
    <>
      <PageHeader
        eyebrow="Publications"
        title="Peer-reviewed papers, chapters and notes"
      />
      <div className="mx-auto max-w-4xl px-5 pb-20">
        <PubList pubs={pubs} />
      </div>
    </>
  );
}
