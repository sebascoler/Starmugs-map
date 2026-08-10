import { flagEmoji, type Mug } from '../data/mugs'

interface Props {
  mug: Mug
  isOwned: boolean
  onToggle: () => void
  onClose: () => void
}

export default function MugSheet({ mug, isOwned, onToggle, onClose }: Props) {
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className={isOwned ? 'sheet-mug owned' : 'sheet-mug'}>
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <path
              d="M14 18h30a2 2 0 0 1 2 2v4h4a8 8 0 0 1 0 16h-4.6A16 16 0 0 1 30 52h-2A16 16 0 0 1 12 36V20a2 2 0 0 1 2-2Z"
              fill={isOwned ? 'rgba(227,180,88,0.22)' : 'none'}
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
          {flagEmoji(mug.cc)} {mug.country} · {mug.continent}
        </p>
        <p className={isOwned ? 'sheet-status got' : 'sheet-status'}>
          {isOwned ? '★ ¡En tu colección!' : 'Todavía te falta esta taza'}
        </p>
        <button className={isOwned ? 'btn-toggle owned' : 'btn-toggle'} onClick={onToggle}>
          {isOwned ? 'Quitar de mi colección' : '¡La tengo! ☕'}
        </button>
        <button className="btn-ghost sheet-close" onClick={onClose}>
          Cerrar
        </button>
      </div>
    </div>
  )
}
