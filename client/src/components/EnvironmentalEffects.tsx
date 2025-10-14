import { useEffect, useMemo, useRef, useState, type CSSProperties, type FC } from 'react'

type LeafVariant = 0 | 1 | 2 | 3

interface AmbientLeaf {
  id: number
  left: number
  delay: number
  duration: number
  drift: number
  variant: LeafVariant
}

interface CursorLeaf {
  id: number
  x: number
  y: number
  rotation: number
  scale: number
  variant: LeafVariant
  createdAt: number
}

const MAX_CURSOR_LEAVES = 16
const CURSOR_LEAF_LIFETIME = 1100
const CURSOR_SPAWN_INTERVAL = 70

interface Point {
  x: number
  y: number
}

const EnvironmentalEffects: FC = () => {
  const ambientLeaves = useMemo<AmbientLeaf[]>(
    () =>
      Array.from({ length: 18 }).map((_, index) => ({
        id: index,
        left: Math.random() * 100,
        delay: Math.random() * 12,
        duration: 16 + Math.random() * 10,
        drift: (Math.random() - 0.5) * 80,
        variant: (Math.floor(Math.random() * 4) as LeafVariant),
      })),
    [],
  )

  const [cursorLeaves, setCursorLeaves] = useState<CursorLeaf[]>([])
  const cursorTargetRef = useRef<Point>({ x: window.innerWidth / 2, y: window.innerHeight / 2 })
  const cursorCurrentRef = useRef<Point>({ ...cursorTargetRef.current })
  const lastSpawnRef = useRef<number>(0)
  const leavesRef = useRef<CursorLeaf[]>([])
  const isFirstMoveRef = useRef(true)
  const animationFrameRef = useRef<number | null>(null)

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      cursorTargetRef.current = { x: event.clientX, y: event.clientY }
      if (isFirstMoveRef.current) {
        cursorCurrentRef.current = { x: event.clientX, y: event.clientY }
        isFirstMoveRef.current = false
      }
    }

    const animate = () => {
      const pointer = cursorCurrentRef.current
      const target = cursorTargetRef.current

  pointer.x += (target.x - pointer.x) * 0.28
  pointer.y += (target.y - pointer.y) * 0.28

      const now = performance.now()
      let nextLeaves = leavesRef.current.filter((leaf) => now - leaf.createdAt < CURSOR_LEAF_LIFETIME)
      let shouldUpdate = nextLeaves.length !== leavesRef.current.length

      if (now - lastSpawnRef.current > CURSOR_SPAWN_INTERVAL) {
        lastSpawnRef.current = now
        const newLeaf: CursorLeaf = {
          id: now + Math.random(),
          x: pointer.x + (Math.random() - 0.5) * 10,
          y: pointer.y + (Math.random() - 0.5) * 9,
          rotation: (Math.random() - 0.5) * 18,
          scale: 0.85 + Math.random() * 0.25,
          variant: (Math.floor(Math.random() * 4) as LeafVariant),
          createdAt: now,
        }
        nextLeaves = [...nextLeaves, newLeaf]
        if (nextLeaves.length > MAX_CURSOR_LEAVES) {
          nextLeaves = nextLeaves.slice(nextLeaves.length - MAX_CURSOR_LEAVES)
        }
        shouldUpdate = true
      }

      if (shouldUpdate) {
        leavesRef.current = nextLeaves
        setCursorLeaves(nextLeaves)
      }

  animationFrameRef.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    animationFrameRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return (
    <div className="environmental-effects" aria-hidden>
      <div className="vine vine-left" />
      <div className="vine vine-right" />

      <div className="ambient-leaves">
        {ambientLeaves.map((leaf) => {
          const floatingStyle: (CSSProperties & { '--leaf-drift': string }) = {
            left: `${leaf.left}%`,
            animationDelay: `${leaf.delay}s`,
            animationDuration: `${leaf.duration}s`,
            '--leaf-drift': `${leaf.drift}px`,
          }

          return (
            <div key={leaf.id} className="floating-leaf" style={floatingStyle}>
            <span
              className={`leaf-shape leaf-variant-${leaf.variant}`}
              style={{
                transform: `translateX(${leaf.drift / 3}px) rotate(${leaf.drift / 5}deg)`,
              }}
            />
            </div>
          )
        })}
      </div>

      {cursorLeaves.map((leaf) => (
        <div
          key={leaf.id}
          className="cursor-leaf"
          style={{
            left: `${leaf.x}px`,
            top: `${leaf.y}px`,
            transform: `translate(-50%, -50%) scale(${leaf.scale}) rotate(${leaf.rotation}deg)`,
          }}
        >
          <span className={`leaf-shape leaf-variant-${leaf.variant}`} />
        </div>
      ))}
    </div>
  )
}

export default EnvironmentalEffects
