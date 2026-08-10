import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import { MUGS, type Mug } from './data/mugs'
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
  const [owned, setOwned] = useState<Set<string>>(new Set())
  const [selected, setSelected] = useState<Mug | null>(null)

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
      return
    }
    supabase
      .from('user_mugs')
      .select('mug_id')
      .eq('owned', true)
      .then(({ data, error }) => {
        if (!error && data) setOwned(new Set(data.map((r) => r.mug_id as string)))
      })
  }, [session?.user.id])

  const toggleOwned = useCallback(
    async (mug: Mug) => {
      if (!session) return
      const has = owned.has(mug.id)
      const next = new Set(owned)
      if (has) next.delete(mug.id)
      else next.add(mug.id)
      setOwned(next)
      const { error } = await supabase.from('user_mugs').upsert(
        {
          user_id: session.user.id,
          mug_id: mug.id,
          owned: !has,
          obtained_at: !has ? new Date().toISOString() : null
        },
        { onConflict: 'user_id,mug_id' }
      )
      if (error) {
        // revertir si falló la escritura
        setOwned(owned)
      }
    },
    [session, owned]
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
        ownedCount={owned.size}
        total={MUGS.length}
        tab={tab}
        onTab={setTab}
        onLogout={() => supabase.auth.signOut()}
      />
      <main className="content">
        {tab === 'map' ? (
          <MapView mugs={MUGS} owned={owned} onSelect={setSelected} />
        ) : (
          <ListView mugs={MUGS} owned={owned} onToggle={toggleOwned} onSelect={setSelected} />
        )}
      </main>
      {selected && (
        <MugSheet
          mug={selected}
          isOwned={owned.has(selected.id)}
          onToggle={() => toggleOwned(selected)}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  )
}
