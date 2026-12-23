export function toInputDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function parseInputDate(value) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function addDaysFromToday(days) {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return toInputDate(date)
}

// Data mínima aceita: amanhã (pelo menos 1 dia de antecedência)
export function getMinDate() {
  return addDaysFromToday(1)
}

// Limite do calendário: 90 dias à frente
export function getMaxDate() {
  return addDaysFromToday(90)
}

export function formatLongDate(value) {
  return parseInputDate(value).toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}
