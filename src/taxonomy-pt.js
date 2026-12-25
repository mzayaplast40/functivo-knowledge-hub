/* Portuguese (pt) localization overlay for all 52 taxonomy topics. */
(() => {
  "use strict";
  const TAIL = " Esta página contextualiza o tema e apresenta termos relacionados e pontos essenciais para aprofundamento. Para decisões técnicas, jurídicas ou financeiras, consulte sempre a documentação oficial e fontes especializadas.";
  const GROUPS = {
    "Core concepts": "Conceitos fundamentais",
    "Companies & brands": "Empresas e marcas",
    "Hardware & devices": "Hardware e dispositivos",
    "Support & compatibility": "Suporte e compatibilidade",
    "Software by use": "Software por utilização",
    "Systems & editions": "Sistemas e edições",
    "Artificial intelligence": "Inteligência artificial",
    "Economics & markets": "Economia e mercados",
    "Natural sciences": "Ciências naturais",
    "Education & disciplines": "Educação e disciplinas",
    "Geography & places": "Geografia e lugares",
    "Industry & products": "Indústria e produtos",
    "Sports & entertainment": "Desporto e entretenimento"
  };
  const BY_ID = {
    "scientific-terminology": ["Terminologia científica", "Termos utilizados para descrever fenómenos, princípios e processos nas diversas disciplinas científicas.", "Conceitos fundamentais"],
    "technical-concepts": ["Conceitos técnicos", "Noções que explicam o funcionamento dos sistemas digitais, dos dispositivos e dos serviços informáticos.", "Conceitos fundamentais"],
    "economic-terms": ["Termos económicos", "Conceitos úteis para compreender mercados, produção, preços e políticas económicas.", "Conceitos fundamentais"],
    "legal-concepts": ["Conceitos jurídicos", "Visão geral introdutória de princípios e termos legais; para interpretações vinculativas prevalece a legislação vigente.", "Conceitos fundamentais"],
    "samsung": ["Samsung", "Empresa tecnológica focada em eletrónica, dispositivos e serviços digitais.", "Empresas e marcas"],
    "apple": ["Apple", "Empresa tecnológica que desenvolve dispositivos, software e serviços digitais num ecossistema integrado.", "Empresas e marcas"],
    "hp": ["HP", "Marca tecnológica conhecida por computadores, soluções de impressão e sistemas para o trabalho.", "Empresas e marcas"],
    "microsoft": ["Microsoft", "Empresa especializada em software, serviços na nuvem e dispositivos, conhecida especialmente pelo Windows.", "Empresas e marcas"],
    "cpu-processor": ["Processador CPU", "Unidade que executa instruções e processa dados em computadores e dispositivos digitais.", "Hardware e dispositivos"],
    "computer-printer": ["Impressora", "Dispositivo que produz cópias impressas a partir de documentos digitais ou imagens.", "Hardware e dispositivos"],
    "scanner": ["Digitalizador (Scanner)", "Dispositivo que capta digitalmente documentos em papel ou fotografias para armazenamento e processamento.", "Hardware e dispositivos"],
    "router": ["Router", "Dispositivo que encaminha tráfego de dados entre redes e equipamentos ligados.", "Hardware e dispositivos"],
    "printer-drivers": ["Controladores de impressão", "Software que permite ao sistema operativo comunicar com a impressora e enviar trabalhos de impressão.", "Suporte e compatibilidade"],
    "audio-drivers": ["Controladores de áudio", "Componentes de software que permitem ao sistema operativo gerir hardware de áudio e saídas sonoras.", "Suporte e compatibilidade"],
    "network-drivers": ["Controladores de rede", "Permitem ao sistema operativo controlar adaptadores de rede e comunicações com ou sem fios.", "Suporte e compatibilidade"],
    "firmware": ["Firmware", "Software de baixo nível que controla funções essenciais no interior dos dispositivos eletrónicos.", "Suporte e compatibilidade"],
    "design-software": ["Software de design", "Aplicações para criar grafismos, paginações e conteúdos multimédia prontos para publicação.", "Software por utilização"],
    "photo-editing": ["Edição de fotografia", "Ferramentas para ajustar imagens, melhorar a qualidade e gerir cores, camadas e exportação.", "Software por utilização"],
    "video-editing": ["Edição de vídeo", "Software para cortar e organizar clipes, processar áudio e adicionar efeitos e títulos.", "Software por utilização"],
    "developer-tools": ["Ferramentas para programadores", "Ambientes e utilitários para escrever, testar, gerir e monitorizar software.", "Software por utilização"],
    "windows-11": ["Windows 11", "Sistema operativo de secretária com múltiplas edições, requisitos de hardware e atualizações regulares.", "Sistemas e edições"],
    "macos": ["macOS", "Sistema operativo da Apple para computadores Mac, concebido em torno da integração entre hardware e software.", "Sistemas e edições"],
    "linux": ["Linux", "Família de sistemas operativos baseada no kernel Linux, disponível numa ampla variedade de distribuições.", "Sistemas e edições"],
    "android-ios": ["Android e iOS", "Os dois principais sistemas operativos móveis, cada um com o seu ecossistema de aplicações, atualizações e funcionalidades.", "Sistemas e edições"],
    "artificial-intelligence": ["Inteligência artificial", "Área dedicada ao desenvolvimento de sistemas capazes de realizar tarefas associadas a capacidades cognitivas humanas.", "Inteligência artificial"],
    "machine-learning": ["Aprendizagem automática", "Subcampo da IA em que os modelos aprendem padrões a partir de dados para executar tarefas específicas.", "Inteligência artificial"],
    "cloud-computing": ["Computação na nuvem", "Fornecimento a pedido de capacidade de cálculo, armazenamento e recursos de rede através da Internet.", "Inteligência artificial"],
    "cybersecurity": ["Cibersegurança", "Práticas e tecnologias destinadas a proteger sistemas, redes e dados contra ameaças digitais.", "Inteligência artificial"],
    "economic-inflation": ["Inflação", "Aumento generalizado e persistente do nível global de preços ao longo do tempo.", "Economia e mercados"],
    "currency-exchange": ["Taxa de câmbio", "Valor de uma moeda em relação a outra, influenciado por fatores económicos e de mercado.", "Economia e mercados"],
    "stocks": ["Ações", "Valores mobiliários que representam uma participação no capital de uma empresa, sujeitos ao quadro legal aplicável.", "Economia e mercados"],
    "accounting": ["Contabilidade", "Sistema para registar, classificar, resumir e relatar transações financeiras.", "Economia e mercados"],
    "physics": ["Física", "Estudo da matéria, da energia, do movimento, das forças e das leis que regem os fenómenos naturais.", "Ciências naturais"],
    "chemistry": ["Química", "Estudo da composição, propriedades e transformações da matéria e das suas reações.", "Ciências naturais"],
    "biology": ["Biologia", "Estudo dos organismos vivos, da sua estrutura, funções, evolução e ambientes.", "Ciências naturais"],
    "astronomy": ["Astronomia", "Estudo dos corpos celestes, do espaço e dos fenómenos fora da atmosfera terrestre.", "Ciências naturais"],
    "university-majors": ["Cursos universitários", "Áreas académicas organizadas pelas universidades em diferentes planos de estudo e graus.", "Educação e disciplinas"],
    "academic-degrees": ["Graus académicos", "Qualificações atribuídas por instituições de ensino após a conclusão de um programa estruturado.", "Educação e disciplinas"],
    "scientific-method": ["Método científico", "Abordagem sistemática baseada em formulação de questões, hipóteses, testes e análise de resultados.", "Educação e disciplinas"],
    "inventions": ["Invenções", "Novas soluções, ferramentas ou métodos concebidos para resolver um problema ou desempenhar uma função específica.", "Educação e disciplinas"],
    "countries-capitals": ["Países e capitais", "Introdução aos países, às suas capitais, localizações e características geográficas.", "Geografia e lugares"],
    "continents": ["Continentes", "Grandes divisões terrestres da Terra cujos limites variam conforme o modelo geográfico adotado.", "Geografia e lugares"],
    "oceans-seas": ["Oceanos e mares", "Massas de água salgada que se distinguem pela dimensão, profundidade e características geográficas.", "Geografia e lugares"],
    "rivers": ["Rios", "Cursos de água naturais continentais essenciais para os ecossistemas e o povoamento humano.", "Geografia e lugares"],
    "3d-printing": ["Impressão 3D", "Técnicas de fabrico aditivo que constroem objetos camada a camada a partir de modelos digitais.", "Indústria e produtos"],
    "raw-materials": ["Matérias-primas", "Materiais de base utilizados em processos industriais e de transformação para produzir outros bens.", "Indústria e produtos"],
    "industrial-machines": ["Maquinaria industrial", "Equipamentos utilizados para produção, conformação, montagem e movimentação de materiais.", "Indústria e produtos"],
    "technical-specifications": ["Especificações técnicas", "Detalhes que descrevem as características, o desempenho e os requisitos de utilização de um produto ou dispositivo.", "Indústria e produtos"],
    "olympic-sports": ["Modalidades olímpicas", "Visão geral dos desportos incluídos no programa olímpico, respetivas disciplinas e regras essenciais.", "Desporto e entretenimento"],
    "football-rules": ["Regras do futebol", "Introdução às leis gerais do futebol, à arbitragem e à estrutura dos jogos.", "Desporto e entretenimento"],
    "sports-equipment": ["Equipamento desportivo", "Material utilizado para treino e competição, adequado a cada modalidade e nível técnico.", "Desporto e entretenimento"],
    "video-games": ["Videojogos", "Jogos interativos executados em computadores, consolas, dispositivos móveis ou plataformas na nuvem.", "Desporto e entretenimento"]
  };
  const payload = Object.freeze({
    groups: Object.freeze(GROUPS),
    byId: Object.freeze(Object.fromEntries(
      Object.entries(BY_ID).map(([id, [title, summary, group]]) => [
        id,
        Object.freeze({ title, summary, group, content: summary + TAIL })
      ])
    ))
  });
  window.FUNCTIVO_TAXONOMY_PT = payload;
  if (Array.isArray(window.FUNCTIVO_TAXONOMY?.topics)) {
    for (const topic of window.FUNCTIVO_TAXONOMY.topics) {
      const pt = payload.byId[topic.id];
      if (pt) {
        topic.titlePt = pt.title;
        topic.summaryPt = pt.summary;
        topic.groupPt = pt.group;
        topic.contentPt = pt.content;
      }
    }
  }
})();
