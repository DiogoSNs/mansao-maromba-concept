/**
 * As 6 edições do Combo de 1L.
 *
 * Fotos dos produtos: coloque um PNG transparente em `public/produtos/<slug>.png`
 * e o BottleVisual troca o placeholder SVG pela foto sozinho, sem mexer em código.
 * Formato: canvas 600×1800 transparente, garrafa em pé com 1760px de altura, centralizada.
 * Rode `python scripts/normalize-bottles.py` depois de trocar os originais em
 * assets/produtos-originais/ (o script faz o trim e a padronização).
 */

export type EditionId = '01' | '02' | '03' | '04' | '05' | '06'

export interface Edition {
  id: EditionId
  /** Posição na linha, 1–6. */
  number: number
  slug: string
  /** Nome oficial completo. */
  name: string
  /** Nome curto para cards e navbar. */
  shortName: string
  /** Quebra do título gigante do hero, em duas linhas. */
  displayLines: readonly [string, string]
  accent: string
  tagline: string
  spec: string
  /** Caminho previsto da foto; o placeholder SVG é usado até o arquivo existir. */
  image: string
  /** Garrafa de corpo preto: ganha rim-light para não sumir no fundo #050505. */
  darkBody?: boolean
}

const productImage = (slug: string) => `/produtos/${slug}.png`

export const EDITIONS: readonly Edition[] = [
  {
    id: '01',
    number: 1,
    slug: 'whisky-combo',
    name: 'Whisky + Combo',
    shortName: 'Whisky + Combo',
    displayLines: ['Whisky', '+ Combo'],
    accent: '#F5B82E',
    tagline: 'O clássico absoluto da madrugada.',
    spec: '1L // EDIÇÃO ORIGINAL',
    image: productImage('whisky-combo'),
    darkBody: true,
  },
  {
    id: '02',
    number: 2,
    slug: 'whisky-double-darkness',
    name: 'Whisky Double Darkness',
    shortName: 'Double Darkness',
    displayLines: ['Double', 'Darkness'],
    accent: '#A855F7',
    tagline: 'Mais encorpado, intenso e feito pra noite.',
    spec: '1L // EXTRA INTENSO',
    image: productImage('whisky-double-darkness'),
    darkBody: true,
  },
  {
    id: '03',
    number: 3,
    slug: 'whisky-colors-berry',
    name: 'Whisky Colors Berry',
    shortName: 'Colors Berry',
    displayLines: ['Colors', 'Berry'],
    accent: '#FF2A5F',
    tagline: 'Frutas vermelhas intensas em edição limitada.',
    spec: '1L // EDIÇÃO LIMITADA',
    image: productImage('whisky-colors-berry'),
  },
  {
    id: '04',
    number: 4,
    slug: 'whisky-maca-verde',
    name: 'Whisky Maçã Verde',
    shortName: 'Maçã Verde',
    displayLines: ['Maçã', 'Verde'],
    accent: '#39FF14',
    tagline: 'Ácido, gelado no limite e direto ao ponto.',
    spec: '1L // CÍTRICO GELADO',
    image: productImage('whisky-maca-verde'),
  },
  {
    id: '05',
    number: 5,
    slug: 'whisky-tigrinho',
    name: 'Whisky Tigrinho',
    shortName: 'Tigrinho',
    displayLines: ['Whisky', 'Tigrinho'],
    accent: '#FF6B00',
    tagline: 'Manga com maracujá no ritmo do rolê.',
    spec: '1L // MANGA & MARACUJÁ',
    image: productImage('whisky-tigrinho'),
  },
  {
    id: '06',
    number: 6,
    slug: 'gray-mago-loko',
    name: 'Gray Mago Loko',
    shortName: 'Mago Loko',
    displayLines: ['Mago', 'Loko'],
    accent: '#38BDF8',
    tagline: 'Edição especial com estética fora do padrão.',
    spec: '1L // SPECIAL DROP',
    image: productImage('gray-mago-loko'),
  },
]

export const EDITION_COUNT = EDITIONS.length

/** Cor do estado geral, antes de qualquer edição ser escolhida. */
export const NEUTRAL_ACCENT = '#F5F5F7'

export const getEdition = (id: EditionId | null): Edition | null =>
  id ? (EDITIONS.find((e) => e.id === id) ?? null) : null

const pad3 = (n: number) => String(n).padStart(3, '0')

/** "001" */
export const serial = (edition: Edition) => pad3(edition.number)

/** "Nº 002 / 006" */
export const serialOfTotal = (edition: Edition) =>
  `Nº ${pad3(edition.number)} / ${pad3(EDITION_COUNT)}`
