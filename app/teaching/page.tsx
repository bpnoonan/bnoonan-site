import type { Metadata } from 'next';
import { Eyebrow, Figure, PageHeader } from '@/components/ui';
import { photos } from '@/lib/photos';

export const metadata: Metadata = { title: 'Teaching' };

const courses = {
  undergraduate: ['Evolution', 'Genetics', 'Herpetology', 'Biology of Invasive Species', 'Biology of the Caribbean', 'Island Biogeography', 'Introductory Biology (team-taught, 750–850 students)'],
  graduate: ['Techniques in Molecular Systematics', 'Phylogenetic Systematics', 'Phylogeography'],
};

export default function Teaching() {
  return (
    <>
      <PageHeader eyebrow="Teaching" title="Courses taught where the biology is" />
      <section className="bg-forest text-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-4 lg:grid-cols-[1fr_1fr]">
          <div>
            <Eyebrow dark>Field courses</Eyebrow>
            <div className="prose-body mt-5 leading-relaxed text-paper/80">
              <p>
                Since 2011 I have led two study-abroad courses of my own design, <em>Biology of the Caribbean</em> and{' '}
                <em>Island Biogeography</em>, thirteen times. Most were taught aboard ship, with each port call used as a field
                site, taking up to eighteen undergraduates on two intensive weeks of fieldwork. Because the itinerary changed from
                year to year, each offering was rebuilt around a new set of islands, habitats and field exercises.
              </p>
              <p>
                From 2011 to 2014 I also led <em>Exotic in Miami: Biology of Invasive Species</em>, a two-week field course in
                South Florida.
              </p>
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-signal">Undergraduate</p>
                <ul className="mt-3 space-y-1 text-sm text-paper/80">{courses.undergraduate.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-signal">Graduate</p>
                <ul className="mt-3 space-y-1 text-sm text-paper/80">{courses.graduate.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            </div>
          </div>
          <Figure photo={photos.students} sizes="(min-width: 1024px) 50vw, 100vw" className="[&_figcaption]:text-paper/60" />
        </div>
      </section>
    </>
  );
}
