'use client'

import { MutableRefObject, useEffect, useMemo, useRef } from 'react'
import { Canvas, ThreeEvent, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import type { TentSpec } from '@/data/builder/tents'
import type { BuilderConfig } from '@/lib/builder/config'
import { computeLayout, Placed } from '@/lib/builder/layout'
import AirTent from './Tent'
import { AirBed, ButterflyChair, Lounger, SlatTable, TrayTable, XTable } from './Furniture'
import {
  Balloons, Basket, Bouquet, Braai, DriedFlowers, FairyLights, FloorPillow, Garland, GasCooker, Groundsheet,
  Lamp, Lantern, LetterBoard, LightLetters, Petals, PicnicMat, Projector, RoundTray, SafetyRing, ShagRug, SmallItem,
} from './Decor'
import { Environment, Lights } from './Environment'
import { LookContext, lookFrom } from './look'

export type ViewId = 'exterior' | 'front' | 'side' | 'interior' | 'top'

export type SceneHandle = { capture: () => string | null }

export type SceneProps = {
  config: BuilderConfig
  view: ViewId
  viewNonce: number
  frontOpen: boolean
  evening: boolean
  environment: 'full' | 'minimal'
  lowPower: boolean
  reducedMotion: boolean
  onSelect?: (itemId: string) => void
  onHover?: (itemId: string | null) => void
  handleRef?: MutableRefObject<SceneHandle | null>
}

export const viewPose = (spec: TentSpec, view: ViewId, aspect: number, mirrored = false) => {
  const { width: W, depth: D } = spec
  const poses: Record<ViewId, { pos: [number, number, number]; target: [number, number, number] }> = {
    exterior: { pos: [-(W * 0.38 + 1.3), 2.3, D / 2 + 5.3], target: [0.25, 0.85, 0.7] },
    front: { pos: [0, 1.5, D / 2 + 5.6], target: [0, 0.95, 0.5] },
    side: { pos: [W / 2 + 5.6, 1.9, 1.2], target: [0, 0.9, 0.7] },
    interior: { pos: [-W * 0.2, 1.45, D / 2 - 0.1], target: [W * 0.12, 0.55, -D / 2 + 0.3] },
    top: { pos: [0, 10.5, 1.65], target: [0, 0, 1.45] },
  }
  const p = poses[view]
  if (mirrored && view === 'interior') {
    p.pos = [-p.pos[0], p.pos[1], p.pos[2]]
    p.target = [-p.target[0], p.target[1], p.target[2]]
  }
  // Narrow (portrait) screens need the camera further back to fit the setup.
  if (aspect < 1.2 && view !== 'interior') {
    const k = Math.pow(1.2 / aspect, 0.75)
    const t = new THREE.Vector3(...p.target)
    const pos = new THREE.Vector3(...p.pos).sub(t).multiplyScalar(k).add(t)
    return { pos: pos.toArray() as [number, number, number], target: p.target }
  }
  return p
}

function CameraRig({ spec, view, nonce, reducedMotion, mirrored }: { spec: TentSpec; view: ViewId; nonce: number; reducedMotion: boolean; mirrored: boolean }) {
  const controls = useRef<OrbitControlsImpl>(null)
  const { camera, size, invalidate } = useThree()
  const tween = useRef<{ from: THREE.Vector3; to: THREE.Vector3; tFrom: THREE.Vector3; tTo: THREE.Vector3; t: number } | null>(null)

  useEffect(() => {
    const pose = viewPose(spec, view, size.width / Math.max(1, size.height), mirrored)
    const to = new THREE.Vector3(...pose.pos)
    const tTo = new THREE.Vector3(...pose.target)
    const ctl = controls.current
    if (reducedMotion || !ctl) {
      camera.position.copy(to)
      ctl?.target.copy(tTo)
      ctl?.update()
      invalidate()
      return
    }
    tween.current = { from: camera.position.clone(), to, tFrom: ctl.target.clone(), tTo, t: 0 }
    invalidate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, nonce, spec, size.width, size.height, mirrored])

  useFrame((_, dt) => {
    const tw = tween.current
    const ctl = controls.current
    if (!tw || !ctl) return
    tw.t = Math.min(1, tw.t + dt / 0.75)
    const e = 1 - Math.pow(1 - tw.t, 3)
    camera.position.lerpVectors(tw.from, tw.to, e)
    ctl.target.lerpVectors(tw.tFrom, tw.tTo, e)
    ctl.update()
    if (tw.t >= 1) tween.current = null
    invalidate()
  })

  // Development-only hook used by the visual QA script to match each
  // reference photo's viewpoint. Not included in production behaviour.
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return
    ;(window as unknown as { __ecSetView?: unknown }).__ecSetView = (pos: number[], target: number[], fov?: number) => {
      tween.current = null
      camera.position.set(pos[0], pos[1], pos[2])
      if (fov && 'fov' in camera) { (camera as THREE.PerspectiveCamera).fov = fov; (camera as THREE.PerspectiveCamera).updateProjectionMatrix() }
      controls.current?.target.set(target[0], target[1], target[2])
      controls.current?.update()
      invalidate()
    }
    ;(window as unknown as { __ecProject?: unknown }).__ecProject = (p: number[]) => {
      const v = new THREE.Vector3(p[0], p[1], p[2]).project(camera)
      return [((v.x + 1) / 2) * size.width, ((1 - v.y) / 2) * size.height]
    }
  }, [camera, invalidate, size.width, size.height])

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.12}
      minDistance={0.6}
      maxDistance={18}
      maxPolarAngle={Math.PI / 2 - 0.04}
      onStart={() => { tween.current = null }}
    />
  )
}

