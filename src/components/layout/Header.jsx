import { Container } from '@/components/ui/Container'

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="flex h-16 items-center justify-between">
        <a
          href="/"
          className="text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-brand"
        >
          Loja Fone
        </a>

        <nav aria-label="Navegação principal">
          <ul className="flex items-center gap-6 text-sm font-medium text-slate-600">
            <li>
              <a href="#inicio" className="transition-colors hover:text-brand">
                Início
              </a>
            </li>
            <li>
              <a
                href="#produtos"
                className="transition-colors hover:text-brand"
              >
                Produtos
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  )
}
