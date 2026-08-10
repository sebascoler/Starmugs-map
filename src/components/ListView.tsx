import { useMemo, useState } from 'react'
import { groupByContinent, flagEmoji, type Mug } from '../data/mugs'

interface Props {
  mugs: Mug[]
  owned: Set<string>
  onToggle: (mug: Mug) => void
  onSelect: (mug: Mug) => void
}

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

  return (
    <div className="list">
      {groups.map((g) => {
        const gotten = g.countries.reduce(
          (acc, c) => acc + c.mugs.filter((x) => owned.has(x.id)).length,
          0
        )
        const pct = Math.round((gotten / g.total) * 100)
        return (
          <section key={g.continent} className="continent">
            <div className="continent-head">
              <h2>{g.continent}</h2>
              <span className="continent-count">
                {gotten}/{g.total}
              </span>
            </div>
            <div className="continent-bar">
              <div className="continent-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <div className="countries">
              {g.countries.map((c) => {
                const key = `${g.continent}·${c.country}`
                const open = openCountries.has(key)
                const cGot = c.mugs.filter((x) => owned.has(x.id)).length
                const complete = cGot === c.mugs.length
                return (
                  <div key={key} className={open ? 'country open' : 'country'}>
                    <button className="country-row" onClick={() => toggleCountry(key)}>
                      <span className="country-flag">{flagEmoji(c.cc)}</span>
                      <span className="country-name">{c.country}</span>
                      <span className={complete ? 'country-progress complete' : 'country-progress'}>
                        {complete ? '★' : ''} {cGot}/{c.mugs.length}
                      </span>
                      <span className="chevron">{open ? '▾' : '▸'}</span>
                    </button>
                    {open && (
                      <ul className="mug-rows">
                        {c.mugs.map((mug) => {
                          const isOwned = owned.has(mug.id)
                          return (
                            <li key={mug.id} className={isOwned ? 'mug-row owned' : 'mug-row'}>
                              <button className="mug-info" onClick={() => onSelect(mug)}>
                                <span className="mug-icon">{isOwned ? '☕' : '○'}</span>
                                <span className="mug-city">{mug.city}</span>
                              </button>
                              <button
                                className={isOwned ? 'toggle on' : 'toggle'}
                                onClick={() => onToggle(mug)}
                                aria-label={isOwned ? 'Marcar como no tenida' : 'Marcar como tenida'}
                              >
                                <span className="toggle-knob" />
                              </button>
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
      <p className="list-foot">✦ {mugs.length} tazas en el álbum ✦</p>
    </div>
  )
}
