import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export function Home() {
  return (
    <section id="inicio" className="py-16 sm:py-24">
      <Container className="text-center">
        <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold tracking-wide text-brand uppercase">
          Ambiente pronto
        </span>

        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Loja Fone
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
          Projeto configurado com React, Vite, Tailwind CSS, ESLint e Prettier.
          Pronto para começar a construir os componentes e páginas da loja.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button>Começar a desenvolver</Button>
          <Button variant="secondary">Ver catálogo</Button>
        </div>
      </Container>
    </section>
  )
}
