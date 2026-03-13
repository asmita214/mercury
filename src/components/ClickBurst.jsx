import { useEffect, useRef, useState } from 'react'

function Burst({ x, y, id, onDone }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    requestAnimationFrame(() => {
      el.style.transform = 'translate(-50%,-50%) scale(1)'
      el.style.opacity = '0'
    })
    const t = setTimeout(onDone, 800)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div
      ref={ref}
      style={{
        position: 'fixed', left: x, top: y, pointerEvents: 'none', zIndex: 60,
        transform: 'translate(-50%,-50%) scale(0)', opacity: 1,
        transition: 'transform 0.8s cubic-bezier(.16,1,.3,1), opacity 0.8s ease',
      }}
    >
      {[...Array(3)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 40 + i * 50, height: 40 + i * 50,
          borderRadius: '50%',
          border: `${1 - i * 0.2}px solid rgba(255,255,255,${0.5 - i * 0.15})`,
        }} />
      ))}
    </div>
  )
}

export default function ClickBurst() {
  const [bursts, setBursts] = useState([])

  useEffect(() => {
    const handler = e => {
      const id = Date.now() + Math.random()
      setBursts(b => [...b, { x: e.clientX, y: e.clientY, id }])
    }
    window.addEventListener('click', handler)
    return () => window.removeEventListener('click', handler)
  }, [])

  return (
    <>
      {bursts.map(b => (
        <Burst
          key={b.id} x={b.x} y={b.y} id={b.id}
          onDone={() => setBursts(prev => prev.filter(p => p.id !== b.id))}
        />
      ))}
    </>
  )
}