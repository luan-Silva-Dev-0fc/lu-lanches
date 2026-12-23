import { BOLOS } from '@/data/bolos'

// Camadas fixas de degradê radial com as cores do bolo ativo e cross-fade suave de 800ms
export function CakeBackground({ activeIndex, previousIndex }) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      {BOLOS.map((bolo, index) => {
        const isActive = index === activeIndex
        const isPrevious = index === previousIndex && index !== activeIndex

        const layerClass = isActive
          ? 'z-30 opacity-100 transition-opacity duration-[800ms] ease-in-out'
          : isPrevious
            ? 'z-20 opacity-100'
            : 'z-10 opacity-0'

        return (
          <div
            key={bolo.id}
            style={{ background: bolo.bgGradient }}
            className={`absolute inset-0 ${layerClass}`}
          />
        )
      })}
    </div>
  )
}
