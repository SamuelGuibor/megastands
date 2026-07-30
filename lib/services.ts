export type ServiceDef = {
  slug: string;
  num: string;
  nome: string;
  titulo: string;
  lead: string;
  cardDesc: string;
  foto: string;
  fotoAlt: string;
  feats: { t: string; d: string }[];
  aside: string;
  mats: string[];
};

export const SERVICES: ServiceDef[] = [
  {
    slug: "stands-construidos",
    num: "01",
    nome: "Construídos",
    titulo: "Stands construídos",
    lead: "Soluções criativas e personalizadas, com todo o comprometimento para entregar com garantia e agilidade. Em um mundo cada vez mais conectado, nossos stands se destacam pelo modernismo e sofisticação.",
    cardDesc: "Sob medida em madeira, vidro, ferro e dry wall",
    foto: "/fotos/construido.jpg",
    fotoAlt: "Stand construído sob medida",
    feats: [
      { t: "Liberdade total de forma", d: "estrutura cenográfica feita do zero para o seu projeto" },
      { t: "Feiras, eventos e cenografia", d: "inclusive projetos para grandes shows" },
      { t: "Projeto 3D aprovado antes", d: "você vê o stand pronto em imagens realistas" },
      { t: "Fabricação própria", d: "controle de prazo e acabamento" },
    ],
    aside: "Para orçar, basta informar: dimensões do stand, elementos necessários (mesas, salas de reunião, depósito), tipo de stand e verba disponível.",
    mats: ["Madeira", "Vidro", "MDF", "Ferro", "Dry wall"],
  },
  {
    slug: "stand-de-octanorm",
    num: "02",
    nome: "Octanorm",
    titulo: "Stands de octanorm",
    lead: "Criado em 1969, o sistema Octanorm revolucionou a indústria de eventos. Perfis de alumínio de 8 lados, travessas, vigas e painéis para projetos leves, rápidos e de fácil montagem — em áreas internas ou externas.",
    cardDesc: "Sistema modular de alumínio, montagem rápida",
    foto: "/fotos/foto1.jpg",
    fotoAlt: "Stand octanorm em feira",
    feats: [
      { t: "Montagem rápida e simples", d: "estrutura pronta em horas" },
      { t: "Muito seguro", d: "sistema consagrado em feiras, congressos e eventos esportivos" },
      { t: "Versátil", d: "já foi usado até em laboratórios provisórios de hospitais" },
      { t: "Custo otimizado", d: "módulos padronizados, orçamento fechado" },
    ],
    aside: "Painéis TS (duraplac com revestimento brilhante, geralmente branco) que aceitam vidro, acrílico, PS, madeira pintada e adesivagem com as cores e imagens da sua marca.",
    mats: ["Alumínio", "Painéis TS", "Vidro", "Acrílico", "Adesivagem"],
  },
  {
    slug: "stands-mistos",
    num: "03",
    nome: "Mistos",
    titulo: "Stands mistos",
    lead: "Frequentemente usados em feiras comerciais, eventos e exposições para destacar a visão de futuro de uma marca. A base modular Octanorm garante agilidade e custo; a marcenaria entra exatamente onde a marca precisa brilhar.",
    cardDesc: "Octanorm + marcenaria nos pontos de destaque",
    foto: "/fotos/misto.jpg",
    fotoAlt: "Stand misto octanorm + marcenaria",
    feats: [
      { t: "O melhor dos dois mundos", d: "modular + sob medida no mesmo stand" },
      { t: "Balcões e testeiras personalizados", d: "pontos de destaque em marcenaria" },
      { t: "Prazo ágil", d: "a base modular reduz o tempo de montagem" },
      { t: "Orçamento equilibrado", d: "investe-se onde o público olha" },
    ],
    aside: "Estruturas de alumínio Octanorm combinadas com placas de MDF, metalon, dry wall e demais materiais disponíveis no mercado.",
    mats: ["Octanorm", "MDF", "Metalon", "Dry wall"],
  },
  {
    slug: "stands-camarins",
    num: "04",
    nome: "Camarins",
    titulo: "Camarins & projetos especiais",
    lead: "Mais de 17 anos projetando grandes ideias. O show acontece no palco, mas começa no camarim: estruturas confortáveis e funcionais para artistas e equipes, além de quiosques e cenografia para eventos.",
    cardDesc: "Bastidores de shows, quiosques e cenografia",
    foto: "/fotos/quiosque.jpg",
    fotoAlt: "Quiosque para eventos e shows",
    feats: [
      { t: "Atendimento personalizado", d: "entendemos a demanda de cada produção" },
      { t: "Layout pelo rider do artista", d: "climatização e mobiliário completos" },
      { t: "Montagem no cronograma do evento", d: "inclusive madrugada" },
      { t: "Práticas sustentáveis", d: "responsabilidade ambiental nos materiais" },
    ],
    aside: "Também nesta linha: quiosques com design moderno e futurista para ativações de marca, praças de alimentação e áreas de experiência com fluxo intenso de público.",
    mats: ["Camarins", "Quiosques", "Cenografia", "Ativações"],
  },
];
