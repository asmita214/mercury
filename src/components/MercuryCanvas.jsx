import { useEffect, useRef, useCallback } from 'react'
import { FluidGrid } from '../simulation/FluidGrid'
import { renderMercury } from '../simulation/ChromeRenderer'
import useMousePosition from '../hooks/useMousePosition'

export default function MercuryCanvas({ onFirstTouch }) {
  const canvasRef = useRef(null)
  const gridRef = useRef(null)
  const mouseRef = useMousePosition()
  const touchedRef = useRef(false)
  const tRef = useRef(0)

  const handleClick = useCallback(e => {
    if (!gridRef.current) return
    const x = e.clientX / window.innerWidth
    const y = e.clientY / window.innerHeight
    gridRef.current.disturb(x, y, 200, 12)
    if (!touchedRef.current) {
      touchedRef.current = true
      onFirstTouch?.()
    }
  }, [onFirstTouch])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let W, H, raf

    const resize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
      // Resolution: divide by 2 so fluid grid is half-res for performance
      // but render is still full screen pixels
      gridRef.current = new FluidGrid(
        Math.ceil(W / 2),
        Math.ceil(H / 2)
      )
    }
    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('click', handleClick)

    // Idle drops — keep surface alive
    const dropTimer = setInterval(() => {
      if (!gridRef.current) return
      gridRef.current.disturb(
        0.1 + Math.random() * 0.8,
        0.1 + Math.random() * 0.8,
        50, 5
      )
    }, 2000)

    let prevMx = 0.5, prevMy = 0.5

    const draw = () => {
      const grid = gridRef.current
      if (!grid) { raf = requestAnimationFrame(draw); return }

      const m = mouseRef.current
      if (m.moving) {
        const speed = Math.sqrt((m.x - prevMx) ** 2 + (m.y - prevMy) ** 2)
        if (speed > 0.001) {
          grid.disturb(m.x, m.y, speed * 2.8, 5)
        }
        prevMx = m.x
        prevMy = m.y
      }

      grid.step()

      // Full pixel-by-pixel chrome rendering — the real mercury look
      renderMercury(ctx, grid, W, H, tRef.current)

      tRef.current++
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(dropTimer)
      window.removeEventListener('resize', resize)
      window.removeEventListener('click', handleClick)
    }
  }, [mouseRef, handleClick])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0,
        width: '100%', height: '100%',
        display: 'block', cursor: 'none',
      }}
    />
  )
}