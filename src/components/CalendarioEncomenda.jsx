import { useState } from 'react'
import luhLancheLogo from '@/assets/luh-lanche-logo.svg'
import { formatLongDate, parseInputDate, toInputDate } from '@/utils/dates'

const WEEKDAYS = [
  { short: 'Dom', full: 'Domingo' },
  { short: 'Seg', full: 'Segunda' },
  { short: 'Ter', full: 'Terça' },
  { short: 'Qua', full: 'Quarta' },
  { short: 'Qui', full: 'Quinta' },
  { short: 'Sex', full: 'Sexta' },
  { short: 'Sáb', full: 'Sábado' },
]

function getMonthLabel(year, month) {
  const label = new Date(year, month, 1).toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  })
  return label.charAt(0).toUpperCase() + label.slice(1)
}

function ChevronIcon({ direction }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
    >
      <path d={direction === 'left' ? 'm15 6-6 6 6 6' : 'm9 6 6 6-6 6'} />
    </svg>
  )
}

// Calendário personalizado e amplo da Luh Lanche: a pessoa toca no dia e aperta "Próximo"
export function CalendarioEncomenda({
  value,
  minDate,
  maxDate,
  onSelect,
  onNext,
}) {
  const min = parseInputDate(minDate)
  const max = parseInputDate(maxDate)
  const initial = value ? parseInputDate(value) : min

  const [view, setView] = useState({
    year: initial.getFullYear(),
    month: initial.getMonth(),
  })

  const viewIndex = view.year * 12 + view.month
  const canGoPrev = viewIndex > min.getFullYear() * 12 + min.getMonth()
  const canGoNext = viewIndex < max.getFullYear() * 12 + max.getMonth()

  const changeMonth = (delta) => {
    setView((current) => {
      const next = new Date(current.year, current.month + delta, 1)
      return { year: next.getFullYear(), month: next.getMonth() }
    })
  }

  const firstWeekday = new Date(view.year, view.month, 1).getDay()
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate()
  const recommendedDate = toInputDate(
    new Date(min.getFullYear(), min.getMonth(), min.getDate() + 1),
  )

  const cells = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ]

  return (
    <section
      aria-label="Calendário da encomenda"
      className="relative overflow-hidden rounded-[2rem] bg-[#FFFDF9] text-neutral-800 shadow-[0_24px_60px_rgba(0,0,0,0.38)] ring-2 ring-[#FFB992]/60"
    >
      {/* Topo personalizado com a identidade Luh Lanche */}
      <div className="relative bg-gradient-to-b from-[#FFF1E6] via-[#FFF8F2] to-[#FFFDF9] px-5 pt-6 pb-4 text-center sm:px-8 sm:pt-7 sm:pb-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 left-1/2 h-28 w-56 -translate-x-1/2 rounded-full bg-[#FFB992]/35 blur-2xl"
        />

        <img
          src={luhLancheLogo}
          alt="Luh Lanche"
          draggable={false}
          className="relative mx-auto h-14 w-auto select-none sm:h-16"
        />
        <p className="relative -mt-1 font-script text-[24px] leading-tight text-[#FB6B4B] sm:text-[28px]">
          Escolha o dia da sua encomenda
        </p>
        <p className="relative mt-1 text-xs font-medium text-neutral-500 sm:text-[13px]">
          Bolos sob encomenda • mínimo de 1 dia de antecedência
        </p>
      </div>

      <div className="px-4 pt-2 pb-6 sm:px-7 sm:pb-7">
        {/* Navegação do mês */}
        <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#FFF4EC] px-2.5 py-2">
          <button
            type="button"
            onClick={() => changeMonth(-1)}
            disabled={!canGoPrev}
            aria-label="Mês anterior"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#FB6B4B] shadow-xs ring-1 ring-[#FB6B4B]/20 transition-all duration-200 hover:bg-[#FB6B4B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB6B4B] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#FB6B4B]"
          >
            <ChevronIcon direction="left" />
          </button>

          <p
            key={`${view.year}-${view.month}`}
            aria-live="polite"
            className="animate-fade-slide text-base font-bold tracking-tight text-neutral-800 sm:text-lg"
          >
            {getMonthLabel(view.year, view.month)}
          </p>

          <button
            type="button"
            onClick={() => changeMonth(1)}
            disabled={!canGoNext}
            aria-label="Próximo mês"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#FB6B4B] shadow-xs ring-1 ring-[#FB6B4B]/20 transition-all duration-200 hover:bg-[#FB6B4B] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB6B4B] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#FB6B4B]"
          >
            <ChevronIcon direction="right" />
          </button>
        </div>

        {/* Dias da semana */}
        <div className="mt-4 grid grid-cols-7 gap-1.5 text-center">
          {WEEKDAYS.map((weekday) => (
            <span
              key={weekday.full}
              title={weekday.full}
              className="py-1 text-[11px] font-bold tracking-wider text-[#FB6B4B] uppercase sm:text-xs"
            >
              {weekday.short}
            </span>
          ))}
        </div>

        {/* Dias do mês — botões amplos e fáceis de tocar no celular */}
        <div className="mt-1.5 grid grid-cols-7 gap-1.5 sm:gap-2">
          {cells.map((day, index) => {
            if (day === null) return <span key={`blank-${index}`} />

            const dateValue = toInputDate(new Date(view.year, view.month, day))
            const isDisabled = dateValue < minDate || dateValue > maxDate
            const isSelected = dateValue === value
            const isRecommended = dateValue === recommendedDate

            return (
              <button
                key={dateValue}
                type="button"
                disabled={isDisabled}
                aria-pressed={isSelected}
                aria-label={formatLongDate(dateValue)}
                onClick={() => onSelect(dateValue)}
                className={`relative flex h-12 w-full items-center justify-center rounded-2xl text-base font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FB6B4B] sm:h-13 sm:text-[17px] ${
                  isSelected
                    ? 'animate-star-pop scale-105 cursor-pointer bg-[#FB6B4B] text-white shadow-[0_10px_20px_rgba(251,107,75,0.48)]'
                    : isDisabled
                      ? 'cursor-not-allowed text-neutral-300'
                      : 'cursor-pointer bg-[#FFF8F3] text-neutral-800 hover:bg-[#FB6B4B]/15 hover:text-[#E55839]'
                }`}
              >
                {day}
                {isRecommended && !isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1.5 h-1.5 w-1.5 rounded-full bg-[#FB6B4B]"
                  />
                )}
              </button>
            )
          })}
        </div>

        <p className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-500">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[#FB6B4B]"
          />
          Recomendamos encomendar com 2 dias de antecedência
        </p>

        {/* Dia escolhido + Botão Próximo */}
        <div className="mt-4 border-t border-[#FB6B4B]/20 pt-4 text-center">
          <p className="min-h-6 text-sm font-bold text-neutral-800 first-letter:uppercase sm:text-base">
            {value ? formatLongDate(value) : 'Toque em um dia acima'}
          </p>

          <button
            type="button"
            onClick={onNext}
            disabled={!value}
            className="mt-3.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FB6B4B] px-6 py-3.5 text-base font-bold text-white shadow-[0_14px_28px_rgba(251,107,75,0.45)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#E55839] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FB6B4B] disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400 disabled:shadow-none disabled:hover:scale-100"
          >
            Próximo
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
