import { useState, useCallback } from 'react'
import MercuryCanvas from './components/MercuryCanvas'
import Overlay from './components/Overlay'
import CustomCursor from './components/CustomCursor'
import ClickBurst from './components/ClickBurst'
import DropletHint from './components/DropletHint'
import ReflectionDistort from './components/ReflectionDistort'
import useLenis from './hooks/useLenis'
import useIdleDetect from './hooks/useIdleDetect'
import './index.css'

export default function App() {
  useLenis()
  const isIdle = useIdleDetect(4000)
  const [touched, setTouched] = useState(false)

  const handleFirstTouch = useCallback(() => setTouched(true), [])

  return (
    <>
      {/* Hidden SVG filter for extra surface distortion */}
      <ReflectionDistort />

      {/* The mercury surface — full screen fluid simulation */}
      <MercuryCanvas onFirstTouch={handleFirstTouch} />

      {/* Text overlay — floats over the mercury */}
      <Overlay touched={touched} />

      {/* Click ripple rings */}
      <ClickBurst />

      {/* Bottom hint — fades in after load */}
      <DropletHint active={!touched} />

      {/* Custom chrome cursor */}
      <CustomCursor />

      {/* Corner coordinates — ultra minimal UI chrome */}
      <div style={{
        position: 'fixed', top: 28, left: 32, zIndex: 80, pointerEvents: 'none',
        fontFamily: "'Courier New', monospace", fontSize: 9,
        letterSpacing: '0.3em', color: 'rgba(255,255,255,0.18)',
        textTransform: 'uppercase',
      }}>
        mercury surface
      </div>

      <div style={{
        position: 'fixed', top: 28, right: 32, zIndex: 80, pointerEvents: 'none',
        fontFamily: "'Courier New', monospace", fontSize: 9,
        letterSpacing: '0.3em', color: 'rgba(255,255,255,0.18)',
        textTransform: 'uppercase',
      }}>
        {isIdle ? 'dormant' : 'alive'}
      </div>

      <div style={{
        position: 'fixed', bottom: 28, left: 32, zIndex: 80, pointerEvents: 'none',
        fontFamily: "'Courier New', monospace", fontSize: 9,
        letterSpacing: '0.3em', color: 'rgba(255,255,255,0.12)',
        textTransform: 'uppercase',
      }}>
        fluid simulation
      </div>

      <div style={{
        position: 'fixed', bottom: 28, right: 32, zIndex: 80, pointerEvents: 'none',
        fontFamily: "'Courier New', monospace", fontSize: 9,
        letterSpacing: '0.3em', color: 'rgba(255,255,255,0.12)',
        textTransform: 'uppercase',
      }}>
        {touched ? 'disturbed' : 'pristine'}
      </div>
    </>
  )
}