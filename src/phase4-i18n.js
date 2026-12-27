/* Localized overlay for Phase 04 catalog items (software, operating systems, drivers)
 * Covers all 13 non-AR/EN locales: es, fr, de, it, pt, ru, zh, ja, ko, hi, bn, tr, id.
 * Automatically enriches window.FUNCTIVO_PHASE4 items in-place so app.js, phase4.js,
 * and phase9-search.js all resolve native-language titles and summaries with zero English fallback.
 */
(() => {
  "use strict";

  const OVERLAY = {
    software: {
      "7zip-26-06": {
        es: ["7-Zip", "Utilidad de código abierto para comprimir, extraer y gestionar archivos 7z, ZIP y otros formatos."],
        fr: ["7-Zip", "Utilitaire open source pour compresser, extraire et gérer les archives 7z, ZIP et d’autres formats."],
        de: ["7-Zip", "Open-Source-Werkzeug zum Komprimieren, Entpacken und Verwalten von 7z-, ZIP- und weiteren Archivformaten."],
        it: ["7-Zip", "Utility open source per comprimere, estrarre e gestire archivi 7z, ZIP e altri formati."],
        pt: ["7-Zip", "Utilitário de código aberto para comprimir, extrair e gerir arquivos 7z, ZIP e outros formatos."],
        ru: ["7-Zip", "Утилита с открытым исходным кодом для сжатия, распаковки и управления архивами 7z, ZIP и других форматов."],
        zh: ["7-Zip", "用于压缩、解压和管理 7z、ZIP 及其他归档格式的开源工具。"],
        ja: ["7-Zip", "7z・ZIP などのアーカイブ形式を圧縮・展開・管理できるオープンソースユーティリティ。"],
        ko: ["7-Zip", "7z, ZIP 및 다양한 압축 형식을 압축·해제·관리하는 오픈 소스 유틸리티입니다."],
        hi: ["7-Zip","7z, ZIP और अन्य आर्काइव फ़ॉर्मेट को कंप्रेस, एक्सट्रैक्ट और प्रबंधित करने वाला ओपन-सोर्स टूल।"],
        bn: ["7-Zip","7z, ZIP এবং অন্যান্য আর্কাইভ ফরম্যাট কম্প্রেস, এক্সট্র্যাক্ট ও পরিচালনা করার ওপেন-সোর্স টুল।"],
        tr: ["7-Zip","7z, ZIP ve diğer arşiv biçimlerini sıkıştırmak, çıkarmak ve yönetmek için açık kaynaklı yardımcı program."],
        id: ["7-Zip","Utilitas sumber terbuka untuk mengompresi, mengekstrak, dan mengelola arsip 7z, ZIP, serta format arsip lainnya."]
      },
      "libreoffice-26-8-3": {
        es: ["LibreOffice", "Suite ofimática de código abierto para crear y gestionar documentos, hojas de cálculo y presentaciones."],
        fr: ["LibreOffice", "Suite bureautique open source pour créer et gérer des documents, feuilles de calcul et présentations."],
        de: ["LibreOffice", "Open-Source-Büropaket zum Erstellen und Verwalten von Dokumenten, Tabellen und Präsentationen."],
        it: ["LibreOffice", "Suite per ufficio open source per creare e gestire documenti, fogli di calcolo e presentazioni."],
        pt: ["LibreOffice", "Suite de produtividade de código aberto para criar e gerir documentos, folhas de cálculo e apresentações."],
        ru: ["LibreOffice", "Офисный пакет с открытым исходным кодом для работы с документами, таблицами и презентациями."],
        zh: ["LibreOffice", "用于创建和管理文档、电子表格及演示文稿的开源办公套件。"],
        ja: ["LibreOffice", "文書・表計算・プレゼンテーションを作成・管理できるオープンソースのオフィススイート。"],
        ko: ["LibreOffice", "문서, 스프레드시트, 프레젠테이션을 작성·관리하는 오픈 소스 오피스 제품군입니다."],
        hi: ["LibreOffice","दस्तावेज़, स्प्रेडशीट और प्रस्तुतियाँ बनाने व प्रबंधित करने वाला ओपन-सोर्स ऑफ़िस सुइट।"],
        bn: ["LibreOffice","নথি, স্প্রেডশিট এবং উপস্থাপনা তৈরি ও পরিচালনার জন্য ওপেন-সোর্স অফিস সুইট।"],
        tr: ["LibreOffice","Belgeler, elektronik tablolar ve sunumlar oluşturup yönetmek için açık kaynaklı ofis paketi."],
        id: ["LibreOffice","Paket aplikasi perkantoran sumber terbuka untuk membuat dan mengelola dokumen, lembar kerja, dan presentasi."]
      },
      "google-chrome-159": {
        es: ["Google Chrome", "Navegador web de Google con versiones estables actualizadas continuamente para plataformas de escritorio."],
        fr: ["Google Chrome", "Navigateur web de Google avec des versions stables continuellement mises à jour pour ordinateur."],
        de: ["Google Chrome", "Webbrowser von Google mit laufend aktualisierten stabilen Versionen für gängige Desktop-Plattformen."],
        it: ["Google Chrome", "Browser web di Google con versioni stabili costantemente aggiornate per le principali piattaforme desktop."],
        pt: ["Google Chrome", "Navegador web da Google com versões estáveis continuamente atualizadas para plataformas de computador."],
        ru: ["Google Chrome", "Веб-браузер от Google с регулярно обновляемыми стабильными выпусками для популярных настольных платформ."],
        zh: ["Google Chrome", "Google 推出的网络浏览器，为常见桌面平台持续提供稳定版更新。"],
        ja: ["Google Chrome", "主要なデスクトップ環境向けに安定した更新が継続提供される Google のウェブブラウザ。"],
        ko: ["Google Chrome", "주요 데스크톱 플랫폼을 위해 지속적으로 안정화 업데이트가 제공되는 Google의 웹 브라우저입니다."],
        hi: ["Google Chrome","प्रमुख डेस्कटॉप प्लेटफ़ॉर्म के लिए निरंतर स्थिर अपडेट प्रदान करने वाला Google का वेब ब्राउज़र।"],
        bn: ["Google Chrome","প্রধান ডেস্কটপ প্ল্যাটফর্মের জন্য নিয়মিত স্থিতিশীল হালনাগাদসহ Google-এর ওয়েব ব্রাউজার।"],
        tr: ["Google Chrome","Masaüstü platformlar için sürekli güncellenen kararlı sürümler sunan Google web tarayıcısı."],
        id: ["Google Chrome","Peramban web dari Google dengan rilis stabil yang terus diperbarui untuk platform desktop umum."]
      },
      "mozilla-firefox-162": {
        es: ["Mozilla Firefox", "Navegador web de código abierto de Mozilla con notas de versión oficiales para cada lanzamiento."],
        fr: ["Mozilla Firefox", "Navigateur web open source de Mozilla avec des notes de version officielles pour chaque sortie."],
        de: ["Mozilla Firefox", "Open-Source-Webbrowser von Mozilla mit offiziellen Versionshinweisen zu jedem Release."],
        it: ["Mozilla Firefox", "Browser web open source di Mozilla con note di rilascio ufficiali per ogni versione."],
        pt: ["Mozilla Firefox", "Navegador web de código aberto da Mozilla com notas de lançamento oficiais para cada versão."],
        ru: ["Mozilla Firefox", "Браузер с открытым исходным кодом от Mozilla с официальными примечаниями к каждому выпуску."],
        zh: ["Mozilla Firefox", "Mozilla 开发的开源网络浏览器，每个版本均提供官方更新说明。"],
        ja: ["Mozilla Firefox", "各バージョンの公式リリースノートを公開する Mozilla のオープンソースブラウザ。"],
        ko: ["Mozilla Firefox", "각 버전의 공식 릴리스 노트를 제공하는 Mozilla의 오픈 소스 웹 브라우저입니다."],
        hi: ["Mozilla Firefox","प्रत्येक संस्करण के आधिकारिक रिलीज़ नोट्स के साथ Mozilla का ओपन-सोर्स वेब ब्राउज़र।"],
        bn: ["Mozilla Firefox","প্রতিটি সংস্করণের আনুষ্ঠানিক রিলিজ নোটসহ Mozilla-এর ওপেন-সোর্স ওয়েব ব্রাউজার।"],
        tr: ["Mozilla Firefox","Her sürüm için resmî sürüm notları sunan Mozilla'nın açık kaynaklı web tarayıcısı."],
        id: ["Mozilla Firefox","Peramban web sumber terbuka dari Mozilla yang dilengkapi catatan rilis resmi untuk setiap versi."]
      },
      "visual-studio-code-150": {
        es: ["Visual Studio Code", "Editor de código fuente de Microsoft con extensiones, herramientas de desarrollo y soporte multilenguaje."],
        fr: ["Visual Studio Code", "Éditeur de code source de Microsoft avec extensions, outils de développement et prise en charge multilingue."],
        de: ["Visual Studio Code", "Quellcode-Editor von Microsoft mit Erweiterungen, Entwicklerwerkzeugen und Unterstützung für viele Programmiersprachen."],
        it: ["Visual Studio Code", "Editor di codice sorgente di Microsoft con estensioni, strumenti di sviluppo e supporto multilingue."],
        pt: ["Visual Studio Code", "Editor de código-fonte da Microsoft com extensões, ferramentas de desenvolvimento e suporte a várias linguagens."],
        ru: ["Visual Studio Code", "Редактор исходного кода от Microsoft с расширениями, инструментами разработки и поддержкой множества языков."],
        zh: ["Visual Studio Code", "Microsoft 推出的源代码编辑器，支持扩展、开发工具与多种编程语言。"],
        ja: ["Visual Studio Code", "拡張機能・開発ツール・多言語対応を備えた Microsoft のソースコードエディタ。"],
        ko: ["Visual Studio Code", "확장 기능, 개발 도구, 다중 언어 지원을 갖춘 Microsoft의 소스 코드 편집기입니다."],
        hi: ["Visual Studio Code","एक्सटेंशन, डेवलपर टूल और बहुभाषी समर्थन वाला Microsoft का सोर्स कोड एडिटर।"],
        bn: ["Visual Studio Code","এক্সটেনশন, ডেভেলপার টুল এবং বহুভাষিক সমর্থনসহ Microsoft-এর সোর্স কোড এডিটর।"],
        tr: ["Visual Studio Code","Uzantılar, geliştirici araçları ve çoklu dil desteği sunan Microsoft kaynak kodu düzenleyicisi."],
        id: ["Visual Studio Code","Editor kode sumber dari Microsoft dengan ekosistem ekstensi, alat pengembangan, dan dukungan berbagai bahasa pemrograman."]
      },
      "vlc-3-0-24": {
        es: ["VLC media player", "Reproductor multimedia gratuito y de código abierto compatible con la mayoría de formatos de vídeo, audio y streaming."],
        fr: ["VLC media player", "Lecteur multimédia gratuit et open source compatible avec la plupart des formats vidéo, audio et de streaming."],
        de: ["VLC media player", "Kostenloser Open-Source-Mediaplayer für die meisten Video-, Audio- und Streaming-Formate."],
        it: ["VLC media player", "Lettore multimediale gratuito e open source per la maggior parte dei formati video, audio e streaming."],
        pt: ["VLC media player", "Leitor multimédia gratuito e de código aberto para a maioria dos formatos de vídeo, áudio e streaming."],
        ru: ["VLC media player", "Бесплатный медиаплеер с открытым исходным кодом для большинства форматов видео, аудио и потокового вещания."],
        zh: ["VLC media player", "免费开源的多媒体播放器，支持绝大多数视频、音频和流媒体格式。"],
        ja: ["VLC media player", "ほとんどの動画・音声・ストリーミング形式に対応する無料オープンソースのメディアプレーヤー。"],
        ko: ["VLC media player", "대부분의 비디오, 오디오 및 스트리밍 형식을 지원하는 무료 오픈 소스 미디어 플레이어입니다."],
        hi: ["VLC media player","अधिकांश वीडियो, ऑडियो और स्ट्रीमिंग फ़ॉर्मेट का समर्थन करने वाला निःशुल्क ओपन-सोर्स मीडिया प्लेयर।"],
        bn: ["VLC media player","অধিকাংশ ভিডিও, অডিও এবং স্ট্রিমিং ফরম্যাট সমর্থনকারী বিনামূল্যের ওপেন-সোর্স মিডিয়া প্লেয়ার।"],
        tr: ["VLC media player","Çoğu video, ses ve akış biçimini destekleyen ücretsiz ve açık kaynaklı medya oynatıcı."],
        id: ["VLC media player","Pemutar media gratis dan sumber terbuka untuk sebagian besar format video, audio, dan streaming."]
      },
      "git-2-98-0": {
        es: ["Git", "Sistema distribuido de control de versiones de código abierto para rastrear cambios y colaborar en código."],
        fr: ["Git", "Système distribué de gestion de versions open source pour suivre les modifications du code et collaborer."],
        de: ["Git", "Verteiltes Open-Source-Versionskontrollsystem zur Nachverfolgung von Codeänderungen und Zusammenarbeit."],
        it: ["Git", "Sistema distribuito di controllo versione open source per tracciare le modifiche del codice e collaborare."],
        pt: ["Git", "Sistema distribuído de controlo de versões de código aberto para acompanhar alterações no código e colaborar."],
        ru: ["Git", "Распределённая система контроля версий с открытым исходным кодом для отслеживания изменений и совместной работы."],
        zh: ["Git", "用于追踪源代码变更与协作开发的分布式开源版本控制系统。"],
        ja: ["Git", "ソースコードの変更履歴を追跡し共同開発を行うための分散型オープンソースバージョン管理システム。"],
        ko: ["Git", "소스 코드 변경 이력을 추적하고 협업하기 위한 분산형 오픈 소스 버전 관리 시스템입니다."],
        hi: ["Git","कोड बदलावों को ट्रैक करने और सहयोग करने के लिए वितरित ओपन-सोर्स संस्करण नियंत्रण प्रणाली।"],
        bn: ["Git","কোডের পরিবর্তন ট্র্যাক ও দলগত সহযোগিতার জন্য বিতরণকৃত ওপেন-সোর্স সংস্করণ নিয়ন্ত্রণ ব্যবস্থা।"],
        tr: ["Git","Kod değişikliklerini izlemek ve iş birliği yapmak için dağıtık açık kaynaklı sürüm kontrol sistemi."],
        id: ["Git","Sistem kontrol versi terdistribusi dan sumber terbuka untuk melacak perubahan kode sumber serta kolaborasi tim."]
      },
      "nodejs-26-13-0-lts": {
        es: ["Node.js (LTS — Lithium)", "Entorno de ejecución JavaScript multiplataforma de código abierto basado en V8 para servidores y herramientas."],
        fr: ["Node.js (LTS — Lithium)", "Environnement d’exécution JavaScript multiplateforme open source basé sur V8 pour les serveurs et l’outillage."],
        de: ["Node.js (LTS — Lithium)", "Plattformübergreifende Open-Source-JavaScript-Laufzeitumgebung auf V8-Basis für Server und Entwicklertools."],
        it: ["Node.js (LTS — Lithium)", "Runtime JavaScript multipiattaforma open source basato su V8 per applicazioni server e strumenti di sviluppo."],
        pt: ["Node.js (LTS — Lithium)", "Ambiente de execução JavaScript multiplataforma de código aberto baseado em V8 para servidores e ferramentas."],
        ru: ["Node.js (LTS — Lithium)", "Кроссплатформенная среда выполнения JavaScript на базе V8 для серверных приложений и инструментов разработки."],
        zh: ["Node.js (LTS — Lithium)", "基于 V8 构建的开源跨平台 JavaScript 运行时，适用于服务端应用与开发工具。"],
        ja: ["Node.js (LTS — Lithium)", "サーバーサイドアプリや開発ツール向けの V8 ベースオープンソース JavaScript ランタイム。"],
        ko: ["Node.js (LTS — Lithium)", "서버 사이드 애플리케이션과 개발 도구를 위한 V8 기반 오픈 소스 크로스 플랫폼 JavaScript 런타임입니다."],
        hi: ["Node.js (LTS — Lithium)","सर्वर और डेवलपमेंट टूल में JavaScript चलाने के लिए दीर्घकालिक समर्थन वाला रनटाइम वातावरण।"],
        bn: ["Node.js (LTS — Lithium)","সার্ভার ও ডেভেলপমেন্ট টুলে JavaScript চালানোর জন্য দীর্ঘমেয়াদি সমর্থনসহ রানটাইম পরিবেশ।"],
        tr: ["Node.js (LTS — Lithium)","Sunucular ve geliştirme araçları için V8 tabanlı çoklu platform açık kaynaklı JavaScript çalışma zamanı."],
        id: ["Node.js (LTS — Lithium)","Runtime JavaScript lintas platform dan sumber terbuka berbasis mesin V8 untuk aplikasi sisi server dan perkakas pengembang."]
      },
      "python-3-15-3": {
        es: ["Python", "Lenguaje de programación de alto nivel y código abierto usado en desarrollo web, análisis de datos, automatización y ciencia."],
        fr: ["Python", "Langage de programmation de haut niveau open source utilisé pour le web, l’analyse de données, l’automatisation et la science."],
        de: ["Python", "Open-Source-Hochsprache für Webentwicklung, Datenanalyse, Automatisierung und Wissenschaft."],
        it: ["Python", "Linguaggio di programmazione ad alto livello open source usato per web, analisi dati, automazione e scienza."],
        pt: ["Python", "Linguagem de programação de alto nível e código aberto usada em desenvolvimento web, análise de dados, automação e ciência."],
        ru: ["Python", "Высокоуровневый язык программирования с открытым исходным кодом для веб-разработки, анализа данных, автоматизации и науки."],
        zh: ["Python", "广泛应用于 Web 开发、数据分析、自动化和科学研究的高级开源编程语言。"],
        ja: ["Python", "Web 開発・データ分析・自動化・科学計算で広く使われる高水準オープンソース言語。"],
        ko: ["Python", "웹 개발, 데이터 분석, 자동화 및 과학 분야에 널리 사용되는 고급 오픈 소스 프로그래밍 언어입니다."],
        hi: ["Python","आधिकारिक दस्तावेज़ और व्यापक पैकेज पारिस्थितिकी तंत्र वाली सामान्य-उद्देश्य प्रोग्रामिंग भाषा।"],
        bn: ["Python","আনুষ্ঠানিক নথিপত্র ও বিশাল প্যাকেজ ইকোসিস্টেমসহ সাধারণ-উদ্দেশ্যের প্রোগ্রামিং ভাষা।"],
        tr: ["Python","Web geliştirme, veri analizi, otomasyon ve bilim alanlarında kullanılan yüksek seviyeli açık kaynaklı programlama dili."],
        id: ["Python","Bahasa pemrograman tingkat tinggi dan sumber terbuka yang banyak digunakan untuk pengembangan web, analisis data, otomasi, dan sains."]
      },
      "blender-5-3": {
        es: ["Blender", "Suite gratuita y de código abierto para modelado 3D, animación, simulación, renderizado y composición."],
        fr: ["Blender", "Suite gratuite et open source pour la modélisation 3D, le rigging, l’animation, la simulation, le rendu et le compositing."],
        de: ["Blender", "Kostenlose Open-Source-Suite für 3D-Modellierung, Rigging, Animation, Simulation, Rendering und Compositing."],
        it: ["Blender", "Suite gratuita e open source per modellazione 3D, rigging, animazione, simulazione, rendering e compositing."],
        pt: ["Blender", "Suite gratuita e de código aberto para modelação 3D, rigging, animação, simulação, renderização e composição."],
        ru: ["Blender", "Бесплатный пакет с открытым исходным кодом для 3D-моделирования, анимации, симуляции, рендеринга и композитинга."],
        zh: ["Blender", "免费开源的 3D 建模、绑定、动画、模拟、渲染与合成套件。"],
        ja: ["Blender", "3D モデリング・リギング・アニメーション・シミュレーション・レンダリングに対応した無料オープンソーススイート。"],
        ko: ["Blender", "3D 모델링, 리깅, 애니메이션, 시뮬레이션, 렌더링 및 합성을 지원하는 무료 오픈 소스 제품군입니다."],
        hi: ["Blender","मॉडलिंग, रेंडरिंग और एनीमेशन के लिए ओपन-सोर्स 3D निर्माण सुइट।"],
        bn: ["Blender","মডেলিং, রেন্ডারিং এবং অ্যানিমেশনের জন্য ওপেন-সোর্স ত্রিমাত্রিক নির্মাণ সুইট।"],
        tr: ["Blender","3B modelleme, animasyon, simülasyon, görselleştirme ve birleştirme için ücretsiz açık kaynaklı paket."],
        id: ["Blender","Rangkaian perangkat lunak gratis dan sumber terbuka untuk pemodelan 3D, rigging, animasi, simulasi, rendering, dan komposisi visual."]
      },
      "gimp-3-2-8": {
        es: ["GIMP", "Editor de gráficos rasterizados gratuito y de código abierto para edición, retoque y diseño gráfico."],
        fr: ["GIMP", "Éditeur d’images matricielles gratuit et open source pour la retouche, la manipulation et la création graphique."],
        de: ["GIMP", "Kostenloser Open-Source-Rastergrafikeditor für Bildbearbeitung, Retusche und Grafikdesign."],
        it: ["GIMP", "Editor di grafica raster gratuito e open source per fotoritocco, elaborazione immagini e design grafico."],
        pt: ["GIMP", "Editor de gráficos rasterizados gratuito e de código aberto para manipulação de imagens, retoque e design gráfico."],
        ru: ["GIMP", "Бесплатный редактор растровой графики с открытым исходным кодом для обработки изображений, ретуши и дизайна."],
        zh: ["GIMP", "免费开源的光栅图像编辑器，适用于图像处理、修图与平面设计。"],
        ja: ["GIMP", "画像編集・レタッチ・グラフィックデザイン向けの無料オープンソースラスター画像エディタ。"],
        ko: ["GIMP", "이미지 편집, 리터칭, 그래픽 디자인을 위한 무료 오픈 소스 래스터 그래픽 편집기입니다."],
        hi: ["GIMP","उन्नत लेयर और सुधार टूल के साथ छवि संपादन व ग्राफ़िक डिज़ाइन के लिए ओपन-सोर्स प्रोग्राम।"],
        bn: ["GIMP","উন্নত লেয়ার ও সংশোধন টুলসহ ছবি সম্পাদনা ও গ্রাফিক ডিজাইনের ওপেন-সোর্স প্রোগ্রাম।"],
        tr: ["GIMP","Görüntü düzenleme, rötuş ve grafik tasarım için ücretsiz açık kaynaklı raster grafik düzenleyici."],
        id: ["GIMP","Editor grafis raster gratis dan sumber terbuka untuk manipulasi gambar, retouching foto, dan desain grafis."]
      },
      "obs-studio-33-0": {
        es: ["OBS Studio", "Software gratuito y de código abierto para grabación de pantalla, captura de vídeo y transmisión en directo."],
        fr: ["OBS Studio", "Logiciel gratuit et open source pour l’enregistrement d’écran, la capture vidéo et la diffusion en direct multisource."],
        de: ["OBS Studio", "Kostenlose Open-Source-Software für Bildschirmaufnahmen, Videoerfassung und Multi-Source-Livestreams."],
        it: ["OBS Studio", "Software gratuito e open source per registrazione dello schermo, cattura video e streaming live multi-sorgente."],
        pt: ["OBS Studio", "Software gratuito e de código aberto para gravação de ecrã, captura de vídeo e transmissão em direto."],
        ru: ["OBS Studio", "Бесплатная программа с открытым исходным кодом для записи экрана, захвата видео и прямых трансляций."],
        zh: ["OBS Studio", "免费开源的录屏、视频采集与多源直播软件。"],
        ja: ["OBS Studio", "画面録画・映像キャプチャ・マルチソースライブ配信向けの無料オープンソースソフト。"],
        ko: ["OBS Studio", "화면 녹화, 비디오 캡처 및 다중 소스 라이브 스트리밍을 위한 무료 오픈 소스 소프트웨어입니다."],
        hi: ["OBS Studio","कंप्यूटर पर वीडियो रिकॉर्डिंग और लाइव स्ट्रीमिंग के लिए ओपन-सोर्स सॉफ़्टवेयर।"],
        bn: ["OBS Studio","কম্পিউটারে ভিডিও রেকর্ডিং এবং সরাসরি স্ট্রিমিংয়ের জন্য ওপেন-সোর্স সফটওয়্যার।"],
        tr: ["OBS Studio","Ekran kaydı, video yakalama ve çok kaynaklı canlı yayın için ücretsiz açık kaynaklı yazılım."],
        id: ["OBS Studio","Perangkat lunak gratis dan sumber terbuka untuk perekaman layar, penangkapan video, dan siaran langsung multi-sumber."]
      },
      "keepassxc-2-8-0": {
        es: ["KeePassXC", "Gestor de contraseñas local y de código abierto que guarda credenciales en una base de datos cifrada."],
        fr: ["KeePassXC", "Gestionnaire de mots de passe hors ligne open source stockant les identifiants dans une base locale chiffrée."],
        de: ["KeePassXC", "Offline-fähiger Open-Source-Passwortmanager, der Zugangsdaten in einer verschlüsselten lokalen Datenbank speichert."],
        it: ["KeePassXC", "Gestore di password offline open source che memorizza le credenziali in un database locale crittografato."],
        pt: ["KeePassXC", "Gestor de palavras-passe local e de código aberto que guarda credenciais numa base de dados encriptada."],
        ru: ["KeePassXC", "Автономный менеджер паролей с открытым исходным кодом, хранящий учётные данные в зашифрованной локальной базе."],
        zh: ["KeePassXC", "离线优先的开源密码管理器，将凭据存储在加密的本地数据库中。"],
        ja: ["KeePassXC", "認証情報を暗号化されたローカルデータベースに保存するオフライン対応のオープンソースパスワード管理ツール。"],
        ko: ["KeePassXC", "자격 증명을 암호화된 로컬 데이터베이스에 저장하는 오프라인 우선 오픈 소스 비밀번호 관리자입니다."],
        hi: ["KeePassXC","एन्क्रिप्टेड स्थानीय डेटाबेस में पासवर्ड संग्रहित करने के लिए ओपन-सोर्स पासवर्ड मैनेजर।"],
        bn: ["KeePassXC","এনক্রিপ্টেড স্থানীয় ডেটাবেসে পাসওয়ার্ড সংরক্ষণের জন্য ওপেন-সোর্স পাসওয়ার্ড ম্যানেজার।"],
        tr: ["KeePassXC","Kimlik bilgilerini şifrelenmiş yerel bir veritabanında saklayan çevrimdışı açık kaynaklı parola yöneticisi."],
        id: ["KeePassXC","Pengelola kata sandi luring dan sumber terbuka yang menyimpan kredensial dalam basis data lokal terenkripsi."]
      },
      "audacity-4-0-2": {
        es: ["Audacity", "Grabador y editor de audio multipista gratuito y de código abierto."],
        fr: ["Audacity", "Enregistreur et éditeur audio multipiste gratuit et open source."],
        de: ["Audacity", "Kostenloser Open-Source-Mehrspur-Audiorekorder und -editor."],
        it: ["Audacity", "Registratore ed editor audio multitraccia gratuito e open source."],
        pt: ["Audacity", "Gravador e editor de áudio multipista gratuito e de código aberto."],
        ru: ["Audacity", "Бесплатный многодорожечный аудиорекордер и редактор с открытым исходным кодом."],
        zh: ["Audacity", "免费开源的多轨音频录制与编辑软件。"],
        ja: ["Audacity", "無料オープンソースのマルチトラック音声録音・編集ソフト。"],
        ko: ["Audacity", "무료 오픈 소스 멀티트랙 오디오 녹음 및 편집기입니다."],
        hi: ["Audacity","फ़िल्टर और अनेक फ़ॉर्मेट के समर्थन के साथ ऑडियो रिकॉर्डिंग व संपादन का ओपन-सोर्स टूल।"],
        bn: ["Audacity","ফিল্টার ও বহু ফরম্যাটের সমর্থনসহ অডিও রেকর্ডিং ও সম্পাদনার ওপেন-সোর্স টুল।"],
        tr: ["Audacity","Ücretsiz ve açık kaynaklı çok kanallı ses kayıt ve düzenleme aracı."],
        id: ["Audacity","Perekam dan editor audio multi-trek yang gratis dan sumber terbuka."]
      }
    },
    operatingSystems: {
      "windows-11-26h2": {
        es: ["Windows 11", "Versión 26H2 de Windows 11 según Microsoft; las fechas de fin de soporte varían según la edición."],
        fr: ["Windows 11", "Version 26H2 de Windows 11 répertoriée par Microsoft ; la fin de support varie selon l’édition."],
        de: ["Windows 11", "Windows 11 Version 26H2 laut Microsoft-Übersicht; Support-Enddaten variieren je nach Edition."],
        it: ["Windows 11", "Versione 26H2 di Windows 11 secondo Microsoft; la fine del supporto varia in base all’edizione."],
        pt: ["Windows 11", "Versão 26H2 do Windows 11 listada pela Microsoft; as datas de fim de suporte variam consoante a edição."],
        ru: ["Windows 11", "Версия Windows 11 26H2 по данным Microsoft; даты окончания поддержки зависят от редакции."],
        zh: ["Windows 11", "Microsoft 列出的 Windows 11 26H2 版本；支持结束日期因版本而异。"],
        ja: ["Windows 11", "Microsoft が掲載する Windows 11 26H2。サポート終了日はエディションによって異なります。"],
        ko: ["Windows 11", "Microsoft가 명시한 Windows 11 26H2 버전으로, 지원 종료일은 에디션에 따라 다릅니다."],
        hi: ["Windows 11","आधिकारिक रिलीज़ हेल्थ और जीवनचक्र विवरण के साथ Microsoft का डेस्कटॉप ऑपरेटिंग सिस्टम।"],
        bn: ["Windows 11","আনুষ্ঠানিক রিলিজ স্বাস্থ্য ও জীবনচক্রের বিবরণসহ Microsoft-এর ডেস্কটপ অপারেটিং সিস্টেম।"],
        tr: ["Windows 11","Microsoft tarafından listelenen Windows 11 26H2 sürümü; destek bitiş tarihleri sürüme göre değişir."],
        id: ["Windows 11","Windows 11 versi 26H2 sebagaimana tercantum di Microsoft; tanggal akhir dukungan berbeda menurut edisi Windows."]
      },
      "windows-11-25h2": {
        es: ["Windows 11", "Versión ampliamente disponible de Windows 11; Microsoft publica su compilación actual y fechas de soporte por edición."],
        fr: ["Windows 11", "Version largement disponible de Windows 11 ; Microsoft indique son build actuel et les dates de fin de support."],
        de: ["Windows 11", "Breit verfügbare Windows 11-Version; Microsoft nennt den aktuellen Build und Support-Enddaten je Edition."],
        it: ["Windows 11", "Versione ampiamente disponibile di Windows 11; Microsoft elenca build attuale e date di fine supporto per edizione."],
        pt: ["Windows 11", "Versão amplamente disponível do Windows 11; a Microsoft indica a compilação atual e o fim de suporte por edição."],
        ru: ["Windows 11", "Широко доступный выпуск Windows 11; Microsoft публикует текущую сборку и даты окончания поддержки по редакциям."],
        zh: ["Windows 11", "广泛可用的 Windows 11 版本；Microsoft 列出了当前内部版本及各版本的支持结束日期。"],
        ja: ["Windows 11", "広く提供されている Windows 11 リリース。現在のビルドとエディション別のサポート期限が公開されています。"],
        ko: ["Windows 11", "폭넓게 제공되는 Windows 11 릴리스로, 현재 빌드와 에디션별 지원 종료일이 안내됩니다."],
        hi: ["Windows 11","संस्करण के अनुसार भिन्न समर्थन अवधि वाली Microsoft की वार्षिक Windows 11 शाखा।"],
        bn: ["Windows 11","সংস্করণভেদে ভিন্ন সহায়তা সময়কালসহ Microsoft-এর বার্ষিক Windows 11 শাখা।"],
        tr: ["Windows 11","Yaygın olarak sunulan Windows 11 sürümü; Microsoft güncel derlemeyi ve sürüme göre destek tarihlerini yayınlar."],
        id: ["Windows 11","Rilis Windows 11 yang tersedia secara luas; Microsoft mencantumkan build saat ini dan tanggal akhir dukungan per edisi."]
      },
      "windows-11-26h1": {
        es: ["Windows 11", "Edición de Windows 11 orientada a una clase específica de equipos nuevos; no sustituye una actualización local desde 24H2 o 25H2."],
        fr: ["Windows 11", "Édition de Windows 11 destinée à une catégorie d’appareils neufs ; non traitée comme une mise à niveau standard depuis 24H2 ou 25H2."],
        de: ["Windows 11", "Windows 11-Version für eine bestimmte Klasse neuer Geräte; kein reguläres direktes Upgrade von 24H2 oder 25H2."],
        it: ["Windows 11", "Rilascio di Windows 11 destinato a una specifica classe di nuovi dispositivi; non è un aggiornamento diretto da 24H2 o 25H2."],
        pt: ["Windows 11", "Versão do Windows 11 destinada a uma classe de novos dispositivos; não funciona como atualização direta de 24H2 ou 25H2."],
        ru: ["Windows 11", "Выпуск Windows 11 для определённого класса новых устройств; не является обычным обновлением поверх 24H2 или 25H2."],
        zh: ["Windows 11", "面向特定新型设备的 Windows 11 版本，不作为现有 24H2 或 25H2 设备的常规原地升级。"],
        ja: ["Windows 11", "特定クラスの新規デバイス向け Windows 11 リリースで、既存の 24H2 / 25H2 からの通常更新対象ではありません。"],
        ko: ["Windows 11", "특정 신규 디바이스군 전용 Windows 11 릴리스로, 기존 24H2/25H2 기기의 일반 인플레이스 업데이트가 아닙니다."],
        hi: ["Windows 11","निर्दिष्ट हार्डवेयर और जीवनचक्र विवरण के साथ लक्षित Windows 11 रिलीज़।"],
        bn: ["Windows 11","নির্দিষ্ট হার্ডওয়্যার ও জীবনচক্র বিবরণসহ লক্ষ্যভিত্তিক Windows 11 সংস্করণ।"],
        tr: ["Windows 11","Belirli bir yeni cihaz sınıfına yönelik Windows 11 sürümü; 24H2 veya 25H2 üzerinden yerinde yükseltme yerine geçmez."],
        id: ["Windows 11","Rilis Windows 11 yang ditujukan untuk kelas perangkat baru; tidak diperlakukan sebagai pembaruan di tempat reguler dari 24H2 atau 25H2 pada perangkat lama."]
      },
      "ubuntu-26-10": {
        es: ["Ubuntu", "Versión intermedia de Ubuntu centrada en funciones recientes, con un periodo de soporte más corto que LTS."],
        fr: ["Ubuntu", "Version intermédiaire d’Ubuntu axée sur de nouvelles fonctionnalités, avec un support plus court que les versions LTS."],
        de: ["Ubuntu", "Zwischenversion von Ubuntu mit neueren Funktionen und kürzerer Supportdauer als LTS-Releases."],
        it: ["Ubuntu", "Rilascio intermedio di Ubuntu incentrato su nuove funzionalità, con supporto più breve rispetto alle versioni LTS."],
        pt: ["Ubuntu", "Versão intermédia do Ubuntu focada em novas funcionalidades, com um período de suporte mais curto do que as versões LTS."],
        ru: ["Ubuntu", "Промежуточный выпуск Ubuntu с новыми функциями и более коротким сроком поддержки, чем у версий LTS."],
        zh: ["Ubuntu", "专注于新功能的 Ubuntu 中期版本，支持周期比 LTS 版本更短。"],
        ja: ["Ubuntu", "新機能に焦点を当てた Ubuntu の中間リリース。サポート期間は LTS より短くなります。"],
        ko: ["Ubuntu", "최신 기능에 초점을 맞춘 Ubuntu 중간 릴리스로, LTS 버전보다 지원 기간이 짧습니다."],
        hi: ["Ubuntu","नवीनतम पैकेज और डेस्कटॉप अपडेट वाला अल्पकालिक Linux वितरण रिलीज़।"],
        bn: ["Ubuntu","সর্বশেষ প্যাকেজ ও ডেস্কটপ হালনাগাদসহ স্বল্পমেয়াদি Linux বিতরণ সংস্করণ।"],
        tr: ["Ubuntu","Güncel özelliklere odaklanan ve LTS sürümlerine göre daha kısa destek süresine sahip ara Ubuntu sürümü."],
        id: ["Ubuntu","Rilis sementara Ubuntu yang berfokus pada fitur baru, dengan masa dukungan lebih singkat dibandingkan rilis LTS."]
      },
      "ubuntu-26-04-1-lts": {
        es: ["Ubuntu LTS", "Actualización de mantenimiento de Ubuntu 26.04 LTS, con un periodo de soporte estándar más prolongado."],
        fr: ["Ubuntu LTS", "Mise à jour intermédiaire d’Ubuntu 26.04 LTS offrant une période de support standard plus longue."],
        de: ["Ubuntu LTS", "Point-Release von Ubuntu 26.04 LTS mit längerer regulärer Supportdauer als Zwischenversionen."],
        it: ["Ubuntu LTS", "Rilascio di manutenzione di Ubuntu 26.04 LTS, con un periodo di supporto standard più lungo."],
        pt: ["Ubuntu LTS", "Versão de manutenção do Ubuntu 26.04 LTS, com um período de suporte padrão mais longo."],
        ru: ["Ubuntu LTS", "Точечный выпуск Ubuntu 26.04 LTS с увеличенным сроком стандартной поддержки."],
        zh: ["Ubuntu LTS", "Ubuntu 26.04 LTS 的小版本更新，提供比中期版本更长的标准支持周期。"],
        ja: ["Ubuntu LTS", "中間リリースよりも長い標準サポート期間を持つ Ubuntu 26.04 LTS のポイントリリース。"],
        ko: ["Ubuntu LTS", "중간 릴리스보다 긴 기본 지원 기간을 제공하는 Ubuntu 26.04 LTS 포인트 릴리스입니다."],
        hi: ["Ubuntu LTS","विस्तारित सुरक्षा और रखरखाव अपडेट वाली दीर्घकालिक समर्थन Linux शाखा।"],
        bn: ["Ubuntu LTS","সম্প্রসারিত নিরাপত্তা ও রক্ষণাবেক্ষণ হালনাগাদসহ দীর্ঘমেয়াদি সমর্থন Linux শাখা।"],
        tr: ["Ubuntu LTS","Daha uzun standart destek süresi sunan Ubuntu 26.04 LTS bakım güncellemesi."],
        id: ["Ubuntu LTS","Rilis poin dari Ubuntu 26.04 LTS dengan periode dukungan standar yang lebih panjang daripada rilis sementara."]
      },
      "macos-27-golden-gate": {
        es: ["macOS", "Referencia histórica de macOS Golden Gate 27.2.1 (noviembre de 2026), sustituida por 27.3. Requiere Mac con Apple Silicon."],
        fr: ["macOS", "Instantané historique de macOS Golden Gate 27.2.1 (novembre 2026), remplacé par 27.3. Requiert un Mac Apple Silicon."],
        de: ["macOS", "Historischer Stand von macOS Golden Gate 27.2.1 (November 2026), abgelöst durch 27.3. Erfordert Apple Silicon Mac."],
        it: ["macOS", "Istantanea storica di macOS Golden Gate 27.2.1 (novembre 2026), sostituita da 27.3. Richiede un Mac Apple Silicon."],
        pt: ["macOS", "Registo histórico do macOS Golden Gate 27.2.1 (novembro de 2026), substituído por 27.3. Requer Mac com Apple Silicon."],
        ru: ["macOS", "Архивный снимок macOS Golden Gate 27.2.1 (ноябрь 2026), заменённый версией 27.3. Требуется Mac с Apple Silicon."],
        zh: ["macOS", "macOS Golden Gate 27.2.1（2026 年 11 月）历史快照，已由 27.3 取代，需配备 Apple 芯片的 Mac。"],
        ja: ["macOS", "macOS Golden Gate 27.2.1（2026年11月）の履歴情報。27.3 へ移行済みで Apple シリコン搭載 Mac が必要です。"],
        ko: ["macOS", "macOS Golden Gate 27.2.1(2026년 11월) 기록이며 27.3으로 대체되었습니다. Apple Silicon Mac이 필요합니다."],
        hi: ["macOS","समर्थित Mac कंप्यूटरों और संगत Apple चिप्स के लिए डेस्कटॉप ऑपरेटिंग सिस्टम।"],
        bn: ["macOS","সমর্থিত Mac কম্পিউটার এবং সামঞ্জস্যপূর্ণ Apple চিপের জন্য ডেস্কটপ অপারেটিং সিস্টেম।"],
        tr: ["macOS","27.3 ile değiştirilen macOS Golden Gate 27.2.1 (Kasım 2026) geçmiş kaydı. Apple Silicon Mac gerektirir."],
        id: ["macOS","Cuplikan historis macOS Golden Gate 27.2.1 yang dirilis pada 9 November 2026; digantikan oleh versi 27.3 pada 14 Desember 2026. Kompatibel dengan Mac Apple silicon."]
      }
    },
    drivers: {
      "epson-l3250-printer-driver-38005": {
        es: ["Epson L3250 — Controlador de impresora", "Controlador de impresión para Epson L3250 con detalles de versión y compatibilidad en Epson Download Center."],
        fr: ["Epson L3250 — Pilote d’imprimante", "Pilote d’impression pour Epson L3250 avec version et compatibilité listées sur Epson Download Center."],
        de: ["Epson L3250 — Druckertreiber", "Druckertreiber für den Epson L3250 mit Versions- und Kompatibilitätsangaben im Epson Download Center."],
        it: ["Epson L3250 — Driver stampante", "Driver di stampa per Epson L3250 con dettagli di versione e compatibilità in Epson Download Center."],
        pt: ["Epson L3250 — Controlador de impressora", "Controlador de impressão para Epson L3250 com versão e compatibilidade no Epson Download Center."],
        ru: ["Epson L3250 — Драйвер принтера", "Драйвер печати для Epson L3250 с данными о версии и совместимости в центре загрузок Epson."],
        zh: ["Epson L3250 — 打印机驱动", "Epson L3250 打印驱动程序，版本与兼容性信息以 Epson 下载中心为准。"],
        ja: ["Epson L3250 — プリンタドライバ", "Epson ダウンロードセンターに掲載された Epson L3250 用印刷ドライバ。"],
        ko: ["Epson L3250 — 프린터 드라이버", "Epson 다운로드 센터에 버전 및 호환성이 안내된 Epson L3250용 인쇄 드라이버입니다."],
        hi: ["Epson L3250 — प्रिंटर ड्राइवर","EcoTank L3250 प्रिंटर के लिए आधिकारिक Epson प्रिंट ड्राइवर पैकेज।"],
        bn: ["Epson L3250 — প্রিন্টার ড্রাইভার","EcoTank L3250 প্রিন্টারের জন্য আনুষ্ঠানিক Epson প্রিন্ট ড্রাইভার প্যাকেজ।"],
        tr: ["Epson L3250 — Yazıcı sürücüsü","Epson Download Center'da sürüm ve uyumluluk bilgileri bulunan Epson L3250 yazdırma sürücüsü."],
        id: ["Epson L3250 — Driver Printer","Driver cetak untuk Epson L3250 beserta rincian versi dan kompatibilitas yang tercantum di Pusat Unduhan Epson."]
      },
      "epson-l3250-combo-installer-5": {
        es: ["Epson L3250 — Paquete combinado", "Instalador combinado de controladores y utilidades para Epson L3250 configurado para Windows 11 x64."],
        fr: ["Epson L3250 — Pilotes et utilitaires", "Installateur combiné de pilotes et utilitaires Epson L3250 configuré pour Windows 11 x64."],
        de: ["Epson L3250 — Treiber- & Dienstprogrammpaket", "Kombinierter Installer für Epson L3250-Treiber und Dienstprogramme für Windows 11 x64."],
        it: ["Epson L3250 — Driver e utilità", "Programma di installazione combinato per driver e utilità Epson L3250 per Windows 11 x64."],
        pt: ["Epson L3250 — Controladores e utilitários", "Instalador combinado de controladores e utilitários Epson L3250 para Windows 11 x64."],
        ru: ["Epson L3250 — Комплексный установщик", "Комбинированный пакет драйверов и утилит Epson L3250 для Windows 11 x64."],
        zh: ["Epson L3250 — 驱动与工具组合包", "适用于 Windows 11 x64 的 Epson L3250 驱动与实用工具组合安装程序。"],
        ja: ["Epson L3250 — ドライバ＆ユーティリティ統合版", "Windows 11 x64 向けの Epson L3250 ドライバ・ユーティリティ統合インストーラー。"],
        ko: ["Epson L3250 — 드라이버 및 유틸리티 통합 패키지", "Windows 11 x64용 Epson L3250 드라이버 및 유틸리티 통합 설치 파일입니다."],
        hi: ["Epson L3250 — कॉम्बो इंस्टॉलर","EcoTank L3250 प्रिंटर और स्कैनर के लिए Epson का संयुक्त सेटअप पैकेज।"],
        bn: ["Epson L3250 — কম্বো ইনস্টলার","EcoTank L3250 প্রিন্টার ও স্ক্যানারের জন্য Epson-এর সমন্বিত সেটআপ প্যাকেজ।"],
        tr: ["Epson L3250 — Birleşik kurulum paketi","Windows 11 x64 için yapılandırılmış Epson L3250 birleşik sürücü ve yardımcı program yükleyicisi."],
        id: ["Epson L3250 — Paket Driver & Utilitas","Penginstal gabungan untuk driver dan utilitas Epson L3250, tercantum di halaman unduhan untuk Windows 11 x64."]
      },
      "epson-l3250-universal-print-driver-212300": {
        es: ["Epson — Controlador universal de impresión", "Controlador universal publicado en la página de Epson L3250 Series; revisa los modelos compatibles."],
        fr: ["Epson — Pilote d’impression universel", "Pilote universel listé dans le centre Epson L3250 Series ; vérifiez les appareils pris en charge."],
        de: ["Epson — Universeller Druckertreiber", "Universeller Druckertreiber im Epson L3250-Downloadbereich; bitte unterstützte Modelle prüfen."],
        it: ["Epson — Driver di stampa universale", "Driver universale elencato nella pagina Epson L3250 Series; verifica l’elenco dei modelli supportati."],
        pt: ["Epson — Controlador universal de impressão", "Controlador universal listado no centro Epson L3250 Series; reveja os dispositivos suportados."],
        ru: ["Epson — Универсальный драйвер печати", "Универсальный драйвер в центре загрузок Epson L3250 Series; проверьте список совместимых устройств."],
        zh: ["Epson — 通用打印驱动", "Epson L3250 系列下载中心提供的通用打印驱动，使用前请核对支持型号。"],
        ja: ["Epson — ユニバーサルプリンタドライバ", "Epson L3250 シリーズのダウンロードセンターに掲載された汎用ドライバ。"],
        ko: ["Epson — 범용 인쇄 드라이버", "Epson L3250 시리즈 다운로드 센터에 등록된 범용 인쇄 드라이버입니다."],
        hi: ["Epson — यूनिवर्सल प्रिंट ड्राइवर","Windows वातावरण में अनेक संगत मॉडलों के लिए Epson का यूनिवर्सल प्रिंट ड्राइवर।"],
        bn: ["Epson — ইউনিভার্সাল প্রিন্ট ড্রাইভার","Windows পরিবেশে বহু সামঞ্জস্যপূর্ণ মডেলের জন্য Epson-এর সর্বজনীন প্রিন্ট ড্রাইভার।"],
        tr: ["Epson — Evrensel yazıcı sürücüsü","Epson L3250 Series sayfasında yayınlanan evrensel yazıcı sürücüsü; uyumlu modelleri kontrol edin."],
        id: ["Epson — Driver Cetak Universal","Driver cetak universal yang tercantum di pusat unduhan Epson Seri L3250; periksa daftar perangkat yang didukung sebelum menggunakannya."]
      },
      "hp-laserjet-4103fdw-driver-selector": {
        es: ["HP LaserJet Pro MFP 4103fdw — Selector oficial", "La página oficial de HP solicita elegir el sistema operativo y su versión para mostrar los paquetes disponibles."],
        fr: ["HP LaserJet Pro MFP 4103fdw — Sélecteur officiel", "La page officielle HP demande de choisir le système et la version avant d’afficher les pilotes."],
        de: ["HP LaserJet Pro MFP 4103fdw — Offizielle Auswahl", "Auf der offiziellen HP-Supportseite müssen Betriebssystem und Version vor dem Download gewählt werden."],
        it: ["HP LaserJet Pro MFP 4103fdw — Selettore ufficiale", "La pagina ufficiale HP richiede di selezionare sistema operativo e versione prima di mostrare i pacchetti."],
        pt: ["HP LaserJet Pro MFP 4103fdw — Seletor oficial", "A página oficial da HP solicita a seleção do sistema operativo e da versão antes de listar os pacotes."],
        ru: ["HP LaserJet Pro MFP 4103fdw — Официальный выбор драйвера", "На официальной странице поддержки HP нужно выбрать ОС и её версию для получения списка пакетов."],
        zh: ["HP LaserJet Pro MFP 4103fdw — 官方驱动选择器", "HP 官方支持页面要求先选择操作系统及版本，再显示可用安装包。"],
        ja: ["HP LaserJet Pro MFP 4103fdw — 公式ドライバ選択", "HP 公式サポートページで OS とバージョンを選択してパッケージを表示します。"],
        ko: ["HP LaserJet Pro MFP 4103fdw — 공식 드라이버 선택기", "HP 공식 지원 페이지에서 운영체제와 버전을 선택하면 설치 패키지가 표시됩니다."],
        hi: ["HP LaserJet Pro MFP 4103fdw — आधिकारिक चयनकर्ता","मॉडल और ऑपरेटिंग सिस्टम के अनुसार ड्राइवर चुनने के लिए आधिकारिक HP समर्थन पृष्ठ।"],
        bn: ["HP LaserJet Pro MFP 4103fdw — আনুষ্ঠানিক নির্বাচক","মডেল ও অপারেটিং সিস্টেম অনুযায়ী ড্রাইভার বেছে নেওয়ার আনুষ্ঠানিক HP সহায়তা পৃষ্ঠা।"],
        tr: ["HP LaserJet Pro MFP 4103fdw — Resmî seçici","Resmî HP destek sayfası, mevcut paketleri göstermek için işletim sistemi ve sürüm seçilmesini ister."],
        id: ["HP LaserJet Pro MFP 4103fdw — Pemilih Driver Resmi","Halaman dukungan resmi printer meminta Anda memilih sistem operasi dan versinya sebelum menampilkan paket yang tersedia."]
      },
      "nvidia-geforce-driver-selector": {
        es: ["NVIDIA — Controladores GeForce y Studio", "Selector oficial de NVIDIA por tipo de producto, serie, modelo y sistema operativo."],
        fr: ["NVIDIA — Pilotes GeForce et Studio", "Sélecteur officiel NVIDIA par type de produit, série, modèle et système d’exploitation."],
        de: ["NVIDIA — GeForce- & Studio-Treiber", "Offizieller NVIDIA-Treiberfinder nach Produkttyp, Serie, Modell und Betriebssystem."],
        it: ["NVIDIA — Driver GeForce e Studio", "Selettore ufficiale NVIDIA per tipo di prodotto, serie, modello e sistema operativo."],
        pt: ["NVIDIA — Controladores GeForce e Studio", "Seletor oficial da NVIDIA por tipo de produto, série, modelo e sistema operativo."],
        ru: ["NVIDIA — Драйверы GeForce и Studio", "Официальный подбор драйверов NVIDIA по типу продукта, серии, модели и ОС."],
        zh: ["NVIDIA — GeForce 与 Studio 驱动", "NVIDIA 官方驱动选择器，支持按产品类型、系列、型号和操作系统筛选。"],
        ja: ["NVIDIA — GeForce・Studio ドライバ", "製品タイプ・シリーズ・モデル・OS で絞り込める NVIDIA 公式ドライバ検索。"],
        ko: ["NVIDIA — GeForce 및 Studio 드라이버", "제품 유형, 시리즈, 모델 및 운영체제별로 찾을 수 있는 NVIDIA 공식 드라이버 선택기입니다."],
        hi: ["NVIDIA — GeForce और Studio ड्राइवर","GPU श्रृंखला और ऑपरेटिंग सिस्टम के अनुसार ड्राइवर चुनने का आधिकारिक NVIDIA पृष्ठ।"],
        bn: ["NVIDIA — GeForce ও Studio ড্রাইভার","GPU সিরিজ ও অপারেটিং সিস্টেম অনুযায়ী ড্রাইভার বেছে নেওয়ার আনুষ্ঠানিক NVIDIA পৃষ্ঠা।"],
        tr: ["NVIDIA — GeForce ve Studio sürücüleri","Ürün türü, seri, model ve işletim sistemine göre resmî NVIDIA sürücü seçicisi."],
        id: ["NVIDIA — Driver GeForce & Studio","Pemilih driver resmi NVIDIA dengan pilihan jenis produk, seri, model, dan sistem operasi."]
      },
      "nvidia-geforce-game-ready-62147": {
        es: ["NVIDIA GeForce Game Ready Driver 621.47", "Versión WHQL publicada para Windows 10 de 64 bits y Windows 11; consulta la lista de GPU compatibles."],
        fr: ["NVIDIA GeForce Game Ready Driver 621.47", "Version WHQL publiée pour Windows 10 64 bits et Windows 11 ; consultez les GPU compatibles."],
        de: ["NVIDIA GeForce Game Ready Driver 621.47", "WHQL-Version für Windows 10 (64-Bit) und Windows 11; bitte unterstützte Produkte auf der Release-Seite prüfen."],
        it: ["NVIDIA GeForce Game Ready Driver 621.47", "Rilascio WHQL per Windows 10 a 64 bit e Windows 11; verifica le GPU supportate."],
        pt: ["NVIDIA GeForce Game Ready Driver 621.47", "Versão WHQL para Windows 10 de 64 bits e Windows 11; reveja os produtos compatíveis."],
        ru: ["NVIDIA GeForce Game Ready Driver 621.47", "Выпуск WHQL для Windows 10 (64-бит) и Windows 11; проверьте список поддерживаемых GPU."],
        zh: ["NVIDIA GeForce Game Ready Driver 621.47", "面向 Windows 10 64 位与 Windows 11 的 WHQL 版本，请参阅发布页的支持产品列表。"],
        ja: ["NVIDIA GeForce Game Ready Driver 621.47", "Windows 10 64 ビットおよび Windows 11 向け WHQL リリース。対応製品一覧をご確認ください。"],
        ko: ["NVIDIA GeForce Game Ready Driver 621.47", "Windows 10 64비트 및 Windows 11용 WHQL 릴리스로, 지원 제품 목록을 확인하세요."],
        hi: ["NVIDIA GeForce Game Ready Driver 621.47","समर्थित ग्राफ़िक्स कार्डों के लिए नवीनतम गेमिंग और स्थिरता सुधार वाला Game Ready ड्राइवर।"],
        bn: ["NVIDIA GeForce Game Ready Driver 621.47","সমর্থিত গ্রাফিক্স কার্ডের জন্য সর্বশেষ গেমিং ও স্থিতিশীলতা উন্নতিসহ Game Ready ড্রাইভার।"],
        tr: ["NVIDIA GeForce Game Ready Driver 621.47","Windows 10 64-bit ve Windows 11 için yayınlanan WHQL sürümü; uyumlu GPU listesini inceleyin."],
        id: ["Driver NVIDIA GeForce Game Ready 621.47","Rilis WHQL GeForce Game Ready tertanggal 1 Desember 2026 untuk Windows 10 64-bit dan Windows 11; periksa daftar produk yang didukung di halaman rilis NVIDIA."]
      },
      "intel-driver-support-assistant": {
        es: ["Intel Driver & Support Assistant", "Utilidad de Intel que detecta componentes compatibles y muestra actualizaciones de controladores y software."],
        fr: ["Intel Driver & Support Assistant", "Utilitaire Intel détectant les composants compatibles et proposant les mises à jour de pilotes."],
        de: ["Intel Driver & Support Assistant", "Intel-Tool zur Erkennung unterstützter Intel-Komponenten sowie passender Treiber- und Software-Updates."],
        it: ["Intel Driver & Support Assistant", "Utility Intel che rileva i componenti supportati ed elenca gli aggiornamenti driver e software."],
        pt: ["Intel Driver & Support Assistant", "Utilitário da Intel que deteta componentes suportados e indica atualizações de controladores."],
        ru: ["Intel Driver & Support Assistant", "Утилита Intel для определения поддерживаемых компонентов и поиска обновлений драйверов и ПО."],
        zh: ["Intel Driver & Support Assistant", "Intel 官方工具，可检测受支持的 Intel 组件并列出匹配的驱动和软件更新。"],
        ja: ["Intel Driver & Support Assistant", "対応する Intel コンポーネントを検出し、ドライバとソフトの更新を一覧表示するツール。"],
        ko: ["Intel Driver & Support Assistant", "지원되는 Intel 구성 요소를 감지해 일치하는 드라이버 및 소프트웨어 업데이트를 안내하는 도구입니다."],
        hi: ["Intel Driver & Support Assistant","Intel हार्डवेयर ड्राइवरों की पहचान और अद्यतन के लिए आधिकारिक Intel उपयोगिता।"],
        bn: ["Intel Driver & Support Assistant","Intel হার্ডওয়্যার ড্রাইভার শনাক্ত ও হালনাগাদ করার আনুষ্ঠানিক Intel ইউটিলিটি।"],
        tr: ["Intel Driver & Support Assistant","Uyumlu bileşenleri algılayan ve sürücü ile yazılım güncellemelerini gösteren Intel aracı."],
        id: ["Intel Driver & Support Assistant","Utilitas Intel untuk mendeteksi komponen Intel yang didukung dan menampilkan pembaruan driver serta perangkat lunak yang sesuai."]
      },
      "amd-driver-selector": {
        es: ["AMD — Controladores y soporte", "Portal oficial de AMD para controladores de gráficos, procesadores, chipsets y productos compatibles."],
        fr: ["AMD — Pilotes et support", "Portail officiel AMD pour les pilotes graphiques, processeurs, chipsets et produits pris en charge."],
        de: ["AMD — Treiber & Support", "Offizielles AMD-Portal für Grafik-, Prozessor-, Chipsatz- und Produkttreiber."],
        it: ["AMD — Driver e supporto", "Portale ufficiale AMD per driver grafici, processori, chipset e prodotti supportati."],
        pt: ["AMD — Controladores e suporte", "Portal oficial da AMD para controladores gráficos, de processadores, chipsets e produtos suportados."],
        ru: ["AMD — Драйверы и поддержка", "Официальный портал AMD для драйверов видеокарт, процессоров, чипсетов и поддерживаемых продуктов."],
        zh: ["AMD — 驱动与支持", "AMD 官方门户，提供显卡、处理器、芯片组及受支持产品的驱动程序。"],
        ja: ["AMD — ドライバとサポート", "グラフィックス・プロセッサ・チップセット向け AMD 公式ドライバポータル。"],
        ko: ["AMD — 드라이버 및 지원", "그래픽, 프로세서, 칩셋 및 지원 제품 드라이버를 제공하는 AMD 공식 포털입니다."],
        hi: ["AMD — ड्राइवर और सहायता","Radeon और Ryzen के लिए आधिकारिक AMD ड्राइवर और चिपसेट चयन पृष्ठ।"],
        bn: ["AMD — ড্রাইভার ও সহায়তা","Radeon এবং Ryzen-এর জন্য আনুষ্ঠানিক AMD ড্রাইভার ও চিপসেট নির্বাচন পৃষ্ঠা।"],
        tr: ["AMD — Sürücüler ve destek","Grafik kartları, işlemciler, yonga setleri ve uyumlu ürünler için resmî AMD sürücü portalı."],
        id: ["AMD — Driver & Dukungan","Portal resmi AMD untuk driver grafis, prosesor, chipset, dan produk yang didukung."]
      },
      "amd-ryzen-5-9600x-adrenalin-26-11-2": {
        es: ["AMD Ryzen 5 9600X — Adrenalin 26.11.2", "AMD Software: Adrenalin Edition 26.11.2 WHQL recomendado para configuraciones Radeon compatibles."],
        fr: ["AMD Ryzen 5 9600X — Adrenalin 26.11.2", "AMD Software : Adrenalin Edition 26.11.2 WHQL recommandé pour les configurations Radeon compatibles."],
        de: ["AMD Ryzen 5 9600X — Adrenalin 26.11.2", "AMD Software: Adrenalin Edition 26.11.2 WHQL empfohlen für unterstützte Radeon-Konfigurationen."],
        it: ["AMD Ryzen 5 9600X — Adrenalin 26.11.2", "AMD Software: Adrenalin Edition 26.11.2 WHQL consigliato per configurazioni Radeon compatibili."],
        pt: ["AMD Ryzen 5 9600X — Adrenalin 26.11.2", "AMD Software: Adrenalin Edition 26.11.2 WHQL recomendado para configurações Radeon suportadas."],
        ru: ["AMD Ryzen 5 9600X — Adrenalin 26.11.2", "Рекомендуемый выпуск AMD Software: Adrenalin Edition 26.11.2 WHQL для поддерживаемых графических систем Radeon."],
        zh: ["AMD Ryzen 5 9600X — Adrenalin 26.11.2", "Ryzen 5 9600X 支持页面列出的 WHQL 推荐版本 Adrenalin Edition 26.11.2。"],
        ja: ["AMD Ryzen 5 9600X — Adrenalin 26.11.2", "Ryzen 5 9600X 対応 Radeon 環境向けの WHQL 推奨版 Adrenalin Edition 26.11.2。"],
        ko: ["AMD Ryzen 5 9600X — Adrenalin 26.11.2", "지원되는 Radeon 구성용으로 안내된 WHQL 권장 버전 Adrenalin Edition 26.11.2입니다."],
        hi: ["AMD Ryzen 5 9600X — Adrenalin 26.11.2","Ryzen 5 9600X प्रोसेसर और एकीकृत ग्राफ़िक्स के लिए आधिकारिक AMD Adrenalin पैकेज।"],
        bn: ["AMD Ryzen 5 9600X — Adrenalin 26.11.2","Ryzen 5 9600X প্রসেসর ও সমন্বিত গ্রাফিক্সের জন্য আনুষ্ঠানিক AMD Adrenalin প্যাকেজ।"],
        tr: ["AMD Ryzen 5 9600X — Adrenalin 26.11.2","Uyumlu Radeon yapılandırmaları için önerilen AMD Software: Adrenalin Edition 26.11.2 WHQL sürümü."],
        id: ["AMD Ryzen 5 9600X — Adrenalin 26.11.2","AMD Software: Adrenalin Edition 26.11.2 WHQL Recommended yang tercantum di halaman dukungan Ryzen 5 9600X untuk konfigurasi grafis Radeon yang didukung."]
      },
      "samsung-990-pro-nvme-firmware-selector": {
        es: ["Samsung 990 PRO NVMe SSD — Magician y firmware", "Portal oficial de Samsung para el software Magician y actualizaciones de firmware."],
        fr: ["Samsung 990 PRO NVMe SSD — Magician et firmware", "Portail officiel Samsung pour le logiciel Magician et les mises à jour de firmware."],
        de: ["Samsung 990 PRO NVMe SSD — Magician & Firmware", "Offizielles Samsung-Portal für Magician-Software und Firmware-Updates der 990 PRO NVMe SSD."],
        it: ["Samsung 990 PRO NVMe SSD — Magician e firmware", "Portale ufficiale Samsung per il software Magician e gli aggiornamenti firmware."],
        pt: ["Samsung 990 PRO NVMe SSD — Magician e firmware", "Portal oficial da Samsung para o software Magician e atualizações de firmware."],
        ru: ["Samsung 990 PRO NVMe SSD — Magician и прошивка", "Официальный портал Samsung для утилиты Magician и обновлений прошивки 990 PRO NVMe SSD."],
        zh: ["Samsung 990 PRO NVMe SSD — Magician 与固件", "Samsung 官方门户，提供 990 PRO NVMe SSD 的 Magician 软件与固件更新。"],
        ja: ["Samsung 990 PRO NVMe SSD — Magician とファームウェア", "Samsung 990 PRO NVMe SSD 用 Magician ソフトおよびファームウェア更新の公式ポータル。"],
        ko: ["Samsung 990 PRO NVMe SSD — Magician 및 펌웨어", "Samsung 990 PRO NVMe SSD용 Magician 소프트웨어와 펌웨어 업데이트 공식 포털입니다."],
        hi: ["Samsung 990 PRO NVMe SSD — Magician और फ़र्मवेयर","990 PRO के फ़र्मवेयर और ड्राइव प्रबंधन हेतु आधिकारिक Samsung Magician समर्थन पृष्ठ।"],
        bn: ["Samsung 990 PRO NVMe SSD — Magician ও ফার্মওয়্যার","990 PRO-এর ফার্মওয়্যার ও ড্রাইভ ব্যবস্থাপনার আনুষ্ঠানিক Samsung Magician সহায়তা পৃষ্ঠা।"],
        tr: ["Samsung 990 PRO NVMe SSD — Magician ve bellenim","Magician yazılımı ve bellenim güncellemeleri için resmî Samsung portalı."],
        id: ["Samsung 990 PRO NVMe SSD — Magician & Firmware","Portal resmi Samsung untuk perangkat lunak Magician dan pembaruan firmware SSD Samsung 990 PRO NVMe."]
      },
      "dell-xps-13-9345-bios-drivers-selector": {
        es: ["Dell XPS 13 9345 — BIOS y controladores OEM", "Selector oficial de Dell para firmware BIOS/UEFI y controladores del portátil ARM64 XPS 13 9345."],
        fr: ["Dell XPS 13 9345 — BIOS et pilotes OEM", "Sélecteur officiel Dell pour le firmware BIOS/UEFI et les pilotes du PC portable ARM64 XPS 13 9345."],
        de: ["Dell XPS 13 9345 — BIOS & OEM-Treiber", "Offizielle Dell-Auswahl für BIOS/UEFI-Firmware und OEM-Treiber des ARM64-Notebooks XPS 13 9345."],
        it: ["Dell XPS 13 9345 — BIOS e driver OEM", "Selettore ufficiale Dell per firmware BIOS/UEFI e driver OEM del laptop ARM64 XPS 13 9345."],
        pt: ["Dell XPS 13 9345 — BIOS e controladores OEM", "Seletor oficial da Dell para firmware BIOS/UEFI e controladores OEM do portátil ARM64 XPS 13 9345."],
        ru: ["Dell XPS 13 9345 — BIOS и драйверы OEM", "Официальный раздел Dell для прошивки BIOS/UEFI и OEM-драйверов ноутбука XPS 13 9345 (ARM64)."],
        zh: ["Dell XPS 13 9345 — BIOS 与 OEM 驱动", "Dell 官方门户，提供 ARM64 笔记本 XPS 13 9345 的 BIOS/UEFI 固件与 OEM 驱动。"],
        ja: ["Dell XPS 13 9345 — BIOS・OEM ドライバ", "ARM64 搭載 XPS 13 9345 向け BIOS/UEFI ファームウェアと OEM ドライバの公式ページ。"],
        ko: ["Dell XPS 13 9345 — BIOS 및 OEM 드라이버", "ARM64 기반 XPS 13 9345 노트북용 BIOS/UEFI 펌웨어 및 OEM 드라이버 공식 선택기입니다."],
        hi: ["Dell XPS 13 9345 — BIOS और OEM ड्राइवर","XPS 13 9345 के लिए BIOS, फ़र्मवेयर और ड्राइवर प्रदान करने वाला आधिकारिक Dell पृष्ठ।"],
        bn: ["Dell XPS 13 9345 — BIOS ও OEM ড্রাইভার","XPS 13 9345-এর জন্য BIOS, ফার্মওয়্যার ও ড্রাইভার সরবরাহকারী আনুষ্ঠানিক Dell পৃষ্ঠা।"],
        tr: ["Dell XPS 13 9345 — BIOS ve OEM sürücüleri","ARM64 XPS 13 9345 dizüstü bilgisayar için BIOS/UEFI bellenimi ve sürücüleri sunan resmî Dell seçicisi."],
        id: ["Dell XPS 13 9345 — BIOS & Driver OEM","Pemilih resmi Dell untuk firmware BIOS/UEFI dan driver OEM bagi laptop XPS 13 9345 berbasis ARM64."]
      },
      "lenovo-thinkpad-x1-carbon-gen12-bios-drivers-selector": {
        es: ["Lenovo ThinkPad X1 Carbon Gen 12 — BIOS y controladores", "Selector oficial de Lenovo para firmware BIOS/UEFI y controladores de chipset, gráficos y plataforma."],
        fr: ["Lenovo ThinkPad X1 Carbon Gen 12 — BIOS et pilotes", "Sélecteur officiel Lenovo pour le firmware BIOS/UEFI et les pilotes chipset, graphiques et plateforme."],
        de: ["Lenovo ThinkPad X1 Carbon Gen 12 — BIOS & Treiber", "Offizielle Lenovo-Auswahl für BIOS/UEFI-Firmware sowie Chipsatz-, Grafik- und Plattformtreiber."],
        it: ["Lenovo ThinkPad X1 Carbon Gen 12 — BIOS e driver", "Selettore ufficiale Lenovo per firmware BIOS/UEFI e driver chipset, grafici e piattaforma."],
        pt: ["Lenovo ThinkPad X1 Carbon Gen 12 — BIOS e controladores", "Seletor oficial da Lenovo para firmware BIOS/UEFI e controladores de chipset, gráficos e plataforma."],
        ru: ["Lenovo ThinkPad X1 Carbon Gen 12 — BIOS и драйверы", "Официальный раздел Lenovo для прошивки BIOS/UEFI и драйверов чипсета, графики и платформы."],
        zh: ["Lenovo ThinkPad X1 Carbon Gen 12 — BIOS 与驱动", "Lenovo 官方选择器，提供 ThinkPad X1 Carbon Gen 12 的 BIOS/UEFI 固件与平台驱动。"],
        ja: ["Lenovo ThinkPad X1 Carbon Gen 12 — BIOS・ドライバ", "ThinkPad X1 Carbon Gen 12 用 BIOS/UEFI・チップセット・グラフィックスドライバの公式選択ページ。"],
        ko: ["Lenovo ThinkPad X1 Carbon Gen 12 — BIOS 및 드라이버", "ThinkPad X1 Carbon Gen 12용 BIOS/UEFI 펌웨어와 칩셋·그래픽·플랫폼 드라이버 공식 선택기입니다."],
        hi: ["Lenovo ThinkPad X1 Carbon Gen 12 — BIOS और ड्राइवर","ThinkPad X1 Carbon Gen 12 के BIOS, चिपसेट और ड्राइवरों का आधिकारिक Lenovo पोर्टल।"],
        bn: ["Lenovo ThinkPad X1 Carbon Gen 12 — BIOS ও ড্রাইভার","ThinkPad X1 Carbon Gen 12-এর BIOS, চিপসেট ও ড্রাইভারের আনুষ্ঠানিক Lenovo পোর্টাল।"],
        tr: ["Lenovo ThinkPad X1 Carbon Gen 12 — BIOS ve sürücüler","BIOS/UEFI bellenimi, yonga seti, grafik ve platform sürücüleri için resmî Lenovo seçicisi."],
        id: ["Lenovo ThinkPad X1 Carbon Gen 12 — BIOS & Driver OEM","Pemilih resmi Lenovo untuk firmware BIOS/UEFI serta driver chipset, grafis, dan platform OEM bagi ThinkPad X1 Carbon Gen 12."]
      },
      "asus-rt-ax88u-pro-firmware-selector": {
        es: ["ASUS RT-AX88U Pro — Firmware del router", "Página oficial de soporte de ASUS para actualizaciones de seguridad y funciones del router Wi-Fi 6."],
        fr: ["ASUS RT-AX88U Pro — Firmware du routeur", "Page officielle ASUS pour les mises à jour de sécurité et de fonctionnalités du routeur Wi-Fi 6."],
        de: ["ASUS RT-AX88U Pro — Router-Firmware", "Offizielle ASUS-Supportseite für Sicherheits- und Funktions-Firmware-Updates des Wi-Fi-6-Routers."],
        it: ["ASUS RT-AX88U Pro — Firmware router", "Pagina ufficiale di supporto ASUS per gli aggiornamenti firmware di sicurezza e funzionalità del router Wi-Fi 6."],
        pt: ["ASUS RT-AX88U Pro — Firmware do router", "Página oficial de suporte da ASUS para atualizações de segurança e funções do router Wi-Fi 6."],
        ru: ["ASUS RT-AX88U Pro — Прошивка роутера", "Официальная страница поддержки ASUS для обновлений безопасности и функций роутера Wi-Fi 6."],
        zh: ["ASUS RT-AX88U Pro — 路由器固件", "ASUS 官方支持页面，提供 RT-AX88U Pro Wi-Fi 6 路由器的安全与功能固件更新。"],
        ja: ["ASUS RT-AX88U Pro — ルーターファームウェア", "Wi-Fi 6 ルーター RT-AX88U Pro のセキュリティ・機能更新向け ASUS 公式サポートページ。"],
        ko: ["ASUS RT-AX88U Pro — 공유기 펌웨어", "RT-AX88U Pro Wi-Fi 6 공유기의 보안 및 기능 펌웨어 업데이트를 제공하는 ASUS 공식 페이지입니다."],
        hi: ["ASUS RT-AX88U Pro — राउटर फ़र्मवेयर","RT-AX88U Pro के फ़र्मवेयर और सुरक्षा अपडेट के लिए आधिकारिक ASUS समर्थन पृष्ठ।"],
        bn: ["ASUS RT-AX88U Pro — রাউটার ফার্মওয়্যার","RT-AX88U Pro-এর ফার্মওয়্যার ও নিরাপত্তা হালনাগাদের আনুষ্ঠানিক ASUS সহায়তা পৃষ্ঠা।"],
        tr: ["ASUS RT-AX88U Pro — Yönlendirici bellenimi","Wi-Fi 6 yönlendiricinin güvenlik ve özellik güncellemeleri için resmî ASUS destek sayfası."],
        id: ["ASUS RT-AX88U Pro — Firmware Router","Halaman dukungan resmi ASUS untuk pembaruan firmware keamanan dan fitur bagi router Wi-Fi 6 RT-AX88U Pro."]
      },
      "intel-core-ultra-7-265k-drivers-selector": {
        es: ["Intel Core Ultra 7 265K — Gráficos y plataforma", "Portal oficial de Intel para controladores gráficos y de plataforma del procesador Core Ultra 7 265K."],
        fr: ["Intel Core Ultra 7 265K — Graphiques et plateforme", "Portail officiel Intel pour les pilotes graphiques et plateforme du processeur Core Ultra 7 265K."],
        de: ["Intel Core Ultra 7 265K — Grafik- & Plattformtreiber", "Offizielles Intel-Downloadportal für Grafik- und Plattformtreiber des Core Ultra 7 265K."],
        it: ["Intel Core Ultra 7 265K — Driver grafici e piattaforma", "Portale ufficiale Intel per i driver grafici e di piattaforma del processore Core Ultra 7 265K."],
        pt: ["Intel Core Ultra 7 265K — Gráficos e plataforma", "Portal oficial da Intel para controladores gráficos e de plataforma do processador Core Ultra 7 265K."],
        ru: ["Intel Core Ultra 7 265K — Графика и платформа", "Официальный портал Intel для драйверов графики и платформы процессора Core Ultra 7 265K."],
        zh: ["Intel Core Ultra 7 265K — 显卡与平台驱动", "Intel 官方下载门户，提供 Core Ultra 7 265K 处理器的显卡与平台驱动。"],
        ja: ["Intel Core Ultra 7 265K — グラフィックス・プラットフォームドライバ", "Core Ultra 7 265K プロセッサ向けの Intel 公式ドライバダウンロードページ。"],
        ko: ["Intel Core Ultra 7 265K — 그래픽 및 플랫폼 드라이버", "Core Ultra 7 265K 프로세서용 그래픽 및 플랫폼 드라이버를 제공하는 Intel 공식 포털입니다."],
        hi: ["Intel Core Ultra 7 265K — ग्राफ़िक्स और प्लेटफ़ॉर्म","Core Ultra 7 265K के ग्राफ़िक्स और प्लेटफ़ॉर्म ड्राइवरों का आधिकारिक Intel पृष्ठ।"],
        bn: ["Intel Core Ultra 7 265K — গ্রাফিক্স ও প্ল্যাটফর্ম","Core Ultra 7 265K-এর গ্রাফিক্স ও প্ল্যাটফর্ম ড্রাইভারের আনুষ্ঠানিক Intel পৃষ্ঠা।"],
        tr: ["Intel Core Ultra 7 265K — Grafik ve platform","Core Ultra 7 265K işlemcinin grafik ve platform sürücüleri için resmî Intel portalı."],
        id: ["Intel Core Ultra 7 265K — Driver Grafis & Platform","Portal unduhan resmi Intel untuk driver grafis dan platform yang sesuai dengan prosesor Intel Core Ultra 7 265K."]
      },
      "amd-ryzen-7-9800x3d-drivers-selector": {
        es: ["AMD Ryzen 7 9800X3D — Chipset y gráficos", "Selector oficial de AMD para gráficos integrados y paquetes de controladores del procesador Ryzen 7 9800X3D."],
        fr: ["AMD Ryzen 7 9800X3D — Chipset et graphiques", "Sélecteur officiel AMD pour les pilotes graphiques intégrés et plateforme du Ryzen 7 9800X3D."],
        de: ["AMD Ryzen 7 9800X3D — Chipsatz- & Grafiktreiber", "Offizielle AMD-Auswahl für integrierte Grafik- und Plattformtreiber des Ryzen 7 9800X3D."],
        it: ["AMD Ryzen 7 9800X3D — Chipset e grafica", "Selettore ufficiale AMD per driver grafici integrati e piattaforma del Ryzen 7 9800X3D."],
        pt: ["AMD Ryzen 7 9800X3D — Chipset e gráficos", "Seletor oficial da AMD para gráficos integrados e controladores de plataforma do Ryzen 7 9800X3D."],
        ru: ["AMD Ryzen 7 9800X3D — Чипсет и графика", "Официальный раздел AMD для драйверов встроенной графики и платформы процессора Ryzen 7 9800X3D."],
        zh: ["AMD Ryzen 7 9800X3D — 芯片组与显卡驱动", "AMD 官方选择器，提供 Ryzen 7 9800X3D 的集成显卡与平台驱动包。"],
        ja: ["AMD Ryzen 7 9800X3D — チップセット・グラフィックスドライバ", "Ryzen 7 9800X3D 向け統合グラフィックスおよびプラットフォームドライバの公式選択ページ。"],
        ko: ["AMD Ryzen 7 9800X3D — 칩셋 및 그래픽 드라이버", "Ryzen 7 9800X3D 프로세서용 내장 그래픽 및 플랫폼 드라이버 공식 선택기입니다."],
        hi: ["AMD Ryzen 7 9800X3D — चिपसेट और ग्राफ़िक्स","Ryzen 7 9800X3D के चिपसेट और ग्राफ़िक्स ड्राइवरों के लिए आधिकारिक AMD समर्थन।"],
        bn: ["AMD Ryzen 7 9800X3D — চিপসেট ও গ্রাফিক্স","Ryzen 7 9800X3D-এর চিপসেট ও গ্রাফিক্স ড্রাইভারের আনুষ্ঠানিক AMD সহায়তা।"],
        tr: ["AMD Ryzen 7 9800X3D — Yonga seti ve grafik","Ryzen 7 9800X3D işlemcinin dahili grafikleri ve sürücü paketleri için resmî AMD seçicisi."],
        id: ["AMD Ryzen 7 9800X3D — Driver Chipset & Grafis","Pemilih resmi AMD untuk paket driver grafis terintegrasi dan platform bagi prosesor Ryzen 7 9800X3D."]
      },
      "amd-radeon-rx-7900-xtx-drivers-selector": {
        es: ["AMD Radeon RX 7900 XTX — Controladores Adrenalin", "Selector oficial de AMD para controladores gráficos Adrenalin Edition de la GPU Radeon RX 7900 XTX."],
        fr: ["AMD Radeon RX 7900 XTX — Pilotes Adrenalin", "Sélecteur officiel AMD pour les pilotes graphiques Adrenalin Edition de la carte Radeon RX 7900 XTX."],
        de: ["AMD Radeon RX 7900 XTX — Adrenalin-Treiber", "Offizielle AMD-Auswahl für Adrenalin Edition-Grafiktreiber der Radeon RX 7900 XTX."],
        it: ["AMD Radeon RX 7900 XTX — Driver Adrenalin", "Selettore ufficiale AMD per i driver grafici Adrenalin Edition della GPU Radeon RX 7900 XTX."],
        pt: ["AMD Radeon RX 7900 XTX — Controladores Adrenalin", "Seletor oficial da AMD para controladores gráficos Adrenalin Edition da GPU Radeon RX 7900 XTX."],
        ru: ["AMD Radeon RX 7900 XTX — Драйверы Adrenalin", "Официальный раздел AMD для графических драйверов Adrenalin Edition видеокарты Radeon RX 7900 XTX."],
        zh: ["AMD Radeon RX 7900 XTX — Adrenalin 驱动", "AMD 官方选择器，提供 Radeon RX 7900 XTX 的 Adrenalin Edition 显卡驱动。"],
        ja: ["AMD Radeon RX 7900 XTX — Adrenalin ドライバ", "Radeon RX 7900 XTX 向け Adrenalin Edition グラフィックスドライバの公式選択ページ。"],
        ko: ["AMD Radeon RX 7900 XTX — Adrenalin 드라이버", "Radeon RX 7900 XTX GPU용 Adrenalin Edition 그래픽 드라이버 공식 선택기입니다."],
        hi: ["AMD Radeon RX 7900 XTX — Adrenalin ड्राइवर","Radeon RX 7900 XTX ग्राफ़िक्स कार्ड के लिए आधिकारिक AMD Adrenalin ड्राइवर पैकेज।"],
        bn: ["AMD Radeon RX 7900 XTX — Adrenalin ড্রাইভার","Radeon RX 7900 XTX গ্রাফিক্স কার্ডের জন্য আনুষ্ঠানিক AMD Adrenalin ড্রাইভার প্যাকেজ।"],
        tr: ["AMD Radeon RX 7900 XTX — Adrenalin sürücüleri","Radeon RX 7900 XTX grafik kartı için Adrenalin Edition sürücülerini sunan resmî AMD seçicisi."],
        id: ["AMD Radeon RX 7900 XTX — Driver Adrenalin","Pemilih resmi AMD untuk driver grafis Adrenalin Edition bagi GPU Radeon RX 7900 XTX."]
      },
      "dell-ultrasharp-u2724de-driver-firmware-selector": {
        es: ["Dell UltraSharp U2724DE — Controlador, firmware y DDM", "Selector oficial de Dell para controladores INF, firmware y Dell Display Manager."],
        fr: ["Dell UltraSharp U2724DE — Pilote, firmware et DDM", "Sélecteur officiel Dell pour les pilotes INF, le firmware et Dell Display Manager."],
        de: ["Dell UltraSharp U2724DE — Treiber, Firmware & DDM", "Offizielle Dell-Auswahl für Monitor-INF-Treiber, Firmware-Updates und Dell Display Manager."],
        it: ["Dell UltraSharp U2724DE — Driver, firmware e DDM", "Selettore ufficiale Dell per driver INF monitor, firmware e Dell Display Manager."],
        pt: ["Dell UltraSharp U2724DE — Controlador, firmware e DDM", "Seletor oficial da Dell para controladores INF do monitor, firmware e Dell Display Manager."],
        ru: ["Dell UltraSharp U2724DE — Драйвер, прошивка и DDM", "Официальный раздел Dell для INF-драйверов монитора, прошивки и Dell Display Manager."],
        zh: ["Dell UltraSharp U2724DE — 驱动、固件与 DDM", "Dell 官方选择器，提供显示器 INF 驱动、固件更新与 Dell Display Manager。"],
        ja: ["Dell UltraSharp U2724DE — ドライバ・ファームウェア・DDM", "UltraSharp U2724DE 用 INF ドライバ、ファームウェア、Dell Display Manager の公式ページ。"],
        ko: ["Dell UltraSharp U2724DE — 드라이버, 펌웨어 및 DDM", "UltraSharp U2724DE 모니터 INF 드라이버, 펌웨어 및 Dell Display Manager 공식 선택기입니다."],
        hi: ["Dell UltraSharp U2724DE — ड्राइवर, फ़र्मवेयर और DDM","UltraSharp U2724DE मॉनिटर के ड्राइवर, फ़र्मवेयर और Dell Display Manager का आधिकारिक पृष्ठ।"],
        bn: ["Dell UltraSharp U2724DE — ড্রাইভার, ফার্মওয়্যার ও DDM","UltraSharp U2724DE মনিটরের ড্রাইভার, ফার্মওয়্যার ও Dell Display Manager-এর আনুষ্ঠানিক পৃষ্ঠা।"],
        tr: ["Dell UltraSharp U2724DE — Sürücü, bellenim ve DDM","INF sürücüleri, bellenim ve Dell Display Manager için resmî Dell seçicisi."],
        id: ["Dell UltraSharp U2724DE — Driver, Firmware & DDM","Pemilih resmi Dell untuk driver INF monitor, pembaruan firmware, dan Dell Display Manager bagi UltraSharp U2724DE."]
      },
      "epson-ecotank-et-2850-driver-selector": {
        es: ["Epson EcoTank ET-2850 — Impresora y escáner", "Página oficial de soporte de Epson para paquetes de impresión, escaneo y firmware."],
        fr: ["Epson EcoTank ET-2850 — Imprimante et scanner", "Page officielle Epson pour les pilotes d’impression, de numérisation et le firmware."],
        de: ["Epson EcoTank ET-2850 — Drucker- & Scannertreiber", "Offizielle Epson-Supportseite für Druck-, Scan- und Firmware-Pakete der EcoTank ET-2850."],
        it: ["Epson EcoTank ET-2850 — Stampante e scanner", "Pagina ufficiale di supporto Epson per driver di stampa, scansione e firmware della ET-2850."],
        pt: ["Epson EcoTank ET-2850 — Impressora e scanner", "Página oficial de suporte da Epson para pacotes de impressão, digitalização e firmware."],
        ru: ["Epson EcoTank ET-2850 — Принтер и сканер", "Официальная страница поддержки Epson для пакетов печати, сканирования и прошивки ET-2850."],
        zh: ["Epson EcoTank ET-2850 — 打印机与扫描仪驱动", "Epson 官方支持页面，提供 EcoTank ET-2850 的打印、扫描及固件包。"],
        ja: ["Epson EcoTank ET-2850 — プリンタ・スキャナドライバ", "EcoTank ET-2850 向けの印刷・スキャン・ファームウェアを提供する Epson 公式サポートページ。"],
        ko: ["Epson EcoTank ET-2850 — 프린터 및 스캐너 드라이버", "EcoTank ET-2850용 인쇄, 스캔 및 펌웨어 패키지를 제공하는 Epson 공식 지원 페이지입니다."],
        hi: ["Epson EcoTank ET-2850 — प्रिंटर और स्कैनर ड्राइवर","EcoTank ET-2850 के प्रिंट, स्कैन और फ़र्मवेयर पैकेज के लिए आधिकारिक Epson सहायता।"],
        bn: ["Epson EcoTank ET-2850 — প্রিন্টার ও স্ক্যানার ড্রাইভার","EcoTank ET-2850-এর প্রিন্ট, স্ক্যান ও ফার্মওয়্যার প্যাকেজের আনুষ্ঠানিক Epson সহায়তা।"],
        tr: ["Epson EcoTank ET-2850 — Yazıcı ve tarayıcı","Yazdırma, tarama ve bellenim paketleri için resmî Epson destek sayfası."],
        id: ["Epson EcoTank ET-2850 — Driver Printer & Pemindai","Halaman dukungan resmi Epson untuk paket cetak, pemindaian, dan firmware bagi printer multifungsi EcoTank ET-2850."]
      },
      "brother-hl-l2460dw-driver-selector": {
        es: ["Brother HL-L2460DW — Impresora y firmware", "Selector oficial de Brother para controladores y herramientas de actualización de firmware."],
        fr: ["Brother HL-L2460DW — Pilote et firmware", "Sélecteur officiel Brother pour les pilotes d’impression et outils de mise à jour de firmware."],
        de: ["Brother HL-L2460DW — Druckertreiber & Firmware", "Offizielle Brother-Auswahl für Druckertreiber und Firmware-Update-Tools der HL-L2460DW."],
        it: ["Brother HL-L2460DW — Stampante e firmware", "Selettore ufficiale Brother per driver di stampa e strumenti di aggiornamento firmware."],
        pt: ["Brother HL-L2460DW — Impressora e firmware", "Seletor oficial da Brother para controladores de impressora e ferramentas de firmware."],
        ru: ["Brother HL-L2460DW — Принтер и прошивка", "Официальный раздел Brother для драйверов печати и утилит обновления прошивки HL-L2460DW."],
        zh: ["Brother HL-L2460DW — 打印机驱动与固件", "Brother 官方选择器，提供 HL-L2460DW 黑白激光打印机的驱动与固件更新工具。"],
        ja: ["Brother HL-L2460DW — プリンタドライバ・ファームウェア", "モノクロレーザープリンタ HL-L2460DW 用ドライバとファームウェア更新ツールの公式ページ。"],
        ko: ["Brother HL-L2460DW — 프린터 드라이버 및 펌웨어", "HL-L2460DW 흑백 레이저 프린터용 드라이버 및 펌웨어 업데이트 도구 공식 선택기입니다."],
        hi: ["Brother HL-L2460DW — प्रिंटर और फ़र्मवेयर","HL-L2460DW लेज़र प्रिंटर के ड्राइवर और फ़र्मवेयर अपडेट टूल का आधिकारिक Brother चयनकर्ता।"],
        bn: ["Brother HL-L2460DW — প্রিন্টার ও ফার্মওয়্যার","HL-L2460DW লেজার প্রিন্টারের ড্রাইভার ও ফার্মওয়্যার হালনাগাদ টুলের আনুষ্ঠানিক Brother নির্বাচক।"],
        tr: ["Brother HL-L2460DW — Yazıcı ve bellenim","Sürücüler ve bellenim güncelleme araçları için resmî Brother seçicisi."],
        id: ["Brother HL-L2460DW — Driver Printer & Firmware","Pemilih resmi Brother untuk driver printer dan utilitas pembaruan firmware bagi printer laser monokrom HL-L2460DW."]
      }
    }
  };

  const LOCALES = ["es", "fr", "de", "it", "pt", "ru", "zh", "ja", "ko", "hi", "bn", "tr", "id"];
  const cap = (l) => l.charAt(0).toUpperCase() + l.slice(1);

  const P4 = window.FUNCTIVO_PHASE4;
  if (P4) {
    for (const [bucket, map] of Object.entries(OVERLAY)) {
      const items = P4[bucket];
      if (!Array.isArray(items)) continue;
      for (const item of items) {
        const trans = map[item.id];
        if (!trans) continue;
        for (const l of LOCALES) {
          const pair = trans[l];
          if (!pair) continue;
          const C = cap(l);
          item[`title${C}`] = pair[0];
          item[`summary${C}`] = pair[1];
        }
      }
    }
  }

  window.FUNCTIVO_PHASE4_I18N = OVERLAY;
  window.FUNCTIVO_PHASE4_TEXT = (item, field, lang) => {
    if (!item) return "";
    if (lang === "ar") return item[field] || item[`${field}En`] || "";
    if (lang === "en") return item[`${field}En`] || item[field] || "";
    const C = cap(String(lang || ""));
    return item[`${field}${C}`] || item[`${field}En`] || item[field] || "";
  };
})();
