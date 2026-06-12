// =====================================================
// TRAMADO — ESTRUTURA DE DADOS
// =====================================================
// Para adicionar imagens reais às obras/artistas/movimentos:
// 1. Encontre o item pelo slug (ex: 'cenas-do-cais-do-sertao')
// 2. Cole a URL no campo "imagem" (ou "foto" para artistas)
// 3. Preencha "credito" com a fonte (ex: "Foto: Acervo X / Domínio Público")
// 4. Atualize "licenca": 'dominio-publico' | 'cc-by' | 'licenciada' | 'aguarda-cessao'
//
// NUNCA use imagens geradas por IA. O Tramado opera sob política
// curatorial: imagens reais ou placeholders honestos.
// =====================================================

export interface Obra {
  slug: string;
  titulo: string;
  autor: string;
  autorSlug: string;
  ano: number;
  categoria: 'escultura' | 'xilogravura' | 'musica' | 'pintura' | 'manuscritos' | 'patrimonio-imaterial';
  estadoConservacao: 'bem-documentada' | 'fragmentaria' | 'so-noticia';
  patrimonio: boolean;
  idOriginal: string;
  imagem: string;
  credito: string;
  licenca: 'dominio-publico' | 'cc-by' | 'licenciada' | 'aguarda-cessao';
  dimensoes?: string;
  tecnica?: string;
  narrador?: string;
  sinopse?: string;
  movimento?: string;
  localizacao?: string;
  publicacao?: string;
}

export interface Artista {
  slug: string;
  nome: string;
  datas: string;
  cidade: string;
  linguagem: string;
  vivo: boolean;
  patrimonio: boolean;
  badge: 'GRAVURISTA' | 'PIONEIRO' | 'ICONOGRAFISTA' | 'PATRIMÔNIO VIVO' | 'INOVADOR' | 'DESIGNER' | 'EXPRESSIONISTA' | 'MESTRE';
  bio: string;
  foto: string;
  credito: string;
  licenca: 'dominio-publico' | 'cc-by' | 'licenciada' | 'aguarda-cessao';
  periodoAtividade?: string;
  espacoFisicoAberto: boolean;
  localVisita?: string;
  horarioVisita?: string;
  contatoVisita?: string;
  influencias: string[];
  influenciados: string[];
  timeline: { year: number; description: string }[];
}

export interface Movimento {
  slug: string;
  nome: string;
  periodo: string;
  origem: string;
  manifesto: string;
  corDestaque: 'barro' | 'esmalte' | 'fogo' | 'mangue' | 'tinta';
  contextualizacao: string;
  estatisticas: {
    obras: number;
    artistas: number;
    lacunas: number;
  };
  imagemHero: string;
  credito: string;
  licenca: 'dominio-publico' | 'cc-by' | 'licenciada' | 'aguarda-cessao';
  categoria: string;
  conexoes: string[];
  timeline: { year: number; title: string; description: string }[];
}

