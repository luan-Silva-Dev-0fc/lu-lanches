import { Container } from '@/components/ui/Container'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 bg-white py-6">
      <Container className="flex flex-col items-center justify-between gap-2 text-sm text-slate-500 sm:flex-row">
        <p>© {currentYear} Loja Fone. Todos os direitos reservados.</p>
        <p>React + Vite + Tailwind CSS</p>
      </Container>
    </footer>
  )
}
