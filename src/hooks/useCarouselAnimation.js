import { useEffect, useRef } from 'react'
import { animate, set as animeSet } from 'animejs'
import {
  TIER_METRICS,
  applyZIndex,
  getHiddenSlot,
  getRelativeOffset,
  getSlotConfig,
} from '@/utils/carousel'

const ANIMATION_DURATION_MS = 950

// Anima os bolos em arco (posição, escala, rotação, opacidade e desfoque) com Anime.js v5
export function useCarouselAnimation({
  itemRefs,
  total,
  activeIndex,
  direction,
  viewportTier,
  tierMetrics = TIER_METRICS,
}) {
  const prevRolesRef = useRef([])
  const prevTierRef = useRef(viewportTier)
  const isFirstRenderRef = useRef(true)

  useEffect(() => {
    const animations = []
    const tierChanged = prevTierRef.current !== viewportTier
    const metrics = tierMetrics[viewportTier]

    for (let index = 0; index < total; index += 1) {
      const element = itemRefs.current[index]
      if (!element) continue

      const offset = getRelativeOffset(index, activeIndex, total)
      const slot = getSlotConfig(
        offset,
        total,
        viewportTier,
        direction,
        tierMetrics,
      )
      const previousRole = prevRolesRef.current[index]

      applyZIndex(element, slot.zIndex)

      const isHiddenWrap =
        (previousRole === 'hidden-bottom' && slot.role === 'hidden-top') ||
        (previousRole === 'hidden-top' && slot.role === 'hidden-bottom')

      // Reposiciona instantaneamente o item invisível antes de entrar pelo lado correto do arco
      if (!isFirstRenderRef.current && !tierChanged) {
        if (slot.role === 'next' && previousRole === 'hidden-bottom') {
          const upper = getHiddenSlot(true, metrics)
          animeSet(element, {
            translateX: upper.translateX,
            translateY: upper.translateY,
            scale: upper.scale,
            rotate: upper.rotate,
            opacity: upper.opacity,
            filter: upper.filter,
          })
        } else if (slot.role === 'prev' && previousRole === 'hidden-top') {
          const lower = getHiddenSlot(false, metrics)
          animeSet(element, {
            translateX: lower.translateX,
            translateY: lower.translateY,
            scale: lower.scale,
            rotate: lower.rotate,
            opacity: lower.opacity,
            filter: lower.filter,
          })
        }
      }

      const duration =
        isFirstRenderRef.current || tierChanged || isHiddenWrap
          ? 0
          : ANIMATION_DURATION_MS

      const instance = animate(element, {
        translateX: slot.translateX,
        translateY: slot.translateY,
        scale: {
          to: slot.scale,
          ease: slot.role === 'active' ? 'outBack(1.35)' : 'outExpo',
        },
        rotate: {
          to: slot.rotate,
          ease: 'outBack(1.2)',
        },
        opacity: slot.opacity,
        filter: slot.filter,
        duration,
        ease: 'outExpo',
      })

      animations.push(instance)
      prevRolesRef.current[index] = slot.role
    }

    prevTierRef.current = viewportTier
    isFirstRenderRef.current = false

    return () => {
      animations.forEach((instance) => instance.pause())
    }
  }, [itemRefs, tierMetrics, activeIndex, direction, total, viewportTier])
}