export const obras: Record<string, Obra> = {
  'cenas-do-cais-do-sertao': {
    slug: 'cenas-do-cais-do-sertao',
    titulo: 'Cenas do Cais do Sertão',
    autor: 'Mestre Vitalino Neto',
    autorSlug: 'mestre-vitalino',
    ano: 1974,
    categoria: 'escultura',
    estadoConservacao: 'bem-documentada',
    patrimonio: false,
    idOriginal: '087-ARCH-PE-2024-001',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '34cm x 22cm x 18cm',
    tecnica: 'Barro Cozido Pigmentado',
    narrador: 'Dr. Lucas Siqueira',
    publicacao: 'Curadoria 2024 (Registro Territorial)',
    sinopse: 'Representação tridimensional detalhada do cotidiano do porto fluvial e das lavadeiras do cinto do Agreste pernambucano. Executada com barro de jazida tradicional de Caruaru e corantes orgânicos.',
    movimento: 'mestre-vitalino',
    localizacao: 'Museu do Barro de Caruaru'
  },
  'composicao-nordestina': {
    slug: 'composicao-nordestina',
    titulo: 'Composição Nordestina',
    autor: 'J. Borges',
    autorSlug: 'j-borges',
    ano: 1968,
    categoria: 'xilogravura',
    estadoConservacao: 'bem-documentada',
    patrimonio: false,
    idOriginal: '142-ARCH-PE-2024-002',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '45cm x 30cm',
    tecnica: 'Xilogravura sobre Papel Jornal',
    narrador: 'Aline Santiago',
    publicacao: 'Coleção Particular Bezerros',
    sinopse: 'Folheto emblemático ilustrando a união entre os mitos rurais e a flora nativa do Agreste. Caracterizado por cortes fortes na matriz de madeira umburana que geram contraste dramático entre preto e beige natural.',
    movimento: 'armorial',
    localizacao: 'Ateliê J. Borges (Bezerros - PE)'
  },
  'abertura-do-caos': {
    slug: 'abertura-do-caos',
    titulo: 'Abertura do Caos',
    autor: 'Chico Science e Nação Zumbi',
    autorSlug: 'chico-science',
    ano: 1994,
    categoria: 'musica',
    estadoConservacao: 'bem-documentada',
    patrimonio: true,
    idOriginal: '003-ARCH-PE-2024-009',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '31cm x 31cm (LP Encarte)',
    tecnica: 'Offset sobre Papel Couché',
    narrador: 'Fred Zero Quatro',
    publicacao: 'Recife Rock Archive',
    sinopse: 'O manifesto visual impresso no encarte original do álbum Da Lama Ao Caos, apresentando caranguejos sobrepostos a diagramas de satélites e parabólicas. Um exemplar histórico do sincretismo ciborgue-mangue.',
    movimento: 'manguebeat',
    localizacao: 'Acervo Memorial Chico Science'
  },
  'vento-da-direita': {
    slug: 'vento-da-direita',
    titulo: 'Vento da Direita',
    autor: 'Gilvan Samico',
    autorSlug: 'gilvan-samico',
    ano: 1978,
    categoria: 'xilogravura',
    estadoConservacao: 'fragmentaria',
    patrimonio: false,
    idOriginal: '052-ARCH-PE-2024-004',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '62cm x 46cm',
    tecnica: 'Xilogravura em Cores',
    narrador: 'Mariana Samico',
    publicacao: 'Galeria Olinda',
    sinopse: 'Uma gravura monumental que narra a profecia medieval da criação do mundo através do sopro celeste, adaptada à mística nordestina. A precisão milimétrica de Samico resulta em uma das placas mais simbólicas do Movimento Armorial.',
    movimento: 'armorial',
    localizacao: 'Localização Desconhecida (Lacuna de Catalogação)'
  },
  'guia-da-madrugada': {
    slug: 'guia-da-madrugada',
    titulo: 'Guia da Madrugada (Estudo)',
    autor: 'Francisco Brennand',
    autorSlug: 'francisco-brennand',
    ano: 1961,
    categoria: 'escultura',
    estadoConservacao: 'bem-documentada',
    patrimonio: false,
    idOriginal: '221-ARCH-PE-2024-008',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '120cm x 40cm x 30cm',
    tecnica: 'Cerâmica Vitrificada e Ferro',
    narrador: 'Bento Brennand',
    publicacao: 'Oficina Brennand',
    sinopse: 'Sentinela antropomórfica de cerâmica crua misturada com óxidos metálicos, inspirada na arqueologia egípcia e nas formas animais do sertão. Um estudo preliminar para as colunas do Parque das Esculturas no Recife Antigo.',
    movimento: 'armorial',
    localizacao: 'Oficina de Cerâmica Francisco Brennand'
  },
  'retrato-de-caroso-dias': {
    slug: 'retrato-de-caroso-dias',
    titulo: 'Retrato de Caroso Dias',
    autor: 'Lula Cardoso Ayres',
    autorSlug: 'lula-cardoso-ayres',
    ano: 1942,
    categoria: 'pintura',
    estadoConservacao: 'bem-documentada',
    patrimonio: false,
    idOriginal: '012-ARCH-PE-2024-012',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '92cm x 73cm',
    tecnica: 'Óleo sobre Tela',
    narrador: 'Juliana Ayres',
    publicacao: 'MASP / Acervo Estadual',
    sinopse: 'Retrato etnográfico expressivo que funde a pose clássica ocidental às características raciais e fisionômicas do trabalhador rural da cana-de-açúcar de Pernambuco. Cores térreas profundas e traço severo.',
    movimento: 'modernismo',
    localizacao: 'Museu Do Estado de Pernambuco (Recife)'
  },
  'os-naufragos': {
    slug: 'os-naufragos',
    titulo: 'Os Náufragos',
    autor: 'Vicente do Rego Monteiro',
    autorSlug: 'vicente-do-rego-monteiro',
    ano: 1930,
    categoria: 'pintura',
    estadoConservacao: 'bem-documentada',
    patrimonio: false,
    idOriginal: '041-ARCH-PE-2024-015',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '80cm x 100cm',
    tecnica: 'Óleo sobre Tela',
    narrador: 'Prof. Henrique Régis',
    publicacao: 'Coleção Airton Queiroz',
    sinopse: 'Pintura moderna monumental com contornos escultóricos arredondados que lembram relevos de templos indígenas ou estelas funerárias. A paleta de cores simula terracota fria e cinza metálico, típica do cubismo personalíssimo do autor.',
    movimento: 'modernismo',
    localizacao: 'Pinacoteca do Estado de São Paulo'
  },
  'cenas-do-cais-olinda': {
    slug: 'cenas-do-cais-olinda',
    titulo: 'Cais do Recife e Pontes',
    autor: 'Telles Júnior',
    autorSlug: 'telles-junior',
    ano: 1912,
    categoria: 'pintura',
    estadoConservacao: 'so-noticia',
    patrimonio: false,
    idOriginal: '001-ARCH-PE-2024-001',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '110cm x 150cm',
    tecnica: 'Óleo sobre Madeira',
    narrador: 'Pesquisador Raul Mendes',
    publicacao: 'Prefeitura do Recife',
    sinopse: 'Pintura de paisagem retratando o porto comercial do Recife antes da grande reforma higienista de 1913. Apresenta o casario colonial, o rio Capibaribe pleno de barcaças de açúcar e luz crepuscular úmida.',
    movimento: 'modernismo',
    localizacao: 'Localização incerta após incêndio municipal'
  },
  'cangaceiros-modernos': {
    slug: 'cangaceiros-modernos',
    titulo: 'Cangaceiros Modernos',
    autor: 'Abelardo da Hora',
    autorSlug: 'abelardo-da-hora',
    ano: 1958,
    categoria: 'escultura',
    estadoConservacao: 'bem-documentada',
    patrimonio: false,
    idOriginal: '090-ARCH-PE-2024-008',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '185cm de altura',
    tecnica: 'Bronze Fundido',
    narrador: 'Abelardo Filho',
    publicacao: 'Acervo Público Municipal',
    sinopse: 'Grupo escultórico expressionista de cangaceiros famélicos em posição de guarda. Linhas angulares cortantes transmitem o desespero social e a firmeza da resistência popular do cangaço.',
    movimento: 'modernismo',
    localizacao: 'Praça das Esculturas de Recife'
  },
  'cardume-da-areia': {
    slug: 'cardume-da-areia',
    titulo: 'Cardume da Areia',
    autor: 'Gilvan Samico',
    autorSlug: 'gilvan-samico',
    ano: 1965,
    categoria: 'xilogravura',
    estadoConservacao: 'bem-documentada',
    patrimonio: false,
    idOriginal: '052-ARCH-PE-2024-001',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '33cm x 50cm',
    tecnica: 'Xilogravura',
    narrador: 'Roberto Samico',
    publicacao: 'MAMAM',
    sinopse: 'Um dos primeiros grandes entalhes da série geométrica mística de Samico, onde os peixes e a areia tornam-se padrões rítmicos sagrados flutuando no espaço vazio do papel artesanal.',
    movimento: 'armorial',
    localizacao: 'Museu de Arte Moderna Aloísio Magalhães'
  },
  'procissao-das-almas': {
    slug: 'procissao-das-almas',
    titulo: 'Procissão das Almas',
    autor: 'Mestre Gilberto',
    autorSlug: 'mestre-gilberto',
    ano: 1982,
    categoria: 'xilogravura',
    estadoConservacao: 'bem-documentada',
    patrimonio: false,
    idOriginal: '099-ARCH-PE-2024-002',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '30cm x 40cm',
    tecnica: 'Xilogravura Tradicional',
    narrador: 'Gilberto Filho',
    publicacao: 'Memorial Mestre Gilberto',
    sinopse: 'Visão espectral e satírica da clássica lenda rural da procissão fantasma que pune curiosos noturnos. Entalhado em madeira de angico com cortes rápidos de goiva redonda.',
    movimento: 'armorial',
    localizacao: 'Memorial Gilberto (Olinda PE)'
  },
  'o-sol-de-maio': {
    slug: 'o-sol-de-maio',
    titulo: 'O Sol de Maio',
    autor: 'Mestre Gilberto',
    autorSlug: 'mestre-gilberto',
    ano: 1974,
    categoria: 'xilogravura',
    estadoConservacao: 'bem-documentada',
    patrimonio: false,
    idOriginal: '099-ARCH-PE-2024-001',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '25cm x 35cm',
    tecnica: 'Xilogravura',
    narrador: 'Gilberto Filho',
    publicacao: 'Memorial Mestre Gilberto',
    sinopse: 'Uma representação astronômica da seca extrema, com o sol transformado em entidade de múltiplos braços chamejantes entalhados em contra-fibra rústica.',
    movimento: 'armorial',
    localizacao: 'Memorial Gilberto (Olinda PE)'
  },
  'rio-doce': {
    slug: 'rio-doce',
    titulo: 'Rio Doce',
    autor: 'Mestre Gilberto',
    autorSlug: 'mestre-gilberto',
    ano: 1990,
    categoria: 'xilogravura',
    estadoConservacao: 'bem-documentada',
    patrimonio: false,
    idOriginal: '099-ARCH-PE-2024-003',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '32cm x 44cm',
    tecnica: 'Xilogravura',
    narrador: 'Profa. Marta Lira',
    publicacao: 'Coleção UFPE',
    sinopse: 'Representação bucólica do manguezal de Rio Doce em Olinda, destacando o trançado de raízes e os caranguejos em repouso no lodo.',
    movimento: 'armorial',
    localizacao: 'Pinacoteca da UFPE'
  },
  'matriz-de-angico': {
    slug: 'matriz-de-angico',
    titulo: 'Matriz de Angico',
    autor: 'Mestre Gilberto',
    autorSlug: 'mestre-gilberto',
    ano: 1995,
    categoria: 'escultura',
    estadoConservacao: 'bem-documentada',
    patrimonio: false,
    idOriginal: '099-ARCH-PE-2024-004',
    imagem: '',
    credito: '',
    licenca: 'aguarda-cessao',
    dimensoes: '40cm x 30cm (Placa)',
    tecnica: 'Tábua de Angico Esculpida',
    narrador: 'Mário Lins',
    publicacao: 'Oficina de Olinda',
    sinopse: 'Matriz original de entalho profundo, preservada sem tintura para exposição visual do processo físico de desbaste mecânico da madeira de angico-vermelho.',
    movimento: 'armorial',
    localizacao: 'Memorial Gilberto (Olinda PE)'
  }
};

