import type { Metadata } from 'next';
import { Eyebrow, Figure, PageHeader } from '@/components/ui';
import { photos } from '@/lib/photos';

export const metadata: Metadata = { title: 'Research' };

type Ref = [label: string, rgId: string];

function Refs({ refs, dark = false }: { refs: Ref[]; dark?: boolean }) {
  return (
    <p className={`mt-1 text-sm italic ${dark ? 'text-paper/60' : 'text-muted'}`}>
      {refs.map(([label, id], i) => (
        <span key={id}>
          {i > 0 && '; '}
          <a
            href={`https://www.researchgate.net/publication/${id}`}
            className={dark ? 'text-signal underline decoration-signal/40 underline-offset-[3px] hover:decoration-signal' : 'link'}
          >
            {label}
          </a>
        </span>
      ))}
    </p>
  );
}

type Finding = { head: string; body: React.ReactNode; refs: Ref[] };

function Findings({ items, dark = false }: { items: Finding[]; dark?: boolean }) {
  return (
    <ul className="mt-8 space-y-6">
      {items.map((f) => (
        <li key={f.head} className="border-l-2 border-signal pl-5">
          <p className={`font-semibold ${dark ? 'text-paper' : 'text-ink'}`}>{f.head}</p>
          <p className="mt-1">{f.body}</p>
          <Refs refs={f.refs} dark={dark} />
        </li>
      ))}
    </ul>
  );
}

const findings: Finding[] = [
  {
    head: 'Selection in the field depends on context.',
    body: 'Clay-model experiments in French Guiana measured predation on local and novel color forms in natural forest. A follow-up across sites found stabilizing selection on the local signal where it was common, and none where its density fell, so the adaptive landscape for a novel form varies across space.',
    refs: [['Biology Letters 2009','23483858'],['Journal of Evolutionary Biology 2011','50591788']],
  },
  {
    head: 'What predators learn shapes which signals succeed.',
    body: 'Birds learned avoidance by hue rather than brightness, and yellow fastest. Predators that had learned more model patterns individually, or fewer as a group, hesitated longer before attacking an imperfect mimic, so individual and social learning favor different outcomes. Avian and mammalian predators also responded differently to the same signals in Australian brood frogs.',
    refs: [['PLoS ONE 2018a','323946246'],['PLoS ONE 2018b','324226765'],['Ecology and Evolution 2018','326178571']],
  },
  {
    head: 'Weak signals can persist.',
    body: 'Combining field predation, laboratory learning and generalization, and skin-alkaloid chemistry in two D. tinctorius populations, we found that the novel form was not always attacked more, that the less toxic yellow population provoked stronger aversion, and that birds learned and generalized yellow more readily. Easily learned, broadly generalized signals can shelter rare forms where gene flow is limited.',
    refs: [['PNAS 2019','335587550']],
  },
  {
    head: 'Chemistry can be tied to behavior.',
    body: 'We characterized the alkaloid profiles of two populations and introduced an assay that links candidate alkaloids to the aversive responses of naive birds.',
    refs: [['Journal of Chemical Ecology 2023','368889980']],
  },
];

