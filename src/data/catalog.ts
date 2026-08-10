import raw from './catalog.json'

export interface Collection {
  id: string
  name: string
  oz: number
  era: string
  count: number
}

export interface Location {
  /** clave única "cc:nombre-normalizado" */
  k: string
  /** nombre del lugar */
  n: string
  cc: string
  /** país */
  co: string
  /** continente */
  ct: string
  lat: number
  lng: number
  /** city | country | state | spot */
  kind: string
  /** cantidad de piezas en este lugar */
  p: number
}

export interface Piece {
  id: string
  /** id de colección */
  c: string
  /** clave de ubicación */
  l: string
  /** nombre de la taza */
  n: string
}

const data = raw as unknown as {
  collections: Collection[]
  locations: Location[]
  pieces: Piece[]
}

export const COLLECTIONS: Collection[] = data.collections
export const LOCATIONS: Location[] = data.locations
export const PIECES: Piece[] = data.pieces

export const COLLECTION_BY_ID = new Map(COLLECTIONS.map((c) => [c.id, c]))
export const LOCATION_BY_KEY = new Map(LOCATIONS.map((l) => [l.k, l]))

/** piezas agrupadas por ubicación */
export const PIECES_BY_LOCATION = new Map<string, Piece[]>()
for (const p of PIECES) {
  const list = PIECES_BY_LOCATION.get(p.l)
  if (list) list.push(p)
  else PIECES_BY_LOCATION.set(p.l, [p])
}

export const CONTINENT_ORDER = [
  'América del Norte',
  'América del Sur',
  'Europa',
  'Asia',
  'África',
  'Oceanía'
]

/** Nombres de país en español para los más frecuentes del catálogo. */
const COUNTRY_ES: Record<string, string> = {
  US: 'Estados Unidos', GB: 'Reino Unido', DE: 'Alemania', FR: 'Francia',
  ES: 'España', IT: 'Italia', NL: 'Países Bajos', BE: 'Bélgica', CH: 'Suiza',
  AT: 'Austria', PT: 'Portugal', GR: 'Grecia', PL: 'Polonia', CZ: 'Chequia',
  SK: 'Eslovaquia', HU: 'Hungría', RO: 'Rumania', BG: 'Bulgaria', TR: 'Turquía',
  RU: 'Rusia', SE: 'Suecia', NO: 'Noruega', DK: 'Dinamarca', FI: 'Finlandia',
  IE: 'Irlanda', HR: 'Croacia', CY: 'Chipre', MT: 'Malta', LU: 'Luxemburgo',
  MC: 'Mónaco', AD: 'Andorra', JP: 'Japón', CN: 'China', KR: 'Corea del Sur',
  TW: 'Taiwán', HK: 'Hong Kong', MO: 'Macao', TH: 'Tailandia', SG: 'Singapur',
  MY: 'Malasia', ID: 'Indonesia', PH: 'Filipinas', VN: 'Vietnam', KH: 'Camboya',
  LA: 'Laos', IN: 'India', AE: 'Emiratos Árabes Unidos', SA: 'Arabia Saudita',
  QA: 'Catar', KW: 'Kuwait', BH: 'Baréin', OM: 'Omán', JO: 'Jordania',
  LB: 'Líbano', KZ: 'Kazajistán', AZ: 'Azerbaiyán', BN: 'Brunéi',
  CA: 'Canadá', MX: 'México', GT: 'Guatemala', SV: 'El Salvador',
  CR: 'Costa Rica', PA: 'Panamá', DO: 'República Dominicana', PR: 'Puerto Rico',
  BS: 'Bahamas', AW: 'Aruba', CW: 'Curazao', KY: 'Islas Caimán',
  TT: 'Trinidad y Tobago', JM: 'Jamaica', BB: 'Barbados', TC: 'Turcas y Caicos',
  BR: 'Brasil', AR: 'Argentina', CL: 'Chile', PE: 'Perú', CO: 'Colombia',
  UY: 'Uruguay', BO: 'Bolivia', PY: 'Paraguay', EC: 'Ecuador', VE: 'Venezuela',
  EG: 'Egipto', MA: 'Marruecos', ZA: 'Sudáfrica', AU: 'Australia',
  NZ: 'Nueva Zelanda', GU: 'Guam', FJ: 'Fiyi'
}

export function countryName(loc: Location): string {
  return COUNTRY_ES[loc.cc] ?? loc.co
}

export function flagEmoji(cc: string): string {
  if (!cc || cc.length !== 2) return '🏳️'
  return cc
    .toUpperCase()
    .split('')
    .map((c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65))
    .join('')
}

export function sizeLabel(oz: number): string {
  if (oz <= 3) return `${oz} oz · mini`
  if (oz >= 20) return `${oz} oz · giant`
  return `${oz} oz`
}

export interface CountryGroup {
  cc: string
  country: string
  locations: Location[]
  pieces: number
}

export interface ContinentGroup {
  continent: string
  countries: CountryGroup[]
  pieces: number
}

/** Agrupa las ubicaciones por continente → país, contando solo las piezas visibles. */
export function groupLocations(
  locations: Location[],
  piecesOf: (loc: Location) => Piece[]
): ContinentGroup[] {
  const byContinent = new Map<string, Map<string, CountryGroup>>()
  for (const loc of locations) {
    const n = piecesOf(loc).length
    if (n === 0) continue
    let countries = byContinent.get(loc.ct)
    if (!countries) {
      countries = new Map()
      byContinent.set(loc.ct, countries)
    }
    let group = countries.get(loc.cc)
    if (!group) {
      group = { cc: loc.cc, country: countryName(loc), locations: [], pieces: 0 }
      countries.set(loc.cc, group)
    }
    group.locations.push(loc)
    group.pieces += n
  }

  const order = new Map(CONTINENT_ORDER.map((c, i) => [c, i]))
  return [...byContinent.entries()]
    .map(([continent, countries]) => {
      const list = [...countries.values()].sort((a, b) =>
        a.country.localeCompare(b.country, 'es')
      )
      for (const c of list) {
        c.locations.sort((a, b) => {
          // el lugar "país" primero, después el resto alfabético
          const ak = a.kind === 'country' ? 0 : 1
          const bk = b.kind === 'country' ? 0 : 1
          if (ak !== bk) return ak - bk
          return a.n.localeCompare(b.n, 'es')
        })
      }
      return {
        continent,
        countries: list,
        pieces: list.reduce((acc, c) => acc + c.pieces, 0)
      }
    })
    .sort((a, b) => (order.get(a.continent) ?? 99) - (order.get(b.continent) ?? 99))
}
