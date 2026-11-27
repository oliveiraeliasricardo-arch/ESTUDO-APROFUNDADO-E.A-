import type {
  BibleBook,
  BibleStudy,
  CuratedPassage,
  DoctrinalTheme,
  EllenWhiteWork,
} from '../types/study';

export const BIBLE_BOOKS: BibleBook[] = [
  { name: 'Gênesis', chapters: 50, testament: 'AT' },
  { name: 'Êxodo', chapters: 40, testament: 'AT' },
  { name: 'Levítico', chapters: 27, testament: 'AT' },
  { name: 'Números', chapters: 36, testament: 'AT' },
  { name: 'Deuteronômio', chapters: 34, testament: 'AT' },
  { name: 'Josué', chapters: 24, testament: 'AT' },
  { name: 'Juízes', chapters: 21, testament: 'AT' },
  { name: 'Rute', chapters: 4, testament: 'AT' },
  { name: '1 Samuel', chapters: 31, testament: 'AT' },
  { name: '2 Samuel', chapters: 24, testament: 'AT' },
  { name: '1 Reis', chapters: 22, testament: 'AT' },
  { name: '2 Reis', chapters: 25, testament: 'AT' },
  { name: '1 Crônicas', chapters: 29, testament: 'AT' },
  { name: '2 Crônicas', chapters: 36, testament: 'AT' },
  { name: 'Esdras', chapters: 10, testament: 'AT' },
  { name: 'Neemias', chapters: 13, testament: 'AT' },
  { name: 'Ester', chapters: 10, testament: 'AT' },
  { name: 'Jó', chapters: 42, testament: 'AT' },
  { name: 'Salmos', chapters: 150, testament: 'AT' },
  { name: 'Provérbios', chapters: 31, testament: 'AT' },
  { name: 'Eclesiastes', chapters: 12, testament: 'AT' },
  { name: 'Cantares', chapters: 8, testament: 'AT' },
  { name: 'Isaías', chapters: 66, testament: 'AT' },
  { name: 'Jeremias', chapters: 52, testament: 'AT' },
  { name: 'Lamentações', chapters: 5, testament: 'AT' },
  { name: 'Ezequiel', chapters: 48, testament: 'AT' },
  { name: 'Daniel', chapters: 12, testament: 'AT' },
  { name: 'Oséias', chapters: 14, testament: 'AT' },
  { name: 'Joel', chapters: 3, testament: 'AT' },
  { name: 'Amós', chapters: 9, testament: 'AT' },
  { name: 'Obadias', chapters: 1, testament: 'AT' },
  { name: 'Jonas', chapters: 4, testament: 'AT' },
  { name: 'Miqueias', chapters: 7, testament: 'AT' },
  { name: 'Naum', chapters: 3, testament: 'AT' },
  { name: 'Habacuque', chapters: 3, testament: 'AT' },
  { name: 'Sofonias', chapters: 3, testament: 'AT' },
  { name: 'Ageu', chapters: 2, testament: 'AT' },
  { name: 'Zacarias', chapters: 14, testament: 'AT' },
  { name: 'Malaquias', chapters: 4, testament: 'AT' },
  { name: 'Mateus', chapters: 28, testament: 'NT' },
  { name: 'Marcos', chapters: 16, testament: 'NT' },
  { name: 'Lucas', chapters: 24, testament: 'NT' },
  { name: 'João', chapters: 21, testament: 'NT' },
  { name: 'Atos', chapters: 28, testament: 'NT' },
  { name: 'Romanos', chapters: 16, testament: 'NT' },
  { name: '1 Coríntios', chapters: 16, testament: 'NT' },
  { name: '2 Coríntios', chapters: 13, testament: 'NT' },
  { name: 'Gálatas', chapters: 6, testament: 'NT' },
  { name: 'Efésios', chapters: 6, testament: 'NT' },
  { name: 'Filipenses', chapters: 4, testament: 'NT' },
  { name: 'Colossenses', chapters: 4, testament: 'NT' },
  { name: '1 Tessalonicenses', chapters: 5, testament: 'NT' },
  { name: '2 Tessalonicenses', chapters: 3, testament: 'NT' },
  { name: '1 Timóteo', chapters: 6, testament: 'NT' },
  { name: '2 Timóteo', chapters: 4, testament: 'NT' },
  { name: 'Tito', chapters: 3, testament: 'NT' },
  { name: 'Filemom', chapters: 1, testament: 'NT' },
  { name: 'Hebreus', chapters: 13, testament: 'NT' },
  { name: 'Tiago', chapters: 5, testament: 'NT' },
  { name: '1 Pedro', chapters: 5, testament: 'NT' },
  { name: '2 Pedro', chapters: 3, testament: 'NT' },
  { name: '1 João', chapters: 5, testament: 'NT' },
  { name: '2 João', chapters: 1, testament: 'NT' },
  { name: '3 João', chapters: 1, testament: 'NT' },
  { name: 'Judas', chapters: 1, testament: 'NT' },
  { name: 'Apocalipse', chapters: 22, testament: 'NT' },
];

