export function SiteFooter() {
  return (
    <footer className="relative z-20 w-full px-6 py-4 text-center text-white/80 sm:px-10 md:px-12 lg:px-16 xl:px-20">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 border-t border-white/15 pt-4 text-xs sm:flex-row sm:text-[13px]">
        <p className="text-white/75">
          © {new Date().getFullYear()} Luh Lanche • Bolos Caseiros Artesanais
        </p>

        <nav
          aria-label="Links legais"
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#/termos"
            className="font-medium text-white/85 underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
          >
            Termos de Uso e Serviços
          </a>
          <a
            href="#/encomenda"
            className="font-medium text-white/85 transition-colors hover:text-white"
          >
            Fazer encomenda
          </a>
        </nav>
      </div>
    </footer>
  )
}
