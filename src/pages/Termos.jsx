import { BrandLogo } from '@/components/BrandLogo'

const SECOES_TERMOS = [
  {
    numero: '1',
    titulo: 'Natureza do serviço e encomendas agendadas',
    baseLegal:
      'Arts. 6º, III e 31 do Código de Defesa do Consumidor (Lei nº 8.078/1990)',
    itens: [
      'A Luh Lanche produz bolos caseiros artesanais, alimentos perecíveis preparados exclusivamente sob encomenda, não oferecendo pronta entrega ou envio imediato.',
      'Todas as encomendas devem ser agendadas com antecedência mínima de 1 (um) dia — sendo recomendados 2 (dois) dias — e ficam sujeitas à confirmação de disponibilidade de agenda via WhatsApp.',
      'Os sabores, tamanhos (Médio e Grande) e valores são informados de maneira clara e prévia antes da confirmação da encomenda, em cumprimento ao dever legal de informação.',
    ],
  },
  {
    numero: '2',
    titulo: 'Cancelamentos, reagendamentos e produtos sob encomenda',
    baseLegal:
      'Art. 4º, III do CDC (Lei nº 8.078/1990) e Arts. 422 e 884 do Código Civil (Lei nº 10.406/2002)',
    itens: [
      'O cliente pode solicitar o cancelamento ou reagendamento antes da compra dos ingredientes e do início do preparo, mediante aviso prévio pelo WhatsApp.',
      'Por se tratar de alimento artesanal perecível produzido sob encomenda especificamente para o cliente, não se aplica devolução por mero arrependimento após o início do preparo ou após a entrega, visto que o produto não pode ser restituído em seu estado original para revenda, preservando o equilíbrio contratual e a boa-fé objetiva.',
      'Em caso de desistência imotivada após o início da produção, eventuais valores correspondentes aos insumos e custos já empregados poderão ser retidos de forma proporcional, evitando prejuízo injustificado ao fornecedor.',
    ],
  },
  {
    numero: '3',
    titulo: 'Conferência no recebimento e conservação do bolo',
    baseLegal:
      'Art. 12, § 3º, III e Art. 14, § 3º, II do CDC (Lei nº 8.078/1990)',
    itens: [
      'O cliente (ou pessoa autorizada a receber) deve conferir o bolo no ato da entrega ou retirada, verificando sabor, tamanho e integridade visual.',
      'Após o recebimento, a guarda, o transporte subsequente e o armazenamento adequado (em local fresco, protegido do calor excessivo ou refrigerado conforme o sabor) passam a ser de responsabilidade exclusiva do consumidor.',
      'Nos termos do Art. 12, § 3º, III do CDC, o fornecedor não se responsabiliza por alterações de textura, aparência ou qualidade decorrentes de mau armazenamento, exposição ao calor, manuseio ou transporte inadequado após a entrega.',
    ],
  },
  {
    numero: '4',
    titulo: 'Política de reembolso e proteção contra abuso após consumo',
    baseLegal:
      'Arts. 4º, III e 18 do CDC (Lei nº 8.078/1990) • Arts. 187, 422 e 884 do Código Civil (Lei nº 10.406/2002)',
    itens: [
      'Não há direito a reembolso, estorno ou substituição quando o bolo já foi consumido (totalmente ou em sua maior parte) sem comprovação de vício real de qualidade. Consumir o alimento e posteriormente exigir o valor de volta sem defeito comprovado contraria a boa-fé objetiva (Art. 422 do Código Civil e Art. 4º, III do CDC), caracteriza abuso de direito (Art. 187 do Código Civil) e enriquecimento sem causa (Art. 884 do Código Civil).',
      'Eventual reclamação por vício real de fabricação ou qualidade (Art. 18 do CDC) deve ser comunicada imediatamente no mesmo dia do recebimento pelo WhatsApp oficial, acompanhada de fotos ou vídeos nítidos e com a preservação do produto (ou de sua maior parte intacta) para análise objetiva.',
      'Constatado vício real atribuível à produção, a Luh Lanche garantirá ao consumidor a solução prevista no Art. 18, § 1º do CDC, podendo realizar a substituição do produto, o abatimento proporcional do preço ou a restituição do valor correspondente à parte comprovadamente imprópria.',
      'Para produtos não duráveis (alimentos), o prazo legal previsto no Art. 26, I do CDC observa a natureza perecível e o prazo de validade natural do alimento artesanal.',
    ],
  },
  {
    numero: '5',
    titulo: 'Boa-fé, pagamentos e prevenção a fraudes',
    baseLegal:
      'Art. 422 do Código Civil (Lei nº 10.406/2002) • Art. 171 do Código Penal (Decreto-Lei nº 2.848/1940)',
    itens: [
      'A relação entre a Luh Lanche e seus clientes é regida pela transparência, respeito mútuo e boa-fé.',
      'A confirmação de pagamentos via Pix ou transferência depende da efetiva compensação bancária. O envio de comprovantes adulterados ou declarações fraudulentas visando obter vantagem indevida sujeita o infrator às medidas cíveis e penais cabíveis previstas em lei (incluindo o Art. 171 do Código Penal).',
    ],
  },
]

