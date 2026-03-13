import { useState, useEffect } from 'react'
import SurfaceText from './SurfaceText'
import { FONTS } from '../utils/constants'

export default function Overlay({ touched }) {
  const [visible, setVisible] = useState(false)
  const [subVisible, setSubVisible] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 600)
    const t2 = setTimeout(() => setSubVisible(true), 1800)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div style={{
      position: 'fixed', inset: 0,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      pointerEvents: 'none', zIndex: 50,
    }}>
      <div style={{
        fontFamily: FONTS.display,
        fontSize: 'clamp(52px, 9vw, 110px)',
        fontWeight: 700,
        letterSpacing: '-3px',
        lineHeight: 0.9,
        textAlign: 'center',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: 'all 1.6s cubic-bezier(.16,1,.3,1)',
        // Silver chrome text — matches the silver liquid metal surface
        color: '#e8e8f0',
        textShadow: '0 0 40px rgba(255,255,255,0.25), 0 2px 0 rgba(0,0,0,0.6)',
      }}>
        <div><SurfaceText text="MERCURY" revealed={visible} /></div>
        <div style={{
          fontStyle: 'italic', fontWeight: 400,
          fontSize: '0.42em', letterSpacing: '0.2em',
          color: 'rgba(200,200,220,0.4)',
          textShadow: 'none',
          marginTop: 8,
        }}>
          <SurfaceText text="surface" revealed={visible} />
        </div>
      </div>

      <div style={{
        marginTop: 32,
        fontFamily: FONTS.mono,
        fontSize: 10,
        letterSpacing: '0.5em',
        color: 'rgba(255,255,255,0.22)',
        textTransform: 'uppercase',
        opacity: subVisible ? 1 : 0,
        transition: 'opacity 1.4s ease',
      }}>
        {touched ? 'ripples remembered' : 'move · click · disturb'}
      </div>
    </div>
  )
}