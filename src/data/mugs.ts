export type Continent =
  | 'América del Norte'
  | 'América del Sur'
  | 'Europa'
  | 'Asia'
  | 'África'
  | 'Oceanía'

export type MugSize = 'grande' | 'mini'
export const SIZES: MugSize[] = ['grande', 'mini']

export interface Mug {
  id: string
  city: string // nombre de la taza (ciudad, o país si isCountry)
  country: string
  cc: string // ISO 3166-1 alpha-2, para la banderita
  continent: Continent
  lat: number
  lng: number
  sizes: MugSize[]
  isCountry?: boolean
}

export const CONTINENT_ORDER: Continent[] = [
  'América del Norte',
  'América del Sur',
  'Europa',
  'Asia',
  'África',
  'Oceanía'
]

interface RawMug {
  id: string
  city: string
  country: string
  cc: string
  continent: Continent
  lat: number
  lng: number
  isCountry?: boolean
}

const m = (
  id: string,
  city: string,
  country: string,
  cc: string,
  continent: Continent,
  lat: number,
  lng: number
): RawMug => ({ id, city, country, cc, continent, lat, lng })

// Taza de país (Global Icon country mug / YAH country): grande + mini/demitasse
const p = (
  id: string,
  country: string,
  cc: string,
  continent: Continent,
  lat: number,
  lng: number
): RawMug => ({ id, city: country, country, cc, continent, lat, lng, isCountry: true })

