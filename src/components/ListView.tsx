import { useMemo, useState } from 'react'
import { groupByContinent, flagEmoji, slotKey, type Mug, type MugSize } from '../data/mugs'

interface Props {
  mugs: Mug[]
  owned: Set<string>
  onToggle: (mug: Mug, size: MugSize) => void
  onSelect: (mug: Mug) => void
}

const SIZE_SHORT: Record<MugSize, string> = { grande: 'Grande', mini: 'Mini' }

export default function ListView({ mugs, owned, onToggle, onSelect }: Props) {
  const groups = useMemo(() => groupByContinent(mugs), [mugs])
  const [openCountries, setOpenCountries] = useState<Set<string>>(new Set())

  function toggleCountry(key: string) {
    setOpenCountries((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  function ownedIn(list: Mug[]): number {
    return list.reduce(
      (acc, m) => acc + m.sizes.filter((s) => owned.has(slotKey(m.id, s))).length,
      0
    )
  }

  function slotsIn(list: Mug[]): number {
    return list.reduce((acc, m) => acc + m.sizes.length, 0)
  }

  return (
    <div className="list">
      {groups.map((g) => {
        const allMugs = g.countries.flatMap((c) => c.mugs)
        const gotten = ownedIn(allMugs)
        const total = slotsIn(allMugs)
        const pct = Math.round((gotten / total) * 100)
        return (
          <section key={g.continent} className="continent">
            <div className="continent-head">
              <h2>{g.continent}</h2>
              <span className="continent-count">
                {gotten}/{total}
              </span>
            </div>
            <div className="continent-bar">
              <div className="continent-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="countries">
              {g.countries.map((c) => {
                const key = `${g.continent}·${c.country}`
                const open = openCountries.has(key)
                const cGot = ownedIn(c.mugs)
                const cTotal = slotsIn(c.mugs)
                const complete = cGot === cTotal
                return (
                  <div key={key} className={open ? 'country open' : 'country'}>
                    <button className="country-row" onClick={() => toggleCountry(key)}>
                      <span className="country-flag">{flagEmoji(c.cc)}</span>
                      <span className="country-name">{c.country}</span>
                      <span className={complete ? 'country-progress complete' : 'country-progress'}>
                        {complete ? '★' : ''} {cGot}/{cTotal}
                      </span>
                      <span className="chevron">{open ? '▾' : '▸'}</span>
                    </button>
                    {open && (
                      <ul className="mug-rows">
                        {c.mugs.map((mug) => {
                          const gotCount = mug.sizes.filter((s) =>
                            owned.has(slotKey(mug.id, s))
                          ).length
                          return (
                            <li key={mug.id} className={gotCount > 0 ? 'mug-row owned' : 'mug-row'}>
                              <button className="mug-info" onClick={() => onSelect(mug)}>
                                <span className="mug-icon">
                                  {gotCount === mug.sizes.length ? '☕' : gotCount > 0 ? '◐' : '○'}
                                </span>
                                <span className="mug-city">
                                  {mug.isCountry ? `${mug.city} · país` : mug.city}
                                </span>
                              </button>
                              <div className="size-chips">
                                {mug.sizes.map((size) => {
                                  const has = owned.has(slotKey(mug.id, size))
                                  return (
                                    <button
                                      key={size}
                                      className={has ? 'chip on' : 'chip'}
                                      onClick={() => onToggle(mug, size)}
                                      aria-label={`${SIZE_SHORT[size]} de ${mug.city}: ${has ? 'la tengo' : 'no la tengo'}`}
                                    >
                                      {size === 'grande' ? '☕' : '🤏'} {SIZE_SHORT[size]}
                                    </button>
                                  )
                                })}
                              </div>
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
        ✦ {mugs.length} tazas · {mugs.reduce((a, m) => a + m.sizes.length, 0)} coleccionables ✦
      </p>
    </div>
  )
}
