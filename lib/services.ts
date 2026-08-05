export type ServiceDef = {
  slug: string;
  num: string;
  nome: string;
  titulo: string;
  lead: string;
  cardDesc: string;
  /** Foto de abertura da página (versão grande, ~1600px). */
  foto: string;
  /** Versão leve (~640px) para os cards de listagem; se ausente, usa `foto`. */
  fotoCard?: string;
  fotoAlt: string;
  feats: { t: string; d: string }[];
  aside: string;
  mats: string[];
  /**
   * Fotos de projetos reais exibidas na galeria da página. `src` é a versão
   * grande (lightbox, ~1600px) e `thumb` a de card (~640px) — as duas geradas
   * a partir do original pelo script de otimização (fica leve no 4G).
   */
  galeria: { src: string; thumb: string; alt: string }[];
};

export const SERVICES: ServiceDef[] = [
  {
    slug: "stands-construidos",
    num: "01",
    nome: "Construídos",
    titulo: "Stands construídos",
    lead: "Soluções criativas e personalizadas, com todo o comprometimento para entregar com garantia e agilidade. Em um mundo cada vez mais conectado, nossos stands se destacam pelo modernismo e sofisticação.",
    cardDesc: "Sob medida em madeira, vidro, ferro e dry wall",
    foto: "/fotos/galeria/construidos-bierbaum-1.jpg",
    fotoCard: "/fotos/galeria/thumbs/construidos-bierbaum-1.jpg",
    fotoAlt: "Stand construído sob medida",
    feats: [
      { t: "Liberdade total de forma", d: "estrutura cenográfica feita do zero para o seu projeto" },
      { t: "Feiras, eventos e cenografia", d: "inclusive projetos para grandes shows" },
      { t: "Projeto 3D aprovado antes", d: "É possivel ver o stand pronto em imagens realistas" },
      { t: "Fabricação própria", d: "controle de prazo e acabamento" },
    ],
    aside: "Para orçar, basta informar: dimensões do stand, elementos necessários (mesas, salas de reunião, depósito), tipo de stand e verba disponível.",
    mats: ["Madeira", "Vidro", "MDF", "Ferro", "Dry wall"],
    galeria: [
      { src: "/fotos/galeria/construidos-fsk.jpg", thumb: "/fotos/galeria/thumbs/construidos-fsk.jpg", alt: "Stand construído FSK com pórticos azuis e talhas em exposição" },
      { src: "/fotos/galeria/construidos-schaeffler.jpg", thumb: "/fotos/galeria/thumbs/construidos-schaeffler.jpg", alt: "Stand construído Schaeffler com letreiro luminoso e ilhas de produto" },
      { src: "/fotos/galeria/construidos-brustolin.jpg", thumb: "/fotos/galeria/thumbs/construidos-brustolin.jpg", alt: "Stand construído Brustolin com testeira suspensa e vitrines refrigeradas" },
      { src: "/fotos/galeria/construidos-bierbaum-1.jpg", thumb: "/fotos/galeria/thumbs/construidos-bierbaum-1.jpg", alt: "Stand construído da cervejaria Bierbaum em madeira e verde" },
      { src: "/fotos/galeria/construidos-integralmedica-1.jpg", thumb: "/fotos/galeria/thumbs/construidos-integralmedica-1.jpg", alt: "Stand construído Integralmedica com treliças e LED" },
      { src: "/fotos/galeria/construidos-bierbaum-2.jpg", thumb: "/fotos/galeria/thumbs/construidos-bierbaum-2.jpg", alt: "Fachada do stand Bierbaum com letras caixa e floreiras" },
      { src: "/fotos/galeria/construidos-integralmedica-2.jpg", thumb: "/fotos/galeria/thumbs/construidos-integralmedica-2.jpg", alt: "Stand Integralmedica com balcão central iluminado" },
      { src: "/fotos/galeria/construidos-sanwey.jpg", thumb: "/fotos/galeria/thumbs/construidos-sanwey.jpg", alt: "Stand construído Sanwey com painéis gráficos e TV central" },
    ],
  },
  {
    slug: "stand-de-octanorm",
    num: "02",
    nome: "Octanorm",
    titulo: "Stands de octanorm",
    lead: "Criado em 1969, o sistema Octanorm revolucionou a indústria de eventos. Perfis de alumínio de 8 lados, travessas, vigas e painéis para projetos leves, rápidos e de fácil montagem — em áreas internas ou externas.",
    cardDesc: "Sistema modular de alumínio, montagem rápida",
    foto: "/fotos/111.jpeg",
    fotoCard: "/fotos/111.jpeg",
    fotoAlt: "Stand octanorm em feira",
    feats: [
      { t: "Montagem rápida e simples", d: "estrutura pronta em horas" },
      { t: "Muito seguro", d: "sistema consagrado em feiras, congressos e eventos esportivos" },
      { t: "Versátil", d: "já foi usado até em laboratórios provisórios de hospitais" },
      { t: "Custo otimizado", d: "módulos padronizados, orçamento fechado" },
    ],
    aside: "Painéis TS (duraplac com revestimento brilhante, geralmente branco) que aceitam vidro, acrílico, PS, madeira pintada e adesivagem com as cores e imagens da sua marca.",
    mats: ["Alumínio", "Painéis TS", "Vidro", "Acrílico", "Adesivagem"],
    galeria: [],
  },
  {
    slug: "stands-mistos",
    num: "03",
    nome: "Mistos",
    titulo: "Stands mistos",
    lead: "Frequentemente usados em feiras comerciais, eventos e exposições para destacar a visão de futuro de uma marca. A base modular Octanorm garante agilidade e custo; a marcenaria entra exatamente onde a marca precisa brilhar.",
    cardDesc: "Octanorm + marcenaria nos pontos de destaque",
    foto: "/fotos/galeria/mistos-beltex.jpg",
    fotoCard: "/fotos/galeria/thumbs/mistos-beltex.jpg",
    fotoAlt: "Stand misto octanorm + marcenaria",
    feats: [
      { t: "O melhor dos dois mundos", d: "modular + sob medida no mesmo stand" },
      { t: "Balcões e testeiras personalizados", d: "pontos de destaque em marcenaria" },
      { t: "Prazo ágil", d: "a base modular reduz o tempo de montagem" },
      { t: "Orçamento equilibrado", d: "investe-se onde o público olha" },
    ],
    aside: "Estruturas de alumínio Octanorm combinadas com placas de MDF, metalon, dry wall e demais materiais disponíveis no mercado.",
    mats: ["Octanorm", "MDF", "Metalon", "Dry wall"],
    galeria: [
      { src: "/fotos/galeria/mistos-bacarin.jpg", thumb: "/fotos/galeria/thumbs/mistos-bacarin.jpg", alt: "Stand misto Grupo Bacarin com vitrines modulares e marcenaria verde" },
      { src: "/fotos/galeria/mistos-beltex.jpg", thumb: "/fotos/galeria/thumbs/mistos-beltex.jpg", alt: "Stand misto Beltex com testeira em marcenaria e vitrines de correias" },
      { src: "/fotos/galeria/mistos-energis8.jpg", thumb: "/fotos/galeria/thumbs/mistos-energis8.jpg", alt: "Stand misto Energis 8 com painel gráfico e balcão laranja" },
    ],
  },
  {
    slug: "stands-camarins",
    num: "04",
    nome: "Camarins e quiosques",
    titulo: "Camarins e quiosques",
    lead: "Mais de 17 anos projetando grandes ideias. O show acontece no palco, mas começa no camarim: estruturas confortáveis e funcionais para artistas e equipes, além de quiosques e cenografia para eventos.",
    cardDesc: "Bastidores de shows, quiosques e cenografia",
    foto: "/fotos/galeria/camarins-bemvindos.jpg",
    fotoCard: "/fotos/galeria/thumbs/camarins-bemvindos.jpg",
    fotoAlt: "Estrutura de evento com painel de boas-vindas e lounge",
    feats: [
      { t: "Atendimento personalizado", d: "entendemos a demanda de cada produção" },
      { t: "Layout pelo rider do artista", d: "climatização e mobiliário completos" },
      { t: "Montagem no cronograma do evento", d: "inclusive madrugada" },
      { t: "Práticas sustentáveis", d: "responsabilidade ambiental nos materiais" },
    ],
    aside: "Também nesta linha: quiosques com design moderno e futurista para ativações de marca, praças de alimentação e áreas de experiência com fluxo intenso de público.",
    mats: ["Camarins", "Quiosques", "Cenografia", "Ativações"],
    galeria: [
      { src: "/fotos/galeria/camarins-credenciamento.jpg", thumb: "/fotos/galeria/thumbs/camarins-credenciamento.jpg", alt: "Balcão de credenciamento do Prêmio Queijos do Paraná" },
      { src: "/fotos/galeria/camarins-bemvindos.jpg", thumb: "/fotos/galeria/thumbs/camarins-bemvindos.jpg", alt: "Painel de boas-vindas com lounge do Prêmio Queijos do Paraná" },
      { src: "/fotos/galeria/camarins-quiosques.jpg", thumb: "/fotos/galeria/thumbs/camarins-quiosques.jpg", alt: "Quiosques de universidades em evento no Paraná" },
    ],
  },
];