export const CURATED_PASSAGES: CuratedPassage[] = [
  {
    reference: 'Apocalipse 14:6-12',
    title: 'O Evangelho Eterno e os Três Anjos',
    theme: 'Missão Profética',
  },
  {
    reference: 'Êxodo 20:8-11',
    title: 'O Memorial da Criação e do Descanso',
    theme: 'Sábado',
  },
  {
    reference: 'Daniel 8:14',
    title: 'A Purificação do Santuário Celestial',
    theme: 'Santuário e Juízo',
  },
  {
    reference: 'João 14:1-3',
    title: 'A Promessa do Breve Regresso',
    theme: 'Segunda Vinda',
  },
  {
    reference: 'Romanos 3:21-26',
    title: 'Justificação pela Fé e a Justiça de Deus',
    theme: 'Justificação pela Fé',
  },
  {
    reference: 'Eclesiastes 9:5-6',
    title: 'A Condição do Homem na Morte',
    theme: 'Estado dos Mortos',
  },
  {
    reference: 'Isaías 58:13-14',
    title: 'O Sábado como Deleite Espiritual',
    theme: 'Adoração e Vida',
  },
  {
    reference: 'Hebreus 4:14-16',
    title: 'Nosso Grande Sumo Sacerdote no Céu',
    theme: 'Ministério de Cristo',
  },
];

export const DOCTRINAL_THEMES: DoctrinalTheme[] = [
  {
    id: 'sola-scriptura',
    beliefNumber: 'Crença Fundamental 1',
    title: 'As Escrituras Sagradas',
    keyPassage: '2 Timóteo 3:16-17',
    summary:
      'A Bíblia como revelação infalível da vontade de Deus, padrão de caráter, prova da experiência e autoridade suprema de doutrina.',
  },
  {
    id: 'great-controversy',
    beliefNumber: 'Crença Fundamental 8',
    title: 'O Grande Conflito',
    keyPassage: 'Apocalipse 12:7-12',
    summary:
      'A compreensão bíblica da controvérsia cósmica entre Cristo e Satanás a respeito do caráter de Deus, Sua lei e Sua soberania.',
  },
  {
    id: 'law-and-grace',
    beliefNumber: 'Crença Fundamental 19',
    title: 'A Lei de Deus e a Graça',
    keyPassage: 'Mateus 5:17-20',
    summary:
      'A harmonia inseparável entre a justificação pela fé em Cristo e a obediência amorosa aos Dez Mandamentos como fruto da graça.',
  },
  {
    id: 'sabbath',
    beliefNumber: 'Crença Fundamental 20',
    title: 'O Sábado do Sétimo Dia',
    keyPassage: 'Gênesis 2:1-3',
    summary:
      'Sinal perpétuo da criação e da redenção, separado por Deus como tempo sagrado de comunhão, descanso e restauração.',
  },
  {
    id: 'sanctuary',
    beliefNumber: 'Crença Fundamental 24',
    title: 'O Ministério de Cristo no Santuário',
    keyPassage: 'Hebreus 8:1-6',
    summary:
      'A obra intercessora e juízo pré-advento de Jesus Cristo no santuário celestial desde 1844, à luz de Daniel 8:14.',
  },
  {
    id: 'stewardship-health',
    beliefNumber: 'Crenças Fundamentais 21 e 22',
    title: 'Mordomia e Temperança Cristã',
    keyPassage: '1 Coríntios 6:19-20',
    summary:
      'O corpo como templo do Espírito Santo e a administração fiel do tempo, talentos, recursos e saúde para a glória de Deus.',
  },
];

