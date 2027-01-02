import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

// 1. Update topic-details.js with frDetails
const topicDetailsPath = path.join(root, "src/topic-details.js");
let tdContent = fs.readFileSync(topicDetailsPath, "utf8");

const frDetailsCode = `  const frDetails={
    "scientific-terminology":[
      "La terminologie scientifique est le vocabulaire précis utilisé pour décrire des phénomènes, matériaux, forces, processus et résultats. Sa valeur va au-delà de la mémorisation de définitions : un terme établit le sens exact au sein d'une discipline et réduit l'ambiguïté lors de la lecture de recherches ou de la comparaison de données. Un même mot peut avoir un sens quotidien et un autre plus spécifique en physique, biologie ou chimie, rendant le contexte essentiel.",
      ["**Contexte et signification :** Une définition exprime le sens prévu, tandis que le contexte identifie la discipline et ses hypothèses.","**Symboles et unités :** Il convient de distinguer le nom de la grandeur, son symbole et son unité de mesure.","**Relations :** Les termes se groupent souvent en paires ou systèmes tels que cause et effet ou structure et fonction."],
      ["Lire des articles scientifiques et des programmes d'études.","Interpréter des graphiques, résultats et spécifications techniques.","Communiquer et expliquer des concepts entre spécialistes et étudiants."],
      "La portée d'un terme peut varier selon les disciplines ; conservez son contexte et sa source d'origine et évitez les traductions littérales qui altéreraient le sens."
    ],
    "technical-concepts":[
      "Les concepts techniques expliquent comment les systèmes numériques, appareils et services sont conçus et comment leurs composants interagissent. Ils relient la théorie à la pratique : comprendre le traitement, la mémoire et les réseaux aide à interpréter le comportement d'un équipement, à diagnostiquer des pannes et à comparer des solutions. Connaître le principe général ne révèle pas tous les détails d'un produit concret, car l'implémentation varie selon le fabricant et la version.",
      ["**Entrées, traitement et sorties :** Les systèmes reçoivent des données ou des instructions, les traitent et génèrent un résultat ou un service.","**Composants et interfaces :** Les solutions intègrent matériel, logiciels et interfaces de communication.","**Fiabilité :** La qualité englobe la stabilité, la sécurité, la maintenabilité et l'évolutivité, et non seulement la vitesse."],
      ["Comprendre le fonctionnement des ordinateurs et appareils.","Évaluer des services et solutions technologiques.","Faciliter la communication entre développement, support technique et utilisateurs."],
      "Séparez le principe général des spécifications concrètes d'un produit ou d'une version et consultez toujours la documentation du fabricant."
    ],
    "economic-terms":[
      "Les termes économiques décrivent la production, la distribution et la consommation de biens et services, ainsi que l'interaction entre prix, revenus, emploi, investissement et politiques publiques. Ils aident à interpréter l'actualité et les indicateurs, mais aucune métrique isolée ne résume toute une économie ; les résultats reflètent généralement de multiples facteurs d'intensité variable.",
      ["**Variables :** Prix, production, revenus, chômage, taux d'intérêt et commerce disposent de méthodes de mesure spécifiques.","**Niveau micro et macro :** La microéconomie étudie les ménages, entreprises et marchés ; la macroéconomie analyse les agrégats de l'économie dans son ensemble.","**Relations :** La co-évolution de deux indicateurs ne prouve pas une causalité ; le contexte, le temps et d'autres facteurs sont déterminants."],
      ["Comprendre les données d'inflation, de croissance et d'emploi.","Lire des rapports et statistiques économiques.","Interpréter les décisions d'entreprises, consommateurs et marchés."],
      "Les indicateurs varient selon les pays, la méthode et la période ; vérifiez toujours l'organisme émetteur avant d'interpréter un chiffre récent."
    ],
    "legal-concepts":[
      "Les concepts juridiques aident à comprendre les règles régissant les relations, droits, obligations et procédures. Ils clarifient la position d'une personne ou organisation au sein d'une relation légale, sans remplacer le texte intégral ni l'identification de la juridiction applicable, la portée dépendant de l'ordre juridique et des faits.",
      ["**Droits et devoirs :** La loi détermine ce qui peut être exigé et ce qui doit être accompli.","**Source et juridiction :** Les normes varient entre constitutions, lois, règlements, arrêts et pays.","**Texte et application :** Définitions, exceptions, conditions et procédures doivent être lues conjointement et non isolément."],
      ["Comprendre des contrats et relations civiles ou commerciales.","Lire des réglementations, démarches et droits applicables.","Se familiariser avec la terminologie avant de consulter un professionnel."],
      "Ce contenu est éducatif et ne constitue pas un avis juridique. Il convient d'identifier le pays, la date, le texte en vigueur et les faits avant de tirer des conclusions."
    ],
    "samsung":[
      "Samsung est un groupe d'entreprises sud-coréen actif dans les secteurs technologiques et industriels, connu du grand public par ses téléphones, tablettes, téléviseurs, électroménager et composants électroniques. Il convient de distinguer le conglomérat général de ses filiales et gammes de produits, chaque domaine disposant de marchés, de supports techniques et de garanties distincts.",
      ["**Domaines d'activité :** Couvre l'électronique grand public, les composants et les technologies ; un produit ne représente pas l'ensemble du groupe.","**Écosystème :** L'expérience d'un appareil dépend du matériel, du système d'exploitation, des comptes, des applications, de la synchronisation et des mises à jour.","**Support :** Les garanties, la disponibilité des modèles et les fichiers de support varient selon le pays et le numéro de modèle exact."],
      ["Comparer des gammes de téléphones, tablettes et téléviseurs.","Connaître les lignes d'électroménager et de composants.","Accéder au support et aux téléchargements officiels par numéro de modèle."],
      "Vérifiez toujours le pays d'achat, le modèle exact et la documentation du fabricant pour les spécifications, garanties et conditions de service."
    ],
    "apple":[
      "Apple Inc. est une entreprise technologique américaine qui conçoit et développe des appareils, des systèmes d'exploitation, des logiciels et des services numériques intégrés, notamment l'iPhone, le Mac, l'iPad et Apple Watch. Ses produits associent une conception matérielle et logicielle spécifique au sein d'un écosystème fermé.",
      ["**Matériel et systèmes :** Intègre la conception d'appareils et de systèmes d'exploitation propriétaires comme iOS et macOS.","**Services et applications :** Propose des plateformes, des outils de développement et des services connectés.","**Support :** Les mises à jour et la compatibilité sont gérées selon le cycle de vie défini par la marque."],
      ["Explorer les caractéristiques des appareils Apple.","Comprendre les interactions au sein de l'écosystème.","Consulter les guides de support officiels."],
      "Les spécifications et la disponibilité des services varient selon la région et le modèle ; consultez la documentation officielle d'Apple."
    ],
    "hp":[
      "HP Inc. est une entreprise technologique américaine issue de la scission de Hewlett-Packard en 2015, spécialisée dans les ordinateurs personnels, les imprimantes, les solutions d'impression et les accessoires associés.",
      ["**Informatique personnelle :** Ordinateurs portables, de bureau et stations de travail pour professionnels et grand public.","**Impression et imagerie :** Imprimantes LaserJet et Inkjet, scanners et consommables associés.","**Support :** Pilotes et firmwares mis à disposition via le portail de support officiel HP."],
      ["Identifier des modèles d'ordinateurs et d'imprimantes HP.","Rechercher des pilotes et des guides de support technique.","Comparer les gammes d'équipements professionnels et grand public."],
      "Vérifiez toujours le numéro de série exact ou la référence du modèle pour obtenir les pilotes et manuels corrects."
    ],
    "microsoft":[
      "Microsoft Corporation est une multinationale technologique américaine connue pour ses systèmes d'exploitation Windows, sa suite bureautique Microsoft 365, ses services cloud Azure et ses outils de développement.",
      ["**Logiciels et OS :** Développement de Windows, des serveurs et des applications de productivité.","**Cloud et services :** Infrastructure cloud Azure et services d'entreprise.","**Matériel :** Gamme d'appareils Surface et accessoires."],
      ["Comprendre les versions et éditions de Windows.","Explorer les services cloud et les outils professionnels.","Consulter la documentation technique et de support de Microsoft."],
      "Les conditions de licence, les éditions et le support varient selon les produits et les abonnements souscrits."
    ],
    "cpu-processor":[
      "L'unité centrale de traitement (CPU) est le composant principal d'un ordinateur qui exécute les instructions des programmes informatiques en effectuant des opérations arithmétiques, logiques et de contrôle.",
      ["**Cœurs et threads :** Permettent l'exécution simultanée de tâches et de processus.","**Fréquence :** Vitesse d'horloge mesurée en gigahertz (GHz), influençant les performances par cœur.","**Cache et architecture :** Mémoire locale rapide et conception de la microarchitecture."],
      ["Comprendre les spécifications des processeurs.","Évaluer les performances pour des charges de travail spécifiques.","Étudier l'architecture des ordinateurs."],
      "Les performances réelles dépendent également de la mémoire, du refroidissement et de l'alimentation électrique du système."
    ],
    "computer-printer":[
      "Une imprimante est un périphérique informatique qui produit une représentation permanente de textes ou de graphiques sur un support physique, généralement du papier.",
      ["**Technologies :** Impression laser, jet d'encre ou thermique selon les besoins de volume et de qualité.","**Connectivité :** Connexions USB, réseau Ethernet ou sans fil Wi-Fi.","**Consommables :** Cartouches d'encre, toners et tambours de transfert."],
      ["Produire des documents papier professionnels ou personnels.","Évaluer les coûts par page et la vitesse d'impression.","Gérer les files d'attente d'impression."],
      "Vérifiez la compatibilité des consommables et les pilotes adaptés à votre système d'exploitation."
    ],
    "scanner":[
      "Un scanner est un dispositif qui capture des images de documents physiques, de photos ou d'objets pour les convertir en données numériques exploitables par un ordinateur.",
      ["**Types de numérisation :** À plat, à défilement ou combinés avec une imprimante multifonction.","**Résolution :** Mesurée en DPI (points par pouce) pour la précision des détails.","**Formats de sortie :** PDF, JPEG, TIFF et autres formats numériques."],
      ["Archiver des documents papier sous forme numérique.","Numériser des photographies et des illustrations.","Intégrer des flux de travail documentaires."],
      "La qualité de numérisation dépend du nettoyage de la vitre, de la résolution configurée et du logiciel pilote utilisé."
    ],
    "router":[
      "Un routeur est un équipement réseau qui dirige les paquets de données entre différents réseaux informatiques, connectant par exemple un réseau domestique ou d'entreprise à Internet.",
      ["**Routage et NAT :** Traduction d'adresses réseau et transmission de paquets IP.","**Fonctions Wi-Fi :** Points d'accès sans fil intégrés sur les modèles résidentiels.","**Sécurité :** Pare-feu et protocoles de chiffrement pour les réseaux sans fil."],
      ["Connecter plusieurs appareils à Internet en toute sécurité.","Gérer le trafic réseau local filaire et sans fil.","Configurer des réseaux privés virtuels (VPN)."],
      "Mettez régulièrement à jour le firmware du routeur pour corriger les vulnérabilités de sécurité."
    ],
    "printer-drivers":[
      "Les pilotes d'imprimante sont des composants logiciels spécialisés qui permettent au système d'exploitation de communiquer efficacement avec une imprimante spécifique.",
      ["**Traduction de commandes :** Conversion des données d'impression en instructions compréhensibles par l'imprimante.","**Gestion des états :** Suivi des niveaux de toner, des bourrages papier et de l'état de l'imprimante.","**Options de finition :** Gestion du recto-verso, des bacs papier et des formats."],
      ["Assurer le fonctionnement correct d'une imprimante sous Windows ou Linux.","Résoudre les problèmes d'impression bloquée.","Activer les fonctionnalités avancées des périphériques."],
      "Installez toujours le pilote correspondant exactement à la référence du modèle et à la version de votre système d'exploitation."
    ],
    "audio-drivers":[
      "Les pilotes audio sont des logiciels de bas niveau permettant au système d'exploitation de contrôler les puces sonores, cartes audio et interfaces de communication connectées.",
      ["**Gestion des flux :** Traitement de la capture et de la restitution sonore en temps réel.","**Mixage et effets :** Contrôle des volumes, des égaliseurs et des spatialisations audio.","**Compatibilité :** Prise en charge des normes de codecs et d'interfaces (WASAPI, ASIO, etc.)."],
      ["Faire fonctionner les haut-parleurs, microphones et casques.","Réduire la latence audio dans les applications de création.","Configurer les entrées et sorties sonores multicanal."],
      "Des pilotes audio obsolètes peuvent provoquer des grésillements, des décalages ou une absence totale de son."
    ],
    "network-drivers":[
      "Les pilotes réseau sont des logiciels indispensables permettant au système d'exploitation d'utiliser les cartes d'interface réseau (Ethernet, Wi-Fi, Bluetooth).",
      ["**Gestion des paquets :** Interface entre la pile réseau du système et le matériel physique.","**Gestion de l'alimentation :** Optimisation de la consommation énergétique des puces sans fil.","**Paramètres de liaison :** Négociation des débits et des modes duplex."],
      ["Établir et maintenir des connexions Internet filaires ou sans fil.","Résoudre les pannes de connexion réseau.","Mettre à jour les performances des interfaces de communication."],
      "En cas de réinstallation du système, préparez les pilotes réseau sur un support externe si aucun accès Internet natif n'est disponible."
    ],
    "firmware":[
      "Le firmware est un logiciel persistant fourni dans la mémoire non volatile d'un appareil matériel, fournissant les instructions de bas niveau pour son fonctionnement.",
      ["**Initialisation au démarrage :** Code de démarrage (Bootloader) et configuration initiale du matériel.","**Mises à jour :** Corrections de bugs et améliorations de performances apportées par le fabricant.","**Stockage permanent :** Réside sur des puces Flash ROM ou EEPROM."],
      ["Faire fonctionner des cartes mères, disques SSD, routeurs et périphériques.","Appliquer des correctifs de sécurité critiques.","Optimiser la compatibilité matérielle."],
      "Une coupure de courant pendant une mise à jour de firmware peut rendre l'appareil inutilisable (briquage)."
    ],
    "design-software":[
      "Les logiciels de design sont des applications destinées à la création visuelle, à la mise en page, à la manipulation vectorielle et à la préparation de supports imprimés ou numériques.",
      ["**Vectoriel et matriciel :** Outils de dessin géométrique et de traitement d'image par pixels.","**Typographie et mise en page :** Gestion des polices, des grilles et des structures de documents.","**Exportation :** Formats professionnels adaptés à l'impression (PDF/X) ou au web (SVG, WebP)."],
      ["Concevoir des identités visuelles, des logos et des interfaces.","Créer des supports publicitaires et des documents éditoriaux.","Préparer des graphiques pour le web et l'impression."],
      "Vérifiez la compatibilité des profils colorimétriques (CMJN/RVB) lors de la transition entre affichage et impression."
    ],
    "photo-editing":[
      "L'édition photo regroupe les applications permettant d'ajuster, retoucher, coloriser et transformer des images numériques issues d'appareils photo ou de scans.",
      ["**Correction et retouche :** Ajustement de l'exposition, du contraste, de la balance des blancs et suppression d'imperfections.","**Calques et masques :** Travail non destructif par superposition d'éléments.","**Formats RAW :** Développement de fichiers bruts issus des capteurs photographiques."],
      ["Améliorer la qualité de photographies personnelles ou professionnelles.","Effectuer des montages complexes et des corrections colorimétriques.","Préparer des images pour l'archivage ou la publication."],
      "Le traitement d'images haute résolution requiert des ressources importantes en mémoire vive et en puissance de calcul."
    ],
    "video-editing":[
      "Le montage vidéo désigne les logiciels permettant d'importer, couper, assembler, étalonner et sonoriser des séquences audiovisuelles pour le cinéma, la télévision ou le web.",
      ["**Timeline chronologique :** Montage multipiste de vidéos, audio et titres.","**Étalonnage colorimétrique :** Ajustement des couleurs et des ambiances lumineuses.","**Encodage et formats :** Exportation dans divers conteneurs (MP4, MOV, MKV) et codecs (H.264, ProRes, AV1)."],
      ["Créer des films, documentaires, clips et vidéos promotionnelles.","Assembler des reportages et du contenu pour les plateformes en ligne.","Ajouter des effets visuels et des transitions."],
      "Le montage vidéo exige des configurations puissantes dotées de processeurs rapides, de GPU performants et de disques SSD rapides."
    ],
    "developer-tools":[
      "Les outils de développement sont des logiciels (éditeurs de code, environnements de travail, compilateurs, débogueurs) facilitant la création, le test et la maintenance des programmes.",
      ["**Édition et coloration :** Environnements de développement intégré (IDE) et éditeurs de texte avancés.","**Contrôle de version :** Systèmes de suivi des modifications du code source (Git).","**Compilation et tests :** Outils de transformation du code en programmes exécutables et de vérification."],
      ["Écrire, déboguer et tester du code source dans divers langages.","Gérer des projets logiciels complexes en équipe.","Automatiser les processus de construction et de déploiement."],
      "Choisissez des outils adaptés à votre langage cible et à vos exigences de sécurité et de performance."
    ],
    "windows-11":[
      "Windows 11 est le système d'exploitation de bureau de Microsoft, doté d'une interface modernisée, de fonctionnalités de sécurité renforcées (TPM 2.0, Secure Boot) et d'une prise en charge logicielle étendue.",
      ["**Éditions multiples :** Familles Home, Pro, Enterprise et Education avec des niveaux de fonctionnalités distincts.","**Cycle de vie :** Mises à jour régulières de fonctionnalités et correctifs mensuels de sécurité.","**Exigences matérielles :** Processeurs compatibles requis et prérequis de sécurité stricts."],
      ["Gérer des ordinateurs personnels et professionnels.","Exécuter des applications de productivité et des environnements de développement.","Participer à des réseaux d'entreprise via Active Directory ou Entra ID."],
      "Vérifiez la configuration matérielle requise avant d'effectuer une mise à niveau depuis Windows 10."
    ],
    "macos":[
      "macOS est le système d'exploitation d'Apple conçu spécifiquement pour les ordinateurs Mac, combinant optimisation matérielle, interface graphique intuitive et écosystème intégré.",
      ["**Intégration Apple Silicon :** Optimisation poussée pour les puces de la série M (M1, M2, M3, M4).","**Sécurité et confidentialité :** Contrôles stricts des autorisations et isolation des applications.","**Continuité :** Synchronisation fluide avec l'iPhone, l'iPad et l'Apple Watch."],
      ["Utiliser des ordinateurs Mac pour la création, le bureau et le développement.","Bénéficier d'un environnement de travail unifié et sécurisé.","Exécuter des applications professionnelles optimisées."],
      "Les mises à jour majeures du système nécessitent une vérification de la compatibilité des applications tierces."
    ],
    "linux":[
      "Linux est une famille de systèmes d'exploitation open source basée sur le noyau Linux, largement utilisée sur les serveurs, le cloud, les supercalculateurs et les postes de travail.",
      ["**Distributions :** Variété de systèmes (Ubuntu, Debian, Fedora, Arch) assemblant le noyau et des logiciels applicatifs.","**Liberté et flexibilité :** Code source ouvert, personnalisable et sans licence propriétaire restrictive.","**Robustesse serveur :** Stabilité reconnue pour l'hébergement web et les infrastructures cloud."],
      ["Héberger des services web et des bases de données sur des serveurs.","Développer des logiciels dans des environnements unifiés.","Créer des postes de travail alternatifs hautement configurables."],
      "Le choix d'une distribution dépend de l'expérience de l'utilisateur et des objectifs de support technique."
    ],
    "android-ios":[
      "Android et iOS sont les deux principaux systèmes d'exploitation mobiles mondiaux, propulsant respectivement la majorité des smartphones et tablettes de l'industrie.",
      ["**Modèles de diffusion :** Android (open source géré par Google avec des variantes fabricants) et iOS (propriétaire exclusif d'Apple).","**Magasins d'applications :** Google Play Store et Apple App Store avec validation de sécurité.","**Capteurs et mobilité :** Intégration de la géolocalisation, des caméras et de la connectivité sans fil."],
      ["Communiquer, naviguer et exécuter des applications mobiles au quotidien.","Développer des applications mobiles multiplateformes ou natives.","Gérer la productivité et les services connectés en déplacement."],
      "La politique de mise à jour et de support varie considérablement selon les fabricants d'appareils Android et le cycle d'Apple."
    ],
    "artificial-intelligence":[
      "L'intelligence artificielle (IA) regroupe les concepts et technologies visant à créer des systèmes informatiques capables d'accomplir des tâches nécessitant traditionnellement l'intelligence humaine.",
      ["**Apprentissage et raisonnement :** Traitement de données complexes pour la reconnaissance et la prise de décision.","**Génération de contenu :** Création de texte, d'images, de code et de données synthétiques.","**Limites et biais :** Nécessité d'une supervision humaine et d'une validation des résultats."],
      ["Automatiser l'analyse de données et la recherche documentaire.","Assister la programmation et la traduction automatique.","Modéliser des scénarios complexes dans la recherche scientifique."],
      "Les résultats générés par l'IA doivent être vérifiés et ne constituent pas des faits absolus."
    ],
    "machine-learning":[
      "L'apprentissage automatique (Machine Learning) est une branche de l'IA qui permet aux ordinateurs d'apprendre à partir de données sans être explicitement programmés pour chaque tâche.",
      ["**Apprentissage supervisé et non supervisé :** Entraînement sur des jeux de données étiquetés ou non.","**Modèles statistiques :** Réseaux de neurones, arbres de décision et algorithmes de classification.","**Évaluation :** Mesure de la précision, du rappel et de la généralisation sur de nouvelles données."],
      ["Reconnaître des motifs, des fraudes ou des anomalies.","Classer des images et transcrire de la voix.","Prédire des tendances économiques ou techniques."],
      "La qualité des modèles dépend directement de la propreté, de la représentativité et de l'impartialité des données d'entraînement."
    ],
    "cloud-computing":[
      "L'informatique en nuage (Cloud Computing) est la mise à disposition à la demande de ressources informatiques (serveurs, stockage, bases de données, réseaux) via Internet.",
      ["**Modèles de service :** IaaS (infrastructure), PaaS (plateforme) et SaaS (logiciel).","**Élasticité :** Capacité à adapter dynamiquement les ressources selon la charge.","**Sécurité partagée :** Partage des responsabilités de sécurité entre le fournisseur et le client."],
      ["Héberger des applications web et des bases de données évolutives.","Stocker et sauvegarder des volumes importants de données.","Déployer des infrastructures mondiales sans investissement matériel initial."],
      "Évaluez la souveraineté des données, la conformité réglementaire et les coûts d'utilisation avant de migrer vers le cloud."
    ],
    "cybersecurity":[
      "La cybersécurité englobe l'ensemble des pratiques, technologies et processus conçus pour protéger les systèmes, réseaux, programmes et données contre les cybermenaces.",
      ["**Défense en profondeur :** Utilisation de pare-feu, de chiffrements, d'authentifications fortes et de surveillances.","**Gestion des vulnérabilités :** Identification et correction des failles (CVE).","**Réponse aux incidents :** Protocoles de confinement et de restauration après une attaque."],
      ["Protéger les données personnelles et professionnelles contre les accès non autorisés.","Respecter les réglementations de protection des données (RGPD, etc.).","Sécuriser les infrastructures informatiques critiques."],
      "La sécurité parfaite n'existe pas ; l'objectif est de réduire les risques et d'assurer la résilience face aux incidents."
    ],
    "economic-inflation":[
      "L'inflation économique correspond à la hausse générale et durable des prix des biens et des services dans une économie sur une période donnée, réduisant le pouvoir d'achat de la monnaie.",
      ["**Indices de prix :** Mesurée par l'indice des prix à la consommation (IPC) et d'autres indicateurs statistiques.","**Causes :** Inflation par la demande, par les coûts ou liée à la masse monétaire.","**Politique monétaire :** Les banques centrales ajustent les taux d'intérêt pour stabiliser l'inflation."],
      ["Analyser l'évolution du coût de la vie et du pouvoir d'achat.","Ajuster les contrats, salaires et stratégies d'investissement.","Comprendre les décisions des autorités monétaires."],
      "Un taux d'inflation modéré est souvent observé dans les économies en croissance, mais une hyperinflation perturbe l'ensemble du système économique."
    ],
    "currency-exchange":[
      "Le taux de change désigne le prix d'une monnaie par rapport à une autre sur le marché des changes (Forex), influencé par l'offre, la demande et les politiques économiques.",
      ["**Régimes de change :** Flottants, fixes ou intermédiaires selon les interventions des banques centrales.","**Facteurs d'influence :** Taux d'intérêt, inflation, balance commerciale et stabilité géopolitique.","**Réserves de change :** Actifs détenus par les banques centrales pour soutenir leur monnaie."],
      ["Convertir des devises pour le commerce international et le voyage.","Évaluer la compétitivité économique d'un pays.","Gérer le risque de change dans les investissements."],
      "Les taux de change fluctuent en permanence sur les marchés financiers ouverts."
    ],
    "stocks":[
      "Les actions sont des titres financiers émis par des sociétés par actions, représentant une part de propriété dans le capital de l'entreprise et conférant des droits économiques et parfois politiques.",
      ["**Marchés boursiers :** Négociées sur des bourses réglementées (New York, Londres, Tokyo, etc.).","**Dividendes et valorisation :** Rémunération potentielle sous forme de dividendes et plus-values à la revente.","**Risque :** Volatilité des cours liée aux résultats de l'entreprise et à la conjoncture."],
      ["Investir l'épargne dans des projets productifs et diversifiés.","Participer à la croissance des entreprises cotées.","Financer le développement des sociétés par l'appel public à l'épargne."],
      "Ce contenu est éducatif et ne constitue pas un conseil en investissement ; les marchés boursiers comportent un risque de perte en capital."
    ],
    "accounting":[
      "La comptabilité est un système d'information financière permettant d'enregistrer, classer, résumer et interpréter les opérations économiques d'une entité.",
      ["**Principes de base :** Partie double, bilan, compte de résultat et flux de trésorerie.","**Normes :** Référentiels internationaux (IFRS) ou règles nationales (PCG).","**Contrôle :** Audit et vérification de la sincérité des comptes."],
      ["Suivre la santé financière d'une entreprise ou d'une organisation.","Produire des états financiers pour les investisseurs et les autorités fiscales.","Prendre des décisions de gestion éclairées."],
      "Les règles comptables varient selon les juridictions et les statuts juridiques des entités."
    ],
    "physics":[
      "La physique est la science fondamentale qui étudie la matière, l'énergie, le mouvement, les forces et les lois fondamentales qui régissent l'univers observable.",
      ["**Domaines :** Mécanique, thermodynamique, électromagnétisme, optique et physique quantique.","**Méthode :** Observation, expérimentation et modélisation mathématique.","**Unités SI :** Utilisation du Système International d'unités pour la rigueur des mesures."],
      ["Comprendre les phénomènes naturels et les technologies mécaniques ou électroniques.","Concevoir des systèmes industriels et scientifiques.","Développer de nouvelles sources d'énergie et matériaux."],
      "Les théories physiques sont constamment testées et affinées face aux nouvelles observations expérimentales."
    ],
    "chemistry":[
      "La chimie est la science qui étudie la composition, la structure, les propriétés et les transformations de la matière ainsi que les réactions chimiques associées.",
      ["**Atomes et molécules :** Les briques élémentaires de la matière et leurs liaisons.","**Tableau périodique :** Classification des éléments chimiques selon leurs propriétés.","**Réactions :** Transformations chimiques libérant ou absorbant de l'énergie."],
      ["Synthétiser de nouveaux matériaux, médicaments et produits chimiques.","Analyser la composition de substances dans l'industrie et la recherche.","Comprendre les processus biochimiques du vivant."],
      "Manipulez les produits chimiques avec les équipements de protection et les protocoles de sécurité adaptés."
    ],
    "biology":[
      "La biologie est la science naturelle qui étudie la vie, les organismes vivants, leur structure, leur fonction, leur croissance, leur origine, leur évolution et leur distribution.",
      ["**Cellule et génétique :** Unité fondamentale du vivant et support de l'hérédité (ADN).","**Écosystèmes :** Interactions entre les êtres vivants et leur environnement.","**Évolution :** Diversification des espèces au fil du temps par sélection naturelle."],
      ["Comprendre la santé humaine, animale et végétale.","Développer des traitements médicaux et des biotechnologies.","Protéger la biodiversité et les écosystèmes."],
      "Les connaissances biologiques évoluent rapidement grâce aux progrès de la génomique et de l'imagerie."
    ],
    "astronomy":[
      "L'astronomie est la science qui observe et étudie les corps célestes (étoiles, planètes, galaxies, trous noirs) et les phénomènes se déroulant en dehors de l'atmosphère terrestre.",
      ["**Observation :** Utilisation de télescopes optiques, radio-télescopes et satellites spatiaux.","**Cosmologie :** Étude de l'origine, de la structure et de l'évolution de l'univers.","**Mécanique céleste :** Calcul des orbites et des mouvements des astres."],
      ["Explorer l'origine de l'univers et la formation des systèmes stellaires.","Repérer et suivre les objets célestes et les satellites artificiels.","Comprendre la physique extrême des étoiles et des trous noirs."],
      "Les distances astronomiques se mesurent en années-lumière et nécessitent des échelles de calcul particulières."
    ],
    "university-majors":[
      "Les filières universitaires désignent les parcours de formation supérieure spécialisés dans une discipline académique ou professionnelle en vue de l'obtention d'un diplôme.",
      ["**Diversité des domaines :** Sciences, lettres, droit, économie, ingénierie, santé et arts.","**Progression :** Passage du premier cycle (licence) aux cycles supérieurs (master, doctorat).","**Débouchés :** Préparation aux métiers et carrières spécialisées."],
      ["Orienter son parcours d'études supérieures et professionnelles.","Acquérir des compétences théoriques et pratiques approfondies.","Obtenir des qualifications reconnues sur le marché du travail."],
      "Les programmes et prérequis varient selon les universités et les pays."
    ],
    "academic-degrees":[
      "Les diplômes académiques sont des titres officiels délivrés par des établissements d'enseignement supérieur attestant de la réussite d'un cycle d'études et de l'acquisition de compétences.",
      ["**Niveaux européens (LMD) :** Licence (Bachelor), Master, Doctorat (PhD).","**Reconnaissance :** Accréditation par les autorités éducatives nationales ou internationales.","**Valeur professionnelle :** Facilitation de l'insertion sur le marché de l'emploi qualifié."],
      ["Valider un niveau de qualification et d'expertise reconnu.","Accéder à des professions réglementées ou à des postes de recherche.","Poursuivre des études supérieures de niveau supérieur."],
      "Vérifiez l'accréditation des établissements et la correspondance des diplômes lors de mobilités internationales."
    ],
    "scientific-method":[
      "La méthode scientifique est un processus rigoureux d'acquisition des connaissances fondé sur l'observation, la formulation d'hypothèses, l'expérimentation et la vérification critique.",
      ["**Étapes clés :** Observation, question, hypothèse, test expérimental, analyse et conclusion.","**Répétibilité :** Capacité d'autres chercheurs à reproduire les mêmes expériences et résultats.","**Objectivité :** Réduction des biais personnels et des croyances non vérifiées."],
      ["Mener des recherches rigoureuses en laboratoire ou sur le terrain.","Analyser de manière critique des publications et des données techniques.","Développer des innovations technologiques fondées sur des faits prouvés."],
      "Une théorie scientifique reste ouverte à la révision en cas de nouvelles données expérimentales contradictoires."
    ],
    "inventions":[
      "Une invention est la création d'un nouveau produit, procédé, dispositif ou système technique apportant une solution inédite à un problème pratique.",
      ["**Innovation et brevet :** Protection légale de la propriété intellectuelle conférant un monopole temporaire d'exploitation.","**Impact sociétal :** Transformation des modes de vie, de travail et de communication (imprimerie, électricité, internet, etc.).","**Amélioration continue :** Évolution des inventions initiales au fil des versions."],
      ["Déposer des brevets pour protéger des innovations industrielles.","Étudier l'histoire des techniques et des technologies.","Développer de nouveaux produits sur le marché."],
      "L'invention diffère de la découverte : elle transforme des principes existants en un dispositif ou une méthode utile."
    ],
    "countries-capitals":[
      "Les pays et leurs capitales constituent la base de la géographie politique mondiale, identifiant les États souverains, leurs centres administratifs et leurs délimitations territoriales.",
      ["**Souveraineté :** Reconnaissance internationale des frontières et des gouvernements.","**Centres administratifs :** Villes abritant les institutions politiques et les ministères principaux.","**Diversité :** Variété des régimes politiques, des langues et des populations."],
      ["Situer géographiquement les nations du monde et leurs capitales.","Étudier les relations internationales et la géopolitique.","Préparer des voyages ou des analyses géographiques."],
      "Les frontières et dénominations de capitales peuvent évoluer suite à des accords géopolitiques ou des réformes administratives."
    ],
    "continents":[
      "Les continents sont les très grandes masses de terres émergées de la planète, dont le nombre et les limites varient selon les traditions géographiques et géologiques.",
      ["**Modèles traditionnels :** Sept continents (Asie, Afrique, Amérique du Nord, Amérique du Sud, Antarctique, Europe, Océanie).","**Plaques tectoniques :** Fondement géologique sous-jacent aux mouvements des terres.","**Diversité climatique :** Répartition des climats et des écosystèmes à l'échelle planétaire."],
      ["Comprendre la grande organisation géographique de la Terre.","Étudier la biogéographie et l'histoire de la planète.","Cartographier les régions du monde."],
      "La définition des frontières continentales entre l'Europe et l'Asie relève souvent de conventions historiques et culturelles."
    ],
    "oceans-seas":[
      "Les océans et les mers forment l'immense étendue d'eau salée couvrant la majeure partie de la surface terrestre, jouant un rôle crucial dans le climat et la biodiversité.",
      ["**Cinq océans :** Pacifique, Atlantique, Indien, Austral et Arctique.","**Régulation climatique :** Absorption de la chaleur et du dioxyde de carbone.","**Écosystèmes marins :** Habitat d'une riche biodiversité et ressource alimentaire mondiale."],
      ["Naviguer et transporter des marchandises par voie maritime.","Étudier l'océanographie et la météorologie planétaire.","Protéger les ressources halieutiques et le littoral."],
      "Les écosystèmes marins font face à des pressions environnementales importantes nécessitant une gestion durable."
    ],
    "rivers":[
      "Les fleuves et rivières sont des cours d'eau naturels s'écoulant vers la mer, un lac ou un autre cours d'eau, alimentés par les précipitations et la fonte des neiges.",
      ["**Bassin versant :** Zone de collecte des eaux alimentant le cours d'eau.","**Ressource en eau :** Approvisionnement pour l'irrigation, l'industrie et la consommation.","**Voies navigables :** Transport fluvial et aménagements hydroélectriques."],
      ["Gérer les ressources en eau douce et l'irrigation agricole.","Produire de l'énergie hydroélectrique via des barrages.","Étudier l'hydrologie et l'écologie fluviale."],
      "La gestion des crues et la prévention de la pollution des cours d'eau sont des enjeux majeurs de développement."
    ],
    "3d-printing":[
      "L'impression 3D (fabrication additive) est un ensemble de techniques permettant de créer des objets tridimensionnels par superposition de couches successives de matière à partir d'un fichier numérique.",
      ["**Procédés :** Dépôt de fil fondu (FDM), stéréolithographie (SLA), frittage laser (SLS), etc.","**Matériaux :** Plastiques, résines, métaux et composites divers.","**Prototypage rapide :** Fabrication de pièces sur mesure sans outillage lourd."],
      ["Prototyper rapidement des pièces mécaniques et des objets design.","Fabriquer des composants sur mesure pour la médecine ou l'industrie.","Créer des objets artistiques ou pédagogiques."],
      "Les paramètres d'impression (température, vitesse, remplissage) influencent directement la résistance mécanique de la pièce finale."
    ],
    "raw-materials":[
      "Les matières premières sont les substances de base issues de la nature (minéraux, produits agricoles, énergies fossiles) utilisées dans la fabrication de biens et de produits finis.",
      ["**Catégories :** Énergies, métaux, produits agricoles et matériaux de construction.","**Marchés mondiaux :** Négociées sur des bourses de matières premières avec des fluctuations de prix.","**Transformation :** Nécessitent des procédés industriels pour devenir utilisables."],
      ["Alimenter les industries manufacturières et énergétiques.","Évaluer les coûts de production et l'inflation par les matières premières.","Gérer les chaînes d'approvisionnement mondiales."],
      "L'accès et la disponibilité des matières premières stratégiques sont au cœur des politiques économiques et géopolitiques."
    ],
    "industrial-machines":[
      "Les machines industrielles regroupent les équipements mécaniques et automatisés (presses, robots, tours, fraises) utilisés dans les usines pour la production en série.",
      ["**Automatisation :** Pilotage par des automates programmables (PLC) et des commandes numériques (CNC).","**Sécurité :** Dispositifs de protection stricts pour les opérateurs (normes ISO).","**Productivité :** Répétitivité et précision élevées pour la fabrication industrielle."],
      ["Usiner, assembler et façonner des pièces métalliques ou plastiques.","Automatiser les chaînes de montage et de conditionnement.","Assurer la production de masse de biens industriels."],
      "La maintenance préventive des machines industrielles est indispensable pour éviter les arrêts de production non planifiés."
    ],
    "technical-specifications":[
      "Les spécifications techniques sont l'ensemble des exigences, dimensions, performances et caractéristiques détaillées d'un produit, d'un matériau ou d'un service.",
      ["**Rigueur et précision :** Données chiffrées, tolérances et normes applicables.","**Comparabilité :** Permettent de comparer objectivement différents produits ou solutions.","**Validation :** Référence pour le contrôle qualité et la conformité."],
      ["Rédiger des appels d'offres et des cahiers des charges industriels.","Vérifier la conformité de composants livrés.","Choisir le matériel adapté à un besoin technique précis."],
      "Vérifiez toujours les conditions de mesure et les normes de référence associées aux spécifications."
    ],
    "olympic-sports":[
      "Les sports olympiques regroupent l'ensemble des disciplines sportives reconnues par le Comité International Olympique (CIO) et disputées lors des Jeux olympiques d'été ou d'hiver.",
      ["**Diversité :** Sports individuels et collectifs régis par des fédérations internationales.","**Éthique et équité :** Respect de la Charte olympique et lutte contre le dopage.","**Règlement :** Arbitrage et conditions de compétition normalisés."],
      ["Pratiquer et encourager l'excellence sportive mondiale.","Organiser des compétitions internationales de haut niveau.","Promouvoir les valeurs de fair-play et d'éducation."],
      "Les programmes des épreuves olympiques peuvent évoluer d'une édition à l'autre selon les décisions du CIO."
    ],
    "football-rules":[
      "Le règlement du football définit les règles officielles régissant la pratique du football association, édictées par l'IFAB et gérées par la FIFA.",
      ["**Principes fondamentaux :** Matchs de deux mi-temps de 45 minutes, onze joueurs par équipe, interdiction d'utiliser les mains (sauf le gardien).","**Arbitrage :** Rôle de l'arbitre central, des assistants et de l'assistance vidéo à l'arbitrage (VAR).","**Sanctions :** Coups francs, cartons jaunes et cartons rouges."],
      ["Jouer et arbitrer des matchs de football dans le respect des règles.","Comprendre les décisions arbitrales et le déroulement du jeu.","Organiser des tournois et des compétitions officielles."],
      "Les lois du jeu sont régulièrement mises à jour par l'IFAB pour clarifier les situations de jeu."
    ],
    "sports-equipment":[
      "L'équipement sportif englobe l'ensemble des vêtements, protections, ballons et accessoires utilisés pour pratiquer les différents sports en toute sécurité.",
      ["**Sécurité et protection :** Casques, protège-tibias, rembourrages et chaussures adaptées.","**Homologation :** Conformité aux exigences des fédérations sportives internationales.","**Performance :** Matériaux techniques légers et ergonomiques."],
      ["Pratiquer les sports en minimisant les risques de blessure.","Optimiser les performances athlétiques en compétition.","Choisir le matériel adapté à son niveau et à sa discipline."],
      "Remplacez les équipements de protection endommagés ; aucun équipement ne garantit une protection absolue contre toutes les blessures."
    ],
    "video-games":[
      "Les jeux vidéo sont des œuvres logicielles interactives fondées sur les choix du joueur, des règles, des simulations et des défis, fonctionnant sur ordinateurs, consoles ou mobiles.",
      ["**Boucle de jeu :** Le moteur traite les entrées du joueur, met à jour l'état du monde et affiche le résultat.", "**Technologie et design :** Intégration de graphismes, audio, physique, IA et mise en réseau.", "**Services et comptes :** Fonctionnalités en ligne et achats intégrés nécessitant des précautions de sécurité."],
      ["Divertissement, compétition multijoueur et e-sport.","Apprentissage, simulation et entraînement professionnel.","Développement de compétences créatives et de programmation."],
      "Vérifiez les classifications par âge, les politiques de confidentialité et les achats intégrés avant de laisser les enfants jouer."
    ]
  };
  for (const [id, data] of Object.entries(frDetails)) {
    if (!entries[id]) continue;
    entries[id].overviewFr = data[0];
    entries[id].pointsFr = data[1];
    entries[id].usesFr = data[2];
    entries[id].noteFr = data[3];
  }
`;

const insertPos = tdContent.indexOf("const esDetails={");
if (insertPos >= 0) {
  tdContent = tdContent.slice(0, insertPos) + frDetailsCode + "\n" + tdContent.slice(insertPos);
  fs.writeFileSync(topicDetailsPath, tdContent, "utf8");
  console.log("Updated src/topic-details.js with frDetails successfully.");
} else {
  console.error("Could not find esDetails in src/topic-details.js");
}