function CaptureBridge({ handleRef }: { handleRef?: MutableRefObject<SceneHandle | null> }) {
  const { gl, scene, camera } = useThree()
  useEffect(() => {
    if (!handleRef) return
    handleRef.current = {
      capture: () => {
        try {
          gl.render(scene, camera)
          return gl.domElement.toDataURL('image/jpeg', 0.9)
        } catch {
          return null
        }
      },
    }
    return () => { handleRef.current = null }
  }, [gl, scene, camera, handleRef])
  return null
}

function PlacedModel({ p, spec, rugSize }: { p: Placed; spec: TentSpec; rugSize: [number, number] }) {
  const props = p.props ?? {}
  switch (p.model) {
    case 'airBed':
    case 'singleBed':
      return <AirBed width={props.width as number} length={props.length as number} cushions={props.cushions as number} petals={props.petals as boolean} blanket={props.blanket as boolean} />
    case 'lounger': return <Lounger cushion={props.cushion as boolean} throw={props.throw as boolean} />
    case 'butterflyChair': return <ButterflyChair cushion={props.cushion as boolean} />
    case 'xTable': return <XTable />
    case 'trayTable': return <TrayTable />
    case 'slatTable': return <SlatTable />
    case 'groundsheet': return <Groundsheet size={p.footprint!} />
    case 'picnicMat': return <PicnicMat size={p.footprint!} />
    case 'shagRug': return <ShagRug size={p.footprint!} />
    case 'insideRug': return <ShagRug size={p.footprint!} inside />
    case 'floorPillow': return <FloorPillow patterned={props.patterned as boolean} />
    case 'bouquet': return <Bouquet kind={props.kind as string} />
    case 'vase': return <SmallItem model="vase" />
    case 'petals': return <Petals area={[rugSize[0] * 0.8, rugSize[1] * 0.7]} count={50} />
    case 'driedFlowers': return <DriedFlowers />
    case 'letterBoard': return <LetterBoard />
    case 'lamp': return <Lamp />
    case 'lantern': return <Lantern />
    case 'basket': return <Basket wine={props.wine as boolean} flowers={props.flowers as boolean} />
    case 'roundTray': return <RoundTray />
    case 'balloons': return <Balloons spec={spec} placements={props.placements as never} mirrored={props.mirrored as boolean} />
    case 'fairyLights': return <FairyLights spec={spec} />
    case 'garland': return <Garland spec={spec} />
    case 'lightLetters': return <LightLetters text={props.text as string} />
    case 'projector': {
      const s = props.screen as [number, number, number]
      return <Projector screen={[s[0] - p.pos[0], 0, s[2] - p.pos[2]]} screenRot={props.screenRot as number} />
    }
    case 'gasCooker': return <GasCooker />
    case 'braai': return <Braai />
    case 'speaker':
    case 'boardGame':
    case 'popcorn':
    case 'cupcakes':
    case 'snacks':
    case 'marshmallows':
      return <SmallItem model={p.model} />
    default:
      return null
  }
}

function SceneContents(props: SceneProps) {
  const layout = useMemo(() => computeLayout(props.config), [props.config])
  const spec = layout.tent
  const look = useMemo(() => lookFrom(props.config, props.evening, props.lowPower), [props.config, props.evening, props.lowPower])
  const showRoof = props.view !== 'top'

  const handlers = (itemId: string) => ({
    onClick: (e: ThreeEvent<MouseEvent>) => { e.stopPropagation(); props.onSelect?.(itemId) },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); props.onHover?.(itemId); document.body.style.cursor = 'pointer' },
    onPointerOut: () => { props.onHover?.(null); document.body.style.cursor = '' },
  })

  return (
    <LookContext.Provider value={look}>
      <fog attach="fog" args={[props.evening ? '#1B1A2A' : '#E7E3D6', 16, 48]} />
      <Lights spec={spec} evening={props.evening} lowPower={props.lowPower} />
      <Environment spec={spec} evening={props.evening} detail={props.environment} hideCanopy={props.view === 'top'} />
      <group {...handlers('tent')}>
        <AirTent spec={spec} frontOpen={props.frontOpen} showRoof={showRoof} evening={props.evening} />
      </group>
      {layout.placed.map((p) => (
        <group key={p.key} position={p.pos} rotation-y={p.rotY} {...handlers(p.itemId)}>
          <PlacedModel p={p} spec={spec} rugSize={[layout.rug.w, layout.rug.d]} />
        </group>
      ))}
      {layout.safetyZone && (
        <group position={[layout.safetyZone.x, 0, layout.safetyZone.z]}>
          <SafetyRing r={layout.safetyZone.r} />
        </group>
      )}
      <CameraRig spec={spec} view={props.view} nonce={props.viewNonce} reducedMotion={props.reducedMotion} mirrored={props.config.mirrored} />
      <CaptureBridge handleRef={props.handleRef} />
    </LookContext.Provider>
  )
}

export default function BuilderScene(props: SceneProps) {
  const initial = viewPose(computeLayout(props.config).tent, props.view, 1.4)
  return (
    <Canvas
      shadows
      frameloop="demand"
      dpr={props.lowPower ? [1, 1.25] : [1, 1.75]}
      camera={{ fov: 40, near: 0.05, far: 160, position: initial.pos }}
      gl={{ antialias: !props.lowPower, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.0
        gl.shadowMap.type = THREE.PCFSoftShadowMap
      }}
      onPointerMissed={() => props.onHover?.(null)}
      aria-hidden
    >
      <SceneContents {...props} />
    </Canvas>
  )
}
