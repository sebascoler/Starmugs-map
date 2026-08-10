import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import {
  COLLECTIONS,
  LOCATIONS,
  PIECES,
  PIECES_BY_LOCATION,
  type Location,
  type Piece
} from './data/catalog'
import Login from './components/Login'
import Header from './components/Header'
import MapView from './components/MapView'
import ListView from './components/ListView'
import LocationSheet from './components/LocationSheet'

export type Tab = 'map' | 'list'
/** id de colección activa, o 'all' */
export type Filter = string

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [booting, setBooting] = useState(true)
  const [tab, setTab] = useState<Tab>('map')
  const [filter, setFilter] = useState<Filter>('all')
  const [owned, setOwned] = useState<Set<string>>(new Set())
  const [selectedKey, setSelectedKey] = useState<string | null>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setBooting(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) {
      setOwned(new Set())
      return
    }
    supabase
      .from('user_pieces')
      .select('piece_id')
      .eq('owned', true)
      .then(({ data, error }) => {
        if (!error && data) setOwned(new Set(data.map((r) => r.piece_id as string)))
      })
  }, [session?.user.id])

  const togglePiece = useCallback(
    async (piece: Piece) => {
      if (!session) return
      const has = owned.has(piece.id)
      const next = new Set(owned)
      if (has) next.delete(piece.id)
      else next.add(piece.id)
      setOwned(next)
      const { error } = await supabase.from('user_pieces').upsert(
        {
          user_id: session.user.id,
          piece_id: piece.id,
          owned: !has,
          obtained_at: !has ? new Date().toISOString() : null,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'user_id,piece_id' }
      )
      if (error) setOwned(owned)
    },
    [session, owned]
  )

  /** piezas visibles de una ubicación según el filtro de colección */
  const piecesOf = useCallback(
    (loc: Location): Piece[] => {
      const all = PIECES_BY_LOCATION.get(loc.k) ?? []
      return filter === 'all' ? all : all.filter((p) => p.c === filter)
    },
    [filter]
  )

  const visibleLocations = useMemo(
    () => LOCATIONS.filter((l) => piecesOf(l).length > 0),
    [piecesOf]
  )

  const { ownedCount, total } = useMemo(() => {
    const list = filter === 'all' ? PIECES : PIECES.filter((p) => p.c === filter)
    let got = 0
    for (const p of list) if (owned.has(p.id)) got++
    return { ownedCount: got, total: list.length }
  }, [filter, owned])

  const selected = useMemo(
    () => (selectedKey ? LOCATIONS.find((l) => l.k === selectedKey) ?? null : null),
    [selectedKey]
  )

  const displayName = useMemo(() => {
    const email = session?.user.email ?? ''
    const raw = (session?.user.user_metadata?.name as string) || email.split('@')[0] || ''
    return raw.charAt(0).toUpperCase() + raw.slice(1)
  }, [session])

  if (booting) {
    return (
      <div className="boot">
        <div className="boot-mug">☕</div>
      </div>
    )
  }
  if (!session) return <Login />

  return (
    <div className="app">
      <Header
        name={displayName}
        ownedCount={ownedCount}
        total={total}
        tab={tab}
        onTab={setTab}
        filter={filter}
        onFilter={setFilter}
        collections={COLLECTIONS}
        onLogout={() => supabase.auth.signOut()}
      />
      <main className="content">
        {tab === 'map' ? (
          <MapView
            locations={visibleLocations}
            piecesOf={piecesOf}
            owned={owned}
            onSelect={(l) => setSelectedKey(l.k)}
          />
        ) : (
          <ListView
            locations={visibleLocations}
            piecesOf={piecesOf}
            owned={owned}
            onToggle={togglePiece}
            onSelect={(l) => setSelectedKey(l.k)}
          />
        )}
      </main>
      {selected && (
        <LocationSheet
          location={selected}
          pieces={piecesOf(selected)}
          allPieces={PIECES_BY_LOCATION.get(selected.k) ?? []}
          owned={owned}
          onToggle={togglePiece}
          onClose={() => setSelectedKey(null)}
        />
      )}
    </div>
  )
}