const RAW: RawMug[] = [
  // ─── América del Norte ─────────────────────────────────────────────
  m('us-seattle', 'Seattle', 'Estados Unidos', 'US', 'América del Norte', 47.61, -122.33),
  m('us-new-york', 'Nueva York', 'Estados Unidos', 'US', 'América del Norte', 40.71, -74.01),
  m('us-los-angeles', 'Los Ángeles', 'Estados Unidos', 'US', 'América del Norte', 34.05, -118.24),
  m('us-san-francisco', 'San Francisco', 'Estados Unidos', 'US', 'América del Norte', 37.77, -122.42),
  m('us-chicago', 'Chicago', 'Estados Unidos', 'US', 'América del Norte', 41.88, -87.63),
  m('us-miami', 'Miami', 'Estados Unidos', 'US', 'América del Norte', 25.76, -80.19),
  m('us-las-vegas', 'Las Vegas', 'Estados Unidos', 'US', 'América del Norte', 36.17, -115.14),
  m('us-new-orleans', 'Nueva Orleans', 'Estados Unidos', 'US', 'América del Norte', 29.95, -90.07),
  m('us-washington', 'Washington D.C.', 'Estados Unidos', 'US', 'América del Norte', 38.91, -77.04),
  m('us-boston', 'Boston', 'Estados Unidos', 'US', 'América del Norte', 42.36, -71.06),
  m('us-honolulu', 'Honolulu · Hawái', 'Estados Unidos', 'US', 'América del Norte', 21.31, -157.86),
  m('us-orlando', 'Orlando', 'Estados Unidos', 'US', 'América del Norte', 28.54, -81.38),
  m('us-houston', 'Houston', 'Estados Unidos', 'US', 'América del Norte', 29.76, -95.37),
  m('us-nashville', 'Nashville', 'Estados Unidos', 'US', 'América del Norte', 36.16, -86.78),
  m('us-denver', 'Denver', 'Estados Unidos', 'US', 'América del Norte', 39.74, -104.99),
  m('us-philadelphia', 'Filadelfia', 'Estados Unidos', 'US', 'América del Norte', 39.95, -75.17),
  m('us-san-diego', 'San Diego', 'Estados Unidos', 'US', 'América del Norte', 32.72, -117.16),
  m('us-portland', 'Portland', 'Estados Unidos', 'US', 'América del Norte', 45.52, -122.68),
  m('us-alaska', 'Anchorage · Alaska', 'Estados Unidos', 'US', 'América del Norte', 61.22, -149.9),
  p('ca-pais', 'Canadá', 'CA', 'América del Norte', 56.0, -106.0),
  m('ca-vancouver', 'Vancouver', 'Canadá', 'CA', 'América del Norte', 49.28, -123.12),
  m('ca-toronto', 'Toronto', 'Canadá', 'CA', 'América del Norte', 43.65, -79.38),
  m('ca-montreal', 'Montreal', 'Canadá', 'CA', 'América del Norte', 45.5, -73.57),
  m('ca-calgary', 'Calgary', 'Canadá', 'CA', 'América del Norte', 51.05, -114.07),
  m('ca-ottawa', 'Ottawa', 'Canadá', 'CA', 'América del Norte', 45.42, -75.7),
  p('mx-pais', 'México', 'MX', 'América del Norte', 23.9, -102.5),
  m('mx-cdmx', 'Ciudad de México', 'México', 'MX', 'América del Norte', 19.43, -99.13),
  m('mx-cancun', 'Cancún', 'México', 'MX', 'América del Norte', 21.16, -86.85),
  m('mx-guadalajara', 'Guadalajara', 'México', 'MX', 'América del Norte', 20.67, -103.35),
  m('mx-monterrey', 'Monterrey', 'México', 'MX', 'América del Norte', 25.69, -100.32),
  m('mx-los-cabos', 'Los Cabos', 'México', 'MX', 'América del Norte', 22.89, -109.91),
  m('mx-vallarta', 'Puerto Vallarta', 'México', 'MX', 'América del Norte', 20.65, -105.23),
  m('gt-guatemala', 'Ciudad de Guatemala', 'Guatemala', 'GT', 'América del Norte', 14.63, -90.51),
  m('sv-san-salvador', 'San Salvador', 'El Salvador', 'SV', 'América del Norte', 13.69, -89.22),
  m('cr-san-jose', 'San José', 'Costa Rica', 'CR', 'América del Norte', 9.93, -84.08),
  m('pa-panama', 'Ciudad de Panamá', 'Panamá', 'PA', 'América del Norte', 8.98, -79.52),
  m('bs-nassau', 'Nassau', 'Bahamas', 'BS', 'América del Norte', 25.05, -77.35),
  m('pr-san-juan', 'San Juan', 'Puerto Rico', 'PR', 'América del Norte', 18.47, -66.11),
  m('aw-oranjestad', 'Oranjestad', 'Aruba', 'AW', 'América del Norte', 12.52, -70.03),
  m('cw-willemstad', 'Willemstad', 'Curazao', 'CW', 'América del Norte', 12.11, -68.93),
  m('ky-gran-caiman', 'Gran Caimán', 'Islas Caimán', 'KY', 'América del Norte', 19.29, -81.37),
  m('do-santo-domingo', 'Santo Domingo', 'República Dominicana', 'DO', 'América del Norte', 18.49, -69.93),
  m('tt-puerto-espana', 'Puerto España', 'Trinidad y Tobago', 'TT', 'América del Norte', 10.65, -61.51),
  m('jm-kingston', 'Kingston', 'Jamaica', 'JM', 'América del Norte', 18.02, -76.8),

  // ─── América del Sur ───────────────────────────────────────────────
  p('ar-pais', 'Argentina', 'AR', 'América del Sur', -35.0, -65.0),
  m('ar-buenos-aires', 'Buenos Aires', 'Argentina', 'AR', 'América del Sur', -34.6, -58.38),
  m('ar-cordoba', 'Córdoba', 'Argentina', 'AR', 'América del Sur', -31.42, -64.18),
  m('ar-mendoza', 'Mendoza', 'Argentina', 'AR', 'América del Sur', -32.89, -68.84),
  p('cl-pais', 'Chile', 'CL', 'América del Sur', -35.7, -71.3),
  m('cl-santiago', 'Santiago', 'Chile', 'CL', 'América del Sur', -33.45, -70.67),
  m('cl-vina', 'Viña del Mar', 'Chile', 'CL', 'América del Sur', -33.02, -71.55),
  p('pe-pais', 'Perú', 'PE', 'América del Sur', -9.2, -75.0),
  m('pe-lima', 'Lima', 'Perú', 'PE', 'América del Sur', -12.05, -77.04),
  m('pe-cusco', 'Cusco', 'Perú', 'PE', 'América del Sur', -13.53, -71.97),
  p('co-pais', 'Colombia', 'CO', 'América del Sur', 3.9, -73.0),
  m('co-bogota', 'Bogotá', 'Colombia', 'CO', 'América del Sur', 4.71, -74.07),
  m('co-medellin', 'Medellín', 'Colombia', 'CO', 'América del Sur', 6.24, -75.58),
  m('co-cartagena', 'Cartagena', 'Colombia', 'CO', 'América del Sur', 10.39, -75.51),
  p('br-pais', 'Brasil', 'BR', 'América del Sur', -10.3, -53.2),
  m('br-sao-paulo', 'São Paulo', 'Brasil', 'BR', 'América del Sur', -23.55, -46.63),
  m('br-rio', 'Río de Janeiro', 'Brasil', 'BR', 'América del Sur', -22.91, -43.17),
  p('uy-pais', 'Uruguay', 'UY', 'América del Sur', -32.8, -56.0),
  m('uy-montevideo', 'Montevideo', 'Uruguay', 'UY', 'América del Sur', -34.9, -56.16),
  m('uy-punta', 'Punta del Este', 'Uruguay', 'UY', 'América del Sur', -34.95, -54.93),
  m('bo-santa-cruz', 'Santa Cruz de la Sierra', 'Bolivia', 'BO', 'América del Sur', -17.78, -63.18),
  m('py-asuncion', 'Asunción', 'Paraguay', 'PY', 'América del Sur', -25.26, -57.58),

  // ─── Europa ────────────────────────────────────────────────────────
  p('gb-pais', 'Reino Unido', 'GB', 'Europa', 54.0, -2.5),
  m('gb-londres', 'Londres', 'Reino Unido', 'GB', 'Europa', 51.51, -0.13),
  m('gb-edimburgo', 'Edimburgo', 'Reino Unido', 'GB', 'Europa', 55.95, -3.19),
  m('gb-manchester', 'Manchester', 'Reino Unido', 'GB', 'Europa', 53.48, -2.24),
  m('ie-dublin', 'Dublín', 'Irlanda', 'IE', 'Europa', 53.35, -6.26),
  p('fr-pais', 'Francia', 'FR', 'Europa', 46.6, 2.4),
  m('fr-paris', 'París', 'Francia', 'FR', 'Europa', 48.86, 2.35),
  m('fr-niza', 'Niza', 'Francia', 'FR', 'Europa', 43.7, 7.27),
  m('fr-lyon', 'Lyon', 'Francia', 'FR', 'Europa', 45.76, 4.84),
  p('es-pais', 'España', 'ES', 'Europa', 39.6, -2.9),
  m('es-madrid', 'Madrid', 'España', 'ES', 'Europa', 40.42, -3.7),
  m('es-barcelona', 'Barcelona', 'España', 'ES', 'Europa', 41.39, 2.17),
  m('es-sevilla', 'Sevilla', 'España', 'ES', 'Europa', 37.39, -5.99),
  m('es-valencia', 'Valencia', 'España', 'ES', 'Europa', 39.47, -0.38),
  m('es-malaga', 'Málaga', 'España', 'ES', 'Europa', 36.72, -4.42),
  m('es-bilbao', 'Bilbao', 'España', 'ES', 'Europa', 43.26, -2.93),
  p('pt-pais', 'Portugal', 'PT', 'Europa', 39.6, -8.0),
  m('pt-lisboa', 'Lisboa', 'Portugal', 'PT', 'Europa', 38.72, -9.14),
  m('pt-oporto', 'Oporto', 'Portugal', 'PT', 'Europa', 41.15, -8.61),
  p('it-pais', 'Italia', 'IT', 'Europa', 42.8, 12.8),
  m('it-milan', 'Milán', 'Italia', 'IT', 'Europa', 45.46, 9.19),
  m('it-roma', 'Roma', 'Italia', 'IT', 'Europa', 41.9, 12.5),
  m('it-florencia', 'Florencia', 'Italia', 'IT', 'Europa', 43.77, 11.26),
  m('it-venecia', 'Venecia', 'Italia', 'IT', 'Europa', 45.44, 12.34),
  p('de-pais', 'Alemania', 'DE', 'Europa', 51.2, 10.4),
  m('de-berlin', 'Berlín', 'Alemania', 'DE', 'Europa', 52.52, 13.41),
  m('de-munich', 'Múnich', 'Alemania', 'DE', 'Europa', 48.14, 11.58),
  m('de-frankfurt', 'Fráncfort', 'Alemania', 'DE', 'Europa', 50.11, 8.68),
  m('de-hamburgo', 'Hamburgo', 'Alemania', 'DE', 'Europa', 53.55, 9.99),
  m('de-colonia', 'Colonia', 'Alemania', 'DE', 'Europa', 50.94, 6.96),
  p('nl-pais', 'Países Bajos', 'NL', 'Europa', 52.2, 5.5),
  m('nl-amsterdam', 'Ámsterdam', 'Países Bajos', 'NL', 'Europa', 52.37, 4.9),
  m('nl-roterdam', 'Róterdam', 'Países Bajos', 'NL', 'Europa', 51.92, 4.48),
  p('be-pais', 'Bélgica', 'BE', 'Europa', 50.6, 4.7),
  m('be-bruselas', 'Bruselas', 'Bélgica', 'BE', 'Europa', 50.85, 4.35),
  m('be-amberes', 'Amberes', 'Bélgica', 'BE', 'Europa', 51.22, 4.4),
  p('ch-pais', 'Suiza', 'CH', 'Europa', 46.8, 8.2),
  m('ch-zurich', 'Zúrich', 'Suiza', 'CH', 'Europa', 47.38, 8.54),
  m('ch-ginebra', 'Ginebra', 'Suiza', 'CH', 'Europa', 46.2, 6.14),
  p('at-pais', 'Austria', 'AT', 'Europa', 47.6, 14.1),
  m('at-viena', 'Viena', 'Austria', 'AT', 'Europa', 48.21, 16.37),
  m('at-salzburgo', 'Salzburgo', 'Austria', 'AT', 'Europa', 47.81, 13.06),
  m('cz-praga', 'Praga', 'Chequia', 'CZ', 'Europa', 50.09, 14.42),
  m('sk-bratislava', 'Bratislava', 'Eslovaquia', 'SK', 'Europa', 48.15, 17.11),
  m('hu-budapest', 'Budapest', 'Hungría', 'HU', 'Europa', 47.5, 19.04),
  p('pl-pais', 'Polonia', 'PL', 'Europa', 52.0, 19.1),
  m('pl-varsovia', 'Varsovia', 'Polonia', 'PL', 'Europa', 52.23, 21.01),
  m('pl-cracovia', 'Cracovia', 'Polonia', 'PL', 'Europa', 50.06, 19.94),
  m('ro-bucarest', 'Bucarest', 'Rumania', 'RO', 'Europa', 44.43, 26.1),
  m('bg-sofia', 'Sofía', 'Bulgaria', 'BG', 'Europa', 42.7, 23.32),
  p('gr-pais', 'Grecia', 'GR', 'Europa', 39.1, 22.9),
  m('gr-atenas', 'Atenas', 'Grecia', 'GR', 'Europa', 37.98, 23.73),
  m('gr-tesalonica', 'Tesalónica', 'Grecia', 'GR', 'Europa', 40.64, 22.94),
  m('tr-estambul', 'Estambul', 'Turquía', 'TR', 'Europa', 41.01, 28.98),
  m('dk-copenhague', 'Copenhague', 'Dinamarca', 'DK', 'Europa', 55.68, 12.57),
  m('no-oslo', 'Oslo', 'Noruega', 'NO', 'Europa', 59.91, 10.75),
  m('se-estocolmo', 'Estocolmo', 'Suecia', 'SE', 'Europa', 59.33, 18.07),
  m('fi-helsinki', 'Helsinki', 'Finlandia', 'FI', 'Europa', 60.17, 24.94),
  m('cy-nicosia', 'Nicosia', 'Chipre', 'CY', 'Europa', 35.19, 33.38),
  m('mt-valeta', 'La Valeta', 'Malta', 'MT', 'Europa', 35.9, 14.51),
  m('lu-luxemburgo', 'Luxemburgo', 'Luxemburgo', 'LU', 'Europa', 49.61, 6.13),
  m('mc-montecarlo', 'Montecarlo', 'Mónaco', 'MC', 'Europa', 43.74, 7.43),
  m('ad-andorra', 'Andorra la Vella', 'Andorra', 'AD', 'Europa', 42.51, 1.52),

  // ─── Asia ──────────────────────────────────────────────────────────
  p('jp-pais', 'Japón', 'JP', 'Asia', 36.2, 138.3),
  m('jp-tokio', 'Tokio', 'Japón', 'JP', 'Asia', 35.68, 139.69),
  m('jp-kioto', 'Kioto', 'Japón', 'JP', 'Asia', 35.01, 135.77),
  m('jp-osaka', 'Osaka', 'Japón', 'JP', 'Asia', 34.69, 135.5),
  m('jp-sapporo', 'Sapporo', 'Japón', 'JP', 'Asia', 43.06, 141.35),
  m('jp-okinawa', 'Okinawa', 'Japón', 'JP', 'Asia', 26.21, 127.68),
  p('kr-pais', 'Corea del Sur', 'KR', 'Asia', 36.5, 127.8),
  m('kr-seul', 'Seúl', 'Corea del Sur', 'KR', 'Asia', 37.57, 126.98),
  m('kr-busan', 'Busan', 'Corea del Sur', 'KR', 'Asia', 35.18, 129.08),
  m('kr-jeju', 'Jeju', 'Corea del Sur', 'KR', 'Asia', 33.5, 126.53),
  p('cn-pais', 'China', 'CN', 'Asia', 35.0, 103.0),
  m('cn-pekin', 'Pekín', 'China', 'CN', 'Asia', 39.9, 116.41),
  m('cn-shanghai', 'Shanghái', 'China', 'CN', 'Asia', 31.23, 121.47),
  m('cn-canton', 'Cantón', 'China', 'CN', 'Asia', 23.13, 113.26),
  m('cn-chengdu', 'Chengdu', 'China', 'CN', 'Asia', 30.57, 104.07),
  m('cn-shenzhen', 'Shenzhen', 'China', 'CN', 'Asia', 22.54, 114.06),
  m('hk-hong-kong', 'Hong Kong', 'Hong Kong', 'HK', 'Asia', 22.32, 114.17),
  m('mo-macao', 'Macao', 'Macao', 'MO', 'Asia', 22.2, 113.55),
  m('tw-taipei', 'Taipéi', 'Taiwán', 'TW', 'Asia', 25.03, 121.57),
  p('th-pais', 'Tailandia', 'TH', 'Asia', 15.8, 101.0),
  m('th-bangkok', 'Bangkok', 'Tailandia', 'TH', 'Asia', 13.76, 100.5),
  m('th-phuket', 'Phuket', 'Tailandia', 'TH', 'Asia', 7.88, 98.39),
  m('th-chiang-mai', 'Chiang Mai', 'Tailandia', 'TH', 'Asia', 18.79, 98.98),
  m('sg-singapur', 'Singapur', 'Singapur', 'SG', 'Asia', 1.35, 103.82),
  p('my-pais', 'Malasia', 'MY', 'Asia', 4.2, 102.0),
  m('my-kuala-lumpur', 'Kuala Lumpur', 'Malasia', 'MY', 'Asia', 3.14, 101.69),
  m('my-penang', 'Penang', 'Malasia', 'MY', 'Asia', 5.42, 100.33),
  p('id-pais', 'Indonesia', 'ID', 'Asia', -2.5, 118.0),
  m('id-yakarta', 'Yakarta', 'Indonesia', 'ID', 'Asia', -6.21, 106.85),
  m('id-bali', 'Bali', 'Indonesia', 'ID', 'Asia', -8.65, 115.22),
  p('ph-pais', 'Filipinas', 'PH', 'Asia', 12.0, 122.5),
  m('ph-manila', 'Manila', 'Filipinas', 'PH', 'Asia', 14.6, 120.98),
  m('ph-cebu', 'Cebú', 'Filipinas', 'PH', 'Asia', 10.32, 123.89),
  p('vn-pais', 'Vietnam', 'VN', 'Asia', 16.0, 107.8),
  m('vn-hanoi', 'Hanói', 'Vietnam', 'VN', 'Asia', 21.03, 105.85),
  m('vn-ho-chi-minh', 'Ho Chi Minh', 'Vietnam', 'VN', 'Asia', 10.82, 106.63),
  m('kh-nom-pen', 'Nom Pen', 'Camboya', 'KH', 'Asia', 11.56, 104.92),
  p('in-pais', 'India', 'IN', 'Asia', 21.0, 78.5),
  m('in-delhi', 'Nueva Delhi', 'India', 'IN', 'Asia', 28.61, 77.21),
  m('in-bombay', 'Bombay', 'India', 'IN', 'Asia', 19.08, 72.88),
  m('in-bangalore', 'Bangalore', 'India', 'IN', 'Asia', 12.97, 77.59),
  m('kz-almaty', 'Almatý', 'Kazajistán', 'KZ', 'Asia', 43.24, 76.89),
  m('az-baku', 'Bakú', 'Azerbaiyán', 'AZ', 'Asia', 40.41, 49.87),
  m('bn-bandar', 'Bandar Seri Begawan', 'Brunéi', 'BN', 'Asia', 4.9, 114.94),
  p('ae-pais', 'Emiratos Árabes Unidos', 'AE', 'Asia', 23.9, 54.3),
  m('ae-dubai', 'Dubái', 'Emiratos Árabes Unidos', 'AE', 'Asia', 25.2, 55.27),
  m('ae-abu-dabi', 'Abu Dabi', 'Emiratos Árabes Unidos', 'AE', 'Asia', 24.45, 54.38),
  p('sa-pais', 'Arabia Saudita', 'SA', 'Asia', 23.0, 45.0),
  m('sa-riad', 'Riad', 'Arabia Saudita', 'SA', 'Asia', 24.71, 46.68),
  m('sa-yeda', 'Yeda', 'Arabia Saudita', 'SA', 'Asia', 21.49, 39.19),
  m('qa-doha', 'Doha', 'Catar', 'QA', 'Asia', 25.29, 51.53),
  m('kw-kuwait', 'Kuwait', 'Kuwait', 'KW', 'Asia', 29.38, 47.99),
  m('bh-manama', 'Manama', 'Baréin', 'BH', 'Asia', 26.23, 50.59),
  m('om-mascate', 'Mascate', 'Omán', 'OM', 'Asia', 23.59, 58.41),
  m('jo-aman', 'Amán', 'Jordania', 'JO', 'Asia', 31.95, 35.93),
  m('lb-beirut', 'Beirut', 'Líbano', 'LB', 'Asia', 33.89, 35.5),

  // ─── África ────────────────────────────────────────────────────────
  p('eg-pais', 'Egipto', 'EG', 'África', 26.5, 30.0),
  m('eg-cairo', 'El Cairo', 'Egipto', 'EG', 'África', 30.04, 31.24),
  m('eg-sharm', 'Sharm el-Sheij', 'Egipto', 'EG', 'África', 27.92, 34.33),
  p('ma-pais', 'Marruecos', 'MA', 'África', 32.0, -6.0),
  m('ma-casablanca', 'Casablanca', 'Marruecos', 'MA', 'África', 33.57, -7.59),
  m('ma-marrakech', 'Marrakech', 'Marruecos', 'MA', 'África', 31.63, -8.01),
  m('ma-rabat', 'Rabat', 'Marruecos', 'MA', 'África', 34.02, -6.84),
  p('za-pais', 'Sudáfrica', 'ZA', 'África', -29.0, 25.0),
  m('za-johannesburgo', 'Johannesburgo', 'Sudáfrica', 'ZA', 'África', -26.2, 28.05),
  m('za-ciudad-del-cabo', 'Ciudad del Cabo', 'Sudáfrica', 'ZA', 'África', -33.92, 18.42),
  m('za-durban', 'Durban', 'Sudáfrica', 'ZA', 'África', -29.86, 31.03),

  // ─── Oceanía ───────────────────────────────────────────────────────
  p('au-pais', 'Australia', 'AU', 'Oceanía', -25.0, 134.0),
  m('au-sidney', 'Sídney', 'Australia', 'AU', 'Oceanía', -33.87, 151.21),
  m('au-melbourne', 'Melbourne', 'Australia', 'AU', 'Oceanía', -37.81, 144.96),
  m('au-brisbane', 'Brisbane', 'Australia', 'AU', 'Oceanía', -27.47, 153.03),
  m('au-gold-coast', 'Gold Coast', 'Australia', 'AU', 'Oceanía', -28.02, 153.4),
  p('nz-pais', 'Nueva Zelanda', 'NZ', 'Oceanía', -42.5, 172.0),
  m('nz-auckland', 'Auckland', 'Nueva Zelanda', 'NZ', 'Oceanía', -36.85, 174.76),
  m('nz-wellington', 'Wellington', 'Nueva Zelanda', 'NZ', 'Oceanía', -41.29, 174.78),
  m('nz-christchurch', 'Christchurch', 'Nueva Zelanda', 'NZ', 'Oceanía', -43.53, 172.64),
  m('gu-guam', 'Guam', 'Guam', 'GU', 'Oceanía', 13.48, 144.75)
]

