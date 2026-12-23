export function getViewportTier(width) {
  if (width < 768) return 'mobile'
  if (width < 1024) return 'tablet'
  if (width < 1280) return 'laptop'
  return 'desktop'
}

// Posições do arco na página inicial
export const TIER_METRICS = {
  mobile: {
    nextX: 190,
    nextY: -65,
    prevX: -190,
    prevY: 65,
    hiddenTopX: 310,
    hiddenTopY: -125,
    hiddenBottomX: -310,
    hiddenBottomY: 125,
    sideScale: 0.44,
    sideBlur: '5px',
  },
  tablet: {
    nextX: 190,
    nextY: -225,
    prevX: 190,
    prevY: 225,
    hiddenTopX: 330,
    hiddenTopY: -380,
    hiddenBottomX: 330,
    hiddenBottomY: 380,
    sideScale: 0.4,
    sideBlur: '5px',
  },
  laptop: {
    nextX: 255,
    nextY: -255,
    prevX: 255,
    prevY: 255,
    hiddenTopX: 410,
    hiddenTopY: -420,
    hiddenBottomX: 410,
    hiddenBottomY: 420,
    sideScale: 0.42,
    sideBlur: '6px',
  },
  desktop: {
    nextX: 330,
    nextY: -290,
    prevX: 330,
    prevY: 290,
    hiddenTopX: 500,
    hiddenTopY: -470,
    hiddenBottomX: 500,
    hiddenBottomY: 470,
    sideScale: 0.44,
    sideBlur: '6px',
  },
}

// Posições do arco na página de pedido (palco menor, com fotinhas embaixo)
export const PEDIDO_TIER_METRICS = {
  mobile: {
    nextX: 165,
    nextY: -50,
    prevX: -165,
    prevY: 50,
    hiddenTopX: 270,
    hiddenTopY: -95,
    hiddenBottomX: -270,
    hiddenBottomY: 95,
    sideScale: 0.42,
    sideBlur: '4px',
  },
  tablet: {
    nextX: 270,
    nextY: -75,
    prevX: -270,
    prevY: 75,
    hiddenTopX: 430,
    hiddenTopY: -125,
    hiddenBottomX: -430,
    hiddenBottomY: 125,
    sideScale: 0.4,
    sideBlur: '5px',
  },
  laptop: {
    nextX: 205,
    nextY: -140,
    prevX: 205,
    prevY: 140,
    hiddenTopX: 330,
    hiddenTopY: -250,
    hiddenBottomX: 330,
    hiddenBottomY: 250,
    sideScale: 0.38,
    sideBlur: '5px',
  },
  desktop: {
    nextX: 270,
    nextY: -150,
    prevX: 270,
    prevY: 150,
    hiddenTopX: 400,
    hiddenTopY: -270,
    hiddenBottomX: 400,
    hiddenBottomY: 270,
    sideScale: 0.4,
    sideBlur: '5px',
  },
}

export function getRelativeOffset(index, activeIndex, total) {
  return (index - activeIndex + total) % total
}

export function applyZIndex(element, zIndex) {
  element.style.zIndex = String(zIndex)
}

export function getHiddenSlot(isUpperStaging, m) {
  return {
    role: isUpperStaging ? 'hidden-top' : 'hidden-bottom',
    translateX: isUpperStaging ? m.hiddenTopX : m.hiddenBottomX,
    translateY: isUpperStaging ? m.hiddenTopY : m.hiddenBottomY,
    scale: 0.18,
    rotate: isUpperStaging ? 26 : -26,
    opacity: 0,
    filter: 'blur(12px)',
    zIndex: 0,
  }
}

export function getSlotConfig(
  offset,
  total,
  tier,
  direction,
  table = TIER_METRICS,
) {
  const m = table[tier]

  if (offset === 0) {
    return {
      role: 'active',
      translateX: 0,
      translateY: 0,
      scale: 1,
      rotate: 0,
      opacity: 1,
      filter: 'blur(0px)',
      zIndex: 20,
    }
  }

  if (offset === 1) {
    return {
      role: 'next',
      translateX: m.nextX,
      translateY: m.nextY,
      scale: m.sideScale,
      rotate: 15,
      opacity: 0.72,
      filter: `blur(${m.sideBlur})`,
      zIndex: 10,
    }
  }

  if (offset === total - 1) {
    return {
      role: 'prev',
      translateX: m.prevX,
      translateY: m.prevY,
      scale: m.sideScale,
      rotate: -15,
      opacity: 0.72,
      filter: `blur(${m.sideBlur})`,
      zIndex: 10,
    }
  }

  // Com 4 itens há apenas 1 item fora de tela: escolhe saída superior ou inferior conforme direção
  const isUpperStaging =
    total === 4 ? direction < 0 : offset <= Math.floor(total / 2)

  return getHiddenSlot(isUpperStaging, m)
}
