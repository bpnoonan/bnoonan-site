import Image from 'next/image';
import Link from 'next/link';
import { Eyebrow, Figure } from '@/components/ui';
import { PubItem } from '@/components/PubItem';
import { photos } from '@/lib/photos';
import { pubs } from '@/lib/pubs';

const themes = [
  {
    title: 'Warning signals & mimicry',
    href: '/research#poison-frogs',
    photo: photos.tinctoriusBlue,
    text: 'Why do toxic poison frogs come in so many colors when predators should punish anything unfamiliar? We combine field predation experiments, predator learning, skin chemistry and genomics to find out, and ask the same questions of coral snakes and their harmless mimics.',
  },
  {
    title: 'Biogeography & speciation',
    href: '/research#biogeography',
    photo: photos.briceField,
    text: 'How did the extraordinary diversity of the Guiana Shield, Amazonia and Madagascar arise? Comparative phylogeography of frogs, lizards, snakes and ants tests ideas about refugia, rivers and ancient land connections.',
  },
  {
    title: 'Phylogenetics & systematics',
    href: '/research#systematics',
    photo: photos.glassFrogs,
    text: 'Phylogenomic studies of lizards, snakes and amphibians, from the squamate tree of life to ancient gene-tree discordance deep in the amphibian tree, build the evolutionary framework that other questions depend on.',
  },
];


export default function Home() {
  const featured = pubs.filter((p) => p.featured && p.tags.includes('signals')).slice(0, 4);
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest text-paper">
        <div className="absolute inset-0 lg:left-1/3">
          <Image
            src={photos.tinctoriusYellowHead.src}
            alt={photos.tinctoriusYellowHead.alt}
            fill
            preload
            sizes="(min-width: 1024px) 67vw, 100vw"
            className="object-cover object-[60%_50%] opacity-45 lg:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/70 to-transparent lg:via-forest/20" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
          <Eyebrow dark>Evolutionary biology · Herpetology · Tropical field research</Eyebrow>
          <h1 className="mt-5 max-w-xl font-display text-5xl leading-[1.05] sm:text-6xl">
            How diversity arises, <span className="text-signal">and the colors that drive it.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-paper/80">
            I study the evolution of biological diversity, from the history of tropical faunas to the origin of species,
            with a growing focus on warning coloration as a driver of diversification.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium">
            <Link href="/research" className="rounded-full bg-signal px-5 py-2.5 text-forest transition hover:bg-paper">
              Explore the research
            </Link>
            <Link href="/publications" className="rounded-full border border-paper/40 px-5 py-2.5 transition hover:border-signal hover:text-signal">
              Publications
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-3xl px-5 py-20">
        <div>
          <Eyebrow>About</Eyebrow>
          <h2 className="mt-3 font-display text-3xl">Brice P. Noonan, Ph.D.</h2>
          <div className="prose-body mt-5 text-lg leading-relaxed text-ink/85">
            <p>
              I am an evolutionary biologist and professor of Biology at the University of Mississippi. I study how
              lineages diversify: how tropical faunas were assembled, how populations become species, and how warning
              coloration shapes those processes. My research combines fieldwork in tropical forests with experiments on
              predator behavior, phylogenetics, population genomics, and chemical ecology.
            </p>
            <p>
              Most of my work currently centers on the dyeing poison frog, <em>Dendrobates tinctorius</em>, of the Guiana
              Shield, a species I have studied since my doctoral research. Its striking variation in color from place to place
              makes it a natural experiment in how warning signals evolve. Current work, supported by the National Science
              Foundation, uses whole-genome sequencing to map the genetic architecture of that variation.
            </p>
          </div>
        </div>
      </section>

      {/* Themes */}
      <section className="bg-forest-2 text-paper">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Eyebrow dark>Research themes</Eyebrow>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {themes.map((t) => (
              <Link key={t.title} href={t.href} className="group block">
                <div className="aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src={t.photo.src}
                    alt={t.photo.alt}
                    width={t.photo.w}
                    height={t.photo.h}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 font-display text-2xl group-hover:text-signal">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">{t.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured publications */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Selected publications</Eyebrow>
            <h2 className="mt-3 font-display text-3xl">Warning signals and predator behavior</h2>
          </div>
          <Link href="/publications" className="link text-sm">All publications →</Link>
        </div>
        <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {featured.map((p) => (
            <PubItem key={p.id} pub={p} compact />
          ))}
        </div>
      </section>

      {/* Field strip */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[photos.auratusGreen, photos.clayModels, photos.aposematicSnake, photos.auratusBrown].map((ph) => (
            <Figure key={ph.src} photo={ph} sizes="(min-width: 768px) 25vw, 50vw" className="[&_img]:aspect-square" />
          ))}
        </div>
      </section>
    </>
  );
}