const biogeography: Finding[] = [
  {
    head: 'The Guiana Shield was shaped by more than one refuge.',
    body: 'Comparative phylogeography of harlequin toads, poison frogs and other frogs of the eastern Guiana Shield tested the classic refuge hypothesis. Rather than a single forest refuge, the data point to multiple Quaternary refugia, with secondary contact as forests expanded again.',
    refs: [
      ['Molecular Ecology 2005', '7658383'],
      ['Journal of Biogeography 2006', '227517287'],
      ['Molecular Ecology 2006', '6691239'],
      ['Systematic Biology 2012', '221727766'],
    ],
  },
  {
    head: 'Rivers, mountains and life history structure diversity.',
    body: 'Whether a river divides frog populations depends on the species’ life history, a pattern that held across 28 Amazonian species. Dispersal limitation, rivers and historical events together shape genetic structure, and the summits of ancient tepuis turn out to harbor young, not old, lineages of endemic frogs.',
    refs: [
      ['Biological Journal of the Linnean Society 2012', '236332565'],
      ['Evolution 2012', '231740424'],
      ['Journal of Tropical Ecology 2015', '279210733'],
    ],
  },
  {
    head: 'Amazonian diversity is vastly underestimated.',
    body: 'A large-scale DNA survey of Amazonian frogs suggests that true species richness far exceeds the number of named species. Follow-up studies trace diversification despite past introgression, set species limits in savanna treefrogs, and link climate cycles to the history of Neotropical Anolis lizards.',
    refs: [
      ['Molecular Phylogenetics and Evolution 2019', '328101485'],
      ['Journal of Biogeography 2020', '341453590'],
      ['Molecular Phylogenetics and Evolution 2023', '371337209'],
      ['Biological Journal of the Linnean Society 2025', '389939818'],
    ],
  },
  {
    head: 'Ancient connections explain distributions across oceans.',
    body: (
      <>
        Malagasy reptiles of South American affinity are best explained by a Late Cretaceous land bridge through Antarctica.
        Related work traced the dispersal and vicariance behind boid snakes, the origins of Pacific iguanas and boas, and the
        near-global spread of true toads in about ten million years.
      </>
    ),
    refs: [
      ['American Naturalist 2006', '6689128'],
      ['Molecular Phylogenetics and Evolution 2006', '7155083'],
      ['Global Ecology and Biogeography 2008', '228633365'],
      ['American Naturalist 2010', '40023117'],
    ],
  },
  {
    head: 'Students carried these questions to new places.',
    body: 'Graduate students in my lab have tested the roles of climate and geology in Ethiopian grass frogs, the diversification of southern African rain frogs, and whether Niagara Falls limits gene flow in fishes.',
    refs: [
      ['Royal Society Open Science 2017', '319249258'],
      ['Journal of Biogeography 2018', '326133204'],
      ['Molecular Ecology 2020', '340100957'],
    ],
  },
];

const systematics: Finding[] = [
  {
    head: 'Resolving the squamate tree of life.',
    body: 'As part of the NSF Deep Scaly Tree of Life project with Jack Sites at Brigham Young University, and in later collaborations, I helped build the phylogeny of lizards and snakes from extensive gene and species sampling, test methods for dating it, and show that genome-scale data do not support several traditional morphology-based relationships. Related work resolved the relationships of iguanian lizards, night lizards, tree boas and the plated lizards of Madagascar.',
    refs: [
      ['Molecular Phylogenetics and Evolution 2009', '23415452'],
      ['Molecular Phylogenetics and Evolution 2011', '51519945'],
      ['Biology Letters 2012', '230885029'],
      ['Molecular Phylogenetics and Evolution 2012', '230863585'],
      ['PLoS ONE 2015', '274087699'],
      ['Systematic Biology 2020', '336032092'],
    ],
  },
  {
    head: 'From poison frogs to the amphibian tree.',
    body: 'I contributed to a comprehensive phylogenetic revision of dart-poison frogs and their relatives, and to a phylogenomic study that found ancient gene-tree discordance deep in the amphibian tree of life.',
    refs: [
      ['Bulletin of the American Museum of Natural History 2006', '213771452'],
      ['Systematic Biology 2021', '352419522'],
    ],
  },
];

function Section({ id, eyebrow, title, children, aside, dark = false }: { id: string; eyebrow: string; title: string; children: React.ReactNode; aside?: React.ReactNode; dark?: boolean }) {
  return (
    <section id={id} className={`scroll-mt-14 ${dark ? 'bg-forest-2 text-paper' : ''}`}>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
          <h2 className="mt-3 font-display text-3xl leading-tight">{title}</h2>
          <div className={`prose-body mt-5 leading-relaxed ${dark ? 'text-paper/80' : 'text-ink/85'}`}>{children}</div>
        </div>
        {aside && <div className={`space-y-6 ${dark ? '[&_figcaption]:text-paper/60' : ''}`}>{aside}</div>}
      </div>
    </section>
  );
}

