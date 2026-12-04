import * as THREE from 'three'

const geoCache = new Map<string, THREE.BufferGeometry>()
export const cached = <T extends THREE.BufferGeometry>(key: string, make: () => T): T => {
  let g = geoCache.get(key) as T | undefined
  if (!g) {
    g = make()
    geoCache.set(key, g)
  }
  return g
}

// A plump cushion: a subdivided box whose thickness tapers to the seams.
export const pillowGeometry = (w: number, h: number, d: number, puff = 1) =>
  cached(`pillow-${w}-${h}-${d}-${puff}`, () => {
    const g = new THREE.BoxGeometry(w, h, d, 14, 4, 14)
    const p = g.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i)
      const nx = Math.min(1, Math.abs(x) / (w / 2))
      const nz = Math.min(1, Math.abs(z) / (d / 2))
      const f = Math.max(0.06, (1 - nx ** 3) * (1 - nz ** 3)) ** (0.6 / puff)
      const ny = y / (h / 2)
      p.setXYZ(i, x * (1 - 0.05 * Math.abs(ny)), y * f, z * (1 - 0.05 * Math.abs(ny)))
    }
    g.computeVertexNormals()
    return g
  })

// A heart-shaped cushion (ec-pink.jpg, ec-fall-setup.jpg).
export const heartGeometry = (size: number) =>
  cached(`heart-${size}`, () => {
    const s = new THREE.Shape()
    const k = size / 2
    s.moveTo(0, -k * 0.95)
    s.bezierCurveTo(k * 0.15, -k * 0.6, k, -k * 0.25, k, k * 0.25)
    s.bezierCurveTo(k, k * 0.75, k * 0.4, k * 0.95, 0, k * 0.5)
    s.bezierCurveTo(-k * 0.4, k * 0.95, -k, k * 0.75, -k, k * 0.25)
    s.bezierCurveTo(-k, -k * 0.25, -k * 0.15, -k * 0.6, 0, -k * 0.95)
    const g = new THREE.ExtrudeGeometry(s, { depth: size * 0.12, bevelEnabled: true, bevelThickness: size * 0.09, bevelSize: size * 0.08, bevelSegments: 5, curveSegments: 20 })
    g.center()
    return g
  })

// A polyline with rounded corners, as a curve (for air beams and garlands).
export const roundedPath = (pts: THREE.Vector3[], radius: number) => {
  const path = new THREE.CurvePath<THREE.Vector3>()
  let prev = pts[0].clone()
  for (let i = 1; i < pts.length - 1; i++) {
    const a = pts[i - 1], b = pts[i], c = pts[i + 1]
    const inDir = b.clone().sub(a).normalize()
    const outDir = c.clone().sub(b).normalize()
    const r = Math.min(radius, a.distanceTo(b) / 2, b.distanceTo(c) / 2)
    const p1 = b.clone().addScaledVector(inDir, -r)
    const p2 = b.clone().addScaledVector(outDir, r)
    path.add(new THREE.LineCurve3(prev, p1))
    path.add(new THREE.QuadraticBezierCurve3(p1, b, p2))
    prev = p2
  }
  path.add(new THREE.LineCurve3(prev, pts[pts.length - 1]))
  return path
}

// The "house" profile of one air-beam arch at depth z.
export const archPoints = (w: number, wall: number, ridge: number, z: number) => [
  new THREE.Vector3(-w / 2, 0, z),
  new THREE.Vector3(-w / 2, wall, z),
  new THREE.Vector3(0, ridge, z),
  new THREE.Vector3(w / 2, wall, z),
  new THREE.Vector3(w / 2, 0, z),
]

// Points along a hanging string between a and b.
export const catenary = (a: THREE.Vector3, b: THREE.Vector3, sag: number, n: number) => {
  const pts: THREE.Vector3[] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const p = a.clone().lerp(b, t)
    p.y -= sag * 4 * t * (1 - t)
    pts.push(p)
  }
  return pts
}

// Apply a gentle random wobble to geometry (organic shapes: canopy, petals).
export const wobble = (g: THREE.BufferGeometry, amount: number, seed = 1) => {
  const p = g.attributes.position as THREE.BufferAttribute
  let s = seed
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280) - 0.5
  const seen = new Map<string, [number, number, number]>()
  for (let i = 0; i < p.count; i++) {
    const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`
    let d = seen.get(key)
    if (!d) { d = [r() * amount, r() * amount, r() * amount]; seen.set(key, d) }
    p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + d[1], p.getZ(i) + d[2])
  }
  g.computeVertexNormals()
  return g
}
