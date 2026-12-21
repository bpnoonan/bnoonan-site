import type { Metadata } from 'next';
import Link from 'next/link';
import { Fraunces, Inter } from 'next/font/google';
import { nav, site } from '@/lib/site';
import './globals.css';

const fraunces = Fraunces({ variable: '--font-fraunces', subsets: ['latin'], axes: ['opsz', 'SOFT'] });
const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Brice P. Noonan · Evolutionary Biology & Herpetology', template: '%s · Brice P. Noonan' },
  description:
    'Research on the evolution of warning signals and mimicry, Neotropical biogeography, and the systematics of amphibians and reptiles.',
  openGraph: {
    title: 'Brice P. Noonan · Evolutionary Biology & Herpetology',
    description: 'How do warning signals, and the mimics that copy them, diversify when selection should hold them constant?',
    images: ['/photos/tinctorius-yellow-head.jpg'],
    type: 'website',
  },
};

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-forest/95 text-paper backdrop-blur supports-[backdrop-filter]:bg-forest/85">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-5 py-3">
        <Link href="/" className="font-display text-xl tracking-tight hover:text-signal">
          Brice P. Noonan
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-paper/80 transition hover:text-signal">
              {n.label}
            </Link>
          ))}
          <a href={`mailto:${site.email}`} className="text-paper/80 transition hover:text-signal">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-auto bg-forest text-paper/75">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 text-sm sm:grid-cols-3">
        <div>
          <p className="font-display text-lg text-paper">Brice P. Noonan, Ph.D.</p>
          <p className="mt-1">{site.affiliation}</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-signal">Contact</p>
          <a className="block hover:text-signal" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest text-signal">Elsewhere</p>
          <a className="block hover:text-signal" href={site.links.scholar}>Google Scholar</a>
          <a className="block hover:text-signal" href={site.links.researchgate}>ResearchGate</a>
          <a className="block hover:text-signal" href={site.links.university}>University of Mississippi</a>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-paper/50">
          © {new Date().getFullYear()} Brice P. Noonan. Photographs by the author unless noted.
        </p>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-signal focus:px-3 focus:py-2 focus:text-forest">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
