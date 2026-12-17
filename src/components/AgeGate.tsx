import { useCallback, useEffect, useState, type Ref } from 'react'
import { AnimatePresence, motion, type Transition } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { EASE_OUT } from '../lib/motion'
import { BrandLogo } from './brand/BrandLogo'

const TITLE_ID = 'age-gate-title'

/** Entrada discreta: cada bloco sobe 12px e acende, em cascata curta (~0,4 s). */
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT, delay } satisfies Transition },
})

const swap: Transition = { duration: 0.28, ease: EASE_OUT }

interface AgeGateProps {
  onEnter: () => void
}

/**
 * Verificação de idade em tela cheia, antes do site. O site fica montado por trás
 * (inert, sem rolagem) para os assets do Hero já carregarem. A saída é uma cortina curta:
 * o fundo apaga enquanto o conteúdo sobe (o AnimatePresence do App roda o exit).
 *
 * z-[55]: acima da navbar (z-50) e de todo o conteúdo, abaixo do grain (z-60) e do cursor
 * próprio (z-70), que ficam na mesma raiz isolada; num z maior o cursor sumiria aqui.
 */
export function AgeGate({ onEnter }: AgeGateProps) {
  const [step, setStep] = useState<'ask' | 'denied'>('ask')

  // Foco no botão principal ao abrir e ao voltar à pergunta; no VOLTAR na tela restrita.
  // Ref callback estável: dispara quando o botão entra no DOM, o que no mode="wait" só
  // acontece depois que a tela anterior termina de sair.
  const focusOnMount = useCallback((el: HTMLButtonElement | null) => el?.focus({ preventScroll: true }), [])

  // Esc não fecha o gate nem chega aos atalhos do site por trás (limpar edição etc.).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      e.stopImmediatePropagation()
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  }, [])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={TITLE_ID}
      // Opaco desde o primeiro quadro: o site por trás nunca pisca.
      initial={false}
      exit={{ opacity: 0, transition: { duration: 0.5, ease: EASE_OUT } }}
      className="fixed inset-0 z-[55] h-dvh overflow-y-auto overscroll-contain bg-[#08080a] text-fg"
      style={{
        background: 'radial-gradient(ellipse 75% 65% at 50% 45%, #121216 0%, #09090b 55%, #030303 100%)',
      }}
    >
      {/* Marca d'água: emblema grande, plano, cinza, centrado atrás do título */}
      <BrandLogo
        variant="symbol"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[min(74svh,150vw)] -translate-x-1/2 -translate-y-[47%] text-fg opacity-[0.06]"
      />

      <motion.div
        exit={{ y: -28, transition: { duration: 0.5, ease: EASE_OUT } }}
        className="relative flex min-h-full flex-col items-center px-5 pt-[max(1.75rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center sm:px-8 sm:pt-12 sm:pb-8"
      >
        <motion.p {...rise(0)} className="flex items-center gap-3">
          <BrandLogo variant="symbol" className="h-8 text-white sm:h-9" />
          <span className="data text-[0.6875rem] text-fg/85 sm:text-xs">
            +18 <span className="text-fg/35">//</span> Verificação de idade
          </span>
        </motion.p>

        <div className="flex w-full flex-1 flex-col items-center justify-center py-8 sm:py-10">
          <AnimatePresence mode="wait" initial={false}>
            {step === 'ask' ? (
              <motion.div
                key="ask"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0, transition: swap }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
                className="flex flex-col items-center"
              >
                <motion.h2
                  {...rise(0.06)}
                  id={TITLE_ID}
                  className="font-display text-[clamp(2.6rem,11.5vw,4.25rem)] leading-[1.02] text-fg uppercase sm:text-[clamp(4.25rem,7.4vw,8.5rem)] sm:leading-[0.98]"
                >
                  <span className="block">Você tem</span>
                  <span className="block">18 anos ou mais?</span>
                </motion.h2>

                <motion.p {...rise(0.12)} className="data mt-5 max-w-[46rem] text-[0.6875rem] leading-relaxed text-balance text-fg/65 sm:mt-7 sm:text-sm sm:leading-relaxed">
                  <span className="block">Este site contém conteúdo sobre bebidas alcoólicas.</span>
                  <span className="block">É necessário ter 18 anos ou mais para entrar. Beba com moderação.</span>
                </motion.p>

                <motion.div {...rise(0.18)} className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:mt-10 sm:w-auto sm:max-w-none sm:flex-row sm:gap-4">
                  <EnterButton ref={focusOnMount} onClick={onEnter} />
                  <button
                    type="button"
                    onClick={() => setStep('denied')}
                    className="inline-flex h-14 items-center justify-center rounded-[4px] border border-white/20 bg-white/[0.04] px-8 font-display text-lg leading-none tracking-[0.03em] text-fg uppercase transition-[background-color,border-color,scale] duration-300 hover:border-white/45 hover:bg-white/[0.08] active:scale-[0.97] sm:h-16 sm:px-10 sm:text-xl"
                  >
                    Não, sou menor
                  </button>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="denied"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0, transition: swap }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
                className="flex flex-col items-center"
              >
                <h2
                  id={TITLE_ID}
                  className="font-display text-[clamp(2.6rem,11.5vw,4.25rem)] leading-[1.02] text-fg uppercase sm:text-[clamp(4.25rem,7vw,8rem)] sm:leading-[0.98]"
                >
                  Acesso restrito
                </h2>
                <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-fg/70 sm:mt-7 sm:text-lg">
                  Este conteúdo é destinado exclusivamente a maiores de 18 anos. Volte quando tiver idade legal para acessar.
                </p>
                <button
                  ref={focusOnMount}
                  type="button"
                  onClick={() => setStep('ask')}
                  className="mt-8 inline-flex h-12 items-center justify-center rounded-[4px] border border-white/20 bg-white/[0.04] px-8 font-display text-base leading-none tracking-[0.04em] text-fg uppercase transition-[background-color,border-color,scale] duration-300 hover:border-white/45 hover:bg-white/[0.08] active:scale-[0.97] sm:mt-10"
                >
                  Voltar
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.footer {...rise(0.24)} className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <p className="data max-w-[60ch] text-[0.5625rem] text-balance sm:max-w-none leading-relaxed text-fg/40 sm:text-[0.6875rem]">
            © Mansão Maromba · Venda e consumo proibidos para menores de 18 anos · Beba com moderação.
          </p>
          <span className="rounded-[4px] border border-fg/25 px-1.5 py-1 font-display text-sm leading-none text-fg/60">+18</span>
        </motion.footer>
      </motion.div>
    </motion.div>
  )
}

