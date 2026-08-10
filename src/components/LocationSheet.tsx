import {
  COLLECTION_BY_ID,
  countryName,
  flagEmoji,
  sizeLabel,
  type Location,
  type Piece
} from '../data/catalog'

interface Props {
  location: Location
  /** piezas visibles según el filtro activo */
  pieces: Piece[]
  /** todas las piezas del lugar, para el contexto */
  allPieces: Piece[]
  owned: Set<string>
  onToggle: (piece: Piece) => void
  onClose: () => void
}

const KIND_LABEL: Record<string, string> = {
  country: 'Taza de país',
  state: 'Estado',
  spot: 'Lugar'
}

export default function LocationSheet({
  location, pieces, allPieces, owned, onToggle, onClose
}: Props) {
  const got = pieces.filter((p) => owned.has(p.id)).length
  const complete = pieces.length > 0 && got === pieces.length
  const hidden = allPieces.length - pieces.length

  // agrupar por colección, respetando el orden del catálogo
  const groups = new Map<string, Piece[]>()
  for (const p of pieces) {
    const list = groups.get(p.c)
    if (list) list.push(p)
    else groups.set(p.c, [p])
  }

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet sheet-tall" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />

        <div className="sheet-head">
          <h3 className="sheet-city">{location.n}</h3>
          <p className="sheet-country">
            {flagEmoji(location.cc)} {countryName(location)} · {location.ct}
            {KIND_LABEL[location.kind] ? ` · ${KIND_LABEL[location.kind]}` : ''}
          </p>
          <p className={complete ? 'sheet-status got' : 'sheet-status'}>
            {complete ? '★ ¡Lugar completo!' : `${got} de ${pieces.length} en tu colección`}
            {hidden > 0 && <span className="sheet-hidden"> · {hidden} en otras colecciones</span>}
          </p>
        </div>

        <div className="sheet-list">
          {[...groups.entries()].map(([cid, list]) => {
            const col = COLLECTION_BY_ID.get(cid)
            return (
              <section key={cid} className="sheet-group">
                <div className="sheet-group-head">
                  <span className="sheet-group-name">{col?.name ?? cid}</span>
                  <span className="sheet-group-meta">
                    {col ? `${sizeLabel(col.oz)} · ${col.era}` : ''}
                  </span>
                </div>
                {list.map((p) => {
                  const has = owned.has(p.id)
                  return (
                    <button
                      key={p.id}
                      className={has ? 'piece-row on' : 'piece-row'}
                      onClick={() => onToggle(p)}
                    >
                      <span className="piece-check">{has ? '★' : '○'}</span>
                      <span className="piece-name">{p.n}</span>
                      <span className="piece-oz">{col ? `${col.oz}oz` : ''}</span>
                    </button>
                  )
                })}
              </section>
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
