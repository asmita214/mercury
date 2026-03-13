import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const ring2 = useRef(null)
  const pos = useRef({ x: 0, y: 0 })
  const lag1 = useRef({ x: 0, y: 0 })
  const lag2 = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const move = e => { pos.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('mousemove', move)

    let raf
    const animate = () => {
      const { x, y } = pos.current
      if (dot.current) {
        dot.current.style.left = x + 'px'
        dot.current.style.top = y + 'px'
      }
      lag1.current.x += (x - lag1.current.x) * 0.15
      lag1.current.y += (y - lag1.current.y) * 0.15
      if (ring.current) {
        ring.current.style.left = lag1.current.x + 'px'
        ring.current.style.top = lag1.current.y + 'px'
      }
      lag2.current.x += (x - lag2.current.x) * 0.06
      lag2.current.y += (y - lag2.current.y) * 0.06
      if (ring2.current) {
        ring2.current.style.left = lag2.current.x + 'px'
        ring2.current.style.top = lag2.current.y + 'px'
      }
      raf = requestAnimationFrame(animate)
    }
    animate()
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf) }
  }, [])

  const base = {
    position: 'fixed', borderRadius: '50%',
    pointerEvents: 'none', transform: 'translate(-50%,-50%)', zIndex: 9999,
  }

  return (
    <>
      <div ref={dot} style={{ ...base, width: 6, height: 6, background: 'rgba(255,255,255,0.9)', mixBlendMode: 'difference' }} />
      <div ref={ring} style={{ ...base, width: 36, height: 36, border: '1px solid rgba(255,255,255,0.5)', mixBlendMode: 'difference' }} />
      <div ref={ring2} style={{ ...base, width: 90, height: 90, border: '0.5px solid rgba(255,255,255,0.12)' }} />
    </>
  )
}