export const ELLEN_WHITE_WORKS: EllenWhiteWork[] = [
  {
    id: 'caminho-a-cristo',
    title: 'Caminho a Cristo',
    originalYear: '1892',
    scope: 'Vida Devocional e Arrependimento',
    featuredPassage: 'João 15:4-5',
    description:
      'Guia clássico sobre a conversão genuína, o poder da oração, a comunhão diária com Jesus e a alegria da entrega pessoal.',
  },
  {
    id: 'desejado',
    title: 'O Desejado de Todas as Nações',
    originalYear: '1898',
    scope: 'Vida e Ministério de Jesus',
    featuredPassage: 'João 1:14',
    description:
      'Retrato profundo da encarnação, compaixão, ensino e sacrifício redentor de Cristo nos Evangelhos.',
  },
  {
    id: 'grande-conflito',
    title: 'O Grande Conflito',
    originalYear: '1888 / 1911',
    scope: 'História da Igreja e Profecias Finais',
    featuredPassage: 'Apocalipse 14:6-12',
    description:
      'Panorama histórico e profético desde a destruição de Jerusalém até a restauração final da Terra Nova.',
  },
  {
    id: 'patriarcas-profetas',
    title: 'Patriarcas e Profetas',
    originalYear: '1890',
    scope: 'Da Criação ao Reinado de Davi',
    featuredPassage: 'Êxodo 20:8-11',
    description:
      'Análise do conflito espiritual nas origens da humanidade, no sistema do santuário israelita e na entrega da Lei no Sinai.',
  },
  {
    id: 'parabolas-jesus',
    title: 'Parábolas de Jesus',
    originalYear: '1900',
    scope: 'Ensinos Práticos do Reino',
    featuredPassage: 'Mateus 13:44-46',
    description:
      'Lições espirituais extraídas da natureza e do cotidiano para o crescimento do caráter cristão.',
  },
  {
    id: 'atos-apostolos',
    title: 'Atos dos Apóstolos',
    originalYear: '1911',
    scope: 'Igreja Primitiva e Missão',
    featuredPassage: 'Atos 1:8',
    description:
      'O derramamento do Espírito Santo no Pentecostes e o avanço missionário da igreja cristã apostólica.',
  },
];

