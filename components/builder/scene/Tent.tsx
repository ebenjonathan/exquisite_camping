'use client'

// The Exquisite Camping inflatable air-beam tent, modelled from
// ec-fall-setup.jpg (beams, windows), ec-details.jpg (roof windows),
// ec-spring.jpg (porch overhang, rolled front) and ec-group.jpg (exterior).

import { useMemo } from 'react'
import * as THREE from 'three'
import type { TentSpec } from '@/data/builder/tents'
import { archPoints, roundedPath } from './geometry'
import { beamTexture, plainCanvasTexture, roofTexture, wallTexture } from './textures'

type Props = { spec: TentSpec; frontOpen: boolean; showRoof: boolean; evening: boolean }

const quadGrid = (
  corner: (u: number, v: number) => THREE.Vector3,
  nu: number,
  nv: number,
  uvScale: [number, number] = [1, 1],
) => {
  const g = new THREE.BufferGeometry()
  const pos: number[] = []
  const uv: number[] = []
  const idx: number[] = []
  for (let j = 0; j <= nv; j++) {
    for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv
      const p = corner(u, v)
      pos.push(p.x, p.y, p.z)
      uv.push(v * uvScale[0], u * uvScale[1])
    }
  }
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1
      idx.push(a, c, b, b, c, d)
    }
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

const triangleGeometry = (w: number, base: number, apex: number) => {
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute([-w / 2, base, 0, w / 2, base, 0, 0, apex, 0], 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1], 2))
  g.setIndex([0, 1, 2])
  g.computeVertexNormals()
  return g
}

