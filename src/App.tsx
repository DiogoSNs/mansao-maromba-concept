import { useCallback, useState, type CSSProperties } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { AgeGate } from './components/AgeGate'
import { CosmicBackground } from './components/cosmos/CosmicBackground'
import { CustomCursor } from './components/ui/CustomCursor'
import { NEUTRAL_ACCENT } from './data/flavors'
import { isAgeVerified, rememberAgeVerified, useScrollLock } from './lib/age-verification'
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

  // Verificação de idade lida no primeiro render (síncrona): quem já confirmou nunca vê o gate piscar.
  const [verified, setVerified] = useState(isAgeVerified)
  const enter = useCallback(() => {
    rememberAgeVerified()
    setVerified(true)
  }, [])
  // Rolagem liberada no clique, sem esperar a cortina do gate terminar de sair.
  useScrollLock(!verified)

  return (
    // overflow-x: clip (nunca hidden) para não quebrar o position: sticky dos atos.
    <div className="relative isolate min-h-svh overflow-x-clip text-fg" style={{ '--accent': accent } as CSSProperties}>
      <CosmicBackground accent={accent} />
      {/* O site fica montado atrás do gate (assets já carregando), mas inerte: sem foco nem clique. */}
      <div className="contents" inert={!verified}>
        <Navbar />
        <main className="relative z-10">
          {/* Remonta ao entrar: a abertura do Hero roda quando o gate sai, não escondida atrás dele. */}
          <Hero key={verified ? 'site' : 'behind-gate'} />
          <Marquee />
          <Acts />
          <Bento />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
      <AnimatePresence>{!verified && <AgeGate key="age-gate" onEnter={enter} />}</AnimatePresence>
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
