# Luh Lanche — Bolos Caseiros Artesanais

Site interativo da **Luh Lanche** para vitrine de bolos caseiros e agendamento de encomendas via WhatsApp, com transições de cor sincronizadas a cada sabor, fluxo de encomenda em 4 etapas e página de Termos de Uso e Serviços.

---

## Funcionalidades

- **Vitrine animada em arco:** exibição dos 4 sabores (**Bolo de Milho Dourado**, **Bolo Mole**, **Bolo Fofo de Milho** e **Bolo de Batata**) com degradê radial dinâmico nas cores de cada bolo.
- **Fluxo de encomenda em 4 telas (`#/encomenda`):**
  1. **Data:** calendário personalizado com a identidade da Luh Lanche (antecedência mínima de 1 dia).
  2. **Bolo:** carrossel animado com sinalização visual para seleção pelas fotinhas.
  3. **Tamanho:** escolha entre **Médio (R$ 35,00)** e **Grande (R$ 50,00)** com prévia em escala animada.
  4. **Confirmação:** aviso de encomenda, resumo e envio direto para o WhatsApp.
- **Termos de Uso e Serviços (`#/termos`):** página dedicada com regras de encomenda, conservação e reembolso baseadas no Código de Defesa do Consumidor e no Código Civil.
- **Responsividade:** layout adaptado para celular, tablet e desktop.

---

## Tecnologias utilizadas

| Tecnologia       | Versão        | Uso no projeto                                                                                         |
| ---------------- | ------------- | ------------------------------------------------------------------------------------------------------ |
| **React**        | `19.3`        | Interface baseada em componentes funcionais e Hooks (`useState`, `useEffect`, `useRef`, `useCallback`) |
| **Vite**         | `8.4`         | Servidor de desenvolvimento (HMR), bundler e alias `@/` para `src/`                                    |
| **Tailwind CSS** | `4.3`         | Estilização utilitária responsiva via `@tailwindcss/vite`                                              |
| **Anime.js**     | `5.1`         | Animações de carrossel em arco, rotação, escala elástica e reposicionamento (`animate`, `set`)         |
| **Google Fonts** | `Great Vibes` | Tipografia cursiva utilizada no cabeçalho do calendário personalizado                                  |
| **SVG Vetorial** | —             | Logo da Luh Lanche extraída do PDF original e ícones sociais (WhatsApp, Instagram e Facebook)          |
| **ESLint**       | `10.17`       | Análise estática de código com regras para React Hooks e Vite Refresh                                  |
| **Prettier**     | `3.10`        | Formatação automática com `prettier-plugin-tailwindcss`                                                |

---

## Animações utilizadas

### Anime.js v5 (`src/hooks/useCarouselAnimation.js` e `src/pages/Pedido.jsx`)

- **Carrossel em arco com profundidade (`950ms`):** interpola `translateX`, `translateY`, `scale`, `rotate`, `opacity` e `filter: blur()`. O bolo ativo entra com easing elástico `outBack(1.35)` e rotação `outBack(1.2)`; os bolos adjacentes ficam desfocados nas pontas do arco (`±15deg`) e os itens fora de tela são reposicionados instantaneamente com `set()` para evitar cruzamento pela tela.
- **Escala de tamanho do bolo (`900ms`):** na etapa de escolha de tamanho, alternar entre **Médio (`1×`)** e **Grande (`1,3×`)** aplica `scale` com `outBack(2.4)` combinado a um balanço suave em `rotate` (`inOutSine`).

### CSS Keyframes e Transições (`src/index.css` e `src/components/CakeBackground.jsx`)

- **Cross-fade de fundo (`800ms ease-in-out`):** transição suave em camadas dos degradês radiais conforme a cor do bolo ativo.
- **`cakeFloat` (`3,6s`):** flutuação contínua com leve inclinação e respiração no bolo em destaque.
- **`cakeHaloPulse` (`3,6s`):** pulsação suave do brilho radial atrás do bolo ativo.
- **`fadeSlideIn` (`540ms`):** entrada suave com deslocamento vertical para textos e troca de etapas.
- **`orderPopIn` / `starPop` (`420ms–460ms`):** entrada elástica para o botão de encomenda no bolo, selo de confirmação e dia selecionado no calendário.
- **`signalRing`, `pointerBounce` e `thumbPulse`:** conjunto de animações da sinalização **"Selecione o bolo"** (anel pulsante, seta apontando para baixo e pulso nas fotinhas).
- **Acessibilidade:** suporte a `@media (prefers-reduced-motion: reduce)` desativando loops contínuos.

---

## Como executar localmente

```bash
git clone https://github.com/luan-Silva-Dev-0fc/lu-lanches.git
cd lu-lanches
npm install
npm run dev
```

### Scripts

- `npm run dev` — inicia o servidor local com Vite
- `npm run build` — gera o build de produção em `dist/`
- `npm run preview` — pré-visualiza o build de produção
- `npm run lint` — executa o ESLint
- `npm run format` — formata o código com Prettier
