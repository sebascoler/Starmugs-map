import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import {
  applyOverrides,
  slotKey,
  totalSlots,
  type Mug,
  type MugSize,
  type SizeOverrides
} from './data/mugs'
import Login from './components/Login'
import Header from './components/Header'
import MapView from './components/MapView'
import ListView from './components/ListView'
import MugSheet from './components/MugSheet'

export type Tab = 'map' | 'list'

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [booting, setBooting] = useState(true)
  const [tab, setTab] = useState<Tab>('map')
  // claves "mugId:size" de los coleccionables que el usuario tiene
  const [owned, setOwned] = useState<Set<string>>(new Set())
  // correcciones de catálogo: qué tamaños existen realmente de cada taza
  const [overrides, setOverrides] = useState<SizeOverrides>({})
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const mugs = useMemo(() => applyOverrides(overrides), [overrides])
  const selected = useMemo(
    () => mugs.find((m) => m.id === selectedId) ?? null,
    [mugs, selectedId]
  )

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setBooting(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) {
      setOwned(new Set())
      setOverrides({})
      return
    }
    supabase
      .from('user_mugs')
      .select('mug_id, size')
      .eq('owned', true)
      .then(({ data, error }) => {
        if (!error && data) {
          setOwned(new Set(data.map((r) => slotKey(r.mug_id as string, r.size as MugSize))))
        }
      })
    supabase
      .from('catalog_overrides')
      .select('mug_id, sizes')
      .then(({ data, error }) => {
        if (!error && data) {
          const next: SizeOverrides = {}
          for (const row of data) next[row.mug_id as string] = row.sizes as MugSize[]
          setOverrides(next)
        }
      })
  }, [session?.user.id])

  const toggleOwned = useCallback(
    async (mug: Mug, size: MugSize) => {
      if (!session) return
      const key = slotKey(mug.id, size)
      const has = owned.has(key)
      const next = new Set(owned)
      if (has) next.delete(key)
      else next.add(key)
      setOwned(next)
      const { error } = await supabase.from('user_mugs').upsert(
        {
          user_id: session.user.id,
          mug_id: mug.id,
          size,
          owned: !has,
          obtained_at: !has ? new Date().toISOString() : null
        },
        { onConflict: 'user_id,mug_id,size' }
      )
      if (error) {
        // revertir si falló la escritura
        setOwned(owned)
      }
    },
    [session, owned]
  )

  const setMugSizes = useCallback(
    async (mug: Mug, sizes: MugSize[]) => {
      if (!session || sizes.length === 0) return
      const prev = overrides
      setOverrides({ ...overrides, [mug.id]: sizes })
      const { error } = await supabase.from('catalog_overrides').upsert(
        {
          mug_id: mug.id,
          sizes,
          updated_by: session.user.id,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'mug_id' }
      )
      if (error) setOverrides(prev)
    },
    [session, overrides]
  )

  // solo cuenta casilleros que existen en el catálogo actual
  const ownedCount = useMemo(
    () =>
      mugs.reduce(
        (acc, mug) => acc + mug.sizes.filter((s) => owned.has(slotKey(mug.id, s))).length,
        0
      ),
    [mugs, owned]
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
        total={totalSlots(mugs)}
        tab={tab}
        onTab={setTab}
        onLogout={() => supabase.auth.signOut()}
      />
      <main className="content">
        {tab === 'map' ? (
          <MapView mugs={mugs} owned={owned} onSelect={(m) => setSelectedId(m.id)} />
        ) : (
          <ListView
            mugs={mugs}
            owned={owned}
            onToggle={toggleOwned}
            onSelect={(m) => setSelectedId(m.id)}
          />
        )}
      </main>
      {selected && (
        <MugSheet
          mug={selected}
          owned={owned}
          onToggle={(size) => toggleOwned(selected, size)}
          onSetSizes={(sizes) => setMugSizes(selected, sizes)}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  )
}
