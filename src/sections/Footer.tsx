import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { BrandLogo } from '../components/brand/BrandLogo'
import { useScrollTo } from '../lib/use-scroll-to'

export function Footer() {
  const scrollTo = useScrollTo()
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink/70">
      <div className="grid gap-8 px-4 pt-14 pb-10 md:pb-20 md:grid-cols-[auto_1fr_auto_auto] md:items-end md:gap-14 md:px-10 md:pt-20">
        <BrandLogo variant="full" label="Mansão Maromba" className="h-24 text-muted/70 md:h-28" />
        <p className="max-w-[34ch] text-sm leading-relaxed text-muted">
          <strong className="font-semibold text-fg">Conceito não oficial.</strong> Redesign de portfólio, sem vínculo
          com a marca Mansão Maromba.
          <a
            href="https://github.com/DiogoSNs"
            target="_blank"
            rel="noopener noreferrer"
            className="label mt-3 flex w-fit items-center gap-1.5 text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
          >
            Desenvolvido por <span className="normal-case">DiogoSNs</span>
            <ArrowUpRight className="size-3.5" strokeWidth={2} aria-hidden="true" />
          </a>
        </p>
        <p className="inline-flex items-center gap-2.5 text-fg">
          <span className="data border border-fg/40 px-2 py-1 text-sm font-bold">+18</span>
          <span className="text-base font-semibold">— Beba com moderação</span>
        </p>
        <a
          href="#topo"
          onClick={(e) => {
            e.preventDefault()
            scrollTo(0)
          }}
          className="label inline-flex items-center gap-2 text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
        >
          Voltar ao topo
          <ArrowUp className="size-3.5" strokeWidth={2} aria-hidden="true" />
        </a>
      </div>

      {/* Tipografia gigante cortada na borda inferior */}
      <p
        aria-hidden="true"
        className="-mb-[0.28em] text-center font-display text-[13.1vw] leading-[0.8] whitespace-nowrap text-fg uppercase select-none"
      >
        Mansão Maromba
      </p>
    </footer>
  )
}