export const INITIAL_FLAGSHIP_STUDY: BibleStudy = {
  id: 'initial-apocalipse-14-6-12',
  reference: 'Apocalipse 14:6-12',
  title: 'O Evangelho Eterno e a Adoração ao Criador',
  subtitle: 'A Mensagem Profética dos Três Anjos para o Tempo do Fim',
  biblicalText:
    '6 Vi outro anjo voando pelo meio do céu, tendo um evangelho eterno para pregar aos que se assentam sobre a terra, e a cada nação, e tribo, e língua, e povo, 7 dizendo, em grande voz: Temei a Deus e dai-lhe glória, pois é chegada a hora do seu juízo; e adorai aquele que fez o céu, e a terra, e o mar, e as fontes das águas. 8 Seguiu-se outro anjo, o segundo, dizendo: Caiu, caiu a grande Babilônia que tem dado a beber a todas as nações do vinho da fúria da sua prostituição. 9 Seguiu-se a estes outro anjo, o terceiro, dizendo, em grande voz: Se alguém adora a besta e a sua imagem e recebe a sua marca na fronte ou sobre a mão, 10 também esse beberá do vinho da cólera de Deus, preparado, sem mistura, do cálice da sua ira, e será atormentado com fogo e enxofre, diante dos santos anjos e na presença do Cordeiro. 11 A fumaça do seu tormento sobe pelos séculos dos séculos, e não têm descanso algum, nem de dia nem de noite, os adoradores da besta e da sua imagem e quem quer que receba a marca do seu nome. 12 Aqui está a perseverança dos santos, os que guardam os mandamentos de Deus e a fé em Jesus.',
  historicalContext:
    'Escrito pelo apóstolo João durante o exílio na ilha de Patmos, por volta de 95 d.C., o livro do Apocalipse consola e instrui a igreja perseguida ao revelar o triunfo final do Cordeiro. No capítulo 14, imediatamente após a descrição das forças opositoras do capítulo 13 (o dragão e as duas bestas), João contempla os 144.000 no Monte Sião e ouve uma proclamação tríplice que precede diretamente a ceifa final da Terra (v. 14-20).',
  adventistExposition: [
    'Na teologia adventista do sétimo dia, Apocalipse 14:6-12 representa a carta magna da missão da igreja remanescente antes do retorno visível de Cristo. O ponto de partida dessa mensagem não é o medo nem o legalismo, mas o "evangelho eterno" (v. 6) — a boa-nova imutável da salvação pela graça mediante a fé em Jesus Cristo, o mesmo plano redentor estabelecido antes da fundação do mundo.',
    'O primeiro anjo anuncia que "é chegada a hora do seu juízo" (v. 7), conectando-se diretamente à profecia das 2.300 tardes e manhãs de Daniel 8:14 e ao início do juízo investigativo no lugar santíssimo do santuário celestial em 1844. Ao mesmo tempo, o chamado para adorar "aquele que fez o céu, e a terra, e o mar, e as fontes das águas" retoma quase literalmente as palavras do quarto mandamento (Êxodo 20:11), exaltando o sábado do sétimo dia como memorial leal do Criador diante da apostasia final.',
    'O segundo e o terceiro anjos advertem contra os sistemas religiosos apóstatas ("Babilônia") e contra a falsa adoração imposta pela besta e sua imagem. A tensão culmina no verso 12, que define a identidade espiritual do povo fiel de Deus nos últimos dias: "Aqui está a perseverança dos santos, os que guardam os mandamentos de Deus e a fé em Jesus." Lei e graça caminham juntas — a obediência aos mandamentos brota da fé viva e amorosa em Cristo.',
  ],
  ellenWhiteInsights: [
    {
      workTitle: 'O Grande Conflito',
      chapterAndReference: 'Cap. 25 — A Lei de Deus é Imutável (p. 435–438)',
      keyExcerpt:
        'A tríplice mensagem angélica foi dada como última advertência ao mundo, chamando os homens a temer a Deus, dar-Lhe glória e guardar todos os Seus preceitos, inclusive o memorial da criação.',
      commentary:
        'Ellen G. White ressalta que a mensagem do primeiro anjo aponta de modo inconfundível para o Deus vivo como Criador, distinguindo-O dos deuses falsos e ligando o juízo final à restauração da adoração sabática verdadeira.',
    },
    {
      workTitle: 'Testemunhos para a Igreja, Vol. 9',
      chapterAndReference: 'Seção 1 — A Última Crise (p. 19)',
      keyExcerpt:
        'Em sentido especial foram os adventistas do sétimo dia postos no mundo como atalaias e portadores de luz. A eles foi confiada a última mensagem de advertência a um mundo a perecer.',
      commentary:
        'Para Ellen White, conhecer a profecia não gera orgulho exclusivo, mas responsabilidade humilde e compassiva: levar o evangelho eterno com mansidão, pureza de vida e serviço abnegado ao próximo.',
    },
    {
      workTitle: 'Mensagens Escolhidas, Vol. 3',
      chapterAndReference: 'Justificação pela Fé e a Terceira Mensagem Angélica (p. 172)',
      keyExcerpt:
        'A mensagem da justificação pela fé é a mensagem do terceiro anjo em verdade.',
      commentary:
        'Essa afirmação célebre protege a pregação adventista de todo moralismo frio: a única maneira de guardar os mandamentos de Deus (v. 12) é permanecer unido à justiça de Cristo pela fé diária.',
    },
  ],
  practicalApplicationSummary:
    'Viver Apocalipse 14:6-12 hoje significa transformar doutrina profética em adoração sincera, integridade diária e testemunho acolhedor, sem cair no medo apocalíptico nem na indiferença espiritual.',
  practicalSteps: [
    {
      area: 'Vida Devocional',
      action:
        'Comece a manhã entregando sua mente e decisões a Cristo antes de consultar notícias ou redes sociais.',
      whyItMatters:
        'A "marca na fronte" simboliza lealdade consciente da mente; ela se constrói na comunhão diária com a Palavra e na confiança na justiça de Jesus.',
    },
    {
      area: 'Observância do Sábado',
      action:
        'Prepare sua casa e encerre suas pendências profissionais antes do pôr do sol da sexta-feira para entrar no sábado sem pressa.',
      whyItMatters:
        'Honrar o sábado com alegria proclama na prática que Deus é o Criador e Sustentador da sua agenda, finanças e descanso.',
    },
    {
      area: 'Testemunho e Serviço',
      action:
        'Compartilhe esperança concreta com alguém que esteja ansioso ou enlutado nesta semana, orando junto ou oferecendo ajuda prática.',
      whyItMatters:
        'O "evangelho eterno" sempre se torna crível quando acompanhado pela compaixão prática de Cristo.',
    },
    {
      area: 'Saúde e Temperança',
      action:
        'Escolha um hábito físico que precise de equilíbrio hoje — sono regular, hidratação ou alimentação simples.',
      whyItMatters:
        '"Dai-Lhe glória" inclui honrar a Deus no cuidado com o corpo, templo do Espírito Santo e instrumento de lucidez espiritual.',
    },
  ],
  dailyReflectionQuestions: [
    {
      id: 'q1',
      question:
        'Ao pensar na "hora do juízo" de Deus, sinto paz pela intercessão de Cristo ou insegurança por tentar merecer a salvação? Por quê?',
      meditationPrompt: 'Medite em Romanos 8:1 e Hebreus 4:16 ao responder.',
    },
    {
      id: 'q2',
      question:
        'Em minha rotina semanal, minhas escolhas de tempo, trabalho e entretenimento revelam que adoro o Criador acima das pressões culturais?',
      meditationPrompt: 'Observe onde seu coração encontra descanso verdadeiro.',
    },
    {
      id: 'q3',
      question:
        'Como posso unir firmeza nos mandamentos de Deus e doçura na fé de Jesus ao conversar com pessoas que pensam diferente de mim?',
      meditationPrompt: 'Lembre-se do equilíbrio de Cristo em João 1:14: cheio de graça e verdade.',
    },
    {
      id: 'q4',
      question:
        'Qual hábito específico em minha casa ou trabalho precisa ser alinhado hoje ao chamado de "temer a Deus e dar-Lhe glória"?',
      meditationPrompt: 'Transforme este pensamento em uma decisão concreta para as próximas 24 horas.',
    },
  ],
  closingPrayer:
    'Senhor Criador e Redentor, agradecemos pelo Evangelho Eterno que nos liberta da culpa e nos convida à adoração verdadeira. Grava Tua lei em nossa mente pelo Espírito Santo, ensina-nos a guardar Teus mandamentos pela fé viva em Jesus e torna-nos testemunhas serenas e amorosas da Tua breve volta. Pedimos tudo isso em nome de Jesus, amém.',
  createdAt: '2026-11-26T08:00:00.000Z',
};
