import { flagEmoji, seriesOf, sizeLabel, slotKey, type Mug, type MugSize } from '../data/mugs'

interface Props {
  mug: Mug
  owned: Set<string>
  onToggle: (size: MugSize) => void
  onClose: () => void
}

export default function MugSheet({ mug, owned, onToggle, onClose }: Props) {
  const gotCount = mug.sizes.filter((s) => owned.has(slotKey(mug.id, s))).length
  const complete = gotCount === mug.sizes.length

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className={gotCount > 0 ? 'sheet-mug owned' : 'sheet-mug'}>
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <path
              d="M14 18h30a2 2 0 0 1 2 2v4h4a8 8 0 0 1 0 16h-4.6A16 16 0 0 1 30 52h-2A16 16 0 0 1 12 36V20a2 2 0 0 1 2-2Z"
              fill={gotCount > 0 ? 'rgba(227,180,88,0.22)' : 'none'}
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M46 28h4a4 4 0 0 1 0 8h-4" fill="none" stroke="currentColor" strokeWidth="3" />
            <path
              d="M22 12c0-2 2-2 2-4M30 12c0-2 2-2 2-4M38 12c0-2 2-2 2-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
        </div>
        <h3 className="sheet-city">{mug.city}</h3>
        <p className="sheet-country">
          {flagEmoji(mug.cc)}{' '}
          {mug.isCountry ? `Taza de país · ${mug.continent}` : `${mug.country} · ${mug.continent}`}
        </p>
        <p className="sheet-series">Serie {seriesOf(mug)}</p>
        <p className={complete ? 'sheet-status got' : 'sheet-status'}>
          {complete
            ? mug.sizes.length > 1
              ? '★ ¡Completa, tenés las dos!'
              : '★ ¡En tu colección!'
            : gotCount > 0
              ? '◐ Tenés una de las dos'
              : mug.sizes.length > 1
                ? 'Todavía no tenés ninguna de acá'
                : mug.sizes.length === 1 && mug.sizes[0] === 'grande'
                  ? 'Esta solo existe en tamaño grande'
                  : 'Todavía te falta esta taza'}
        </p>
        <div className={mug.sizes.length > 1 ? 'sheet-sizes' : 'sheet-sizes single'}>
          {mug.sizes.map((size) => {
            const has = owned.has(slotKey(mug.id, size))
            return (
              <button
                key={size}
                className={has ? 'btn-size owned' : 'btn-size'}
                onClick={() => onToggle(size)}
              >
                <span className="btn-size-icon">{size === 'grande' ? '☕' : '🤏'}</span>
                <span className="btn-size-label">{sizeLabel(mug, size)}</span>
                <span className="btn-size-state">{has ? '★ La tengo' : 'No la tengo'}</span>
              </button>
            )
          })}
        </div>
        <button className="btn-ghost sheet-close" onClick={onClose}>
          Cerrar
        </button>
      </div>
    </div>
  )
}
