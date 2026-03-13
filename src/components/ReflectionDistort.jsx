import { useEffect, useRef } from 'react'

export default function ReflectionDistort() {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    let t = 0
    const animate = () => {
      const freq = 0.008 + Math.sin(t * 0.005) * 0.003
      const scale = 3 + Math.sin(t * 0.007) * 1
      const fe = ref.current.querySelector('#turbulence')
      if (fe) {
        fe.setAttribute('baseFrequency', `${freq} ${freq * 0.6}`)
        fe.setAttribute('seed', Math.floor(t * 0.1))
      }
      const disp = ref.current.querySelector('#displacement')
      if (disp) disp.setAttribute('scale', scale)
      t++
      requestAnimationFrame(animate)
    }
    animate()
  }, [])

  return (
    <svg ref={ref} style={{ position: 'fixed', width: 0, height: 0, zIndex: -1 }}>
      <defs>
        <filter id="mercury-distort" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            id="turbulence"
            type="turbulence"
            baseFrequency="0.008"
            numOctaves="3"
            result="noise"
          />
          <feDisplacementMap
            id="displacement"
            in="SourceGraphic"
            in2="noise"
            scale="3"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  )
}