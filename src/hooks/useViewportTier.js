import { useEffect, useState } from 'react'
import { getViewportTier } from '@/utils/carousel'

export function useViewportTier() {
  const [tier, setTier] = useState(() =>
    typeof window !== 'undefined'
      ? getViewportTier(window.innerWidth)
      : 'desktop',
  )

  useEffect(() => {
    function handleResize() {
      setTier(getViewportTier(window.innerWidth))
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return tier
}
