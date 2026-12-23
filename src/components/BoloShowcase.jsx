import { useCallback, useEffect, useRef, useState } from 'react'
import { BrandLogo } from '@/components/BrandLogo'
import { CakeBackground } from '@/components/CakeBackground'
import { SiteFooter } from '@/components/SiteFooter'
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
} from '@/components/icons/ShowcaseIcons'
import { BOLOS, WHATSAPP_PHONE } from '@/data/bolos'
import { useCarouselAnimation } from '@/hooks/useCarouselAnimation'
import { useViewportTier } from '@/hooks/useViewportTier'
import { getRelativeOffset } from '@/utils/carousel'

const AUTOPLAY_INTERVAL_MS = 3200

const PLACEHOLDER_SOCIAL_LINKS = [
  { name: 'Instagram', href: '#instagram', Icon: InstagramIcon },
  { name: 'Facebook', href: '#facebook', Icon: FacebookIcon },
]

export function BoloShowcase() {
  const total = BOLOS.length
  const [slide, setSlide] = useState({ active: 0, previous: 0, direction: 1 })
  const [orderOpenId, setOrderOpenId] = useState(null)
  const activeIndex = slide.active
  const previousIndex = slide.previous
  const direction = slide.direction
  const viewportTier = useViewportTier()

  const itemRefs = useRef([])

  const activeBolo = BOLOS[activeIndex]
  const isOrderOpen = orderOpenId === activeBolo.id

  const goToNext = useCallback(() => {
    setOrderOpenId(null)
    setSlide((current) => ({
      active: (current.active + 1) % total,
      previous: current.active,
      direction: 1,
    }))
  }, [total])

  const goToPrev = useCallback(() => {
    setOrderOpenId(null)
    setSlide((current) => ({
      active: (current.active - 1 + total) % total,
      previous: current.active,
      direction: -1,
    }))
  }, [total])

  const goToIndex = useCallback(
    (targetIndex) => {
      setOrderOpenId(null)
      setSlide((current) => {
        if (targetIndex === current.active) return current
        const forwardSteps = (targetIndex - current.active + total) % total
        return {
          active: targetIndex,
          previous: current.active,
          direction: forwardSteps <= total / 2 ? 1 : -1,
        }
      })
    },
    [total],
  )

  const toggleActiveOrder = useCallback(() => {
    setOrderOpenId((current) =>
      current === activeBolo.id ? null : activeBolo.id,
    )
  }, [activeBolo.id])

  // Troca automática em loop infinito (pausa enquanto o botão de encomenda do bolo estiver aberto)
  useEffect(() => {
    if (isOrderOpen) return undefined

    const intervalId = setInterval(() => {
      setSlide((current) => ({
        active: (current.active + 1) % total,
        previous: current.active,
        direction: 1,
      }))
    }, AUTOPLAY_INTERVAL_MS)

    return () => clearInterval(intervalId)
  }, [activeIndex, isOrderOpen, total])

  // Navegação manual pelas setas do teclado (ignorando campos de formulário)
  useEffect(() => {
    function handleKeyDown(event) {
      const target = event.target
      const isFormField =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)

      if (isFormField) return

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goToNext()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goToPrev()
      } else if (event.key === 'Escape') {
        setOrderOpenId(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goToNext, goToPrev])

  useCarouselAnimation({
    itemRefs,
    total,
    activeIndex,
    direction,
    viewportTier,
  })

  const whatsappMessage = `Olá! Gostaria de um ${activeBolo.nome}.`
  const whatsappHref = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div className="relative flex min-h-dvh w-full flex-col overflow-x-clip text-white">
      <CakeBackground activeIndex={activeIndex} previousIndex={previousIndex} />

      {/* Seção 1: Vitrine principal dos bolos com animação em arco */}
      <section
        aria-label="Vitrine de Bolos Luh Lanche"
        className="relative z-10 flex w-full flex-1 flex-col-reverse items-center justify-center gap-5 overflow-hidden px-6 pt-32 pb-8 sm:px-10 md:flex-row md:justify-between md:gap-4 md:px-12 md:py-0 lg:px-16 xl:px-20"
      >
        {/* Logo maior e branca no canto no desktop e centralizada no celular */}
        <header className="absolute top-3 left-1/2 z-40 -translate-x-1/2 md:top-4 md:left-6 md:translate-x-0 lg:top-5 lg:left-8 xl:left-10">
          <BrandLogo size="hero" />
        </header>

        {/* Lado esquerdo: título e texto limpo do bolo ativo */}
        <div className="z-30 flex w-full max-w-xl flex-col items-center text-center md:mt-14 md:w-[44%] md:max-w-none md:items-start md:text-left lg:w-[43%]">
          <div key={activeBolo.id} className="animate-fade-slide w-full">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-white/75 uppercase sm:text-xs">
              Bolos Caseiros Artesanais
            </p>

            <h1 className="mt-2.5 text-3xl leading-[1.08] font-bold tracking-tight sm:text-4xl md:text-[42px] lg:text-[50px] xl:text-[56px]">
              {activeBolo.nome}
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base md:mx-0 md:mt-5 lg:text-[18px]">
              {activeBolo.descricao}
            </p>
          </div>

          {/* Indicadores dos sabores */}
          <div
            className="mt-6 flex items-center gap-2 md:mt-8"
            role="tablist"
            aria-label="Selecionar sabor de bolo"
          >
            {BOLOS.map((bolo, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={bolo.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Ver ${bolo.nome}`}
                  onClick={() => goToIndex(index)}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    isActive
                      ? 'w-8 bg-white'
                      : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              )
            })}
          </div>

          <span className="sr-only" aria-live="polite">
            Bolo em destaque: {activeBolo.nome}
          </span>

          {/* Botão que leva à página de encomenda */}
          <a
            href="#/encomenda"
            className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/90 bg-white px-7 py-3 text-sm font-semibold text-neutral-900 shadow-[0_14px_34px_rgba(0,0,0,0.32)] transition-all duration-300 hover:scale-105 hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base md:mt-7"
          >
            Fazer encomenda
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <p className="mt-2.5 max-w-xs text-xs leading-snug text-white/80 sm:text-[13px] md:max-w-sm">
            Bolos sob encomenda: peça com 1 ou 2 dias de antecedência.
          </p>

          {/* Ícones sociais + WhatsApp no mesmo estilo circular minimalista */}
          <div className="mt-5 flex items-center gap-3.5 md:mt-6">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Fazer encomenda pelo WhatsApp"
              title="Encomendar pelo WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
            </a>

            {PLACEHOLDER_SOCIAL_LINKS.map((social) => {
              const SocialIcon = social.Icon
              return (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  onClick={(event) => event.preventDefault()}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <SocialIcon className="h-[18px] w-[18px]" />
                </a>
              )
            })}
          </div>
        </div>

        {/* Lado direito: palco da animação em arco com bolos maiores e clique para encomendar */}
        <div className="relative flex h-[300px] w-full items-center justify-center sm:h-[360px] md:h-full md:w-[56%] lg:w-[57%]">
          {/* Brilho suave pulsante atrás do bolo ativo */}
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle, ${activeBolo.glowColor} 0%, transparent 68%)`,
            }}
            className="animate-cake-halo pointer-events-none absolute h-[280px] w-[280px] rounded-full blur-2xl sm:h-[360px] sm:w-[360px] lg:h-[500px] lg:w-[500px]"
          />

          {BOLOS.map((bolo, index) => {
            const offset = getRelativeOffset(index, activeIndex, total)
            const isActive = offset === 0
            const isNext = offset === 1
            const isPrev = offset === total - 1
            const isClickable = isActive || isNext || isPrev
            const isVisible = isClickable

            const handleClick = () => {
              if (isActive) toggleActiveOrder()
              else if (isNext) goToNext()
              else if (isPrev) goToPrev()
            }

            return (
              <button
                key={bolo.id}
                ref={(el) => {
                  itemRefs.current[index] = el
                }}
                type="button"
                onClick={handleClick}
                tabIndex={isClickable ? 0 : -1}
                aria-hidden={!isVisible}
                aria-expanded={isActive ? isOrderOpen : undefined}
                aria-label={
                  isActive
                    ? `Selecionar ${bolo.nome} para fazer encomenda`
                    : isNext
                      ? `Próximo bolo: ${bolo.nome}`
                      : isPrev
                        ? `Bolo anterior: ${bolo.nome}`
                        : bolo.nome
                }
                className={`group absolute flex items-center justify-center rounded-3xl border-0 bg-transparent p-0 will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  isClickable ? 'cursor-pointer' : 'pointer-events-none'
                }`}
              >
                <div
                  className={`drop-shadow-[0_28px_38px_rgba(0,0,0,0.46)] transition-transform duration-300 ${
                    isActive
                      ? 'animate-cake-float group-hover:scale-[1.04] group-active:scale-[0.98]'
                      : ''
                  }`}
                >
                  <img
                    src={bolo.imagem}
                    alt={bolo.nome}
                    draggable={false}
                    className="max-h-[275px] w-[320px] object-contain select-none sm:max-h-[340px] sm:w-[410px] md:max-h-[60vh] md:w-[430px] lg:max-h-[68vh] lg:w-[540px] xl:max-h-[74vh] xl:w-[630px] 2xl:w-[680px]"
                  />
                </div>
              </button>
            )
          })}

          {/* Opção "Fazer encomenda" que aparece somente ao tocar/clicar no bolo ativo */}
          {isOrderOpen && (
            <div className="animate-order-pop absolute bottom-2 z-30 flex max-w-full items-center gap-2 px-2 sm:bottom-4 md:bottom-14 lg:bottom-16">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-900 shadow-[0_14px_34px_rgba(0,0,0,0.38)] transition-all duration-300 hover:scale-105 hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:gap-2.5 sm:px-6 sm:py-3 sm:text-base"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                <span>Fazer encomenda • {activeBolo.nome}</span>
              </a>

              <button
                type="button"
                onClick={() => setOrderOpenId(null)}
                aria-label="Fechar opção de encomenda"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/70 bg-black/30 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-11 sm:w-11"
              >
                ×
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Rodapé com Termos de Uso e Serviços */}
      <SiteFooter />
    </div>
  )
}
