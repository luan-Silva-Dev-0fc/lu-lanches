import luhLancheLogo from '@/assets/luh-lanche-logo.svg'

const SIZE_CLASSES = {
  default: 'h-16 sm:h-20 md:h-16 lg:h-[74px]',
  hero: 'h-20 sm:h-24 md:h-16 lg:h-[74px]',
}

export function BrandLogo({ size = 'default' }) {
  return (
    <img
      src={luhLancheLogo}
      alt="Luh Lanche"
      draggable={false}
      className={`w-auto brightness-0 drop-shadow-[0_4px_16px_rgba(0,0,0,0.35)] invert select-none ${SIZE_CLASSES[size]}`}
    />
  )
}