// ─── Reglas de tamaños (inventario real) ─────────────────────────────
// La colección de minis (2 oz "Been There Ornament" / 3 oz demitasse) es
// bastante más chica que la de tazas grandes y se arma sobre todo con
// PAÍSES, no con ciudades. Por eso, por defecto:
//
// · Taza de país → grande + mini
// · Ciudades de EE. UU. y de China → grande + mini (sus series sí sacan
//   mini por ciudad: los sets "ciudad + país" de 3 oz y los ornamentos
//   de estados)
// · País con una sola taza en el catálogo (Singapur, Praga, Taipéi…) →
//   esa taza hace de taza-país → grande + mini
// · Resto de ciudades (Hamburgo, Sevilla, Niza…) → SOLO grande; la mini
//   de esa zona es la del país
//
// Cualquier caso puntual se corrige desde la app (botón "Editar tamaños"
// en la ficha) y queda guardado en Supabase para todos.
const CITY_MINI_CCS = new Set(['US', 'CN'])

const countByCc = new Map<string, number>()
for (const r of RAW) countByCc.set(r.cc, (countByCc.get(r.cc) ?? 0) + 1)

function defaultSizes(r: RawMug): MugSize[] {
  if (r.isCountry) return ['grande', 'mini']
  if (CITY_MINI_CCS.has(r.cc)) return ['grande', 'mini']
  if ((countByCc.get(r.cc) ?? 0) === 1) return ['grande', 'mini'] // taza única del país
  return ['grande']
}

