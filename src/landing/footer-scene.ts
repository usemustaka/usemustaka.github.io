import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { MotionSystem } from '../shared/motion'

// Each slice is a front-facing section of the sculpture, from crown to underside.
const CLOUD_SLICES = [
  {
    depth: -0.4, offsetX: 0.09, offsetY: -0.03,
    rows: [
      '......#......',
      '.....####....',
      '...#######...',
      '..#########..',
      '.###########.',
      '..#########..',
      '...#######...'
    ]
  },
  {
    depth: 0, offsetX: 0, offsetY: 0,
    rows: [
      '......##.....',
      '....#####....',
      '...#######...',
      '..##########.',
      '.############',
      '############.',
      '..#########..'
    ]
  },
  {
    depth: 0.4, offsetX: -0.1, offsetY: -0.09,
    rows: [
      '.............',
      '......#......',
      '....###.#....',
      '...###.##.#..',
      '..##.######..',
      '.####.######.',
      '...###..##...'
    ]
  }
]

function makeCloud() {
  let seed = 27091
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const geometry = new RoundedBoxGeometry(1, 1, 1, 2, 0.075)
  const textureSize = 128
  const pixels = new Uint8Array(textureSize * textureSize * 4)
  for (let index = 0; index < pixels.length; index += 4) {
    const sample = 90 + Math.floor(random() * 76)
    pixels.set([sample, sample, sample, 255], index)
  }
  const surface = new THREE.DataTexture(pixels, textureSize, textureSize)
  surface.magFilter = THREE.LinearFilter
  surface.minFilter = THREE.LinearMipmapLinearFilter
  surface.generateMipmaps = true
  surface.needsUpdate = true

  const material = new THREE.MeshStandardMaterial({
    color: 0xfffbf0,
    roughness: 0.91,
    bumpMap: surface,
    bumpScale: 0.027
  })

  const occupied = CLOUD_SLICES.reduce(
    (count, slice) => count + slice.rows.join('').replace(/\./g, '').length,
    0
  )
  const mesh = new THREE.InstancedMesh(geometry, material, occupied)
  const block = new THREE.Object3D()
  const tint = new THREE.Color()
  let index = 0

  for (const slice of CLOUD_SLICES) {
    slice.rows.forEach((row, y) => {
      for (let x = 0; x < row.length; x += 1) {
        if (row[x] !== '#') continue

        block.position.set(
          (x - 6) * 0.39 + slice.offsetX + (random() - 0.5) * 0.04,
          (3 - y) * 0.355 + slice.offsetY + (random() - 0.5) * 0.07,
          slice.depth + (random() - 0.5) * 0.21
        )
        block.scale.set(
          0.40 + random() * 0.08,
          0.37 + random() * 0.08,
          0.46 + random() * 0.14
        )
        block.updateMatrix()
        mesh.setMatrixAt(index, block.matrix)
        mesh.setColorAt(index, tint.setScalar(0.89 + random() * 0.11))
        index += 1
      }
    })
  }

  mesh.castShadow = true
  mesh.receiveShadow = true
  mesh.computeBoundingSphere()
  return { mesh, geometry, material, surface }
}

