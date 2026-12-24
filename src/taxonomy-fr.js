/* French (fr) localization overlay for all 52 taxonomy topics. */
(() => {
  "use strict";
  const TAIL = " Cette page présente le sujet dans son contexte ainsi que la terminologie associée et les principaux axes à explorer. Pour toute décision technique, juridique ou financière, consultez la documentation officielle et des sources spécialisées.";
  const GROUPS = {
    "Core concepts": "Concepts fondamentaux",
    "Companies & brands": "Entreprises et marques",
    "Hardware & devices": "Matériel et appareils",
    "Support & compatibility": "Support et compatibilité",
    "Software by use": "Logiciels par usage",
    "Systems & editions": "Systèmes et éditions",
    "Artificial intelligence": "Intelligence artificielle",
    "Economics & markets": "Économie et marchés",
    "Natural sciences": "Sciences naturelles",
    "Education & disciplines": "Éducation et disciplines",
    "Geography & places": "Géographie et lieux",
    "Industry & products": "Industrie et produits",
    "Sports & entertainment": "Sports et divertissement"
  };
  const BY_ID = {
    "scientific-terminology": ["Terminologie scientifique", "Termes utilisés pour décrire des phénomènes, principes et processus dans les différentes disciplines scientifiques.", "Concepts fondamentaux"],
    "technical-concepts": ["Concepts technologiques", "Termes qui expliquent le fonctionnement des systèmes, appareils et services numériques.", "Concepts fondamentaux"],
    "economic-terms": ["Termes économiques", "Concepts permettant de comprendre les marchés, la production, les prix et la politique économique.", "Concepts fondamentaux"],
    "legal-concepts": ["Concepts juridiques", "Guide introductif de principes et termes juridiques ; consultez la législation officielle pour toute interprétation contraignante.", "Concepts fondamentaux"],
    "samsung": ["Samsung", "Entreprise technologique spécialisée dans l'électronique, les appareils et les services.", "Entreprises et marques"],
    "apple": ["Apple", "Entreprise technologique développant des appareils, logiciels et services numériques au sein d'un écosystème intégré.", "Entreprises et marques"],
    "hp": ["HP", "Marque technologique reconnue pour ses ordinateurs, solutions d'impression et environnements de travail.", "Entreprises et marques"],
    "microsoft": ["Microsoft", "Entreprise de logiciels, services cloud et appareils, notamment connue pour Windows.", "Entreprises et marques"],
    "cpu-processor": ["Processeur CPU", "Unité qui exécute les instructions et traite les données dans les ordinateurs et appareils numériques.", "Matériel et appareils"],
    "computer-printer": ["Imprimante", "Appareil produisant des copies papier à partir de documents ou d'images numériques.", "Matériel et appareils"],
    "scanner": ["Scanner", "Appareil capturant des images numériques de documents papier ou de photographies pour archivage ou traitement.", "Matériel et appareils"],
    "router": ["Routeur", "Appareil acheminant le trafic de données entre les réseaux et les équipements connectés.", "Matériel et appareils"],
    "printer-drivers": ["Pilotes d'imprimante", "Logiciels permettant au système d'exploitation de communiquer avec une imprimante et d'envoyer des tâches d'impression.", "Support et compatibilité"],
    "audio-drivers": ["Pilotes audio", "Composants logiciels permettant au système d'exploitation d'exploiter le matériel et les sorties sonores.", "Support et compatibilité"],
    "network-drivers": ["Pilotes réseau", "Permettent au système d'exploitation d'utiliser les cartes réseau et de communiquer en filaire ou sans fil.", "Support et compatibilité"],
    "firmware": ["Firmware", "Logiciel de bas niveau contrôlant les fonctions essentielles à l'intérieur des appareils électroniques.", "Support et compatibilité"],
    "design-software": ["Logiciels de design", "Applications destinées à créer des visuels, graphismes et supports prêts pour la publication.", "Logiciels par usage"],
    "photo-editing": ["Édition photo", "Outils permettant de retoucher des images, d'améliorer leur qualité et de gérer couleurs, calques et exportation.", "Logiciels par usage"],
    "video-editing": ["Montage vidéo", "Logiciels permettant de découper et d'assembler des clips, traiter l'audio et ajouter effets et titres.", "Logiciels par usage"],
    "developer-tools": ["Outils de développement", "Environnements et utilitaires pour écrire, tester et gérer des logiciels et suivre leurs performances.", "Logiciels par usage"],
    "windows-11": ["Windows 11", "Système d'exploitation de bureau proposant plusieurs éditions, exigences matérielles et mises à jour.", "Systèmes et éditions"],
    "macos": ["macOS", "Système d'exploitation d'Apple pour ordinateurs Mac, conçu autour d'une intégration matériel-logiciel.", "Systèmes et éditions"],
    "linux": ["Linux", "Famille de systèmes d'exploitation fondée sur le noyau Linux, déclinée en de nombreuses distributions.", "Systèmes et éditions"],
    "android-ios": ["Android et iOS", "Deux systèmes d'exploitation mobiles majeurs, chacun avec son écosystème d'applications, mises à jour et fonctionnalités.", "Systèmes et éditions"],
    "artificial-intelligence": ["Intelligence artificielle", "Discipline visant à développer des systèmes capables d'exécuter des tâches associées aux capacités cognitives humaines.", "Intelligence artificielle"],
    "machine-learning": ["Apprentissage automatique", "Approche de l'IA dans laquelle des modèles apprennent des motifs à partir de données pour accomplir des tâches précises.", "Intelligence artificielle"],
    "cloud-computing": ["Informatique en nuage", "Fourniture à la demande de ressources de calcul, de stockage et de réseau via Internet.", "Intelligence artificielle"],
    "cybersecurity": ["Cybersécurité", "Pratiques et technologies protégeant les systèmes, réseaux et données contre les menaces numériques.", "Intelligence artificielle"],
    "economic-inflation": ["Inflation économique", "Hausse généralisée et durable du niveau des prix au fil du temps.", "Économie et marchés"],
    "currency-exchange": ["Taux de change des devises", "Valeur d'une monnaie par rapport à une autre, influencée par des facteurs économiques et de marché.", "Économie et marchés"],
    "stocks": ["Actions", "Titres financiers représentant une part de propriété dans une entreprise, selon le cadre légal applicable.", "Économie et marchés"],
    "accounting": ["Comptabilité", "Système d'enregistrement, de classement et de synthèse des opérations financières et de production de rapports.", "Économie et marchés"],
    "physics": ["Physique", "Étude de la matière, de l'énergie, du mouvement, des forces et des lois régissant les phénomènes naturels.", "Sciences naturelles"],
    "chemistry": ["Chimie", "Étude de la composition, des propriétés et des transformations des substances et de leurs réactions.", "Sciences naturelles"],
    "biology": ["Biologie", "Étude des êtres vivants, de leur structure, de leurs fonctions, de leur évolution et de leurs milieux.", "Sciences naturelles"],
    "astronomy": ["Astronomie", "Étude des corps célestes, de l'espace et des phénomènes au-delà de l'atmosphère terrestre.", "Sciences naturelles"],
    "university-majors": ["Filières universitaires", "Disciplines académiques organisées par les universités en différents parcours et diplômes.", "Éducation et disciplines"],
    "academic-degrees": ["Diplômes académiques", "Certifications délivrées par des établissements d'enseignement à l'issue d'un programme complet.", "Éducation et disciplines"],
    "scientific-method": ["Méthode scientifique", "Démarche systématique consistant à formuler des questions, tester des hypothèses et analyser les résultats.", "Éducation et disciplines"],
    "inventions": ["Inventions", "Nouvelles solutions, outils ou méthodes permettant de résoudre un problème ou de remplir une fonction donnée.", "Éducation et disciplines"],
    "countries-capitals": ["Pays et capitales", "Introduction aux pays, à leurs capitales, localisations et caractéristiques géographiques.", "Géographie et lieux"],
    "continents": ["Continents", "Grandes divisions géographiques des terres émergées, dont les limites varient selon les modèles retenus.", "Géographie et lieux"],
    "oceans-seas": ["Océans et mers", "Étendues d'eau salée qui diffèrent par leur superficie, profondeur et caractéristiques géographiques.", "Géographie et lieux"],
    "rivers": ["Fleuves et rivières", "Cours d'eau naturels s'écoulant sur les continents et liés aux écosystèmes et habitats humains.", "Géographie et lieux"],
    "3d-printing": ["Impression 3D", "Techniques de fabrication construisant des objets couche par couche à partir de modèles numériques.", "Industrie et produits"],
    "raw-materials": ["Matières premières", "Matériaux de base utilisés dans la fabrication ou la transformation pour produire d'autres biens.", "Industrie et produits"],
    "industrial-machines": ["Machines industrielles", "Équipements employés pour la production, le formage, l'assemblage et la manutention de matériaux.", "Industrie et produits"],
    "technical-specifications": ["Spécifications techniques", "Détails décrivant les caractéristiques, performances et exigences d'utilisation d'un produit ou appareil.", "Industrie et produits"],
    "olympic-sports": ["Sports olympiques", "Découvrez les sports inscrits au programme olympique, leurs disciplines et règles générales.", "Sports et divertissement"],
    "football-rules": ["Règlement du football", "Introduction aux règles générales du football, à l'arbitrage et à l'organisation d'un match.", "Sports et divertissement"],
    "sports-equipment": ["Équipement sportif", "Matériel utilisé pour l'entraînement et la compétition, variant selon la discipline et le niveau.", "Sports et divertissement"],
    "video-games": ["Jeux vidéo", "Jeux interactifs fonctionnant sur ordinateurs, consoles, appareils mobiles ou plateformes cloud.", "Sports et divertissement"]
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
  window.FUNCTIVO_TAXONOMY_FR = payload;
  if (Array.isArray(window.FUNCTIVO_TAXONOMY?.topics)) {
    for (const topic of window.FUNCTIVO_TAXONOMY.topics) {
      const fr = payload.byId[topic.id];
      if (fr) {
        topic.titleFr = fr.title;
        topic.summaryFr = fr.summary;
        topic.groupFr = fr.group;
        topic.contentFr = fr.content;
      }
    }
  }
})();
