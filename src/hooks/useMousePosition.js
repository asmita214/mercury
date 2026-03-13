import { useEffect, useRef } from 'react'

export default function useMousePosition() {
  const ref = useRef({ x: 0.5, y: 0.5, px: 0.5, py: 0.5, moving: false })
  const timer = useRef(null)

  useEffect(() => {
    const handler = e => {
      ref.current.px = ref.current.x
      ref.current.py = ref.current.y
      ref.current.x = e.clientX / window.innerWidth
      ref.current.y = e.clientY / window.innerHeight
      ref.current.moving = true
      clearTimeout(timer.current)
      timer.current = setTimeout(() => { ref.current.moving = false }, 80)
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return ref
}