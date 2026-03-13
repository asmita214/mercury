import { useEffect, useRef } from 'react'

export default function DropletHint({ active }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    ref.current.style.opacity = active ? '1' : '0'
    ref.current.style.transform = active ? 'translateY(0)' : 'translateY(8px)'
  }, [active])

  return (
    <div ref={ref} style={{
      position: 'fixed', bottom: 32, left: '50%', transform: 'translateX(-50%) translateY(8px)',
      fontFamily: "'Courier New', monospace", fontSize: 9,
      letterSpacing: '0.45em', color: 'rgba(255,255,255,0.25)',
      textTransform: 'uppercase', pointerEvents: 'none', zIndex: 100,
      transition: 'all 1.2s ease', opacity: 0,
    }}>
      touch the surface
    </div>
  )
}