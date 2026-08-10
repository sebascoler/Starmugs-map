import { useMemo, useState } from 'react'
import {
  COLLECTION_BY_ID,
  flagEmoji,
  groupLocations,
  type Location,
  type Piece
} from '../data/catalog'

interface Props {
  locations: Location[]
  piecesOf: (loc: Location) => Piece[]
  owned: Set<string>
  onToggle: (piece: Piece) => void
  onSelect: (loc: Location) => void
}

export default function ListView({ locations, piecesOf, owned, onToggle, onSelect }: Props) {
  const groups = useMemo(() => groupLocations(locations, piecesOf), [locations, piecesOf])
  const [openCountries, setOpenCountries] = useState<Set<string>>(new Set())
  const [openLocations, setOpenLocations] = useState<Set<string>>(new Set())

  function toggle(set: Set<string>, key: string, fn: (s: Set<string>) => void) {
    const next = new Set(set)
    if (next.has(key)) next.delete(key)
    else next.add(key)
    fn(next)
  }

  return (
    <div className="list">
      {groups.map((g) => {
        const got = g.countries.reduce(
          (acc, c) =>
            acc +
            c.locations.reduce(
              (a, l) => a + piecesOf(l).filter((p) => owned.has(p.id)).length,
              0
            ),
          0
        )
        const pct = g.pieces === 0 ? 0 : Math.round((got / g.pieces) * 100)
        return (
          <section key={g.continent} className="continent">
            <div className="continent-head">
              <h2>{g.continent}</h2>
              <span className="continent-count">
                {got}/{g.pieces}
              </span>
            </div>
            <div className="continent-bar">
              <div className="continent-bar-fill" style={{ width: `${pct}%` }} />
            </div>

            <div className="countries">
              {g.countries.map((c) => {
                const ckey = `${g.continent}·${c.cc}`
                const open = openCountries.has(ckey)
                const cGot = c.locations.reduce(
                  (a, l) => a + piecesOf(l).filter((p) => owned.has(p.id)).length,
                  0
                )
                const complete = cGot === c.pieces
                return (
                  <div key={ckey} className={open ? 'country open' : 'country'}>
                    <button
                      className="country-row"
                      onClick={() => toggle(openCountries, ckey, setOpenCountries)}
                    >
                      <span className="country-flag">{flagEmoji(c.cc)}</span>
                      <span className="country-name">{c.country}</span>
                      <span className={complete ? 'country-progress complete' : 'country-progress'}>
                        {complete ? '★' : ''} {cGot}/{c.pieces}
                      </span>
                      <span className="chevron">{open ? '▾' : '▸'}</span>
                    </button>

                    {open && (
                      <ul className="loc-rows">
                        {c.locations.map((loc) => {
                          const ps = piecesOf(loc)
                          const lGot = ps.filter((p) => owned.has(p.id)).length
                          const lOpen = openLocations.has(loc.k)
                          const lComplete = lGot === ps.length
                          return (
                            <li key={loc.k} className={lGot > 0 ? 'loc owned' : 'loc'}>
                              <div className="loc-head">
                                <button
                                  className="loc-toggle"
                                  onClick={() => toggle(openLocations, loc.k, setOpenLocations)}
                                >
                                  <span className="loc-icon">
                                    {lComplete ? '☕' : lGot > 0 ? '◐' : '○'}
                                  </span>
                                  <span className="loc-name">
                                    {loc.n}
                                    {loc.kind === 'country' && <em className="loc-tag">país</em>}
                                    {loc.kind === 'state' && <em className="loc-tag">estado</em>}
                                  </span>
                                  <span className="loc-count">
                                    {lGot}/{ps.length}
                                  </span>
                                  <span className="chevron">{lOpen ? '▾' : '▸'}</span>
                                </button>
                                <button
                                  className="loc-map"
                                  onClick={() => onSelect(loc)}
                                  title="Ver ficha"
                                >
                                  ⓘ
                                </button>
                              </div>

                              {lOpen && (
                                <ul className="piece-rows">
                                  {ps.map((p) => {
                                    const has = owned.has(p.id)
                                    const col = COLLECTION_BY_ID.get(p.c)
                                    return (
                                      <li key={p.id}>
                                        <button
                                          className={has ? 'piece-row on' : 'piece-row'}
                                          onClick={() => onToggle(p)}
                                        >
                                          <span className="piece-check">{has ? '★' : '○'}</span>
                                          <span className="piece-name">{p.n}</span>
                                          <span className="piece-col">{col?.name}</span>
                                          <span className="piece-oz">{col ? `${col.oz}oz` : ''}</span>
                                        </button>
                                      </li>
                                    )
                                  })}
                                </ul>
                              )}
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
      <p className="list-foot">
        ✦ {locations.length} lugares ✦
      </p>
    </div>
  )
}
