/**
 * As 6 edições do Combo de 1L.
 *
 * Fotos dos produtos: WebP transparente em `public/produtos/`, em duas larguras
 * (`<slug>.webp` 600×1800 e `<slug>-300.webp` 300×900), garrafa em pé centralizada.
 * Para trocar uma foto, substitua o PNG original em assets/produtos-originais/ e rode
 * `python scripts/normalize-bottles.py` (trim, padronização e exportação WebP).
 * Se a foto faltar ou falhar, o BottleVisual mostra o placeholder SVG.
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
  /** Foto 600×1800 (WebP); também é a máscara do contorno no ato 02. */
  image: string
  /** Foto 300×900 (WebP): órbita, barra e silhueta da máscara. */
  imageSmall: string
  /** srcset com as duas larguras da foto (300w e 600w). */
  imageSrcSet: string
  /** Garrafa de corpo preto: ganha rim-light para não sumir no fundo #050505. */
  darkBody?: boolean
}

const productImage = (slug: string) => `/produtos/${slug}.webp`
const productImageSmall = (slug: string) => `/produtos/${slug}-300.webp`
const productSrcSet = (slug: string) => `${productImageSmall(slug)} 300w, ${productImage(slug)} 600w`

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
    imageSmall: productImageSmall('whisky-combo'),
    imageSrcSet: productSrcSet('whisky-combo'),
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
    imageSmall: productImageSmall('whisky-double-darkness'),
    imageSrcSet: productSrcSet('whisky-double-darkness'),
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
    imageSmall: productImageSmall('whisky-colors-berry'),
    imageSrcSet: productSrcSet('whisky-colors-berry'),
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
    imageSmall: productImageSmall('whisky-maca-verde'),
    imageSrcSet: productSrcSet('whisky-maca-verde'),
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
    imageSmall: productImageSmall('whisky-tigrinho'),
    imageSrcSet: productSrcSet('whisky-tigrinho'),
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
    imageSmall: productImageSmall('gray-mago-loko'),
    imageSrcSet: productSrcSet('gray-mago-loko'),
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

/** "EXTRA INTENSO" a partir de "1L // EXTRA INTENSO". */
export const profileOf = (edition: Edition) => edition.spec.split('//')[1]?.trim() ?? ''

/** Tipo do produto, como impresso no rótulo de todas as edições. */
export const PRODUCT_TYPE = 'Cocktail alcoólico gaseificado'

export type SpecKey = 'volume' | 'serve' | 'texture' | 'profile' | 'edition'

export interface EditionSpec {
  key: SpecKey
  term: string
  value: string
  /** Valor de dado (mono) ou palavra (display). */
  data: boolean
}

/**
 * Ficha técnica de uma edição: os mesmos valores da ficha no Bento (Volume, Servir, Perfil,
 * Edição) e do ato 03 (Textura). Fonte única para o drawer do modo destaque.
 */
export const editionSpecs = (edition: Edition): EditionSpec[] => [
  { key: 'volume', term: 'Volume', value: '1L', data: true },
  { key: 'serve', term: 'Servir', value: 'Trincando', data: false },
  { key: 'texture', term: 'Textura', value: 'Gaseificado', data: false },
  { key: 'profile', term: 'Perfil', value: profileOf(edition), data: true },
  { key: 'edition', term: 'Edição', value: `${pad3(edition.number)} / ${pad3(EDITION_COUNT)}`, data: true },
]

/** Atributos curtos (chips) da edição. */
export const editionChips = (edition: Edition) => ['1L', 'Gaseificado', '+18', profileOf(edition)].filter(Boolean)