export default function AirTent({ spec, frontOpen, showRoof, evening }: Props) {
  const { width: W, depth: D, wallHeight: H, ridgeHeight: R, porch, beamRadius: br, bays } = spec
  const o = br * 0.9 // canvas sits on the outside of the beams

  const mats = useMemo(() => {
    const glow = new THREE.Color('#FFB866')
    const canvas = (map: THREE.Texture) =>
      new THREE.MeshStandardMaterial({ map, roughness: 0.93, metalness: 0, side: THREE.DoubleSide, emissive: glow, emissiveIntensity: 0 })
    return {
      side: canvas(wallTexture(spec.sideWindows, D / H, 'side')),
      back: canvas(wallTexture(spec.backWindows, W / H, 'back')),
      door: canvas(wallTexture(2, W / H, 'door')),
      roof: canvas(roofTexture(spec.roofWindows)),
      plain: canvas(plainCanvasTexture()),
      beam: new THREE.MeshStandardMaterial({ map: beamTexture(), roughness: 0.8, color: '#E6D3B0' }),
      floor: new THREE.MeshStandardMaterial({ color: '#CDBA93', roughness: 0.95 }),
      lip: new THREE.MeshStandardMaterial({ color: '#E3D3B5', roughness: 0.9 }),
      rope: new THREE.LineBasicMaterial({ color: '#B9A98A' }),
    }
  }, [spec, D, H, W])

  // Evening: the canvas glows warm from the lights inside (ec-night.jpg).
  for (const k of ['side', 'back', 'door', 'roof', 'plain'] as const) mats[k].emissiveIntensity = evening ? 0.16 : 0

  const geo = useMemo(() => {
    const arches: THREE.TubeGeometry[] = []
    for (let i = 0; i <= bays; i++) {
      const z = -D / 2 + (i * D) / bays
      arches.push(new THREE.TubeGeometry(roundedPath(archPoints(W, H, R, z), 0.3), 90, br, 12, false))
    }
    const eaveL = new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(-W / 2, H - 0.05, -D / 2), new THREE.Vector3(-W / 2, H - 0.05, D / 2)), 4, br * 0.8, 10)
    const eaveR = new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(W / 2, H - 0.05, -D / 2), new THREE.Vector3(W / 2, H - 0.05, D / 2)), 4, br * 0.8, 10)

    // Roof: each side sags slightly between the arches, and runs forward into the porch.
    const roofSide = (sign: number) =>
      quadGrid((u, v) => {
        const zBack = -D / 2 - o
        const zFront = D / 2 + porch
        const z = zBack + (zFront - zBack) * v
        const eave = new THREE.Vector3(sign * (W / 2 + o + 0.06), H + o - 0.04, z)
        const ridge = new THREE.Vector3(0, R + o, z)
        const p = eave.lerp(ridge, u)
        const inside = Math.max(0, Math.min(1, (z + D / 2) / D))
        const between = Math.abs(Math.sin(Math.PI * inside * bays))
        p.y -= 0.035 * Math.sin(Math.PI * u) * (z > D / 2 ? 1 : between)
        return p
      }, 10, 24, [1, 1])

    // Valance: the short flap that hangs below the roof edge along the eaves.
    const valance = (sign: number) =>
      quadGrid((u, v) => new THREE.Vector3(sign * (W / 2 + o + 0.06), H + o - 0.04 - u * 0.14, -D / 2 - o + (D + porch + o) * v), 1, 12)

    const gable = triangleGeometry(W + 2 * o, H, R + o)
    const rollPath = new THREE.CatmullRomCurve3(
      Array.from({ length: 9 }, (_, i) => {
        const t = i / 8
        return new THREE.Vector3(-W / 2 + W * t, H - 0.06 - Math.sin(Math.PI * t) * 0.04 + (i % 2 ? 0.008 : -0.006), D / 2 + o + 0.05)
      }),
    )
    const roll = new THREE.TubeGeometry(rollPath, 40, 0.075, 10)
    return { arches, eaveL, eaveR, roofL: roofSide(-1), roofR: roofSide(1), valL: valance(-1), valR: valance(1), gable, roll }
  }, [W, D, H, R, br, bays, o, porch])

  const ropes = useMemo(() => {
    const pts: number[] = []
    for (const sx of [-1, 1]) {
      for (const z of [-D / 2, D / 2]) {
        pts.push(sx * (W / 2 + o), H, z, sx * (W / 2 + 1.1), 0, z + Math.sign(z) * 0.9)
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    return g
  }, [W, D, H, o])

  return (
    <group name="tent">
      {/* Floor tub */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.012, 0]} receiveShadow material={mats.floor}>
        <planeGeometry args={[W + 0.1, D + 0.1]} />
      </mesh>
      <mesh position={[0, 0.06, D / 2 + 0.02]} material={mats.lip} castShadow receiveShadow>
        <boxGeometry args={[W + 0.12, 0.12, 0.05]} />
      </mesh>

      {/* Air beams */}
      {geo.arches.map((g, i) => (
        <mesh key={i} geometry={g} material={mats.beam} castShadow receiveShadow />
      ))}
      <mesh geometry={geo.eaveL} material={mats.beam} castShadow />
      <mesh geometry={geo.eaveR} material={mats.beam} castShadow />

      {/* Side walls */}
      <mesh position={[-W / 2 - o, H / 2, 0]} rotation-y={Math.PI / 2} material={mats.side} castShadow receiveShadow>
        <planeGeometry args={[D + 2 * o, H]} />
      </mesh>
      <mesh position={[W / 2 + o, H / 2, 0]} rotation-y={-Math.PI / 2} material={mats.side} castShadow receiveShadow>
        <planeGeometry args={[D + 2 * o, H]} />
      </mesh>

      {/* Back wall and gable */}
      <mesh position={[0, H / 2, -D / 2 - o]} material={mats.back} castShadow receiveShadow>
        <planeGeometry args={[W + 2 * o, H]} />
      </mesh>
      {showRoof && <mesh position={[0, 0, -D / 2 - o]} geometry={geo.gable} material={mats.plain} receiveShadow />}

      {/* Front: gable always; the front panel is either rolled up at the eave or closed */}
      {showRoof && <mesh position={[0, 0, D / 2 + o]} geometry={geo.gable} material={mats.plain} receiveShadow />}
      {frontOpen ? (
        <>
          <mesh geometry={geo.roll} material={mats.plain} castShadow />
          {[-0.32, 0.32].map((t) => (
            <mesh key={t} position={[t * W, H - 0.07, D / 2 + o + 0.05]} material={mats.beam}>
              <torusGeometry args={[0.088, 0.01, 6, 16]} />
            </mesh>
          ))}
        </>
      ) : (
        <mesh position={[0, H / 2, D / 2 + o]} material={mats.door} castShadow receiveShadow>
          <planeGeometry args={[W + 2 * o, H]} />
        </mesh>
      )}

      {/* Roof */}
      {showRoof && (
        <>
          <mesh geometry={geo.roofL} material={mats.roof} receiveShadow />
          <mesh geometry={geo.roofR} material={mats.roof} receiveShadow />
          <mesh geometry={geo.valL} material={mats.plain} />
          <mesh geometry={geo.valR} material={mats.plain} />
        </>
      )}

      {/* Guy ropes */}
      <lineSegments geometry={ropes} material={mats.rope} raycast={() => null} />
    </group>
  )
}