export function TermosPage() {
  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back()
    } else {
      window.location.hash = '#/'
    }
  }

  return (
    <div className="relative min-h-dvh w-full overflow-x-clip bg-[radial-gradient(circle_at_65%_20%,#8C3B1E_0%,#331007_100%)] text-white">
      {/* Cabeçalho */}
      <header className="relative z-40 flex w-full flex-col items-center gap-3 px-6 pt-3 sm:px-10 md:flex-row md:items-start md:justify-between md:px-8 md:pt-5 xl:px-10">
        <a href="#/" aria-label="Luh Lanche — voltar ao início">
          <BrandLogo />
        </a>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/70 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
            Voltar
          </button>

          <a
            href="#/encomenda"
            className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white px-4 py-2 text-sm font-semibold text-neutral-900 transition-all duration-300 hover:scale-105 hover:bg-white/95"
          >
            Fazer encomenda
          </a>
        </div>
      </header>

      <article className="mx-auto w-full max-w-4xl px-6 pt-8 pb-16 sm:px-10 md:pt-10 md:pb-20">
        <div className="text-center md:text-left">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-amber-200/90 uppercase sm:text-xs">
            Transparência e Direitos
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Termos de Uso e Serviços
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
            Ao utilizar o site da <strong>Luh Lanche</strong> e realizar uma
            encomenda, você declara estar ciente e de acordo com as condições
            abaixo, elaboradas em conformidade com a legislação brasileira
            vigente (Código de Defesa do Consumidor e Código Civil).
          </p>
        </div>

        <div className="mt-8 space-y-5">
          {SECOES_TERMOS.map((secao) => (
            <section
              key={secao.numero}
              className="rounded-3xl border border-white/15 bg-black/25 p-5 shadow-[0_14px_32px_rgba(0,0,0,0.22)] backdrop-blur-sm sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                  {secao.numero}. {secao.titulo}
                </h2>
              </div>

              <p className="mt-2 inline-block rounded-full border border-amber-200/35 bg-amber-200/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-amber-100 sm:text-xs">
                Base legal: {secao.baseLegal}
              </p>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-white/90 sm:text-[15px]">
                {secao.itens.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFB992]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Quadro resumo de artigos citados */}
        <section className="mt-7 rounded-3xl border border-amber-200/35 bg-white/10 p-5 backdrop-blur-sm sm:p-6">
          <h2 className="text-base font-bold text-white sm:text-lg">
            Referências legais citadas (Legislação Brasileira)
          </h2>
          <ul className="mt-3 grid grid-cols-1 gap-2 text-xs leading-relaxed text-white/85 sm:grid-cols-2 sm:text-[13px]">
            <li>
              <strong>Lei nº 8.078/1990 (CDC):</strong> Arts. 4º (III), 6º
              (III), 12 (§ 3º, III), 14 (§ 3º, II), 18, 26 (I) e 31.
            </li>
            <li>
              <strong>Lei nº 10.406/2002 (Código Civil):</strong> Arts. 187
              (abuso de direito), 422 (boa-fé objetiva) e 884 (vedação ao
              enriquecimento sem causa).
            </li>
            <li className="sm:col-span-2">
              <strong>Decreto-Lei nº 2.848/1940 (Código Penal):</strong> Art.
              171 (prevenção a fraudes e obtenção de vantagem ilícita).
            </li>
          </ul>
          <p className="mt-3 text-[11px] text-white/65">
            Documento informativo elaborado conforme as normas vigentes no
            Brasil. Última atualização: dezembro de 2026 — Luh Lanche.
          </p>
        </section>
      </article>
    </div>
  )
}
