/**
 * Textos e listas editáveis do site.
 * Itens com  [SUBSTITUIR]  aguardam dados reais do cliente —
 * nada aqui inventa tempo de experiência, prêmios ou certificações.
 */
import { images } from './images'
import { videos } from './assets'

export const differentials = [
  {
    icon: 'Gem',
    title: 'Método Hair Slim',
    text: 'Um protocolo próprio de aplicação, pensado para conforto, durabilidade e um resultado que se integra ao seu cabelo.',
  },
  {
    icon: 'Award',
    title: 'Expert em Extensão Capilar',
    text: 'Dedicação total a um único ofício: entender o seu fio e planejar a extensão ideal para ele.',
  },
  {
    icon: 'Sparkles',
    title: 'Fita Invisível',
    text: 'Especialista na técnica de fita invisível — leve, discreta e com acabamento rente ao couro cabeludo.',
  },
  {
    icon: 'Scissors',
    title: 'Confecção Especializada',
    text: 'Peças confeccionadas com cuidado artesanal, de cor, textura e comprimento escolhidos para você.',
  },
]

export const services = [
  {
    slug: 'fita-invisivel',
    number: '01',
    title: 'Fita Invisível',
    short: 'Leveza e discrição com acabamento rente à raiz.',
    description:
      'Técnica de extensão capilar que prioriza a discrição: mechas finas e planas, aplicadas rente à raiz, que acompanham o movimento natural do cabelo e permanecem imperceptíveis ao toque e ao olhar.',
    points: ['Acabamento discreto', 'Sensação de leveza', 'Movimento natural'],
    image: images.fitaInvisivel,
    video: videos.acabamentoFita, // vídeo sobreposto à foto na página Serviços
  },
  {
    slug: 'confeccao',
    number: '02',
    title: 'Confecção de Mega Hair',
    short: 'Peças personalizadas, feitas sob medida.',
    description:
      'Cada peça é confeccionada de forma personalizada — da escolha da cor ao comprimento e ao volume — com acabamento minucioso para um encaixe perfeito com o seu cabelo.',
    points: ['Cor e textura sob medida', 'Acabamento artesanal', 'Volume planejado'],
    image: images.confeccao,
  },
  {
    slug: 'extensao-capilar',
    number: '03',
    title: 'Extensão Capilar',
    short: 'Comprimento, volume e transformação com naturalidade.',
    description:
      'Do ganho de comprimento ao preenchimento de volume, a extensão capilar é planejada a partir de uma avaliação individual para transformar o visual sem perder a identidade e a naturalidade dos seus fios.',
    points: ['Avaliação individual', 'Comprimento e volume', 'Resultado natural'],
    image: images.ondasMel,
  },
  {
    slug: 'cursos',
    number: '04',
    title: 'Cursos de Mega Hair',
    short: 'Capacitação para quem quer atuar com excelência.',
    description:
      'Formação para quem deseja ingressar ou se aperfeiçoar no mercado de extensão capilar, com foco em técnica, precisão, acabamento e na postura profissional que o atendimento premium exige.',
    points: ['Técnica e precisão', 'Prática orientada', 'Visão de mercado'],
    image: images.niltonLiso,
    course: true,
  },
]

export const gallery = [
  { image: images.niltonLiso, label: 'Liso com volume', span: 'tall' },
  { image: images.loiroIluminado, label: 'Loiro iluminado' },
  { image: images.castanhoEscuro, label: 'Castanho profundo' },
  { image: images.heroNilton, label: 'Finalização no estúdio', span: 'tall' },
  { image: images.confeccao, label: 'Confecção própria', span: 'tall' },
  { image: images.depois2, label: 'Volume e comprimento' },
]

export const transformations = [
  { before: images.antes1, after: images.depois1, caption: 'Comprimento com movimento natural' },
  { before: images.antes2, after: images.depois2, caption: 'Volume, comprimento e iluminação' },
]

// [SUBSTITUIR] Preencha com dados reais. Enquanto estiver "—", o número
// aparece como espaço reservado na página Sobre.
export const aboutStats = [
  { value: '—', label: 'Anos de experiência' },
  { value: '—', label: 'Clientes atendidas' },
  { value: '—', label: 'Alunos formados' },
]

// [SUBSTITUIR] Certificações / premiações reais. Deixe vazio para ocultar.
export const credentials = []

export const methodSteps = [
  { title: 'Avaliação', text: 'Análise do seu fio, do couro cabeludo e do resultado que você deseja.' },
  { title: 'Planejamento', text: 'Definição de técnica, cor, comprimento e volume ideais para você.' },
  { title: 'Aplicação', text: 'Execução precisa, com o método exclusivo e atenção a cada detalhe.' },
  { title: 'Acompanhamento', text: 'Orientações de cuidado e manutenção para preservar o resultado.' },
]

// [SUBSTITUIR] Confirme o conteúdo programático real dos cursos.
export const courseTopics = [
  'Fundamentos da extensão capilar',
  'Técnica de fita invisível',
  'Preparação e confecção de peças',
  'Acabamento e naturalidade',
  'Manutenção e remoção segura',
  'Atendimento e posicionamento premium',
]

// ---------- Página Sobre ----------
// [SUBSTITUIR] Ajuste a história com fatos reais da trajetória do Nilton.
export const about = {
  intro:
    'Nilton é especialista em extensão capilar e dedica seu trabalho a um objetivo claro: entregar comprimento e volume com um resultado tão natural que pareça ter nascido com você.',
  story: [
    'Sua trajetória foi construída dentro do universo do Mega Hair, com foco absoluto em técnica. Ao longo do caminho, Nilton desenvolveu um método próprio de aplicação, que une precisão, conforto e acabamento invisível.',
    'Hoje, além de atender clientes em seu estúdio em Fortaleza, ele também confecciona as próprias peças e compartilha seu conhecimento em cursos para profissionais que querem elevar o padrão do seu trabalho.',
  ],
  // [SUBSTITUIR] Frase de assinatura — confirme com o Nilton.
  quote: 'Uma boa extensão não se percebe. Ela só se sente — na confiança de quem a usa.',
  commitments: [
    { title: 'Qualidade', text: 'Materiais selecionados e processos cuidadosos em cada etapa, da confecção à aplicação.' },
    { title: 'Naturalidade', text: 'Cor, textura, caimento e volume pensados para integrar a extensão ao seu cabelo.' },
    { title: 'Personalização', text: 'Nenhum atendimento é igual: o plano nasce da sua história, do seu fio e do seu estilo.' },
  ],
  marketDifferentials: [
    'Método de aplicação exclusivo, desenvolvido pelo próprio Nilton',
    'Especialização dedicada à técnica de fita invisível',
    'Confecção própria de peças, com controle total do acabamento',
    'Atendimento individual, do diagnóstico à manutenção',
    'Experiência que também forma novos profissionais',
  ],
}
