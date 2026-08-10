import { useMemo, useRef, useState } from 'react'
import { geoNaturalEarth1, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { FeatureCollection, Geometry } from 'geojson'
import worldData from 'world-atlas/countries-110m.json'
import { slotKey, type Mug } from '../data/mugs'

const W = 960
const H = 500
const MIN_K = 1
const MAX_K = 14

interface Props {
  mugs: Mug[]
  owned: Set<string>
  onSelect: (mug: Mug) => void
}

interface Transform {
  k: number
  x: number
  y: number
}

export default function MapView({ mugs, owned, onSelect }: Props) {
  const [t, setT] = useState<Transform>({ k: 1, x: 0, y: 0 })
  const svgRef = useRef<SVGSVGElement>(null)
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const lastPinch = useRef<number | null>(null)
  const moved = useRef(false)

  const { landPath, spherePath, graticulePath, projected } = useMemo(() => {
    const projection = geoNaturalEarth1().fitExtent(
      [
        [8, 8],
        [W - 8, H - 8]
      ],
      { type: 'Sphere' }
    )
    const path = geoPath(projection)
    const world = worldData as unknown as {
      type: 'Topology'
      objects: { countries: object }
    }
    const countries = feature(
      world as never,
      world.objects.countries as never
    ) as unknown as FeatureCollection<Geometry>

    const graticule = {
      type: 'MultiLineString' as const,
      coordinates: [
        ...Array.from({ length: 11 }, (_, i) => {
          const lat = -75 + i * 15
          return Array.from({ length: 73 }, (_, j) => [-180 + j * 5, lat])
        }),
        ...Array.from({ length: 13 }, (_, i) => {
          const lng = -180 + i * 30
          return Array.from({ length: 31 }, (_, j) => [lng, -75 + j * 5])
        })
      ]
    }

    return {
      landPath: countries.features.map((f) => path(f) ?? '').join(' '),
      spherePath: path({ type: 'Sphere' }) ?? '',
      graticulePath: path(graticule) ?? '',
      projected: mugs.map((mug) => {
        const p = projection([mug.lng, mug.lat]) ?? [0, 0]
        return { mug, x: p[0], y: p[1] }
      })
    }
  }, [mugs])

  function toSvgPoint(clientX: number, clientY: number): [number, number] {
    const svg = svgRef.current!
    const rect = svg.getBoundingClientRect()
    return [((clientX - rect.left) / rect.width) * W, ((clientY - rect.top) / rect.height) * H]
  }

  function clamp(next: Transform): Transform {
    const k = Math.min(MAX_K, Math.max(MIN_K, next.k))
    const maxPan = 0.5 * W * (k - 1)
    const maxPanY = 0.5 * H * (k - 1)
    return {
      k,
      x: Math.min(maxPan, Math.max(-maxPan, next.x)),
      y: Math.min(maxPanY, Math.max(-maxPanY, next.y))
    }
  }

  function zoomAt(px: number, py: number, factor: number) {
    setT((prev) => {
      const k = Math.min(MAX_K, Math.max(MIN_K, prev.k * factor))
      const real = factor === 0 ? 1 : k / prev.k
      return clamp({
        k,
        x: px - real * (px - prev.x),
        y: py - real * (py - prev.y)
      })
    })
  }

  function handleWheel(e: React.WheelEvent) {
    const [px, py] = toSvgPoint(e.clientX, e.clientY)
    zoomAt(px, py, Math.pow(2, -e.deltaY * 0.002))
  }

  function handlePointerDown(e: React.PointerEvent) {
    ;(e.target as Element).setPointerCapture?.(e.pointerId)
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY })
    moved.current = false
  }

  function handlePointerMove(e: React.PointerEvent) {
    const prev = pointers.current.get(e.pointerId)
    if (!prev) return
    const pts = pointers.current
    if (pts.size === 1) {
      const svg = svgRef.current!
      const rect = svg.getBoundingClientRect()
      const dx = ((e.clientX - prev.x) / rect.width) * W
      const dy = ((e.clientY - prev.y) / rect.height) * H
      if (Math.abs(e.clientX - prev.x) + Math.abs(e.clientY - prev.y) > 3) moved.current = true
      setT((old) => clamp({ ...old, x: old.x + dx, y: old.y + dy }))
    } else if (pts.size === 2) {
      moved.current = true
      const entries = [...pts.entries()].map(([id, p]) =>
        id === e.pointerId ? { x: e.clientX, y: e.clientY } : p
      )
      const dist = Math.hypot(entries[0].x - entries[1].x, entries[0].y - entries[1].y)
      if (lastPinch.current != null && lastPinch.current > 0) {
        const cx = (entries[0].x + entries[1].x) / 2
        const cy = (entries[0].y + entries[1].y) / 2
        const [px, py] = toSvgPoint(cx, cy)
        zoomAt(px, py, dist / lastPinch.current)
      }
      lastPinch.current = dist
    }
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY })
  }

  function handlePointerUp(e: React.PointerEvent) {
    pointers.current.delete(e.pointerId)
    if (pointers.current.size < 2) lastPinch.current = null
  }

  const dotR = Math.max(2.2, 5.5 / t.k)
  const strokeW = Math.max(0.4, 1.4 / t.k)

  return (
    <div className="map-wrap">
      <svg
        ref={svgRef}
        className="map"
        viewBox={`0 0 ${W} ${H}`}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <defs>
          <radialGradient id="oceanGlow" cx="50%" cy="42%" r="70%">
            <stop offset="0%" stopColor="#10442f" />
            <stop offset="100%" stopColor="#082418" />
          </radialGradient>
          <filter id="dotGlow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g transform={`translate(${t.x},${t.y}) scale(${t.k})`}>
          <path d={spherePath} fill="url(#oceanGlow)" stroke="#2c5c46" strokeWidth={1 / t.k} />
          <path d={graticulePath} fill="none" stroke="#1b4632" strokeWidth={0.5 / t.k} opacity="0.55" />
          <path d={landPath} fill="#1e5138" stroke="#0b2e22" strokeWidth={0.6 / t.k} />
          {projected.map(({ mug, x, y }) => {
            const got = mug.sizes.filter((s) => owned.has(slotKey(mug.id, s))).length
            const complete = got === mug.sizes.length
            const partial = got > 0 && !complete
            return (
              <g
                key={mug.id}
                className="map-dot"
                onClick={() => {
                  if (!moved.current) onSelect(mug)
                }}
              >
                <circle cx={x} cy={y} r={dotR * 2.2} fill="transparent" />
                {mug.isCountry && (
                  <circle
                    cx={x}
                    cy={y}
                    r={dotR * 1.7}
                    fill="none"
                    stroke={got > 0 ? 'rgba(227,180,88,0.6)' : 'rgba(247,243,232,0.35)'}
                    strokeWidth={strokeW * 0.8}
                    strokeDasharray={`${2.5 / t.k} ${2 / t.k}`}
                  />
                )}
                {complete ? (
                  <circle
                    cx={x}
                    cy={y}
                    r={dotR}
                    fill="#e3b458"
                    stroke="#fff7e6"
                    strokeWidth={strokeW}
                    filter="url(#dotGlow)"
                  />
                ) : partial ? (
                  <circle
                    cx={x}
                    cy={y}
                    r={dotR * 0.9}
                    fill="rgba(227,180,88,0.35)"
                    stroke="#e3b458"
                    strokeWidth={strokeW * 1.2}
                  />
                ) : (
                  <circle
                    cx={x}
                    cy={y}
                    r={dotR * 0.85}
                    fill="rgba(247,243,232,0.16)"
                    stroke="rgba(247,243,232,0.75)"
                    strokeWidth={strokeW}
                  />
                )}
              </g>
            )
          })}
        </g>
      </svg>
      <div className="map-controls">
        <button onClick={() => zoomAt(W / 2, H / 2, 1.5)} aria-label="Acercar">+</button>
        <button onClick={() => zoomAt(W / 2, H / 2, 1 / 1.5)} aria-label="Alejar">−</button>
        <button onClick={() => setT({ k: 1, x: 0, y: 0 })} aria-label="Reiniciar vista">⌂</button>
      </div>
      <div className="map-legend">
        <span><i className="dot dot-owned" /> Completa</span>
        <span><i className="dot dot-partial" /> A medias</span>
        <span><i className="dot dot-missing" /> Me falta</span>
      </div>
    </div>
  )
}
