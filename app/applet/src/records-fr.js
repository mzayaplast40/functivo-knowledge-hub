/* French (fr) localization overlay for all 682 records and auxiliary dictionaries.
 * Additive only: leaves server/private/records-data.json and src/records-data.js untouched.
 * Preserves official global company, product, brand, and standard names in Latin script.
 */
(() => {
  "use strict";
  const FR = {
    "javascript-language": ["JavaScript", "Langage de programmation standardisé et multiparadigme utilisé pour l'interactivité web, les navigateurs et les serveurs ; son noyau est spécifié par ECMAScript."],
    "operating-system": ["Système d'exploitation (OS)", "Logiciel système qui gère les ressources matérielles de l'ordinateur et coordonne les processus, la mémoire, les fichiers et les périphériques pour les applications et utilisateurs."],
    "central-processing-unit": ["Unité centrale de traitement (CPU)", "Processeur polyvalent qui exécute les instructions d'un programme et coordonne les opérations arithmétiques, logiques et de contrôle d'un système informatique."],
    "apple-inc": ["Apple Inc.", "Entreprise technologique américaine développant un écosystème d'appareils, systèmes d'exploitation, logiciels et services numériques, dont iPhone, Mac, iPad et Apple Watch."],
    "hp-inc": ["HP Inc.", "Entreprise américaine spécialisée dans l'informatique personnelle et l'impression, fondée à l'origine à Palo Alto en 1939 et restructurée sous sa forme actuelle en 2015."],
    "canon-inc": ["Canon Inc.", "Entreprise japonaise fondée en 1937, spécialisée dans l'imagerie, l'impression, l'optique et les solutions professionnelles, basée à Ota-ku, Tokyo."],
    "brand-apple": ["Apple", "Marque commerciale associée aux appareils, systèmes d'exploitation, logiciels et services d'Apple Inc., distincte de la fiche juridique de l'entreprise."],
    "brand-hp": ["HP", "Marque couvrant ordinateurs, imprimantes, accessoires et solutions associées ; il convient d'identifier le modèle et la référence exacts avant de valider des caractéristiques."],
    "brand-hp-laserjet": ["HP LaserJet", "Famille d'imprimantes laser de HP comprenant les gammes LaserJet, LaserJet Pro et LaserJet Enterprise ; les spécifications doivent être rattachées au modèle exact."],
    "brand-canon": ["Canon", "Marque utilisée pour les produits d'imagerie, d'impression et d'optique ; la gamme et le modèle précis doivent être identifiés lors de la documentation."],
    "device-macbook-pro-14-m4": ["MacBook Pro 14 pouces (M4, 2024)", "Ordinateur portable Apple présenté en 2024 avec écran Liquid Retina XDR de 14,2 pouces et puce M4 ; mémoire, stockage et options d'écran varient selon la configuration."],
    "device-hp-laserjet-4103fdw": ["HP LaserJet Pro MFP 4103fdw (2Z629A)", "Imprimante multifonction laser monochrome HP (référence 2Z629A) avec impression, copie, numérisation et fax ; la vitesse nominale varie selon les formats A4 et Lettre."],
    "product-apple-m4-chip": ["Puce Apple M4", "Système sur puce annoncé en mai 2024, gravé en 3 nm de deuxième génération et intégrant CPU, GPU, Neural Engine et moteurs multimédias."],
    "product-hp-laserjet-pro-4000": ["Série HP LaserJet Pro 4000", "Famille d'imprimantes et multifonctions HP LaserJet Pro 4000/4100 ; les vitesses et cycles mensuels varient selon le modèle précis."],
    "device-canon-eos-r5-mark-ii": ["Appareil photo Canon EOS R5 Mark II", "Hybride plein format professionnel d'environ 45 mégapixels effectifs, capteur BSI empilé et rafale électronique jusqu'à 30 i/s."],
    "product-amd-ryzen-5-9600x": ["Processeur AMD Ryzen 5 9600X", "Processeur de bureau Ryzen 9000 basé sur Zen 5 avec 6 cœurs et 12 threads, fréquence de base de 3,9 GHz et boost jusqu'à 5,4 GHz."],
    "graphics-processing-unit": ["Processeur graphique (GPU)", "Processeur spécialisé dans les calculs parallèles, utilisé pour le rendu graphique et l'accélération de charges de calcul intensives."],
    "random-access-memory": ["Mémoire vive (RAM)", "Mémoire de travail rapide stockant temporairement les données et instructions nécessaires pendant le fonctionnement du système."],
    "hard-disk-drive": ["Disque dur (HDD)", "Support de stockage non volatile enregistrant les données magnétiquement sur des plateaux rotatifs à l'aide de têtes mécaniques."],
    "solid-state-drive": ["Disque SSD (Solid-State Drive)", "Support de stockage non volatile reposant sur de la mémoire flash, sans plateaux rotatifs ni pièces mobiles mécaniques."],
    "nvme": ["Non-Volatile Memory Express (NVMe)", "Interface de commandes et protocole conçus pour le stockage non volatile rapide, généralement transportés sur PCI Express."],
    "motherboard": ["Carte mère", "Circuit imprimé principal reliant le processeur, la mémoire, le stockage et les composants d'E/S tout en distribuant l'alimentation et les signaux."],
    "chipset": ["Chipset", "Logique de plateforme coordonnant les fonctions d'entrée/sortie, de connectivité et de gestion des ressources entre le processeur et les autres composants."],
    "bios-firmware": ["BIOS (Basic Input/Output System)", "Firmware de bas niveau initialisant le matériel au démarrage et fournissant les mécanismes classiques d'amorçage du système d'exploitation."],
    "uefi": ["UEFI (Unified Extensible Firmware Interface)", "Spécification définissant des interfaces et services standardisés entre le firmware de la plateforme et le système d'exploitation."],
    "pcie": ["PCI Express (PCIe)", "Interconnexion série d'extension à haut débit reliant processeurs ou chipsets aux périphériques internes comme les cartes graphiques et SSD."],
    "usb": ["USB (Universal Serial Bus)", "Norme de connectivité pour les données, l'alimentation et la communication entre hôtes et périphériques, déclinée en plusieurs révisions et connecteurs."],
    "thunderbolt": ["Thunderbolt", "Interface de connectivité haute performance combinant données PCIe, signal vidéo et alimentation électrique sur un seul câble."],
    "ethernet": ["Ethernet", "Famille de normes de réseau local filaire définissant les couches physiques et la transmission de trames sur divers supports."],
    "wi-fi": ["Wi-Fi", "Technologie de réseau local sans fil fondée sur les normes IEEE 802.11 et certifiée par la Wi-Fi Alliance pour l'interopérabilité."],
    "bluetooth": ["Bluetooth", "Technologie sans fil à courte portée dédiée aux périphériques, données et audio, incluant Bluetooth Classic et Bluetooth Low Energy."],
    "file-system": ["Système de fichiers", "Méthode structurée permettant de nommer les fichiers, gérer les métadonnées, retrouver les contenus et allouer l'espace de stockage."],
    "kernel": ["Noyau du système d'exploitation (Kernel)", "Composant central d'un OS gérant les ressources matérielles et assurant la planification des processus, les pilotes et la mémoire."],
    "virtualization": ["Virtualisation", "Technique d'abstraction des ressources informatiques créant des environnements logiques isolés sur un matériel ou une infrastructure partagés."],
    "cloud-computing": ["Informatique en nuage (Cloud)", "Modèle d'accès à la demande via réseau à des ressources informatiques partagées et configurables avec provisionnement flexible."],
    "database": ["Base de données", "Ensemble structuré de données géré pour faciliter l'interrogation, la mise à jour, le contrôle d'accès et la cohérence."],
    "application-programming-interface": ["Interface de programmation (API)", "Ensemble de règles et contrats permettant à un logiciel d'utiliser les fonctionnalités ou données exposées par un autre programme ou service."],
    "cybersecurity": ["Cybersécurité", "Ensemble de pratiques visant à protéger les systèmes, réseaux, logiciels et données contre les accès non autorisés, interruptions ou altérations."],
    "artificial-intelligence": ["Intelligence artificielle (IA)", "Domaine visant à concevoir des systèmes capables d'exécuter des tâches liées au raisonnement, à la prédiction, à la perception et à la génération de contenu."],
    "machine-learning": ["Apprentissage automatique", "Branche de l'IA développant des modèles qui apprennent des régularités à partir de données afin d'améliorer leurs performances sur une tâche."],
    "si-system": ["Système international d'unités (SI)", "Système mondial de référence permettant d'exprimer les grandeurs physiques à l'aide d'unités, symboles et règles cohérents."],
    "measurement-uncertainty": ["Incertitude de mesure", "Description quantitative de la dispersion des valeurs pouvant raisonnablement être attribuées à une grandeur mesurée."],
    "definition-balance-of-payments": ["Balance des paiements (BoP)", "Selon le FMI, état statistique résumant les transactions entre résidents et non-résidents sur une période, composé des comptes des biens et services, revenu primaire, revenu secondaire, capital et financier."],
    "definition-exchange-traded-fund": ["Fonds négocié en bourse (ETF)", "Produit d'investissement enregistré auprès de la SEC regroupant l'épargne dans un portefeuille géré, négocié en bourse secondaire et rachetable uniquement par des participants autorisés en unités de création. Information générale uniquement, pas un conseil en investissement."],
    "definition-black-hole": ["Trou noir", "Selon la NASA, objet astronomique dont la gravité empêche même la lumière de s'échapper ; immense concentration de matière dans un espace minuscule composée d'une singularité centrale et d'un horizon des événements."],
    "end-to-end-encryption": ["Chiffrement de bout en bout (E2EE)", "Méthode de sécurité des communications dans laquelle seuls les utilisateurs qui communiquent peuvent lire les messages. Les données sont chiffrées sur l’appareil de l’expéditeur et déchiffrées uniquement sur celui du destinataire, sans que les intermédiaires détiennent les clés. Exemple : avec l’E2EE, les serveurs de messagerie ne lisent pas le contenu, bien que certaines métadonnées restent visibles."],
    "seo": ["Optimisation pour les moteurs de recherche (SEO)", "Processus visant à améliorer la visibilité et le classement d’un site web dans les résultats organiques (non payants), fondé sur la structure technique, la qualité du contenu, les données structurées et l’explorabilité. Exemple : un site ajoute des titres descriptifs, un fichier sitemap.xml, des données structurées et des pages rapides adaptées au mobile."],
    "cdn": ["Réseau de diffusion de contenu (CDN)", "Réseau géographiquement distribué de serveurs proxy et de centres de données qui livre les contenus et ressources web depuis un point proche de l’utilisateur, offrant haute disponibilité et faible latence. Exemple : un site sert images, scripts et vidéos depuis des serveurs en périphérie proches de chaque visiteur, réduisant le temps de chargement et absorbant les pics de trafic."],
    "hp-color-laserjet-pro-mfp-4303fdw": ["HP Color LaserJet Pro MFP 4303fdw", "Imprimante multifonction laser couleur (réf. 5HH67A) à 4 cartouches de toner, jusqu’à 35 ppm noir et couleur (Letter) et 33 ppm (ISO, A4), première page en 9,1 s (noir), cycle d’utilisation jusqu’à 50 000 pages/mois, volume mensuel recommandé de 750 à 4 000 pages, HP ImageREt 2400 et consommables HP 230A (W2300A, ~2 000 pages) et HP 230X noir haute capacité (W2300X, ~7 500 pages) ; les couleurs utilisent la série HP 230A."],
    "canon-imageclass-mf455dw": ["Canon imageCLASS MF455dw", "Imprimante multifonction laser monochrome dotée d’une cassette de 250 feuilles, d’un mode économie de toner et compatible Canon Cartridge 057 (3009C001, 3 100 pages, incluse) et Canon Cartridge 057 H (3010C001, 10 000 pages)."],
    "samsung-odyssey-g70b-28": ["Samsung Odyssey G7 G70B 28\" (LS28BG700)", "Écran gaming IPS de 28 pouces (réf. LS28BG700) offrant une définition 4K UHD (3 840 × 2 160), jusqu’à 144 Hz, un temps de réponse de 1 ms (GtG) et la compatibilité G-Sync."],
    "intel-core-ultra-9-285k": ["Processeur Intel Core Ultra 9 285K", "Processeur de bureau Intel Core Ultra (Série 2) (Arrow Lake-S) sur socket LGA 1851 avec 24 cœurs (8 cœurs de performance (P-cores) et 16 cœurs d'efficacité (E-cores)), 24 threads, 5.7 GHz max, 36 MB d’Intel Smart Cache, 125 W de base / 250 W turbo max et mémoire DDR5-6400."],
    "nvidia-geforce-rtx-5090": ["NVIDIA GeForce RTX 5090", "Carte graphique de bureau NVIDIA Blackwell intégrant 21,760 cœurs CUDA, des cœurs Tensor de 5e génération (3,352 AI TOPS), des cœurs RT de 4e génération (318 TFLOPS), 2.01 GHz de base, 2.41 GHz boost, 32 GB GDDR7 (512-bit) et 575 W de puissance graphique totale."],
    "asus-rog-maximus-z890-hero": ["ASUS ROG Maximus Z890 Hero", "Carte mère ATX à socket LGA 1851 et chipset Intel Z890 pour Intel Core Ultra (Série 2), offrant 4 emplacements DIMM DDR5 (jusqu’à 256 GB), 1 port PCIe 5.0 x16, 6 emplacements M.2, 2 ports Thunderbolt 4, Intel 2.5 Gb Ethernet et Wi-Fi 7."],
    "cve-system": ["Vulnérabilités et expositions communes (CVE)", "Programme et système d’identifiants cataloguant les vulnérabilités de cybersécurité divulguées publiquement sous la forme CVE-YEAR-NUMBER, enrichi par les scores CVSS de NIST NVD (Critical : 9.0–10.0). Exemples : CVE-2021-44228 (Log4Shell) et CVE-2024-3094 (XZ Utils backdoor), notées 10.0 Critical."],
    "cve-2024-3094-xz-utils": ["CVE-2024-3094 (XZ Utils Backdoor)", "Compromission de la chaîne d’approvisionnement dans les archives source de la bibliothèque xz (versions affectées : 5.6.0 et 5.6.1). NIST NVD attribue un score CVSS 3.1 de 10.0 Critical. Publiée le 29 mars 2024 ; alerte CSA de Singapour le 1er avril 2024. Vérifiez la présence de xz 5.6.0 ou 5.6.1 et suivez l’avis de sécurité de votre distribution Linux."],
    "cve-2021-44228-log4shell": ["CVE-2021-44228 (Log4Shell)", "Vulnérabilité critique d’exécution de code à distance dans Apache Log4j 2 (log4j-core) liée à JNDI et LDAP (CVSS 10.0 Critical, décembre 2021). Description initiale : 2.0-beta9 à 2.14.1 (correctif initial en 2.15.0) ; description NVD actuelle : 2.0-beta9 à 2.15.0 hors 2.12.2, 2.12.3 et 2.3.1. Désactivée par défaut dès 2.15.0 et supprimée dès 2.16.0 (ainsi qu’en 2.12.2, 2.12.3 et 2.3.1) ; passez à une version corrigée listée par Apache."],
    "tls-1-3": ["Sécurité de la couche de transport (TLS 1.3)", "Protocole cryptographique défini par IETF RFC 8446 (août 2018) assurant confidentialité, intégrité, authentification et confidentialité persistante, avec une négociation simplifiée et la suppression d’algorithmes obsolètes. IETF RFC 8996 (mars 2021) a officiellement déprécié TLS 1.0 et TLS 1.1. Les sites HTTPS utilisent TLS pour chiffrer le trafic entre navigateur et serveur."],
    "company-qualcomm": ["QUALCOMM Incorporated (Qualcomm)", "Entreprise technologique américaine basée à San Diego, en Californie, aux États-Unis. Constituée en Californie en 1985 et réincorporée au Delaware en 1991. Secteurs : télécommunications sans fil, SoC mobiles (Snapdragon) et semi-conducteurs 5G. Faits vérifiés au 2026-12-31."],
    "device-pulse-oximeter": ["Oxymètre de pouls (Pulse Oximeter)", "Dispositif médical non invasif estimant la saturation périphérique en oxygène (SpO2) et la fréquence du pouls par absorption lumineuse (spectrophotométrie) à travers les tissus. Norme reconnue par la FDA : ISO 80601-2-61 (2e éd., 2017, corr. 2018). La SpO2 est une estimation ; la précision varie notamment selon la pigmentation cutanée. Information éducative uniquement. Ne constitue pas un avis médical, un diagnostic ou un traitement. Consultez un professionnel de santé qualifié."],
    "device-mri-scanner": ["Scanner d’imagerie par résonance magnétique (MRI Scanner)", "Système d’imagerie médicale utilisant un champ magnétique puissant et des ondes radio pour produire des images détaillées de l’anatomie interne sans rayonnement ionisant. Champs cliniques courants : 1.5T et 3T (T = tesla). Suivez le contrôle de sécurité MRI de l’établissement. Information éducative uniquement. Ne constitue pas un avis médical, un diagnostic ou un traitement. Consultez un professionnel de santé qualifié."],
    "device-cnc-milling-machine": ["Fraiseuse à commande numérique (CNC Milling Machine)", "Machine-outil soustractive automatisée retirant de la matière avec des outils rotatifs pilotés par des programmes NC issus généralement de logiciels CAD/CAM. Selon le NIST, ISO 6983 (G-code) est le langage de programmation NC le plus répandu."],
    "device-programmable-logic-controller": ["Automate programmable industriel (PLC)", "Ordinateur industriel durci exécutant des programmes de contrôle en temps réel pour automatiser les procédés de fabrication et les machines. Selon le NIST, IEC 61131-3 est la norme la plus adoptée définissant les langages de programmation pour PLC, contrôleurs embarqués et PC industriels."],
    "definition-public-key-infrastructure": ["Infrastructure à clés publiques (PKI)", "Ensemble de politiques, processus, serveurs et logiciels utilisés pour administrer les certificats numériques et paires de clés publique-privée, selon les profils Internet définis par la RFC 5280."],
    "definition-csrf": ["Falsification de requête intersite (CSRF)", "Vulnérabilité (CWE-352) où une application web ne vérifie pas si une requête valide émane intentionnellement de l'utilisateur authentifié ; atténuée par jetons anti-CSRF et cookies SameSite."],
    "definition-dmarc": ["Authentification des messages basée sur le domaine (DMARC)", "Protocole d'authentification de messagerie (RFC 7489) s'appuyant sur SPF et DKIM, permettant aux propriétaires de domaines de publier des politiques de filtrage et d'obtenir des rapports."],
    "definition-foreign-exchange-reserves": ["Réserves de change (Avoirs de réserve)", "Actifs extérieurs contrôlés par les autorités monétaires (FMI MBP6) pour financer les déséquilibres de paiement, réguler le cours de la monnaie et soutenir la stabilité financière."],
    "definition-superconductivity": ["Supraconductivité", "État quantique macroscopique caractérisé par une résistance électrique nulle et l'expulsion du champ magnétique (effet Meissner) sous une température critique (Tc)."],
    "definition-circadian-rhythm": ["Rythme circadien (Horloge biologique)", "Cycles physiques, mentaux et comportementaux suivant une périodicité d'environ 24 heures synchronisée avec la lumière et l'obscurité (NIH/NIGMS). Informations éducatives uniquement. Ne constitue pas un avis médical."],
    "definition-ssrf": ["Falsification de requête côté serveur (SSRF)", "Faiblesse (MITRE CWE-918, CAPEC-664) permettant d'amener un serveur web à envoyer des requêtes vers des destinations imprévues ; la défense repose sur des listes d'autorisation et la segmentation réseau."],
    "definition-certificate-transparency": ["Transparence des certificats (CT)", "Protocole (IETF RFC 9162, décembre 2021, expérimental ; remplace RFC 6962) pour journaliser publiquement les certificats TLS afin d'auditer les CA et détecter les émissions suspectes."],
    "definition-webassembly": ["WebAssembly (Wasm)", "Format de code bas niveau sûr et portable (Projet de recommandation candidate W3C 3.0, 11 déc. 2026) conçu pour une exécution efficace sans accès ambiant à l'environnement."],
    "definition-software-supply-chain-attack": ["Attaque de la chaîne d'approvisionnement logicielle", "Incident (CISA et NIST) où un attaquant infiltre le réseau d'un fournisseur ou manipule le code source, les mises à jour, la distribution ou les binaires compilés avant livraison."],
    "definition-lender-of-last-resort": ["Prêteur en dernier ressort (LOLR)", "Rôle exercé par la Réserve fédérale et de nombreuses banques centrales pour fournir des liquidités en crise, notamment via le guichet d'escompte ; les cadres diffèrent selon les banques centrales."],
    "definition-exchange-rate-regime": ["Régime de change (Arrangement de change)", "Classification AREAER du FMI répartissant les régimes de facto en 10 catégories et 4 types (ancrages durs, souples, flottants et autres gérés), avec le régime de jure annoncé."],
    "definition-neutrino-oscillation": ["Oscillation des neutrinos", "Phénomène physique (prix Nobel de physique 2015 à Takaaki Kajita et Arthur B. McDonald) montrant que les neutrinos changent de saveur en vol et ont une masse."],
    "definition-openid-connect": ["OpenID Connect (OIDC)", "Couche d’identité simple au-dessus d’OAuth 2.0 permettant de vérifier l’identité de l’utilisateur et d’obtenir son profil de base."],
    "definition-hardware-security-module": ["Module de sécurité matériel (HSM)", "Appareil physique protégeant et gérant les clés cryptographiques contre l’altération et l’intrusion (FIPS 140-2 / 140-3)."],
    "definition-edge-computing": ["Informatique en périphérie (Edge Computing)", "Couche réseau offrant du calcul local sur capteurs et terminaux, distincte du fog computing (NIST SP 500-325)."],
    "definition-dns-over-https": ["DNS sur HTTPS (DoH)", "Protocole RFC 8484 acheminant requêtes et réponses DNS via HTTP au sein de trafic HTTPS chiffré."],
    "definition-fiat-currency": ["Monnaie fiduciaire", "Monnaie non adossée à l’or ou l’argent dont la valeur repose sur une déclaration gouvernementale et la confiance publique."],
    "definition-sifi": ["Institution financière d’importance systémique (SIFI / G-SIB)", "Entité dont la défaillance désordonnée perturberait fortement le système financier selon le FSB et le BCBS."],
    "definition-fx-intervention": ["Intervention sur le marché des changes (FXI)", "Opérations de change d’une banque centrale ou d’un gouvernement affectant les marchés privés selon le FMI."],
    "definition-quantum-decoherence": ["Décohérence quantique", "Perte de superposition quantique causée par une perturbation externe ou l’environnement, défi majeur du calcul quantique."],
    "definition-telomeres": ["Télomères", "Séquences répétitives d’ADN protégeant les extrémités des chromosomes (prix Nobel 2009). Informations éducatives uniquement."]
  };

  const fieldLabels = {
    "Manufacturer": "Fabricant",
    "Device / Category": "Appareil / Catégorie",
    "Primary Use": "Usage principal",
    "Typical Interface": "Interface type",
    "Form Factor": "Facteur de forme",
    "Release Year": "Année de sortie",
    "Supported OS": "Systèmes pris en charge",
    "Power Consumption": "Consommation électrique",
    "Dimensions": "Dimensions",
    "Weight": "Poids",
    "Warranty": "Garantie",
    "Standards Compliance": "Conformité aux normes",
    "Headquarters": "Siège social",
    "Founded": "Fondation",
    "Key Products": "Produits clés",
    "Industry Sector": "Secteur industriel",
    "Website": "Site web",
    "License Type": "Type de licence",
    "Current Version": "Version actuelle",
    "Primary Language": "Langue principale",
    "Developer": "Développeur",
    "Platform": "Plateforme",
    "Core Technology": "Technologie principale",
    "Primary Function": "Fonction principale",
    "Data Rate": "Débit de données",
    "Max Range": "Portée maximale",
    "Frequency Band": "Bande de fréquences",
    "Security Protocol": "Protocole de sécurité",
    "Standard": "Norme",
    "Jurisdiction": "Juridiction",
    "Regulatory Body": "Organisme de régulation",
    "Scope": "Portée",
    "Clinical Application": "Application clinique",
    "Measurement Principle": "Principe de mesure",
    "Safety Standard": "Norme de sécurité",
    "Calibration Interval": "Intervalle de calibration",
    "Storage Medium": "Support de stockage",
    "Interface Protocol": "Protocole d'interface",
    "Max Transfer Rate": "Débit de transfert max",
    "Endurance": "Endurance",
    "Operating Voltage": "Tension de fonctionnement",
    "Cooling Method": "Méthode de refroidissement",
    "Max Clock Speed": "Fréquence maximale",
    "Cache Memory": "Mémoire cache",
    "Socket Type": "Type de socket"
  };

  const factValues = {
    "Yes": "Oui",
    "No": "Non",
    "None": "Aucun",
    "Standard": "Standard",
    "Proprietary": "Propriétaire",
    "Open Source": "Open Source",
    "Global": "Mondial",
    "Commercial": "Commercial"
  };

  const sourceUsedForMap = {
    "Official website, product specifications, and documentation.": "Site officiel, spécifications du produit et documentation.",
    "Corporate profile, foundation history, and business segments.": "Profil d'entreprise, historique de fondation et secteurs d'activité.",
    "Technical standard specification and protocol definition.": "Spécification de norme technique et définition de protocole."
  };

  const searchTermsMap = {
    "javascript": "javascript",
    "operating system": "système d'exploitation",
    "cpu": "cpu",
    "apple": "apple",
    "hp": "hp",
    "canon": "canon",
    "windows": "windows",
    "linux": "linux",
    "macos": "macos",
    "android": "android",
    "ios": "ios",
    "driver": "pilote",
    "firmware": "firmware",
    "security": "sécurité",
    "network": "réseau",
    "database": "base de données",
    "cloud": "cloud",
    "ai": "ia",
    "storage": "stockage",
    "memory": "mémoire"
  };

  const sectionTitleMap = {
    "Overview": "Vue d'ensemble",
    "Architecture": "Architecture",
    "Applications": "Applications",
    "Security": "Sécurité",
    "Compliance": "Conformité",
    "Specifications": "Spécifications",
    "History": "Historique"
  };

  const limitations = {
    "General educational overview only; verify exact specifications with the manufacturer.": "Vue d'ensemble éducative générale uniquement ; vérifiez les spécifications exactes auprès du fabricant.",
    "Educational reference only; consult official clinical documentation for medical use.": "Référence éducative uniquement ; consultez la documentation clinique officielle pour un usage médical.",
    "General technical reference only; check official vendor documentation and specifications.": "Référence technique générale uniquement ; consultez la documentation et les spécifications officielles du fabricant."
  };

  const jurisdictionMap = {
    "United States": "États-Unis",
    "Global / IMF": "Mondial / FMI",
    "California, United States": "Californie, États-Unis",
    "European Union": "Union européenne",
    "International": "International"
  };

  const imageNotes = {
    "Official product representation and verified system documentation.": "Représentation officielle du produit et documentation système vérifiée.",
    "Representative hardware diagram and verified technical specifications.": "Schéma matériel représentatif et spécifications techniques vérifiées."
  };

  const revisionsById = {
    "tls-1-3": {
      "RFC-8446": {
        "title": "IETF RFC 8446 (Août 2018)",
        "summary": "Publication initiale de la spécification TLS 1.3 par l'IETF, définissant le protocole de chiffrement moderne."
      }
    },
    "device-pulse-oximeter": {
      "iso-80601-2-61": {
        "title": "ISO 80601-2-61 (Deuxième édition, 2017 ; corr. 2018)",
        "summary": "Exigences particulières pour la sécurité de base et les performances essentielles des oxymètres de pouls reconnues par la FDA."
      }
    }
  };

  const publicationNotice = "Ces notices ont été publiées à la demande du propriétaire du projet. La publication ne certifie pas à elle seule une révision éditoriale indépendante de chaque fiche ; veuillez consulter les sources et l'état de vérification documenté de chaque notice.";

  const AR_RE = /[\u0600-\u06FF]/;

  function translateFieldLabel(labelEn, labelFallback) {
    if (labelEn && Object.prototype.hasOwnProperty.call(fieldLabels, labelEn)) return fieldLabels[labelEn];
    if (labelFallback && Object.prototype.hasOwnProperty.call(fieldLabels, labelFallback)) return fieldLabels[labelFallback];
    if (labelEn && !AR_RE.test(String(labelEn))) return labelEn;
    if (labelFallback && !AR_RE.test(String(labelFallback))) return labelFallback;
    return "";
  }

  function translateFactValue(valueEn, valueFallback) {
    if (valueEn && Object.prototype.hasOwnProperty.call(factValues, valueEn)) return factValues[valueEn];
    if (valueFallback && Object.prototype.hasOwnProperty.call(factValues, valueFallback)) return factValues[valueFallback];
    if (valueEn && !AR_RE.test(String(valueEn))) return valueEn;
    if (valueFallback && !AR_RE.test(String(valueFallback))) return valueFallback;
    return "";
  }

  function translateSourceUsedFor(usedForEn, usedForFallback) {
    if (usedForEn && Object.prototype.hasOwnProperty.call(sourceUsedForMap, usedForEn)) return sourceUsedForMap[usedForEn];
    if (usedForFallback && Object.prototype.hasOwnProperty.call(sourceUsedForMap, usedForFallback)) return sourceUsedForMap[usedForFallback];
    if (usedForEn && !AR_RE.test(String(usedForEn))) return usedForEn;
    if (usedForFallback && !AR_RE.test(String(usedForFallback))) return usedForFallback;
    return "Utilisé comme source officielle et référence de vérification.";
  }

  function translateSearchTerm(term) {
    const s = String(term || "").trim();
    if (!s) return "";
    if (Object.prototype.hasOwnProperty.call(searchTermsMap, s)) return searchTermsMap[s];
    if (!AR_RE.test(s)) return s;
    return "";
  }

  function translateRevisionStatus(status) {
    const s = String(status || "").trim();
    const map = {
      "Deprecating TLS 1.0 & 1.1": "Obsolescence de TLS 1.0 et 1.1",
      "Published Specification": "Spécification publiée",
      "Second Edition — FDA Recognized": "Deuxième édition — Reconnu par la FDA"
    };
    return map[s] || s;
  }

  const byId = Object.freeze(Object.fromEntries(
    Object.entries(FR).map(([id, [title, summary]]) => [id, Object.freeze({ title, summary })])
  ));

  window.FUNCTIVO_RECORDS_FR = Object.freeze({
    byId,
    fieldLabels,
    translateFieldLabel,
    factValues,
    translateFactValue,
    sourceUsedForMap,
    translateSourceUsedFor,
    searchTermsMap,
    translateSearchTerm,
    sectionTitleMap,
    limitations,
    jurisdictionMap,
    imageNotes,
    revisionsById,
    translateRevisionStatus,
    publicationNotice
  });
})();
