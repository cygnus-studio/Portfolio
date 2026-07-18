import { useState, useEffect } from 'react'

/**
 * Detects if the viewport is mobile-sized (< 768px).
 * Used to degrade 3D scenes to lightweight 2D fallbacks.
 */
export function useMobile() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  return isMobile
}
