'use client'

import { createContext, useContext } from 'react'
import { COLOURS, DUVETS, GARLANDS, RUGS } from '@/data/builder/colours'
import type { BuilderConfig } from '@/lib/builder/config'

// Resolved colours and options shared by every model in the scene.
export type Look = {
  duvet: (typeof DUVETS)[keyof typeof DUVETS]
  throw: string
  pillows: string
  cushions: string
  pattern: string
  rug: (typeof RUGS)[keyof typeof RUGS]
  balloonA: string
  balloonB: string | null
  garland: string
  blanket: string
  hearts: boolean
  message: string
  evening: boolean
  lowPower: boolean
}

export const lookFrom = (c: BuilderConfig, evening: boolean, lowPower: boolean): Look => ({
  duvet: DUVETS[c.colours.duvet],
  throw: COLOURS[c.colours.throw].hex,
  pillows: COLOURS[c.colours.pillows].hex,
  cushions: COLOURS[c.colours.cushions].hex,
  pattern: c.colours.cushionPattern,
  rug: RUGS[c.colours.rug],
  balloonA: COLOURS[c.colours.balloonA].hex,
  balloonB: c.colours.balloonB ? COLOURS[c.colours.balloonB].hex : null,
  garland: GARLANDS[c.colours.garland].flower,
  blanket: COLOURS[c.colours.blanket].hex,
  hearts: c.heartCushions,
  message: c.message || ' ',
  evening,
  lowPower,
})

export const LookContext = createContext<Look | null>(null)
export const useLook = () => {
  const l = useContext(LookContext)
  if (!l) throw new Error('LookContext missing')
  return l
}