export const artistas: Record<string, Artista> = {
  'mestre-gilberto': {
    slug: 'mestre-gilberto',
    nome: 'Mestre Gilberto',
    datas: '1934 — 2012',
    cidade: 'Recife, PE',
    linguagem: 'Xilogravura',
    vivo: false,
    patrimonio: true,
    badge: 'PATRIMÔNIO VIVO',
    bio: 'Mestre Gilberto foi um dos maiores expoentes da gravura popular nordestina. Sua obra é caracterizada pela força narrativa e pelo traço rudimentar que eleva o cotidiano do sertão ao status de mito. Iniciou seu trabalho nas feiras de Caruaru, ilustrando cordéis que circulavam por todo o país. Com cortes vigorosos na madeira, sua arte retratou a realeza do sertanejo e as assombrações festivas pernambucanas. Seus trabalhos encontram-se hoje nos principais acervos de arte naïf do mundo.',
    foto: '',
    credito: '',
    licenca: 'aguarda-cessao',
    periodoAtividade: '1952 — 2010',
    espacoFisicoAberto: true,
    localVisita: 'Memorial Gilberto — Rua do Amparo, 123, Olinda, PE',
    horarioVisita: 'Terça a Sábado, das 09:00 às 17:00',
    contatoVisita: 'visitas@memorialgilberto.org.br',
    influencias: ['Mestre Noza', 'J. Borges', 'Cordel Clássico'],
    influenciados: ['Dila', 'Oficina de Olinda'],
    timeline: [
      { year: 1952, description: 'Produz sua primeira matriz de madeira for the folheto "A Chegada de Lampião no Inferno".' },
      { year: 1968, description: 'Participa da sua primeira exposição internacional em Paris, levando a xilogravura para o mundo.' },
      { year: 1975, description: 'Fundação da Oficina de Gravura em Olinda, onde formou mais de cinquenta novos aprendizes.' },
      { year: 1989, description: 'Recebe o título de Patrimônio Vivo de Pernambuco pelo Conselho Estadual de Cultura.' },
      { year: 2005, description: 'Lançamento da sua biografia definitiva "O Entalhador do Sol", escrita por pesquisadores da UFPE.' }
    ]
  },
  'aloisio-magalhaes': {
    slug: 'aloisio-magalhaes',
    nome: 'Aloísio Magalhães',
    datas: '1927 — 1982',
    cidade: 'Recife, PE',
    linguagem: 'Design Gráfico e Pintura',
    vivo: false,
    patrimonio: false,
    badge: 'PIONEIRO',
    bio: 'Um dos maiores nomes do design nacional, foi responsável pela criação do padrão visual das cédulas do cruzeiro na década de 1970, o icônico símbolo do IV Centenário do Rio de Janeiro e do metrô de São Paulo. Fundador da ESDI, integrou de forma brilhante o rigor metodológico internacional de Ulm com a mística colorida das festas populares e cartazes de Pernambuco.',
    foto: '',
    credito: '',
    licenca: 'aguarda-cessao',
    espacoFisicoAberto: false,
    influencias: ['Modernismo Europeu', 'Cultura Canavieira', 'Ateliê Coletivo'],
    influenciados: ['Designers Brasileiros', 'Identidades Estaduais'],
    timeline: [
      { year: 1953, description: 'Cria o Gráfico Amador ao lado de intelectuais de Recife para publicações artesanais elegantes.' },
      { year: 1960, description: 'Expõe telas abstrato-concreta nos Estados Unidos e se aproxima do design corporativo.' },
      { year: 1963, description: 'Funda a Escola de Desenho Industrial (ESDI) no Rio de Janeiro, pioneira no ensino de design.' },
      { year: 1967, description: 'Vence o concurso nacional de criação da identidade da moeda Cruzeiro do Banco Central.' },
      { year: 1980, description: 'Secretário de Cultura do MEC, lidera o projeto de preservação do patrimônio histórico brasileiro.' }
    ]
  },
  'gilvan-samico': {
    slug: 'gilvan-samico',
    nome: 'Gilvan Samico',
    datas: '1928 — 2013',
    cidade: 'Recife, PE',
    linguagem: 'Xilogravura',
    vivo: false,
    patrimonio: false,
    badge: 'MESTRE',
    bio: 'Gilvan Samico foi pintor e desenhista, amplamente celebrado como o mestre supremo da xilogravura armorial. Sua técnica é de precisão microscópica, onde animals míticos, constelações e crônicas bíblicas ganham um traço de simetria geométrica profunda e elegante.',
    foto: '',
    credito: '',
    licenca: 'aguarda-cessao',
    espacoFisicoAberto: true,
    localVisita: 'Ateliê Samico — Olinda, PE',
    influencias: ['Lívio Abramo', 'Ariano Suassuna', 'Mitos Indígenas'],
    influenciados: ['Xilógrafos Contemporâneos', 'Design Editorial'],
    timeline: [
      { year: 1957, description: 'Ganha prêmio de viagem à Europa no Salão Nacional de Arte Moderna.' },
      { year: 1970, description: 'Adere oficialmente ao Movimento Armorial convidado por Suassuna.' }
    ]
  },
  'francisco-brennand': {
    slug: 'francisco-brennand',
    nome: 'Francisco Brennand',
    datas: '1927 — 2019',
    cidade: 'Recife, PE',
    linguagem: 'Cerâmica e Escultura',
    vivo: false,
    patrimonio: false,
    badge: 'ICONOGRAFISTA',
    bio: 'Brennand transformou uma antiga fábrica de telhas da família na várzea paulista do Capibaribe em um monumental templo-oficina de cerâmica. Suas figuras mitológicas, falos sagrados, totens e murais formam uma iconografia mística inigualável que adorna praças e parques por todo o estado.',
    foto: '',
    credito: '',
    licenca: 'aguarda-cessao',
    espacoFisicoAberto: true,
    localVisita: 'Oficina Francisco Brennand — Várzea, Recife, PE',
    influencias: ['Picasso', 'Arqueologia Pré-Colombiana', 'Misticismo Afro-Brasileiro'],
    influenciados: ['Ceramistas do Nordeste', 'Urbanismo de Recife'],
    timeline: [
      { year: 1948, description: 'Viaja a Paris para estudar sob as correntes de vanguarda cubista e cerâmica utilitária.' },
      { year: 1971, description: 'Inicia a lendária Oficina Cerâmica Francisco Brennand sobre as ruínas da olaria paterna.' }
    ]
  },
  'lia-de-itamaraca': {
    slug: 'lia-de-itamaraca',
    nome: 'Lia de Itamaracá',
    datas: '1944 — ativa',
    cidade: 'Itamaracá, PE',
    linguagem: 'Ciranda e Canto',
    vivo: true,
    patrimonio: true,
    badge: 'PATRIMÔNIO VIVO',
    bio: 'Maria Elizabeth de Souza, a Lia de Itamaracá, é a voz viva do mar e das areias de Pernambuco. Símbolo maior da ciranda brasileira, dedicou sua vida a entoar cantigas que movem rodas nas praias e palcos mundiais, perpetuando o patrimônio oral das comunidades caiçaras.',
    foto: '',
    credito: '',
    licenca: 'aguarda-cessao',
    espacoFisicoAberto: true,
    localVisita: 'Centro Cultural Estrela de Lia — Ilha de Itamaracá, PE',
    influencias: ['Mar e Pescadores', 'Pastoril Alagoano'],
    influenciados: ['Nova MPB', 'Manguebeat'],
    timeline: [
      { year: 1963, description: 'Começa a puxar as primeiras cirandas na areia da praia de Jaguaribe.' },
      { year: 1977, description: 'Lança o célebre álbum "A Rainha da Ciranda" que a projeta nacionalmente.' },
      { year: 2005, description: 'É declarada Patrimônio Vivo de Pernambuco pelo conselho cultural estadual.' }
    ]
  },
  'chico-science': {
    slug: 'chico-science',
    nome: 'Chico Science',
    datas: '1966 — 1997',
    cidade: 'Recife, PE',
    linguagem: 'Música e Performance',
    vivo: false,
    patrimonio: false,
    badge: 'INOVADOR',
    bio: 'Chico Science liderou uma das mais importantes revoluções culturais e estéticas do Brasil contemporâneo. Ao misturar tambores de maracatu com guitarras de rock pesado, funk, hip-hop e teorias eletrônicas, revitalizou a antena artística de Recife acoplando o circuito do mangue à grande rede global de sons.',
    foto: '',
    credito: '',
    licenca: 'aguarda-cessao',
    espacoFisicoAberto: true,
    localVisita: 'Memorial Chico Science — Pátio de São Pedro, Recife, PE',
    influencias: ['Josué de Castro', 'Public Enemy', 'Jorge Ben', 'Mestre Salustiano'],
    influenciados: ['Nação Zumbi', 'Cordel do Fogo Encantado', 'Design Contemporâneo'],
    timeline: [
      { year: 1991, description: 'Une os grupos Loustal e Lamento Negro para fundar a Nação Zumbi.' },
      { year: 1992, description: 'Redige o manifesto "Caranguejos com Cérebro" junto com Fred Zero Quatro.' },
      { year: 1994, description: 'Lança o histórico álbum "Da Lama ao Caos", marco dourado da música popular brasileira.' }
    ]
  },
  'abelardo-da-hora': {
    slug: 'abelardo-da-hora',
    nome: 'Abelardo da Hora',
    datas: '1924 — 2014',
    cidade: 'Recife, PE',
    linguagem: 'Escultura e Gravura',
    vivo: false,
    patrimonio: false,
    badge: 'EXPRESSIONISTA',
    bio: 'Abelardo dedicou as goivas e fundições de bronze para canalizar a beleza humilde do retirante, os dramas da fome e os rostos do povo das favelas do Recife. Atuou como grande educador de ateliês coletivos revolucionando as artes plásticas regionais.',
    foto: '',
    credito: '',
    licenca: 'aguarda-cessao',
    espacoFisicoAberto: false,
    influencias: ['Expressionismo Alemão', 'Realismo Socialista', 'Alunos do Ateliê'],
    influenciados: ['Geração Ateliê Coletivo', 'Design Nordeste'],
    timeline: [
      { year: 1946, description: 'Assume a diretoria da Sociedade Moderna de Artistas Plásticos do Recife.' },
      { year: 1952, description: 'Funda o célebre Ateliê Coletivo do Recife com jovens pintores de vanguarda.' }
    ]
  },
  'mestre-vitalino': {
    slug: 'mestre-vitalino',
    nome: 'Mestre Vitalino',
    datas: '1909 — 1963',
    cidade: 'Caruaru, PE',
    linguagem: 'Cerâmica e Barro',
    vivo: false,
    patrimonio: true,
    badge: 'MESTRE',
    bio: 'Vitalino Pereira dos Santos deu feição humana e mística ao barro cinzento de Pernambuco. Criou retirantes rurais, sanfoneiros, reisados, casamentos e enterros em figuras lúdicas de barro cru que moldaram a imaginação visual e artesanal de gerações do Alto do Moura.',
    foto: '',
    credito: '',
    licenca: 'aguarda-cessao',
    espacoFisicoAberto: true,
    localVisita: 'Casa Museu Mestre Vitalino — Alto do Moura, Caruaru, PE',
    influencias: ['Brinquedos de Feira', 'Tradições Orais Agreste'],
    influenciados: ['Mestre Vitalino Neto', 'Mestre Manuel Eudócio', 'Ana das Carrancas'],
    timeline: [
      { year: 1920, description: 'Começa de forma autodidata a modelar sobras de barro da louça de sua mãe.' },
      { year: 1947, description: 'É apresentado ao cenário nacional no Salão de Arte Popular do Rio de Janeiro.' },
      { year: 1953, description: 'Consolida sua casa no Alto do Moura como a capital de cerâmica figurativa nacional.' }
    ]
  }
};

