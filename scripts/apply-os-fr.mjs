import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const osUpdatesPath = path.join(root, "src/os-updates-data.js");
let content = fs.readFileSync(osUpdatesPath, "utf8");

const frDataCode = `  const frOsData = {
    "windows-11-24h2-ee": {
      titleFr: "Windows 11 Enterprise / Education",
      channelFr: "Disponibilité générale — Périmètre Enterprise/Education",
      buildFr: "26100.10253 (KB5143899)",
      architectureFr: ["x64", "ARM64"],
      supportUntilFr: "12 octobre 2027 — Enterprise / Education uniquement",
      summaryFr: "Cet instantané 24H2 est limité à Enterprise et Education pour KB5143899 ; il ne représente pas l'applicabilité de cette mise à jour pour Home ou Pro.",
      requirementsFr: "Vérifiez l'édition et la version installées avant d'appliquer KB5143899. Microsoft restreint cette mise à jour uniquement à ces éditions.",
      notesFr: "Consultez l'article de support en vigueur de Microsoft pour connaître l'étendue actuelle des problèmes connus.",
      sourcesUsedForFr: [
        "Périmètre par édition, build 26100.10253 et périmètre de problème connu pour 24H2 Enterprise/Education.",
        "Dates du cycle de vie de 24H2 et contexte de publication."
      ]
    },
    "debian-13-8": {
      titleFr: "Debian",
      channelFr: "Mise à jour de maintenance stable",
      buildFr: "13.8",
      architectureFr: ["amd64", "arm64", "armhf", "ppc64el", "riscv64", "s390x"],
      supportUntilFr: "Support complet jusqu'au 9 août 2028 ; LTS jusqu'au 30 juin 2030",
      summaryFr: "Mise à jour de maintenance stable pour Debian 13 intégrant des correctifs de sécurité et des résolutions de bugs graves ; il ne s'agit pas d'une nouvelle version majeure.",
      requirementsFr: "Les exigences dépendent de l'environnement de bureau, de l'architecture et des paquets sélectionnés. Consultez les notes de version officielles et la liste des architectures.",
      notesFr: "La période de support affichée correspond au cycle Debian 13 et sa phase LTS, et non à chaque paquet individuel. Vérifiez le support spécifique de chaque paquet.",
      sourcesUsedForFr: [
        "Date de publication et périmètre de la version mineure.",
        "Dates du cycle de vie et architectures prises en charge."
      ]
    },
    "macos-27-3-golden-gate": {
      titleFr: "macOS Golden Gate",
      channelFr: "Mise à jour du système",
      buildFr: "26C62",
      architectureFr: ["Apple Silicon"],
      supportUntilFr: "Consulter les modèles de Mac compatibles",
      summaryFr: "macOS Golden Gate 27.3 publié le 14 décembre 2026 ; l'éligibilité à la mise à jour dépend du modèle de Mac compatible.",
      requirementsFr: "Consultez la liste des Mac compatibles d'Apple et utilisez Mise à jour de logiciels pour voir la mise à jour disponible pour votre modèle.",
      notesFr: "Aucune date de fin de support unique n'est affichée ; la prise en charge de macOS dépend des appareils et versions compatibles d'Apple.",
      sourcesUsedForFr: [
        "Date de publication de macOS 27.3 et bulletin de sécurité officiel.",
        "Numéro de build et date de lancement."
      ]
    },
    "macos-26-7-4-tahoe": {
      titleFr: "macOS Tahoe",
      channelFr: "Mise à jour de sécurité",
      buildFr: "Non indiqué dans le registre résumé",
      architectureFr: ["Apple Silicon", "Mac Intel (modèles compatibles uniquement)"],
      supportUntilFr: "Selon les modèles de Mac compatibles",
      summaryFr: "Mise à jour de sécurité pour la branche macOS Tahoe publiée par Apple le 14 décembre 2026.",
      requirementsFr: "L'éligibilité varie selon le modèle de Mac. Consultez le contenu de sécurité et la compatibilité des appareils d'Apple.",
      notesFr: "Le numéro de build détaillé ne figure pas dans ce registre résumé et ne peut être déduit.",
      sourcesUsedForFr: ["Date de publication de macOS Tahoe 26.7.4."]
    },
    "macos-15-8-4-sequoia": {
      titleFr: "macOS Sequoia",
      channelFr: "Mise à jour de sécurité",
      buildFr: "Non indiqué dans le registre résumé",
      architectureFr: ["Apple Silicon", "Mac Intel (modèles compatibles uniquement)"],
      supportUntilFr: "Selon les modèles de Mac compatibles",
      summaryFr: "Mise à jour de sécurité pour la branche macOS Sequoia publiée par Apple le 14 décembre 2026.",
      requirementsFr: "Vérifiez l'éligibilité du modèle de Mac auprès d'Apple ; les branches antérieures peuvent prendre en charge des équipements non couverts par la version la plus récente.",
      notesFr: "Le numéro de build détaillé ne figure pas dans ce registre résumé.",
      sourcesUsedForFr: ["Date de publication de macOS Sequoia 15.8.4."]
    },
    "ios-27-3": {
      titleFr: "iOS",
      channelFr: "Mise à jour du système",
      buildFr: "24C69",
      architectureFr: ["Appareils mobiles Apple"],
      supportUntilFr: "Selon la liste des iPhone compatibles",
      summaryFr: "iOS 27.3 en date du 14 décembre 2026, build 24C69 selon les registres officiels de publication d'Apple.",
      requirementsFr: "La mise à jour est proposée uniquement aux appareils éligibles. Consultez la liste officielle de compatibilité d'Apple.",
      notesFr: "La branche précédente 26.7.4 est destinée à certains appareils plus anciens ; tous les modèles ne reçoivent pas 27.3.",
      sourcesUsedForFr: [
        "Date de publication d'iOS 27.3 et mise à jour de sécurité.",
        "Numéro de build et date de lancement."
      ]
    },
    "ios-26-7-4": {
      titleFr: "iOS",
      channelFr: "Mise à jour de sécurité pour une branche antérieure",
      buildFr: "Non spécifié dans le registre résumé",
      architectureFr: ["Appareils mobiles Apple"],
      supportUntilFr: "Selon les appareils éligibles pour cette branche",
      summaryFr: "Mise à jour de sécurité pour iOS 26.7.4 destinée à certains anciens modèles d'iPhone selon Apple.",
      requirementsFr: "Confirmez que le modèle d'iPhone fait partie des appareils prenant en charge cette branche.",
      notesFr: "Ce registre ne contient pas de liste détaillée par modèle ; consultez la page officielle d'Apple.",
      sourcesUsedForFr: ["Date de lancement de sécurité d'iOS 26.7.4."]
    },
    "ipados-27-3": {
      titleFr: "iPadOS",
      channelFr: "Mise à jour du système",
      buildFr: "24C69",
      architectureFr: ["Appareils iPad d'Apple"],
      supportUntilFr: "Selon la liste des iPad compatibles",
      summaryFr: "iPadOS 27.3 publié le 14 décembre 2026, build 24C69.",
      requirementsFr: "La mise à jour est proposée uniquement aux appareils éligibles. Vérifiez les modèles d'iPad compatibles.",
      notesFr: "L'éligibilité entre iOS et iPadOS ne doit pas être considérée comme identique sur tous les modèles.",
      sourcesUsedForFr: [
        "Date de lancement d'iPadOS 27.3 et liste de sécurité.",
        "Numéro de build et date de lancement."
      ]
    },
    "ipados-26-7-4": {
      titleFr: "iPadOS",
      channelFr: "Mise à jour de sécurité pour une branche antérieure",
      buildFr: "Non spécifié dans le registre résumé",
      architectureFr: ["Appareils iPad d'Apple"],
      supportUntilFr: "Selon les appareils éligibles pour cette branche",
      summaryFr: "Mise à jour de sécurité pour iPadOS 26.7.4 destinée à certains anciens modèles d'iPad selon Apple.",
      requirementsFr: "Vérifiez si le modèle d'iPad est compatible avant d'appliquer cette mise à jour.",
      notesFr: "Cette instantanée n'inclut pas la liste complète des modèles.",
      sourcesUsedForFr: ["Date de lancement de sécurité d'iPadOS 26.7.4."]
    },
    "android-17": {
      titleFr: "Android",
      channelFr: "Version de plateforme",
      buildFr: "Étiquette AOSP android-17.0.0_r2 · CP4A.261205.010",
      architectureFr: ["Selon le fabricant et l'appareil"],
      supportUntilFr: "Chaque fabricant définit le support des mises à jour par modèle",
      summaryFr: "Android 17 est une version de plateforme de 2026 ; le déploiement et le calendrier de mise à jour varient selon le fabricant, le modèle et la région.",
      requirementsFr: "Consultez la page de support du fabricant de votre appareil. Une publication sur AOSP ne garantit pas la disponibilité immédiate sur tous les téléphones Android.",
      notesFr: "Le niveau de correctif de sécurité 2026-12-05 correspond au bulletin officiel d'Android.",
      sourcesUsedForFr: [
        "Étiquette Android 17 et référence de build CP4A.261205.010.",
        "Version de plateforme et contexte de publication."
      ]
    },
    "chromeos-16868-39-0": {
      titleFr: "ChromeOS Stable",
      channelFr: "Canal stable",
      buildFr: "OS 16868.39.0 · Chrome 158.0.8127.135",
      architectureFr: ["Selon le modèle de Chromebook"],
      supportUntilFr: "La date AUE varie selon le modèle de Chromebook",
      summaryFr: "Système d'exploitation propriétaire de Google pour appareils Chromebook, conçu pour la sécurité et le cloud ; dérivé de ChromiumOS avec base Linux (lancé le 15 juin 2011). Instantanée stable du 9 décembre 2026.",
      requirementsFr: "Consultez la date de fin de mises à jour automatiques (AUE) du modèle exact de Chromebook.",
      notesFr: "ChromeOS a débuté le 15 juin 2011. L'instantané du 9 décembre 2026 a enregistré la vulnérabilité CVE-2026-148024 dans CacheStorage (gravité haute).",
      sourcesUsedForFr: [
        "Page officielle de ChromeOS et appareils Chromebook.",
        "Documentation officielle du projet de code source ouvert ChromiumOS basé sur Linux.",
        "Version ChromeOS 16868.39.0, navigateur 158.0.8127.135, date du 9 décembre et avis de sécurité."
      ]
    },
    "fedora-45": {
      titleFr: "Fedora Workstation",
      channelFr: "Version stable",
      buildFr: "45 (GNOME 51)",
      architectureFr: ["x86_64", "aarch64"],
      supportUntilFr: "2027-12-08",
      summaryFr: "Édition de bureau de Fedora Linux, distribution communautaire parrainée par Red Hat ; Fedora Linux 45, publié le 3 novembre 2026, intègre Workstation 45 avec GNOME 51.",
      requirementsFr: "Vérifiez la compatibilité du matériel, des pilotes graphiques et de l'architecture x86_64 ou aarch64 avant la mise à niveau.",
      notesFr: "Au 30 décembre 2026 : Fedora Linux 45 (3 novembre 2026) intègre Workstation 45 avec GNOME 51. Fin de cycle fixée au 2027-12-08.",
      sourcesUsedForFr: [
        "Page officielle de Fedora Workstation avec soutien communautaire et de Red Hat.",
        "Notes officielles de Fedora Linux 45 avec GNOME 51 et fin de cycle le 2027-12-08."
      ]
    },
    "linux-mint-27-adrien": {
      titleFr: "Linux Mint LTS",
      channelFr: "Support à long terme (LTS)",
      buildFr: "27 (Ubuntu Resolute)",
      architectureFr: ["x86_64"],
      supportUntilFr: "2031",
      summaryFr: "Distribution de bureau basée sur Ubuntu ; Linux Mint 27 « Adrien » a été publiée le 18 décembre 2026 en tant qu'édition LTS avec support jusqu'en 2031 sur une base de paquets Ubuntu Resolute.",
      requirementsFr: "Destiné aux systèmes x86_64 ; vérifiez la somme de contrôle ISO et la signature GPG officielles.",
      notesFr: "Au 30 décembre 2026 : Linux Mint 27 « Adrien » utilise la base Ubuntu Resolute avec support LTS jusqu'en 2031.",
      sourcesUsedForFr: [
        "Page officielle de Linux Mint avec le calendrier de support de 27 « Adrien » jusqu'en 2031.",
        "Page officielle de téléchargement de Linux Mint 27 et parcours de mise à niveau depuis 22.3 « Zena »."
      ]
    },
    "ubuntu-24-04-5-lts": {
      titleFr: "Ubuntu LTS",
      channelFr: "Support à long terme (LTS)",
      buildFr: "24.04.5",
      architectureFr: ["Intel/AMD 64 bits", "ARM64"],
      supportUntilFr: "5 ans de support standard depuis le lancement (mai 2029), extensible avec Ubuntu Pro",
      summaryFr: "Version de maintenance stable de la branche Ubuntu 24.04 LTS de Canonical avec 5 ans de support standard jusqu'en mai 2029, largement déployée sur serveurs et stations de travail.",
      requirementsFr: "Il s'agit d'une version de maintenance et non d'un saut majeur ; sélectionnez l'image amd64 ou arm64 correspondante.",
      notesFr: "Accompagnée de la révision de correction rapide 24.04.5.1 LTS ; consultez les notes de Canonical.",
      sourcesUsedForFr: [
        "Confirmation de la version de maintenance 24.04.5 LTS et date de publication du 10 septembre 2026.",
        "Documentation officielle du cycle de support standard pour les éditions LTS."
      ]
    },
    "windows-server-2025": {
      titleFr: "Windows Server",
      channelFr: "Canal de maintenance à long terme (LTSC)",
      buildFr: "26100",
      architectureFr: ["x64"],
      supportUntilFr: "Principal : 2029-11-13 · Étendu : 2034-11-14",
      summaryFr: "Système d'exploitation de serveur LTSC de Microsoft orienté vers l'infrastructure d'entreprise, les services d'annuaire et la virtualisation.",
      requirementsFr: "Validez la certification du matériel serveur et les exigences de licence avant le déploiement en production.",
      notesFr: "Plateforme serveur d'entreprise indépendante des éditions client de Windows 11.",
      sourcesUsedForFr: [
        "Date de disponibilité générale (1er novembre 2024), build initial 26100 et cycle LTSC.",
        "Dates de fin de support principal (2029-11-13) et étendu (2034-11-14)."
      ]
    },
    "freebsd-15-2-release": {
      titleFr: "FreeBSD",
      channelFr: "Version de production",
      buildFr: "15.2-RELEASE",
      architectureFr: ["amd64", "arm64", "riscv64", "powerpc64"],
      supportUntilFr: "Consulter le tableau officiel du cycle de support de sécurité de FreeBSD",
      summaryFr: "Système d'exploitation Unix libre dérivé de BSD et indépendant du noyau Linux, très utilisé sur les serveurs, réseaux et stockage ZFS.",
      requirementsFr: "Consultez les notes officielles de compatibilité matérielle de la version 15.2.",
      notesFr: "Distribué sous licence BSD, constituant une famille de systèmes distincte des distributions Linux.",
      sourcesUsedForFr: [
        "Confirmation de la version 15.2-RELEASE et date de lancement le 15 décembre 2026.",
        "Référence officielle de la politique de support et des mises à jour de sécurité."
      ]
    },
    "debian-12-15": {
      titleFr: "Debian 12 (Bookworm)",
      channelFr: "Support à long terme (LTS)",
      buildFr: "12.15 (LTS)",
      architectureFr: ["amd64", "arm64", "armhf", "i386", "ppc64el"],
      supportUntilFr: "Support ordinaire achevé le 11 juillet 2026 · LTS jusqu'au 30 juin 2028",
      summaryFr: "Debian 12 (Bookworm) du Projet Debian (lancé le 10 juin 2023 ; dernière version mineure ordinaire 12.15 le 11 juillet 2026) avec support LTS en vigueur jusqu'en juin 2028.",
      requirementsFr: "Debian 12 LTS officiel couvre amd64, i386, arm64, armhf et ppc64el.",
      notesFr: "Debian 12 a basculé vers l'équipe Debian LTS le 12 juillet 2026 après la version 12.15.",
      sourcesUsedForFr: [
        "Documentation de la série Debian 12 Bookworm, version mineure finale 12.15 et dates officielles de support.",
        "Confirmation du cycle Debian 12 LTS jusqu'au 30 juin 2028 et architectures incluses."
      ]
    },
    "android-15": {
      titleFr: "Android 15",
      channelFr: "Version de plateforme",
      buildFr: "AOSP API 35 — Vanilla Ice Cream",
      architectureFr: ["ARM64 (selon le fabricant et l'appareil)", "x86_64 (émulateur)"],
      supportUntilFr: "Le cycle de sécurité varie selon le fabricant et la politique Pixel ; niveau minimal d'API cible 35 sur Google Play depuis le 31 août 2025",
      summaryFr: "Android 15 (niveau d'API 35) développé par Google ; publié sur AOSP le 3 septembre 2024 et déployé sur les appareils Pixel le 15 octobre 2024 avec améliorations de sécurité.",
      requirementsFr: "La livraison des mises à jour dépend du fabricant, du modèle et de l'opérateur.",
      notesFr: "Le code source d'Android 15 est arrivé sur AOSP le 3 septembre 2024.",
      sourcesUsedForFr: [
        "Version Android 15, niveau d'API 35 et notes officielles de la plateforme.",
        "Confirmation du lancement du code source sur AOSP le 3 septembre 2024."
      ]
    },
    "ios-18-7-13": {
      titleFr: "iOS 18",
      channelFr: "Branche de sécurité d'iOS 18",
      buildFr: "Branche de sécurité d'iOS 18",
      architectureFr: ["Appareils mobiles Apple (ARM64 série A)"],
      supportUntilFr: "Mises à jour continues de sécurité d'Apple pour les équipements compatibles de la branche iOS 18",
      summaryFr: "Apple iOS 18 (lancé le 16 septembre 2024, avec branche de maintenance de sécurité en version 18.7.13 du 21 décembre 2026 pour les modèles éligibles).",
      requirementsFr: "L'éligibilité est limitée aux modèles d'iPhone pris en charge par Apple.",
      notesFr: "iOS 18.0 a débuté le 16 septembre 2024 et Apple maintient des correctifs rétroportés 18.7.x comme le 18.7.13.",
      sourcesUsedForFr: [
        "Documentation de la branche iOS 18 et publication de sécurité 18.7.13 du 21 décembre 2026.",
        "Registre officiel des publications et notes de plateforme pour développeurs d'Apple."
      ]
    }
  };
  for (const item of P.operatingSystems) {
    const tr = frOsData[item.id];
    if (!tr) continue;
    item.titleFr = tr.titleFr;
    item.channelFr = tr.channelFr;
    item.buildFr = tr.buildFr;
    item.architectureFr = tr.architectureFr;
    item.supportUntilFr = tr.supportUntilFr;
    item.summaryFr = tr.summaryFr;
    item.requirementsFr = tr.requirementsFr;
    item.notesFr = tr.notesFr;
    (item.sources || []).forEach((s, i) => {
      if (tr.sourcesUsedForFr && tr.sourcesUsedForFr[i]) s.usedForFr = tr.sourcesUsedForFr[i];
    });
  }

  const frUpdData = {
    "windows-kb5143899-2026-12": {
      titleFr: "Windows 11 — KB5143899",
      summaryFr: "Mise à jour cumulative hors bande (OOB) sans modification de sécurité. Applicable à Windows 11 26H2 et 25H2 dans toutes les éditions, et uniquement à 24H2 Enterprise/Education.",
      updateTypeFr: "mise à jour cumulative hors bande",
      changesFr: [
        "Corrige un problème lié au profil mains libres Bluetooth (HFP) et Lien avec Windows.",
        "Corrige un problème d'Autodesk Desktop Connector dans le périmètre décrit dans l'article de support."
      ],
      knownIssuesFr: [
        "Certains fichiers synchronisés via Autodesk Desktop Connector peuvent devenir illisibles après la mise à jour. Microsoft documente le problème sous 26H2 et 25H2, et uniquement sous 24H2 Enterprise/Education."
      ],
      sourcesUsedForFr: ["Périmètre d'application, classification, date de publication, builds, corrections et problème connu restreint."]
    },
    "windows-kb5143901-2026-12": {
      titleFr: "Windows 11 26H1 — KB5143901",
      summaryFr: "Mise à jour hors bande (OOB) sans modification de sécurité pour Windows 11 version 26H1, build 28000.3784.",
      updateTypeFr: "mise à jour hors bande",
      changesFr: ["Corrige une erreur d'appels via le profil mains libres Bluetooth (HFP-HF) pouvant affecter Lien avec Windows."],
      knownIssuesFr: ["Certains fichiers synchronisés avec Autodesk Desktop Connector peuvent devenir illisibles sous certaines conditions."],
      sourcesUsedForFr: ["Périmètre d'application, numéro de build, date et classification de la mise à jour."]
    },
    "apple-macos-27-3": {
      titleFr: "macOS Golden Gate 27.3",
      summaryFr: "Mise à jour de sécurité pour macOS Golden Gate 27.3, publiée le 14 décembre 2026 selon les notes officielles de sécurité d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité pour examiner les vulnérabilités et correctifs."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité de macOS 27.3."]
    },
    "apple-ios-27-3": {
      titleFr: "iOS 27.3",
      summaryFr: "Mise à jour de sécurité pour iOS 27.3, publiée le 14 décembre 2026 selon les notes officielles d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité d'Apple."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité d'iOS 27.3."]
    },
    "apple-ipados-27-3": {
      titleFr: "iPadOS 27.3",
      summaryFr: "Mise à jour de sécurité pour iPadOS 27.3, publiée le 14 décembre 2026 selon les notes officielles d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité d'Apple."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité d'iPadOS 27.3."]
    },
    "apple-ios-26-7-4": {
      titleFr: "iOS 26.7.4",
      summaryFr: "Mise à jour de sécurité pour iOS 26.7.4, publiée le 14 décembre 2026 selon les notes officielles d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité d'Apple."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité d'iOS 26.7.4."]
    },
    "apple-ipados-26-7-4": {
      titleFr: "iPadOS 26.7.4",
      summaryFr: "Mise à jour de sécurité pour iPadOS 26.7.4, publiée le 14 décembre 2026 selon les notes officielles d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité d'Apple."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité d'iPadOS 26.7.4."]
    },
    "apple-macos-tahoe-26-7-4": {
      titleFr: "macOS Tahoe 26.7.4",
      summaryFr: "Mise à jour de sécurité pour macOS Tahoe 26.7.4, publiée le 14 décembre 2026 selon les notes officielles d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité d'Apple."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité de macOS 26.7.4."]
    },
    "apple-macos-sequoia-15-8-4": {
      titleFr: "macOS Sequoia 15.8.4",
      summaryFr: "Mise à jour de sécurité pour macOS Sequoia 15.8.4, publiée le 14 décembre 2026 selon les notes officielles d'Apple.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Consultez le contenu officiel de sécurité d'Apple."],
      sourcesUsedForFr: ["Date de publication de la mise à jour de sécurité de macOS 15.8.4."]
    },
    "android-security-bulletin-2026-12": {
      titleFr: "Bulletin de sécurité Android — décembre 2026",
      summaryFr: "Bulletin mensuel publié le 7 décembre 2026. Le niveau de correctif de sécurité 2026-12-05 ou ultérieur traite les failles indiquées.",
      updateTypeFr: "bulletin mensuel de sécurité",
      changesFr: ["Le bulletin inclut des correctifs de sécurité au niveau du 5 décembre 2026."],
      sourcesUsedForFr: ["Date de publication, niveau de correctif et périmètre des correctifs."]
    },
    "android-pixel-dec-2026": {
      titleFr: "Mise à jour Pixel — décembre 2026",
      summaryFr: "La mise à jour Pixel de décembre est déployée progressivement sur les appareils compatibles.",
      updateTypeFr: "déploiement mensuel par appareil",
      changesFr: ["Google détaille des correctifs pour l'audio, la charge, la caméra, l'écran et le Wi-Fi."],
      sourcesUsedForFr: ["Déploiement sur appareils et distinction entre modèles et builds."]
    },
    "chromeos-stable-16868-39": {
      titleFr: "ChromeOS Stable — OS 16868.39.0",
      summaryFr: "Mise à jour du canal stable publiée le 9 décembre 2026. CVE-2026-148024 signalée dans CacheStorage (gravité haute).",
      updateTypeFr: "mise à jour du canal stable",
      changesFr: ["L'avis CVE-2026-148024 figure dans les notes officielles du canal stable."],
      sourcesUsedForFr: ["Version de système et de navigateur, date de publication et référence CVE."]
    },
    "ubuntu-26-10-platform-release": {
      titleFr: "Ubuntu 26.10 — Publication de plateforme",
      summaryFr: "Version intermédiaire d'Ubuntu publiée le 15 octobre 2026 avec un support de neuf mois jusqu'en juillet 2027.",
      updateTypeFr: "publication de plateforme",
      changesFr: ["Les notes de version documentent les nouveautés de bureau et de noyau d'Ubuntu 26.10."],
      sourcesUsedForFr: [
        "Date de publication, version du noyau et notes de version.",
        "Période de support intermédiaire de neuf mois."
      ]
    },
    "ubuntu-26-04-1-point-release": {
      titleFr: "Ubuntu 26.04.1 LTS — Version de maintenance",
      summaryFr: "Mise à jour de maintenance regroupant correctifs et correctifs de sécurité publiés depuis 26.04 LTS.",
      updateTypeFr: "version de maintenance",
      changesFr: ["Les notes de 26.04.1 intègrent des correctifs et mises à jour jusqu'au 25 août 2026."],
      sourcesUsedForFr: [
        "Date de la version mineure et correctifs inclus.",
        "Édition LTS et calendrier de support."
      ]
    },
    "debian-13-8-point-release": {
      titleFr: "Debian 13.8 — Version de maintenance",
      summaryFr: "Mise à jour stable de maintenance regroupant correctifs de sécurité et correctifs importants depuis 13.7.",
      updateTypeFr: "version stable de maintenance",
      changesFr: ["Mises à jour de sécurité et résolutions de bugs graves."],
      sourcesUsedForFr: ["Date de lancement et détails de la version de maintenance."]
    },
    "fedora-45-platform-release": {
      titleFr: "Fedora Linux 45 — Version principale",
      summaryFr: "Publication stable de Fedora Linux 45 intervenue le 3 novembre 2026.",
      updateTypeFr: "publication de plateforme",
      changesFr: ["Lancement initial stable de Fedora 45 pour stations de travail compatibles."],
      sourcesUsedForFr: ["Date de lancement et contexte du cycle de vie de Fedora 45."]
    },
    "linux-mint-27-adrien-release": {
      titleFr: "Linux Mint 27 (Adrien) — Version LTS",
      summaryFr: "Publication de Linux Mint 27 LTS basée sur Ubuntu 26.04 LTS avec support jusqu'en avril 2031.",
      updateTypeFr: "publication de plateforme",
      changesFr: ["Met à jour la base LTS de Linux Mint vers Ubuntu 26.04 LTS."],
      sourcesUsedForFr: ["Base de support à long terme (LTS) et couverture jusqu'en avril 2031."]
    },
    "ubuntu-24-04-5-point-release": {
      titleFr: "Ubuntu 24.04.5 LTS — Version de maintenance",
      summaryFr: "Version de maintenance regroupant les correctifs accumulés pour Ubuntu 24.04 LTS jusqu'en septembre 2026.",
      updateTypeFr: "version de maintenance",
      changesFr: ["Intègre les correctifs de sécurité et de stabilité dans les supports d'installation actualisés."],
      sourcesUsedForFr: ["Date de publication et détails des supports d'installation."]
    },
    "windows-server-2025-ltsc-release": {
      titleFr: "Windows Server 2025 — Référence de base LTSC",
      summaryFr: "Registre de base de Windows Server 2025 LTSC avec support principal jusqu'en 2029 et étendu jusqu'en 2034.",
      updateTypeFr: "publication de plateforme",
      changesFr: ["Disponibilité générale de la branche LTSC serveur (build 26100) le 1er novembre 2024."],
      sourcesUsedForFr: ["Date de lancement, build initial et dates du cycle de vie LTSC."]
    },
    "freebsd-15-2-platform-release": {
      titleFr: "FreeBSD 15.2-RELEASE — Version de production",
      summaryFr: "Version de production FreeBSD 15.2-RELEASE publiée le 15 décembre 2026.",
      updateTypeFr: "publication de plateforme",
      changesFr: ["Publication de FreeBSD 15.2-RELEASE pour amd64, arm64, riscv64 et powerpc64."],
      sourcesUsedForFr: ["Date de lancement et notes officielles de la version."]
    },
    "update-windows-11-kb5135566": {
      titleFr: "Windows 11 — KB5135566 (Mise à jour de sécurité cumulative de décembre 2026)",
      summaryFr: "Mise à jour de sécurité cumulative mensuelle de Microsoft publiée le 8 décembre 2026 pour Windows 11 24H2, 25H2 et 26H2 (builds 26100.10248, 26200.10248 et 26300.10248 ; en vigueur au 31 décembre 2026). Suivie par la mise à jour OOB KB5143579 (2026-12-10) et l'OOB non sécuritaire KB5143899 (2026-12-11). Windows 11 26H1 reçoit à part KB5135564 (build 28000.3779).",
      updateTypeFr: "mise à jour de sécurité cumulative mensuelle",
      changesFr: [
        "Mise à jour cumulative mensuelle de sécurité publiée le 2026-12-08 pour Windows 11.",
        "Mises à jour ultérieures : OOB de sécurité KB5143579 et OOB non sécuritaire KB5143899."
      ],
      knownIssuesFr: [
        "La mise à jour de sécurité de décembre 2026 peut échouer avec l'erreur 0x800f081f — signalée comme atténuée (la réparation automatique permet de terminer l'installation)."
      ],
      sourcesUsedForFr: [
        "Numéro de KB, date de publication, builds affectés, problème connu 0x800f081f et état d'atténuation.",
        "Confirme la séquence de builds, les mises à jour ultérieures KB5143579 et KB5143899."
      ]
    },
    "update-macos-golden-gate-27-3-1": {
      titleFr: "macOS Golden Gate 27.3.1 — Mise à jour de sécurité",
      summaryFr: "Mise à jour officielle de sécurité d'Apple pour macOS 27 Golden Gate (version 27.3.1), publiée le 21 décembre 2026 (en vigueur au 31 décembre 2026). Comprend des correctifs dans boringssl pour la validation des certificats et un correctif dans WebKit.",
      updateTypeFr: "mise à jour de sécurité",
      changesFr: ["Correctifs de sécurité incluant la validation des certificats dans boringssl et un correctif dans WebKit."],
      sourcesUsedForFr: [
        "Documente le contenu de sécurité et les correctifs dans boringssl et WebKit de macOS Golden Gate 27.3.1.",
        "Date de lancement officiel du 2026-12-21 et lien vers le bulletin de sécurité."
      ]
    }
  };
  for (const item of P.osUpdates) {
    const tr = frUpdData[item.id];
    if (!tr) continue;
    item.titleFr = tr.titleFr;
    item.summaryFr = tr.summaryFr;
    if (tr.updateTypeFr) item.updateTypeFr = tr.updateTypeFr;
    if (tr.changesFr) {
      (item.changes || []).forEach((c, i) => {
        if (tr.changesFr[i]) c.textFr = tr.changesFr[i];
      });
    }
    if (tr.knownIssuesFr) {
      (item.knownIssues || []).forEach((k, i) => {
        if (tr.knownIssuesFr[i]) k.textFr = tr.knownIssuesFr[i];
      });
    }
    if (tr.sourcesUsedForFr) {
      (item.sources || []).forEach((s, i) => {
        if (tr.sourcesUsedForFr[i]) s.usedForFr = tr.sourcesUsedForFr[i];
      });
    }
  }
`;

const targetAnchor = "const esOsData = {";
const pos = content.indexOf(targetAnchor);
if (pos >= 0) {
  content = content.slice(0, pos) + frDataCode + "\n" + content.slice(pos);
  fs.writeFileSync(osUpdatesPath, content, "utf8");
  console.log("Injected frOsData and frUpdData into src/os-updates-data.js successfully.");
} else {
  console.error("Could not find esOsData anchor in src/os-updates-data.js");
}
