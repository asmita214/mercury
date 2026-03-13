import { useEffect, useRef, useState } from 'react'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%'

function GlitchChar({ final, delay, revealed }) {
  const [char, setChar] = useState(CHARS[Math.floor(Math.random() * CHARS.length)])
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!revealed) return
    let count = 0
    const max = 10 + delay * 3
    const iv = setInterval(() => {
      if (count >= max) {
        setChar(final)
        setDone(true)
        clearInterval(iv)
      } else {
        setChar(CHARS[Math.floor(Math.random() * CHARS.length)])
        count++
      }
    }, 40)
    return () => clearInterval(iv)
  }, [revealed, final, delay])

  return (
    <span style={{
      display: 'inline-block',
      opacity: done ? 1 : 0.4,
      color: done ? 'rgba(255,255,255,0.9)' : 'rgba(200,220,255,0.5)',
      transition: done ? 'color 0.4s ease' : 'none',
    }}>
      {char}
    </span>
  )
}

export default function SurfaceText({ text, revealed, style = {} }) {
  return (
    <span style={style}>
      {text.split('').map((ch, i) =>
        ch === ' '
          ? <span key={i}>&nbsp;</span>
          : <GlitchChar key={i} final={ch} delay={i} revealed={revealed} />
      )}
    </span>
  )
}