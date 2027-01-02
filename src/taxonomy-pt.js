/* Portuguese (pt) localization overlay for all 52 taxonomy topics. */
(() => {
  "use strict";
  const TAIL = " Esta página contextualiza o tema e apresenta termos relacionados e pontos essenciais para aprofundamento. Para decisões técnicas, jurídicas ou financeiras, consulte sempre a documentação oficial e fontes especializadas.";
  const GROUPS = {
    "Core concepts": "Conceitos fundamentais",
    "Companies & brands": "Empresas e marcas",
    "Hardware & devices": "Hardware e dispositivos",
    "Support & compatibility": "Suporte e compatibilidade",
    "Software by use": "Software por uso",
    "Systems & editions": "Sistemas e edições",
    "Artificial intelligence": "Inteligência artificial",
    "Economics & markets": "Economia e mercados",
    "Natural sciences": "Ciências naturais",
    "Education & disciplines": "Educação e disciplinas",
    "Geography & places": "Geografia e lugares",
    "Industry & products": "Indústria e produtos",
    "Sports & entertainment": "Esportes e entretenimento"
  };
  const BY_ID = {
    "scientific-terminology": ["Terminologia científica", "Termos utilizados para descrever fenômenos, princípios e processos nas diversas disciplinas científicas.", "Conceitos fundamentais"],
    "technical-concepts": ["Conceitos técnicos", "Noções que explicam o funcionamento dos sistemas digitais, dos dispositivos e dos serviços de informática.", "Conceitos fundamentais"],
    "economic-terms": ["Termos econômicos", "Conceitos úteis para compreender mercados, produção, preços e políticas econômicas.", "Conceitos fundamentais"],
    "legal-concepts": ["Conceitos jurídicos", "Visão geral introdutória de princípios e termos legais; para interpretações vinculativas prevalece a legislação vigente.", "Conceitos fundamentais"],
    "samsung": ["Samsung", "Empresa de tecnologia focada em eletrônica, dispositivos e serviços digitais.", "Empresas e marcas"],
    "apple": ["Apple", "Empresa de tecnologia que desenvolve dispositivos, software e serviços digitais em um ecossistema integrado.", "Empresas e marcas"],
    "hp": ["HP", "Marca de tecnologia conhecida por computadores, soluções de impressão e sistemas para o trabalho.", "Empresas e marcas"],
    "microsoft": ["Microsoft", "Empresa especializada em software, serviços em nuvem e dispositivos, conhecida especialmente pelo Windows.", "Empresas e marcas"],
    "cpu-processor": ["Processador CPU", "Unidade que executa instruções e processa dados em computadores e dispositivos digitais.", "Hardware e dispositivos"],
    "computer-printer": ["Impressora", "Dispositivo que produz cópias impressas a partir de documentos digitais ou imagens.", "Hardware e dispositivos"],
    "scanner": ["Scanner (Digitalizador)", "Dispositivo que captura digitalmente documentos em papel ou fotografias para armazenamento e processamento.", "Hardware e dispositivos"],
    "router": ["Roteador", "Dispositivo que encaminha tráfego de dados entre redes e equipamentos conectados.", "Hardware e dispositivos"],
    "printer-drivers": ["Drivers de impressão", "Software que permite ao sistema operacional comunicar-se com a impressora e enviar trabalhos de impressão.", "Suporte e compatibilidade"],
    "audio-drivers": ["Drivers de áudio", "Componentes de software que permitem ao sistema operacional gerenciar hardware de áudio e saídas sonoras.", "Suporte e compatibilidade"],
    "network-drivers": ["Drivers de rede", "Permitem ao sistema operacional controlar adaptadores de rede e comunicações com ou sem fio.", "Suporte e compatibilidade"],
    "firmware": ["Firmware", "Software de baixo nível que controla funções essenciais no interior dos dispositivos eletrônicos.", "Suporte e compatibilidade"],
    "design-software": ["Software de design", "Aplicativos para criar gráficos, layouts e conteúdos multimídia prontos para publicação.", "Software por uso"],
    "photo-editing": ["Edição de fotografia", "Ferramentas para ajustar imagens, melhorar a qualidade e gerenciar cores, camadas e exportação.", "Software por uso"],
    "video-editing": ["Edição de vídeo", "Software para cortar e organizar clipes, processar áudio e adicionar efeitos e títulos.", "Software por uso"],
    "developer-tools": ["Ferramentas para desenvolvedores", "Ambientes e utilitários para escrever, testar, gerenciar e monitorar software.", "Software por uso"],
    "windows-11": ["Windows 11", "Sistema operacional de desktop com múltiplas edições, requisitos de hardware e atualizações regulares.", "Sistemas e edições"],
    "macos": ["macOS", "Sistema operacional da Apple para computadores Mac, projetado em torno da integração entre hardware e software.", "Sistemas e edições"],
    "linux": ["Linux", "Família de sistemas operacionais baseada no kernel Linux, disponível em uma ampla variedade de distribuições.", "Sistemas e edições"],
    "android-ios": ["Android e iOS", "Os dois principais sistemas operacionais móveis, cada um com seu ecossistema de aplicativos, atualizações e funcionalidades.", "Sistemas e edições"],
    "artificial-intelligence": ["Inteligência artificial", "Área dedicada ao desenvolvimento de sistemas capazes de realizar tarefas associadas a capacidades cognitivas humanas.", "Inteligência artificial"],
    "machine-learning": ["Aprendizado de máquina", "Subcampo da IA em que os modelos aprendem padrões a partir de dados para executar tarefas específicas.", "Inteligência artificial"],
    "cloud-computing": ["Computação em nuvem", "Fornecimento sob demanda de capacidade de cálculo, armazenamento e recursos de rede pela Internet.", "Inteligência artificial"],
    "cybersecurity": ["Cibersegurança", "Práticas e tecnologias destinadas a proteger sistemas, redes e dados contra ameaças digitais.", "Inteligência artificial"],
    "economic-inflation": ["Inflação", "Aumento generalizado e persistente do nível global de preços ao longo do tempo.", "Economia e mercados"],
    "currency-exchange": ["Taxa de câmbio", "Valor de uma moeda em relação a outra, influenciado por fatores econômicos e de mercado.", "Economia e mercados"],
    "stocks": ["Ações", "Valores mobiliários que representam uma participação no capital de uma empresa, sujeitos ao marco legal aplicável.", "Economia e mercados"],
    "accounting": ["Contabilidade", "Sistema para registrar, classificar, resumir e relatar transações financeiras.", "Economia e mercados"],
    "physics": ["Física", "Estudo da matéria, da energia, do movimento, das forças e das leis que regem os fenômenos naturais.", "Ciências naturais"],
    "chemistry": ["Química", "Estudo da composição, propriedades e transformações da matéria e de suas reações.", "Ciências naturais"],
    "biology": ["Biologia", "Estudo dos organismos vivos, de sua estrutura, funções, evolução e ambientes.", "Ciências naturais"],
    "astronomy": ["Astronomia", "Estudo dos corpos celestes, do espaço e dos fenômenos fora da atmosfera terrestre.", "Ciências naturais"],
    "university-majors": ["Cursos universitários", "Áreas acadêmicas organizadas pelas universidades em diferentes matrizes curriculares e graus.", "Educação e disciplinas"],
    "academic-degrees": ["Graus acadêmicos", "Qualificações concedidas por instituições de ensino após a conclusão de um programa estruturado.", "Educação e disciplinas"],
    "scientific-method": ["Método científico", "Abordagem sistemática baseada em formulação de perguntas, hipóteses, testes e análise de resultados.", "Educação e disciplinas"],
    "inventions": ["Invenções", "Novas soluções, ferramentas ou métodos criados para resolver um problema ou desempenhar uma função específica.", "Educação e disciplinas"],
    "countries-capitals": ["Países e capitais", "Introdução aos países, suas capitais, localizações e características geográficas.", "Geografia e lugares"],
    "continents": ["Continentes", "Grandes divisões terrestres da Terra cujos limites variam conforme o modelo geográfico adotado.", "Geografia e lugares"],
    "oceans-seas": ["Oceanos e mares", "Massas de água salgada que se distinguem pela dimensão, profundidade e características geográficas.", "Geografia e lugares"],
    "rivers": ["Rios", "Cursos de água naturais continentais essenciais para os ecossistemas e o povoamento humano.", "Geografia e lugares"],
    "3d-printing": ["Impressão 3D", "Técnicas de fabricação aditiva que constroem objetos camada por camada a partir de modelos digitais.", "Indústria e produtos"],
    "raw-materials": ["Matérias-primas", "Materiais de base utilizados em processos industriais e de transformação para produzir outros bens.", "Indústria e produtos"],
    "industrial-machines": ["Maquinário industrial", "Equipamentos utilizados para produção, conformação, montagem e movimentação de materiais.", "Indústria e produtos"],
    "technical-specifications": ["Especificações técnicas", "Detalhes que descrevem as características, o desempenho e os requisitos de uso de um produto ou dispositivo.", "Indústria e produtos"],
    "olympic-sports": ["Modalidades olímpicas", "Visão geral dos esportes incluídos no programa olímpico, respectivas disciplinas e regras essenciais.", "Esportes e entretenimento"],
    "football-rules": ["Regras do futebol", "Introdução às leis gerais do futebol, à arbitragem e à estrutura das partidas.", "Esportes e entretenimento"],
    "sports-equipment": ["Equipamento esportivo", "Material utilizado para treino e competição, adequado a cada modalidade e nível técnico.", "Esportes e entretenimento"],
    "video-games": ["Videogames", "Jogos interativos executados em computadores, consoles, dispositivos móveis ou plataformas em nuvem.", "Esportes e entretenimento"]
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
