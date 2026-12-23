import { useCallback, useEffect, useRef, useState } from 'react'
import { animate } from 'animejs'
import { BrandLogo } from '@/components/BrandLogo'
import { CakeBackground } from '@/components/CakeBackground'
import { CalendarioEncomenda } from '@/components/CalendarioEncomenda'
import { WhatsAppIcon } from '@/components/icons/ShowcaseIcons'
import { BOLOS, TAMANHOS, WHATSAPP_PHONE } from '@/data/bolos'
import { useCarouselAnimation } from '@/hooks/useCarouselAnimation'
import { useViewportTier } from '@/hooks/useViewportTier'
import { PEDIDO_TIER_METRICS, getRelativeOffset } from '@/utils/carousel'
import { formatLongDate, getMaxDate, getMinDate } from '@/utils/dates'
import { formatCurrency } from '@/utils/formatCurrency'

const AUTOPLAY_INTERVAL_MS = 3200
const SIZE_ANIMATION_MS = 900

function CakeSizeIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <ellipse cx="12" cy="9" rx="9" ry="4.5" />
      <ellipse cx="12" cy="9" rx="3" ry="1.4" />
      <path d="M3 9v6c0 2.5 4 4.5 9 4.5s9-2 9-4.5V9" />
    </svg>
  )
}

function NextArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

