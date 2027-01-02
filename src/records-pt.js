/* Portuguese (pt-BR) localization overlay for all 682 knowledge records.
 * Additive only: leaves server/private/records-data.json and src/records-data.js untouched.
 * Preserves official global company, product, brand, and standard names.
 */
(() => {
  "use strict";
  const PT = {
  "javascript-language": [
    "JavaScript",
    "Linguagem de programação multiparadigma normalizada para interatividade na Web, navegadores e servidores; o seu núcleo é especificado em ECMAScript."
  ],
  "operating-system": [
    "Sistema operacional (OS)",
    "Software de sistema que gerencia os recursos de hardware de um computador e coordena processos, memória, arquivos e periféricos para aplicações e usuários."
  ],
  "central-processing-unit": [
    "Unidade central de processamento (CPU)",
    "Processador de uso geral que executa instruções de programas e coordena operações aritméticas, lógicas e de controlo em um sistema informático."
  ],
  "apple-inc": [
    "Apple Inc.",
    "Empresa tecnológica norte-americana que desenvolve um ecossistema de dispositivos, sistemas operacionais, software e serviços digitais, incluindo iPhone, Mac, iPad e Apple Watch."
  ],
  "hp-inc": [
    "HP Inc.",
    "Empresa norte-americana focada em computação pessoal e sistemas de impressão, fundada em Palo Alto em 1939 e reestruturada na sua forma atual após a cisão de 2015."
  ],
  "canon-inc": [
    "Canon Inc.",
    "Empresa japonesa fundada em 1937, dedicada a imagem, impressão, sistemas óticos e soluções empresariais, com sede em Ota-ku, Tóquio."
  ],
  "brand-apple": [
    "Apple",
    "Marca utilizada para dispositivos, sistemas operacionais, software e serviços da Apple Inc., distinta conceptualmente da ficha societária."
  ],
  "brand-hp": [
    "HP",
    "Marca que abrange computadores, impressoras, acessórios e soluções relacionadas; o modelo e o código de produto exatos devem ser verificados antes de confirmar especificações ou imagens."
  ],
  "brand-hp-laserjet": [
    "HP LaserJet",
    "Família de impressoras laser HP que inclui as séries LaserJet, LaserJet Pro e LaserJet Enterprise; as especificações devem corresponder ao modelo exato."
  ],
  "brand-canon": [
    "Canon",
    "Marca de produtos de imagem, impressão e ótica; na documentação devem ser sempre indicados a família de produtos e o modelo exato."
  ],
  "device-macbook-pro-14-m4": [
    "MacBook Pro de 14 polegadas (M4, 2024)",
    "Notebook da Apple apresentado em 2024 com tela Liquid Retina XDR de 14,2 polegadas e chip M4; memória, armazenamento e opções de ecrã variam consoante a configuração."
  ],
  "device-hp-laserjet-4103fdw": [
    "HP LaserJet Pro MFP 4103fdw (2Z629A)",
    "Impressora multifunções laser monocromática HP (referência 2Z629A) com impressão, cópia, digitalização e fax; a velocidade varia entre formato A4 e Letter."
  ],
  "product-apple-m4-chip": [
    "Chip Apple M4",
    "System-on-chip anunciado em maio de 2024, fabricado com processo de 3 nm de segunda geração e equipado com CPU, GPU, Neural Engine e motor multimédia."
  ],
  "product-hp-laserjet-pro-4000": [
    "Série HP LaserJet Pro 4000",
    "Família de impressoras e multifunções HP LaserJet Pro 4000/4100; a velocidade e o ciclo de trabalho mensal dependem de cada modelo individual."
  ],
  "device-canon-eos-r5-mark-ii": [
    "Câmara Canon EOS R5 Mark II",
    "Câmara mirrorless full-frame profissional com cerca de 45 megapíxeis efetivos, sensor BSI empilhado e disparo contínuo eletrônico até 30 fps."
  ],
  "product-amd-ryzen-5-9600x": [
    "Processador AMD Ryzen 5 9600X",
    "Processador de secretária Ryzen 9000 baseado na arquitetura Zen 5 com 6 núcleos, 12 threads, frequência base de 3,9 GHz e boost até 5,4 GHz."
  ],
  "graphics-processing-unit": [
    "Unidade de processamento gráfico (GPU)",
    "Processador especializado em cargas de trabalho paralelas, utilizado para renderização gráfica e aceleração computacional."
  ],
  "random-access-memory": [
    "Memória de acesso aleatório (RAM)",
    "Memória de trabalho rápida que armazena temporariamente dados e instruções necessários durante o funcionamento do sistema."
  ],
  "hard-disk-drive": [
    "Disco rígido (HDD)",
    "Dispositivo de armazenamento não volátil que grava magneticamente dados em pratos rotativos através de cabeças mecânicas."
  ],
  "solid-state-drive": [
    "Unidade de estado sólido (SSD)",
    "Dispositivo de armazenamento não volátil baseado em memória flash, sem pratos rotativos nem cabeças mecânicas."
  ],
  "nvme": [
    "Non-Volatile Memory Express (NVMe)",
    "Interface e protocolo concebidos para armazenamento não volátil, habitualmente transportados sobre PCI Express."
  ],
  "motherboard": [
    "Placa-mãe (Motherboard)",
    "Placa de circuito impresso principal que liga processador, memória, armazenamento e componentes de E/S, distribuindo energia e sinais."
  ],
  "chipset": [
    "Chipset",
    "Lógica de plataforma que coordena funções de E/S, conetividade e recursos entre o processador e os restantes componentes."
  ],
  "bios-firmware": [
    "Basic Input/Output System (BIOS)",
    "Firmware de baixo nível que inicializa o hardware no arranque e fornece mecanismos legados para carregar o sistema operacional."
  ],
  "uefi": [
    "Unified Extensible Firmware Interface (UEFI)",
    "Especificação que define interfaces e serviços normalizados entre o firmware da plataforma e o sistema operacional no arranque e execução."
  ],
  "pcie": [
    "Peripheral Component Interconnect Express (PCIe)",
    "Interligação série de alta velocidade que liga processadores ou chipsets a dispositivos internos como placas gráficas e SSD."
  ],
  "usb": [
    "Universal Serial Bus (USB)",
    "Norma de conetividade para dados, alimentação e comunicação entre anfitriões e periféricos, com várias revisões e conetores."
  ],
  "thunderbolt": [
    "Thunderbolt",
    "Interface de elevado desempenho que combina dados PCIe, sinal de vídeo e alimentação em um único cabo, consoante a revisão."
  ],
  "ethernet": [
    "Ethernet",
    "Família de normas para redes locais cabladas que define ligações físicas e transmissão de tramas sobre diferentes meios."
  ],
  "wi-fi": [
    "Wi-Fi",
    "Tecnologia de rede local sem fio baseada nas normas IEEE 802.11 e certificada pela Wi-Fi Alliance para interoperabilidade."
  ],
  "bluetooth": [
    "Bluetooth",
    "Tecnologia sem fio de curto alcance para periféricos, dados e áudio, abrangendo Bluetooth Classic e Bluetooth Low Energy."
  ],
  "file-system": [
    "Sistema de arquivos",
    "Método estruturado para nomear arquivos, armazenar metadados, recuperar conteúdos e gerenciar espaço em suportes de armazenamento."
  ],
  "kernel": [
    "Kernel do sistema operacional",
    "Componente central do sistema operacional que gerencia os recursos de hardware e fornece serviços essenciais para processos, drivers e memória."
  ],
  "virtualization": [
    "Virtualização",
    "Técnica que abstrai recursos informáticos criando ambientes lógicos isolados sobre hardware ou infraestruturas compartilhadas."
  ],
  "cloud-computing": [
    "Computação na nuvem",
    "Modelo de acesso sob demanda através da rede a recursos informáticos compartilhados e configuráveis, com aprovisionamento e medição flexíveis."
  ],
  "database": [
    "Base de dados",
    "Coleção organizada de dados gerenciada para suportar consultas, atualizações, controlo de acessos e consistência."
  ],
  "application-programming-interface": [
    "Application Programming Interface (API)",
    "Conjunto de regras e contratos que permite a um programa utilizar funcionalidades ou dados expostos por outro serviço."
  ],
  "cybersecurity": [
    "Cibersegurança",
    "Prática dedicada a proteger sistemas, redes, software e dados contra acessos não autorizados, interrupções, manipulação e danos."
  ],
  "artificial-intelligence": [
    "Inteligência artificial (IA)",
    "Disciplina que desenvolve sistemas para executar tarefas associadas a raciocínio, previsão, perceção e geração de conteúdos."
  ],
  "machine-learning": [
    "Aprendizagem automática",
    "Ramo da IA que desenvolve modelos capazes de aprender padrões a partir de dados para melhorar o desempenho em uma tarefa definida."
  ],
  "si-system": [
    "Sistema Internacional de Unidades (SI)",
    "Sistema de referência global para expressar e medir grandezas físicas com unidades, símbolos e regras coerentes."
  ],
  "measurement-uncertainty": [
    "Incerteza de medição",
    "Descrição quantitativa da dispersão dos valores razoavelmente atribuíveis a uma grandeza medida."
  ],
  "velocity": [
    "Velocidade",
    "Taxa de variação da posição de um corpo ao longo do tempo; é uma grandeza vetorial com módulo e direção."
  ],
  "acceleration": [
    "Aceleração",
    "Taxa de variação da velocidade ao longo do tempo; grandeza vetorial medida no SI em metros por segundo ao quadrado."
  ],
  "mass": [
    "Massa",
    "Propriedade física ligada à inércia e, nos modelos clássicos, à quantidade de matéria; a unidade no SI é o quilograma."
  ],
  "force": [
    "Força",
    "Interação capaz de alterar o estado de movimento ou a forma de um corpo; o efeito resultante produz aceleração segundo as leis de Newton."
  ],
  "momentum": [
    "Momento linear (Quantidade de movimento)",
    "Grandeza vetorial igual ao produto da massa pela velocidade de um corpo, descrevendo intensidade e direção do movimento."
  ],
  "work-physics": [
    "Trabalho (física)",
    "Transferência de energia que ocorre quando uma força atua ao longo de um deslocamento, proporcional à componente da força nessa direção."
  ],
  "energy-physics": [
    "Energia",
    "Grandeza física que descreve a capacidade de um sistema realizar trabalho ou transferir calor, existente em diversas formas transformáveis."
  ],
  "power-physics": [
    "Potência",
    "Rapidez com que se realiza trabalho ou se transfere energia ao longo do tempo; a sua unidade no SI é o watt."
  ],
  "density": [
    "Densidade",
    "Massa por unidade de volume; propriedade usada para caracterizar materiais e comparar a massa contida em um dado volume."
  ],
  "pressure": [
    "Pressão",
    "Força normal exercida por unidade de área; descreve a concentração de uma força sobre uma superfície ou no interior de um fluido."
  ],
  "temperature": [
    "Temperatura",
    "Grandeza física que caracteriza o estado térmico de um corpo e o sentido da transferência de calor; no SI mede-se em kelvin."
  ],
  "electric-charge": [
    "Carga elétrica",
    "Propriedade física da matéria associada às interações elétricas; pode ser positiva ou negativa e conserva-se em sistemas isolados."
  ],
  "electric-current": [
    "Corrente elétrica",
    "Taxa de passagem de carga elétrica através de uma seção de um condutor; a sua unidade no SI é o ampere."
  ],
  "voltage": [
    "Diferença de potencial elétrico (tensão)",
    "Variação de energia potencial elétrica por unidade de carga entre dois pontos, medida em volt."
  ],
  "electrical-resistance": [
    "Resistência elétrica",
    "Propriedade de um componente ou percurso elétrico que mede a oposição à passagem de corrente sob uma tensão aplicada."
  ],
  "ohms-law": [
    "Lei de Ohm",
    "Relação empírica entre tensão, corrente e resistência em componentes óhmicos em condições de funcionamento especificadas."
  ],
  "electrical-power": [
    "Potência elétrica",
    "Rapidez com que a energia elétrica é transferida ou convertida em um componente ou circuito, relacionada com tensão e corrente."
  ],
  "capacitance": [
    "Capacidade elétrica",
    "Quantidade de carga armazenada por um condensador por unidade de diferença de potencial entre os seus terminais."
  ],
  "inductance": [
    "Indutância e autoindutância",
    "Propriedade de um circuito ou bobina que relaciona corrente, fluxo magnético e força eletromotriz induzida; no SI mede-se em henry."
  ],
  "frequency": [
    "Frequência",
    "Número de ciclos ou oscilações completas por unidade de tempo, medido em hertz."
  ],
  "wavelength": [
    "Comprimento de onda",
    "Distância entre pontos sucessivos na mesma fase de uma onda periódica, como duas cristas consecutivas."
  ],
  "electromagnetic-wave": [
    "Onda eletromagnética",
    "Perturbação propagante de campos elétricos e magnéticos variáveis no tempo, capaz de se propagar no vácuo sem meio material."
  ],
  "isa": [
    "Instruction Set Architecture (ISA)",
    "Especificação que define instruções, registros, tipos de dados e comportamento arquitetural expostos pelo processador ao software."
  ],
  "microarchitecture": [
    "Microarquitetura de CPU",
    "Implementação interna com que um processador concretiza uma ISA, incluindo núcleos, caches, unidades de execução e escalonamento."
  ],
  "processor-core": [
    "Núcleo do processador",
    "Unidade de processamento interna da CPU que executa instruções e pode dispor de recursos e caches privados ou compartilhados."
  ],
  "hardware-thread": [
    "Thread de hardware",
    "Contexto de execução gerenciado por um núcleo e exposto ao sistema operacional como processador lógico; com SMT, um núcleo pode expor vários."
  ],
  "clock-frequency": [
    "Frequência de relógio da CPU",
    "Cadência dos ciclos de relógio de um componente do processador, expressa em hertz ou gigahertz; por si só não mede o desempenho."
  ],
  "instructions-per-cycle": [
    "Instruções por ciclo (IPC)",
    "Métrica que indica o número médio de instruções concluídas por ciclo de relógio segundo uma definição de medição especificada."
  ],
  "cpu-cache": [
    "Cache da CPU",
    "Memória relativamente pequena e muito rápida junto ou dentro do processador para guardar cópias de dados e instruções."
  ],
  "cache-coherence": [
    "Coerência de cache",
    "Mecanismos que mantêm consistentes as cópias de dados entre múltiplas caches quando os núcleos acedem às mesmas posições de memória."
  ],
  "instruction-pipeline": [
    "Pipeline de instruções",
    "Arquitetura que divide a execução de instruções em estágios sobrepostos para processar várias instruções em simultâneo."
  ],
  "out-of-order-execution": [
    "Execução fora de ordem (OoO)",
    "Técnica que permite às unidades de execução iniciar instruções prontas antes de outras bloqueadas, preservando a correção arquitetural."
  ],
  "branch-prediction": [
    "Previsão de saltos",
    "Mecanismo que antecipa a direção ou destino de um salto condicional para reduzir paragens na pipeline."
  ],
  "simd": [
    "Single Instruction, Multiple Data (SIMD)",
    "Modelo de processamento em que uma única instrução aplica a mesma operação a vários dados em um registro vetorial."
  ],
  "simultaneous-multithreading": [
    "Simultaneous Multithreading (SMT)",
    "Técnica que permite a um único núcleo físico gerenciar várias threads de hardware e despachar instruções de contextos distintos."
  ],
  "numa": [
    "Non-Uniform Memory Access (NUMA)",
    "Organização de sistema em que a latência de acesso à memória varia consoante a proximidade ao processador ou nó."
  ],
  "nist-ai-risk-management-framework-1-0": [
    "Estrutura de Gestão de Riscos de IA do NIST (AI RMF 1.0)",
    "Quadro voluntário do NIST que ajuda as organizações a integrar confiabilidade e gestão de risco no desenvolvimento e utilização de IA."
  ],
  "nist-superintelligence-risk-framework-draft-2-0": [
    "Rascunho da Estrutura de Riscos de Superinteligência do NIST",
    "Proposta do NIST publicada para consulta pública em dezembro de 2026 que atualiza orientações de gestão de risco de IA para sistemas avançados; não é uma norma definitiva."
  ],
  "nist-cybersecurity-framework-2-0": [
    "Estrutura de Cibersegurança do NIST 2.0 (CSF 2.0)",
    "Quadro de referência para compreender, priorizar e gerenciar risco cibernético; a versão 2.0 introduz a função Govern."
  ],
  "inflation-price-level-change": [
    "Inflação",
    "Aumento sustentado do nível geral de preços de bens e serviços ao longo do tempo, habitualmente medido pela variação percentual de um índice como o IPC."
  ],
  "gross-domestic-product-gdp": [
    "Produto Interno Bruto (PIB)",
    "Medida do valor de bens e serviços finais produzidos no território econômico de um país durante um determinado período."
  ],
  "chemical-element-iupac-definition": [
    "Elemento químico",
    "Espécie química caracterizada por átomos cujos núcleos contêm o mesmo número de prótons, definido pelo número atômico."
  ],
  "international-system-of-units-si": [
    "Sistema Internacional de Unidades (SI)",
    "Sistema internacional de referência para medições coerentes em ciência, tecnologia, indústria e comércio, baseado em sete unidades fundamentais."
  ],
  "who-health-literacy": [
    "Literacia em saúde",
    "Capacidade de pessoas e comunidades para aceder, compreender, avaliar e utilizar informações e serviços de saúde na proteção da saúde."
  ],
  "who-health-promotion": [
    "Promoção da saúde",
    "Processo que permite às pessoas aumentar o controlo sobre a sua saúde através de políticas, ambientes e serviços adequados."
  ],
  "unesco-isced-2011": [
    "Classificação Internacional Tipo da Educação (ISCED 2011)",
    "Quadro da UNESCO para classificar programas e qualificações educativas de modo a comparar sistemas de ensino a nível internacional."
  ],
  "unesco-lifelong-learning": [
    "Aprendizagem ao longo da vida",
    "Conceito que abrange a aprendizagem em todas as fases da vida, em contextos formais, não formais e informais."
  ],
  "un-m49-statistical-country-area-codes": [
    "Códigos estatísticos UN M49 para países e áreas",
    "Norma da Divisão de Estatística da ONU para identificar países, áreas e regiões para fins estatísticos internacionais."
  ],
  "wgs84-geodetic-reference-system": [
    "Sistema de Referência Geodésico WGS 84",
    "Sistema geodésico global utilizado para definir posições e coordenadas na Terra em navegação e cartografia."
  ],
  "iso-quality-management-principles": [
    "Princípios ISO de gestão da qualidade",
    "Sete princípios orientadores para o desenvolvimento e melhoria de sistemas de gestão da qualidade, centrados em clientes, liderança, processos e evidências."
  ],
  "nist-smart-manufacturing": [
    "Fabrico inteligente (Smart Manufacturing)",
    "Abordagem industrial que interliga processos de produção, dados e sistemas digitais para melhorar visibilidade, controlo e tomada de decisão."
  ],
  "ifab-laws-of-the-game-2026-27": [
    "Leis do Jogo IFAB 2026/27",
    "Regulamento oficial publicado pela IFAB para o futebol; a edição 2026/27 entra em vigor a 1 de julho de 2026."
  ],
  "olympic-charter-2026": [
    "Carta Olímpica 2026",
    "Documento fundador que codifica princípios, regras e estatutos do Movimento Olímpico e dos Jogos Olímpicos; edição em vigor desde 24 de junho de 2026."
  ],
  "esrb-video-game-rating-system": [
    "Sistema de classificação ESRB",
    "Sistema de classificação etária e descritores de conteúdo para videogames utilizado principalmente na América do Norte."
  ],
  "pegi-game-rating-system": [
    "Sistema de classificação PEGI",
    "Sistema europeu de classificação de videogames por idade (3, 7, 12, 16, 18) e descritores de conteúdo."
  ],
  "mathematical-variable": [
    "Variável matemática",
    "Símbolo, geralmente uma letra, usado para representar um valor em umérico desconhecido ou variável em uma expressão ou equação."
  ],
  "algebraic-expression": [
    "Expressão algébrica",
    "Combinação matemática de números, variáveis e operações avaliável para certos valores das variáveis, sem exigir sinal de igualdade."
  ],
  "mathematical-equation": [
    "Equação matemática",
    "Afirmação matemática que estabelece igualdade entre duas expressões; resolvê-la consiste em encontrar os valores que a satisfazem no domínio indicado."
  ],
  "mathematical-inequality": [
    "Inequação matemática",
    "Relação que compara duas grandezas através dos símbolos maior, menor, maior ou igual ou menor ou igual."
  ],
  "mathematical-function": [
    "Função matemática",
    "Relação que atribui exatamente um valor de saída a cada elemento de entrada pertencente ao domínio."
  ],
  "function-domain": [
    "Domínio de uma função",
    "Conjunto de todos os valores de entrada para os quais a função está definida e respeita as restrições da expressão."
  ],
  "function-range": [
    "Contradomínio (imagem)",
    "Conjunto de todos os valores de saída efetivamente produzidos pela função a partir dos valores admitidos no domínio."
  ],
  "ratio": [
    "Razão",
    "Comparação entre duas grandezas expressa através de divisão ou notação a:b, respeitando ordem e unidades de medida."
  ],
  "proportion": [
    "Proporção",
    "Igualdade entre duas razões ou frações, usada para verificar relações proporcionais ou determinar um valor desconhecido."
  ],
  "percentage": [
    "Percentagem",
    "Forma de expressar uma razão em base cem; 25% indica 25 partes em 100."
  ],
  "exponentiation": [
    "Potenciação",
    "Operação escrita como aⁿ, onde a é a base e n o expoente; para expoentes inteiros positivos representa multiplicação repetida."
  ],
  "logarithm": [
    "Logaritmo",
    "Expoente ao qual uma base positiva deve ser elevada para obter um determinado número positivo."
  ],
  "probability": [
    "Probabilidade",
    "Medida em umérica da verosimilhança de ocorrência de um evento, compreendida entre zero e um no modelo clássico."
  ],
  "random-variable": [
    "Variável aleatória",
    "Função que atribui um valor em umérico a cada resultado de um espaço amostral, descrita por uma distribuição de probabilidade."
  ],
  "arithmetic-mean": [
    "Média aritmética",
    "Medida de tendência central igual à soma dos valores dividida pela sua quantidade."
  ],
  "median": [
    "Mediana",
    "Valor central de um conjunto de dados ordenado, ou média dos dois valores centrais quando o número de observações é par."
  ],
  "mode-statistics": [
    "Moda (estatística)",
    "Valor ou categoria com maior frequência em um conjunto de dados; pode ser múltipla ou inexistente."
  ],
  "variance-statistics": [
    "Variância",
    "Medida de dispersão igual à média dos quadrados dos desvios em relação à média, para população ou amostra."
  ],
  "standard-deviation": [
    "Desvio-padrão",
    "Raiz quadrada da variância, medindo a dispersão em torno da média na mesma unidade dos dados."
  ],
  "correlation-coefficient": [
    "Coeficiente de correlação",
    "Medida em umérica da direção e intensidade da associação linear entre duas variáveis; o de Pearson varia entre −1 e +1."
  ],
  "algorithm": [
    "Algoritmo",
    "Sequência finita e bem definida de instruções lógicas concebida para resolver um problema ou executar um cálculo."
  ],
  "encryption": [
    "Encriptação (Criptografia)",
    "Transformação de dados legíveis em texto cifrado ilegível, recuperável apenas com a chave de desencriptação correta."
  ],
  "firewall": [
    "Firewall",
    "Sistema de segurança de rede que monitoriza e controla o tráfego de entrada e saída segundo regras definidas."
  ],
  "virtual-private-network": [
    "Rede privada virtual (VPN)",
    "Tecnologia que estabelece um túnel encriptado sobre uma rede pública para ligar em segurança dispositivos remotos ou redes privadas."
  ],
  "http-protocol": [
    "Protocolo de Transferência de Hipertexto (HTTP)",
    "Protocolo fundamental da camada de aplicação que permite a troca pedido-resposta de documentos e recursos na Web."
  ],
  "https-protocol": [
    "Protocolo Seguro de Transferência de Hipertexto (HTTPS)",
    "Extensão encriptada de HTTP executada sobre TLS para garantir confidencialidade, integridade e autenticação do servidor na Web."
  ],
  "domain-name-system": [
    "Sistema de Nomes de Domínio (DNS)",
    "Sistema hierárquico e distribuído que traduz nomes de domínio legíveis em endereços IP em uméricos utilizados pelas redes."
  ],
  "ip-address": [
    "Endereço IP",
    "Identificador lógico em umérico atribuído a cada interface de dispositivo ligada a uma rede baseada no protocolo IP."
  ],
  "interest-rate": [
    "Taxa de juro",
    "Percentagem aplicada ao capital emprestado ou obtida em depósitos durante um determinado período."
  ],
  "stock-equity": [
    "Ação (título acionário)",
    "Instrumento financeiro que representa uma participação no capital de uma empresa, com possíveis direitos a dividendos, património e voto."
  ],
  "financial-bond": [
    "Obrigação",
    "Título de dívida de rendimento fixo através do qual um investidor empresta capital a um Estado ou empresa recebendo juros periódicos."
  ],
  "supply-and-demand": [
    "Oferta e procura",
    "Princípio econômico que explica como preços e quantidades de bens e serviços resultam da interação entre vendedores e compradores."
  ],
  "monetary-policy": [
    "Política monetária",
    "Ações e instrumentos adotados por um banco central para gerenciar a oferta de moeda e as taxas de juro, apoiando a estabilidade de preços e o crescimento."
  ],
  "fiscal-policy": [
    "Política orçamental (fiscal)",
    "Utilização da despesa pública, tributação e endividamento pelo Estado para influenciar a estabilidade e o crescimento macroeconómico."
  ],
  "contract-law": [
    "Contrato",
    "Acordo juridicamente vinculativo entre duas ou mais partes que estabelece direitos e obrigações recíprocos exigíveis por lei."
  ],
  "intellectual-property": [
    "Propriedade intelectual (PI)",
    "Quadro de direitos legais que protege criações intelectuais como invenções, obras literárias e artísticas, design e marcas."
  ],
  "copyright": [
    "Direitos de autor (Copyright)",
    "Direito legal que protege obras originais literárias, artísticas, científicas e de software na sua forma de expressão fixada."
  ],
  "patent": [
    "Patente",
    "Direito exclusivo temporário concedido a uma invenção técnica nova, inventiva e industrialmente aplicável em troca da divulgação pública."
  ],
  "trademark": [
    "Marca registada",
    "Sinal distintivo como nome, logótipo ou elemento gráfico capaz de diferenciar os bens ou serviços de uma empresa dos de outras."
  ],
  "data-privacy": [
    "Privacidade de dados",
    "Princípios e quadros normativos que regulam a coleta, armazenamento, tratamento e compartilhamento de dados pessoais."
  ],
  "microsoft-corporation": [
    "Microsoft Corporation",
    "Empresa tecnológica norte-americana que desenvolve sistemas operacionais, software de produtividade, infraestrutura na nuvem, ferramentas para programadores e hardware."
  ],
  "samsung-electronics": [
    "Samsung Electronics Co., Ltd.",
    "Multinacional sul-coreana que fabrica semicondutores, chips de memória, dispositivos de consumo, telas e eletrodomésticos."
  ],
  "intel-corporation": [
    "Intel Corporation",
    "Empresa norte-americana de semicondutores que projeta e produz microprocessadores, chipsets e plataformas de computação para PC e centros de dados."
  ],
  "advanced-micro-devices": [
    "Advanced Micro Devices, Inc.",
    "Empresa norte-americana de semicondutores que concebe CPU, GPU, aceleradores adaptativos e plataformas para centros de dados."
  ],
  "nvidia-corporation": [
    "NVIDIA Corporation",
    "Empresa tecnológica norte-americana especializada em GPU, plataformas de computação paralela e infraestrutura de IA para centros de dados."
  ],
  "dell-technologies": [
    "Dell Technologies Inc.",
    "Empresa tecnológica norte-americana que fornece PC, estações de trabalho, servidores, sistemas de armazenamento e infraestrutura empresarial."
  ],
  "lenovo-group": [
    "Lenovo Group Limited",
    "Multinacional tecnológica que fabrica computadores pessoais, estações de trabalho, dispositivos inteligentes e servidores."
  ],
  "seiko-epson-corporation": [
    "Seiko Epson Corporation",
    "Empresa japonesa especializada em tecnologias de impressão e imagem, projetores, dispositivos de precisão e robótica industrial."
  ],
  "brother-industries": [
    "Brother Industries, Ltd.",
    "Empresa japonesa de eletrônica e equipamentos elétricos que produz impressoras, digitalizadores, etiquetadoras e equipamento industrial."
  ],
  "brand-microsoft": [
    "Microsoft",
    "Marca principal da Microsoft Corporation usada para sistemas operacionais, software de produtividade, serviços na nuvem e hardware."
  ],
  "brand-intel": [
    "Intel",
    "Marca comercial da Intel Corporation para famílias de processadores como Core, Core Ultra e Xeon."
  ],
  "brand-amd": [
    "AMD",
    "Marca comercial da Advanced Micro Devices, Inc. utilizada nas linhas Ryzen, EPYC, Radeon e Instinct."
  ],
  "product-microsoft-windows-11": [
    "Sistema operacional Windows 11",
    "Família de sistemas operacionais de secretária da Microsoft para PC domésticos e empresariais em arquiteturas x64 e ARM64."
  ],
  "product-nvidia-geforce-rtx": [
    "Série NVIDIA GeForce RTX",
    "Família de GPU NVIDIA para consumidores e criadores com ray tracing por hardware e núcleos Tensor para IA."
  ],
  "product-intel-core-ultra": [
    "Série de processadores Intel Core Ultra",
    "Família moderna de processadores cliente da Intel que combina núcleos CPU, gráficos integrados e unidade de processamento neural (NPU)."
  ],
  "device-intel-core-ultra-7-265k": [
    "Processador Intel Core Ultra 7 265K",
    "Processador de secretária Intel Core Ultra Série 2 com 20 núcleos (8 P-cores + 12 E-cores), socket LGA 1851 e NPU integrada."
  ],
  "device-amd-ryzen-7-9800x3d": [
    "Processador AMD Ryzen 7 9800X3D",
    "Processador de secretária Zen 5 com 8 núcleos, 16 threads e 3D V-Cache de segunda geração para um total de 96 MB de cache L3."
  ],
  "device-nvidia-geforce-rtx-4090": [
    "Placa gráfica NVIDIA GeForce RTX 4090",
    "Placa gráfica de secretária topo de linha Ada Lovelace com 16.384 núcleos CUDA e 24 GB de memória GDDR6X em barramento de 384 bits."
  ],
  "device-amd-radeon-rx-7900-xtx": [
    "Placa gráfica AMD Radeon RX 7900 XTX",
    "Placa gráfica de secretária RDNA 3 com 96 unidades de cálculo, 24 GB de memória GDDR6 em barramento de 384 bits e saídas DisplayPort 2.1."
  ],
  "device-samsung-990-pro-2tb": [
    "SSD Samsung 990 PRO NVMe M.2 (2TB)",
    "Unidade SSD interna M.2 2280 PCIe 4.0 x4 NVMe 2.0 com leitura sequencial declarada até 7.450 MB/s."
  ],
  "device-samsung-t7-shield-2tb": [
    "SSD portátil Samsung T7 Shield (2TB)",
    "Unidade SSD portátil reforçada de 2 TB com interface USB 3.2 Gen 2 (10 Gbps) e certificação IP65 contra pó e água."
  ],
  "device-dell-xps-13-9345": [
    "Notebook Dell XPS 13 (9345)",
    "Notebook compacto Copilot+ PC com processadores Snapdragon X ARM64, tela de 13,4 polegadas e duas portas USB4."
  ],
  "device-lenovo-thinkpad-x1-carbon-gen12": [
    "Lenovo ThinkPad X1 Carbon Gen 12",
    "Notebook empresarial ultraleve de 14 polegadas com processadores Intel Core Ultra (Série 1) e peso a partir de cerca de 1,09 kg."
  ],
  "device-samsung-galaxy-s24-ultra": [
    "Smartphone Samsung Galaxy S24 Ultra",
    "Smartphone topo de linha com estrutura de titânio, ecrã Dynamic AMOLED 2X de 6,8 polegadas até 120 Hz, S Pen integrada e bateria de 5.000 mAh."
  ],
  "device-dell-ultrasharp-u2724de": [
    "Monitor Dell UltraSharp 27 Thunderbolt Hub (U2724DE)",
    "Monitor de 27 polegadas IPS Black QHD (2560 × 1440) a 120 Hz com hub Thunderbolt 4 integrado e Ethernet 2.5GbE."
  ],
  "device-epson-eb-l260f-projector": [
    "Projetor Epson EB-L260F (PowerLite L260F) 3LCD",
    "Projetor laser 3LCD Full HD (1080p) de 4.600 lúmenes com fonte de luz laser classificada para 20.000 horas."
  ],
  "device-asus-rt-ax88u-pro": [
    "Roteador ASUS RT-AX88U Pro Dual-Band Wi-Fi 6",
    "Roteador dual-band Wi-Fi 6 (AX6000) equipado com duas portas 2.5GbE (WAN/LAN) e quatro portas Gigabit LAN."
  ],
  "device-epson-ecotank-et-2850": [
    "Impressora multifunções Epson EcoTank ET-2850",
    "Impressora multifunções a jato de tinta sem tinteiros (impressão/digitalização/cópia) com depósitos recarregáveis EcoTank, frente e verso automático e Wi-Fi."
  ],
  "device-brother-hl-l2460dw": [
    "Impressora laser monocromática Brother HL-L2460DW",
    "Impressora laser monocromática compacta até 36 ppm com frente e verso automático, Wi-Fi, Ethernet e USB."
  ],
  "device-brother-ads-1300": [
    "Digitalizador compacto de secretária Brother ADS-1300",
    "Digitalizador documental compacto até 30 ppm (60 ipm frente e verso) com ADF de 20 folhas e conetividade USB-C."
  ],
  "iso-iec-42001-ai-management-system": [
    "Sistema de gestão de IA ISO/IEC 42001",
    "Norma internacional que define requisitos para estabelecer, implementar, manter e melhorar um sistema de gestão de IA (AIMS)."
  ],
  "owasp-top-10-web-security": [
    "OWASP Top 10 riscos de segurança Web",
    "Documento de referência que classifica as dez categorias de risco de segurança mais críticas para aplicações Web."
  ],
  "zero-trust-architecture-nist-sp-800-207": [
    "Arquitetura Zero Trust (NIST SP 800-207)",
    "Modelo de cibersegurança que elimina a confiança implícita baseada na localização de rede e exige verificação contínua."
  ],
  "blooms-taxonomy-revised": [
    "Taxonomia de Bloom revista",
    "Quadro pedagógico que organiza objetivos cognitivos de aprendizagem em seis níveis hierárquicos, de recordar a criar."
  ],
  "open-educational-resources-oer": [
    "Recursos educativos abertos (OER)",
    "Materiais de ensino, aprendizagem e investigação em domínio público ou com licenças abertas que permitem utilização, adaptação e compartilhamento gratuitas."
  ],
  "pisa-international-assessment": [
    "Programa PISA",
    "Avaliação internacional da OCDE que mede a capacidade dos alunos de 15 anos para aplicar leitura, matemática e ciências em contextos reais."
  ],
  "iso-3166-country-codes": [
    "Códigos de país ISO 3166",
    "Norma internacional que define códigos uniformes para nomes de países, territórios dependentes e subdivisões administrativas."
  ],
  "coordinated-universal-time-utc": [
    "Tempo Universal Coordenado (UTC)",
    "Principal padrão horário internacional utilizado como referência para regular relógios e fusos horários em todo o mundo."
  ],
  "geographic-information-system-gis": [
    "Sistema de Informação Geográfica (SIG)",
    "Sistema informático para captar, armazenar, analisar e visualizar dados geográficos georreferenciados."
  ],
  "incoterms-2020-trade-rules": [
    "Regras Incoterms 2020",
    "Termos comerciais normalizados publicados pela ICC que definem as responsabilidades de comprador e vendedor quanto a entrega, custos e riscos."
  ],
  "supply-chain-management-scm": [
    "Gestão da cadeia de abastecimento (SCM)",
    "Disciplina integrada que coordena fluxos de bens, informação e recursos financeiros desde os fornecedores até aos clientes finais."
  ],
  "harmonized-system-hs-code": [
    "Sistema Harmonizado (código SH)",
    "Nomenclatura internacional normalizada desenvolvida pela OMA para classificar mercadorias transacionadas e determinar direitos aduaneiros."
  ],
  "world-anti-doping-code-wada": [
    "Código Mundial Antidopagem (WADA)",
    "Quadro normativo global que harmoniza políticas, regras e regulamentos antidopagem entre federações esportivas e países."
  ],
  "paralympic-classification-ipc": [
    "Sistema de classificação paralímpica IPC",
    "Quadro baseado em evidências que agrupa atletas paralímpicos em classes esportivas para assegurar competições justas."
  ],
  "fiba-official-basketball-rules": [
    "Regras oficiais de basquetebol FIBA",
    "Regulamento internacional que define desenrolar do jogo, dimensões do campo, tempos e arbitragem no basquetebol."
  ],
  "atom": [
    "Átomo",
    "A menor entidade que conserva a identidade de um elemento químico, composta por um núcleo positivo rodeado por elétrons."
  ],
  "molecule": [
    "Molécula",
    "Entidade eletricamente neutra formada por vários átomos ligados entre si em uma unidade molecular distinta."
  ],
  "ion": [
    "Íon",
    "Átomo ou grupo de átomos com carga elétrica líquida devido a um desequilíbrio entre cargas positivas e negativas."
  ],
  "cation": [
    "Cátion",
    "Íon de carga positiva, geralmente formado quando um átomo ou grupo perde um ou mais elétrons."
  ],
  "anion": [
    "Ânion",
    "Íon de carga negativa caracterizado por possuir mais elétrons do que prótons."
  ],
  "isotope": [
    "Isótopo",
    "Átomos do mesmo elemento com igual número atômico mas diferente número de nêutrons e número de massa."
  ],
  "atomic-number": [
    "Número atômico",
    "O número atômico Z indica os prótons no núcleo de um átomo e determina a identidade do elemento."
  ],
  "mass-number": [
    "Número de massa",
    "O número de massa A é a soma total de prótons e nêutrons no núcleo de um átomo ou nuclídeo específico."
  ],
  "relative-atomic-mass": [
    "Massa atômica relativa",
    "A massa atômica relativa Ar é a razão entre a massa média de um átomo e a unidade de massa atômica unificada."
  ],
  "proton": [
    "Próton",
    "Partícula nuclear de carga positiva; o número de prótons identifica o elemento químico."
  ],
  "neutron": [
    "Nêutron",
    "Partícula nuclear eletricamente neutra que, juntamente com os prótons, constitui o núcleo atômico."
  ],
  "electron": [
    "Elétron",
    "Partícula elementar de carga elétrica negativa; os seus estados quânticos determinam o comportamento químico do átomo."
  ],
  "chemical-compound": [
    "Composto químico",
    "Substância pura constituída por dois ou mais elementos combinados quimicamente em proporções definidas."
  ],
  "chemical-formula": [
    "Fórmula química",
    "Notação simbólica que indica os elementos presentes em uma substância e o número relativo de átomos ou unidades fórmula."
  ],
  "molecular-formula": [
    "Fórmula molecular",
    "Indica o número efetivo de átomos de cada elemento contidos em uma única molécula do composto."
  ],
  "empirical-formula": [
    "Fórmula empírica (mínima)",
    "Expressa a razão inteira mais simples entre os átomos dos elementos presentes em um composto."
  ],
  "chemical-bond": [
    "Ligação química",
    "Interação atrativa entre átomos ou grupos de átomos que permite a formação de estruturas estáveis."
  ],
  "covalent-bond": [
    "Ligação covalente",
    "Ligação baseada na compartilhamento de densidade eletrônica entre dois ou mais núcleos que mantém os átomos unidos."
  ],
  "ionic-bond": [
    "Ligação iônica",
    "Atração eletrostática entre espécies de carga oposta, tipicamente organizada em uma rede iônica."
  ],
  "electronegativity": [
    "Eletronegatividade",
    "Medida relativa da tendência de um átomo para atrair para si a densidade eletrônica de ligação."
  ],
  "oxidation-state": [
    "Estado de oxidação",
    "Valor formal que descreve o grau de oxidação de um átomo aplicando uma aproximação iônica às suas ligações."
  ],
  "oxidation": [
    "Oxidação",
    "Processo no qual o estado de oxidação aumenta e uma espécie perde um ou mais elétrons."
  ],
  "reduction": [
    "Redução",
    "Processo no qual o estado de oxidação diminui e uma espécie ganha um ou mais elétrons."
  ],
  "acid": [
    "Ácido",
    "Espécie capaz de ceder um próton segundo Brønsted ou formar ligação covalente aceitando um par de elétrons segundo Lewis."
  ],
  "base": [
    "Base química",
    "Espécie que aceita um próton segundo Brønsted ou cede um par de elétrons segundo Lewis."
  ],
  "pH": [
    "pH",
    "Grandeza logarítmica definida a partir da atividade dos íons hidrogénio em solução, usada para indicar acidez ou basicidade."
  ],
  "chemical-reaction": [
    "Reação química",
    "Processo pelo qual substâncias iniciais se transformam em novas substâncias através do rearranjo de ligações."
  ],
  "reactant": [
    "Reagente",
    "Substância presente no início de uma reação que é consumida ou transformada para formar produtos."
  ],
  "reaction-product": [
    "Produto de reação",
    "Substância formada em uma reação química, escrita convencionalmente no lado direito da equação."
  ],
  "chemical-equation": [
    "Equação química",
    "Representação simbólica de uma reação mediante fórmulas e notações que mostram reagentes, produtos e proporções."
  ],
  "balanced-chemical-equation": [
    "Equação química acertada",
    "Equação com o mesmo número de átomos de cada elemento em ambos os lados e carga total conservada."
  ],
  "stoichiometric-number": [
    "Número estequiométrico",
    "Número com sinal que expressa a quantidade de uma espécie na equação de reação: positivo para produtos e negativo para reagentes."
  ],
  "stoichiometry": [
    "Estequiometria",
    "Relações quantitativas entre reagentes e produtos nas reações químicas baseadas em uma equação acertada."
  ],
  "mole": [
    "Mole",
    "Unidade SI de quantidade de substância; uma mole contém exatamente 6,02214076×10²³ entidades elementares especificadas."
  ],
  "avogadro-constant": [
    "Constante de Avogadro",
    "Constante que fornece o número de entidades elementares em uma mole, igual exatamente a 6,02214076×10²³ mol⁻¹."
  ],
  "molar-mass": [
    "Massa molar",
    "Massa de uma mole de substância, habitualmente expressa em g/mol ou kg/mol."
  ],
  "limiting-reactant": [
    "Reagente limitante",
    "Reagente consumido primeiro segundo a equação acertada, determinando o limite teórico máximo de produto."
  ],
  "excess-reactant": [
    "Reagente em excesso",
    "Reagente fornecido acima da quantidade estequiométrica necessária, permanecendo parcialmente por reagir."
  ],
  "theoretical-yield": [
    "Rendimento teórico",
    "Quantidade máxima de produto prevista a partir do reagente limitante por cálculo estequiométrico."
  ],
  "actual-yield": [
    "Rendimento real",
    "Quantidade de produto efetivamente obtida e medida experimentalmente no final da reação."
  ],
  "percent-yield": [
    "Rendimento percentual",
    "Razão entre rendimento real e rendimento teórico multiplicada por 100%, expressa em unidades coerentes."
  ],
  "chemical-solution": [
    "Solução química",
    "Fase homogénea que contém múltiplas substâncias, com um ou mais solventes e solutos dissolvidos."
  ],
  "solute": [
    "Soluto",
    "Componente minoritário de uma solução, convencionalmente considerado dissolvido no solvente."
  ],
  "solvent": [
    "Solvente",
    "Componente que constitui o meio da solução no qual outras substâncias se dissolvem ou dispersam."
  ],
  "solubility": [
    "Solubilidade",
    "Composição de uma solução saturada em determinadas condições, indicando a quantidade máxima de soluto dissolvível."
  ],
  "amount-concentration": [
    "Concentração de substância",
    "Quantidade de um componente dividida pelo volume da solução ou mistura, frequentemente expressa em mol/L."
  ],
  "molarity": [
    "Molaridade",
    "Concentração expressa em moles de soluto por litro de solução, indicada por mol/L ou M."
  ],
  "periodic-table": [
    "Tabela periódica dos elementos",
    "Organização tabular dos elementos químicos por número atômico que evidencia a periodicidade das suas propriedades."
  ],
  "periodic-law": [
    "Lei periódica moderna",
    "Estabelece que as propriedades dos elementos se repetem periodicamente quando ordenados por número atômico crescente."
  ],
  "group-periodic-table": [
    "Grupo da tabela periódica",
    "Coluna vertical da tabela periódica; os elementos de um grupo compartilham frequentemente elétrons de valência e propriedades químicas semelhantes."
  ],
  "period-periodic-table": [
    "Período da tabela periódica",
    "Linha horizontal da tabela periódica ao longo da qual o número atômico aumenta de uma unidade em cada posição."
  ],
  "periodic-block": [
    "Bloco da tabela periódica",
    "Classificação baseada no tipo de orbital ocupado pelo elétron diferenciador: s, p, d ou f."
  ],
  "s-block": [
    "Bloco s",
    "Região em que o elétron diferenciador ocupa um orbital s, abrangendo os grupos 1 e 2 e o hélio."
  ],
  "p-block": [
    "Bloco p",
    "Região em que o elétron diferenciador ocupa um orbital p, geralmente os grupos 13 a 18 excluindo o hélio."
  ],
  "d-block": [
    "Bloco d",
    "Região central associada ao preenchimento de orbitais d, correspondendo normalmente aos grupos 3 a 12."
  ],
  "f-block": [
    "Bloco f",
    "Região associada ao preenchimento de orbitais f, frequentemente apresentada em duas linhas separadas abaixo da tabela principal."
  ],
  "alkali-metals": [
    "Metais alcalinos",
    "Elementos do grupo 1 excluindo o hidrogénio, tipicamente com um elétron de valência e elevada reatividade metálica."
  ],
  "alkaline-earth-metals": [
    "Metais alcalinoterrosos",
    "Elementos do grupo 2, que tendem a ceder dois elétrons de valência formando cátions bivalentes."
  ],
  "halogens": [
    "Halogénios",
    "Elementos do grupo 17, presentes em muitos compostos como ânions haleto com estados físicos e reatividade variados."
  ],
  "noble-gases": [
    "Gases nobres",
    "Elementos do grupo 18 com camada eletrônica externa completa, geralmente muito pouco reativos."
  ],
  "transition-element": [
    "Elemento de transição",
    "Segundo a IUPAC, elemento cujo átomo tem uma subcamada d incompleta ou pode formar um cátion com subcamada d incompleta."
  ],
  "lanthanoids": [
    "Lantanídeos",
    "Série de elementos associada ao preenchimento da subcamada 4f, exibida na primeira linha separada abaixo da tabela periódica."
  ],
  "actinoids": [
    "Actinídeos",
    "Série associada ao preenchimento da subcamada 5f, exibida na segunda linha separada abaixo da tabela periódica."
  ],
  "metalloid": [
    "Metaloide (semimetal)",
    "Classificação de elementos que combinam propriedades características de metais e não metais."
  ],
  "periodic-trends": [
    "Tendências periódicas",
    "Variações recorrentes das propriedades atômicas e químicas ao longo de períodos e grupos, explicadas pela estrutura eletrônica e blindagem."
  ],
  "atomic-radius": [
    "Raio atômico",
    "Medida do tamanho atômico derivada de distâncias entre núcleos ligados ou adjacentes consoante a definição adotada."
  ],
  "first-ionization-energy": [
    "Energia de primeira ionização",
    "Energia mínima necessária para remover um elétron de um átomo neutro isolado no estado fundamental em fase gasosa."
  ],
  "electron-affinity": [
    "Afinidade eletrônica",
    "Variação de energia associada à adição de um elétron a um átomo neutro gasoso para formar um ânion."
  ],
  "valence-electrons": [
    "Elétrons de valência",
    "Elétrons de um átomo que participam habitualmente nas ligações e determinam a sua reatividade química."
  ],
  "electron-configuration": [
    "Configuração eletrônica",
    "Descrição de como os elétrons de um átomo ou íon ocupam os níveis de energia e orbitais atômicos."
  ],
  "hydrogen-element": [
    "Hidrogénio",
    "Elemento químico de símbolo H e número atômico 1, no grupo 1, período 1 e bloco s."
  ],
  "carbon-element": [
    "Carbono",
    "Elemento químico de símbolo C e número atômico 6, no grupo 14, período 2 e bloco p."
  ],
  "nitrogen-element": [
    "Azoto (Nitrogénio)",
    "Elemento químico de símbolo N e número atômico 7, no grupo 15, período 2 e bloco p."
  ],
  "oxygen-element": [
    "Oxigénio",
    "Elemento químico de símbolo O e número atômico 8, no grupo 16, período 2 e bloco p."
  ],
  "sodium-element": [
    "Sódio",
    "Elemento químico de símbolo Na e número atômico 11, no grupo 1, período 3 e bloco s."
  ],
  "chlorine-element": [
    "Cloro",
    "Elemento químico de símbolo Cl e número atômico 17, no grupo 17, período 3 e bloco p."
  ],
  "iron-element": [
    "Ferro",
    "Elemento químico de símbolo Fe e número atômico 26, no grupo 8, período 4 e bloco d."
  ],
  "water-compound": [
    "Água",
    "Composto molecular cuja molécula contém dois átomos de hidrogénio e um átomo de oxigénio (H₂O)."
  ],
  "carbon-dioxide-compound": [
    "Dióxido de carbono",
    "Composto molecular de fórmula CO₂, formado por um átomo de carbono e dois átomos de oxigénio por molécula."
  ],
  "sodium-chloride-compound": [
    "Cloreto de sódio",
    "Composto iônico de fórmula NaCl, com razão 1:1 entre íons sódio e íons cloreto."
  ],
  "ammonia-compound": [
    "Amoníaco",
    "Composto molecular de fórmula NH₃, formado por um átomo de azoto e três átomos de hidrogénio."
  ],
  "methane-compound": [
    "Metano",
    "O hidrocarboneto alcano mais simples, de fórmula CH₄, com um átomo de carbono ligado a quatro de hidrogénio."
  ],
  "glucose-compound": [
    "D-Glicose",
    "Monossacarídeo hexose de fórmula molecular C₆H₁₂O₆; a designação D identifica uma forma estereoquímica específica."
  ],
  "metallic-bond": [
    "Ligação metálica",
    "Ligação extensa nos metais resultante da atração entre núcleos metálicos positivos e elétrons de valência deslocalizados."
  ],
  "coordinate-covalent-bond": [
    "Ligação covalente coordenada",
    "Ligação covalente em que ambos os elétrons compartilhados provêm de um único átomo doador."
  ],
  "polar-covalent-bond": [
    "Ligação covalente polar",
    "Ligação covalente com distribuição eletrônica assimétrica devido à diferença de eletronegatividade entre os átomos ligados."
  ],
  "nonpolar-covalent-bond": [
    "Ligação covalente apolar",
    "Ligação covalente em que o par eletrônico é compartilhado de forma igual ou quase igual entre os átomos."
  ],
  "lewis-structure": [
    "Estrutura de Lewis",
    "Representação bidimensional dos elétrons de valência, ligações e pares solitários em um átomo, molécula ou íon poliatômico."
  ],
  "lone-electron-pair": [
    "Par solitário (não ligante)",
    "Par de elétrons de valência associado a um único átomo e não compartilhado em uma ligação covalente."
  ],
  "octet-rule": [
    "Regra do octeto",
    "Regra orientadora segundo a qual muitos átomos dos grupos principais tendem a completar oito elétrons na camada de valência."
  ],
  "formal-charge": [
    "Carga formal",
    "Valor contábil atribuído a um átomo em uma estrutura de Lewis assumindo compartilhamento equitativa dos elétrons de ligação."
  ],
  "resonance-form": [
    "Forma de ressonância",
    "Uma das estruturas de Lewis contribuintes usadas quando uma só representação não descreve adequadamente a estrutura eletrônica."
  ],
  "bond-order": [
    "Ordem de ligação",
    "Índice teórico do grau de ligação entre dois átomos relativamente a uma ligação simples."
  ],
  "bond-length": [
    "Comprimento de ligação",
    "Distância média entre os núcleos atômicos envolvidos em uma ligação química conforme o método de medição adotado."
  ],
  "bond-dissociation-energy": [
    "Energia de dissociação de ligação",
    "Entalpia por mole necessária para quebrar homoliticamente uma determinada ligação molecular."
  ],
  "vsepr-theory": [
    "Teoria VSEPR",
    "Modelo que prevê a disposição dos pares eletrônicos em torno de um átomo central para minimizar a repulsão."
  ],
  "electron-pair-geometry": [
    "Geometria de pares eletrônicos",
    "Disposição espacial de todos os domínios eletrônicos em torno do átomo central, incluindo ligações e pares solitários."
  ],
  "molecular-geometry": [
    "Geometria molecular",
    "Disposição tridimensional dos átomos em uma molécula ou íon, considerando apenas as posições nucleares."
  ],
  "linear-molecular-geometry": [
    "Geometria molecular linear",
    "Forma em que os átomos terminais se alinham em uma reta passando pelo átomo central, com ângulo ideal de 180°."
  ],
  "trigonal-planar-geometry": [
    "Geometria trigonal plana",
    "Forma com três átomos terminais no mesmo plano em torno do átomo central e ângulos ideais de 120°."
  ],
  "tetrahedral-molecular-geometry": [
    "Geometria molecular tetraédrica",
    "Forma com quatro átomos terminais orientados para os vértices de um tetraedro, com ângulo ideal de cerca de 109,5°."
  ],
  "trigonal-pyramidal-geometry": [
    "Geometria piramidal trigonal",
    "Forma molecular com três átomos ligados a um átomo central que possui também um par solitário."
  ],
  "bent-molecular-geometry": [
    "Geometria molecular angular",
    "Forma em que os átomos terminais formam um ângulo inferior a 180° em torno do átomo central."
  ],
  "trigonal-bipyramidal-geometry": [
    "Geometria bipiramidal trigonal",
    "Forma ideal AX₅ com três átomos em posição equatorial e dois em posição axial."
  ],
  "octahedral-molecular-geometry": [
    "Geometria molecular octaédrica",
    "Forma AX₆ com seis átomos terminais em torno do átomo central a ângulos ideais de 90° e 180°."
  ],
  "square-planar-molecular-geometry": [
    "Geometria molecular quadrada plana",
    "Forma com quatro átomos terminais em um único plano a ângulos ideais de 90° e 180°."
  ],
  "bond-dipole-moment": [
    "Momento dipolar de ligação",
    "Vetor que descreve a separação de carga associada a uma ligação polar."
  ],
  "electric-dipole-moment": [
    "Momento de dipolo elétrico",
    "Grandeza vetorial que descreve a separação das cargas elétricas em um sistema."
  ],
  "molecular-polarity": [
    "Polaridade molecular",
    "Propriedade que indica se a distribuição de carga de uma molécula gera um momento dipolar líquido diferente de zero."
  ],
  "intermolecular-forces": [
    "Forças intermoleculares",
    "Interações entre entidades moleculares distintas que influenciam pontos de ebulição, condensação e solubilidade."
  ],
  "hydrogen-bond": [
    "Ligação de hidrogénio",
    "Associação entre um átomo de hidrogénio ligado a um átomo eletronegativo e outro átomo recetor."
  ],
  "dipole-dipole-interaction": [
    "Interação dipolo-dipolo",
    "Interação eletrostática entre moléculas que possuem momentos de dipolo elétrico permanentes."
  ],
  "london-dispersion-forces": [
    "Forças de dispersão de London",
    "Atrações geradas por flutuações instantâneas da nuvem eletrônica que induzem dipolos temporários."
  ],
  "van-der-waals-forces": [
    "Forças de van der Waals",
    "Conjunto de interações não covalentes entre entidades moleculares, englobando forças dipolares e de dispersão."
  ],
  "polarizability": [
    "Polarizabilidade",
    "Medida da facilidade com que a nuvem eletrônica de uma entidade molecular é distorcida por um campo elétrico."
  ],
  "chemical-equilibrium": [
    "Equilíbrio químico",
    "Estado dinâmico de uma reação reversível em que as velocidades direta e inversa se igualam e as concentrações permanecem constantes."
  ],
  "dynamic-equilibrium": [
    "Equilíbrio dinâmico",
    "Equilíbrio em que processos microscópicos opostos ocorrem à mesma velocidade mantendo constantes as propriedades macroscópicas."
  ],
  "equilibrium-constant": [
    "Constante de equilíbrio",
    "Grandeza que caracteriza a composição de equilíbrio de uma reação a uma dada temperatura."
  ],
  "reaction-quotient": [
    "Quociente de reação",
    "Expressão análoga à constante de equilíbrio calculada com as atividades ou concentrações atuais do sistema."
  ],
  "le-chatelier-principle": [
    "Princípio de Le Chatelier",
    "Regra qualitativa segundo a qual um sistema em equilíbrio responde a uma perturbação deslocando-se para a contrariar."
  ],
  "homogeneous-equilibrium": [
    "Equilíbrio homogéneo",
    "Equilíbrio químico em que todas as espécies participantes se encontram na mesma fase física."
  ],
  "heterogeneous-equilibrium": [
    "Equilíbrio heterogéneo",
    "Equilíbrio em que as espécies químicas ocupam duas ou mais fases físicas distintas."
  ],
  "chemical-kinetics": [
    "Cinética química",
    "Ramo da química que estuda velocidades de reação, fatores influentes e mecanismos moleculares."
  ],
  "reaction-rate": [
    "Velocidade de reação",
    "Variação da quantidade ou concentração de uma espécie química por unidade de tempo, normalizada pelos coeficientes estequiométricos."
  ],
  "rate-law": [
    "Lei de velocidade",
    "Relação empírica entre velocidade de reação, concentrações dos reagentes e constante cinética."
  ],
  "reaction-order": [
    "Ordem de reação",
    "Expoente ou soma dos expoentes com que as concentrações dos reagentes surgem na lei de velocidade."
  ],
  "rate-constant": [
    "Constante de velocidade",
    "Fator de proporcionalidade na lei de velocidade, dependente da temperatura e do meio reacional."
  ],
  "integrated-rate-law": [
    "Lei de velocidade integrada",
    "Relação matemática entre concentração dos reagentes e tempo obtida integrando a lei diferencial."
  ],
  "reaction-half-life": [
    "Tempo de semivida",
    "Tempo necessário para que a concentração de um reagente desça para metade do seu valor inicial."
  ],
  "collision-theory": [
    "Teoria das colisões",
    "Modelo que explica as velocidades de reação através de colisões com energia e orientação adequadas."
  ],
  "activation-energy": [
    "Energia de ativação",
    "Barreira energética necessária para atingir o estado de transição ao longo de um percurso reacional."
  ],
  "arrhenius-equation": [
    "Equação de Arrhenius",
    "Relação que liga a constante de velocidade à temperatura, energia de ativação e fator pré-exponencial."
  ],
  "reaction-mechanism": [
    "Mecanismo de reação",
    "Sequência de etapas elementares através das quais os reagentes se convertem em produtos."
  ],
  "elementary-reaction": [
    "Reação elementar",
    "Etapa molecular única de um mecanismo de reação definida pela sua molecularidade."
  ],
  "rate-determining-step": [
    "Etapa determinante da velocidade",
    "Etapa mais lenta de um mecanismo em vários passos cuja cinética governa a velocidade global da reação."
  ],
  "catalyst": [
    "Catalisador",
    "Substância que acelera uma reação oferecendo um percurso alternativo e se regenera no fim do ciclo catalítico."
  ],
  "oxidizing-agent": [
    "Agente oxidante",
    "Espécie química que oxida outra aceitando elétrons e sofrendo assim redução."
  ],
  "reducing-agent": [
    "Agente redutor",
    "Espécie química que reduz outra cedendo elétrons e sofrendo assim oxidação."
  ],
  "redox-half-reaction": [
    "Semirreação redox",
    "Equação parcial que descreve separadamente a oxidação ou redução evidenciando a transferência de elétrons."
  ],
  "electrochemical-cell": [
    "Célula eletroquímica",
    "Sistema que associa uma reação redox à transferência de carga para gerar ou utilizar energia elétrica."
  ],
  "galvanic-cell": [
    "Célula galvânica (pilha)",
    "Célula eletroquímica que produz energia elétrica aproveitando uma reação redox espontânea."
  ],
  "electrolytic-cell": [
    "Célula eletrolítica",
    "Célula eletroquímica que usa uma fonte elétrica externa para promover uma reação redox não espontânea."
  ],
  "electrode": [
    "Eletrodo",
    "Condutor eletrônico em cuja superfície ocorre transferência de carga com uma fase iônica."
  ],
  "anode": [
    "Ânodo",
    "Eletrodo onde ocorre a reação de oxidação em uma célula eletroquímica."
  ],
  "cathode": [
    "Cátodo",
    "Eletrodo onde ocorre a reação de redução em uma célula eletroquímica."
  ],
  "salt-bridge": [
    "Ponte salina",
    "Ligação iônica entre semicélulas que permite a migração de íons mantendo a neutralidade elétrica."
  ],
  "electrode-potential": [
    "Potencial de eletrodo",
    "Grandeza que expressa a tendência de uma semicélula para participar na transferência de carga face a uma referência."
  ],
  "standard-electrode-potential": [
    "Potencial padrão de eletrodo",
    "Potencial de uma semicélula medido em condições padrão relativamente a um eletrodo de referência."
  ],
  "standard-hydrogen-electrode": [
    "Eletrodo padrão de hidrogénio",
    "Eletrodo de referência convencional com potencial definido como zero volt em condições padrão."
  ],
  "cell-potential": [
    "Potencial de célula",
    "Diferença de potencial elétrico nos terminais de uma célula eletroquímica."
  ],
  "nernst-equation": [
    "Equação de Nernst",
    "Relação termodinâmica que liga o potencial de célula ao potencial padrão, temperatura e quociente de reação."
  ],
  "electrolysis": [
    "Eletrólise",
    "Utilização de corrente ou potencial elétrico para conduzir uma reação redox não espontânea."
  ],
  "faraday-constant": [
    "Constante de Faraday",
    "Carga elétrica por mole de elétrons, igual ao produto da constante de Avogadro pela carga elementar."
  ],
  "faradays-laws": [
    "Leis de Faraday da eletrólise",
    "Duas leis empíricas que relacionam a quantidade de substância transformada com a carga elétrica circulada."
  ],
  "conjugate-acid-base-pair": [
    "Par ácido-base conjugado",
    "Duas espécies químicas que diferem pela perda ou ganho de um único próton."
  ],
  "amphiprotic-species": [
    "Espécie anfiprótica",
    "Espécie química capaz de doar ou aceitar um próton consoante o parceiro de reação."
  ],
  "monoprotic-acid": [
    "Ácido monoprótico",
    "Ácido capaz de ceder apenas um próton em uma reação ácido-base de Brønsted."
  ],
  "diprotic-acid": [
    "Ácido diprótico",
    "Ácido capaz de ceder dois prótons em duas etapas sucessivas com constantes de dissociação distintas."
  ],
  "triprotic-acid": [
    "Ácido triprótico",
    "Ácido capaz de ceder três prótons em três etapas sucessivas gerando espécies conjugadas intermédias."
  ],
  "polyprotic-acid": [
    "Ácido poliprótico",
    "Ácido capaz de doar vários prótons através de equilíbrios sucessivos distintos."
  ],
  "polyprotic-base": [
    "Base poliprótica",
    "Base capaz de aceitar vários prótons em etapas sucessivas com respectivas constantes de equilíbrio."
  ],
  "acid-dissociation-constant": [
    "Constante de dissociação ácida (Ka)",
    "Constante de equilíbrio que quantifica a dissociação de um ácido a temperatura e solvente especificados."
  ],
  "base-ionization-constant": [
    "Constante de ionização básica (Kb)",
    "Constante de equilíbrio que descreve a reação de uma base com o solvente formando a sua forma conjugada."
  ],
  "pKa": [
    "pKa",
    "Grandeza logarítmica igual ao simétrico do logaritmo decimal da constante Ka."
  ],
  "pKb": [
    "pKb",
    "Grandeza logarítmica igual ao simétrico do logaritmo decimal da constante Kb."
  ],
  "water-ion-product": [
    "Produto iônico da água (Kw)",
    "Constante de equilíbrio da autoionização da água que relaciona íons hidrónio e hidróxido."
  ],
  "pOH": [
    "pOH",
    "Grandeza logarítmica usada para descrever a atividade ou concentração dos íons hidróxido."
  ],
  "neutral-aqueous-solution": [
    "Solução aquosa neutra",
    "Solução em que as atividades ou concentrações de íons hidrónio e hidróxido se equivalem."
  ],
  "strong-acid": [
    "Ácido forte",
    "Ácido que se ioniza quase totalmente em água nas condições especificadas."
  ],
  "weak-acid": [
    "Ácido fraco",
    "Ácido que se ioniza apenas parcialmente estabelecendo um equilíbrio em solução aquosa."
  ],
  "strong-base": [
    "Base forte",
    "Base que se dissocia ou reage quase totalmente em solução aquosa gerando íons hidróxido."
  ],
  "weak-base": [
    "Base fraca",
    "Base que aceita prótons apenas parcialmente estabelecendo um equilíbrio com o ácido conjugado."
  ],
  "buffer-solution": [
    "Solução tampão",
    "Solução contendo um ácido fraco e a sua base conjugada (ou vice-versa) que resiste a pequenas variações de pH."
  ],
  "buffer-capacity": [
    "Capacidade tamponante",
    "Medida da resistência de uma solução tampão a variações de pH após adição de ácidos ou bases."
  ],
  "buffer-range": [
    "Intervalo tampão",
    "Faixa de pH na qual um par tampão assegura estabilidade eficaz do pH."
  ],
  "henderson-hasselbalch-equation": [
    "Equação de Henderson-Hasselbalch",
    "Fórmula derivada do equilíbrio de um ácido fraco para estimar o pH de uma solução tampão."
  ],
  "acid-base-titration": [
    "Titulação ácido-base",
    "Método volumétrico em que uma solução de concentração conhecida é adicionada à amostra até ao ponto de equivalência."
  ],
  "titration-curve": [
    "Curva de titulação",
    "Gráfico da evolução do pH em função do volume de titulante adicionado."
  ],
  "equivalence-point": [
    "Ponto de equivalência",
    "Ponto estequiométrico em que o titulante adicionado corresponde exatamente à quantidade de analito."
  ],
  "titration-endpoint": [
    "Ponto final da titulação",
    "Ponto prático em que se interrompe a titulação mediante viragem de um indicador ou sinal instrumental."
  ],
  "acid-base-indicator": [
    "Indicador ácido-base",
    "Substância cuja cor varia em um dado intervalo de pH para evidenciar o ponto final de uma titulação."
  ],
  "neutralization-reaction": [
    "Reação de neutralização ácido-base",
    "Reação entre um ácido e uma base que em meio aquoso produz geralmente água e um sal."
  ],
  "salt-hydrolysis": [
    "Hidrólise salina",
    "Reação de íons de um sal com a água que pode tornar a solução ácida, básica ou quase neutra."
  ],
  "solubility-product-constant": [
    "Produto de solubilidade (Ksp)",
    "Constante de equilíbrio para a dissolução de um sólido iônico pouco solúvel em solução saturada."
  ],
  "molar-solubility": [
    "Solubilidade molar",
    "Quantidade de soluto dissolvida expressa em moles por litro de solução saturada."
  ],
  "saturated-solution": [
    "Solução saturada",
    "Solução em equilíbrio com o soluto não dissolvido a temperatura e pressão dadas."
  ],
  "supersaturated-solution": [
    "Solução sobressaturada",
    "Solução metaestável contendo mais soluto do que o previsto pelo equilíbrio de saturação."
  ],
  "solubility-reaction-quotient": [
    "Quociente de solubilidade (Qsp)",
    "Produto iônico calculado com as concentrações atuais para comparar com o Ksp."
  ],
  "common-ion-effect-on-solubility": [
    "Efeito do íon comum",
    "Redução da solubilidade de um sal pouco solúvel provocada pela adição de um dos íons presentes no equilíbrio."
  ],
  "selective-precipitation": [
    "Precipitação seletiva",
    "Técnica de separação baseada na precipitação preferencial de íons específicos alterando as condições."
  ],
  "pH-dependent-solubility": [
    "Solubilidade dependente do pH",
    "Variação da solubilidade total de uma substância conforme se altera o pH da solução."
  ],
  "precipitation-prediction": [
    "Previsão de precipitação",
    "Avaliação da formação eventual de um precipitado comparando o quociente Qsp com o valor de Ksp."
  ],
  "thermodynamic-system": [
    "Sistema termodinâmico",
    "Porção definida do universo escolhida para estudo e descrita pelas trocas através da sua fronteira."
  ],
  "thermodynamic-surroundings": [
    "Vizinhança termodinâmica",
    "Tudo o que se encontra fora do sistema e pode trocar matéria ou energia com ele."
  ],
  "thermodynamic-boundary": [
    "Fronteira termodinâmica",
    "Superfície real ou ideal que separa o sistema da vizinhança e define as trocas permitidas."
  ],
  "thermodynamic-universe": [
    "Universo termodinâmico",
    "Conjunto formado pelo sistema termodinâmico e pela sua vizinhança."
  ],
  "state-function": [
    "Função de estado",
    "Propriedade cuja variação entre dois estados depende apenas dos estados inicial e final e não do percurso seguido."
  ],
  "path-function": [
    "Função de percurso",
    "Grandeza de troca cujo valor depende do caminho e da forma como o processo decorre."
  ],
  "thermodynamic-equilibrium": [
    "Equilíbrio termodinâmico",
    "Estado sem forças motrizes macroscópicas para transformações térmicas, mecânicas ou químicas."
  ],
  "internal-energy-thermodynamics": [
    "Energia interna",
    "Função de estado que reúne a energia microscópica total do sistema, alterada por calor e trabalho trocados."
  ],
  "heat-thermodynamics": [
    "Calor (termodinâmica)",
    "Energia transferida através da fronteira de um sistema devido a uma diferença de temperatura."
  ],
  "first-law-of-thermodynamics": [
    "Primeira lei da termodinâmica",
    "Formulação da conservação de energia que relaciona variação da energia interna, calor e trabalho."
  ],
  "pressure-volume-work": [
    "Trabalho pressão-volume",
    "Trabalho mecânico ligado à variação de volume de um sistema contra uma pressão externa."
  ],
  "enthalpy": [
    "Entalpia",
    "Função de estado definida como H = U + pV, útil para analisar transformações a pressão constante."
  ],
  "entropy": [
    "Entropia",
    "Função de estado associada ao número de microestados acessíveis e à direção espontânea dos processos."
  ],
  "second-law-of-thermodynamics": [
    "Segunda lei da termodinâmica",
    "Estabelece que em um processo espontâneo a entropia do universo termodinâmico aumenta."
  ],
  "third-law-of-thermodynamics": [
    "Terceira lei da termodinâmica",
    "Afirma que a entropia de um cristal puro perfeito tende para zero no zero absoluto."
  ],
  "gibbs-free-energy": [
    "Energia livre de Gibbs",
    "Função de estado definida como G = H − TS para avaliar espontaneidade e equilíbrio a T e P constantes."
  ],
  "thermodynamic-spontaneity": [
    "Espontaneidade termodinâmica",
    "Tendência de um processo ocorrer sem fornecimento contínuo de energia externa, sem indicar a sua velocidade."
  ],
  "heat-capacity": [
    "Capacidade térmica",
    "Calor necessário para elevar em um grau a temperatura de todo o sistema nas condições dadas."
  ],
  "specific-heat-capacity": [
    "Calor específico",
    "Capacidade térmica referida à unidade de massa de uma substância."
  ],
  "molar-heat-capacity": [
    "Capacidade térmica molar",
    "Calor necessário para elevar em um grau a temperatura de uma mole de substância."
  ],
  "calorimetry": [
    "Calorimetria",
    "Método experimental para medir o calor trocado em transformações físicas ou reações químicas."
  ],
  "bomb-calorimeter": [
    "Bomba calorimétrica",
    "Calorímetro a volume constante utilizado para medir o calor libertado por reações de combustão."
  ],
  "reaction-enthalpy": [
    "Entalpia de reação",
    "Variação de entalpia associada a uma reação química escrita conforme os coeficientes estequiométricos."
  ],
  "standard-enthalpy-of-formation": [
    "Entalpia padrão de formação",
    "Variação de entalpia na formação de uma mole de composto a partir dos elementos nos seus estados de referência."
  ],
  "hess-law": [
    "Lei de Hess",
    "Estabelece que a entalpia global de uma reação é igual à soma das entalpias das etapas intermédias."
  ],
  "enthalpy-of-combustion": [
    "Entalpia de combustão",
    "Variação de entalpia associada à combustão completa de uma dada quantidade de substância."
  ],
  "phase-transition-enthalpy": [
    "Entalpia de transição de fase",
    "Variação de entalpia que acompanha mudanças de estado como fusão, vaporização ou sublimação."
  ],
  "ideal-gas": [
    "Gás ideal",
    "Modelo de gás com partículas de volume desprezável sem interações intermoleculares, descrito por pV = nRT."
  ],
  "ideal-gas-law": [
    "Lei dos gases ideais",
    "Equação de estado que relaciona pressão, volume, moles e temperatura absoluta: pV = nRT."
  ],
  "molar-gas-constant": [
    "Constante universal dos gases",
    "Constante de proporcionalidade na equação de estado dos gases ideais."
  ],
  "boyles-law": [
    "Lei de Boyle",
    "A temperatura constante a pressão de uma dada quantidade de gás ideal é inversamente proporcional ao volume."
  ],
  "charles-law": [
    "Lei de Charles",
    "A pressão constante o volume de um gás ideal é diretamente proporcional à temperatura absoluta em kelvin."
  ],
  "gay-lussacs-law": [
    "Lei de Gay-Lussac",
    "A volume constante a pressão de um gás ideal é diretamente proporcional à temperatura absoluta."
  ],
  "avogadros-gas-law": [
    "Lei de Avogadro",
    "A temperatura e pressão constantes o volume de um gás ideal é proporcional ao número de moles."
  ],
  "combined-gas-law": [
    "Lei combinada dos gases",
    "Relação que combina variações de pressão, volume e temperatura para uma quantidade fixa de gás ideal."
  ],
  "daltons-law-of-partial-pressures": [
    "Lei de Dalton das pressões parciais",
    "A pressão total de uma mistura de gases ideais não reagentes equivale à soma das pressões parciais."
  ],
  "partial-pressure": [
    "Pressão parcial",
    "Contribuição de um único componente de uma mistura gasosa para a pressão total."
  ],
  "real-gas": [
    "Gás real",
    "Gás em que o volume próprio das partículas e as forças intermoleculares provocam desvios do modelo ideal."
  ],
  "compressibility-factor": [
    "Fator de compressibilidade",
    "Grandeza adimensional Z = pV_m/(RT) que compara o comportamento de um gás real com o ideal."
  ],
  "van-der-waals-equation": [
    "Equação de van der Waals",
    "Equação de estado aproximada para gases reais que corrige atrações intermoleculares e volume finito das partículas."
  ],
  "standard-state-chemistry": [
    "Estado padrão (química)",
    "Estado de referência convencional usado para definir propriedades termodinâmicas e atividades."
  ],
  "standard-pressure-chemistry": [
    "Pressão padrão",
    "Pressão convencional de referência em sistemas químicos, fixada pela IUPAC em 10⁵ Pa (1 bar)."
  ],
  "standard-temperature-and-pressure": [
    "Temperatura e pressão padrão (STP)",
    "Condições de referência IUPAC para gases correspondentes a 273,15 K e 10⁵ Pa."
  ],
  "standard-molar-volume": [
    "Volume molar padrão de um gás",
    "Volume ocupado por uma mole de gás a temperatura e pressão especificadas."
  ],
  "kinematics": [
    "Cinemática",
    "Descreve posição, deslocamento, velocidade e aceleração de um corpo face a um referencial sem analisar as suas causas."
  ],
  "dynamics": [
    "Dinâmica",
    "Estuda como e por que o movimento varia analisando forças, momentos, massa e quantidade de movimento."
  ],
  "inertial-reference-frame": [
    "Referencial inercial",
    "Sistema não acelerado no qual um corpo isolado permanece em repouso ou em movimento retilíneo uniforme."
  ],
  "projectile-motion": [
    "Movimento parabólico (de projétil)",
    "Movimento ideal decomposto em uma componente horizontal uniforme e noutra vertical uniformemente acelerada pela gravidade."
  ],
  "free-fall-motion": [
    "Queda livre",
    "Movimento em que a gravidade é a única força considerada a atuar sobre o corpo, desprezando a resistência do ar."
  ],
  "inertia": [
    "Inércia",
    "Propriedade da matéria pela qual uma variação de velocidade requer uma força resultante não nula."
  ],
  "newtons-first-law-of-motion": [
    "Primeira lei de Newton",
    "Um corpo mantém o estado de repouso ou movimento retilíneo uniforme se a força resultante externa for nula."
  ],
  "newtons-second-law-of-motion": [
    "Segunda lei de Newton",
    "Relaciona a força resultante com a derivada do momento linear, reduzindo-se a ΣF = ma para massa constante."
  ],
  "newtons-third-law-of-motion": [
    "Terceira lei de Newton",
    "A cada ação corresponde uma reação igual e oposta exercida sobre o outro corpo."
  ],
  "weight": [
    "Peso",
    "Força gravitacional que atua sobre um corpo, aproximada junto à superfície terrestre por W = mg."
  ],
  "normal-force": [
    "Força normal",
    "Força de contacto exercida perpendicularmente por uma superfície sobre o corpo nela apoiado."
  ],
  "tension-force": [
    "Tensão (força)",
    "Força de contacto transmitida ao longo de uma corda ou cabo esticado na direção do eixo da ligação."
  ],
  "static-friction": [
    "Atrito estático",
    "Força que impede o deslizamento relativo entre superfícies em contacto quando existe tendência ao movimento."
  ],
  "kinetic-friction": [
    "Atrito cinético",
    "Força paralela à superfície de contacto que se opõe ao deslizamento relativo em curso."
  ],
  "drag-force": [
    "Força de arrasto",
    "Força aerodinâmica ou hidrodinâmica resultante do movimento relativo de um corpo através de um fluido."
  ],
  "terminal-speed": [
    "Velocidade terminal",
    "Velocidade constante atingida quando o arrasto equilibra as restantes forças na direção do movimento."
  ],
  "uniform-circular-motion": [
    "Movimento circular uniforme",
    "Movimento ao longo de uma circunferência a rapidez constante com aceleração centrípeta dirigida para o centro."
  ],
  "centripetal-acceleration": [
    "Aceleração centrípeta",
    "Aceleração orientada para o centro de curvatura que explica a variação contínua da direção da velocidade."
  ],
  "centripetal-force": [
    "Força centrípeta",
    "Força radial resultante dirigida para o centro de uma trajetória circular."
  ],
  "translational-kinetic-energy": [
    "Energia cinética translacional",
    "Energia mecânica associada ao movimento de translação, igual a ½mv² na mecânica clássica."
  ],
  "gravitational-potential-energy": [
    "Energia potencial gravitacional",
    "Energia associada à interação entre massas em um campo gravitacional."
  ],
  "elastic-potential-energy": [
    "Energia potencial elástica",
    "Energia armazenada em um corpo elástico deformado que tende a regressar ao equilíbrio."
  ],
  "conservative-force": [
    "Força conservativa",
    "Força cujo trabalho entre dois pontos depende apenas das posições inicial e final e não do percurso."
  ],
  "nonconservative-force": [
    "Força não conservativa",
    "Força cujo trabalho depende do percurso seguido, como acontece com o atrito."
  ],
  "work-energy-theorem": [
    "Teorema da energia cinética",
    "Estabelece que o trabalho total realizado sobre um corpo equivale à variação da sua energia cinética."
  ],
  "conservation-of-mechanical-energy": [
    "Conservação da energia mecânica",
    "A soma das energias cinética e potencial mantém-se constante na ausência de trabalho de forças não conservativas."
  ],
  "impulse": [
    "Impulso",
    "Integral no tempo da força resultante, igual à variação do momento linear do corpo."
  ],
  "conservation-of-linear-momentum": [
    "Conservação do momento linear",
    "O momento linear total de um sistema isolado permanece constante na ausência de impulsos externos."
  ],
  "elastic-collision": [
    "Colisão elástica",
    "Colisão na qual se conservam tanto o momento linear total como a energia cinética total."
  ],
  "inelastic-collision": [
    "Colisão inelástica",
    "Colisão na qual se conserva o momento linear mas parte da energia cinética se converte noutras formas."
  ],
  "center-of-mass": [
    "Centro de massa",
    "Posição média ponderada pela massa que descreve o movimento translacional global de um sistema."
  ],
  "rotational-motion": [
    "Movimento de rotação",
    "Movimento descrito pela alteração da orientação de um corpo em torno de um eixo mediante grandezas angulares."
  ],
  "angular-displacement": [
    "Deslocamento angular",
    "Variação da posição angular de um corpo em um intervalo, expressa geralmente em radianos."
  ],
  "angular-velocity": [
    "Velocidade angular",
    "Rapidez de variação da posição angular e direção do eixo de rotação."
  ],
  "angular-acceleration": [
    "Aceleração angular",
    "Taxa de variação temporal da velocidade angular."
  ],
  "torque": [
    "Binário (Momento de força)",
    "Grandeza que mede o efeito rotacional de uma força em relação a um ponto ou eixo."
  ],
  "moment-of-inertia": [
    "Momento de inércia",
    "Medida da resistência de um corpo às variações da velocidade angular em torno de um eixo específico."
  ],
  "angular-momentum": [
    "Momento angular",
    "Análogo rotacional do momento linear em relação a um ponto ou eixo de referência."
  ],
  "conservation-of-angular-momentum": [
    "Conservação do momento angular",
    "O momento angular total permanece constante quando o momento das forças externas é nulo."
  ],
  "universal-gravitation": [
    "Gravitação universal",
    "Lei de Newton segundo a qual duas massas se atraem proporcionalmente ao produto das massas e inversamente ao quadrado da distância."
  ],
  "gravitational-field": [
    "Campo gravitacional",
    "Vetor que descreve a força gravitacional por unidade de massa de prova em cada ponto do espaço."
  ],
  "orbital-motion": [
    "Movimento orbital",
    "Movimento em torno de um corpo central em que a gravidade fornece a força necessária para curvar a trajetória."
  ],
  "orbital-speed": [
    "Velocidade orbital",
    "Velocidade ao longo de uma órbita determinada pela massa do corpo central e pela forma da trajetória."
  ],
  "escape-speed": [
    "Velocidade de escape",
    "Velocidade inicial mínima ideal para escapar indefinidamente ao campo gravitacional sem propulsão adicional."
  ],
  "conservation-of-electric-charge": [
    "Conservação da carga elétrica",
    "A soma algébrica das cargas elétricas em um sistema isolado permanece constante."
  ],
  "conductors-and-insulators": [
    "Condutores e isolantes elétricos",
    "Os condutores permitem o movimento fácil de portadores de carga, enquanto os isolantes o dificultam fortemente."
  ],
  "electrostatic-induction": [
    "Indução eletrostática",
    "Redistribuição de carga em um corpo provocada pela proximidade de outro objeto carregado sem contacto."
  ],
  "coulombs-law": [
    "Lei de Coulomb",
    "Determina módulo e direção da força eletrostática entre duas cargas pontuais."
  ],
  "electric-field": [
    "Campo elétrico",
    "Vetor definido pela força elétrica sobre uma pequena carga de prova positiva dividida por essa carga."
  ],
  "electric-field-superposition": [
    "Sobreposição de campos elétricos",
    "O campo elétrico total gerado por várias cargas é a soma vetorial das contribuições individuais."
  ],
  "electric-field-lines": [
    "Linhas de campo elétrico",
    "Representação gráfica que visualiza a direção e a intensidade relativa do campo elétrico."
  ],
  "electric-dipole-system": [
    "Sistema de dipolo elétrico",
    "Par de cargas iguais e opostas separadas por uma pequena distância."
  ],
  "electric-flux": [
    "Fluxo elétrico",
    "Medida do campo elétrico que atravessa uma superfície em função da intensidade, área e orientação."
  ],
  "gauss-law": [
    "Lei de Gauss para a eletricidade",
    "Relaciona o fluxo elétrico líquido através de uma superfície fechada com a carga líquida envolvida."
  ],
  "electrostatic-equilibrium": [
    "Equilíbrio eletrostático em um condutor",
    "Condição em que as cargas livres estabilizaram e não circula qualquer corrente líquida."
  ],
  "electric-potential-energy": [
    "Energia potencial elétrica",
    "Energia associada à posição relativa das cargas em um sistema elétrico."
  ],
  "electric-potential": [
    "Potencial elétrico",
    "Grandeza escalar igual à energia potencial elétrica por unidade de carga de prova positiva."
  ],
  "equipotential-surfaces": [
    "Superfícies equipotenciais",
    "Superfícies sobre as quais o potencial elétrico apresenta o mesmo valor em todos os pontos."
  ],
  "dielectric-material": [
    "Material dielétrico",
    "Material isolante que se polariza sob um campo elétrico reduzindo a sua intensidade interna."
  ],
  "resistivity": [
    "Resistividade elétrica",
    "Propriedade intrínseca de um material que mede a sua oposição à passagem de corrente."
  ],
  "electromotive-force": [
    "Força eletromotriz (fem)",
    "Energia fornecida por um gerador por unidade de carga através de processos não eletrostáticos."
  ],
  "series-circuit": [
    "Circuito em série",
    "Ligação em um único percurso atravessado pela mesma corrente em todos os componentes."
  ],
  "parallel-circuit": [
    "Circuito em paralelo",
    "Ligação entre os mesmos dois nós em que cada ramo compartilhamento a mesma tensão."
  ],
  "kirchhoffs-laws": [
    "Leis de Kirchhoff",
    "Regras dos nós e das malhas fundamentais para análise de circuitos elétricos."
  ],
  "magnetic-field": [
    "Campo magnético",
    "Vetor que descreve os efeitos magnéticos produzidos por cargas em movimento, correntes e ímanes."
  ],
  "lorentz-force": [
    "Força de Lorentz",
    "Força total exercida pelos campos elétrico e magnético sobre uma carga elétrica em movimento."
  ],
  "magnetic-force-on-current-carrying-conductor": [
    "Força magnética em um condutor com corrente",
    "Força experimentada por um fio percorrido por corrente imerso em um campo magnético."
  ],
  "magnetic-torque-on-current-loop": [
    "Momento magnético em uma espira",
    "Binário que tende a alinhar o momento de dipolo magnético de uma espira com o campo externo."
  ],
  "hall-effect": [
    "Efeito de Hall",
    "Acumulação transversal de carga em um condutor com corrente imerso em um campo magnético."
  ],
  "biot-savart-law": [
    "Lei de Biot-Savart",
    "Permite calcular a contribuição infinitesimal de uma corrente estacionária para o campo magnético."
  ],
  "ampere-law": [
    "Lei de Ampère",
    "Relaciona a circulação do campo magnético em um percurso fechado com a corrente envolvida."
  ],
  "solenoid": [
    "Solenoide",
    "Fio condutor enrolado em espiras helicoidais próximas que gera um campo magnético quase uniforme no interior."
  ],
  "magnetic-flux": [
    "Fluxo magnético",
    "Medida escalar do campo magnético que atravessa uma dada superfície."
  ],
  "faradays-law": [
    "Lei de Faraday da indução eletromagnética",
    "Estabelece que a fem induzida é igual ao simétrico da derivada temporal do fluxo magnético concatenado."
  ],
  "lenzs-law": [
    "Lei de Lenz",
    "Determina o sentido da corrente induzida de forma a opor-se à variação de fluxo que a gerou."
  ],
  "electromagnetic-induction": [
    "Indução eletromagnética",
    "Geração de uma força eletromotriz devida à variação do fluxo magnético associado a um circuito."
  ],
  "self-inductance": [
    "Coeficiente de autoindução",
    "Propriedade de um circuito induzir uma fem em si próprio quando a sua corrente varia."
  ],
  "magnetic-field-energy": [
    "Energia armazenada no campo magnético",
    "Energia acumulada em um indutor com corrente, igual a ½LI² no caso linear."
  ],
  "maxwells-equations": [
    "Equações de Maxwell",
    "Quatro equações fundamentais que descrevem campos elétricos, magnéticos e ondas eletromagnéticas."
  ],
  "oscillatory-motion": [
    "Movimento oscilatório",
    "Movimento periódico ou quase periódico de vai e vem em torno de uma posição de equilíbrio."
  ],
  "periodic-motion": [
    "Movimento periódico",
    "Movimento em que um sistema repete o seu estado em intervalos de tempo iguais chamados período."
  ],
  "simple-harmonic-motion": [
    "Movimento harmónico simples",
    "Oscilação ideal com força restauradora proporcional ao deslocamento face ao equilíbrio."
  ],
  "oscillation-amplitude": [
    "Amplitude de oscilação",
    "Deslocamento máximo relativamente à posição de equilíbrio durante o movimento oscilatório."
  ],
  "oscillation-period": [
    "Período de oscilação",
    "Intervalo de tempo necessário para completar um ciclo oscilatório inteiro."
  ],
  "oscillation-frequency": [
    "Frequência de oscilação",
    "Número de oscilações completas efetuadas por unidade de tempo."
  ],
  "angular-frequency": [
    "Frequência angular",
    "Velocidade de variação da fase angular em um movimento periódico ou onda sinusoidal."
  ],
  "phase-of-oscillation": [
    "Fase de oscilação",
    "Grandeza angular que especifica o estado instantâneo de um ciclo oscilatório."
  ],
  "spring-mass-oscillator": [
    "Oscilador massa-mola",
    "Sistema mecânico regido pela lei de Hooke no regime elástico linear."
  ],
  "simple-pendulum": [
    "Pêndulo simples",
    "Massa pontual suspensa em um fio inextensível sem massa que oscila sob ação da gravidade."
  ],
  "damped-oscillation": [
    "Oscilação amortecida",
    "Oscilação cuja amplitude decresce ao longo do tempo devido à dissipação de energia."
  ],
  "forced-oscillation": [
    "Oscilação forçada",
    "Resposta de um sistema oscilante submetido a uma força externa periódica."
  ],
  "resonance-in-oscillatory-systems": [
    "Ressonância",
    "Amplificação da resposta de um sistema quando a frequência forçada se aproxima de uma frequência natural."
  ],
  "energy-in-simple-harmonic-motion": [
    "Energia no movimento harmónico simples",
    "Troca contínua entre energia cinética e potencial elástica mantendo constante a energia mecânica total."
  ],
  "mechanical-wave": [
    "Onda mecânica",
    "Perturbação que se propaga em um meio material elástico transportando energia e informação."
  ],
  "traveling-wave": [
    "Onda progressiva",
    "Perturbação que avança no espaço ao longo do tempo propagando a forma de onda."
  ],
  "transverse-wave": [
    "Onda transversal",
    "Onda em que a perturbação é perpendicular à direção de propagação."
  ],
  "longitudinal-wave": [
    "Onda longitudinal",
    "Onda em que a perturbação é paralela à direção de propagação, com compressões e rarefações."
  ],
  "wave-speed": [
    "Velocidade de propagação da onda",
    "Rapidez com que uma dada fase ou perturbação avança no meio."
  ],
  "sinusoidal-wave-function": [
    "Função de onda sinusoidal",
    "Representação matemática de uma onda periódica sinusoidal em função da posição e do tempo."
  ],
  "superposition-principle-waves": [
    "Princípio da sobreposição de ondas",
    "Em um meio linear, a perturbação resultante é a soma algébrica das ondas individuais."
  ],
  "wave-interference": [
    "Interferência de ondas",
    "Sobreposição de duas ou mais ondas que pode ser construtiva ou destrutiva conforme a fase."
  ],
  "standing-wave": [
    "Onda estacionária",
    "Configuração espacial produzida pela sobreposição de ondas iguais propagando-se em sentidos opostos."
  ],
  "nodes-and-antinodes": [
    "Nós e ventres",
    "Nas ondas estacionárias, os nós têm amplitude nula enquanto os ventres apresentam amplitude máxima."
  ],
  "wave-power": [
    "Potência transportada por uma onda",
    "Energia transferida por unidade de tempo através de uma seção do meio."
  ],
  "sound-wave": [
    "Onda sonora",
    "Perturbação mecânica elástica que se propaga na matéria, tipicamente longitudinal nos fluidos."
  ],
  "speed-of-sound": [
    "Velocidade do som",
    "Velocidade de propagação de uma onda acústica determinada pela elasticidade, densidade e temperatura do meio."
  ],
  "sound-intensity-level": [
    "Intensidade sonora e nível sonoro",
    "Potência acústica por unidade de área e respectiva medida logarítmica em decibéis."
  ],
  "beat-frequency": [
    "Frequência de batimento",
    "Variação periódica da intensidade sonora resultante da sobreposição de ondas com frequências próximas."
  ],
  "doppler-effect": [
    "Efeito Doppler",
    "Alteração da frequência percebida causada pelo movimento relativo entre fonte e observador."
  ],
  "nature-of-light": [
    "Natureza da luz",
    "Radiação eletromagnética descritível por modelos ondulatórios ou de raios."
  ],
  "geometric-optics": [
    "Ótica geométrica",
    "Descreve a propagação da luz através de raios retilíneos sujeitos a reflexão e refração."
  ],
  "law-of-reflection": [
    "Lei da reflexão",
    "Estabelece a igualdade entre o ângulo de incidência e o ângulo de reflexão relativamente à normal."
  ],
  "plane-mirror-image": [
    "Imagem em um espelho plano",
    "Imagem virtual, direita, simétrica e do mesmo tamanho que o objeto real."
  ],
  "spherical-mirrors": [
    "Espelhos esféricos",
    "Superfícies refletoras côncavas ou convexas obtidas a partir de porções de esfera."
  ],
  "refraction": [
    "Refração da luz",
    "Alteração da direção de um raio luminoso ao atravessar meios com diferente índice de refração."
  ],
  "snells-law": [
    "Lei de Snell",
    "Relaciona os ângulos de incidência e refração com os índices de refração dos dois meios."
  ],
  "refractive-index": [
    "Índice de refração",
    "Razão adimensional entre a velocidade da luz no vácuo e no meio transparente."
  ],
  "total-internal-reflection": [
    "Reflexão interna total",
    "Fenômeno em que a luz é totalmente refletida acima do ângulo crítico ao passar para um meio opticamente menos denso."
  ],
  "dispersion-of-light": [
    "Dispersão da luz",
    "Dependência do índice de refração face ao comprimento de onda que separa as cores da luz policromática."
  ],
  "huygens-principle": [
    "Princípio de Huygens",
    "Cada ponto de uma frente de onda atua como fonte de ondas esféricas secundárias que determinam a frente seguinte."
  ],
  "polarization-of-light": [
    "Polarização da luz",
    "Orientação da oscilação do campo elétrico em uma onda eletromagnética transversal."
  ],
  "thin-lens-equation": [
    "Equação das lentes delgadas",
    "Relaciona distância focal, distância do objeto e distância da imagem em uma lente delgada."
  ],
  "optical-magnification": [
    "Ampliação ótica",
    "Razão entre o tamanho da imagem formada por um sistema ótico e o tamanho do objeto."
  ],
  "optical-interference": [
    "Interferência ótica",
    "Alternância de franjas claras e escuras resultante da sobreposição de ondas luminosas coerentes."
  ],
  "young-double-slit-experiment": [
    "Experiência da dupla fenda de Young",
    "Demonstração clássica da interferência luminosa através de duas fendas paralelas coerentes."
  ],
  "diffraction": [
    "Difração",
    "Desvio e alargamento de uma frente de onda ao contornar obstáculos ou atravessar aberturas estreitas."
  ],
  "diffraction-grating": [
    "Rede de difração",
    "Elemento ótico com múltiplas fendas paralelas equidistantes usado para decompor a luz nos seus espetros."
  ],
  "asustek-computer": [
    "ASUSTeK Computer Inc. (ASUS)",
    "Empresa multinacional taiwanesa de tecnologia que fabrica notebooks, placas-mãe, placas gráficas, monitores e roteadores sem fio."
  ],
  "device-dell-xps-15": [
    "Dell XPS 15 (9530)",
    "Notebook profissional de 15,6 polegadas com processadores Intel Core de 13.ª geração, GPU NVIDIA GeForce RTX série 40 e tela FHD+ ou 3,5K OLED."
  ],
  "device-asus-rt-ax88u": [
    "Roteador ASUS RT-AX88U Wi-Fi 6",
    "Roteador Wi-Fi 6 (802.11ax) AX6000 de banda dupla com processador quad-core a 1,8 GHz, 8 portas Gigabit LAN, 1 porta WAN e 2 portas USB 3.1 Gen 1."
  ],
  "device-nvidia-geforce-rtx-4080": [
    "NVIDIA GeForce RTX 4080 (16GB GDDR6X)",
    "Placa gráfica com arquitetura NVIDIA Ada Lovelace, 9.728 núcleos CUDA, 16 GB GDDR6X em barramento de 256 bits, DLSS 3 e codificadores AV1."
  ],
  "device-epson-ecotank-l3250": [
    "Epson EcoTank L3250",
    "Impressora multifunções sem fio EcoTank (impressão, digitalização e cópia) com tanques recarregáveis, resolução até 5.760 × 1.440 dpi, Wi-Fi e Wi-Fi Direct."
  ],
  "device-brother-hl-l2350dw": [
    "Brother HL-L2350DW",
    "Impressora laser monocromática compacta até 32 ppm (30 ppm A4) com impressão frente e verso automática, bandeja de 250 folhas, Wi-Fi, Wi-Fi Direct e USB 2.0."
  ],
  "large-language-model": [
    "Modelo de linguagem grande (LLM)",
    "Modelo de aprendizado profundo geralmente baseado na arquitetura Transformer, treinado em grandes corpora de texto para compreender e gerar linguagem humana, resumir e raciocinar."
  ],
  "retrieval-augmented-generation": [
    "Geração aumentada por recuperação (RAG)",
    "Arquitetura que combina a busca de trechos em uma base de conhecimento externa com a geração via LLM para fundamentar respostas em fontes verificáveis e reduzir alucinações."
  ],
  "neural-processing-unit": [
    "Unidade de processamento neural (NPU)",
    "Acelerador de hardware dedicado integrado ao processador para executar inferência de redes neurais e operações matriciais com alta eficiência energética no dispositivo."
  ],
  "docker": [
    "Docker",
    "Plataforma de software para empacotar aplicações e suas dependências em contêineres isolados e leves que compartilham o núcleo do sistema hospedeiro, garantindo execução consistente."
  ],
  "kubernetes": [
    "Kubernetes",
    "Plataforma de código aberto para orquestração de contêineres que automatiza implantação, escalonamento, descoberta de serviços e autorrecuperação em clusters de servidores."
  ],
  "quantitative-easing": [
    "Afrouxamento quantitativo (QE)",
    "Política monetária em que um banco central cria reservas para comprar títulos públicos de longo prazo ou outros ativos, reduzindo juros longos quando os curtos estão próximos de zero. Exemplo: compras do Federal Reserve após 2008 e em 2020; QE do Banco do Japão desde 2001."
  ],
  "compound-annual-growth-rate": [
    "Taxa de crescimento anual composta (CAGR)",
    "Taxa anual constante pela qual um investimento ou métrica cresce do valor inicial ao final ao longo de n anos: CAGR = (Ending Value / Beginning Value)^(1/n) - 1. Exemplo: crescer de US$ 1.000 para US$ 2.000 em 5 anos resulta em CAGR de cerca de 14,87%."
  ],
  "sovereign-wealth-fund": [
    "Fundo soberano de riqueza (SWF)",
    "Fundo de investimento estatal que aplica a poupança nacional (de receitas de commodities ou reservas cambiais) em ativos financeiros e reais no longo prazo. Exemplo: Fundo de Pensões Global da Noruega e ADIA, orientados pelos Princípios de Santiago apoiados pelo IMF."
  ],
  "crispr-cas9": [
    "CRISPR-Cas9",
    "Ferramenta de edição genômica adaptada de um sistema imunitário bacteriano em que um RNA guia direciona a enzima Cas9 para cortar uma sequência específica de DNA e desativar, corrigir ou inserir genes. Aplicações: terapia genética e melhoramento de culturas; o Casgevy (anemia falciforme) foi aprovado no Reino Unido (nov. 2023) e pela FDA dos EUA (dez. 2023)."
  ],
  "mrna-vaccine": [
    "Vacina de mRNA",
    "Vacina que entrega RNA mensageiro (geralmente em nanopartículas lipídicas) para que as células produzam brevemente um antígeno inofensivo e treinem o sistema imunológico sem entrar no núcleo nem alterar o DNA. Aplicações: vacinas Pfizer-BioNTech e Moderna contra a COVID-19, além de pesquisas em gripe, RSV e câncer."
  ],
  "quantum-entanglement": [
    "Emaranhamento quântico",
    "Fenômeno quântico no qual duas ou mais partículas compartilham um estado conjunto de modo que suas medições permanecem correlacionadas a qualquer distância, sem permitir comunicação mais rápida que a luz. Aplicações: computação quântica, criptografia quântica e teletransporte quântico (Prêmio Nobel de Física 2022 para Aspect, Clauser e Zeilinger)."
  ],
  "polymerase-chain-reaction": [
    "Reação em cadeia da polimerase (PCR)",
    "Técnica laboratorial inventada por Kary Mullis em 1983 que amplifica exponencialmente um segmento específico de DNA por meio de ciclos térmicos repetidos e da enzima DNA polimerase. Aplicações: diagnósticos RT-PCR (como SARS-CoV-2), perícia forense, testes genéticos e pesquisa em biologia molecular."
  ],
  "scientific-method": [
    "Método científico",
    "Processo sistemático de investigação empírica que geralmente envolve observar, formular uma pergunta e uma hipótese testável, experimentar, analisar dados, tirar conclusões e divulgar resultados para revisão por pares e replicação. Exemplo: testar se o crescimento das plantas depende da luz com experimentos controlados e publicar os resultados para revisão por pares."
  ],
  "cognitive-load-theory": [
    "Teoria da carga cognitiva",
    "Teoria de design instrucional proposta por John Sweller em 1988 segundo a qual a memória de trabalho é limitada, devendo o ensino reduzir a carga desnecessária (extrínseca) e apoiar o esforço mental necessário à aprendizagem. Exemplo: substituir um slide poluído por um diagrama claro e narração breve para evitar sobrecarga cognitiva."
  ],
  "constructivism-learning-theory": [
    "Construtivismo (teoria da aprendizagem)",
    "Teoria segundo a qual os aprendizes constroem ativamente o conhecimento a partir da experiência e da reflexão, em vez de recebê-lo passivamente. Jean Piaget enfatizou o desenvolvimento cognitivo individual e Lev Vygotsky a interação social e a zona de desenvolvimento proximal. Exemplo: estudantes resolvendo um problema real em grupo com mediação docente em vez de aula expositiva."
  ],
  "iso-9001": [
    "ISO 9001",
    "Norma internacional para sistemas de gestão da qualidade (QMS), publicada pela ISO. Define requisitos para atender consistentemente às necessidades dos clientes e regulatórias e promover melhoria contínua; a edição atual é ISO 9001:2015. Exemplo: um fabricante documenta e audita seus processos para obter certificação ISO 9001."
  ],
  "six-sigma": [
    "Six Sigma",
    "Metodologia orientada por dados para reduzir defeitos e variação em processos, desenvolvida pela Motorola na década de 1980. Visa cerca de 3,4 defeitos por milhão de oportunidades e costuma seguir o ciclo DMAIC (Definir, Medir, Analisar, Melhorar, Controlar). Exemplo: uma fábrica usa DMAIC para identificar a causa raiz de defeitos de embalagem."
  ],
  "nile-river": [
    "Rio Nilo",
    "Grande rio que corre para o norte no nordeste da África, com cerca de 6.650 km de extensão e tradicionalmente considerado o mais longo da África. Sua bacia abrange 11 países e ele deságua no mar Mediterrâneo por um grande delta no Egito. Exemplo: o Nilo Azul e o Nilo Branco se encontram em Cartum, Sudão; a agricultura egípcia depende muito do rio."
  ],
  "suez-canal": [
    "Canal de Suez",
    "Via navegável artificial ao nível do mar no Egito que liga o mar Mediterrâneo ao mar Vermelho. Aberto em 1869, permite ligar Europa e Ásia sem contornar a África; uma grande expansão com canal paralelo abriu em 2015. Exemplo: em março de 2021 o encalhe do navio Ever Given bloqueou o canal por cerca de seis dias."
  ],
  "mariana-trench": [
    "Fossa das Marianas",
    "A fossa oceânica mais profunda da Terra, no Pacífico ocidental a leste das ilhas Marianas. Seu ponto mais profundo conhecido é o abismo Challenger (Challenger Deep), a cerca de 10.900 m abaixo do nível do mar (medições entre 10.925 e 10.984 m). Exemplo: Jacques Piccard e Don Walsh desceram em 1960 no batiscafo Trieste, e James Cameron sozinho em 2012."
  ],
  "mount-everest": [
    "Monte Everest",
    "A montanha mais alta da Terra acima do nível do mar, com 8.848,86 m segundo a medição oficial Nepal-China de 2020. Fica na subcordilheira Mahalangur Himal do Himalaia, na fronteira entre Nepal e China (Tibete). Exemplo: Edmund Hillary e Tenzing Norgay fizeram a primeira ascensão confirmada em 1953."
  ],
  "fifa-world-cup": [
    "Copa do Mundo FIFA",
    "Campeonato internacional masculino de futebol realizado a cada quatro anos entre as seleções principais das federações filiadas à FIFA. A primeira edição ocorreu em 1930 no Uruguai; organizada pela FIFA, é um dos eventos esportivos mais assistidos do mundo. Exemplo: a Argentina venceu em 2022 no Catar; Canadá, México e Estados Unidos sediaram juntos a edição de 2026."
  ],
  "olympic-games": [
    "Jogos Olímpicos",
    "Principal evento multiesportivo internacional, com edições de verão e inverno regidas pelo Comitê Olímpico Internacional (IOC). Retomados em 1896 em Atenas por Pierre de Coubertin, ocorrem a cada quatro anos por edição, com dois anos de intervalo entre verão e inverno. Exemplo: Paris sediou os Jogos de 2024 e Los Angeles sediará os de 2028."
  ],
  "offside-football": [
    "Impedimento (futebol)",
    "Regra 11 das Regras do Jogo mantidas pela IFAB. Um jogador está em posição de impedimento se parte da cabeça, corpo ou pés estiver no campo adversário e mais próxima da linha de gol adversária do que a bola e o penúltimo defensor. Só há infração se participar ativamente do jogo; não há impedimento direto em tiro de meta, lateral ou escanteio. Exemplo: na mesma linha do último defensor não é impedimento."
  ],
  "esports": [
    "Esports",
    "Competições organizadas de videogames multijogador disputadas por amadores e profissionais em torneios e ligas com equipes, patrocinadores, premiações e público online ou presencial. Exemplo: League of Legends, Dota 2 e Counter-Strike realizam campeonatos mundiais ou torneios principais anuais."
  ],
  "industrial-revolution": [
    "Revolução Industrial",
    "Transição para novos processos fabris incluindo produção mecanizada, energia a vapor e sistema de fábricas. Iniciou-se na Grã-Bretanha em meados do século XVIII e espalhou-se pela Europa continental e Estados Unidos (aprox. 1760-1840). Exemplo: máquinas a vapor e fábricas têxteis mecanizadas britânicas ampliaram a produção e o crescimento urbano."
  ],
  "gutenberg-printing-press": [
    "Prensa móvel (Gutenberg)",
    "Prensa mecânica de impressão com tipos móveis metálicos introduzida na Europa por Johannes Gutenberg em Mogúncia (Alemanha) por volta de 1440-1450. Tornou os livros mais rápidos e baratos e difundiu alfabetização e conhecimento. Exemplo: a Bíblia de Gutenberg, da década de 1450, está entre os primeiros grandes livros impressos na Europa."
  ],
  "rosetta-stone": [
    "Pedra de Roseta",
    "Estela de granodiorito gravada em 196 a.C. com decreto de Ptolomeu V em três escritas: hieróglifos egípcios, demótico e grego antigo. Encontrada por soldados franceses em 1799 perto de Rashid (Roseta), Egito, foi a chave para decifrar os hieróglifos. Exemplo: Jean-François Champollion anunciou a decifração em 1822; está exposta no Museu Britânico."
  ],
  "apollo-11": [
    "Apollo 11",
    "Missão espacial da NASA que levou os primeiros humanos à Lua. Neil Armstrong e Buzz Aldrin pousaram com o módulo Eagle em 20 de julho de 1969 enquanto Michael Collins ficou em órbita no Columbia; retorno em 24 de julho de 1969. Exemplo: a tripulação coletou amostras lunares e deixou instrumentos científicos."
  ],
  "egypt": [
    "Egito",
    "País transcontinental que abrange o nordeste da África e a península do Sinai no sudoeste da Ásia. Sua capital é o Cairo; faz fronteira com o mar Mediterrâneo ao norte e o mar Vermelho a leste. Exemplo: o Nilo atravessa o Egito até um delta no Mediterrâneo e o canal de Suez liga o Mediterrâneo ao mar Vermelho."
  ],
  "mediterranean-sea": [
    "Mar Mediterrâneo",
    "Mar intercontinental cercado por Europa, África e Ásia. Conecta-se ao oceano Atlântico pelo estreito de Gibraltar e ao mar Vermelho pelo canal de Suez. Exemplo: o delta do Nilo no Egito deságua em sua costa sudeste, e o mar é uma rota central do transporte marítimo global."
  ],
  "pacific-ocean": [
    "Oceano Pacífico",
    "O maior e mais profundo dos oceanos da Terra. Estende-se do oceano Ártico ao norte ao oceano Antártico ao sul e abriga a fossa das Marianas. Exemplo: o abismo Challenger na fossa das Marianas, no Pacífico ocidental, é o ponto mais profundo conhecido dos oceanos."
  ],
  "dna": [
    "Ácido desoxirribonucleico (DNA)",
    "Molécula polimérica em dupla hélice que carrega as instruções genéticas de desenvolvimento, funcionamento, crescimento e reprodução de todos os organismos conhecidos e muitos vírus. Sua informação é codificada em quatro bases: adenina, timina, guanina e citosina. Exemplo: o sequenciamento lê o DNA e a PCR copia segmentos específicos."
  ],
  "paris-agreement": [
    "Acordo de Paris",
    "Tratado internacional juridicamente vinculativo sobre mudanças climáticas adotado na COP21 em Paris em 12 de dezembro de 2015 e em vigor desde 4 de novembro de 2016. Busca manter o aquecimento bem abaixo de 2 °C acima dos níveis pré-industriais e perseguir 1,5 °C. Exemplo: os países apresentam e atualizam metas nacionais sob a UNFCCC."
  ],
  "renewable-energy": [
    "Energia renovável",
    "Energia de fontes naturais que se regeneram mais rápido do que são consumidas, como solar, eólica, hidrelétrica, geotérmica e parte da biomassa, produzindo emissões muito menores que combustíveis fósseis. Exemplo: painéis solares e turbinas eólicas abastecem redes elétricas."
  ],
  "greenhouse-effect": [
    "Efeito estufa",
    "Processo natural no qual gases como dióxido de carbono (CO2), metano e vapor d’água absorvem e reemitem calor na atmosfera da Terra. Atividades humanas elevaram esses gases, causando aquecimento global. Exemplo: o aumento de CO2 desde a Revolução Industrial é um dos principais fatores."
  ],
  "photosynthesis": [
    "Fotossíntese",
    "Processo pelo qual plantas, algas e algumas bactérias convertem energia luminosa em energia química usando CO2 e água para gerar glicose e oxigênio: 6CO2 + 6H2O + energia luminosa → C6H12O6 + 6O2. Exemplo: o fitoplâncton oceânico produz grande parte do oxigênio da Terra."
  ],
  "nasa": [
    "NASA (Administração Nacional da Aeronáutica e Espaço)",
    "Agência independente do governo federal dos EUA responsável pelo programa espacial civil, pela pesquisa aeronáutica e pelas ciências espaciais, criada em 1958. Exemplo: a NASA liderou o programa Apollo, incluindo a Apollo 11, que levou os primeiros humanos à Lua em 1969, e publica dados climáticos e de observação da Terra."
  ],
  "fifa": [
    "FIFA (Federação Internacional de Futebol)",
    "Órgão dirigente internacional do futebol, do futsal e do futebol de areia; fundada em 1904 e sediada em Zurique, na Suíça. Exemplo: a FIFA organiza a Copa do Mundo FIFA e atua com o IFAB, que mantém as Regras do Jogo, incluindo a regra do impedimento."
  ],
  "international-monetary-fund": [
    "Fundo Monetário Internacional (IMF)",
    "Instituição financeira internacional com 191 países-membros e sede em Washington, D.C. Promove cooperação monetária global, estabilidade financeira, comércio internacional, alto emprego e crescimento sustentável. Exemplo: o IMF publica as Perspectivas da Economia Mundial com previsões do PIB, concede empréstimos e aconselhamento, e seus Princípios de Santiago orientam fundos soberanos."
  ],
  "unesco": [
    "UNESCO (Organização das Nações Unidas para a Educação, a Ciência e a Cultura)",
    "Agência especializada das Nações Unidas que promove paz e segurança por meio da cooperação internacional em educação, ciência, cultura e comunicação; fundada em 1945 e sediada em Paris. Exemplo: a UNESCO designa locais do Patrimônio Mundial, como as pirâmides de Gizé, e apoia programas globais de educação e alfabetização."
  ],
  "football": [
    "Futebol",
    "Esporte coletivo disputado entre duas equipes de 11 jogadores com uma bola esférica. Os gols são marcados ao colocar a bola na baliza adversária, em geral sem usar mãos ou braços; a FIFA governa o esporte internacionalmente e o IFAB mantém as Regras do Jogo. Exemplo: a Copa do Mundo FIFA é o principal torneio e o impedimento é a Regra 11."
  ],
  "ioc": [
    "Comitê Olímpico Internacional (IOC)",
    "Organização esportiva internacional não governamental sediada em Lausanne, Suíça. Fundada em 1894 por Pierre de Coubertin para reviver e organizar os Jogos Olímpicos modernos, supervisiona os Jogos de Verão e de Inverno. Exemplo: o IOC escolhe cidades-sede como Paris em 2024 e Los Angeles em 2028 e define o programa olímpico."
  ],
  "gene-therapy": [
    "Terapia gênica",
    "Abordagem médica que modifica os genes de uma pessoa para tratar ou curar doenças, substituindo um gene defeituoso, inativando um gene nocivo ou introduzindo novo material genético nas células, frequentemente com vetor viral. Órgãos como a FDA avaliam e aprovam essas terapias. Exemplo: Casgevy, terapia baseada em CRISPR para doença falciforme, foi aprovada no Reino Unido em novembro de 2023 e pela FDA em dezembro de 2023."
  ],
  "who": [
    "Organização Mundial da Saúde (WHO)",
    "Agência especializada das Nações Unidas responsável pela saúde pública internacional, criada em 7 de abril de 1948 e sediada em Genebra, Suíça. Define padrões sanitários, coordena respostas a emergências e publica diretrizes globais. Exemplo: a WHO coordena respostas a surtos e emite orientações sobre vacinas, incluindo vacinas de mRNA."
  ],
  "world-bank": [
    "Banco Mundial",
    "Instituição financeira internacional que concede empréstimos, doações e apoio técnico a governos de países de renda baixa e média para projetos de desenvolvimento; criada em 1944 na conferência de Bretton Woods e sediada em Washington, D.C. Exemplo: financia infraestrutura, educação e saúde, e seu portal de Dados Abertos publica PIB e indicadores de desenvolvimento."
  ],
  "red-sea": [
    "Mar Vermelho",
    "Braço marítimo do oceano Índico entre a África e a Ásia, ligado ao mar Mediterrâneo pelo canal de Suez ao norte e ao oceano Índico pelo estreito de Bab-el-Mandeb ao sul. Exemplo: o Egito faz fronteira com o Mar Vermelho em sua costa leste, e navios o usam entre o oceano Índico e o canal de Suez."
  ],
  "moon": [
    "A Lua",
    "Único satélite natural da Terra e quinto maior satélite do Sistema Solar; sua gravidade impulsiona as marés oceânicas terrestres. Exemplo: a Apollo 11 levou os primeiros humanos à Lua em 20 de julho de 1969 e as missões Apollo da NASA trouxeram amostras lunares à Terra."
  ],
  "space-race": [
    "Corrida espacial",
    "Competição do século XX entre os Estados Unidos e a União Soviética pela superioridade em voos espaciais, iniciada em meados da década de 1950 com o Sputnik 1 (1957) e o voo de Yuri Gagarin (1961), frequentemente associada ao pouso da Apollo 11 na Lua em 1969. Exemplo: a URSS lançou o primeiro satélite e o primeiro humano, e os EUA fizeram o primeiro pouso tripulado na Lua."
  ],
  "gdpr": [
    "Regulamento Geral sobre a Proteção de Dados (GDPR)",
    "Regulamento da União Europeia (EU 2016/679) sobre privacidade e proteção de dados pessoais na EU e no EEA, aplicável desde 25 de maio de 2018. Garante direitos como acesso e eliminação e exige base legal para o tratamento. Exemplo: empresas devem relatar certas violações e podem receber multas de até 20 milhões de euros ou 4% do faturamento global anual."
  ],
  "open-source-license": [
    "Licença de código aberto",
    "Licença de software compatível com a Open Source Definition que permite usar, modificar e compartilhar o código-fonte sob termos definidos. Inclui licenças permissivas como MIT e Apache 2.0 e copyleft como GPL, que exige que obras derivadas permaneçam abertas. Exemplo: o Git usa a GPL e o LibreOffice usa a Mozilla Public License."
  ],
  "definition-zero-knowledge-proof": [
    "Prova de conhecimento zero (ZKP)",
    "Esquema criptográfico no qual um provador convence um verificador de que uma afirmação é verdadeira sem fornecer qualquer informação adicional além dessa verdade. O NIST classifica a ZKP como uma técnica de criptografia voltada à privacidade para provar enunciados matemáticos sem revelar detalhes não aparentes na afirmação."
  ],
  "definition-differential-privacy": [
    "Privacidade diferencial",
    "Estrutura matemática e tecnologia de reforço da privacidade que quantifica a perda ou o risco de privacidade de indivíduos quando seus dados aparecem em um conjunto de dados, segundo o NIST SP 800-226 (março de 2025). Pode ser combinada com computação multipartidária segura ou criptografia totalmente homomórfica."
  ],
  "definition-post-quantum-cryptography": [
    "Criptografia pós-quântica (PQC)",
    "Algoritmos criptográficos projetados para resistir a ataques de computadores quânticos. Em 13 de agosto de 2024 (em vigor em 14 de agosto de 2024), o NIST lançou seus três primeiros padrões finais PQC: FIPS 203 (ML-KEM, derivado de CRYSTALS-Kyber) para criptografia geral, FIPS 204 (ML-DSA, derivado de CRYSTALS-Dilithium) para assinaturas digitais e FIPS 205 (SLH-DSA, derivado de SPHINCS+) como alternativa."
  ],
  "definition-purchasing-power-parity": [
    "Paridade do poder de compra (PPP)",
    "Fatores de conversão cambial e índices espaciais de preços que igualam o poder de compra ao remover diferenças de preços entre economias para uma mesma cesta de bens e serviços. O ICP do Banco Mundial (Comissão de Estatística da ONU) usa PPP para volumes comparáveis do PIB; o PLI é a razão entre PPP e taxa de câmbio de mercado."
  ],
  "definition-liquidity-trap": [
    "Armadilha da liquidez",
    "Segundo definição amplamente citada do economista Lars E. O. Svensson (artigo de 1999 hospedado pelo FMI), situação em que a economia está saturada de liquidez, a taxa de juros nominal é zero e persistem deflação e expectativas de deflação. As definições variam entre economistas."
  ],
  "definition-gravitational-waves": [
    "Ondas gravitacionais",
    "Ondulações no espaço-tempo causadas por objetos massivos em aceleração extrema (como buracos negros em colisão ou estrelas de nêutrons em fusão), propagando-se na velocidade da luz conforme previsto pela relatividade geral de Albert Einstein. Observadas pelo LIGO em 14 de setembro de 2015 a cerca de 1,3 bilhão de anos-luz; Nobel de Física de 2017 a Rainer Weiss, Barry C. Barish e Kip S. Thorne."
  ],
  "definition-prime-editing": [
    "Edição primária (baseada em CRISPR)",
    "Método de edição genética de buscar e substituir (Anzalone et al., Nature, outubro de 2019) que utiliza uma nuclease Cas9 modificada fundida a uma transcriptase reversa e guiada por pegRNA, sem quebras de fita dupla nem DNA doador. O estudo original relatou mais de 175 edições em células humanas. Apenas informação educativa. Não é aconselhamento médico."
  ],
  "definition-dnssec": [
    "Extensões de Segurança do DNS (DNSSEC)",
    "Conjunto de extensões de segurança do DNS especificadas nas RFCs 4033, 4034 e 4035 para autenticação de origem de dados DNS; a IETF RFC 9364 (BCP 237, fevereiro de 2023) define seu uso como melhor prática atual."
  ],
  "definition-oauth-2": [
    "Estrutura de Autorização OAuth 2.0",
    "Especificação Standards Track do IETF (RFC 6749, outubro de 2012) que permite a uma aplicação de terceiros obter acesso limitado a um serviço HTTP em nome do titular do recurso ou em nome próprio, tornando obsoleto o OAuth 1.0 (RFC 5849)."
  ],
  "definition-passkeys-webauthn": [
    "Chaves de acesso (Passkeys / WebAuthn / FIDO2)",
    "Credenciais FIDO armazenadas em telefone, computador ou chave de segurança que substituem senhas por pares de chaves criptográficas; baseiam-se em W3C WebAuthn Level 2 e são tratadas como resistentes a phishing no NIST SP 800-63B Supplement 1 quando bem configuradas."
  ],
  "definition-sbom": [
    "Lista de Materiais de Software (SBOM)",
    "Inventário aninhado e registro hierárquico formal dos componentes e relações da cadeia de fornecimento que constituem um software segundo a CISA (seguindo a NTIA), com as edições de 2025 e 2026 dos Elementos Mínimos."
  ],
  "definition-cbdc": [
    "Moeda Digital de Banco Central (CBDC)",
    "Instrumento de pagamento digital denominado na unidade de conta nacional e responsabilidade direta do banco central (BIS); o FMI a descreve como moeda digital pública de banco central, observando que as definições variam."
  ],
  "definition-basel-iii": [
    "Basileia III",
    "Reformas bancárias do BCBS/BIS pós-crise de 2007-2009 que fortalecem regulação, supervisão e gestão de riscos, elevam qualidade e volume de capital (CET1, Nível 1 e total) e criam colchões macroprudenciais."
  ],
  "definition-consumer-price-index": [
    "Índice de Preços ao Consumidor (IPC / CPI)",
    "Medida do U.S. Bureau of Labor Statistics (BLS) da variação média dos preços pagos pelos consumidores por uma cesta de bens e serviços (alimentos, automóveis, aluguel), com séries CPI-U e CPI-W; outros países publicam seus próprios índices."
  ],
  "definition-special-drawing-rights": [
    "Direitos Especiais de Saque (DES / SDR)",
    "Ativo de reserva internacional criado pelo FMI em 1969 para complementar reservas oficiais de países membros; não é moeda, mas direito potencial sobre moedas livremente utilizáveis, definido desde 1973 por uma cesta de cinco moedas (USD, EUR, CNY, JPY, GBP)."
  ],
  "definition-exoplanet": [
    "Exoplaneta (Planeta extrassolar)",
    "Segundo a NASA, planeta fora do nosso sistema solar que geralmente orbita outra estrela (enquanto planetas errantes não orbitam estrela alguma), variando de gigantes gasosos maiores que Júpiter a mundos rochosos comparáveis à Terra ou a Marte."
  ],
  "definition-antimicrobial-resistance": [
    "Resistência antimicrobiana (RAM / AMR)",
    "Segundo a OMS, ocorre quando bactérias, vírus, fungos e parasitas mudam ao longo do tempo e deixam de responder a antimicrobianos, tornando infecções mais difíceis ou impossíveis de tratar. Apenas informação educacional. Não constitui orientação médica."
  ],
  "definition-bgp": [
    "Protocolo de Gateway de Borda (BGP)",
    "Protocolo de roteamento entre sistemas autônomos (IETF RFC 4271, BGP-4, janeiro de 2006, Draft Standard) que troca alcançabilidade de rede e listas de AS para construir um grafo, podar loops e aplicar políticas de AS."
  ],
  "definition-container-orchestration": [
    "Orquestração de contêineres",
    "Segundo o NIST SP 800-190, ferramenta que permite a DevOps ou automação baixar imagens de registros, implantá-las em contêineres e gerenciá-los; o Kubernetes exemplifica um sistema de código aberto orientado a estado desejado."
  ],
  "definition-opentelemetry": [
    "OpenTelemetry (OTel)",
    "Framework e kit de ferramentas de observabilidade de código aberto, agnóstico a fornecedores e projeto graduado da CNCF (fusão de OpenTracing e OpenCensus), para gerar, exportar e coletar traces, métricas e logs, sem ser um backend."
  ],
  "definition-foreign-direct-investment": [
    "Investimento Estrangeiro Direto (IED / FDI)",
    "Pela Definição de Referência da OCDE (5.ª ed.), investimento transfronteiriço feito por residente de uma economia para estabelecer interesse duradouro em empresa de outra economia, evidenciado pela posse de ao menos 10% do poder de voto."
  ],
  "definition-non-performing-loan": [
    "Empréstimo inadimplente (NPL)",
    "Segundo o FMI, o empréstimo é improdutivo com 90 dias ou mais de atraso em principal e juros, capitalização/refinanciamento de juros de 90+ dias ou dúvidas fundamentadas de pagamento abaixo de 90 dias; definições nacionais podem diferir."
  ],
  "definition-yield-to-maturity": [
    "Rendimento até o vencimento (YTM)",
    "Segundo o Investor.gov da SEC dos EUA, métrica amplamente usada para comparar títulos que mostra o retorno anual caso mantido até o vencimento, considerando quando o título foi comprado e o valor pago."
  ],
  "definition-current-account": [
    "Conta corrente (Balanço de pagamentos)",
    "Segundo estatísticas do FMI, registra os fluxos de bens, serviços, renda primária e renda secundária entre residentes e não residentes no balanço de pagamentos, ao lado das contas de capital e financeira."
  ],
  "definition-epigenetics": [
    "Epigenética",
    "Segundo o NHGRI, campo que estuda alterações no DNA sem modificar sua sequência subjacente, mediante modificações químicas no DNA ou proteínas associadas que regulam a ativação gênica. Apenas informação educacional. Não constitui orientação médica."
  ],
  "definition-cosmic-microwave-background": [
    "Radiação cósmica de fundo em micro-ondas (CMB)",
    "Segundo NASA e ESA (Planck), sinal tênue em todo o céu e luz mais antiga detectável, descoberta em 1965 por Penzias e Wilson; brilho residual do universo aos ~380.000 anos (hoje ~13,8 bilhões), cujas flutuações marcam sementes de estrelas e galáxias."
  ],
  "definition-quic": [
    "Protocolo de transporte QUIC",
    "Protocolo de transporte seguro de uso geral em datagramas UDP (IETF RFC 9000, maio de 2021, Proposed Standard) com fluxos controlados, baixa latência, migração de rota e base do HTTP/3 (RFC 9114, junho de 2022)."
  ],
  "definition-saml-2": [
    "Security Assertion Markup Language (SAML 2.0)",
    "Padrão OASIS para troca de informações de segurança entre parceiros por meio de asserções XML (autenticação, atributos e autorização) e os papéis de IdP e SP em Single Sign-On multidomínio."
  ],
  "definition-repurchase-agreement": [
    "Acordo de recompra (Repo)",
    "Segundo o Federal Reserve dos EUA, operação em que uma parte vende um título e concorda em recomprá-lo em data marcada por preço com juros (equivalente a empréstimo garantido); em mercado aberto, contrapõe-se ao reverse repo (RRP)."
  ],
  "definition-credit-default-swap": [
    "Swap de inadimplência de crédito (CDS)",
    "Segundo o BIS, contrato bilateral no qual o comprador de proteção paga taxa periódica fixa por um pagamento contingente do vendedor diante de evento de crédito em entidade ou ativo de referência, transferindo risco de crédito."
  ],
  "definition-capital-adequacy-ratio": [
    "Índice de Adequação de Capital (CAR)",
    "Segundo o FMI, razão entre capital regulatório e ativos ponderados pelo risco que mede a robustez bancária a choques; o mínimo original de Basileia era 8% (4% de capital principal, elevado a 6% Tier 1 em Basileia III) e regras nacionais variam."
  ],
  "definition-balance-of-trade": [
    "Balança comercial",
    "Segundo o FMI, diferença entre exportações e importações de bens incluída na conta corrente do balanço de pagamentos; algumas agências estatísticas incluem serviços em um saldo mais amplo de \"bens e serviços\"."
  ],
  "definition-optogenetics": [
    "Optogenética",
    "Segundo os NIH (NIMH e NIGMS), técnica que combina luz e proteínas fotossensíveis codificadas geneticamente (opsinas e criptocromos) para controlar células e ligar ou desligar neurônios específicos em modelos animais com pulsos de luz. Apenas informação educacional. Não constitui orientação médica."
  ],
  "definition-dark-matter": [
    "Matéria escura",
    "Segundo NASA e ESA (Euclid), material invisível de composição desconhecida que não emite nem reflete luz, formando a maior parte da massa de galáxias e aglomerados (~5 vezes mais comum que a matéria comum), detectado pela gravidade que curva o espaço e desvia luz distante."
  ],
  "definition-cross-site-scripting": [
    "Cross-Site Scripting (XSS)",
    "Fraqueza (CWE-79) em que a aplicação não neutraliza suficientemente entradas controláveis antes de servi-las em página web a outros usuários; a defesa geral usa codificação de saída e validação de entrada."
  ],
  "definition-sql-injection": [
    "Injeção de SQL (SQLi)",
    "Fraqueza (CWE-89) em que um comando SQL é montado com entrada externa sem neutralizar elementos especiais capazes de alterá-lo; consultas parametrizadas são a defesa geral central."
  ],
  "definition-json-web-token": [
    "JSON Web Token (JWT)",
    "Formato compacto seguro para URL definido na IETF RFC 7519 (maio de 2015, Proposed Standard) para transferir declarações JSON em JWS ou JWE com assinatura digital, MAC e/ou criptografia."
  ],
  "definition-balance-of-payments": [
    "Balanço de pagamentos (BoP)",
    "Segundo o FMI, demonstrativo estatístico que resume transações entre residentes e não residentes em um período, composto pelas contas de bens e serviços, renda primária, renda secundária, capital e financeira."
  ],
  "definition-exchange-traded-fund": [
    "Fundo negociado em bolsa (ETF)",
    "Produto registrado na SEC que reúne recursos em carteira administrada; suas cotas negociam em bolsa secundária e só são resgatadas diretamente por Participantes Autorizados em unidades de criação. Apenas informação geral, não é recomendação de investimento."
  ],
  "definition-black-hole": [
    "Buraco negro",
    "Segundo a NASA, objeto astronômico com gravidade tão intensa que nem a luz escapa; enorme concentração de matéria em espaço diminuto formada pela singularidade central e pelo horizonte de eventos."
  ],
  "end-to-end-encryption": [
    "Criptografia de ponta a ponta (E2EE)",
    "Método de segurança em comunicações no qual apenas os usuários participantes podem ler as mensagens. Os dados são criptografados no dispositivo do remetente e descriptografados apenas no do destinatário, sem que intermediários possuam as chaves. Exemplo: aplicativos com E2EE mantêm o conteúdo ilegível aos servidores, embora metadados possam permanecer visíveis."
  ],
  "seo": [
    "Otimização para motores de busca (SEO)",
    "Processo de melhorar a visibilidade e o ranqueamento de um site nos resultados orgânicos (não pagos) de busca, apoiado em estrutura técnica, qualidade de conteúdo, dados estruturados e rastreabilidade. Exemplo: um site adiciona títulos descritivos, sitemap.xml, dados estruturados e páginas rápidas e responsivas."
  ],
  "cdn": [
    "Rede de entrega de conteúdo (CDN)",
    "Rede geograficamente distribuída de servidores proxy e centros de dados que entrega conteúdo e ativos web a partir de um local próximo ao usuário, garantindo alta disponibilidade e baixa latência. Exemplo: um site serve imagens, scripts e vídeos de servidores de borda próximos a cada visitante, reduzindo o carregamento e absorvendo picos de tráfego."
  ],
  "hp-color-laserjet-pro-mfp-4303fdw": [
    "HP Color LaserJet Pro MFP 4303fdw",
    "Impressora multifunções laser a cores (n.º de produto 5HH67A) com 4 cartuchos de toner, até 35 ppm preto e cores (Letter) e 33 ppm (ISO, A4), primeira página em 9,1 s (preto), ciclo mensal até 50.000 páginas, volume mensal recomendado de 750–4.000 páginas, HP ImageREt 2400 e consumíveis HP 230A (W2300A, ~2.000 páginas) e HP 230X preto de alto rendimento (W2300X, ~7.500 páginas); as cores usam a série HP 230A."
  ],
  "canon-imageclass-mf455dw": [
    "Canon imageCLASS MF455dw",
    "Impressora multifunções laser monocromática com cassete de 250 folhas, modo de poupança de toner e suporte para Canon Cartridge 057 (3009C001, 3.100 páginas, incluída) e Canon Cartridge 057 H (3010C001, 10.000 páginas)."
  ],
  "samsung-odyssey-g70b-28": [
    "Samsung Odyssey G7 G70B 28\" (LS28BG700)",
    "Monitor gaming IPS de 28 polegadas (modelo LS28BG700) com resolução 4K UHD (3.840 × 2.160), até 144 Hz, tempo de resposta de 1 ms (GtG) e compatibilidade G-Sync."
  ],
  "intel-core-ultra-9-285k": [
    "Processador Intel Core Ultra 9 285K",
    "Processador de desktop Intel Core Ultra (Série 2) (Arrow Lake-S) para LGA 1851, com 24 núcleos (8 núcleos de desempenho (P-core) e 16 núcleos de eficiência (E-core)), 24 threads, até 5,7 GHz, 36 MB de Intel Smart Cache, 125 W base / 250 W turbo máx. e memória DDR5-6400."
  ],
  "nvidia-geforce-rtx-5090": [
    "NVIDIA GeForce RTX 5090",
    "Placa de vídeo de desktop na arquitetura NVIDIA Blackwell com 21.760 núcleos CUDA, núcleos Tensor de 5ª geração (3.352 AI TOPS), núcleos RT de 4ª geração (318 TFLOPS), clock base de 2,01 GHz, boost de 2,41 GHz, 32 GB GDDR7 (512 bits) e 575 W."
  ],
  "asus-rog-maximus-z890-hero": [
    "ASUS ROG Maximus Z890 Hero",
    "Placa-mãe ATX com soquete LGA 1851 e chipset Intel Z890 para Intel Core Ultra (Série 2), trazendo 4 slots DIMM DDR5 (até 256 GB), 1 slot PCIe 5.0 x16, 6 slots M.2, 2 portas Thunderbolt 4, Intel 2,5 Gb Ethernet e Wi-Fi 7."
  ],
  "cve-system": [
    "Vulnerabilidades e Exposições Comuns (CVE)",
    "Programa e sistema de identificadores que cataloga vulnerabilidades divulgadas publicamente no formato CVE-ANO-NÚMERO, enriquecido pelo NIST NVD com pontuações CVSS (Crítico: 9,0–10,0). Exemplos: CVE-2021-44228 (Log4Shell) e CVE-2024-3094 (XZ Utils, falha do tipo backdoor), ambas 10,0 Crítico."
  ],
  "cve-2024-3094-xz-utils": [
    "CVE-2024-3094 (falha no XZ Utils)",
    "Comprometimento da cadeia de suprimentos nos arquivos-fonte upstream da biblioteca xz (versões afetadas: 5.6.0 e 5.6.1). O NIST NVD atribui CVSS 3.1 10,0 Crítico. Publicada em 29 de março de 2024; alerta da CSA de Singapura em 1º de abril de 2024. Verifique se xz 5.6.0 ou 5.6.1 está instalado e siga o aviso de segurança da sua distribuição Linux."
  ],
  "cve-2021-44228-log4shell": [
    "CVE-2021-44228 (Log4Shell)",
    "Vulnerabilidade crítica de execução remota de código no Apache Log4j 2 (log4j-core) envolvendo JNDI e LDAP (CVSS 10,0 Crítico, dezembro de 2021). Descrição original: 2.0-beta9 a 2.14.1 (primeira correção na 2.15.0); descrição atual do NVD: 2.0-beta9 a 2.15.0 exceto 2.12.2, 2.12.3 e 2.3.1. Desativada por padrão a partir da 2.15.0 e removida na 2.16.0 (e em 2.12.2, 2.12.3 e 2.3.1); atualize para uma versão corrigida listada pela Apache."
  ],
  "tls-1-3": [
    "Segurança da Camada de Transporte (TLS 1.3)",
    "Protocolo criptográfico definido no IETF RFC 8446 (agosto de 2018) que fornece confidencialidade, integridade, autenticação e forward secrecy, simplificando o handshake e removendo algoritmos legados. O IETF RFC 8996 (março de 2021) descontinuou formalmente TLS 1.0 e TLS 1.1. Sites HTTPS utilizam TLS para criptografar o tráfego entre navegador e servidor."
  ],
  "company-qualcomm": [
    "QUALCOMM Incorporated (Qualcomm)",
    "Empresa norte-americana de tecnologia sediada em San Diego, Califórnia, EUA. Constituída na Califórnia em 1985 e reincorporada em Delaware em 1991. Setores: telecomunicações sem fio, SoCs móveis (Snapdragon) e semicondutores 5G. Dados verificados em 2026-12-31."
  ],
  "device-pulse-oximeter": [
    "Oxímetro de pulso (Pulse Oximeter)",
    "Dispositivo médico não invasivo que estima a saturação periférica de oxigênio (SpO2) e a frequência de pulso por absorção de luz (espectrofotometria) através dos tecidos. Norma reconhecida pela FDA: ISO 80601-2-61 (2.ª ed., 2017, corr. 2018). SpO2 é uma estimativa e a precisão pode variar com a pigmentação da pele. Apenas informação educacional. Não constitui aconselhamento médico, diagnóstico ou tratamento. Consulte um profissional de saúde qualificado."
  ],
  "device-mri-scanner": [
    "Scanner de ressonância magnética (MRI Scanner)",
    "Sistema de imagem médica que utiliza um forte campo magnético e ondas de rádio para produzir imagens detalhadas da anatomia interna sem radiação ionizante. Intensidades clínicas comuns: 1.5T e 3T (T = tesla). Siga a triagem de segurança de MRI da unidade. Apenas informação educacional. Não constitui aconselhamento médico, diagnóstico ou tratamento. Consulte um profissional de saúde qualificado."
  ],
  "device-cnc-milling-machine": [
    "Fresadora CNC (CNC Milling Machine)",
    "Máquina-ferramenta subtrativa automatizada que remove material com ferramentas rotativas controladas por programas NC geralmente gerados por CAD/CAM. Segundo o NIST, ISO 6983 (G-code) é a linguagem de programação NC mais utilizada."
  ],
  "device-programmable-logic-controller": [
    "Controlador lógico programável (PLC)",
    "Computador industrial robusto que executa programas de controle em tempo real para automatizar processos de fabricação e máquinas. Segundo o NIST, IEC 61131-3 é a norma mais adotada para linguagens de programação de PLC, controles embarcados e PCs industriais."
  ],
  "definition-public-key-infrastructure": [
    "Infraestrutura de chaves públicas (PKI)",
    "Estrutura de políticas, processos, plataformas de servidores e software para gerenciar certificados digitais e pares de chaves pública-privada, padronizada para a Internet pelo RFC 5280."
  ],
  "definition-csrf": [
    "Falsificação de solicitação entre sites (CSRF)",
    "Vulnerabilidade (CWE-352) na qual uma aplicação web não verifica se uma requisição válida partiu intencionalmente do usuário autenticado; mitigada com tokens anti-CSRF e atributos SameSite."
  ],
  "definition-dmarc": [
    "Autenticação de mensagens baseada em domínio (DMARC)",
    "Protocolo de autenticação de e-mail (RFC 7489) baseado em SPF e DKIM que permite a proprietários de domínios definir políticas de recepção e obter relatórios de monitoramento."
  ],
  "definition-foreign-exchange-reserves": [
    "Reservas cambiais (Ativos de reserva)",
    "Ativos externos controlados por autoridades monetárias (FMI BPM6) disponíveis para financiar desequilíbrios na balança de pagamentos e respaldar a estabilidade cambial."
  ],
  "definition-superconductivity": [
    "Supercondutividade",
    "Estado físico caracterizado por resistência elétrica nula e expulsão de campos magnéticos (efeito Meissner) em materiais resfriados abaixo de uma temperatura crítica (Tc)."
  ],
  "definition-circadian-rhythm": [
    "Ritmo circadiano (Relógio biológico)",
    "Mudanças físicas, mentais e comportamentais que seguem um ciclo de cerca de 24 horas influenciado pela luz e escuridão (NIH/NIGMS). Apenas informação educativa. Não constitui aconselhamento médico."
  ],
  "definition-ssrf": [
    "Falsificação de solicitação do lado do servidor (SSRF)",
    "Fraqueza (MITRE CWE-918, CAPEC-664) em que um servidor web pode ser induzido a enviar requisições para destinos inesperados; a defesa usa listas permitidas e segmentação de rede."
  ],
  "definition-certificate-transparency": [
    "Transparência de certificados (CT)",
    "Protocolo (IETF RFC 9162, dezembro de 2021, experimental; substitui RFC 6962) para registrar publicamente certificados TLS, auditar CAs e detectar emissões suspeitas."
  ],
  "definition-webassembly": [
    "WebAssembly (Wasm)",
    "Formato de código de baixo nível seguro e portátil (Rascunho W3C 3.0, 11 dez. 2026) projetado para execução eficiente e representação compacta sem acesso ambiente."
  ],
  "definition-software-supply-chain-attack": [
    "Ataque à cadeia de suprimentos de software",
    "Incidente (CISA e NIST) em que um invasor infiltra a rede do fornecedor ou manipula código-fonte, atualizações, distribuição ou versões compiladas antes da entrega."
  ],
  "definition-lender-of-last-resort": [
    "Credor de última instância (LOLR)",
    "Papel desempenhado pelo Federal Reserve e por muitos bancos centrais para prover liquidez em crises, tradicionalmente pela janela de redesconto; os marcos variam entre bancos centrais."
  ],
  "definition-exchange-rate-regime": [
    "Regime cambial (Arranjo cambial)",
    "Classificação AREAER do FMI dos arranjos de fato em 10 categorias e 4 tipos (âncoras rígidas, flexíveis, flutuantes e outros administrados), além do regime de jure."
  ],
  "definition-neutrino-oscillation": [
    "Oscilação de neutrinos",
    "Fenômeno físico (Prêmio Nobel de Física de 2015 a Takaaki Kajita e Arthur B. McDonald) que mostra que neutrinos mudam de sabor em voo e têm massa."
  ],
  "definition-openid-connect": [
    "OpenID Connect (OIDC)",
    "Camada de identidade simples sobre OAuth 2.0 para verificar a identidade do usuário final e obter dados básicos de perfil."
  ],
  "definition-hardware-security-module": [
    "Módulo de segurança de hardware (HSM)",
    "Dispositivo físico que protege e gerencia chaves criptográficas contra violação e intrusão (FIPS 140-2 / 140-3)."
  ],
  "definition-edge-computing": [
    "Computação de borda",
    "Camada de rede com computação local em sensores e dispositivos finais, distinta da computação em névoa (NIST SP 500-325)."
  ],
  "definition-dns-over-https": [
    "DNS sobre HTTPS (DoH)",
    "Protocolo RFC 8484 que transporta consultas e respostas DNS em trocas HTTP dentro de tráfego HTTPS criptografado."
  ],
  "definition-fiat-currency": [
    "Moeda fiduciária",
    "Dinheiro sem lastro em ouro ou prata cujo valor é estabelecido por declaração governamental e aceitação pública."
  ],
  "definition-sifi": [
    "Instituição financeira sistemicamente importante (SIFI / G-SIB)",
    "Entidade cuja falha desordenada causaria forte perturbação financeira e econômica segundo FSB e BCBS."
  ],
  "definition-fx-intervention": [
    "Intervenção cambial (FXI)",
    "Transações em moeda estrangeira de banco central ou governo que afetam mercados privados segundo o FMI."
  ],
  "definition-quantum-decoherence": [
    "Decoerência quântica",
    "Perda da superposição quântica por perturbação externa ou ambiente, um desafio central na computação quântica."
  ],
  "definition-telomeres": [
    "Telômeros",
    "Sequências repetitivas de DNA que protegem as extremidades dos cromossomos (Prêmio Nobel 2009). Apenas informação educativa."
  ]
};
  const FIELD_LABELS_PT = {
  "Publisher": "Publicador",
  "Version": "Versão",
  "Publication date": "Data de publicação",
  "Nature": "Natureza",
  "Functions": "Funções",
  "Document status": "Status do documento",
  "Announcement date": "Data de anúncio",
  "Comment deadline": "Prazo para comentários",
  "Approval status": "Status de aprovação",
  "Core functions": "Funções principais",
  "Framework functions": "Funções da estrutura",
  "Concept": "Conceito",
  "Common index": "Índice comum",
  "Reporting": "Divulgação",
  "Core inflation": "Núcleo de inflação",
  "Measurement scope": "Escopo de medição",
  "Geographic scope": "Escopo geográfico",
  "Approaches": "Abordagens",
  "Distinctions": "Distinções",
  "Reference example": "Exemplo de referência",
  "Defining property": "Propriedade definidora",
  "Symbol": "Símbolo",
  "Isotopes": "Isótopos",
  "Organization": "Organização",
  "Terminology source": "Fonte terminológica",
  "Number of base units": "Número de unidades de base",
  "Base units": "Unidades de base",
  "Reference body": "Órgão de referência",
  "Reference edition": "Edição de referência",
  "Use": "Uso",
  "Domain": "Domínio",
  "Capabilities": "Capacidades",
  "Scope": "Escopo",
  "Authority": "Autoridade",
  "Required review": "Revisão necessária",
  "Definition": "Definição",
  "Reference": "Referência",
  "Action areas": "Áreas de ação",
  "Edition": "Edição",
  "Number of levels": "Número de níveis",
  "Classification schemes": "Esquemas de classificação",
  "Purpose": "Finalidade",
  "Age span": "Faixa etária",
  "Learning modalities": "Modalidades de aprendizagem",
  "Settings": "Contextos",
  "Code type": "Tipo de código",
  "Egypt example": "Exemplo do Egito",
  "Political caveat": "Ressalva política",
  "Type": "Tipo",
  "Coordinate components": "Componentes das coordenadas",
  "Uses": "Usos",
  "Important distinction": "Distinção importante",
  "Number of principles": "Número de princípios",
  "Focus": "Foco",
  "Processes": "Processos",
  "Decisions and relationships": "Decisões e relacionamentos",
  "NIST programme areas": "Áreas do programa NIST",
  "Operational aim": "Objetivo operacional",
  "Definition status": "Status da definição",
  "Effective date": "Data de vigência",
  "Languages": "Idiomas",
  "Function": "Função",
  "Distinction": "Distinção",
  "Primary territory": "Território principal",
  "Age categories": "Categorias etárias",
  "Additional status": "Status adicional",
  "Additional information": "Informações adicionais",
  "Territory": "Território",
  "Content descriptors": "Descritores de conteúdo",
  "Identifier Format": "Formato do identificador",
  "CVSS Severity Scale": "Escala de severidade CVSS",
  "CVE ID": "ID CVE",
  "Affected Versions": "Versões afetadas",
  "CVSS 3.1 Base Score": "Pontuação base CVSS 3.1",
  "Published Date": "Data de publicação",
  "CVSS Base Score": "Pontuação base CVSS",
  "Public Disclosure": "Divulgação pública",
  "Standard": "Norma",
  "Publication Date": "Data de publicação",
  "Deprecation of TLS 1.0/1.1": "Descontinuação do TLS 1.0/1.1",
  "Estimated Parameter": "Parâmetro estimado",
  "Common Clinical Field Strengths": "Intensidades de campo clínico comuns",
  "Ionizing Radiation": "Radiação ionizante",
  "Physical meaning": "Significado físico",
  "Core relation": "Relação principal",
  "Unit or units": "Unidade ou unidades",
  "Condition of use": "Condição de uso",
  "Manufacturer": "Fabricante",
  "Example": "Exemplo",
  "SI unit": "Unidade do SI",
  "Context": "Contexto",
  "Interpretation limit": "Limite de interpretação",
  "Representation or relation": "Representação ou relação",
  "Headquarters": "Sede",
  "Founded": "Fundação",
  "Unit": "Unidade",
  "Abbreviation": "Abreviação",
  "Relation": "Relação",
  "Examples": "Exemplos",
  "CAS Registry Number": "Número de registro CAS",
  "Official Support": "Suporte oficial",
  "Group": "Grupo",
  "Official Website": "Site oficial",
  "Legal Name": "Razão social",
  "Role": "Função",
  "Mechanism": "Mecanismo",
  "Formula": "Fórmula",
  "Equation": "Equação",
  "Period": "Período",
  "Atomic number": "Número atômico",
  "Block": "Bloco",
  "Relative atomic mass": "Massa atômica relativa",
  "State at 20°C": "Estado a 20 °C",
  "Electron configuration": "Configuração eletrônica",
  "Common model": "Modelo comum",
  "Temperature": "Temperatura",
  "Issuing body": "Órgão emissor",
  "Model": "Modelo",
  "Display": "Tela",
  "Architecture": "Arquitetura",
  "Factors": "Fatores",
  "Types": "Tipos",
  "Charge": "Carga",
  "Location": "Localização",
  "PubChem CID": "PubChem CID",
  "Official website": "Site oficial",
  "Company": "Empresa",
  "Units": "Unidades",
  "Members": "Membros",
  "Reported molar mass": "Massa molar informada",
  "Inputs": "Entradas",
  "Held constant": "Mantido constante",
  "Domains": "Domínios",
  "Acronym": "Sigla",
  "Standard Reference": "Referência normativa",
  "Ports": "Portas",
  "Representation": "Representação",
  "Notation": "Notação",
  "Meaning": "Significado",
  "Constant": "Constante",
  "Applications": "Aplicações",
  "Connectivity": "Conectividade",
  "Print Technology": "Tecnologia de impressão",
  "License": "Licença",
  "Platform": "Plataforma",
  "Platforms": "Plataformas",
  "Memory": "Memória",
  "Storage": "Armazenamento",
  "Processor": "Processador",
  "Power": "Energia / TDP",
  "Operating System": "Sistema operacional",
  "Weight": "Peso",
  "Resolution": "Resolução"
};
  const FACT_VALUES_PT = {
  "7": "7",
  "National Institute of Standards and Technology (NIST)": "Instituto Nacional de Padrões e Tecnologia (NIST)",
  "1.0": "1.0",
  "26 January 2023": "26 de janeiro de 2023",
  "Voluntary risk-management guidance": "Orientação voluntária de gestão de riscos",
  "Govern, Map, Measure and Manage": "Governar, Mapear, Medir e Gerenciar",
  "NIST": "NIST",
  "Public-comment draft": "Minuta para consulta pública",
  "9 December 2026": "9 de dezembro de 2026",
  "8 February 2027": "8 de fevereiro de 2027",
  "Not final; do not treat as an approved framework": "Não é final; não trate como uma estrutura aprovada",
  "2.0": "2.0",
  "26 February 2024": "26 de fevereiro de 2024",
  "6 interconnected functions": "6 funções interconectadas",
  "Govern, Identify, Protect, Detect, Respond and Recover": "Governar, Identificar, Proteger, Detectar, Responder e Recuperar",
  "Adaptable outcomes-based framework": "Estrutura adaptável baseada em resultados",
  "An increase in the general price level over time": "Aumento do nível geral de preços ao longo do tempo",
  "Consumer Price Index (CPI)": "Índice de Preços ao Consumidor (IPC)",
  "Percentage change in an index over a specified period": "Variação percentual de um índice em um período determinado",
  "A measure excluding selected volatile or administered items, depending on methodology": "Medida que exclui itens voláteis ou administrados selecionados, conforme a metodologia",
  "Depends on index, basket, period and country": "Depende do índice, da cesta, do período e do país",
  "Value of final production within an economy over a period": "Valor da produção final em uma economia durante um período",
  "Within the country’s economic territory": "Dentro do território econômico do país",
  "Expenditure, income and value-added approaches": "Abordagens pela despesa, pela renda e pelo valor adicionado",
  "Nominal versus real; level versus growth rate": "Nominal versus real; nível versus taxa de crescimento",
  "U.S. Bureau of Economic Analysis (BEA)": "Escritório de Análise Econômica dos EUA (BEA)",
  "Number of protons in the nucleus": "Número de prótons no núcleo",
  "Z for atomic number": "Z para número atômico",
  "Differ in neutron number while retaining the same proton number": "Diferem no número de nêutrons mantendo o mesmo número de prótons",
  "Periodic table of elements": "Tabela periódica dos elementos",
  "IUPAC Gold Book": "IUPAC Gold Book",
  "Second, metre, kilogram, ampere, kelvin, mole and candela": "Segundo, metro, quilograma, ampère, kelvin, mol e candela",
  "Bureau International des Poids et Mesures (BIPM)": "Bureau Internacional de Pesos e Medidas (BIPM)",
  "Ninth edition; revised version 4.01 (June 2026)": "Nona edição; versão revisada 4.01 (junho de 2026)",
  "Science, technology, industry and trade": "Ciência, tecnologia, indústria e comércio",
  "Public health and health communication": "Saúde pública e comunicação em saúde",
  "Access, understand, appraise and use": "Acessar, compreender, avaliar e usar",
  "Individuals, communities, organizations and services": "Indivíduos, comunidades, organizações e serviços",
  "World Health Organization (WHO)": "Organização Mundial da Saúde (OMS)",
  "Public-health specialist review": "Revisão por especialista em saúde pública",
  "Enabling people to increase control over and improve health": "Capacitar as pessoas a ampliar o controle sobre sua saúde e melhorá-la",
  "Ottawa Charter for Health Promotion": "Carta de Ottawa para a Promoção da Saúde",
  "5 interconnected action areas": "5 áreas de ação interconectadas",
  "Public-health, policy and community-participation approach": "Abordagem de saúde pública, políticas e participação comunitária",
  "UNESCO Institute for Statistics (UIS)": "Instituto de Estatística da UNESCO (UIS)",
  "ISCED 2011": "CINE/ISCED 2011",
  "9 levels, numbered 0 to 8": "9 níveis, numerados de 0 a 8",
  "ISCED-P for programmes and ISCED-A for attainment": "ISCED-P para programas e ISCED-A para nível concluído",
  "Statistical comparison and description of education systems": "Comparação estatística e descrição de sistemas educacionais",
  "All stages of life": "Todas as fases da vida",
  "Formal, non-formal and informal": "Formal, não formal e informal",
  "Family, school, community and workplace": "Família, escola, comunidade e ambiente de trabalho",
  "UNESCO Institute for Lifelong Learning (UIL)": "Instituto da UNESCO para Aprendizagem ao Longo da Vida (UIL)",
  "Continuous and inclusive learning opportunities": "Oportunidades contínuas e inclusivas de aprendizagem",
  "United Nations Statistics Division (UNSD)": "Divisão de Estatística das Nações Unidas (UNSD)",
  "Numeric statistical code for a country or area": "Código estatístico numérico de um país ou área",
  "818; ISO codes are EG and EGY": "818; os códigos ISO são EG e EGY",
  "International statistical grouping": "Agrupamento estatístico internacional",
  "Does not determine legal status, sovereignty or boundaries": "Não determina status jurídico, soberania nem fronteiras",
  "Geodetic reference frame": "Referencial geodésico",
  "Latitude, longitude and height as defined by the reference": "Latitude, longitude e altitude conforme definidas pelo referencial",
  "Navigation, positioning and mapping": "Navegação, posicionamento e mapeamento",
  "National Geospatial-Intelligence Agency (NGA)": "Agência Nacional de Inteligência Geoespacial (NGA)",
  "Not a map projection by itself": "Não é, por si só, uma projeção cartográfica",
  "Customer focus, leadership and engagement of people": "Foco no cliente, liderança e engajamento das pessoas",
  "Process approach and improvement": "Abordagem de processos e melhoria",
  "Evidence-based decisions and relationship management": "Decisões baseadas em evidências e gestão de relacionamentos",
  "International Organization for Standardization (ISO)": "Organização Internacional de Normalização (ISO)",
  "Integration of industrial processes with digital systems and data": "Integração de processos industriais com sistemas digitais e dados",
  "Additive manufacturing, robotics, trustworthy systems and digital models": "Manufatura aditiva, robótica, sistemas confiáveis e modelos digitais",
  "Improve visibility, coordination, control and decision making": "Melhorar a visibilidade, coordenação, controle e tomada de decisão",
  "An evolving field description, not one universal standard": "Descrição de um campo em evolução, não uma norma universal única",
  "2026/27": "2026/27",
  "1 July 2026": "1º de julho de 2026",
  "International Football Association Board (IFAB)": "International Football Association Board (IFAB)",
  "Rules of association football": "Regras do futebol",
  "Multiple language editions are provided in IFAB documents": "Edições em vários idiomas disponíveis nos documentos da IFAB",
  "International Olympic Committee (IOC)": "Comitê Olímpico Internacional (COI)",
  "24 June 2026": "24 de junho de 2026",
  "Codifying principles, rules and bye-laws for the Olympic Movement": "Codificação dos princípios, regras e estatutos do Movimento Olímpico",
  "Olympic Movement and Olympic Games": "Movimento Olímpico e Jogos Olímpicos",
  "Does not replace sport-specific technical rules": "Não substitui as regras técnicas específicas de cada modalidade",
  "North America": "América do Norte",
  "E, E10+, T, M and AO": "E, E10+, T, M e AO",
  "RP — Rating Pending": "RP — Classificação pendente",
  "Content descriptors identify specific content elements": "Os descritores de conteúdo identificam elementos específicos do conteúdo",
  "Entertainment Software Rating Board": "Entertainment Software Rating Board (ESRB)",
  "European scheme; participating countries and local application can vary": "Sistema europeu; países participantes e aplicação local podem variar",
  "3, 7, 12, 16 and 18": "3, 7, 12, 16 e 18",
  "Violence, language, fear, gambling, in-game purchases and others": "Violência, linguagem, medo, jogos de azar, compras no jogo e outros",
  "Pan European Game Information (PEGI)": "Pan European Game Information (PEGI)",
  "Not a direct equivalent of ESRB ratings": "Não equivale diretamente às classificações ESRB",
  "CVE-YEAR-NUMBER": "CVE-ANO-NÚMERO",
  "0–10 (Critical: 9.0–10.0)": "0–10 (Crítico: 9,0–10,0)",
  "CVE-2024-3094": "CVE-2024-3094",
  "5.6.0, 5.6.1": "5.6.0, 5.6.1",
  "10.0 Critical": "10,0 Crítico",
  "2024-03-29": "2024-03-29",
  "CVE-2021-44228": "CVE-2021-44228",
  "December 2021": "Dezembro de 2021",
  "IETF RFC 8446": "IETF RFC 8446",
  "August 2018": "Agosto de 2018",
  "IETF RFC 8996 (March 2021)": "IETF RFC 8996 (março de 2021)",
  "SpO2 estimate and pulse rate": "Estimativa de SpO2 e frequência de pulso",
  "ISO 80601-2-61 Second Edition (2017, corrected 2018)": "ISO 80601-2-61 segunda edição (2017, corrigida em 2018)",
  "1.5T and 3T (tesla)": "1,5 T e 3 T (tesla)",
  "None (non-ionizing)": "Nenhuma (não ionizante)",
  "ISO 6983 (G-code)": "ISO 6983 (código G)",
  "IEC 61131-3": "IEC 61131-3"
};
  const JURISDICTION_PT = {
  "الولايات المتحدة؛ إطار مرجعي طوعي قابل للاستخدام دوليًا": "Estados Unidos; estrutura de referência voluntária utilizável internacionalmente",
  "الولايات المتحدة؛ مسودة إرشادية ذات اهتمام دولي": "Estados Unidos; minuta de orientação de interesse internacional",
  "إطار أمريكي صادر عن NIST وقابل للتكييف دوليًا": "Estrutura americana emitida pelo NIST e adaptável internacionalmente",
  "مفهوم اقتصادي عام؛ المؤشرات والتعريفات الإحصائية بحسب كل بلد": "Conceito econômico geral; indicadores e definições estatísticas variam por país",
  "المفهوم عام؛ صفحة المصدر تشرح التعريف والمنهجية الأمريكية": "Conceito geral; a página de origem explica a definição e a metodologia americana",
  "اصطلاح علمي دولي": "Convenção científica internacional",
  "دولي": "Internacional",
  "مفهوم صحة عامة دولي": "Conceito internacional de saúde pública",
  "تصنيف دولي إحصائي؛ التطبيق على البرامج والمؤهلات حسب البلد": "Classificação estatística internacional; a aplicação a programas e qualificações varia por país",
  "مفهوم وسياسات تعليمية دولية": "Conceito e políticas educacionais internacionais",
  "تصنيف أممي للاستخدام الإحصائي": "Classificação da ONU para uso estatístico",
  "مرجع جيوديسي عالمي": "Referência geodésica global",
  "مبادئ معيارية إرشادية دولية": "Princípios normativos internacionais de orientação",
  "مجال صناعي دولي؛ صفحة المصدر تصف برنامج NIST الأمريكي": "Área industrial internacional; a página de origem descreve o programa americano do NIST",
  "كرة القدم على المستوى الدولي؛ تطبق القوانين وفق IFAB والجهات المنظمة": "Futebol em nível internacional; as regras são aplicadas pela IFAB e pelos órgãos competentes",
  "الحركة الأولمبية الدولية": "Movimento Olímpico Internacional",
  "أمريكا الشمالية أساسًا؛ لا يمثل تصنيفًا عالميًا موحدًا": "Principalmente América do Norte; não constitui uma classificação global unificada",
  "أوروبا والأسواق التي تعتمد PEGI": "Europa e mercados que adotam o sistema PEGI",
  "عالمي — مرجع دفاعي دولي للأمن السيبراني": "Global — referência defensiva internacional de cibersegurança",
  "عالمي — معيار إنترنت دولي": "Global — padrão internacional da Internet",
  "دولي؛ إشارات FDA الأمريكية والمعيار ISO": "Internacional; referências da FDA (EUA) e da norma ISO",
  "دولي؛ مراجع FDA وNIH الأمريكية": "Internacional; referências da FDA e do NIH (EUA)",
  "دولي؛ معايير التصنيع الصناعي": "Internacional; normas de fabricação industrial",
  "دولي؛ معايير الأتمتة الصناعية": "Internacional; normas de automação industrial"
};
  const LIMITATIONS_PT = {
  "The framework is voluntary, is not a safety or compliance certification, and does not replace local legal or regulatory requirements.": "A estrutura é voluntária, não constitui certificação de segurança ou conformidade e não substitui requisitos legais ou regulatórios locais.",
  "The draft is not final and may change. The stated 8 February 2027 comment deadline was checked on 16 December 2026 and should be reconfirmed before publication or use.": "A minuta não é final e pode sofrer alterações. O prazo indicado de 8 de fevereiro de 2027 para comentários foi verificado em 16 de dezembro de 2026 e deve ser reconfirmado antes da publicação ou uso.",
  "The framework does not prescribe specific technical controls or confer compliance certification merely by using its terminology.": "A estrutura não prescreve controles técnicos específicos nem concede certificação de conformidade apenas pelo uso de sua terminologia.",
  "This is an educational definition, not an inflation forecast or investment advice. Rates from different indexes, periods or countries should not be compared without aligning methodologies.": "Esta é uma definição educativa, não uma previsão de inflação nem recomendação de investimento. Taxas de índices, períodos ou países diferentes não devem ser comparadas sem alinhar as metodologias.",
  "Do not use BEA figures as direct GDP data for another country. International comparisons must account for prices, purchasing-power parity, exchange rates, period and methodology.": "Não utilize números do BEA como dados diretos do PIB de outro país. Comparações internacionais devem considerar preços, paridade do poder de compra, taxas de câmbio, período e metodologia.",
  "This is an educational reference record; consult the official source or a qualified specialist for professional decisions.": "Este é um registro de referência educativo; consulte a fonte oficial ou um especialista qualificado para decisões profissionais.",
  "This is general educational content and does not provide diagnosis, treatment or a substitute for medical consultation.": "Este é um conteúdo educativo geral e não oferece diagnóstico, tratamento nem substitui consulta médica.",
  "This record provides no treatment recommendations or clinical procedures; it is limited to the general concept of health promotion.": "Este registro não fornece recomendações terapêuticas nem procedimentos clínicos; limita-se ao conceito geral de promoção da saúde.",
  "ISCED classification does not establish degree equivalence or professional practice rights. Consult the national recognition authority or relevant professional body.": "A classificação ISCED/CINE não estabelece equivalência de diplomas nem direito de exercício profissional. Consulte a autoridade nacional de reconhecimento ou o conselho profissional competente.",
  "M49 codes do not establish sovereignty or boundaries and are not a political determination; cite a dated version of the official table.": "Os códigos M49 não estabelecem soberania nem fronteiras e não constituem decisão política; cite uma versão datada da tabela oficial.",
  "Naming WGS 84 alone is not enough to interpret every map file; coordinate format, height type, projection and transformations must be specified.": "Citar apenas WGS 84 não basta para interpretar todo arquivo cartográfico; formato de coordenadas, tipo de altitude, projeção e transformações precisam ser especificados.",
  "The principles are not a standalone certification and do not by themselves establish conformity to a specific standard. Do not claim certification without an audit and certificate from a competent body.": "Os princípios não são uma certificação independente e não comprovam, por si sós, conformidade com uma norma específica. Não alegue certificação sem auditoria e certificado emitido por órgão competente.",
  "This record does not claim a universal global standard or legal definition for smart manufacturing; consult the relevant sector or facility standards where needed.": "Este registro não afirma a existência de uma norma global universal ou definição jurídica única para manufatura inteligente; consulte as normas setoriais ou da unidade quando necessário.",
  "This is an index and reference record; it does not decide individual refereeing cases without the full text, context and relevant official interpretations.": "Este é um registro de índice e referência; não decide lances individuais de arbitragem sem o texto completo, o contexto e as interpretações oficiais pertinentes.",
  "For official legal or disciplinary interpretation, consult the Charter and regulations issued by the competent body rather than this summary.": "Para interpretação jurídica ou disciplinar oficial, consulte a Carta e os regulamentos emitidos pelo órgão competente, em vez deste resumo.",
  "This is a regional rating, not a substitute for parental guidance or reviewing full content, and it is not directly equivalent to PEGI categories.": "Esta é uma classificação regional, não substitui a orientação dos pais nem a avaliação completa do conteúdo, e não equivale diretamente às categorias PEGI.",
  "PEGI is not a worldwide scheme and is not directly equivalent to ESRB; consult the authority used in the user’s market.": "O PEGI não é um sistema mundial e não equivale diretamente ao ESRB; consulte a autoridade adotada no seu mercado.",
  "Defensive reference record only; contains no exploit code, proof-of-concept details or attack steps.": "Registro de referência exclusivamente defensivo; não contém código de exploração, detalhes de prova de conceito nem etapas de ataque.",
  "Defensive reference record only; no specific safe version number is listed because none was verified for this entry, and no exploit code or attack steps are included.": "Registro de referência exclusivamente defensivo; nenhum número específico de versão segura é listado por não ter sido verificado para este registro, e não inclui código de exploração nem etapas de ataque.",
  "Defensive reference record only; contains no exploit code or attack steps.": "Registro de referência exclusivamente defensivo; não contém código de exploração nem etapas de ataque.",
  "Reference specification record; actual deployment security depends on proper client and server configuration and updates.": "Registro de especificação de referência; a segurança real da implantação depende da configuração adequada e das atualizações de cliente e servidor.",
  "Educational information only. Not medical advice, diagnosis or treatment. Consult a qualified health professional.": "Apenas informação educativa. Não constitui orientação médica, diagnóstico nem tratamento. Consulte um profissional de saúde qualificado.",
  "Educational reference record only; omits unverified prices, machine brand specifications, axis counts, tolerances and spindle speeds.": "Registro de referência exclusivamente educativo; omite preços não verificados, especificações de marcas, número de eixos, tolerâncias e velocidades do fuso."
};
  const SECTION_TITLE_PT = {
  "Definition and scope": "Definição e escopo",
  "Concept and context": "Conceito e contexto",
  "Equations and units": "Equações e unidades",
  "Worked application example": "Exemplo resolvido",
  "Limitations and distinctions": "Limitações e distinções",
  "Distinctions and limitations": "Distinções e limitações",
  "Examples and applications": "Exemplos e aplicações",
  "Scientific basis and relationships": "Base científica e relações",
  "Example or application": "Exemplo ou aplicação",
  "Limitations and important distinctions": "Limitações e distinções importantes",
  "Structure and representation": "Estrutura e representação",
  "Concept and scope": "Conceito e escopo",
  "Mechanism or scientific basis": "Mecanismo ou base científica",
  "Examples and knowledge links": "Exemplos e conexões",
  "Limitations and verification": "Limitações e verificação",
  "Mechanism or structure": "Mecanismo ou estrutura",
  "Practical Example": "Exemplo prático",
  "Definition and concept": "Definição e conceito",
  "Concept and operating principle": "Conceito e princípio de funcionamento",
  "Architecture and types": "Arquitetura e tipos",
  "Uses and selection considerations": "Usos e critérios de escolha",
  "Applications and measurement": "Aplicações e medição",
  "Distinctions and common limits": "Distinções e limites comuns",
  "Representation and quantitative relations": "Representação e relações quantitativas",
  "Method and limitations": "Método e limitações",
  "Applications and verification": "Aplicações e verificação",
  "Practical Examples": "Exemplos práticos",
  "Practical Overview & Examples": "Visão geral prática e exemplos",
  "Scope & Governance": "Escopo e governança",
  "Distinctions and limits": "Distinções e limites",
  "Concept and operation": "Conceito e funcionamento",
  "Uses and selection criteria": "Usos e critérios de seleção",
  "Uses and measurement": "Usos e medição",
  "Concept & Mechanism": "Conceito e mecanismo",
  "Applications": "Aplicações",
  "Cache and power": "Cache e energia",
  "Company and brand relationship": "Relação entre empresa e marca",
  "Core functions": "Funções principais",
  "Concept and role": "Conceito e papel",
  "Structure and types": "Estrutura e tipos",
  "Version tracking and verification": "Acompanhamento de versões e verificação",
  "Methodology and reference period": "Metodologia e período de referência",
  "Terminology and units": "Terminologia e unidades",
  "Health review and use boundaries": "Revisão de saúde e limites de uso",
  "Geographic references and editions": "Referências geográficas e edições",
  "Implementation and performance measurement": "Implementação e medição de desempenho",
  "Regional scope and updates": "Escopo regional e atualizações",
  "Difference from an equation": "Diferença em relação a uma equação",
  "Specifications and Compatibility Notes": "Especificações e notas de compatibilidade",
  "Usage Summary": "Resumo de uso",
  "Historical Example": "Exemplo histórico",
  "Consumables & Official Support": "Suprimentos e suporte oficial",
  "Defensive Remediation Guidance": "Orientação defensiva de correção",
  "Definition and Standard": "Definição e norma",
  "Core Concept": "Conceito central",
  "General Defensive Principles": "Princípios defensivos gerais"
};
  const SEARCH_TERMS_PT = {
  "علوم": "Ciências",
  "كيمياء": "Química",
  "فيزياء": "Física",
  "تعريف": "Definição",
  "الكيمياء": "Química",
  "حركة": "Movimento",
  "ميكانيكا": "Mecânica",
  "الاهتزازات والموجات والبصريات": "Vibrações, ondas e óptica",
  "ديناميكا حرارية": "Termodinâmica",
  "قوانين الغازات": "Leis dos gases",
  "ميكانيكا كلاسيكية": "Mecânica clássica",
  "كهرباء": "Eletricidade",
  "اتزان": "Equilíbrio",
  "محاليل": "Soluções",
  "كهرباء ومغناطيسية": "Eletricidade e magnetismo",
  "الجدول الدوري": "Tabela periódica",
  "العناصر الكيميائية": "Elementos químicos",
  "الخواص الدورية": "Propriedades periódicas",
  "إحصاء": "Estatística",
  "التفاعلات الكيميائية": "Reações químicas",
  "الحسابات الكيميائية": "Estequiometria",
  "الموسوعة العلمية": "Enciclopédia científica",
  "رياضيات": "Matemática",
  "تعليم": "Educação",
  "الأمن السيبراني": "Cibersegurança",
  "المركبات الكيميائية": "Compostos químicos",
  "الصيغ الكيميائية": "Fórmulas químicas",
  "قوة": "Força",
  "صندوق النقد الدولي": "FMI",
  "طابعات": "Impressoras",
  "طاقة": "Energia",
  "جهد": "Tensão elétrica",
  "عتاد": "Hardware",
  "تخزين": "Armazenamento",
  "كتلة": "Massa",
  "تيار": "Corrente elétrica",
  "الذكاء الاصطناعي": "Inteligência artificial",
  "ناسا": "NASA",
  "معلومات تعليمية": "Informações educativas",
  "معالج": "Processador",
  "تقنية": "Tecnologia",
  "خدمات رقمية": "Serviços digitais",
  "حواسيب": "Computadores",
  "طباعة ليزر": "Impressão a laser",
  "تصوير": "Fotografia",
  "كاميرات": "Câmeras",
  "بصريات": "Óptica",
  "حوسبة": "Computação",
  "ذاكرة": "Memória",
  "لوحة أم": "Placa-mãe",
  "إقلاع": "Inicialização",
  "ذكاء اصطناعي": "Inteligência artificial",
  "تعلم آلي": "Aprendizado de máquina",
  "قياس": "Medição",
  "كيلوغرام": "Quilograma",
  "أمبير": "Ampère",
  "كلفن": "Kelvin",
  "إزاحة": "Deslocamento",
  "زمن": "Tempo",
  "شغل": "Trabalho",
  "حرارة": "Calor",
  "واط": "Watt",
  "موائع": "Fluidos",
  "إلكترون": "Elétron",
  "مجال كهربائي": "Campo elétrico",
  "دائرة كهربائية": "Circuito elétrico",
  "شحنة": "Carga elétrica",
  "دائرة": "Circuito",
  "مقاوم": "Resistor",
  "مقاومة": "Resistência elétrica",
  "موجة": "Onda",
  "ضوء": "Luz",
  "التضخم": "Inflação",
  "مؤشر أسعار المستهلك": "Índice de preços ao consumidor",
  "العدد الذري": "Número atômico",
  "الصحة العامة": "Saúde pública",
  "رموز الدول": "Códigos de países",
  "الأولمبياد": "Olimpíadas",
  "العمر المناسب": "Classificação indicativa",
  "ألعاب الفيديو": "Videogames",
  "التجارة الدولية": "Comércio internacional",
  "الحاويات": "Contêineres",
  "سلسلة التوريد": "Cadeia de suprimentos",
  "التشفير": "Criptografia",
  "بنك التسويات الدولية": "BIS",
  "علم الفلك": "Astronomia",
  "الاستقرار المالي": "Estabilidade financeira",
  "الحساب الجاري": "Conta corrente",
  "ميزان المدفوعات": "Balanço de pagamentos",
  "علم الوراثة": "Genética",
  "وكالة الفضاء الأوروبية": "Agência Espacial Europeia (ESA)",
  "الاحتياطي الفيدرالي": "Federal Reserve",
  "السياسة النقدية": "Política monetária",
  "أمن الويب": "Segurança na Web"
};
  const SOURCE_USED_FOR_PT = {
  "Verification of the definition, physical relations and conditions of use for this term.": "Verificação da definição, relações físicas e condições de uso deste termo.",
  "Undergraduate course reference covering electrostatics, circuits, magnetic fields, induction, and Maxwell’s equations; used as supporting academic verification.": "Referência universitária cobrindo eletrostática, circuitos, campos magnéticos, indução e equações de Maxwell; usada como verificação acadêmica de apoio.",
  "Cross-check of educational explanations, examples and distinctions among related chemistry concepts in the cited section.": "Verificação cruzada de explicações educativas, exemplos e distinções entre conceitos químicos relacionados na seção citada.",
  "Terminology and definition cross-check against the IUPAC Gold Book entry.": "Verificação cruzada de terminologia e definição com o registro do IUPAC Gold Book.",
  "Cross-check of educational explanation, conceptual distinctions and calculation or phenomenon context in the cited section.": "Verificação cruzada da explicação educativa, distinções conceituais e contexto de cálculo ou fenômeno na seção citada.",
  "Official reference for periodic organization, nomenclature and the periodic table.": "Referência oficial para organização periódica, nomenclatura e tabela periódica.",
  "Verification of periodic motion, simple harmonic motion, amplitude, period, phase, and spring oscillators.": "Verificação do movimento periódico, movimento harmônico simples, amplitude, período, fase e osciladores de mola.",
  "Terminology, scope and conceptual-relationship cross-check against the IUPAC Gold Book entry.": "Verificação cruzada de terminologia, escopo e relações conceituais com o registro do IUPAC Gold Book.",
  "Cross-check of groups, periods, blocks and trends in the periodic table.": "Verificação cruzada de grupos, períodos, blocos e tendências da tabela periódica.",
  "Independent academic cross-check for Chapter 17 Summary — Electrochemistry, including relevant concepts, equations, and introductory scope.": "Verificação acadêmica independente para o Capítulo 17 (Resumo) — Eletroquímica, incluindo conceitos, equações e escopo introdutório.",
  "Cross-check of VSEPR, electron-domain geometry, molecular shape, and polarity.": "Verificação cruzada de RPECV (VSEPR), geometria dos domínios eletrônicos, geometria molecular e polaridade.",
  "Independent academic cross-check for Chapter 12 Summary — Kinetics, including relevant concepts, equations, and introductory scope.": "Verificação acadêmica independente para o Capítulo 12 (Resumo) — Cinética química, incluindo conceitos, equações e escopo introdutório.",
  "Verification of traveling-wave properties, wave functions, wavelength, speed, and frequency.": "Verificação das propriedades de ondas progressivas, funções de onda, comprimento de onda, velocidade e frequência.",
  "Independent academic cross-check for 17.3 Electrode and Cell Potentials, including relevant concepts, equations, and introductory scope.": "Verificação acadêmica independente para a seção 17.3 (Potenciais de eletrodo e de célula), incluindo conceitos, equações e escopo introdutório.",
  "Cross-check of introductory molecular-shape terminology and definitions.": "Verificação cruzada da terminologia introdutória e definições de geometria molecular.",
  "Independent educational cross-check distinguishing acid/base strength, ionization extent, and equilibrium constants.": "Verificação educativa independente distinguindo força de ácidos/bases, grau de ionização e constantes de equilíbrio.",
  "Reference thermochemical data including formation and combustion enthalpies, heat capacities, and entropies.": "Dados termoquímicos de referência, incluindo entalpias de formação e combustão, capacidades térmicas e entropias.",
  "مرجع معماري رسمي للتعليمات والسجلات وإدارة الذاكرة والطاقة والتنفيذ متعدد المعالجات.": "Referência oficial de arquitetura para instruções, registradores, gerenciamento de memória e energia e execução multiprocessada.",
  "Verification of Newtonian gravity, gravitational fields and orbital motion.": "Verificação da gravitação newtoniana, campos gravitacionais e movimento orbital.",
  "Independent educational cross-check for dissolution equilibria, Ksp, Qsp, and precipitation prediction.": "Verificação educativa independente para equilíbrios de solubilidade, Kps, Qps e previsão de precipitação.",
  "Verification of the ideal-gas equation and combination of gas laws in pV=nRT.": "Verificação da equação dos gases ideais e combinação das leis dos gases em pV=nRT.",
  "Educational cross-check for thermodynamic laws, systems, and processes.": "Verificação educativa para leis, sistemas e processos termodinâmicos.",
  "Verification of rotational quantities, their definitions and relations to the rotation axis.": "Verificação de grandezas rotacionais, suas definições e relações com o eixo de rotação.",
  "Verification of charge, conductors, Coulomb’s law, electric fields, and dipoles.": "Verificação de carga, condutores, lei de Coulomb, campos elétricos e dipolos.",
  "Cross-check of electron configuration, atomic weight and published reference-table values.": "Verificação cruzada de configuração eletrônica, massa atômica e valores publicados em tabelas de referência.",
  "Independent academic cross-check for Chapter 13 Summary — Equilibrium, including relevant concepts, equations, and introductory scope.": "Verificação acadêmica independente para o Capítulo 13 (Resumo) — Equilíbrio químico, incluindo conceitos, equações e escopo introdutório.",
  "Independent educational cross-check for salt hydrolysis and acidic/basic ion behavior.": "Verificação educativa independente para hidrólise salina e comportamento ácido/básico de íons.",
  "Terminology cross-check for acid dissociation constant and pKa, including activity and standard-state qualifications.": "Verificação cruzada de terminologia para constante de dissociação ácida e pKa, incluindo ressalvas de atividade e estado padrão.",
  "Independent educational cross-check for titration, titration curves, and the distinction between equivalence and endpoint.": "Verificação educativa independente para titulação, curvas de titulação e distinção entre ponto de equivalência e ponto final.",
  "Academic verification of: statistical terminology including measures of centre and spread.": "Verificação acadêmica de terminologia estatística, incluindo medidas de tendência central e dispersão.",
  "Verification of atomic number, group, period, block, relative atomic mass, state at 20°C and electron configuration.": "Verificação de número atômico, grupo, período, bloco, massa atômica relativa, estado a 20 °C e configuração eletrônica.",
  "Cross-check of PubChem CID, formula and registered chemical descriptors.": "Verificação cruzada do PubChem CID, fórmula e descritores químicos registrados.",
  "Cross-check of dispersion, dipole attractions, hydrogen bonding, and effects on condensed-phase properties.": "Verificação cruzada de forças de dispersão, interações dipolares, ligações de hidrogênio e efeitos nas propriedades da fase condensada.",
  "Independent educational cross-check for pH, pOH, Kw, and solution classification with temperature context.": "Verificação educativa independente para pH, pOH, Kw e classificação de soluções no contexto da temperatura.",
  "Cross-check for the first law, internal energy, and distinction between heat and work.": "Verificação cruzada da primeira lei, energia interna e distinção entre calor e trabalho.",
  "Guide to NIST WebBook data and distinction between standard-state conditions and the temperature specified for each value.": "Guia dos dados do NIST WebBook e distinção entre condições de estado padrão e temperatura especificada para cada valor.",
  "Verification of refraction, Snell's law, and the relation between propagation speed and refractive index.": "Verificação da refração, lei de Snell e relação entre velocidade de propagação e índice de refração.",
  "مرجع تحسين رسمي لخصائص الأداء والتدفق التنفيذي والذاكرة المخبئية والتنبؤ بالتفرع والتعليمات المتجهة.": "Referência oficial de otimização para desempenho, pipeline de execução, memória cache, previsão de desvio e instruções vetoriais.",
  "Verification of formula, reported molar-mass value in g·mol⁻¹, CAS number and structure identifier recorded in the WebBook.": "Verificação da fórmula, massa molar informada em g·mol⁻¹, número CAS e identificador estrutural registrados no WebBook.",
  "Independent educational cross-check for stepwise ionization of polyprotic acids and bases.": "Verificação educativa independente para ionização por etapas de ácidos e bases polipróticos."
};
  const IMAGE_NOTES_PT = {
  "Photograph of a software development workspace. It illustrates the coding environment and is not claimed to show a verified JavaScript source file or a specific branded product.": "Fotografia de um ambiente de desenvolvimento de software. Ilustra o espaço de programação e não afirma mostrar um código-fonte JavaScript verificado nem um produto específico de marca.",
  "Illustrative photograph of an open laptop. No verifiable model name or operating-system release is visible, so it is not attributed to a specific manufacturer or OS version. Native dimensions are 736×736 pixels and it has not been artificially upscaled.": "Fotografia ilustrativa de um notebook aberto. Não é possível identificar modelo ou versão do sistema operacional, portanto não é atribuída a um fabricante específico. Dimensões originais: 736×736 pixels, sem ampliação artificial.",
  "General CPU illustration. It is not a silicon-die micrograph and does not verify an AMD Ryzen 5 9600X processor; it is shown only as a conceptual illustration.": "Ilustração genérica de CPU. Não é uma micrografia do chip de silício e não representa especificamente o AMD Ryzen 5 9600X; exibida apenas como ilustração conceitual.",
  "An aerial photograph of Apple Park in Cupertino, Apple’s headquarters. It represents the company and its campus, not an individual product.": "Fotografia aérea do Apple Park em Cupertino, sede da Apple. Representa a empresa e seu campus, e não um produto individual.",
  "A photograph of Bill Hewlett’s preserved office space at HP in Palo Alto, taken on 12 July 2025. It shows a preserved historical space, not the current exterior of HP headquarters.": "Fotografia do escritório preservado de Bill Hewlett na HP em Palo Alto, tirada em 12 de julho de 2025. Mostra um espaço histórico preservado, e não a fachada atual da sede da HP.",
  "The company page reuses the same licensed photograph used by the Canon brand record: a Canon EOS R5 Mark II photographed on 19 September 2024. It represents a company product, not its headquarters.": "A página da empresa reutiliza a mesma fotografia licenciada do registro da marca Canon: uma Canon EOS R5 Mark II fotografada em 19 de setembro de 2024. Representa um produto da empresa, e não sua sede.",
  "A photograph of the black iPhone 17 at the Apple The Exchange TRX launch event in Kuala Lumpur on 19 September 2025. It is a recent Apple product example, not a MacBook Pro M4 image.": "Fotografia do iPhone 17 preto no evento de lançamento da Apple em Kuala Lumpur em 19 de setembro de 2025. É um exemplo recente de produto da Apple, e não uma imagem do MacBook Pro M4.",
  "A photograph of the black HP Laptop 15s-eq1319ur, captured on 26 December 2025. It is a documented example from HP’s laptop family; the pictured model is named explicitly and is not claimed to be HP’s latest model.": "Fotografia do notebook preto HP Laptop 15s-eq1319ur, capturada em 26 de dezembro de 2025. É um exemplo documentado da linha de notebooks da HP; o modelo fotografado é nomeado explicitamente e não é apresentado como o lançamento mais recente da marca.",
  "The official HP image shows the 4102fdw from the 4000 Series. HP announced an updated Pro 4000/4100 portfolio in March 2026, then announced the Enterprise X700 family with X728 and X778 in December 2026. This image is not one of those Enterprise models and is not the 4103fdw.": "A imagem oficial da HP mostra o modelo 4102fdw da série 4000. A HP anunciou um portfólio atualizado Pro 4000/4100 em março de 2026 e, depois, a família Enterprise X700 (X728 e X778) em dezembro de 2026. Esta imagem não representa esses modelos Enterprise nem a 4103fdw.",
  "A front photograph of the Canon EOS R5 Mark II, captured on 19 September 2024. It represents a documented recent Canon model and is distinct from the Canon EOS R1 image used on the company record.": "Fotografia frontal da Canon EOS R5 Mark II, capturada em 19 de setembro de 2024. Representa um modelo recente documentado da Canon e difere da imagem da Canon EOS R1 usada no registro da empresa.",
  "Apple Newsroom contains official product imagery, while Apple Support confirms the 2024 14-inch M4 model. No image is attached to this record yet.": "O Apple Newsroom contém imagens oficiais do produto e o Suporte da Apple confirma o modelo M4 de 14 polegadas de 2024. Nenhuma imagem está anexada a este registro no momento.",
  "The product image hosted on HP’s official CDN is linked to HP’s page identifying the HP LaserJet Pro MFP 4103fdw, product number 2Z629A. It loads directly from HP and is not stored in the ZIP. HP does not publish the capture date or original file dimensions on the accessible page, and no separate rehosting license was identified; the image therefore remains an official-source hotlink rather than a locally copied asset.": "A imagem oficial hospedada na CDN da HP está vinculada à página da HP LaserJet Pro MFP 4103fdw (código 2Z629A). Ela carrega diretamente da HP e não é armazenada localmente. Como a HP não informa data de captura nem licença de redistribuição na página acessível, a imagem permanece vinculada à fonte oficial.",
  "Apple’s official page provides M4 information and technical graphics. No photograph of the chip is attached to this record yet.": "A página oficial da Apple apresenta informações e gráficos técnicos do chip M4. Nenhuma fotografia do chip está anexada a este registro no momento.",
  "The official HP Store image shows the 4102fdw (2Z624F). It is not the 4103fdw.": "A imagem oficial da HP Store mostra a 4102fdw (2Z624F), e não a 4103fdw.",
  "The photograph matches the EOS R5 Mark II model and is not used to depict other Canon models.": "A fotografia corresponde ao modelo EOS R5 Mark II e não é usada para representar outros modelos da Canon.",
  "The image depicts the internal silicon die of the exact Ryzen 5 9600X; it is not a package photograph or another AMD processor.": "A imagem retrata o chip interno de silício exato do Ryzen 5 9600X; não é uma foto da embalagem nem de outro processador AMD.",
  "This is an abstract technical concept and does not require a product photograph. The site uses a concept card rather than an unrelated image.": "Este é um conceito técnico abstrato e não requer fotografia de produto. O site usa um card conceitual em vez de uma imagem não relacionada.",
  "This is an abstract scientific or engineering concept and does not require a product photograph. The page uses a concept card instead of unrelated imagery or a generated image presented as experimental evidence.": "Este é um conceito científico ou de engenharia abstrato e não requer fotografia de produto. A página usa um card conceitual em vez de imagens não relacionadas ou geradas como suposta evidência experimental.",
  "This is an abstract scientific or engineering concept and does not require a product photograph. The page uses a concept card rather than unrelated imagery or a generated image presented as experimental evidence.": "Este é um conceito científico ou de engenharia abstrato e não requer fotografia de produto. A página usa um card conceitual em vez de imagens não relacionadas ou geradas como suposta evidência experimental.",
  "Educational conceptual representation; it is not presented as a photograph of a specific chip or product.": "Representação conceitual educativa; não é apresentada como fotografia de um chip ou produto específico.",
  "This is a concept, framework or classification. No product photograph or generated image is presented as an official source image; the conceptual treatment is not the source document.": "Este é um conceito, estrutura ou classificação. Nenhuma fotografia de produto ou imagem gerada é apresentada como imagem oficial da fonte; o tratamento conceitual não substitui o documento original.",
  "This is an abstract mathematical/statistical concept; no product or documentary photograph is needed to explain it.": "Este é um conceito matemático/estatístico abstrato; nenhuma fotografia de produto ou documental é necessária para explicá-lo.",
  "This is an abstract chemistry/science concept; no product photograph is needed to explain it.": "Este é um conceito abstrato de química/ciência; nenhuma fotografia de produto é necessária para explicá-lo.",
  "An abstract chemistry concept; no product or verified experimental photograph is required for this record.": "Conceito abstrato de química; nenhuma fotografia de produto ou experimental verificada é exigida para este registro.",
  "A scientific concept record; no verified product or experimental photograph is required for this entry.": "Registro de conceito científico; nenhuma fotografia de produto ou experimental verificada é exigida para este registro.",
  "This is an abstract chemistry concept; no unverified product photograph or illustrative photograph is used.": "Este é um conceito abstrato de química; nenhuma fotografia de produto ou ilustrativa não verificada é utilizada.",
  "Conceptual chemistry record; no unverified substance or experiment photograph is claimed.": "Registro conceitual de química; nenhuma fotografia não verificada de substância ou experimento é reivindicada.",
  "Abstract scientific term; no photograph is required to establish the concept and no unverified image is attributed to it.": "Termo científico abstrato; nenhuma fotografia é necessária para definir o conceito e nenhuma imagem não verificada lhe é atribuída.",
  "This is an abstract physics concept and does not require a product photograph. The page uses a concept card instead of unrelated imagery or a generated image presented as experimental evidence.": "Este é um conceito abstrato de física e não requer fotografia de produto. A página usa um card conceitual em vez de imagens não relacionadas ou geradas como suposta evidência experimental.",
  "This is an abstract physics concept and does not require a product photograph. The page uses a concept card instead of unrelated imagery or generated content presented as experimental evidence.": "Este é um conceito abstrato de física e não requer fotografia de produto. A página usa um card conceitual em vez de imagens não relacionadas ou conteúdo gerado como suposta evidência experimental.",
  "This is an abstract technical or reference concept and does not require a product photograph. The site uses a concept card rather than an unrelated image.": "Este é um conceito técnico ou de referência abstrato e não requer fotografia de produto. O site usa um card conceitual em vez de uma imagem não relacionada.",
  "No dedicated rights-cleared photograph is currently assigned to this record; the site displays a unified category card alongside the verified metadata and official sources.": "Nenhuma fotografia dedicada com direitos liberados está atribuída a este registro no momento; o site exibe um card unificado da categoria junto aos metadados verificados e às fontes oficiais.",
  "No verified rights-cleared exact-model photograph is currently attached; the site displays a unified category visual rather than an unverified or mismatched image.": "Nenhuma fotografia verificada com direitos liberados para o modelo exato está anexada no momento; o site exibe um visual unificado da categoria em vez de uma imagem não verificada ou incorreta.",
  "Software and mathematical concept with no physical product photograph; details rely on foundational architecture specifications.": "Conceito de software e matemática sem fotografia de produto físico; os detalhes baseiam-se nas especificações fundamentais de arquitetura.",
  "Software retrieval-and-generation architecture pattern with no physical product photograph.": "Padrão de arquitetura de software de recuperação e geração sem fotografia de produto físico.",
  "Hardware architecture definition for an integrated neural accelerator documented via official specifications.": "Definição de arquitetura de hardware para acelerador neural integrado, documentada por especificações oficiais.",
  "Software containerization platform definition without a physical product photograph.": "Definição de plataforma de conteinerização de software sem fotografia de produto físico.",
  "Cloud-native container orchestration platform definition with no physical device photograph.": "Definição de plataforma nativa em nuvem de orquestração de contêineres sem fotografia de dispositivo físico.",
  "Macroeconomic monetary policy concept with no physical product photograph; documented via central bank and international institution sources.": "Conceito macroeconômico de política monetária sem fotografia de produto físico; documentado por fontes de bancos centrais e instituições internacionais.",
  "Standard financial formula and metric with no physical product photograph.": "Fórmula e métrica financeira padrão sem fotografia de produto físico.",
  "Public-finance and institutional investment concept with no physical product photograph.": "Conceito de finanças públicas e investimento institucional sem fotografia de produto físico.",
  "Molecular biotechnology concept with no physical product photograph.": "Conceito de biotecnologia molecular sem fotografia de produto físico.",
  "Biomedical immunology concept with no physical product photograph.": "Conceito de imunologia biomédica sem fotografia de produto físico.",
  "Fundamental quantum physics phenomenon with no physical product photograph.": "Fenômeno fundamental de física quântica sem fotografia de produto físico.",
  "Molecular biology laboratory method with no physical product photograph.": "Método laboratorial de biologia molecular sem fotografia de produto físico.",
  "Methodological research and education concept with no physical product photograph.": "Conceito metodológico de pesquisa e educação sem fotografia de produto físico.",
  "Educational psychology and instructional design theory with no physical product photograph.": "Teoria de psicologia educacional e design instrucional sem fotografia de produto físico.",
  "Learning theory concept with no physical product photograph.": "Conceito de teoria da aprendizagem sem fotografia de produto físico.",
  "International quality management standard with no physical product photograph.": "Norma internacional de gestão da qualidade sem fotografia de produto físico.",
  "Statistical quality and process-improvement methodology with no physical product photograph.": "Metodologia estatística de qualidade e melhoria de processos sem fotografia de produto físico.",
  "Natural geographic feature with no attached photograph in this record.": "Acidente geográfico natural sem fotografia anexada neste registro.",
  "Maritime waterway feature with no attached photograph in this record.": "Via marítima sem fotografia anexada neste registro.",
  "Deep-ocean geographic feature with no attached photograph in this record.": "Feição geográfica de oceano profundo sem fotografia anexada neste registro.",
  "Natural mountain peak with no attached photograph in this record.": "Pico de montanha natural sem fotografia anexada neste registro.",
  "International sporting tournament with no attached photograph in this record.": "Torneio esportivo internacional sem fotografia anexada neste registro.",
  "Multi-sport international event with no attached photograph in this record.": "Evento multiesportivo internacional sem fotografia anexada neste registro.",
  "Association football law with no attached photograph in this record.": "Regra do futebol sem fotografia anexada neste registro.",
  "Digital competitive gaming domain with no attached photograph in this record.": "Modalidade competitiva de jogos digitais sem fotografia anexada neste registro.",
  "Major historical era with no attached photograph in this record.": "Grande era histórica sem fotografia anexada neste registro.",
  "Historical printing invention with no attached photograph in this record.": "Invenção histórica da impressão sem fotografia anexada neste registro.",
  "Historical artifact housed at the British Museum with no attached photograph in this record.": "Artefato histórico abrigado no Museu Britânico sem fotografia anexada neste registro.",
  "Historic spaceflight mission with no attached photograph in this record.": "Missão espacial histórica sem fotografia anexada neste registro.",
  "Country reference record with no attached photograph.": "Registro de referência de país sem fotografia anexada.",
  "Geographic sea feature with no attached photograph.": "Mar geográfico sem fotografia anexada.",
  "Geographic ocean basin with no attached photograph.": "Bacia oceânica geográfica sem fotografia anexada.",
  "Molecular genetics concept with no attached photograph.": "Conceito de genética molecular sem fotografia anexada.",
  "International climate treaty with no attached photograph.": "Tratado climático internacional sem fotografia anexada.",
  "Energy and climate science concept with no attached photograph.": "Conceito de energia e ciência do clima sem fotografia anexada.",
  "Atmospheric physics and climate concept with no attached photograph.": "Conceito de física atmosférica e clima sem fotografia anexada.",
  "Biological and biochemical process with no attached photograph.": "Processo biológico e bioquímico sem fotografia anexada.",
  "National space agency record with no attached photograph.": "Registro de agência espacial nacional sem fotografia anexada.",
  "International sports governing body with no attached photograph.": "Entidade internacional reguladora do esporte sem fotografia anexada.",
  "International financial institution with no attached photograph.": "Instituição financeira internacional sem fotografia anexada.",
  "Specialized UN agency record with no attached photograph.": "Registro de agência especializada da ONU sem fotografia anexada.",
  "International team sport record with no attached photograph.": "Registro de esporte coletivo internacional sem fotografia anexada.",
  "International sports organization record with no attached photograph.": "Registro de organização esportiva internacional sem fotografia anexada.",
  "Genetic medical therapy concept with no attached photograph.": "Conceito de terapia médica genética sem fotografia anexada.",
  "Specialized UN health agency record with no attached photograph.": "Registro de agência especializada de saúde da ONU sem fotografia anexada.",
  "International development finance institution with no attached photograph.": "Instituição financeira internacional de desenvolvimento sem fotografia anexada.",
  "Geographic seawater inlet record with no attached photograph.": "Registro de enseada ou braço de mar sem fotografia anexada.",
  "Natural astronomical satellite record with no attached photograph.": "Registro de satélite astronômico natural sem fotografia anexada.",
  "Historical science-exploration event with no attached photograph.": "Evento histórico de exploração científica sem fotografia anexada.",
  "Data protection legal regulation with no attached photograph.": "Regulamentação legal de proteção de dados sem fotografia anexada.",
  "Software licensing concept with no attached photograph.": "Conceito de licenciamento de software sem fotografia anexada.",
  "Cybersecurity encryption method with no attached photograph.": "Método de criptografia em cibersegurança sem fotografia anexada.",
  "Web search visibility discipline with no attached photograph.": "Disciplina de visibilidade em mecanismos de busca sem fotografia anexada.",
  "Distributed web infrastructure concept with no attached photograph.": "Conceito de infraestrutura web distribuída sem fotografia anexada."
};
  const REVISIONS_BY_ID_PT = {
  "tls-1-3": {
    "RFC 8996": {
      "title": "IETF RFC 8996 — Descontinuação do TLS 1.0 e TLS 1.1",
      "summary": "Especificação oficial da IETF publicada em março de 2021 que descontinua formalmente as versões TLS 1.0 e TLS 1.1.",
      "status": "Descontinuação de TLS 1.0 e 1.1"
    },
    "RFC 8446": {
      "title": "IETF RFC 8446 — Protocolo Transport Layer Security (TLS) versão 1.3",
      "summary": "Especificação oficial da IETF publicada em agosto de 2018 para o protocolo Transport Layer Security (TLS) versão 1.3.",
      "status": "Especificação publicada"
    }
  },
  "device-pulse-oximeter": {
    "ISO 80601-2-61": {
      "title": "ISO 80601-2-61 (segunda edição, 2017; corrigida em 2018)",
      "summary": "Requisitos particulares para segurança básica e desempenho essencial de equipamentos de oximetria de pulso citados pela FDA; apenas referência educativa, não constitui orientação clínica.",
      "status": "Segunda edição — Reconhecida pela FDA"
    }
  }
};
  const REV_STATUS_PT = {
  "Deprecating TLS 1.0 & 1.1": "Descontinuação de TLS 1.0 e 1.1",
  "Published Specification": "Especificação publicada",
  "Second Edition — FDA Recognized": "Segunda edição — Reconhecida pela FDA"
};
  const PUBLICATION_NOTICE_PT = "As informações deste registro são apenas para fins educativos e de referência. Consulte sempre as fontes oficiais citadas antes de tomar decisões técnicas, médicas, jurídicas ou financeiras.";

  const translateFieldLabel = (en, rawVal) => FIELD_LABELS_PT[en] || FIELD_LABELS_PT[rawVal] || "";
  const translateFactValue = (en, rawVal) => FACT_VALUES_PT[en] || FACT_VALUES_PT[rawVal] || "";
  const translateSourceUsedFor = (en, rawVal) => SOURCE_USED_FOR_PT[en] || SOURCE_USED_FOR_PT[rawVal] || "";
  const translateSearchTerm = (term) => SEARCH_TERMS_PT[term] || "";
  const translateRevisionStatus = (status) => REV_STATUS_PT[status] || status || "";

  window.FUNCTIVO_RECORDS_PT = Object.freeze({
    byId: Object.freeze(Object.fromEntries(
      Object.entries(PT).map(([id, [title, summary]]) => [id, Object.freeze({ title, summary })])
    )),
    fieldLabels: Object.freeze(FIELD_LABELS_PT),
    factValues: Object.freeze(FACT_VALUES_PT),
    jurisdictionMap: Object.freeze(JURISDICTION_PT),
    limitations: Object.freeze(LIMITATIONS_PT),
    sectionTitleMap: Object.freeze(SECTION_TITLE_PT),
    searchTermsMap: Object.freeze(SEARCH_TERMS_PT),
    sourceUsedForMap: Object.freeze(SOURCE_USED_FOR_PT),
    imageNotes: Object.freeze(IMAGE_NOTES_PT),
    revisionsById: Object.freeze(REVISIONS_BY_ID_PT),
    publicationNotice: PUBLICATION_NOTICE_PT,
    translateFieldLabel,
    translateFactValue,
    translateSourceUsedFor,
    translateSearchTerm,
    translateRevisionStatus
  });
})();