export const BASE_MUGS: Mug[] = RAW.map((r) => ({ ...r, sizes: defaultSizes(r) }))

export type SizeOverrides = Record<string, MugSize[]>

/** Aplica las correcciones de catálogo guardadas en Supabase. */
export function applyOverrides(overrides: SizeOverrides): Mug[] {
  return BASE_MUGS.map((mug) => {
    const fix = overrides[mug.id]
    if (!fix) return mug
    const sizes = SIZES.filter((s) => fix.includes(s))
    return sizes.length ? { ...mug, sizes } : mug
  })
}

export function totalSlots(mugs: Mug[]): number {
  return mugs.reduce((acc, mug) => acc + mug.sizes.length, 0)
}

export function sizeLabel(mug: Mug, size: MugSize): string {
  const series = seriesOf(mug)
  if (size === 'grande') return series === 'Global Icon' ? 'Grande · 16 oz' : 'Grande · 14 oz'
  return series === 'Global Icon' ? 'Mini · 3 oz' : 'Mini · 2 oz'
}

// Serie real por región:
//  - Been There (2018→): EE. UU., Canadá y México
//  - You Are Here (2013→): Caribe, China/HK/Macao y Ámsterdam
//  - Japan Geography: línea propia de Japón
//  - Global Icon (2008→): Europa, Medio Oriente, África, Latam, resto de Asia y Oceanía
const YAH_CCS = new Set(['AW', 'CW', 'BS', 'PR', 'KY', 'TT', 'JM', 'DO', 'CN', 'HK', 'MO'])

