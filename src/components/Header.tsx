import type { Tab, Filter } from '../App'
import { sizeLabel, type Collection } from '../data/catalog'

interface Props {
  name: string
  ownedCount: number
  total: number
  tab: Tab
  onTab: (t: Tab) => void
  filter: Filter
  onFilter: (f: Filter) => void
  collections: Collection[]
  onLogout: () => void
}

export default function Header({
  name, ownedCount, total, tab, onTab, filter, onFilter, collections, onLogout
}: Props) {
  const pct = total === 0 ? 0 : Math.round((ownedCount / total) * 100)
  const r = 17
  const circ = 2 * Math.PI * r

  return (
    <header className="header">
      <div className="header-top">
        <div className="brand">
          <span className="brand-mug">☕</span>
          <div>
            <h1>Starmugs</h1>
            <p>Hola, {name} ✦</p>
          </div>
        </div>
        <div className="header-right">
          <div className="progress-ring" title={`${ownedCount} de ${total}`}>
            <svg viewBox="0 0 44 44">
              <circle className="ring-bg" cx="22" cy="22" r={r} />
              <circle
                className="ring-fg"
                cx="22"
                cy="22"
                r={r}
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - ownedCount / Math.max(total, 1))}
              />
            </svg>
            <span className="ring-label">{pct}%</span>
          </div>
          <button className="btn-ghost" onClick={onLogout} title="Cerrar sesión">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      </div>

      <div className="header-stats">
        <span className="stat-count">
          <strong>{ownedCount}</strong> / {total} tazas
        </span>
        <nav className="tabs">
          <button className={tab === 'map' ? 'tab active' : 'tab'} onClick={() => onTab('map')}>
            🗺️ Mapa
          </button>
          <button className={tab === 'list' ? 'tab active' : 'tab'} onClick={() => onTab('list')}>
            📖 Álbum
          </button>
        </nav>
      </div>

      <div className="filters" role="tablist" aria-label="Colecciones">
        <button
          className={filter === 'all' ? 'filter active' : 'filter'}
          onClick={() => onFilter('all')}
        >
          Todas <span className="filter-n">{collections.reduce((a, c) => a + c.count, 0)}</span>
        </button>
        {collections.map((c) => (
          <button
            key={c.id}
            className={filter === c.id ? 'filter active' : 'filter'}
            onClick={() => onFilter(c.id)}
            title={`${c.name} · ${sizeLabel(c.oz)} · ${c.era}`}
          >
            {c.name} <span className="filter-n">{c.count}</span>
          </button>
        ))}
      </div>
    </header>
  )
}
