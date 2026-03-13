import { useEffect, useRef, useState } from 'react'

export default function useIdleDetect(timeout = 3500) {
  const [isIdle, setIsIdle] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    const wake = () => {
      setIsIdle(false)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setIsIdle(true), timeout)
    }
    wake()
    window.addEventListener('mousemove', wake)
    window.addEventListener('click', wake)
    return () => {
      clearTimeout(timer.current)
      window.removeEventListener('mousemove', wake)
      window.removeEventListener('click', wake)
    }
  }, [timeout])

  return isIdle
}