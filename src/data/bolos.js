import boloMilhoDouradoImg from '@/assets/Bolo de Milho Dourado em Anel.png'
import boloBatataImg from '@/assets/bolo de batata.png'
import boloFofoMilhoImg from '@/assets/bolo fofo de milho.png'
import boloMoleImg from '@/assets/bolo mole.png'

export const WHATSAPP_PHONE = '5585992848542'

// escala = quanto o bolo cresce na tela de pedido ao escolher o tamanho
export const TAMANHOS = [
  { id: 'medio', nome: 'Médio', preco: 35, escala: 1 },
  { id: 'grande', nome: 'Grande', preco: 50, escala: 1.3 },
]

export const BOLOS = [
  {
    id: 'bolo-milho-dourado',
    nome: 'Bolo de Milho Dourado',
    descricao:
      'Feito com milho selecionado e assado no ponto certo, entrega casquinha dourada por fora, miolo macio e úmido por dentro e aquele perfume inconfundível de bolo caseiro saindo do forno.',
    bgGradient: 'radial-gradient(circle at 66% 50%, #E0A224 0%, #754806 100%)',
    glowColor: 'rgba(255, 212, 102, 0.36)',
    imagem: boloMilhoDouradoImg,
  },
  {
    id: 'bolo-mole',
    nome: 'Bolo Mole',
    descricao:
      'Nosso clássico nordestino irresistível: textura cremosa que derrete na boca, sabor suave de leite e cobertura caramelizada dourada. Perfeito para transformar qualquer café em um momento especial.',
    bgGradient: 'radial-gradient(circle at 66% 50%, #8C3B1E 0%, #331007 100%)',
    glowColor: 'rgba(232, 128, 72, 0.34)',
    imagem: boloMoleImg,
  },
  {
    id: 'bolo-fofo-milho',
    nome: 'Bolo Fofo de Milho',
    descricao:
      'Massa leve, aerada e incrivelmente fofinha, preparada artesanalmente todos os dias para levar à sua mesa toda a doçura e a maciez do verdadeiro bolo de milho caseiro.',
    bgGradient: 'radial-gradient(circle at 66% 50%, #E37828 0%, #732609 100%)',
    glowColor: 'rgba(255, 166, 84, 0.36)',
    imagem: boloFofoMilhoImg,
  },
  {
    id: 'bolo-batata',
    nome: 'Bolo de Batata',
    descricao:
      'Preparado com batata selecionada e receita tradicional de família, combina massa úmida, aveludada e dulçor na medida certa — o gostinho acolhedor de casa em cada fatia.',
    bgGradient: 'radial-gradient(circle at 66% 50%, #C68344 0%, #592E10 100%)',
    glowColor: 'rgba(244, 188, 118, 0.34)',
    imagem: boloBatataImg,
  },
]
