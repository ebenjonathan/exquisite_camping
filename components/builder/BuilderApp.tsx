'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Photo from '@/components/Photo'
import { INVENTORY_BY_ID, StepId } from '@/data/builder/inventory'
import { PRESETS, PRESETS_BY_ID } from '@/data/builder/presets'
import type { TentId } from '@/data/builder/tents'
import { BLANK_CONFIG, BuilderColours, BuilderConfig, sanitiseConfig } from '@/lib/builder/config'
import { computeLayout } from '@/lib/builder/layout'
import { setQty as applyQty, switchTent as applyTent } from '@/lib/builder/rules'
import { configReference, decodeConfig, encodeConfig } from '@/lib/builder/summary'
import { Button } from '@/components/ui/Button'
import { IconArrowLeft, IconArrowRight, IconCheck, IconDownload, IconLink, IconReset, IconWhatsApp } from '@/components/ui/Icons'
import type { SceneHandle } from './scene/Scene'
import SceneViewport, { ViewportState } from './SceneViewport'
import { STEPS, StepContent } from './Steps'
import Summary from './Summary'
import EnquiryDialog from './EnquiryDialog'

const STORAGE_KEY = 'ec-builder-config-v1'

type Toast = { id: number; text: string; undo?: () => void }

export default function BuilderApp() {
  const [config, setConfig] = useState<BuilderConfig>(PRESETS[0].config)
  const [ready, setReady] = useState(false)
  const [stepIdx, setStepIdx] = useState(0)
  const [viewport, setViewport] = useState<ViewportState>({ view: 'exterior', nonce: 0, frontOpen: true, evening: false, environment: 'full' })
  const [highlight, setHighlight] = useState<string | null>(null)
  const [toast, setToast] = useState<Toast | null>(null)
  const [dialog, setDialog] = useState(false)
  const [shareUrl, setShareUrl] = useState('')
  const handleRef = useRef<SceneHandle | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  const step = STEPS[stepIdx]
  const layout = useMemo(() => computeLayout(config), [config])

  // ---------- load: share link > ?preset= > saved draft > first preset
  useEffect(() => {
    let loaded: BuilderConfig | null = null
    const hash = new URLSearchParams(window.location.hash.slice(1)).get('c')
    if (hash) loaded = sanitiseConfig(decodeConfig(hash))
    const presetId = new URLSearchParams(window.location.search).get('preset')
    if (!loaded && presetId && PRESETS_BY_ID[presetId]) loaded = PRESETS_BY_ID[presetId].config
    if (!loaded) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved) loaded = sanitiseConfig(JSON.parse(saved))
      } catch {}
    }
    if (loaded) {
      setConfig(loaded)
      if (PRESETS_BY_ID[loaded.presetId ?? '']?.evening) setViewport((v) => ({ ...v, evening: true }))
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(config)) } catch {}
    setShareUrl(`${window.location.origin}${window.location.pathname}#c=${encodeConfig(config)}`)
  }, [config, ready])

  const notify = useCallback((text: string, undo?: () => void) => {
    const id = Date.now()
    setToast({ id, text, undo })
    window.setTimeout(() => setToast((t) => (t?.id === id ? null : t)), undo ? 6000 : 3500)
  }, [])

  // ---------- config updates
  const ctx = {
    config,
    highlight,
    setQty: (id: string, n: number) => setConfig((c) => applyQty(c, id, n)),
    setColours: (p: Partial<BuilderColours>) => setConfig((c) => ({ ...c, colours: { ...c.colours, ...p } })),
    patch: (p: Partial<BuilderConfig>) => setConfig((c) => ({ ...c, ...p })),
    switchTent: (t: TentId) => {
      const { config: next, removed } = applyTent(config, t)
      setConfig(next)
      if (removed.length) notify(`Switched to the ${t} tent. Removed to make it fit: ${removed.join(', ')}.`, () => setConfig(config))
    },
  }

  const loadPreset = (id: string) => {
    const prev = config
    setConfig(PRESETS_BY_ID[id].config)
    setViewport((v) => ({ ...v, view: 'exterior', nonce: v.nonce + 1 }))
    notify(`Loaded the ${PRESETS_BY_ID[id].name} preset. Every item can be changed.`, () => setConfig(prev))
  }

  const reset = () => {
    const prev = config
    setConfig({ ...BLANK_CONFIG })
    setStepIdx(0)
    notify('Started a fresh basic setup.', () => setConfig(prev))
  }

  const goTo = (i: number) => {
    setStepIdx(Math.max(0, Math.min(STEPS.length - 1, i)))
    panelRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    if (window.innerWidth < 1024) document.getElementById('builder-steps')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Clicking an object in the 3D scene opens its step and highlights it.
  const onSelect = (itemId: string) => {
    const target: StepId = itemId === 'tent' ? 'tent' : INVENTORY_BY_ID[itemId]?.step ?? 'tent'
    const idx = STEPS.findIndex((s) => s.id === target)
    if (idx >= 0) setStepIdx(idx)
    setHighlight(itemId)
    window.setTimeout(() => document.getElementById(`item-${itemId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60)
    window.setTimeout(() => setHighlight((h) => (h === itemId ? null : h)), 2400)
  }

  const capture = () => {
    const url = handleRef.current?.capture()
    if (!url) return notify('Sorry, the image could not be saved on this device.')
    const a = document.createElement('a')
    a.href = url
    a.download = `exquisite-camping-${configReference(config)}.jpg`
    a.click()
    notify('Image saved.')
  }

  const copyLink = async () => {
    try {
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        await navigator.share({ title: 'My Exquisite Camping setup', url: shareUrl })
      } else {
        await navigator.clipboard.writeText(shareUrl)
        notify('Link copied. Anyone with it can open this setup.')
      }
    } catch {}
  }

  const errors = layout.issues

  return (
    <div className="lg:grid lg:h-[calc(100dvh-var(--header-h))] lg:grid-cols-[minmax(0,1fr)_minmax(400px,30rem)]">
      {/* 3D viewport */}
      <div className="sticky top-[var(--header-h)] z-20 h-[46svh] min-h-[300px] border-b border-line lg:top-0 lg:h-full lg:border-b-0 lg:border-r">
        <SceneViewport config={config} state={viewport} setState={(s) => setViewport((v) => ({ ...v, ...s }))} handleRef={handleRef} onSelect={onSelect} onCapture={capture} />
      </div>

      {/* Configuration panel */}
      <div ref={panelRef} className="flex flex-col lg:overflow-y-auto">
        <div className="px-5 pb-28 pt-6 sm:px-8 lg:pb-10">
          <h1 className="t-h3">Build your own glamping experience</h1>
          <p className="t-small mt-2 text-ink-500">Start from one of our real setups, change anything, and send it to us for a quote.</p>

          {/* Presets */}
          <div className="mt-5">
            <p className="t-eyebrow mb-3">Start from a real setup</p>
            <div className="hide-scrollbar -mx-5 flex gap-3 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8">
              {PRESETS.map((p) => {
                const on = config.presetId === p.id
                return (
                  <button key={p.id} type="button" onClick={() => loadPreset(p.id)} aria-pressed={on}
                    className={`focus-ring group relative w-36 shrink-0 overflow-hidden rounded-md border text-left transition-colors ${on ? 'border-ink-900' : 'border-line hover:border-ink-900/50'}`}>
                    <Photo photo={p.photo} sizes="144px" className="h-24 w-full object-cover" alt={`Reference photo: ${p.name}`} />
                    <span className="block px-2.5 py-2 text-[13px] font-semibold leading-tight text-ink-900">{p.name}</span>
                    {on && <span className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-ink-900 text-canvas-50"><IconCheck size={14} /></span>}
                  </button>
                )
              })}
              <button type="button" onClick={reset} className="focus-ring flex w-36 shrink-0 flex-col items-center justify-center gap-2 rounded-md border border-dashed border-ink-900/30 text-[13px] font-semibold text-ink-700 hover:border-ink-900">
                <IconReset /> Start basic
              </button>
            </div>
            {config.presetId && (
              <p className="t-small mt-2 text-ink-500">{PRESETS_BY_ID[config.presetId]?.description}</p>
            )}
          </div>

          {/* Progress */}
          <nav id="builder-steps" aria-label="Builder steps" className="mt-7 scroll-mt-[calc(var(--header-h)+46svh)] lg:scroll-mt-4">
            <div className="flex items-baseline justify-between">
              <p className="text-sm font-semibold text-ink-900">Step {stepIdx + 1} of {STEPS.length}</p>
              <p className="t-small text-ink-500">{step.name}</p>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-canvas-200">
              <div className="h-full rounded-full bg-ember-600 transition-transform duration-300 ease-out" style={{ width: '100%', transform: `translateX(-${100 - ((stepIdx + 1) / STEPS.length) * 100}%)` }} />
            </div>
            <ol className="hide-scrollbar -mx-5 mt-3 flex gap-1.5 overflow-x-auto px-5 sm:-mx-8 sm:px-8">
              {STEPS.map((s, i) => (
                <li key={s.id}>
                  <button type="button" onClick={() => goTo(i)} aria-current={i === stepIdx ? 'step' : undefined}
                    className={`focus-ring min-h-[36px] whitespace-nowrap rounded-full px-3 text-[13px] font-semibold transition-colors ${i === stepIdx ? 'bg-ink-900 text-canvas-50' : i < stepIdx ? 'bg-canvas-200 text-ink-900' : 'text-ink-500 hover:bg-canvas-100'}`}>
                    <span className="tabular mr-1 opacity-60">{i + 1}</span>{s.name}
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          {/* Step */}
          <section key={step.id} className="mt-7 animate-[stepIn_240ms_var(--ease-out)]" aria-labelledby="step-title">
            <h2 id="step-title" className="t-h3">{step.title}</h2>
            <p className="t-small mb-5 mt-1.5 text-ink-500">{step.intro}</p>
            {step.id === 'details' ? (
              <div className="flex flex-col gap-6">
                <Summary config={config} issues={errors} />
                <div className="flex flex-col gap-3">
                  <Button size="lg" full onClick={() => setDialog(true)} disabled={errors.some((e) => e.level === 'error')}>
                    <IconWhatsApp /> Create my glamping experience
                  </Button>
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" onClick={capture}><IconDownload size={18} /> Save image</Button>
                    <Button variant="outline" onClick={copyLink}><IconLink size={18} /> Share link</Button>
                  </div>
                  <p className="t-small text-ink-500">Your setup is saved on this device, so you can come back and edit it.</p>
                </div>
              </div>
            ) : (
              <StepContent step={step.id} ctx={ctx} />
            )}
          </section>

          {/* Desktop step navigation */}
          <div className="mt-8 hidden items-center justify-between gap-3 lg:flex">
            <Button variant="ghost" onClick={() => goTo(stepIdx - 1)} disabled={stepIdx === 0}><IconArrowLeft size={18} /> Back</Button>
            {stepIdx < STEPS.length - 1 ? (
              <Button variant="dark" onClick={() => goTo(stepIdx + 1)}>Next: {STEPS[stepIdx + 1].name} <IconArrowRight size={18} /></Button>
            ) : null}
          </div>

          {step.id !== 'details' && (
            <details className="group mt-8 rounded-md border border-line bg-white">
              <summary className="focus-ring flex min-h-[48px] cursor-pointer list-none items-center justify-between px-4 text-sm font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">
                Your setup so far
                <span className="tabular font-mono text-xs text-ink-500">{configReference(config)}</span>
              </summary>
              <div className="border-t border-line p-4"><Summary config={config} issues={errors} compact /></div>
            </details>
          )}
        </div>
      </div>

      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-line bg-canvas-50/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:hidden">
        <Button variant="ghost" onClick={() => goTo(stepIdx - 1)} disabled={stepIdx === 0} aria-label="Previous step"><IconArrowLeft size={18} /></Button>
        {stepIdx < STEPS.length - 1 ? (
          <>
            <Button variant="outline" className="flex-1" onClick={() => goTo(STEPS.length - 1)}>Review</Button>
            <Button variant="dark" className="flex-1" onClick={() => goTo(stepIdx + 1)}>Next <IconArrowRight size={18} /></Button>
          </>
        ) : (
          <Button className="flex-1" onClick={() => setDialog(true)} disabled={errors.some((e) => e.level === 'error')}><IconWhatsApp size={18} /> Send enquiry</Button>
        )}
      </div>

      {/* Notifications */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-24 z-50 flex justify-center lg:bottom-6 lg:left-auto lg:right-6 lg:justify-end">
        {toast && (
          <div className="pointer-events-auto flex max-w-md items-center gap-3 rounded-md bg-ink-900 px-4 py-3 text-sm text-canvas-50 shadow-float">
            <span>{toast.text}</span>
            {toast.undo && (
              <button type="button" className="focus-ring shrink-0 rounded-full px-2 py-1 font-semibold text-ember-100 underline underline-offset-2" onClick={() => { toast.undo?.(); setToast(null) }}>Undo</button>
            )}
          </div>
        )}
      </div>

      <EnquiryDialog open={dialog} onClose={() => setDialog(false)} config={config} shareUrl={shareUrl} />
    </div>
  )
}