// Etapa 2: somente escolher o bolo (animação em arco + sinalização "Selecione o bolo" + fotinhas + Próximo)
function StepSelecionarBolo({
  slide,
  selectedId,
  viewportTier,
  onSelectBolo,
  onBack,
  onNext,
}) {
  const total = BOLOS.length
  const itemRefs = useRef([])
  const activeIndex = slide.active
  const activeBolo = BOLOS[activeIndex]
  const selectedBolo = BOLOS.find((bolo) => bolo.id === selectedId) ?? null

  useCarouselAnimation({
    itemRefs,
    total,
    activeIndex,
    direction: slide.direction,
    viewportTier,
    tierMetrics: PEDIDO_TIER_METRICS,
  })

  const showSelectCakeSignal = !selectedBolo

  return (
    <div className="animate-fade-slide mx-auto flex w-full max-w-3xl flex-col items-center">
      {/* Palco animado dos bolos */}
      <div className="relative flex h-[280px] w-full items-center justify-center sm:h-[360px] lg:h-[44vh] lg:min-h-[320px]">
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle, ${activeBolo.glowColor} 0%, transparent 68%)`,
          }}
          className="animate-cake-halo pointer-events-none absolute h-[250px] w-[250px] rounded-full blur-2xl sm:h-[330px] sm:w-[330px] lg:h-[400px] lg:w-[400px]"
        />

        {BOLOS.map((bolo, index) => {
          const offset = getRelativeOffset(index, activeIndex, total)
          const isActive = offset === 0
          const isVisible = isActive || offset === 1 || offset === total - 1

          return (
            <button
              key={bolo.id}
              ref={(el) => {
                itemRefs.current[index] = el
              }}
              type="button"
              onClick={() => onSelectBolo(index)}
              tabIndex={isVisible ? 0 : -1}
              aria-hidden={!isVisible}
              aria-label={`Escolher ${bolo.nome}`}
              className={`group absolute flex items-center justify-center rounded-3xl border-0 bg-transparent p-0 will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                isVisible ? 'cursor-pointer' : 'pointer-events-none'
              }`}
            >
              <div
                className={`drop-shadow-[0_28px_38px_rgba(0,0,0,0.46)] ${
                  isActive ? 'animate-cake-float' : ''
                }`}
              >
                <img
                  src={bolo.imagem}
                  alt={bolo.nome}
                  draggable={false}
                  className="max-h-[230px] w-[260px] object-contain select-none sm:max-h-[300px] sm:w-[340px] lg:max-h-[36vh] lg:w-[380px] xl:w-[430px]"
                />
              </div>
            </button>
          )
        })}
      </div>

      {/* Sinalização animada "Selecione o bolo" apontando para as fotinhas */}
      <div className="relative z-30 mt-2 flex min-h-14 flex-col items-center justify-center">
        {showSelectCakeSignal ? (
          <div
            role="status"
            aria-live="polite"
            className="animate-order-pop flex flex-col items-center gap-1.5"
          >
            <div className="animate-signal-ring inline-flex items-center gap-2 rounded-full border border-white bg-white px-5 py-2 text-sm font-bold text-neutral-900 shadow-[0_12px_28px_rgba(0,0,0,0.35)]">
              <span>Selecione o bolo</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4 text-[#FB6B4B]"
              >
                <path d="M12 5v14M6 13l6 6 6-6" />
              </svg>
            </div>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="animate-pointer-bounce h-6 w-6 text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </div>
        ) : (
          <p
            key={selectedBolo.id}
            className="animate-fade-slide inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/25 px-5 py-2 text-center text-sm font-semibold backdrop-blur-sm sm:text-base"
          >
            <span>Bolo selecionado: {selectedBolo.nome}</span>
          </p>
        )}
      </div>

      {/* Fotinhas dos 4 bolos */}
      <div className="relative z-30 mt-3 w-full">
        <h2 className="sr-only">Selecione o bolo</h2>
        <div
          role="radiogroup"
          aria-label="Selecione o bolo"
          className="grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {BOLOS.map((bolo, index) => {
            const isSelected = bolo.id === selectedId
            const isCurrent = index === activeIndex

            return (
              <button
                key={bolo.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectBolo(index)}
                style={
                  showSelectCakeSignal
                    ? { animationDelay: `${index * 160}ms` }
                    : undefined
                }
                className={`relative flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border px-2 pt-2.5 pb-2.5 text-center backdrop-blur-sm transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isSelected
                    ? 'scale-[1.04] border-white bg-white/25 shadow-[0_12px_28px_rgba(0,0,0,0.3)]'
                    : showSelectCakeSignal
                      ? 'animate-thumb-pulse border-white/75 bg-white/15 hover:scale-[1.03] hover:bg-white/25'
                      : isCurrent
                        ? 'border-white/55 bg-black/20'
                        : 'border-white/20 bg-black/20 hover:border-white/50 hover:bg-white/10'
                }`}
              >
                <img
                  src={bolo.imagem}
                  alt=""
                  draggable={false}
                  className="h-14 w-full object-contain select-none sm:h-16"
                />
                <span className="text-[11px] leading-tight font-semibold sm:text-xs">
                  {bolo.nome}
                </span>

                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="animate-order-pop absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-white text-neutral-900 shadow-md"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5"
                    >
                      <path d="m5 12 5 5 9-10" />
                    </svg>
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Navegação Voltar / Próximo */}
      <div className="relative z-30 mt-6 flex w-full max-w-md items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer rounded-full border border-white/60 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-white hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Voltar
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={!selectedBolo}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/90 bg-white px-6 py-3.5 text-sm font-bold text-neutral-900 shadow-[0_14px_34px_rgba(0,0,0,0.32)] transition-all duration-300 hover:scale-[1.02] hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:border-white/30 disabled:bg-white/10 disabled:text-white/70 disabled:shadow-none disabled:hover:scale-100 sm:text-base"
        >
          {selectedBolo ? 'Próximo' : 'Selecione o bolo'}
          {selectedBolo && <NextArrowIcon />}
        </button>
      </div>
    </div>
  )
}

// Etapa 3: somente escolher e ver o tamanho do bolo (Médio R$ 35 / Grande R$ 50) com animação elástica
function StepEscolherTamanho({
  bolo,
  tamanhoId,
  onSelectTamanho,
  onBack,
  onNext,
}) {
  const sizeRef = useRef(null)
  const isFirstRenderRef = useRef(true)
  const tamanho = TAMANHOS.find((item) => item.id === tamanhoId)

  useEffect(() => {
    const element = sizeRef.current
    if (!element) return undefined

    const isInstant = isFirstRenderRef.current
    isFirstRenderRef.current = false

    const animations = [
      animate(element, {
        scale: {
          to: tamanho.escala,
          ease: 'outBack(2.4)',
        },
        duration: isInstant ? 0 : SIZE_ANIMATION_MS,
        ease: 'outExpo',
      }),
    ]

    if (!isInstant) {
      animations.push(
        animate(element, {
          rotate: [
            { to: -5, duration: 130 },
            { to: 4, duration: 150 },
            { to: -2, duration: 150 },
            { to: 0, duration: 170 },
          ],
          ease: 'inOutSine',
        }),
      )
    }

    return () => {
      animations.forEach((instance) => instance.pause())
    }
  }, [tamanho.escala])

  return (
    <div className="animate-fade-slide mx-auto flex w-full max-w-xl flex-col items-center text-center">
      <p className="text-[11px] font-semibold tracking-[0.22em] text-white/75 uppercase sm:text-xs">
        {bolo.nome}
      </p>
      <h1 className="mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl">
        Escolha o tamanho do bolo
      </h1>

      {/* Palco exclusivo para visualizar o bolo crescendo entre Médio e Grande */}
      <div className="relative mt-2 flex h-[260px] w-full items-center justify-center sm:h-[320px]">
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle, ${bolo.glowColor} 0%, transparent 68%)`,
          }}
          className="animate-cake-halo pointer-events-none absolute h-[240px] w-[240px] rounded-full blur-2xl sm:h-[320px] sm:w-[320px]"
        />

        <div ref={sizeRef} className="relative z-10 will-change-transform">
          <img
            src={bolo.imagem}
            alt={bolo.nome}
            draggable={false}
            className="animate-cake-float max-h-[190px] w-[230px] object-contain drop-shadow-[0_28px_38px_rgba(0,0,0,0.46)] select-none sm:max-h-[230px] sm:w-[290px]"
          />
        </div>
      </div>

      {/* Cartões Médio e Grande */}
      <div
        role="radiogroup"
        aria-label="Tamanho do bolo"
        className="mt-2 grid w-full max-w-md grid-cols-2 gap-3.5"
      >
        {TAMANHOS.map((item) => {
          const isSelected = item.id === tamanhoId
          const isLarge = item.id === 'grande'

          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectTamanho(item.id)}
              className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border px-4 py-5 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isSelected
                  ? 'scale-[1.04] border-white bg-white text-neutral-900 shadow-[0_14px_32px_rgba(0,0,0,0.32)]'
                  : 'border-white/30 bg-black/20 text-white backdrop-blur-sm hover:bg-white/10'
              }`}
            >
              <span className="flex h-12 items-end">
                <CakeSizeIcon className={isLarge ? 'h-12 w-12' : 'h-8 w-8'} />
              </span>
              <span className="text-base font-semibold">{item.nome}</span>
              <span className="text-2xl font-bold tracking-tight">
                {formatCurrency(item.preco)}
              </span>
            </button>
          )
        })}
      </div>

      {/* Navegação Voltar / Próximo */}
      <div className="mt-6 flex w-full max-w-md items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer rounded-full border border-white/60 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-white hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Voltar
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/90 bg-white px-6 py-3.5 text-sm font-bold text-neutral-900 shadow-[0_14px_34px_rgba(0,0,0,0.32)] transition-all duration-300 hover:scale-[1.02] hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-base"
        >
          Próximo
          <NextArrowIcon />
        </button>
      </div>
    </div>
  )
}

export function PedidoPage() {
  const total = BOLOS.length
  const [slide, setSlide] = useState({ active: 0, previous: 0, direction: 1 })
  const [selectedId, setSelectedId] = useState(null)
  const [tamanhoId, setTamanhoId] = useState(TAMANHOS[0].id)
  const [minDate] = useState(getMinDate)
  const [maxDate] = useState(getMaxDate)
  const [data, setData] = useState('')
  const [step, setStep] = useState('data')
  const viewportTier = useViewportTier()

  const activeIndex = slide.active
  const selectedBolo = BOLOS.find((bolo) => bolo.id === selectedId) ?? null
  const tamanho = TAMANHOS.find((item) => item.id === tamanhoId)

  const goToStep = useCallback((nextStep) => {
    setStep(nextStep)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // Escolhe o bolo: a animação para exatamente nele
  const selectBolo = useCallback(
    (index) => {
      setSelectedId(BOLOS[index].id)
      setSlide((current) => {
        if (index === current.active) return current
        const forwardSteps = (index - current.active + total) % total
        return {
          active: index,
          previous: current.active,
          direction: forwardSteps <= total / 2 ? 1 : -1,
        }
      })
    },
    [total],
  )

  // Enquanto nenhum bolo foi escolhido, a animação continua girando
  useEffect(() => {
    if (selectedId) return undefined

    const intervalId = setInterval(() => {
      setSlide((current) => ({
        active: (current.active + 1) % total,
        previous: current.active,
        direction: 1,
      }))
    }, AUTOPLAY_INTERVAL_MS)

    return () => clearInterval(intervalId)
  }, [activeIndex, selectedId, total])

  // Setas do teclado escolhem o bolo na etapa 2
  useEffect(() => {
    if (step !== 'bolo') return undefined

    function handleKeyDown(event) {
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        selectBolo((activeIndex + 1) % total)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        selectBolo((activeIndex - 1 + total) % total)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, selectBolo, step, total])

  const isDataValid = data !== '' && data >= minDate

  const whatsappHref =
    selectedBolo && isDataValid
      ? `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
          `Olá! Gostaria de um ${selectedBolo.nome} ${tamanho.nome.toLowerCase()} (${formatCurrency(tamanho.preco)}) para ${formatLongDate(data)}.`,
        )}`
      : null

  return (
    <div className="relative flex min-h-dvh w-full flex-col overflow-x-clip text-white">
      <CakeBackground
        activeIndex={activeIndex}
        previousIndex={slide.previous}
      />

      {/* Cabeçalho: logo + voltar */}
      <header className="relative z-40 flex w-full flex-col items-center gap-3 px-6 pt-3 sm:px-10 md:flex-row md:items-start md:justify-between md:px-8 md:pt-5 xl:px-10">
        <a href="#/" aria-label="Luh Lanche — voltar ao início">
          <BrandLogo />
        </a>

        <a
          href="#/"
          className="inline-flex items-center gap-2 rounded-full border border-white/70 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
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
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          Voltar ao início
        </a>
      </header>

      {/* Conteúdo principal: uma etapa de cada vez */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 pt-6 pb-14 sm:px-10">
        {step === 'data' && (
          <div className="animate-fade-slide w-full max-w-lg">
            <h1 className="sr-only">Fazer encomenda — Escolha a data</h1>
            <CalendarioEncomenda
              value={data}
              minDate={minDate}
              maxDate={maxDate}
              onSelect={setData}
              onNext={() => isDataValid && goToStep('bolo')}
            />
          </div>
        )}

        {step === 'bolo' && (
          <div className="w-full">
            <h1 className="sr-only">Fazer encomenda — Selecione o bolo</h1>
            <StepSelecionarBolo
              slide={slide}
              selectedId={selectedId}
              viewportTier={viewportTier}
              onSelectBolo={selectBolo}
              onBack={() => goToStep('data')}
              onNext={() => selectedBolo && goToStep('tamanho')}
            />
          </div>
        )}

        {step === 'tamanho' && selectedBolo && (
          <div className="w-full">
            <StepEscolherTamanho
              bolo={selectedBolo}
              tamanhoId={tamanhoId}
              onSelectTamanho={setTamanhoId}
              onBack={() => goToStep('bolo')}
              onNext={() => goToStep('enviar')}
            />
          </div>
        )}

        {step === 'enviar' && selectedBolo && (
          <div className="animate-fade-slide w-full max-w-lg">
            <div className="text-center">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-white/75 uppercase sm:text-xs">
                Último passo
              </p>
              <h1 className="mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl">
                Confirmar encomenda
              </h1>
            </div>

            {/* Miniatura flutuante do bolo escolhido */}
            <div className="mt-5 flex justify-center">
              <img
                src={selectedBolo.imagem}
                alt={selectedBolo.nome}
                draggable={false}
                className="animate-cake-float h-36 w-auto object-contain drop-shadow-[0_22px_30px_rgba(0,0,0,0.45)] select-none sm:h-44"
              />
            </div>

            {/* Aviso curto de encomenda em cima */}
            <div
              role="note"
              className="mt-4 flex gap-3 rounded-2xl border border-amber-200/60 bg-white/15 p-3.5 text-left shadow-[0_10px_26px_rgba(0,0,0,0.2)] backdrop-blur-sm sm:p-4"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-200"
              >
                <rect x="3" y="4.5" width="18" height="16.5" rx="3" />
                <path d="M3 10h18M8 2.5v4M16 2.5v4" />
              </svg>
              <p className="text-xs leading-relaxed text-white/95 sm:text-sm">
                <strong className="font-semibold text-white">
                  Trabalhamos sob encomenda!
                </strong>{' '}
                Peça com 1 a 2 dias de antecedência. Não fazemos entrega
                imediata e a data está sujeita à disponibilidade.
              </p>
            </div>

            {/* Resumo e valor embaixo */}
            <dl className="mt-4 rounded-2xl border border-white/20 bg-black/25 p-5 backdrop-blur-sm">
              <div className="flex items-start justify-between gap-4 text-sm sm:text-base">
                <dt className="text-white/70">Bolo</dt>
                <dd className="text-right font-semibold">
                  {selectedBolo.nome}
                </dd>
              </div>
              <div className="mt-2.5 flex items-start justify-between gap-4 text-sm sm:text-base">
                <dt className="text-white/70">Tamanho</dt>
                <dd className="text-right font-semibold">{tamanho.nome}</dd>
              </div>
              <div className="mt-2.5 flex items-start justify-between gap-4 text-sm sm:text-base">
                <dt className="text-white/70">Data</dt>
                <dd className="text-right font-semibold first-letter:uppercase">
                  {formatLongDate(data)}
                </dd>
              </div>
              <div className="mt-3.5 flex items-end justify-between gap-4 border-t border-white/15 pt-3.5">
                <dt className="text-sm text-white/70 sm:text-base">Total</dt>
                <dd className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {formatCurrency(tamanho.preco)}
                </dd>
              </div>
            </dl>

            {/* Botão final de enviar encomenda */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/90 bg-white px-6 py-4 text-base font-bold text-neutral-900 shadow-[0_14px_34px_rgba(0,0,0,0.34)] transition-all duration-300 hover:scale-[1.02] hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Enviar encomenda pelo WhatsApp
            </a>

            <p className="mt-3 text-center text-xs text-white/75">
              Ao finalizar, você concorda com nossos{' '}
              <a
                href="#/termos"
                className="font-semibold text-white underline decoration-white/50 underline-offset-2 hover:decoration-white"
              >
                Termos de Uso e Serviços
              </a>
              .
            </p>

            <button
              type="button"
              onClick={() => goToStep('tamanho')}
              className="mt-3 w-full cursor-pointer rounded-full border border-white/45 px-5 py-2.5 text-sm font-medium text-white/90 transition-all duration-200 hover:bg-white/15 hover:text-white"
            >
              Voltar para tamanho
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
