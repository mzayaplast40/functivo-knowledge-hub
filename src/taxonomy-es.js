/* Spanish (es) localization overlay for all 52 taxonomy topics. */
(() => {
  "use strict";
  const TAIL = " Esta página introduce el tema en contexto y presenta la terminología relacionada y las principales áreas para explorar. Para decisiones técnicas, legales o financieras, consulta la documentación oficial y fuentes especializadas.";
  const GROUPS = {
    "Core concepts": "Conceptos fundamentales",
    "Companies & brands": "Empresas y marcas",
    "Hardware & devices": "Hardware y dispositivos",
    "Support & compatibility": "Soporte y compatibilidad",
    "Software by use": "Software por uso",
    "Systems & editions": "Sistemas y ediciones",
    "Artificial intelligence": "Inteligencia artificial",
    "Economics & markets": "Economía y mercados",
    "Natural sciences": "Ciencias naturales",
    "Education & disciplines": "Educación y disciplinas",
    "Geography & places": "Geografía y lugares",
    "Industry & products": "Industria y productos",
    "Sports & entertainment": "Deportes y entretenimiento"
  };
  const BY_ID = {
    "scientific-terminology": ["Terminología científica", "Términos utilizados para describir fenómenos, principios y procesos en las distintas disciplinas científicas.", "Conceptos fundamentales"],
    "technical-concepts": ["Conceptos tecnológicos", "Términos que explican cómo funcionan los sistemas, dispositivos y servicios digitales.", "Conceptos fundamentales"],
    "economic-terms": ["Términos económicos", "Conceptos que ayudan a comprender los mercados, la producción, los precios y la política económica.", "Conceptos fundamentales"],
    "legal-concepts": ["Conceptos legales", "Guía introductoria de principios y términos jurídicos; consulta la legislación oficial para una interpretación vinculante.", "Conceptos fundamentales"],
    "samsung": ["Samsung", "Empresa tecnológica dedicada a la electrónica, dispositivos y servicios.", "Empresas y marcas"],
    "apple": ["Apple", "Empresa tecnológica que desarrolla dispositivos, software y servicios digitales en un ecosistema integrado.", "Empresas y marcas"],
    "hp": ["HP", "Marca tecnológica reconocida por sus ordenadores, soluciones de impresión y entornos de trabajo.", "Empresas y marcas"],
    "microsoft": ["Microsoft", "Empresa de software, servicios en la nube y dispositivos, conocida por Windows entre otros productos.", "Empresas y marcas"],
    "cpu-processor": ["Procesador CPU", "Unidad que ejecuta instrucciones y procesa datos en ordenadores y dispositivos digitales.", "Hardware y dispositivos"],
    "computer-printer": ["Impresora", "Dispositivo que genera copias impresas a partir de documentos o imágenes digitales.", "Hardware y dispositivos"],
    "scanner": ["Escáner", "Dispositivo que captura imágenes digitales de documentos en papel o fotografías para almacenarlos o procesarlos.", "Hardware y dispositivos"],
    "router": ["Router", "Dispositivo que enruta el tráfico de datos entre redes y equipos conectados.", "Hardware y dispositivos"],
    "printer-drivers": ["Controladores de impresora", "Software que permite al sistema operativo comunicarse con una impresora y enviar trabajos de impresión.", "Soporte y compatibilidad"],
    "audio-drivers": ["Controladores de audio", "Componentes de software que permiten al sistema operativo utilizar el hardware y las salidas de sonido.", "Soporte y compatibilidad"],
    "network-drivers": ["Controladores de red", "Permiten que el sistema operativo utilice los adaptadores de red y se comunique por conexiones cableadas o inalámbricas.", "Soporte y compatibilidad"],
    "firmware": ["Firmware", "Software de bajo nivel que controla funciones esenciales dentro de los dispositivos electrónicos.", "Soporte y compatibilidad"],
    "design-software": ["Software de diseño", "Aplicaciones para crear diseños visuales, gráficos y recursos destinados a publicación.", "Software por uso"],
    "photo-editing": ["Edición fotográfica", "Herramientas para ajustar imágenes, mejorar su calidad y gestionar color, capas y exportación.", "Software por uso"],
    "video-editing": ["Edición de vídeo", "Software para cortar y organizar clips, procesar audio y añadir efectos y títulos.", "Software por uso"],
    "developer-tools": ["Herramientas de desarrollo", "Entornos y utilidades para escribir, probar y gestionar software y supervisar su rendimiento.", "Software por uso"],
    "windows-11": ["Windows 11", "Sistema operativo de escritorio con múltiples ediciones, requisitos del sistema y actualizaciones.", "Sistemas y ediciones"],
    "macos": ["macOS", "Sistema operativo de Apple para ordenadores Mac, diseñado con integración entre hardware y software.", "Sistemas y ediciones"],
    "linux": ["Linux", "Familia de sistemas operativos basada en el núcleo Linux, disponible en numerosas distribuciones.", "Sistemas y ediciones"],
    "android-ios": ["Android e iOS", "Dos de los principales sistemas operativos móviles, cada uno con su ecosistema de aplicaciones, actualizaciones y funciones.", "Sistemas y ediciones"],
    "artificial-intelligence": ["Inteligencia artificial", "Disciplina orientada a desarrollar sistemas capaces de realizar tareas que suelen requerir capacidades cognitivas humanas.", "Inteligencia artificial"],
    "machine-learning": ["Aprendizaje automático", "Enfoque de la IA en el que los modelos aprenden patrones a partir de datos para realizar tareas concretas.", "Inteligencia artificial"],
    "cloud-computing": ["Computación en la nube", "Prestación bajo demanda de servicios de cómputo, almacenamiento y redes a través de internet.", "Inteligencia artificial"],
    "cybersecurity": ["Ciberseguridad", "Prácticas y tecnologías para proteger sistemas, redes y datos frente a amenazas digitales.", "Inteligencia artificial"],
    "economic-inflation": ["Inflación económica", "Aumento generalizado y sostenido del nivel de precios a lo largo del tiempo.", "Economía y mercados"],
    "currency-exchange": ["Tipos de cambio de divisas", "Valor de una moneda respecto a otra, influido por factores económicos y de mercado.", "Economía y mercados"],
    "stocks": ["Acciones", "Títulos valores que representan una participación en la propiedad de una empresa, sujetos a la ley aplicable.", "Economía y mercados"],
    "accounting": ["Contabilidad", "Sistema para registrar, clasificar y resumir operaciones financieras y elaborar informes sobre ellas.", "Economía y mercados"],
    "physics": ["Física", "Estudio de la materia, la energía, el movimiento, las fuerzas y las leyes que rigen los fenómenos naturales.", "Ciencias naturales"],
    "chemistry": ["Química", "Estudio de la composición, propiedades y transformaciones de las sustancias y sus reacciones.", "Ciencias naturales"],
    "biology": ["Biología", "Estudio de los seres vivos, su estructura, funciones, evolución y entornos.", "Ciencias naturales"],
    "astronomy": ["Astronomía", "Estudio de los cuerpos celestes, el espacio y los fenómenos más allá de la atmósfera terrestre.", "Ciencias naturales"],
    "university-majors": ["Carreras universitarias", "Disciplinas académicas organizadas por las universidades en distintos programas y titulaciones.", "Educación y disciplinas"],
    "academic-degrees": ["Titulaciones académicas", "Certificaciones otorgadas por instituciones educativas al completar los requisitos de un programa.", "Educación y disciplinas"],
    "scientific-method": ["Método científico", "Enfoque sistemático para formular preguntas, comprobar hipótesis y analizar resultados.", "Educación y disciplinas"],
    "inventions": ["Inventos", "Nuevas soluciones, herramientas o métodos que resuelven un problema o cumplen una función específica.", "Educación y disciplinas"],
    "countries-capitals": ["Países y capitales", "Introducción a los países, sus capitales, ubicaciones y características geográficas.", "Geografía y lugares"],
    "continents": ["Continentes", "Grandes divisiones geográficas de tierra firme, cuyos límites varían según los modelos aceptados.", "Geografía y lugares"],
    "oceans-seas": ["Océanos y mares", "Masas de agua salada que difieren en extensión, profundidad y características geográficas.", "Geografía y lugares"],
    "rivers": ["Ríos", "Cursos naturales de agua que fluyen sobre la tierra y se vinculan con ecosistemas y asentamientos humanos.", "Geografía y lugares"],
    "3d-printing": ["Impresión 3D", "Técnicas de fabricación que construyen objetos capa por capa a partir de modelos digitales.", "Industria y productos"],
    "raw-materials": ["Materias primas", "Materiales de entrada utilizados en la fabricación o transformación para elaborar otros bienes.", "Industria y productos"],
    "industrial-machines": ["Maquinaria industrial", "Equipos empleados en producción, conformado, ensamblaje y manejo de materiales.", "Industria y productos"],
    "technical-specifications": ["Especificaciones técnicas", "Detalles que describen las características, el rendimiento y los requisitos de uso de un producto o dispositivo.", "Industria y productos"],
    "olympic-sports": ["Deportes olímpicos", "Explora los deportes incluidos en el programa olímpico, sus disciplinas y reglas generales.", "Deportes y entretenimiento"],
    "football-rules": ["Reglamento de fútbol", "Introducción a las reglas generales del fútbol asociación, el arbitraje y la estructura del partido.", "Deportes y entretenimiento"],
    "sports-equipment": ["Equipamiento deportivo", "Material utilizado para entrenamiento y competición, variable según el deporte y el nivel.", "Deportes y entretenimiento"],
    "video-games": ["Videojuegos", "Juegos interactivos que se ejecutan en ordenadores, consolas, dispositivos móviles o plataformas en la nube.", "Deportes y entretenimiento"]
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
  window.FUNCTIVO_TAXONOMY_ES = payload;
  if (Array.isArray(window.FUNCTIVO_TAXONOMY?.topics)) {
    for (const topic of window.FUNCTIVO_TAXONOMY.topics) {
      const es = payload.byId[topic.id];
      if (es) {
        topic.titleEs = es.title;
        topic.summaryEs = es.summary;
        topic.groupEs = es.group;
        topic.contentEs = es.content;
      }
    }
  }
})();