/**
 * Mesma linguagem do EXPLORAR / SORTEAR EDIÇÃO: no hover o preto varre da esquerda
 * (inversão com borda branca) e a seta atravessa na diagonal. +18 em grafite neutro.
 */
function EnterButton({ ref, onClick }: { ref: Ref<HTMLButtonElement>; onClick: () => void }) {
  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      className="group/enter relative isolate inline-flex h-14 items-center justify-center gap-3 overflow-hidden rounded-[4px] border border-fg px-8 font-display text-lg leading-none tracking-[0.03em] text-ink uppercase transition-colors duration-500 nav-ease hover:text-fg focus-visible:text-fg sm:h-16 sm:gap-4 sm:px-10 sm:text-xl"
    >
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-fg">
        <span className="absolute inset-0 origin-left scale-x-0 bg-ink transition-[scale] duration-500 nav-ease group-hover/enter:scale-x-100 group-focus-visible/enter:scale-x-100" />
      </span>
      <span>Sim, tenho +18</span>
      <span aria-hidden="true" className="h-4 w-px bg-current opacity-25" />
      <span>Entrar</span>
      <span aria-hidden="true" className="relative -ml-1 size-4 overflow-hidden">
        <ArrowUpRight
          className="absolute inset-0 size-4 transition-[translate] duration-500 nav-ease group-hover/enter:translate-x-full group-hover/enter:-translate-y-full group-focus-visible/enter:translate-x-full group-focus-visible/enter:-translate-y-full"
          strokeWidth={2.5}
        />
        <ArrowUpRight
          className="absolute inset-0 size-4 -translate-x-full translate-y-full transition-[translate] delay-75 duration-500 nav-ease group-hover/enter:translate-x-0 group-hover/enter:translate-y-0 group-focus-visible/enter:translate-x-0 group-focus-visible/enter:translate-y-0"
          strokeWidth={2.5}
        />
      </span>
    </motion.button>
  )
}
