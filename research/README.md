# Research: colecciones reales de tazas Starbucks

Investigación previa a incorporar las colecciones a la app. **Nada de esto está
aún conectado a la web ni a Supabase.**

## Fuentes

| Archivo | Origen | Cobertura |
|---|---|---|
| `fredorange_all_series.csv` | [FredOrange](https://fredorange.com/) vía [amy17519/FredorangeMuggers](https://github.com/amy17519/FredorangeMuggers) | **5.329 piezas / 47 ediciones**, 1994 → ~2018, todas las series |
| `been_there_starbucks-mugs.json` | [starbucks-mugs.com](https://starbucks-mugs.com/category/been-there/) vía [andorsk/starbucks-mugs](https://github.com/andorsk/starbucks-mugs) | **464 tazas Been There**, 2018 → 2026 (332 con lat/long) |
| `catalog_research.json` | consolidado propio | 21 colecciones de ciudad/país con sus listas de ciudad+país |

Los sitios catálogo (starbucks-mugs.com, fredorange.com, bucksmugs.nl, wikibooks)
están bloqueados por la política de egress de la sesión; los datos se obtuvieron
de scrapes públicos ya publicados en GitHub.

## Colecciones de ciudad/país (2.050 piezas)

| Colección | Tamaño | Época | Piezas |
|---|---|---|---|
| Been There | 14 oz | 2018→ | 435 (+29 Disney/Star Wars/Christmas/Marvel) |
| Been There Ornaments | 2 oz | 2018→ | 66 inicial + internacionales |
| You Are Here | 14 oz | 2013-2018 | 109 |
| You Are Here Mini | 3 oz | 2013-2018 | 9 |
| YAH Ornaments | 2 oz | 2014→ | 41 (nivel país en Europa) |
| Icon | 16 oz | 2008-2013 | 423 (326 ciudades, 68 países) |
| Icon Mini | 3 oz | 2008-2013 | 176 (134 ciudades) |
| Relief | 16 oz | 2010→ | 149 |
| Architecture (+Mini) | 16 / 3 oz | 2006-2008 | 64 + 9 |
| City Scenes (+Mini) | 16 / 3 oz | 2003-2006 | 26 + 7 |
| Skyline (+Mini, +Giant) | 16 / 3 / 20 oz | 2002-2004 | 55 + 7 + 34 |
| City Parks | 16 oz | 2007 | 12 |
| Collector Series (+Mini) | 16 / 3 oz | 1994-2002 | 303 + 25 |
| States of Bean | 16 oz | 1997 | 16 |
| 99 City / State | 16 oz | 1999 | 27 + 4 |
| Japan Country | varios | regional | 57 |

Fuera de alcance (no son tazas de ciudad): Holiday (427), Limited Edition (1.111),
Christmas (216), Anniversary (128), Barista, Coffee Origin/Blend, tumblers (787),
Asian Artsy (335), prototipos rechazados.

## Hallazgo clave: por qué Hamburgo no tiene mini

**El tamaño mini no es un atributo de la ciudad, es una colección aparte** y cada
una cubre un conjunto distinto:

- En **Icon** (2008-2013) solo **130 de las 326 ciudades** tuvieron mini de 3 oz.
  Hamburgo *sí* tuvo (grande + mini); Niza *no* (solo grande).
- En la era actual, el mini de Alemania es el **YAH Ornament – Germany**, que es
  de **nivel país**: existe Alemania, no existe Hamburgo.
- Los **Been There Ornaments** arrancaron con 50 estados de EE. UU., 10 ciudades
  de EE. UU., Canadá + 4 ciudades canadienses y Pike Place, y después sumaron
  países internacionales.

Conclusión de modelado: cada pieza es `(colección, ubicación)`. La app no debe
asumir "toda ciudad tiene grande y mini", sino listar las piezas que existen en
cada colección.