export function createFooterCloudScene(
  canvas: HTMLCanvasElement,
  motion: MotionSystem
): { destroy: () => void } | null {
  const footer = canvas.closest<HTMLElement>('.scenic-footer')
  if (!footer) return null

  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  } catch (error) {
    console.warn('Mustaka: renderer awan 3D tidak tersedia.', error)
    return null
  }

  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.16
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap

  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-3, 3, 1.75, -1.75, 0.1, 30)
  camera.position.set(0, -0.14, 9)
  camera.lookAt(0, 0, 0)

  const cloud = makeCloud()
  scene.add(cloud.mesh)

  const sky = new THREE.HemisphereLight(0xd4e6ff, 0xcda66f, 1.15)
  const sun = new THREE.DirectionalLight(0xffe0ae, 3.45)
  sun.position.set(-5, 1.8, 2.55)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.camera.left = -3.75
  sun.shadow.camera.right = 3.75
  sun.shadow.camera.top = 2.6
  sun.shadow.camera.bottom = -2.6
  sun.shadow.camera.near = 0.5
  sun.shadow.camera.far = 14
  sun.shadow.normalBias = 0.018
  sun.shadow.bias = -0.00015
  sun.shadow.radius = 3
  sun.shadow.intensity = 0.72
  const skyFill = new THREE.DirectionalLight(0xbdd8ff, 0.65)
  skyFill.position.set(4, 4, 3)
  scene.add(sky, sun, skyFill)

  const timer = new THREE.Timer()
  timer.connect(document)
  const pointer = new THREE.Vector2()
  let elapsed = 0
  let visible = false
  let contextLost = false
  let loopRunning = false

  const draw = (delta: number) => {
    cloud.mesh.position.y = Math.sin(elapsed * 1.25) * 0.065
    cloud.mesh.rotation.x = THREE.MathUtils.damp(cloud.mesh.rotation.x, -0.04 - pointer.y * 0.07, 4.5, delta)
    cloud.mesh.rotation.y = THREE.MathUtils.damp(cloud.mesh.rotation.y, -0.32 + pointer.x * 0.16, 4.5, delta)
    renderer.render(scene, camera)
    if (!canvas.dataset.rendered) canvas.dataset.rendered = 'true'
  }

  cloud.mesh.rotation.set(-0.04, -0.32, 0)

  const tick = () => {
    timer.update()
    const delta = Math.min(timer.getDelta(), 0.05)
    elapsed += delta
    draw(delta)
  }

  const syncLoop = () => {
    const canDraw = visible && !document.hidden && !contextLost
    const shouldAnimate = canDraw && !motion.isPaused() && !motion.reducedMotion
    if (shouldAnimate !== loopRunning) {
      loopRunning = shouldAnimate
      if (shouldAnimate) timer.reset()
      renderer.setAnimationLoop(shouldAnimate ? tick : null)
    }
    if (canDraw && !shouldAnimate) draw(0)
  }

  const resize = () => {
    const { width, height } = canvas.getBoundingClientRect()
    if (!width || !height) return
    const aspect = width / height
    const halfHeight = Math.max(1.48, 2.74 / aspect)
    camera.left = -halfHeight * aspect
    camera.right = halfHeight * aspect
    camera.top = halfHeight
    camera.bottom = -halfHeight
    camera.updateProjectionMatrix()
    renderer.setDrawingBufferSize(width, height, Math.min(window.devicePixelRatio, 2))
    if (visible && !document.hidden && !contextLost && !loopRunning) draw(0)
  }

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  resize()

  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    syncLoop()
  })
  intersectionObserver.observe(canvas)

  const onPointerMove = (event: PointerEvent) => {
    if (!loopRunning || event.pointerType === 'touch') return
    const { left, top, width, height } = footer.getBoundingClientRect()
    if (!width || !height) return
    pointer.set(
      THREE.MathUtils.clamp((event.clientX - left) / width * 2 - 1, -1, 1),
      THREE.MathUtils.clamp((event.clientY - top) / height * 2 - 1, -1, 1)
    )
  }
  const onPointerLeave = () => pointer.set(0, 0)
  footer.addEventListener('pointermove', onPointerMove, { passive: true })
  footer.addEventListener('pointerleave', onPointerLeave)

  const onContextLost = (event: Event) => {
    event.preventDefault()
    contextLost = true
    delete canvas.dataset.rendered
    syncLoop()
  }
  const onContextRestored = () => {
    contextLost = false
    resize()
    syncLoop()
  }
  canvas.addEventListener('webglcontextlost', onContextLost)
  canvas.addEventListener('webglcontextrestored', onContextRestored)
  document.addEventListener('visibilitychange', syncLoop)
  const unsubscribePause = motion.onPauseChange(syncLoop)

  return {
    destroy: () => {
      renderer.setAnimationLoop(null)
      timer.dispose()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      unsubscribePause()
      document.removeEventListener('visibilitychange', syncLoop)
      footer.removeEventListener('pointermove', onPointerMove)
      footer.removeEventListener('pointerleave', onPointerLeave)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      canvas.removeEventListener('webglcontextrestored', onContextRestored)
      cloud.mesh.dispose()
      cloud.geometry.dispose()
      cloud.material.dispose()
      cloud.surface.dispose()
      sun.shadow.dispose()
      renderer.dispose()
    }
  }
}