export default function Research() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="How does biological diversity arise?"
        intro={
          <p>
            My research asks how lineages diversify, from the history of tropical faunas to the processes that split
            populations into species, and increasingly how warning coloration itself drives that diversification. Aposematic
            signals should be held constant by predators that learn them, yet many defended animals, and their mimics, vary
            remarkably. Working mainly with Neotropical frogs and snakes, my group combines fieldwork, predator behavior,
            chemistry and genomics to understand why.
          </p>
        }
      />

      <Section
        id="poison-frogs"
        eyebrow="Poison frogs"
        title="One species, many warning signals"
        aside={
          <>
            <Figure photo={photos.tinctoriusYellowHead} sizes="(min-width: 1024px) 35vw, 100vw" />
            <Figure photo={photos.clayModels} sizes="(min-width: 1024px) 35vw, 100vw" className="[&_img]:aspect-[4/3]" />
          </>
        }
      >
        <p>
          The dyeing poison frog, <em>Dendrobates tinctorius</em>, varies spectacularly in color across the Guiana Shield,
          from all-blue to yellow-and-black to white-reticulated forms. I have studied it since my doctoral research, and
          early work described its phylogeographic history: two upland lineages with extensive secondary contact.
        </p>
        <Findings items={findings} />
      </Section>

      <section className="bg-forest text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow dark>Current project · NSF DEB, 2024–2027</Eyebrow>
            <h2 className="mt-3 font-display text-3xl leading-tight">The genomic architecture of a warning signal</h2>
            <div className="prose-body mt-5 leading-relaxed text-paper/80">
              <p>
                With support from the National Science Foundation (Mid-Career Advancement), we are sequencing whole genomes from
                across the range of <em>D. tinctorius</em> to identify the loci associated with color, estimate gene flow among
                color forms, and reconstruct population history with landscape genomics.
              </p>
              <p>
                The goal is to bring the genetic basis of the signal into the same framework as the behavior that selects on it.
              </p>
            </div>
          </div>
          <Figure photo={photos.tinctoriusReticulate} sizes="(min-width: 1024px) 35vw, 100vw" className="[&_figcaption]:text-paper/60" />
        </div>
      </section>

      <Section
        id="coral-snakes"
        eyebrow="Coral snakes and their mimics"
        title="How good does a mimic need to be?"
        aside={<Figure photo={photos.aposematicSnake} sizes="(min-width: 1024px) 35vw, 100vw" />}
      >
        <p>
          Many harmless snakes resemble venomous coral snakes, but often only loosely. Working with Brazilian colleagues, we
          showed that harmless <em>Oxyrhopus</em> coincide geographically with their <em>Micrurus</em> models, that the
          diversity of model patterns a predator has learned changes how it treats an imperfect mimic, and that sympatric
          coral snakes converge in coloration, which is evidence for Müllerian mimicry among the models themselves.
        </p>
        <p>
          Clay-model field studies now being prepared for publication measure how closely mimics must match their models, and
          what a poor match costs. Related systematic work has revealed underestimated species diversity in the Central American
          coral snake, <em>Micrurus nigrocinctus</em>.
        </p>
        <Refs
          refs={[
            ['Global Ecology and Biogeography 2016', '285573615'],
            ['Ecology and Evolution 2018', '326178571'],
            ['Biological Journal of the Linnean Society 2022', '357912108'],
            ['Scientific Reports 2023', '372469130'],
          ]}
        />
      </Section>

      <Section
        id="biogeography"
        dark
        eyebrow="Biogeography & phylogeography"
        title="How does tropical diversity arise?"
        aside={
          <>
            <Figure photo={photos.briceField} sizes="(min-width: 1024px) 35vw, 100vw" />
            <Figure photo={photos.frogWithYoung} sizes="(min-width: 1024px) 35vw, 100vw" />
          </>
        }
      >
        <p>
          Much of my career has been spent asking how the extraordinary diversity of tropical forests arose, and why it is
          distributed as it is. Most of this work has focused on the frogs and reptiles of the Guiana Shield and Amazonia, with
          postdoctoral work with Anne Yoder at Duke extending the same questions to Madagascar.
        </p>
        <Findings items={biogeography} dark />
      </Section>

      <Section
        id="systematics"
        eyebrow="Phylogenetics & systematics"
        title="Building the trees other questions depend on"
        aside={
          <>
            <Figure photo={photos.glassFrogs} sizes="(min-width: 1024px) 35vw, 100vw" className="[&_img]:aspect-[4/5]" />
            <Figure photo={photos.pitviper} sizes="(min-width: 1024px) 35vw, 100vw" />
          </>
        }
      >
        <p>
          Questions about signals, speciation and biogeography all rest on knowing how species are related and where their
          boundaries lie. My systematic work ranges from single genera to phylogenomic analyses of entire clades.
        </p>
        <Findings items={systematics} />
      </Section>
    </>
  );
}