export function seriesOf(mug: Mug): string {
  if (mug.cc === 'US' || mug.cc === 'CA' || mug.cc === 'MX') return 'Been There'
  if (mug.cc === 'JP') return 'Japan Geography'
  if (YAH_CCS.has(mug.cc) || mug.id === 'nl-amsterdam') return 'You Are Here'
  return 'Global Icon'
}

// Clave de un coleccionable individual (taza+tamaño) en el estado local
export function slotKey(mugId: string, size: MugSize): string {
  return `${mugId}:${size}`
}

export function flagEmoji(cc: string): string {
  return cc
    .toUpperCase()
    .split('')
    .map((c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65))
    .join('')
}

export interface CountryGroup {
  country: string
  cc: string
  mugs: Mug[]
}

export interface ContinentGroup {
  continent: Continent
  countries: CountryGroup[]
  total: number
}

export function groupByContinent(mugs: Mug[]): ContinentGroup[] {
  return CONTINENT_ORDER.map((continent) => {
    const inContinent = mugs.filter((x) => x.continent === continent)
    const byCountry = new Map<string, CountryGroup>()
    for (const mug of inContinent) {
      if (!byCountry.has(mug.country)) {
        byCountry.set(mug.country, { country: mug.country, cc: mug.cc, mugs: [] })
      }
      byCountry.get(mug.country)!.mugs.push(mug)
    }
    const countries = [...byCountry.values()].sort((a, b) =>
      a.country.localeCompare(b.country, 'es')
    )
    for (const c of countries) {
      // la taza de país primero, después las ciudades por orden alfabético
      c.mugs.sort((a, b) => {
        if (a.isCountry !== b.isCountry) return a.isCountry ? -1 : 1
        return a.city.localeCompare(b.city, 'es')
      })
    }
    return { continent, countries, total: inContinent.length }
  }).filter((g) => g.total > 0)
}
