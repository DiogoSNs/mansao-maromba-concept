import type { CSSProperties } from 'react'
import { MotionConfig } from 'framer-motion'
import { CosmicBackground } from './components/cosmos/CosmicBackground'
import { CustomCursor } from './components/ui/CustomCursor'
import { NEUTRAL_ACCENT } from './data/flavors'
import { SmoothScroll } from './lib/smooth-scroll'
import { Acts } from './sections/acts/Acts'
import { Bento } from './sections/Bento'
import { Footer } from './sections/Footer'
import { Hero } from './sections/hero/Hero'
import { Marquee } from './sections/Marquee'
import { Navbar } from './sections/Navbar'
import { useEdition } from './state/edition-context'
import { EditionProvider } from './state/EditionProvider'

function Page() {
  const { active } = useEdition()
  const accent = active?.accent ?? NEUTRAL_ACCENT

  return (
    // overflow-x: clip (nunca hidden) para não quebrar o position: sticky dos atos.
    <div className="relative isolate min-h-svh overflow-x-clip text-fg" style={{ '--accent': accent } as CSSProperties}>
      <CosmicBackground accent={accent} />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <Acts />
        <Bento />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <div className="grain" aria-hidden="true" />
      {/* Dentro da raiz para herdar o --accent da edição ativa; acima do grain */}
      <CustomCursor />
    </div>
  )
}

export default function App() {
  return (
    // reducedMotion="user": com prefers-reduced-motion, transform e layout param; opacidade continua.
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <EditionProvider>
          <Page />
        </EditionProvider>
      </SmoothScroll>
    </MotionConfig>
  )
}