export const movimentos: Record<string, Movimento> = {
  'manguebeat': {
    slug: 'manguebeat',
    nome: 'Manguebeat',
    periodo: '1991 — presente',
    origem: 'Recife e Olinda, Pernambuco',
    manifesto: '"Caranguejos com Cérebro" (1992)',
    corDestaque: 'esmalte',
    categoria: 'MÚSICA E DESIGN',
    conexoes: ['TROPICALISMO', 'AFROFUTURISMO', 'PUNK-ROCK'],
    contextualizacao: '"Tradição fincada, antena aberta." A imagem-símbolo do movimento, descrita por Fred Zero Quatro, não é um caranguejo — é uma antena parabólica fincada na lama do mangue. Surgido no início da década de 1990 nas garagens e canais úmidos da Região Metropolitana do Recife, o Manguebeat representou uma explosão de vitalidade urbana que conectou a tradição sonora do maracatu e do coco de roda aos beats eletrônicos da cena britânica de rave, as guitarras distorcidas do punk-grunge and a lírica sociopolítica influenciada pela geografia da fome de Josué de Castro.',
    estatisticas: {
      obras: 7,
      artistas: 42,
      lacunas: 12
    },
    imagemHero: '',
    credito: 'FOTOGRAFIA DOCUMENTAL AGUARDANDO CATALOGAÇÃO',
    licenca: 'aguarda-cessao',
    timeline: [
      { year: 1991, description: 'União da banda Loustal de Chico Science com os percussionistas do Lamento Negro.', title: 'Encontro dos Caranguejos' },
      { year: 1992, description: 'Fred Zero Quatro redige o manifesto "Caranguejos com Cérebro" que define o caos visual e rítmico do Recife.', title: 'O Manifesto da Lama' },
      { year: 1994, description: 'Lançamento do álbum Da Lama ao Caos, gravado no Rio de Janeiro mas cantando as pontes e pântanos do Capibaribe.', title: 'Consagração Sonora' },
      { year: 1996, description: 'Afrociberdelia consolida a estética acoplando samplers mecânicos e pífanos tradicionais.', title: 'Afrociberdelia Global' }
    ]
  },
  'armorial': {
    slug: 'armorial',
    nome: 'Movimento Armorial',
    periodo: '1970 — presente',
    origem: 'Recife, PE',
    manifesto: '"A Arte Armorial Brasileira" (1970)',
    corDestaque: 'barro',
    categoria: 'ARTES PLÁSTICAS E LITERATURA',
    conexoes: ['CORDEL', 'ESTÉTICA BARROCA', 'MÚSICA MODAL'],
    contextualizacao: 'Liderado pelo escritor Ariano Suassuna na Reitoria da UFPE, o Movimento Armorial buscou criar uma arte erudita brasileira a partir de raízes essencialmente populares. Inspirando-se nos folhetos de cordel, nos entalhes de xilogravura, nos repentes de viola e nos folguedos rurais (maracatu, cavalo-marinho), artists armoriais criaram uma impressionante biblioteca gráfica e plástica de cores puras, planos planos ornamentais e rigor tonal.',
    estatisticas: {
      obras: 15,
      artistas: 12,
      lacunas: 3
    },
    imagemHero: '',
    credito: 'REGISTRO DE ARQUIVO DA REITORIA UFPE',
    licenca: 'aguarda-cessao',
    timeline: [
      { year: 1970, description: 'Lançamento oficial com concerto da Orquestra Armorial e exposição de artes plásticas no Recife.', title: 'Fundação do Esmalte' },
      { year: 1974, description: 'Suassuna publica a "Iniciação à Estética Armorial", compilando as bases do cordel e madeira.', title: 'A Cartilha Teórica' }
    ]
  },
  'modernismo': {
    slug: 'modernismo',
    nome: 'Modernismo Pernambucano',
    periodo: '1920 — 1960',
    origem: 'Recife e Olinda, PE',
    manifesto: '"Manifesto Regionalista de 1926"',
    corDestaque: 'tinta',
    categoria: 'PINTURA E ARQUITETURA',
    conexoes: ['REGIONALISMO', 'ANTROPOFAGIA', 'ESCOLAS DE PARIS'],
    contextualizacao: 'Sob o sopro do Manifesto Regionalista compilado por Gilberto Freyre, o modernismo pernambucano trilhou um caminho singular de resgate e valorização do passado agrário, herança negra e indígena, fundindo as deformações cubistas e expressionistas europeias de Paris com a paleta solar carnavalesca e o casario úmido das ribeiras capibaribenses.',
    estatisticas: {
      obras: 28,
      artistas: 16,
      lacunas: 5
    },
    imagemHero: '',
    credito: 'ACERVO MUSEU DO ESTADO DE PERNAMBUCO',
    licenca: 'aguarda-cessao',
    timeline: [
      { year: 1924, description: 'Cícero Dias viaja ao Rio trazendo as vanguardas francesas relidas sob a luz de Olinda.', title: 'Embaixada Visual' },
      { year: 1926, description: 'Congresso Regionalista debate a arquitetura, culinária e pintura frente às ameaças cosmopolitas.', title: 'Congresso Regionalista' }
    ]
  },
  'mamulengo': {
    slug: 'mamulengo',
    nome: 'Teatro de Bonecos Mamulengo',
    periodo: 'séc. XVIII — presente',
    origem: 'Zona da Mata e Agreste, Pernambuco',
    manifesto: 'Expressão Oral de Saberes Orais',
    corDestaque: 'mangue',
    categoria: 'PATRIMÔNIO IMATERIAL',
    conexoes: ['REISADO', 'COMMEDIA DELL\'ARTE', 'DRAMA POPULAR'],
    contextualizacao: 'O Mamulengo é o teatro de marionetes e fantoches popular do Nordeste, patrimônio imaterial registrado pelo Iphan. Marcado por risos, pancadarias de bastão, improvisos políticos cômicos e acompanhado por trios de forró, este brinquedo mantém viva a gargalhada irônica contra os coronéis de engenhos e suseranos rurais nas praças das vilas.',
    estatisticas: {
      obras: 140,
      artistas: 35,
      lacunas: 18
    },
    imagemHero: '',
    credito: 'FOTO ACERVO IPHAN PE',
    licenca: 'aguarda-cessao',
    timeline: [
      { year: 2015, description: 'Inscrição do teatro como Patrimônio Cultural Imaterial do Brasil junto ao Iphan.', title: 'Registro do Riso' }
    ]
  },
  'frevo': {
    slug: 'frevo',
    nome: 'Cultura do Frevo',
    periodo: 'séc. XIX — presente',
    origem: 'Recife e Olinda, PE',
    manifesto: 'Manifestações de Clubes de Pedestres',
    corDestaque: 'fogo',
    categoria: 'MÚSICA E EXP. CORPORAL',
    conexoes: ['MARCHAS MILITARES', 'CAPOEIRA', 'MAXIXE'],
    contextualizacao: 'Fervura urbana surgida do confronto de bandas rivais e capoeiristas limpando os caminhos nas ruas pavimentadas do centro do Recife. O frevo fundiu liras militares ao ritmo acrobático de guarda-chuvas para criar um transe coletivo declarado Patrimônio Cultural Imaterial da Humanidade pela UNESCO.',
    estatisticas: {
      obras: 92,
      artistas: 74,
      lacunas: 8
    },
    imagemHero: '',
    credito: 'FOTO HISTÓRICA PAÇO DO FREVO',
    licenca: 'aguarda-cessao',
    timeline: [
      { year: 1907, description: 'Primeira menção pública impressa da palavra "Frevo" no Jornal Pequeno de Recife.', title: 'Nascimento do Nome' },
      { year: 2012, description: 'UNESCO declara o Frevo patrimônio imaterial da humanidade.', title: 'Reconhecimento Global' }
    ]
  },
  'atelie-coletivo': {
    slug: 'atelie-coletivo',
    nome: 'Ateliê Coletivo da Sociedade Moderna',
    periodo: '1952 — 1957',
    origem: 'Recife, PE',
    manifesto: 'Manifesto Coletivista de Formação (1952)',
    corDestaque: 'tinta',
    categoria: 'ARTES GRÁFICAS E SOCIAIS',
    conexoes: ['GRAVURA DE COMBATE', 'REISADO', 'COMUNIDADE PLÁSTICA'],
    contextualizacao: 'Liderado pelo escultor Abelardo da Hora, o Ateliê Coletivo foi uma cooperativa de ensino e impressão militante de caráter profundamente popular do Recife de 1950. Jovens artistas desprovidos de berço acadêmico partilhavam prensas de xilo e litogravura para retratar protestos populares e greves, exercitando uma estética rude, afiada e combativa.',
    estatisticas: {
      obras: 33,
      artistas: 12,
      lacunas: 4
    },
    imagemHero: '',
    credito: 'XILOGRAVURA POLÍTICA COLETIVA',
    licenca: 'aguarda-cessao',
    timeline: [
      { year: 1952, description: 'Abertura do galpão no centro de Recife cedido para estudantes e pintores humildes.', title: 'A Cooperativa' },
      { year: 1957, description: 'Fechamento do espaço físico devido a cercas de perseguições anticomunistas estaduais.', title: 'Fim das Prensas' }
    ]
  }
};
