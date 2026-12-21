import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui';

export const metadata: Metadata = { title: 'People' };

const students = [
  { name: 'Tyler Brock', degree: 'Ph.D. 2026', topic: 'River capture and the genomics of salamanders in northeastern Georgia', now: 'Instructional faculty, Sewanee: The University of the South' },
  { name: 'J.P. Lawrence', degree: 'Ph.D. 2019', topic: 'Predator behavior and polymorphic, aposematic poison frogs (Dendrobates, Oophaga); STRI fellowship 2013, NSF EAPSI 2015', now: 'Lecturer, Michigan State University' },
  { name: 'Renan Bosque', degree: 'Ph.D. 2019', topic: 'Coral snake color-pattern mimicry by harmless snakes in Brazil', now: 'Assistant Professor, Southwestern Oklahoma State University' },
  { name: 'Ísis da Costa Arantes', degree: 'Ph.D. 2019', topic: 'Biodiversity and habitat fragmentation in the Brazilian Cerrado', now: 'Instructor, University of Mississippi' },
  { name: 'Marcella Gonçalves Santos', degree: 'Ph.D. 2019', topic: 'Diversification of fishes of the Xingu River before its damming', now: 'Assistant Professor, Southwestern Oklahoma State University' },
  { name: 'Andrew Snyder', degree: 'Ph.D. 2018', topic: 'Diversity and evolutionary history of the Guiana Shield herpetofauna', now: 'Key Biodiversity Area Coordinator, Re:wild' },
  { name: 'Tim Colston', degree: 'Ph.D. 2017', topic: 'Neotropical phylogeography and snake gut microbiomes; Fulbright (Ethiopia), NSF DDIG', now: 'Assistant Professor, University of Puerto Rico, Mayagüez' },
  { name: 'Stuart Nielsen', degree: 'Ph.D. 2016', topic: 'Phylogeography of southern African lizards; Fulbright (South Africa), NSF DDIG', now: 'Assistant Professor, Louisiana State University Shreveport' },
  { name: 'Jason Jackson', degree: 'M.S. 2013', topic: 'Speciation in Malagasy ants', now: 'Ph.D., University of Alabama' },
  { name: 'Robert Hataway', degree: 'Ph.D. 2011', topic: 'Fragmentation and hurricane impacts on a Gulf Coast endemic wolf spider', now: 'Associate Professor, Samford University' },
  { name: 'Ken Sterling', degree: 'M.S. 2011', topic: 'Population structure and conservation of the Yazoo darter', now: 'U.S. Forest Service' },
  { name: 'Nicole Lewis (Boyle)', degree: 'M.S. 2011', topic: 'Diversity and history of a widespread Malagasy ant', now: 'Instructor, University of Mississippi' },
  { name: 'Aaron Comeault', degree: 'M.S. 2010', topic: 'Phenotypic evolution and predation in poison frogs', now: 'Lecturer, Bangor University' },
];


export default function People() {
  return (
    <>
      <PageHeader
        eyebrow="People"
        title="Lab members"
        intro={<p>Thirteen graduate students have completed degrees in my lab, and most now hold university faculty positions.</p>}
      />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-3xl">Former graduate students</h2>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-xl bg-moss/15 sm:grid-cols-2">
          {students.map((s) => (
            <li key={s.name} className="bg-paper p-5 sm:[&:last-child:nth-child(odd)]:col-span-2">
              <p className="font-display text-lg text-ink">
                {s.name} <span className="font-sans text-sm text-muted">· {s.degree}</span>
              </p>
              <p className="mt-1 text-sm text-ink/80">{s.topic}</p>
              <p className="mt-1 text-sm text-signal-dark">Now: {s.now}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
