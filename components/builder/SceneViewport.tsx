'use client'

import dynamic from 'next/dynamic'
import { Component, MutableRefObject, ReactNode, useEffect, useState } from 'react'
import Photo from '@/components/Photo'
import { INVENTORY_BY_ID } from '@/data/builder/inventory'
import { PRESETS_BY_ID } from '@/data/builder/presets'
import type { BuilderConfig } from '@/lib/builder/config'
import { IconCamera, IconCube, IconEye, IconMoon, IconReset, IconSun, IconTent, IconTree } from '@/components/ui/Icons'
import type { SceneHandle, ViewId } from './scene/Scene'

const BuilderScene = dynamic(() => import('./scene/Scene'), {
  ssr: false,
  loading: () => <SceneLoading />,
})

function SceneLoading() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-canvas-100" role="status">
      <span className="h-10 w-10 animate-spin rounded-full border-2 border-ink-900/15 border-t-ember-600" aria-hidden="true" />
      <span className="t-small text-ink-500">Pitching your tent…</span>
    </div>
  )
}

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

const hasWebGL = () => {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

const VIEWS: { id: ViewId; name: string }[] = [
  { id: 'exterior', name: 'Angled' },
  { id: 'front', name: 'Front' },
  { id: 'side', name: 'Side' },
  { id: 'interior', name: 'Inside' },
  { id: 'top', name: 'Top' },
]

export type ViewportState = {
  view: ViewId
  nonce: number
  frontOpen: boolean
  evening: boolean
  environment: 'full' | 'minimal'
}

export default function SceneViewport({
  config, state, setState, handleRef, onSelect, onCapture,
}: {
  config: BuilderConfig
  state: ViewportState
  setState: (s: Partial<ViewportState>) => void
  handleRef: MutableRefObject<SceneHandle | null>
  onSelect: (itemId: string) => void
  onCapture: () => void
}) {
  const [support, setSupport] = useState<'unknown' | 'yes' | 'no'>('unknown')
  const [hover, setHover] = useState<string | null>(null)
  const [lowPower, setLowPower] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    setSupport(hasWebGL() ? 'yes' : 'no')
    const nav = navigator as Navigator & { deviceMemory?: number }
    setLowPower(window.matchMedia('(max-width: 767px)').matches || (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4)
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  const preset = config.presetId ? PRESETS_BY_ID[config.presetId] : null
  const fallback = (
    <div className="absolute inset-0 overflow-hidden bg-canvas-200">
      <Photo photo={preset?.photo ?? 'ec-spring'} sizes="(min-width: 1024px) 60vw, 100vw" className="h-full w-full object-cover" />
      <div className="absolute inset-x-3 bottom-3 rounded-md bg-canvas-50/95 p-4 text-sm text-ink-700 shadow-float">
        <strong className="text-ink-900">3D preview isn&apos;t available on this device.</strong> You can still build your setup with the options alongside. Everything you choose is included in your WhatsApp enquiry. Photo: a real Exquisite Camping setup.
      </div>
    </div>
  )

  const label = hover ? (hover === 'tent' ? 'Tent' : INVENTORY_BY_ID[hover]?.name) : null

  return (
    <div className="relative h-full w-full overflow-hidden bg-canvas-200">
      <div className="absolute inset-0">
        {support === 'no' && fallback}
        {support === 'yes' && (
          <SceneBoundary fallback={fallback}>
            <BuilderScene
              config={config}
              view={state.view}
              viewNonce={state.nonce}
              frontOpen={state.frontOpen}
              evening={state.evening}
              environment={state.environment}
              lowPower={lowPower}
              reducedMotion={reducedMotion}
              onSelect={onSelect}
              onHover={setHover}
              handleRef={handleRef}
            />
          </SceneBoundary>
        )}
        {support === 'unknown' && <SceneLoading />}
      </div>

      {support === 'yes' && (
        <>
          {/* View switcher */}
          <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
            <div className="hide-scrollbar flex gap-1 overflow-x-auto rounded-full bg-canvas-50/90 p-1 shadow-float backdrop-blur-[2px]" role="group" aria-label="Camera view">
              {VIEWS.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={state.view === v.id}
                  onClick={() => setState({ view: v.id, nonce: state.nonce + 1 })}
                  className={`focus-ring min-h-[36px] whitespace-nowrap rounded-full px-3 text-[13px] font-semibold transition-colors ${state.view === v.id ? 'bg-ink-900 text-canvas-50' : 'text-ink-700 hover:bg-ink-900/5'}`}
                >
                  {v.name}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setState({ nonce: state.nonce + 1 })}
              className="focus-ring flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-canvas-50/90 text-ink-900 shadow-float"
              aria-label="Reset camera"
              title="Reset camera"
            >
              <IconReset />
            </button>
          </div>

          {/* Scene toggles */}
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2">
            <div className="flex gap-1 rounded-full bg-canvas-50/90 p-1 shadow-float" role="group" aria-label="Scene options">
              <Toggle on={state.evening} onClick={() => setState({ evening: !state.evening })} label={state.evening ? 'Evening' : 'Day'} icon={state.evening ? <IconMoon size={18} /> : <IconSun size={18} />} />
              <Toggle on={!state.frontOpen} onClick={() => setState({ frontOpen: !state.frontOpen })} label={state.frontOpen ? 'Front open' : 'Front closed'} icon={<IconTent size={18} />} />
              <Toggle on={state.environment === 'minimal'} onClick={() => setState({ environment: state.environment === 'full' ? 'minimal' : 'full' })} label={state.environment === 'full' ? 'Trees on' : 'Trees off'} icon={<IconTree size={18} />} />
              <Toggle onClick={onCapture} label="Save image" icon={<IconCamera size={18} />} />
            </div>
            <p className="hidden rounded-full bg-ink-900/70 px-3 py-1.5 text-xs text-canvas-50 sm:block" aria-hidden="true">
              <IconCube size={14} className="mr-1 inline" /> Drag to rotate · scroll or pinch to zoom · right-drag to pan
            </p>
          </div>

          {label && (
            <div className="pointer-events-none absolute left-1/2 top-16 -translate-x-1/2 rounded-full bg-ink-900 px-3 py-1.5 text-xs font-semibold text-canvas-50" aria-hidden="true">
              <IconEye size={14} className="mr-1 inline" />{label} · click to edit
            </div>
          )}
        </>
      )}
    </div>
  )
}

function Toggle({ on, onClick, label, icon }: { on?: boolean; onClick: () => void; label: string; icon: ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} title={label}
      className={`focus-ring flex min-h-[40px] min-w-[40px] items-center justify-center gap-1.5 rounded-full px-2.5 text-[13px] font-semibold transition-colors sm:px-3 ${on ? 'bg-ink-900 text-canvas-50' : 'text-ink-700 hover:bg-ink-900/5'}`}>
      {icon}
      <span className="sr-only sm:not-sr-only">{label}</span>
    </button>
  )
}
