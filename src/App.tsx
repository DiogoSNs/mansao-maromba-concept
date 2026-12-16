import type { CSSProperties } from 'react'
import { NEUTRAL_ACCENT } from './data/flavors'
import { Acts } from './sections/Acts'
import { Bento } from './sections/Bento'
import { Footer } from './sections/Footer'
import { Hero } from './sections/hero/Hero'
import { Marquee } from './sections/Marquee'
import { Navbar } from './sections/Navbar'
import { useEdition } from './state/edition-context'
import { EditionProvider } from './state/EditionProvider'

function Page() {
  const { active } = useEdition()

  return (
    // overflow-x: clip (nunca hidden) para não quebrar o position: sticky dos atos.
    <div
      className="relative min-h-svh overflow-x-clip bg-ink text-fg"
      style={{ '--accent': active?.accent ?? NEUTRAL_ACCENT } as CSSProperties}
    >
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Acts />
        <Bento />
      </main>
      <Footer />
      <div className="grain" aria-hidden="true" />
    </div>
  )
}

export default function App() {
  return (
    <EditionProvider>
      <Page />
    </EditionProvider>
  )
}
