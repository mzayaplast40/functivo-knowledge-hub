/* Phase 10 — grounded assistant interface. Conversation remains in memory only. */
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const LANGUAGE_KEY = 'functivo-knowledge-hub:language-v1';
  const MAX_QUESTION = 1200;
  const TEXT = {
    ar: {
      eyebrow: 'FUNCTIVO · KNOWLEDGE ASSISTANT', title: 'اسأل المعرفة، <em>واكتشف السياق.</em>',
      lead: 'مساعد معرفي يستكشف محتوى الموسوعة ويعرض لك الإجابات المرتبطة بمراجعها، مع توضيح ما لا تتوفر عنه معلومات كافية.',
      chatName: 'مساعد Functivo', checking: 'جارٍ التحقق من الخدمة', clear: 'محادثة جديدة',
      welcome: 'مرحبًا، اكتب سؤالك وسأبحث أولًا داخل محتوى Functivo. سأعرض المراجع بوضوح، وإذا لم تتوفر معلومات كافية سأخبرك بذلك.',
      sourceFirst: 'المصادر أولًا', privacy: 'لا نحفظ المحادثة محليًا',
      providerPrivacy: 'عند تفعيل مزود خارجي، يُرسل السؤال وآخر رسائل السياق ومقتطفات محدودة من الموسوعة إلى المزود. لا تحفظ Functivo نص المحادثة؛ وتظل سجلات المزود خاضعة لإعدادات الاحتفاظ لديه.', tryQuestion: 'جرّب أن تسأل',
      questionPlaceholder: 'اكتب سؤالك عن موضوع داخل الموسوعة...', sendHint: 'للإرسال · Shift + Enter لسطر جديد',
      disclaimer: 'قد تخطئ النماذج الذكية. راجع المصادر الرسمية قبل اتخاذ قرارات فنية أو مالية أو قانونية.',
      knowledgeIndex: 'مكتبة المعرفة', indexedEntries: 'عنصر معرفي متاح للاسترجاع', indexSource: 'بيانات الموسوعة المحلية',
      canHelpWith: 'يمكنني مساعدتك في', capOneTitle: 'شرح المفاهيم', capOneText: 'تعريفات وموضوعات الموسوعة',
      capTwoTitle: 'فهم المنتجات والبرامج', capTwoText: 'المواصفات والإصدارات الموثقة',
      capThreeTitle: 'استكشاف المصادر', capThreeText: 'روابط الصفحات والمراجع الأصلية',
      scopeNote: 'يعتمد المساعد على البيانات الحالية للموسوعة. لا يتصفح الإنترنت مباشرة ولا يضمن أن الإصدارات أو الأسعار محدثة لحظيًا.',
      openSearch: 'افتح البحث المتقدم', footerText: 'منصة معرفية مستقلة، تربط المعلومات بسياقها ومصادرها.',
      explore: 'استكشف', home: 'الرئيسية', search: 'البحث المتقدم', library: 'دليل المحتوى',
      assistantLabel: 'المساعد الذكي', policies: 'السياسات والشفافية', saved: 'المحفوظات', rights: 'جميع الحقوق محفوظة.', backTop: 'العودة للأعلى ↑',
      sourceMode: 'وضع المصادر المحلي · لم يتم توليد إجابة بالذكاء الاصطناعي. شغّل خادم المساعد وفعّل مزود النموذج للحصول على إجابة ذكية.',
      aiMode: 'إجابة مولّدة اعتمادًا على مقتطفات Functivo المسترجعة. راجع المراجع قبل الاعتماد على التفاصيل.',
      noEvidence: 'لم أجد معلومات كافية في محتوى Functivo الحالي للإجابة بدقة. جرّب صياغة السؤال بصورة أخرى أو راجع البحث المتقدم.',
      sourcesTitle: 'المصادر ذات الصلة', sourcePage: 'صفحة الموسوعة', officialReference: 'مرجع خارجي', noSources: 'لا توجد مصادر كافية لهذا السؤال.',
      sending: 'أبحث في الموسوعة وأراجع المصادر...', requestError: 'تعذر الاتصال بخدمة المساعد. أعرض لك نتائج البحث المحلي بدلًا من اختلاق إجابة.',
      localFound: 'هذه أقرب الموضوعات والسجلات المطابقة في مكتبة Functivo. افتحها لمراجعة النص الكامل والمراجع.',
      emptyQuestion: 'اكتب سؤالًا أولًا.', characterLimit: `الحد الأقصى للسؤال ${MAX_QUESTION} حرف.`, newConversation: 'بدأت محادثة جديدة. لم يتم حفظ المحادثة السابقة.',
      apiReady: 'المساعد الذكي متصل', localReady: 'البحث المحلي متاح · الذكاء الاصطناعي غير مفعّل', apiUnavailable: 'الخادم غير متصل · البحث المحلي متاح',
      copy: 'نسخ الإجابة', copied: 'تم نسخ الإجابة', modeUnavailable: 'خدمة التوليد غير مفعّلة. تظهر هنا مصادر الموسوعة فقط.',
      citation: 'مصدر', referenceDate: 'آخر تحقق', answerAuthor: 'مساعد Functivo', you: 'أنت'
    },
    en: {
      eyebrow: 'FUNCTIVO · KNOWLEDGE ASSISTANT', title: 'Ask knowledge, <em>discover context.</em>',
      lead: 'A knowledge assistant that searches the encyclopedia and connects answers to their references, while clearly identifying gaps in available information.',
      chatName: 'Functivo Assistant', checking: 'Checking service status', clear: 'New conversation',
      welcome: 'Hello. Ask a question and I will search Functivo content first. I will show references clearly and tell you when the available evidence is insufficient.',
      sourceFirst: 'Sources first', privacy: 'Not saved by Functivo',
      providerPrivacy: 'When an external provider is enabled, your question, recent conversation turns and limited encyclopedia excerpts are sent to that provider. Functivo does not store conversation text; provider logs remain subject to its retention controls.', tryQuestion: 'Try asking',
      questionPlaceholder: 'Ask about a topic in the knowledge hub...', sendHint: 'to send · Shift + Enter for a new line',
      disclaimer: 'AI models can make mistakes. Check official sources before technical, financial or legal decisions.',
      knowledgeIndex: 'Knowledge library', indexedEntries: 'knowledge entries available for retrieval', indexSource: 'Local encyclopedia data',
      canHelpWith: 'I can help you with', capOneTitle: 'Explain concepts', capOneText: 'Definitions and encyclopedia topics',
      capTwoTitle: 'Understand products and software', capTwoText: 'Documented specifications and releases',
      capThreeTitle: 'Explore references', capThreeText: 'Article pages and original references',
      scopeNote: 'The assistant uses the current encyclopedia snapshot. It does not browse the live web and cannot guarantee that versions or prices are current.',
      openSearch: 'Open advanced search', footerText: 'An independent knowledge platform connecting information with context and sources.',
      explore: 'Explore', home: 'Home', search: 'Advanced search', library: 'Knowledge library',
      assistantLabel: 'AI assistant', policies: 'Policies & transparency', saved: 'Saved', rights: 'All rights reserved.', backTop: 'Back to top ↑',
      sourceMode: 'Local source mode · No AI-generated answer was produced. Start the assistant server and enable a model provider for generated answers.',
      aiMode: 'AI-generated answer based on retrieved Functivo excerpts. Check the references before relying on details.',
      noEvidence: 'I could not find enough information in the current Functivo library to answer accurately. Rephrase the question or use advanced search.',
      sourcesTitle: 'Related sources', sourcePage: 'Knowledge page', officialReference: 'External reference', noSources: 'No sufficient sources were found for this question.',
      sending: 'Searching the library and reviewing sources...', requestError: 'The assistant service could not be reached. Showing local search results instead of inventing an answer.',
      localFound: 'These are the closest matching topics and records in Functivo. Open them to review the full text and references.',
      emptyQuestion: 'Enter a question first.', characterLimit: `Questions are limited to ${MAX_QUESTION} characters.`, newConversation: 'A new conversation has started. The previous conversation was not saved.',
      apiReady: 'AI assistant connected', localReady: 'Local search available · AI is disabled', apiUnavailable: 'Server offline · Local search available',
      copy: 'Copy answer', copied: 'Answer copied', modeUnavailable: 'Generation is not enabled. Only encyclopedia sources are shown here.',
      citation: 'Source', referenceDate: 'Last verified', answerAuthor: 'Functivo Assistant', you: 'You'
    },
    es: {
      eyebrow: 'FUNCTIVO · ASISTENTE DE CONOCIMIENTO', title: 'Pregunta al conocimiento, <em>descubre el contexto.</em>',
      lead: 'Un asistente de conocimiento que consulta la enciclopedia y conecta las respuestas con sus referencias, indicando con claridad cuándo falta evidencia.',
      chatName: 'Asistente de Functivo', checking: 'Comprobando estado del servicio', clear: 'Nueva conversación',
      welcome: 'Hola. Haz una pregunta y buscaré primero en el contenido de Functivo. Mostraré las referencias con claridad y te avisaré si la evidencia no es suficiente.',
      sourceFirst: 'Fuentes primero', privacy: 'No guardado por Functivo',
      providerPrivacy: 'Cuando hay un proveedor externo activo, la pregunta, los turnos recientes y extractos limitados de la enciclopedia se envían a ese proveedor. Functivo no guarda el texto de la conversación.', tryQuestion: 'Prueba a preguntar',
      questionPlaceholder: 'Pregunta sobre un tema de la enciclopedia...', sendHint: 'para enviar · Shift + Enter para nueva línea',
      disclaimer: 'Los modelos de IA pueden cometer errores. Verifica las fuentes oficiales antes de tomar decisiones técnicas, financieras o legales.',
      knowledgeIndex: 'Biblioteca de conocimiento', indexedEntries: 'entradas disponibles para consulta', indexSource: 'Datos locales de la enciclopedia',
      canHelpWith: 'Puedo ayudarte a', capOneTitle: 'Explicar conceptos', capOneText: 'Definiciones y temas de la enciclopedia',
      capTwoTitle: 'Entender productos y software', capTwoText: 'Especificaciones y versiones documentadas',
      capThreeTitle: 'Explorar referencias', capThreeText: 'Páginas de artículos y fuentes originales',
      scopeNote: 'El asistente utiliza la copia actual de la enciclopedia. No navega por la web en tiempo real ni garantiza que precios o versiones sean los últimos.',
      openSearch: 'Abrir búsqueda avanzada', footerText: 'Una plataforma independiente de conocimiento que conecta información con contexto y fuentes.',
      explore: 'Explorar', home: 'Inicio', search: 'Búsqueda avanzada', library: 'Biblioteca de conocimiento',
      assistantLabel: 'Asistente IA', policies: 'Políticas y transparencia', saved: 'Guardados', rights: 'Todos los derechos reservados.', backTop: 'Volver arriba ↑',
      sourceMode: 'Modo de fuentes locales · No se generó respuesta de IA. Inicia el servidor y activa un proveedor para generar respuestas.',
      aiMode: 'Respuesta generada a partir de extractos de Functivo. Revisa las referencias antes de depender de los detalles.',
      noEvidence: 'No encontré información suficiente en la biblioteca actual de Functivo para responder con precisión. Reformula la pregunta o usa la búsqueda avanzada.',
      sourcesTitle: 'Fuentes relacionadas', sourcePage: 'Página de la enciclopedia', officialReference: 'Referencia externa', noSources: 'No se encontraron fuentes suficientes para esta pregunta.',
      sending: 'Buscando en la biblioteca y revisando fuentes...', requestError: 'No se pudo conectar con el asistente. Mostrando resultados de búsqueda local en lugar de inventar una respuesta.',
      localFound: 'Estos son los temas y registros más cercanos en Functivo. Ábrelos para consultar el texto completo y las referencias.',
      emptyQuestion: 'Escribe una pregunta primero.', characterLimit: `Las preguntas tienen un límite de ${MAX_QUESTION} caracteres.`, newConversation: 'Se ha iniciado una nueva conversación. La anterior no se guardó.',
      apiReady: 'Asistente IA conectado', localReady: 'Búsqueda local disponible · IA desactivada', apiUnavailable: 'Servidor desconectado · Búsqueda local disponible',
      copy: 'Copiar respuesta', copied: 'Respuesta copiada', modeUnavailable: 'La generación no está activa. Solo se muestran fuentes de la enciclopedia.',
      citation: 'Fuente', referenceDate: 'Última verificación', answerAuthor: 'Asistente de Functivo', you: 'Tú'
    },
    fr: {
      eyebrow: 'FUNCTIVO · ASSISTANT DE CONNAISSANCES', title: 'Interrogez le savoir, <em>découvrez le contexte.</em>',
      lead: 'Un assistant de connaissances qui interroge l’encyclopédie et relie ses réponses à leurs références, tout en signalant clairement les lacunes d’information.',
      chatName: 'Assistant Functivo', checking: 'Vérification du service', clear: 'Nouvelle conversation',
      welcome: 'Bonjour. Posez une question et je rechercherai d’abord dans le contenu de Functivo. J’afficherai les références clairement et vous signalerai si les preuves sont insuffisantes.',
      sourceFirst: 'Sources d’abord', privacy: 'Non enregistré par Functivo',
      providerPrivacy: 'Lorsqu’un fournisseur externe est activé, votre question, les derniers échanges et des extraits limités de l’encyclopédie lui sont transmis. Functivo ne conserve pas le texte des conversations.', tryQuestion: 'Essayez de demander',
      questionPlaceholder: 'Posez une question sur un sujet de l’encyclopédie...', sendHint: 'pour envoyer · Shift + Entrée pour une nouvelle ligne',
      disclaimer: 'Les modèles d’IA peuvent se tromper. Vérifiez les sources officielles avant toute décision technique, financière ou juridique.',
      knowledgeIndex: 'Bibliothèque de connaissances', indexedEntries: 'entrées disponibles pour la recherche', indexSource: 'Données locales de l’encyclopédie',
      canHelpWith: 'Je peux vous aider à', capOneTitle: 'Expliquer des concepts', capOneText: 'Définitions et sujets de l’encyclopédie',
      capTwoTitle: 'Comprendre produits et logiciels', capTwoText: 'Spécifications et versions documentées',
      capThreeTitle: 'Explorer les références', capThreeText: 'Pages d’articles et sources originales',
      scopeNote: 'L’assistant utilise la copie actuelle de l’encyclopédie. Il ne navigue pas sur le web en direct et ne garantit pas l’actualité temps réel des prix ou versions.',
      openSearch: 'Ouvrir la recherche avancée', footerText: 'Une plateforme indépendante de connaissances reliant l’information à son contexte et à ses sources.',
      explore: 'Explorer', home: 'Accueil', search: 'Recherche avancée', library: 'Bibliothèque de connaissances',
      assistantLabel: 'Assistant IA', policies: 'Politiques et transparence', saved: 'Enregistrés', rights: 'Tous droits réservés.', backTop: 'Haut de page ↑',
      sourceMode: 'Mode sources locales · Aucune réponse IA n’a été générée. Démarrez le serveur et activez un fournisseur pour obtenir des réponses générées.',
      aiMode: 'Réponse générée à partir d’extraits de Functivo. Vérifiez les références avant de vous fier aux détails.',
      noEvidence: 'Je n’ai pas trouvé suffisamment d’informations dans la bibliothèque actuelle de Functivo pour répondre avec précision. Reformulez la question ou utilisez la recherche avancée.',
      sourcesTitle: 'Sources associées', sourcePage: 'Page de l’encyclopédie', officialReference: 'Référence externe', noSources: 'Aucune source suffisante n’a été trouvée pour cette question.',
      sending: 'Recherche dans la bibliothèque et vérification des sources...', requestError: 'Le service de l’assistant est inaccessible. Affichage des résultats de recherche locale au lieu d’inventer une réponse.',
      localFound: 'Voici les sujets et fiches les plus proches dans Functivo. Ouvrez-les pour consulter le texte complet et les références.',
      emptyQuestion: 'Saisissez d’abord une question.', characterLimit: `Les questions sont limitées à ${MAX_QUESTION} caractères.`, newConversation: 'Une nouvelle conversation a commencé. La précédente n’a pas été enregistrée.',
      apiReady: 'Assistant IA connecté', localReady: 'Recherche locale disponible · IA désactivée', apiUnavailable: 'Serveur hors ligne · Recherche locale disponible',
      copy: 'Copier la réponse', copied: 'Réponse copiée', modeUnavailable: 'La génération n’est pas activée. Seules les sources de l’encyclopédie sont affichées.',
      citation: 'Source', referenceDate: 'Dernière vérification', answerAuthor: 'Assistant Functivo', you: 'Vous'
    },
    de: {
      eyebrow: 'FUNCTIVO · WISSENSASSISTENT', title: 'Wissen befragen, <em>Kontext entdecken.</em>',
      lead: 'Ein Wissensassistent, der die Enzyklopädie durchsucht und Antworten mit ihren Quellen verknüpft, dabei aber Informationslücken klar benennt.',
      chatName: 'Functivo-Assistent', checking: 'Dienststatus wird geprüft', clear: 'Neues Gespräch',
      welcome: 'Hallo. Stellen Sie eine Frage und ich durchsuche zuerst die Inhalte von Functivo. Ich zeige alle Quellen transparent an und weise darauf hin, falls die Belege nicht ausreichen.',
      sourceFirst: 'Quellen zuerst', privacy: 'Nicht von Functivo gespeichert',
      providerPrivacy: 'Wenn ein externer Anbieter aktiviert ist, werden Ihre Frage, die letzten Gesprächsbeiträge und begrenzte Auszüge der Enzyklopädie an diesen übermittelt. Functivo speichert keinen Gesprächsverlauf.', tryQuestion: 'Fragen Sie zum Beispiel',
      questionPlaceholder: 'Stellen Sie eine Frage zu einem Thema der Enzyklopädie...', sendHint: 'zum Senden · Umschalt + Enter für eine neue Zeile',
      disclaimer: 'KI-Modelle können Fehler machen. Prüfen Sie offizielle Quellen vor technischen, finanziellen oder rechtlichen Entscheidungen.',
      knowledgeIndex: 'Wissensbibliothek', indexedEntries: 'Einträge für die Suche verfügbar', indexSource: 'Lokale Enzyklopädie-Daten',
      canHelpWith: 'Dabei kann ich helfen', capOneTitle: 'Begriffe erklären', capOneText: 'Definitionen und Themen der Enzyklopädie',
      capTwoTitle: 'Produkte und Software verstehen', capTwoText: 'Dokumentierte Spezifikationen und Versionen',
      capThreeTitle: 'Quellen erkunden', capThreeText: 'Artikelseiten und Originalreferenzen',
      scopeNote: 'Der Assistent nutzt den aktuellen Stand der Enzyklopädie. Er durchsucht nicht live das Web und garantiert keine tagesaktuellen Preise oder Versionen.',
      openSearch: 'Erweiterte Suche öffnen', footerText: 'Eine unabhängige Wissensplattform, die Informationen mit Kontext und Quellen verbindet.',
      explore: 'Entdecken', home: 'Startseite', search: 'Erweiterte Suche', library: 'Wissensbibliothek',
      assistantLabel: 'KI-Assistent', policies: 'Richtlinien & Transparenz', saved: 'Gespeichert', rights: 'Alle Rechte vorbehalten.', backTop: 'Nach oben ↑',
      sourceMode: 'Lokaler Quellenmodus · Es wurde keine KI-Antwort erzeugt. Starten Sie den Server und aktivieren Sie einen Anbieter für generierte Antworten.',
      aiMode: 'Antwort auf Basis abgerufener Functivo-Auszüge. Prüfen Sie die Quellen, bevor Sie sich auf Details verlassen.',
      noEvidence: 'Ich habe in der aktuellen Functivo-Bibliothek nicht genügend Informationen gefunden, um präzise zu antworten. Formulieren Sie die Frage um oder nutzen Sie die erweiterte Suche.',
      sourcesTitle: 'Verwandte Quellen', sourcePage: 'Enzyklopädie-Seite', officialReference: 'Externe Referenz', noSources: 'Für diese Frage wurden keine ausreichenden Quellen gefunden.',
      sending: 'Bibliothek wird durchsucht und Quellen werden geprüft...', requestError: 'Der Assistentendienst ist nicht erreichbar. Es werden lokale Suchergebnisse angezeigt, statt eine Antwort zu erfinden.',
      localFound: 'Dies sind die nächstgelegenen Themen und Einträge in Functivo. Öffnen Sie sie für den vollständigen Text und alle Quellen.',
      emptyQuestion: 'Bitte geben Sie zuerst eine Frage ein.', characterLimit: `Fragen sind auf ${MAX_QUESTION} Zeichen begrenzt.`, newConversation: 'Ein neues Gespräch wurde gestartet. Das vorherige wurde nicht gespeichert.',
      apiReady: 'KI-Assistent verbunden', localReady: 'Lokale Suche verfügbar · KI deaktiviert', apiUnavailable: 'Server offline · Lokale Suche verfügbar',
      copy: 'Antwort kopieren', copied: 'Antwort kopiert', modeUnavailable: 'Die Generierung ist nicht aktiviert. Es werden nur Quellen der Enzyklopädie angezeigt.',
      citation: 'Quelle', referenceDate: 'Zuletzt geprüft', answerAuthor: 'Functivo-Assistent', you: 'Sie'
    },
    it: {
      eyebrow: 'FUNCTIVO · ASSISTENTE DI CONOSCENZA', title: 'Interroga il sapere, <em>scopri il contesto.</em>',
      lead: 'Un assistente di conoscenza che ricerca nell’enciclopedia e collega le risposte alle relative fonti, indicando chiaramente eventuali lacune informative.',
      chatName: 'Assistente Functivo', checking: 'Verifica stato del servizio', clear: 'Nuova conversazione',
      welcome: 'Ciao. Fai una domanda e cercherò prima nei contenuti di Functivo. Mostrerò chiaramente le fonti e ti avviserò quando le evidenze disponibili non sono sufficienti.',
      sourceFirst: 'Fonti prima di tutto', privacy: 'Non salvato da Functivo',
      providerPrivacy: 'Quando un provider esterno è attivo, la tua domanda, gli ultimi scambi e brevi estratti dell’enciclopedia vengono inviati a tale provider. Functivo non conserva il testo delle conversazioni; i registri del provider restano soggetti alle sue politiche di conservazione.', tryQuestion: 'Prova a chiedere',
      questionPlaceholder: 'Fai una domanda su un argomento dell’enciclopedia...', sendHint: 'per inviare · Shift + Invio per andare a capo',
      disclaimer: 'I modelli IA possono commettere errori. Verifica le fonti ufficiali prima di prendere decisioni tecniche, finanziarie o legali.',
      knowledgeIndex: 'Libreria di conoscenza', indexedEntries: 'voci disponibili per la ricerca', indexSource: 'Dati locali dell’enciclopedia',
      canHelpWith: 'Posso aiutarti a', capOneTitle: 'Spiegare concetti', capOneText: 'Definizioni e argomenti dell’enciclopedia',
      capTwoTitle: 'Capire prodotti e software', capTwoText: 'Specifiche e versioni documentate',
      capThreeTitle: 'Esplorare le fonti', capThreeText: 'Pagine degli articoli e riferimenti originali',
      scopeNote: 'L’assistente usa la copia attuale dell’enciclopedia. Non naviga sul web in tempo reale e non garantisce che prezzi o versioni siano aggiornati all’istante.',
      openSearch: 'Apri ricerca avanzata', footerText: 'Una piattaforma di conoscenza indipendente che collega le informazioni al loro contesto e alle fonti.',
      explore: 'Esplora', home: 'Home', search: 'Ricerca avanzata', library: 'Libreria di conoscenza',
      assistantLabel: 'Assistente IA', policies: 'Politiche e trasparenza', saved: 'Salvati', rights: 'Tutti i diritti riservati.', backTop: 'Torna su ↑',
      sourceMode: 'Modalità fonti locali · Nessuna risposta IA generata. Avvia il server e attiva un provider per ottenere risposte generate.',
      aiMode: 'Risposta generata sulla base di estratti recuperati da Functivo. Verifica le fonti prima di affidarti ai dettagli.',
      noEvidence: 'Non ho trovato informazioni sufficienti nella libreria attuale di Functivo per rispondere con precisione. Riformula la domanda o usa la ricerca avanzata.',
      sourcesTitle: 'Fonti correlate', sourcePage: 'Pagina dell’enciclopedia', officialReference: 'Riferimento esterno', noSources: 'Non sono state trovate fonti sufficienti per questa domanda.',
      sending: 'Ricerca nella libreria e verifica delle fonti...', requestError: 'Impossibile contattare il servizio dell’assistente. Vengono mostrati i risultati della ricerca locale invece di inventare una risposta.',
      localFound: 'Questi sono gli argomenti e le schede più pertinenti in Functivo. Aprili per consultare il testo completo e le fonti.',
      emptyQuestion: 'Inserisci prima una domanda.', characterLimit: `Le domande hanno un limite di ${MAX_QUESTION} caratteri.`, newConversation: 'È iniziata una nuova conversazione. La precedente non è stata salvata.',
      apiReady: 'Assistente IA connesso', localReady: 'Ricerca locale disponibile · IA disattivata', apiUnavailable: 'Server offline · Ricerca locale disponibile',
      copy: 'Copia risposta', copied: 'Risposta copiata', modeUnavailable: 'La generazione non è attiva. Vengono mostrate solo le fonti dell’enciclopedia.',
      citation: 'Fonte', referenceDate: 'Ultima verifica', answerAuthor: 'Assistente Functivo', you: 'Tu'
    },
    pt: {
      eyebrow: 'FUNCTIVO · ASSISTENTE DE CONHECIMENTO', title: 'Pergunte ao conhecimento, <em>descubra o contexto.</em>',
      lead: 'Um assistente de conhecimento que pesquisa na enciclopédia e liga as respostas às respetivas fontes, identificando claramente eventuais lacunas de informação.',
      chatName: 'Assistente Functivo', checking: 'A verificar o estado do serviço', clear: 'Nova conversa',
      welcome: 'Olá. Faça uma pergunta e pesquisarei primeiro no conteúdo da Functivo. Apresentarei claramente as fontes e avisarei quando as evidências disponíveis não forem suficientes.',
      sourceFirst: 'Fontes em primeiro lugar', privacy: 'Não guardado pela Functivo',
      providerPrivacy: 'Quando um fornecedor externo está ativo, a sua pergunta, as mensagens recentes e excertos limitados da enciclopédia são enviados para esse fornecedor. A Functivo não guarda o texto das conversas; os registos do fornecedor permanecem sujeitos às suas políticas de retenção.', tryQuestion: 'Experimente perguntar',
      questionPlaceholder: 'Faça uma pergunta sobre um tema da enciclopédia...', sendHint: 'para enviar · Shift + Enter para nova linha',
      disclaimer: 'Os modelos de IA podem cometer erros. Verifique as fontes oficiais antes de tomar decisões técnicas, financeiras ou legais.',
      knowledgeIndex: 'Biblioteca de conhecimento', indexedEntries: 'entradas disponíveis para consulta', indexSource: 'Dados locais da enciclopédia',
      canHelpWith: 'Posso ajudar em', capOneTitle: 'Explicar conceitos', capOneText: 'Definições e temas da enciclopédia',
      capTwoTitle: 'Compreender produtos e software', capTwoText: 'Especificações e versões documentadas',
      capThreeTitle: 'Explorar fontes', capThreeText: 'Páginas de artigos e referências originais',
      scopeNote: 'O assistente utiliza a cópia atual da enciclopédia. Não navega na Web em tempo real e não garante que versões ou preços estejam atualizados ao minuto.',
      openSearch: 'Abrir pesquisa avançada', footerText: 'Uma plataforma de conhecimento independente que liga a informação ao seu contexto e fontes.',
      explore: 'Explorar', home: 'Início', search: 'Pesquisa avançada', library: 'Biblioteca de conhecimento',
      assistantLabel: 'Assistente de IA', policies: 'Políticas e transparência', saved: 'Guardados', rights: 'Todos os direitos reservados.', backTop: 'Voltar ao topo ↑',
      sourceMode: 'Modo de fontes locais · Não foi gerada nenhuma resposta de IA. Inicie o servidor e ative um fornecedor para obter respostas geradas.',
      aiMode: 'Resposta gerada com base em excertos recuperados da Functivo. Verifique as fontes antes de confiar nos detalhes.',
      noEvidence: 'Não encontrei informações suficientes na biblioteca atual da Functivo para responder com precisão. Reformule a pergunta ou utilize a pesquisa avançada.',
      sourcesTitle: 'Fontes relacionadas', sourcePage: 'Página da enciclopédia', officialReference: 'Referência externa', noSources: 'Não foram encontradas fontes suficientes para esta pergunta.',
      sending: 'A pesquisar na biblioteca e a verificar as fontes...', requestError: 'Não foi possível contactar o serviço do assistente. A apresentar resultados da pesquisa local em vez de inventar uma resposta.',
      localFound: 'Estes são os temas e registos mais relevantes na Functivo. Abra-os para consultar o texto completo e as fontes.',
      emptyQuestion: 'Escreva primeiro uma pergunta.', characterLimit: `As perguntas estão limitadas a ${MAX_QUESTION} caracteres.`, newConversation: 'Foi iniciada uma nova conversa. A conversa anterior não foi guardada.',
      apiReady: 'Assistente de IA ligado', localReady: 'Pesquisa local disponível · IA desativada', apiUnavailable: 'Servidor offline · Pesquisa local disponível',
      copy: 'Copiar resposta', copied: 'Resposta copiada', modeUnavailable: 'A geração não está ativa. Apenas são apresentadas fontes da enciclopédia.',
      citation: 'Fonte', referenceDate: 'Última verificação', answerAuthor: 'Assistente Functivo', you: 'Tu'
    },
    ru: {
      eyebrow: 'FUNCTIVO · ПОМОЩНИК ПО ЗНАНИЯМ', title: 'Спрашивайте о знаниях, <em>находите контекст.</em>',
      lead: 'Помощник по знаниям, который ищет информацию в энциклопедии и связывает ответы с источниками, честно указывая на нехватку данных.',
      chatName: 'Помощник Functivo', checking: 'Проверка статуса сервиса', clear: 'Новый разговор',
      welcome: 'Здравствуйте. Задайте вопрос, и я сначала выполню поиск по материалам Functivo. Я чётко покажу источники и сообщу, если данных недостаточно.',
      sourceFirst: 'Сначала источники', privacy: 'Не сохраняется в Functivo',
      providerPrivacy: 'При включении внешнего провайдера ваш вопрос, последние сообщения диалога и ограниченные фрагменты энциклопедии передаются этому провайдеру. Functivo не хранит текст переписки; журналы провайдера регулируются его политикой хранения.', tryQuestion: 'Попробуйте спросить',
      questionPlaceholder: 'Задайте вопрос о теме из энциклопедии...', sendHint: 'для отправки · Shift + Enter для новой строки',
      disclaimer: 'Модели ИИ могут ошибаться. Проверяйте официальные источники перед принятием технических, финансовых или юридических решений.',
      knowledgeIndex: 'Библиотека знаний', indexedEntries: 'записей доступно для поиска', indexSource: 'Локальные данные энциклопедии',
      canHelpWith: 'Чем я могу помочь', capOneTitle: 'Объяснять понятия', capOneText: 'Определения и темы энциклопедии',
      capTwoTitle: 'Разбираться в продуктах и программах', capTwoText: 'Документированные характеристики и версии',
      capThreeTitle: 'Изучать источники', capThreeText: 'Страницы статей и оригинальные ссылки',
      scopeNote: 'Помощник использует текущий снимок энциклопедии. Он не просматривает интернет в реальном времени и не гарантирует актуальность цен или версий на текущий момент.',
      openSearch: 'Открыть расширенный поиск', footerText: 'Независимая платформа знаний, связывающая информацию с контекстом и источниками.',
      explore: 'Обзор', home: 'Главная', search: 'Расширенный поиск', library: 'Библиотека знаний',
      assistantLabel: 'ИИ-помощник', policies: 'Политики и прозрачность', saved: 'Сохранённое', rights: 'Все права защищены.', backTop: 'Наверх ↑',
      sourceMode: 'Режим локальных источников · Ответ ИИ не генерировался. Запустите сервер помощника и включите провайдер модели для генерации ответов.',
      aiMode: 'Ответ сформирован на основе найденных фрагментов Functivo. Проверяйте источники перед использованием подробностей.',
      noEvidence: 'В текущей библиотеке Functivo недостаточно сведений для точного ответа. Переформулируйте вопрос или воспользуйтесь расширенным поиском.',
      sourcesTitle: 'Связанные источники', sourcePage: 'Страница энциклопедии', officialReference: 'Внешняя ссылка', noSources: 'Для этого вопроса не найдено достаточных источников.',
      sending: 'Поиск по библиотеке и проверка источников...', requestError: 'Не удалось подключиться к сервису помощника. Показываю результаты локального поиска вместо выдуманного ответа.',
      localFound: 'Вот наиболее близкие темы и записи в Functivo. Откройте их, чтобы изучить полный текст и источники.',
      emptyQuestion: 'Сначала введите вопрос.', characterLimit: `Максимальная длина вопроса — ${MAX_QUESTION} символов.`, newConversation: 'Начат новый разговор. Предыдущая переписка не сохранена.',
      apiReady: 'ИИ-помощник подключён', localReady: 'Локальный поиск доступен · ИИ отключён', apiUnavailable: 'Сервер недоступен · Локальный поиск работает',
      copy: 'Копировать ответ', copied: 'Ответ скопирован', modeUnavailable: 'Генерация отключена. Показаны только источники энциклопедии.',
      citation: 'Источник', referenceDate: 'Последняя проверка', answerAuthor: 'Помощник Functivo', you: 'Вы'
    },
    zh: {
      eyebrow: 'FUNCTIVO · 知识助手', title: '向知识提问，<em>发现脉络。</em>',
      lead: '基于百科内容检索并将答案与来源关联的知识助手，并清晰说明信息不足之处。',
      chatName: 'Functivo 助手', checking: '正在检查服务状态', clear: '新对话',
      welcome: '你好。请输入你的问题，我会先在 Functivo 内容中检索。我会清晰列出参考来源，如现有证据不足也会如实告知。',
      sourceFirst: '来源优先', privacy: 'Functivo 不保存对话',
      providerPrivacy: '启用外部模型服务时，你的问题、近期对话上下文以及有限的百科摘录将发送给该服务商。Functivo 不保存对话文本；服务商日志受其自身保留策略约束。', tryQuestion: '试试提问',
      questionPlaceholder: '输入关于百科主题的问题...', sendHint: '发送 · Shift + Enter 换行',
      disclaimer: 'AI 模型可能出错。在作出技术、财务或法律决策前，请查阅官方来源。',
      knowledgeIndex: '知识库', indexedEntries: '条可供检索的知识条目', indexSource: '本地百科数据',
      canHelpWith: '我可以帮你', capOneTitle: '解释概念', capOneText: '百科定义与主题',
      capTwoTitle: '了解产品与软件', capTwoText: '已记录的规格与版本',
      capThreeTitle: '探索参考来源', capThreeText: '词条页面与原始参考资料',
      scopeNote: '本助手基于当前百科快照，不会实时浏览互联网，也不保证版本或价格为最新状态。',
      openSearch: '打开高级搜索', footerText: '独立的知识平台，将信息与其背景和来源相连。',
      explore: '探索', home: '首页', search: '高级搜索', library: '内容目录',
      assistantLabel: 'AI 助手', policies: '政策与透明度', saved: '已保存', rights: '保留所有权利。', backTop: '返回顶部 ↑',
      sourceMode: '本地来源模式 · 未生成 AI 回答。请启动助手服务并启用模型服务商以获得生成式回答。',
      aiMode: '基于检索到的 Functivo 摘录生成的回答。依赖细节前请先核对来源。',
      noEvidence: '当前 Functivo 知识库中没有足够信息进行准确回答。请换一种问法或使用高级搜索。',
      sourcesTitle: '相关来源', sourcePage: '百科页面', officialReference: '外部参考', noSources: '未找到与该问题充分相关的来源。',
      sending: '正在检索知识库并核查来源...', requestError: '无法连接助手服务。正在展示本地搜索结果，而非编造答案。',
      localFound: '以下是 Functivo 中最接近的主题与记录。打开它们即可查看完整内容与参考来源。',
      emptyQuestion: '请先输入问题。', characterLimit: `问题长度上限为 ${MAX_QUESTION} 个字符。`, newConversation: '已开始新对话。上一轮对话未被保存。',
      apiReady: 'AI 助手已连接', localReady: '本地搜索可用 · AI 已禁用', apiUnavailable: '服务离线 · 本地搜索可用',
      copy: '复制回答', copied: '已复制回答', modeUnavailable: '生成服务未启用，此处仅展示百科来源。',
      citation: '来源', referenceDate: '最后核查', answerAuthor: 'Functivo 助手', you: '你'
    },
    ja: {
      eyebrow: 'FUNCTIVO · 知識アシスタント', title: '知識に問いかけ、<em>つながりを見つける。</em>',
      lead: '百科の内容を検索し、回答をソースに結び付け、情報が不足している場合も明確に示す知識アシスタントです。',
      chatName: 'Functivo アシスタント', checking: 'サービス状態を確認中', clear: '新しい会話',
      welcome: 'こんにちは。質問を入力すると、まず Functivo の内容を検索します。参考ソースを明示し、十分な根拠がない場合はその旨をお知らせします。',
      sourceFirst: 'ソース優先', privacy: 'Functivo は会話を保存しません',
      providerPrivacy: '外部モデルサービスが有効な場合、質問・直近の会話文脈・限定的な抜粋が提供元へ送信されます。Functivo 自体は会話文を保存しません。', tryQuestion: '質問の例',
      questionPlaceholder: '百科のテーマについて質問を入力...', sendHint: '送信 · Shift + Enter で改行',
      disclaimer: 'AI モデルは誤る場合があります。技術・財務・法務上の判断前に必ず公式ソースを確認してください。',
      knowledgeIndex: '知識ライブラリ', indexedEntries: '件の検索可能な知識項目', indexSource: 'ローカル百科データ',
      canHelpWith: 'お手伝いできること', capOneTitle: '概念の説明', capOneText: '百科の定義とトピック',
      capTwoTitle: '製品とソフトの理解', capTwoText: '記録された仕様とバージョン',
      capThreeTitle: '参考ソースの探索', capThreeText: '項目ページと一次資料',
      scopeNote: 'このアシスタントは現在の百科スナップショットに基づき、インターネットをリアルタイム閲覧しません。',
      openSearch: '詳細検索を開く', footerText: '情報を文脈とソースに結び付ける独立した知識プラットフォーム。',
      explore: '探索', home: 'ホーム', search: '詳細検索', library: '内容一覧',
      assistantLabel: 'AI アシスタント', policies: 'ポリシーと透明性', saved: '保存済み', rights: '無断転載を禁じます。', backTop: 'トップへ戻る ↑',
      sourceMode: 'ローカルソースモード · AI 回答は生成されていません。生成回答にはアシスタントサービスとモデル設定が必要です。',
      aiMode: '取得した Functivo の抜粋に基づく回答です。詳細はソースでご確認ください。',
      noEvidence: '現在の Functivo 知識ベースには正確に回答するための十分な情報がありません。別の表現や詳細検索をお試しください。',
      sourcesTitle: '関連ソース', sourcePage: '百科ページ', officialReference: '外部リファレンス', noSources: '十分に一致するソースが見つかりませんでした。',
      sending: '知識ベースを検索してソースを確認中...', requestError: 'アシスタントサービスに接続できません。推測せずローカル検索結果を表示しています。',
      localFound: 'Functivo 内で最も近いトピックと項目です。開くと全文と参考ソースを確認できます。',
      emptyQuestion: 'まず質問を入力してください。', characterLimit: `質問は最大 ${MAX_QUESTION} 文字までです。`, newConversation: '新しい会話を開始しました。以前の会話は保存されていません。',
      apiReady: 'AI アシスタント接続済み', localReady: 'ローカル検索利用可能 · AI 無効', apiUnavailable: 'サービスオフライン · ローカル検索利用可能',
      copy: '回答をコピー', copied: '回答をコピーしました', modeUnavailable: '生成機能は無効です。百科ソースのみ表示します。',
      citation: 'ソース', referenceDate: '最終確認', answerAuthor: 'Functivo アシスタント', you: 'あなた'
    },
    ko: {
      eyebrow: 'FUNCTIVO · 지식 어시스턴트', title: '지식에 묻고, <em>맥락을 발견하세요.</em>',
      lead: '백과사전 콘텐츠를 검색해 답변을 출처와 연결하고, 자료가 부족한 경우에도 이를 명확하게 안내하는 지식 어시스턴트입니다.',
      chatName: 'Functivo 어시스턴트', checking: '서비스 상태 확인 중', clear: '새 대화',
      welcome: '안녕하세요. 질문을 입력하시면 먼저 Functivo 콘텐츠에서 검색합니다. 참고 출처를 명확히 표시하고, 충분한 근거가 없을 때는 그대로 안내해 드립니다.',
      sourceFirst: '출처 우선', privacy: 'Functivo는 대화를 저장하지 않습니다',
      providerPrivacy: '외부 모델 공급자가 활성화된 경우 질문과 최근 대화 문맥 및 제한된 백과사전 발췌 내용이 해당 공급자에게 전송됩니다. Functivo 자체는 대화 텍스트를 저장하지 않습니다.', tryQuestion: '질문 예시',
      questionPlaceholder: '백과사전 주제에 대해 질문해 보세요...', sendHint: '전송 · Shift + Enter로 줄바꿈',
      disclaimer: 'AI 모델은 오류가 발생할 수 있습니다. 기술·재무·법률 관련 결정 전 반드시 공식 출처를 확인하세요.',
      knowledgeIndex: '지식 라이브러리', indexedEntries: '개 검색 가능한 지식 항목', indexSource: '로컬 백과사전 데이터',
      canHelpWith: '도와드릴 수 있는 작업', capOneTitle: '개념 설명', capOneText: '백과사전 정의 및 핵심 주제',
      capTwoTitle: '제품 및 소프트웨어 이해', capTwoText: '문서화된 사양 및 출시 버전',
      capThreeTitle: '참고 출처 탐색', capThreeText: '항목 페이지 및 원문 출처 링크',
      scopeNote: '이 어시스턴트는 현재 백과사전 스냅샷을 기반으로 작동하며, 실시간 웹 브라우징을 수행하지 않습니다.',
      openSearch: '고급 검색 열기', footerText: '정보를 맥락과 공식 출처에 연결하는 독립 지식 플랫폼.',
      explore: '탐색', home: '홈', search: '고급 검색', library: '콘텐츠 디렉터리',
      assistantLabel: 'AI 어시스턴트', policies: '정책 및 투명성', saved: '저장됨', rights: '모든 권리 보유.', backTop: '맨 위로 ↑',
      sourceMode: '로컬 출처 모드 · AI 답변이 생성되지 않았습니다. 생성형 답변을 이용하려면 어시스턴트 서버와 모델 공급자를 활성화하세요.',
      aiMode: '검색된 Functivo 발췌 내용을 바탕으로 생성된 답변입니다. 세부 사항을 활용하기 전에 출처를 확인하세요.',
      noEvidence: '현재 Functivo 지식 라이브러리에서 정확하게 답변할 수 있는 충분한 정보를 찾지 못했습니다. 질문을 다르게 표현하거나 고급 검색을 이용해 보세요.',
      sourcesTitle: '관련 출처', sourcePage: '백과사전 페이지', officialReference: '외부 참고 자료', noSources: '이 질문에 대해 충분히 일치하는 출처를 찾지 못했습니다.',
      sending: '라이브러리를 검색하고 출처를 확인하는 중...', requestError: '어시스턴트 서비스에 연결할 수 없습니다. 임의의 답변 대신 로컬 검색 결과를 표시합니다.',
      localFound: 'Functivo에서 가장 근접하게 일치하는 주제와 항목입니다. 열어서 전체 본문과 출처를 확인하세요.',
      emptyQuestion: '먼저 질문을 입력해 주세요.', characterLimit: `질문은 최대 ${MAX_QUESTION}자까지 입력할 수 있습니다.`, newConversation: '새 대화를 시작했습니다. 이전 대화 내용은 저장되지 않았습니다.',
      apiReady: 'AI 어시스턴트 연결됨', localReady: '로컬 검색 가능 · AI 비활성화', apiUnavailable: '서버 오프라인 · 로컬 검색 가능',
      copy: '답변 복사', copied: '답변이 복사되었습니다', modeUnavailable: '생성 기능이 비활성화되어 있습니다. 백과사전 출처만 표시됩니다.',
      citation: '출처', referenceDate: '최종 확인', answerAuthor: 'Functivo 어시스턴트', you: '사용자'
    },
    hi: {
      kicker: 'ज्ञान सहायक · स्रोत-आधारित खोज',
      title: '<em>ज्ञान सहायक</em>',
      subtitle: 'सत्यापित Functivo ज्ञानकोश से प्रश्न पूछें। उत्तर उपलब्ध स्रोतों के आधार पर तैयार किए जाते हैं और हर दावा सीधे संदर्भ से जुड़ा होता है।',
      backHome: 'मुख्य पृष्ठ', navCatalog: 'सूची', navSearch: 'खोज', navExplorer: 'अन्वेषक', navSaved: 'सहेजे गए',
      aiMode: 'AI सहायक · स्रोतों पर आधारित उत्तर',
      sourceMode: 'केवल स्रोत मोड · बिना AI निर्माण के विश्वकोश परिणाम',
      noEvidence: 'Functivo के वर्तमान स्रोतों में इसका पर्याप्त प्रमाण नहीं मिला। अनुमान लगाने के बजाय, संबंधित खोज शब्द आज़माएँ या सूची ब्राउज़ करें।',
      sourcesTab: 'संबंधित स्रोत', knowledgeCount: 'अनुक्रमित रिकॉर्ड',
      suggestionTitle: 'प्रयास करने के लिए प्रश्न',
      clear: 'नई बातचीत', inputHint: 'भेजने के लिए Enter और नई पंक्ति के लिए Shift+Enter दबाएँ।',
      privacy: 'आपका प्रश्न स्थानीय सूची और सुरक्षित सर्वर रूट के माध्यम से संसाधित किया जाता है। व्यक्तिगत डेटा दर्ज न करें।',
      questionPlaceholder: 'किसी विषय, सॉफ्टवेयर, ड्राइवर या तकनीकी अवधारणा के बारे में पूछें...',
      sourcesTitle: 'संबंधित स्रोत', sourcePage: 'विश्वकोश पृष्ठ', officialReference: 'बाहरी संदर्भ', noSources: 'इस प्रश्न के लिए पर्याप्त मेल खाने वाले स्रोत नहीं मिले।',
      sending: 'ज्ञानकोश खोजा जा रहा है और स्रोत जाँचे जा रहे हैं...', requestError: 'सहायक सेवा से संपर्क नहीं हो सका। अनुमानित उत्तर के बजाय स्थानीय खोज परिणाम दिखाए जा रहे हैं।',
      localFound: 'Functivo में सबसे निकट मेल खाने वाले विषय और रिकॉर्ड। पूरा पाठ और स्रोत देखने के लिए इन्हें खोलें।',
      emptyQuestion: 'कृपया पहले अपना प्रश्न दर्ज करें।', characterLimit: `प्रश्न अधिकतम ${MAX_QUESTION} अक्षरों का हो सकता है।`, newConversation: 'नई बातचीत शुरू हो गई है। पिछला संवाद सहेजा नहीं गया।',
      apiReady: 'AI सहायक जुड़ा है', localReady: 'स्थानीय खोज उपलब्ध · AI निष्क्रिय', apiUnavailable: 'सर्वर ऑफ़लाइन · स्थानीय खोज उपलब्ध',
      copy: 'उत्तर कॉपी करें', copied: 'उत्तर कॉपी हो गया', modeUnavailable: 'निर्माण सुविधा निष्क्रिय है। केवल विश्वकोश स्रोत दिखाए जा रहे हैं।',
      citation: 'स्रोत', referenceDate: 'अंतिम जाँच', answerAuthor: 'Functivo सहायक', you: 'आप'
    },
    bn: {
      eyebrow: 'FUNCTIVO · KNOWLEDGE ASSISTANT',
      title: 'জ্ঞানকে জিজ্ঞাসা করুন, <em>প্রেক্ষাপট আবিষ্কার করুন।</em>',
      lead: 'একটি জ্ঞান সহায়ক যা বিশ্বকোষে অনুসন্ধান করে এবং উত্তরগুলোকে তাদের উৎসের সঙ্গে যুক্ত করে, পাশাপাশি তথ্যের ঘাটতিও স্পষ্টভাবে জানায়।',
      chatName: 'Functivo সহায়ক',
      checking: 'সেবা যাচাই করা হচ্ছে',
      clear: 'নতুন কথোপকথন',
      welcome: 'স্বাগতম, আপনার প্রশ্ন লিখুন এবং আমি প্রথমে Functivo-এর বিষয়বস্তুর মধ্যে অনুসন্ধান করব। তথ্যসূত্র স্পষ্টভাবে দেখাব, আর পর্যাপ্ত তথ্য না থাকলে তা জানিয়ে দেব।',
      sourceFirst: 'তথ্যসূত্র সবার আগে',
      privacy: 'আমরা কথোপকথন স্থানীয়ভাবে সংরক্ষণ করি না',
      providerPrivacy: 'বাহ্যিক সরবরাহকারী সক্রিয় থাকলে, আপনার প্রশ্ন, সাম্প্রতিক কথোপকথনের প্রেক্ষাপট এবং বিশ্বকোষের সীমিত অংশ সেখানে পাঠানো হয়। Functivo কথোপকথনের পাঠ্য সংরক্ষণ করে না; সরবরাহকারীর লগ তাদের নিজস্ব সংরক্ষণ নীতির অধীনে থাকে।',
      tryQuestion: 'প্রশ্ন করে দেখুন',
      questionPlaceholder: 'বিশ্বকোষের কোনো বিষয়, সফটওয়্যার, ড্রাইভার বা প্রযুক্তিগত ধারণা সম্পর্কে জিজ্ঞাসা করুন...',
      sendHint: 'পাঠাতে Enter · নতুন লাইনের জন্য Shift + Enter',
      disclaimer: 'কৃত্রিম বুদ্ধিমত্তার মডেল ভুল করতে পারে। কারিগরি, আর্থিক বা আইনি সিদ্ধান্তের আগে অফিশিয়াল উৎস যাচাই করুন।',
      knowledgeIndex: 'জ্ঞান গ্রন্থাগার',
      indexedEntries: 'অনুসন্ধানযোগ্য জ্ঞান উপাদান',
      indexSource: 'স্থানীয় বিশ্বকোষ ডেটা',
      canHelpWith: 'আমি যে বিষয়ে সহায়তা করতে পারি',
      capOneTitle: 'ধারণা ব্যাখ্যা',
      capOneText: 'বিশ্বকোষের সংজ্ঞা ও বিষয়সমূহ',
      capTwoTitle: 'পণ্য ও সফটওয়্যার বোঝা',
      capTwoText: 'যাচাইকৃত বৈশিষ্ট্য ও সংস্করণ',
      capThreeTitle: 'উৎস অন্বেষণ',
      capThreeText: 'মূল পাতা ও তথ্যসূত্রের লিংক',
      scopeNote: 'সহায়কটি বিশ্বকোষের বর্তমান তথ্যের ওপর নির্ভর করে। এটি সরাসরি ইন্টারনেট ব্রাউজ করে না এবং সংস্করণ বা মূল্য তাৎক্ষণিকভাবে হালনাগাদ থাকার নিশ্চয়তা দেয় না।',
      openSearch: 'উন্নত অনুসন্ধান খুলুন',
      footerText: 'একটি স্বাধীন জ্ঞান প্ল্যাটফর্ম, যা তথ্যকে তার প্রেক্ষাপট ও উৎসের সঙ্গে যুক্ত করে।',
      explore: 'অন্বেষণ',
      home: 'মূল পাতা',
      search: 'উন্নত অনুসন্ধান',
      library: 'বিষয়বস্তুর তালিকা',
      assistantLabel: 'জ্ঞান সহায়ক',
      policies: 'নীতিমালা ও স্বচ্ছতা',
      saved: 'সংরক্ষিত',
      rights: 'সর্বস্বত্ব সংরক্ষিত।',
      backTop: 'উপরে ফিরে যান ↑',
      kicker: 'জ্ঞান সহায়ক · উৎস-ভিত্তিক অনুসন্ধান',
      subtitle: 'যাচাইকৃত Functivo জ্ঞানভাণ্ডার থেকে প্রশ্ন করুন। উপলব্ধ উৎসের ভিত্তিতে উত্তর তৈরি করা হয় এবং প্রতিটি দাবি সরাসরি তথ্যসূত্রের সঙ্গে যুক্ত থাকে।',
      backHome: 'মূল পাতা', navCatalog: 'তালিকা', navSearch: 'অনুসন্ধান', navExplorer: 'এক্সপ্লোরার', navSaved: 'সংরক্ষিত',
      aiMode: 'কৃত্রিম বুদ্ধিমত্তা সহায়ক · উৎসের ভিত্তিতে উত্তর',
      sourceMode: 'স্থানীয় উৎস মোড · কৃত্রিম বুদ্ধিমত্তার উত্তর ছাড়া বিশ্বকোষের ফলাফল দেখানো হচ্ছে।',
      noEvidence: 'বর্তমান Functivo বিষয়বস্তুতে সঠিকভাবে উত্তর দেওয়ার মতো পর্যাপ্ত তথ্য পাওয়া যায়নি। অনুগ্রহ করে প্রশ্নটি অন্যভাবে লিখুন বা উন্নত অনুসন্ধান ব্যবহার করুন।',
      sourcesTab: 'সংশ্লিষ্ট উৎস', knowledgeCount: 'সূচিবদ্ধ রেকর্ড',
      suggestionTitle: 'প্রশ্ন করে দেখুন',
      inputHint: 'পাঠাতে Enter এবং নতুন লাইনের জন্য Shift+Enter চাপুন।',
      sourcesTitle: 'সংশ্লিষ্ট উৎসসমূহ', sourcePage: 'বিশ্বকোষের পাতা', officialReference: 'বাহ্যিক তথ্যসূত্র', noSources: 'এই প্রশ্নের জন্য পর্যাপ্ত মিল থাকা উৎস পাওয়া যায়নি।',
      sending: 'বিশ্বকোষে অনুসন্ধান ও উৎস যাচাই করা হচ্ছে...',
      requestError: 'সহায়ক সেবার সঙ্গে সংযোগ করা যায়নি। অনুমানভিত্তিক উত্তরের বদলে স্থানীয় অনুসন্ধানের ফলাফল দেখানো হচ্ছে।',
      localFound: 'Functivo গ্রন্থাগারে সবচেয়ে কাছাকাছি মিলে যাওয়া বিষয় ও রেকর্ডগুলো নিচে দেওয়া হলো। সম্পূর্ণ লেখা ও উৎস দেখতে সেগুলো খুলুন।',
      emptyQuestion: 'অনুগ্রহ করে প্রথমে একটি প্রশ্ন লিখুন।',
      characterLimit: `প্রশ্নের সর্বোচ্চ দৈর্ঘ্য ${MAX_QUESTION} অক্ষর।`,
      newConversation: 'নতুন কথোপকথন শুরু হয়েছে। আগের কথোপকথন সংরক্ষিত হয়নি।',
      apiReady: 'জ্ঞান সহায়ক সংযুক্ত আছে',
      localReady: 'স্থানীয় অনুসন্ধান চালু · কৃত্রিম বুদ্ধিমত্তা নিষ্ক্রিয়',
      apiUnavailable: 'সার্ভার বিচ্ছিন্ন · স্থানীয় অনুসন্ধান চালু',
      copy: 'উত্তর অনুলিপি করুন', copied: 'উত্তর অনুলিপি করা হয়েছে',
      modeUnavailable: 'তৈরি করার সুবিধা নিষ্ক্রিয় আছে। এখানে কেবল বিশ্বকোষের উৎস দেখানো হচ্ছে।',
      citation: 'উৎস', referenceDate: 'সর্বশেষ যাচাই', answerAuthor: 'Functivo সহায়ক', you: 'আপনি'
    },
    tr: {
      eyebrow: 'FUNCTIVO · BİLGİ ASİSTANI',
      title: 'Bilgiye sorun, <em>bağlamı keşfedin.</em>',
      lead: 'Ansiklopedide arama yapan, yanıtları kaynaklarına bağlayan ve bilgi eksikliklerini açıkça belirten bir bilgi asistanı.',
      chatName: 'Functivo Asistanı',
      checking: 'Hizmet kontrol ediliyor',
      clear: 'Yeni sohbet',
      welcome: 'Hoş geldiniz, sorunuzu yazın; önce Functivo içeriğinde arama yapayım. Kaynakları açıkça göstereceğim ve yeterli kanıt yoksa bunu belirteceğim.',
      sourceFirst: 'Önce kaynak',
      privacy: 'Sohbetleri yerel olarak saklamıyoruz',
      providerPrivacy: 'Harici bir sağlayıcı etkinse, sorunuz, son sohbet bağlamınız ve ansiklopedinin sınırlı bölümleri oraya gönderilir. Functivo sohbet metnini saklamaz; sağlayıcı günlükleri kendi saklama politikasına tabidir.',
      tryQuestion: 'Bir soru deneyin',
      questionPlaceholder: 'Bir ansiklopedi konusu, yazılım, sürücü veya teknik kavram hakkında sorun...',
      sendHint: 'Göndermek için Enter · Yeni satır için Shift + Enter',
      disclaimer: 'Yapay zeka modelleri hata yapabilir. Teknik, finansal veya hukuki kararlardan önce resmi kaynakları doğrulayın.',
      knowledgeIndex: 'Bilgi kütüphanesi',
      indexedEntries: 'aranabilir bilgi öğesi',
      indexSource: 'Yerel ansiklopedi verileri',
      canHelpWith: 'Yardımcı olabileceğim konular',
      capOneTitle: 'Kavramları açıklama',
      capOneText: 'Ansiklopedi tanımları ve konuları',
      capTwoTitle: 'Ürün ve yazılım anlama',
      capTwoText: 'Doğrulanmış özellikler ve sürümler',
      capThreeTitle: 'Kaynakları keşfetme',
      capThreeText: 'İlgili sayfalar ve referans bağlantıları',
      scopeNote: 'Asistan ansiklopedinin mevcut içeriğine dayanır. Canlı internet taraması yapmaz ve sürüm veya fiyatların anlık güncel olduğunu garanti etmez.',
      openSearch: 'Gelişmiş aramayı aç',
      footerText: 'Bilgiyi bağlamına ve kaynaklarına bağlayan bağımsız bir bilgi platformu.',
      explore: 'Keşfet',
      home: 'Ana sayfa',
      search: 'Gelişmiş arama',
      library: 'İçerik dizini',
      assistantLabel: 'Bilgi asistanı',
      policies: 'Politikalar ve şeffaflık',
      saved: 'Kaydedilenler',
      rights: 'Tüm hakları saklıdır.',
      backTop: 'Yukarı çık ↑',
      kicker: 'BİLGİ ASİSTANI · KAYNAK TEMELLİ ARAMA',
      subtitle: 'Doğrulanmış Functivo bilgi deposuna sorun. Yanıtlar mevcut kaynaklara dayanır ve her iddia doğrudan referanslarla bağlantılıdır.',
      backHome: 'Ana sayfa', navCatalog: 'Dizin', navSearch: 'Arama', navExplorer: 'Gezgin', navSaved: 'Kaydedilenler',
      aiMode: 'Yapay zeka asistanı · kaynak temelli yanıtlar',
      sourceMode: 'Yerel kaynak modu · yapay zeka yanıtı olmadan ansiklopedi sonuçları gösteriliyor.',
      noEvidence: 'Mevcut Functivo içeriğinde güvenilir bir yanıt için yeterli kanıt bulunamadı. Lütfen sorunuzu yeniden ifade edin veya gelişmiş aramayı kullanın.',
      sourcesTab: 'İlgili kaynaklar', knowledgeCount: 'dizinlenmiş kayıt',
      suggestionTitle: 'Bir soru deneyin',
      inputHint: 'Göndermek için Enter, yeni satır için Shift+Enter tuşuna basın.',
      sourcesTitle: 'İlgili kaynaklar', sourcePage: 'Ansiklopedi sayfası', officialReference: 'Harici referans', noSources: 'Bu soru için yeterli eşleşen kaynak bulunamadı.',
      sending: 'Ansiklopedide arama yapılıyor ve kaynaklar kontrol ediliyor...',
      requestError: 'Asistan hizmetine ulaşılamadı. Tahmine dayalı yanıt yerine yerel arama sonuçları gösteriliyor.',
      localFound: 'Functivo kütüphanesinde en yakın eşleşen konu ve kayıtlar aşağıdadır. Tam metin ve kaynaklar için onları açın.',
      emptyQuestion: 'Lütfen önce bir soru yazın.',
      characterLimit: `Soru en fazla ${MAX_QUESTION} karakter olabilir.`,
      newConversation: 'Yeni bir sohbet başlatıldı. Önceki sohbet kaydedilmedi.',
      apiReady: 'Bilgi asistanı bağlı',
      localReady: 'Yerel arama etkin · yapay zeka devre dışı',
      apiUnavailable: 'Sunucu bağlantısı kesik · yerel arama etkin',
      copy: 'Yanıtı kopyala', copied: 'Yanıt kopyalandı',
      modeUnavailable: 'Üretim özelliği devre dışı. Burada yalnızca ansiklopedi kaynakları gösteriliyor.',
      citation: 'Kaynak', referenceDate: 'Son kontrol', answerAuthor: 'Functivo Asistanı', you: 'Siz'
    },
    id: {
      eyebrow: 'FUNCTIVO · ASISTEN PENGETAHUAN',
      title: 'Tanyakan pengetahuan, <em>temukan konteksnya.</em>',
      lead: 'Asisten pengetahuan yang menelusuri ensiklopedia dan menautkan jawaban ke referensinya, sekaligus menjelaskan dengan jujur ketika informasi belum mencukupi.',
      chatName: 'Asisten Functivo',
      checking: 'Memeriksa status layanan',
      clear: 'Percakapan baru',
      welcome: 'Halo. Ajukan pertanyaan dan saya akan menelusuri konten Functivo terlebih dahulu. Saya akan menampilkan referensi secara jelas dan memberi tahu jika bukti yang tersedia belum mencukupi.',
      sourceFirst: 'Sumber utama',
      privacy: 'Tidak disimpan oleh Functivo',
      providerPrivacy: 'Saat penyedia eksternal aktif, pertanyaan Anda, konteks percakapan terbaru, dan cuplikan terbatas ensiklopedia dikirimkan ke penyedia tersebut. Functivo tidak menyimpan teks percakapan; log penyedia tunduk pada kebijakan penyimpanannya.',
      tryQuestion: 'Coba tanyakan',
      questionPlaceholder: 'Tanyakan topik ensiklopedia, perangkat lunak, driver, atau konsep teknis...',
      sendHint: 'Enter untuk mengirim · Shift + Enter untuk baris baru',
      disclaimer: 'Model AI dapat membuat kekeliruan. Periksa sumber resmi sebelum mengambil keputusan teknis, keuangan, atau hukum.',
      knowledgeIndex: 'Pustaka pengetahuan',
      indexedEntries: 'entri pengetahuan tersedia untuk ditelusuri',
      indexSource: 'Data ensiklopedia lokal',
      canHelpWith: 'Saya dapat membantu Anda dengan',
      capOneTitle: 'Menjelaskan konsep',
      capOneText: 'Definisi dan topik ensiklopedia',
      capTwoTitle: 'Memahami produk dan perangkat lunak',
      capTwoText: 'Spesifikasi dan versi terdokumentasi',
      capThreeTitle: 'Menjelajahi referensi',
      capThreeText: 'Halaman artikel dan rujukan asli',
      scopeNote: 'Asisten menggunakan salinan ensiklopedia saat ini. Asisten tidak menjelajah web secara langsung dan tidak menjamin versi atau harga selalu mutakhir seketika.',
      openSearch: 'Buka pencarian lanjutan',
      footerText: 'Platform pengetahuan independen yang menghubungkan informasi dengan konteks dan sumbernya.',
      explore: 'Jelajahi',
      home: 'Beranda',
      search: 'Pencarian lanjutan',
      library: 'Direktori konten',
      assistantLabel: 'Asisten AI',
      policies: 'Kebijakan & transparansi',
      saved: 'Tersimpan',
      rights: 'Seluruh hak cipta dilindungi.',
      backTop: 'Kembali ke atas ↑',
      kicker: 'ASISTEN PENGETAHUAN · PENCARIAN BERBASIS SUMBER',
      subtitle: 'Ajukan pertanyaan ke repositori pengetahuan Functivo yang terverifikasi. Jawaban disusun dari sumber yang tersedia dan setiap klaim tertaut ke referensi.',
      backHome: 'Beranda', navCatalog: 'Direktori', navSearch: 'Pencarian', navExplorer: 'Penjelajah', navSaved: 'Tersimpan',
      aiMode: 'Asisten AI · jawaban berbasis sumber',
      sourceMode: 'Mode sumber lokal · Menampilkan hasil ensiklopedia tanpa jawaban buatan AI.',
      noEvidence: 'Saya belum menemukan informasi yang cukup di pustaka Functivo saat ini untuk menjawab secara akurat. Coba ubah kalimat pertanyaan atau gunakan pencarian lanjutan.',
      sourcesTab: 'Sumber terkait', knowledgeCount: 'entri terindeks',
      suggestionTitle: 'Coba tanyakan',
      inputHint: 'Tekan Enter untuk mengirim dan Shift+Enter untuk baris baru.',
      sourcesTitle: 'Sumber terkait', sourcePage: 'Halaman ensiklopedia', officialReference: 'Referensi eksternal', noSources: 'Tidak ditemukan sumber yang cukup relevan untuk pertanyaan ini.',
      sending: 'Menelusuri pustaka dan memeriksa sumber...',
      requestError: 'Layanan asisten tidak dapat dijangkau. Menampilkan hasil pencarian lokal alih-alih mengarang jawaban.',
      localFound: 'Berikut topik dan entri terdekat yang cocok di Functivo. Buka untuk membaca teks lengkap dan referensinya.',
      emptyQuestion: 'Silakan ketik pertanyaan terlebih dahulu.',
      characterLimit: `Pertanyaan dibatasi maksimal ${MAX_QUESTION} karakter.`,
      newConversation: 'Percakapan baru dimulai. Percakapan sebelumnya tidak disimpan.',
      apiReady: 'Asisten AI terhubung',
      localReady: 'Pencarian lokal tersedia · AI nonaktif',
      apiUnavailable: 'Server luring · Pencarian lokal tersedia',
      copy: 'Salin jawaban', copied: 'Jawaban disalin',
      modeUnavailable: 'Fitur generasi tidak aktif. Hanya sumber ensiklopedia yang ditampilkan di sini.',
      citation: 'Sumber', referenceDate: 'Terakhir diperiksa', answerAuthor: 'Asisten Functivo', you: 'Anda'
    },
    ur: {
      eyebrow: 'FUNCTIVO · علمی معاون',
      title: 'علم سے پوچھیں، <em>سیاق و سباق جانیں۔</em>',
      lead: 'ایک علمی معاون جو دائرۃ المعارف میں تلاش کرتا ہے، جوابات کو حوالہ جات سے جوڑتا ہے اور معلومات ناکافی ہونے پر صاف بتاتا ہے۔',
      chatName: 'Functivo معاون',
      checking: 'سروس کی حالت چیک کی جا رہی ہے',
      clear: 'نئی گفتگو',
      welcome: 'سلام! کوئی سوال پوچھیں اور میں پہلے Functivo کے مواد میں تلاش کروں گا۔ میں حوالہ جات واضح طور پر دکھاؤں گا اور ثبوت ناکافی ہونے پر آگاہ کروں گا۔',
      sourceFirst: 'پہلے ماخذ',
      privacy: 'Functivo کی طرف سے محفوظ نہیں کیا جاتا',
      providerPrivacy: 'بیرونی فراہم کنندہ فعال ہونے پر آپ کا سوال، حالیہ گفتگو کا سیاق و سباق اور دائرۃ المعارف کے محدود اقتباسات اسے بھیجے جاتے ہیں۔ Functivo گفتگو کا متن محفوظ نہیں کرتا۔',
      tryQuestion: 'یہ پوچھ کر دیکھیں',
      questionPlaceholder: 'کسی موضوع، سافٹ ویئر، ڈرائیور یا تکنیکی تصور کے بارے میں پوچھیں...',
      sendHint: 'بھیجنے کے لیے Enter · نئی سطر کے لیے Shift + Enter',
      disclaimer: 'AI ماڈلز غلطی کر سکتے ہیں۔ تکنیکی، مالی یا قانونی فیصلوں سے پہلے سرکاری ذرائع کی تصدیق کریں۔',
      knowledgeIndex: 'علمی ذخیرہ',
      indexedEntries: 'تلاش کے لیے دستیاب علمی اندراجات',
      indexSource: 'مقامی دائرۃ المعارف ڈیٹا',
      canHelpWith: 'میں ان امور میں آپ کی مدد کر سکتا ہوں',
      capOneTitle: 'تصورات کی وضاحت',
      capOneText: 'تعریفات اور دائرۃ المعارف کے موضوعات',
      capTwoTitle: 'مصنوعات اور سافٹ ویئر کی تفہیم',
      capTwoText: 'مستند خصوصیات اور ورژن',
      capThreeTitle: 'حوالہ جات کی دریافت',
      capThreeText: 'مقالے کے صفحات اور اصل مآخذ',
      scopeNote: 'معاون دائرۃ المعارف کا موجودہ نسخہ استعمال کرتا ہے۔ یہ براہِ راست ویب براؤز نہیں کرتا اور فوری قیمتوں یا تازہ ترین ورژن کی ضمانت نہیں دیتا۔',
      openSearch: 'اعلیٰ تلاش کھولیں',
      footerText: 'ایک آزاد علمی پلیٹ فارم جو معلومات کو ان کے سیاق و سباق اور مآخذ سے جوڑتا ہے۔',
      explore: 'دریافت کریں',
      home: 'ہوم پیج',
      search: 'اعلیٰ تلاش',
      library: 'مواد کی ڈائریکٹری',
      assistantLabel: 'AI معاون',
      policies: 'پالیسیاں اور شفافیت',
      saved: 'محفوظ شدہ',
      rights: 'جملہ حقوق محفوظ ہیں۔',
      backTop: 'اوپر جائیں ↑',
      kicker: 'علمی معاون · مآخذ پر مبنی تلاش',
      subtitle: 'Functivo کے مصدقہ علمی ذخیرے سے سوالات پوچھیں۔ جوابات دستیاب ذرائع سے ترتیب دیے جاتے ہیں اور ہر دعویٰ حوالہ جات سے جڑا ہوتا ہے۔',
      backHome: 'ہوم پیج', navCatalog: 'ڈائریکٹری', navSearch: 'تلاش', navExplorer: 'ایکسپلورر', navSaved: 'محفوظ شدہ',
      aiMode: 'AI معاون · مآخذ پر مبنی جوابات',
      sourceMode: 'مقامی مآخذ موڈ · AI جواب کے بغیر صرف دائرۃ المعارف کے نتائج دکھائے جا رہے ہیں۔',
      noEvidence: 'موجودہ Functivo لائبریری میں درست جواب کے لیے کافی معلومات نہیں ملیں۔ براہِ کرم سوال بدل کر دیکھیں یا اعلیٰ تلاش استعمال کریں۔',
      sourcesTab: 'متعلقہ ذرائع', knowledgeCount: 'انڈیکس شدہ اندراجات',
      suggestionTitle: 'یہ پوچھ کر دیکھیں',
      inputHint: 'بھیجنے کے لیے Enter اور نئی سطر کے لیے Shift+Enter دبائیں۔',
      sourcesTitle: 'متعلقہ ذرائع', sourcePage: 'دائرۃ المعارف صفحہ', officialReference: 'بیرونی حوالہ', noSources: 'اس سوال کے لیے کافی متعلقہ ذرائع نہیں ملے۔',
      sending: 'لائبریری میں تلاش اور ذرائع کی جانچ کی جا رہی ہے...',
      requestError: 'معاون سروس سے رابطہ نہیں ہو سکا۔ فرضی جواب دینے کے بجائے مقامی تلاش کے نتائج دکھائے جا رہے ہیں۔',
      localFound: 'Functivo میں قریب ترین مماثل موضوعات اور اندراجات یہ ہیں۔ مکمل متن اور حوالہ جات کے لیے کھولیں۔',
      emptyQuestion: 'براہِ کرم پہلے اپنا سوال لکھیں۔',
      characterLimit: `سوال زیادہ سے زیادہ ${MAX_QUESTION} حروف تک محدود ہے۔`,
      newConversation: 'نئی گفتگو شروع ہوئی۔ پچھلی گفتگو محفوظ نہیں کی گئی۔',
      apiReady: 'AI معاون منسلک ہے',
      localReady: 'مقامی تلاش دستیاب · AI غیر فعال',
      apiUnavailable: 'سرور آف لائن · مقامی تلاش دستیاب',
      copy: 'جواب کاپی کریں', copied: 'جواب کاپی ہو گیا',
      modeUnavailable: 'تولیدی فیچر غیر فعال ہے۔ یہاں صرف دائرۃ المعارف کے ذرائع دکھائے جا رہے ہیں۔',
      citation: 'ماخذ', referenceDate: 'آخری جانچ', answerAuthor: 'Functivo معاون', you: 'آپ'
    }
  };

  const params = new URLSearchParams(location.search);
  let language = ['ar', 'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'].includes(params.get('lang')) ? params.get('lang') : 'ar';
  try {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    if (!params.has('lang') && ['ar', 'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'zh', 'ja', 'ko', 'hi', 'bn', 'tr', 'id', 'ur'].includes(saved)) language = saved;
  } catch { /* storage is optional */ }
  let serviceStatus = { enabled: false, knowledgeCount: window.FUNCTIVO_SEARCH?.count || 0 };
  let conversation = [];
  let busy = false;

  const words = key => TEXT[language][key] || TEXT.ar[key] || key;
  const safeText = value => String(value ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').slice(0, 5000);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const validHref = href => {
    const value = String(href || '');
    if (/^(https:\/\/|[a-z0-9-]+\.html(?:\?|#|$))/i.test(value) && !value.startsWith('//')) return value;
    return 'search.html';
  };

  function translatePage() {
    const dict = TEXT[language];
    document.documentElement.lang = language;
    document.documentElement.dir = (language === "ar" || language === "ur") ? "rtl" : "ltr";
    document.body.classList.toggle('page-en', language !== 'ar' && language !== 'ur');
    document.body.classList.toggle('page-es', language === 'es');
    document.body.classList.toggle('page-fr', language === 'fr');
    document.body.classList.toggle('page-de', language === 'de');
    document.body.classList.toggle('page-it', language === 'it');
    document.body.classList.toggle('page-pt', language === 'pt');
    document.body.classList.toggle('page-ru', language === 'ru');
    document.body.classList.toggle('page-zh', language === 'zh');
    document.body.classList.toggle('page-ja', language === 'ja');
    document.body.classList.toggle('page-ko', language === 'ko');
    document.body.classList.toggle('page-hi', language === 'hi');
    document.body.classList.toggle('page-bn', language === 'bn');
    document.body.classList.toggle('page-tr', language === 'tr');
    document.body.classList.toggle('page-id', language === 'id');
    document.body.classList.toggle('page-ur', language === 'ur');
    document.title = language === 'ur' ? 'علمی معاون | Functivo Knowledge Hub' : language === 'id' ? 'Asisten Pengetahuan | Functivo Knowledge Hub' : language === 'tr' ? 'Bilgi Asistanı | Functivo Knowledge Hub' : language === 'bn' ? 'জ্ঞান সহায়ক | Functivo Knowledge Hub' : language === 'hi' ? 'ज्ञान सहायक | Functivo Knowledge Hub' : language === 'ko' ? '지식 어시스턴트 | Functivo Knowledge Hub' : language === 'ja' ? '知識アシスタント | Functivo Knowledge Hub' : language === 'zh' ? '知识助手 | Functivo Knowledge Hub' : language === 'ru' ? 'Помощник по знаниям | Functivo Knowledge Hub' : language === 'pt' ? 'Assistente de conhecimento | Functivo Knowledge Hub' : language === 'it' ? 'Assistente di conoscenza | Functivo Knowledge Hub' : language === 'de' ? 'Wissensassistent | Functivo Knowledge Hub' : language === 'fr' ? 'Assistant de connaissances | Functivo Knowledge Hub' : language === 'es' ? 'Asistente de conocimiento | Functivo Knowledge Hub' : language === 'en' ? 'AI Knowledge Assistant | Functivo Knowledge Hub' : 'المساعد المعرفي | Functivo Knowledge Hub';
    $$('[data-assistant-text]').forEach(node => {
      const key = node.dataset.assistantText;
      if (key === 'title') node.innerHTML = dict[key];
      else node.textContent = dict[key] || '';
    });
    $$('.nav-link[data-label-ar]').forEach(node => node.textContent = language === 'ur' ? (node.dataset.labelUr || node.dataset.labelEn) : language === 'id' ? (node.dataset.labelId || node.dataset.labelEn) : language === 'tr' ? (node.dataset.labelTr || node.dataset.labelEn) : language === 'bn' ? (node.dataset.labelBn || node.dataset.labelEn) : language === 'hi' ? (node.dataset.labelHi || node.dataset.labelEn) : language === 'ko' ? (node.dataset.labelKo || node.dataset.labelEn) : language === 'ja' ? (node.dataset.labelJa || node.dataset.labelEn) : language === 'zh' ? (node.dataset.labelZh || node.dataset.labelEn) : language === 'ru' ? (node.dataset.labelRu || node.dataset.labelEn) : language === 'pt' ? (node.dataset.labelPt || node.dataset.labelEn) : language === 'it' ? (node.dataset.labelIt || node.dataset.labelEn) : language === 'de' ? (node.dataset.labelDe || node.dataset.labelEn) : language === 'fr' ? (node.dataset.labelFr || node.dataset.labelEn) : language === 'es' ? (node.dataset.labelEs || node.dataset.labelEn) : language === 'en' ? node.dataset.labelEn : node.dataset.labelAr);
    const label = $('#languageLabel');
    if (label) label.textContent = language === 'ur' ? 'اردو' : language === 'id' ? 'Bahasa Indonesia' : language === 'tr' ? 'Türkçe' : language === 'bn' ? 'বাংলা' : language === 'hi' ? 'हिन्दी' : language === 'ko' ? '한국어' : language === 'ja' ? '日本語' : language === 'zh' ? '中文' : language === 'ru' ? 'Русский' : language === 'pt' ? 'Português' : language === 'it' ? 'Italiano' : language === 'de' ? 'Deutsch' : language === 'fr' ? 'Français' : language === 'es' ? 'Español' : language === 'en' ? 'English' : 'العربية';
    $$('[data-lang]').forEach(button => button.classList.toggle('selected', button.dataset.lang === language));
    const textarea = $('#assistantQuestion');
    if (textarea) {
      textarea.placeholder = words('questionPlaceholder');
      textarea.setAttribute('aria-label', words('questionPlaceholder'));
    }
    const send = $('#assistantSend');
    if (send) send.setAttribute('aria-label', language === 'ur' ? 'سوال بھیجیں' : language === 'id' ? 'Kirim pertanyaan' : language === 'tr' ? 'Soruyu gönder' : language === 'bn' ? 'প্রশ্ন পাঠান' : language === 'hi' ? 'प्रश्न भेजें' : language === 'ko' ? '질문 전송' : language === 'ja' ? '質問を送信' : language === 'zh' ? '发送问题' : language === 'ru' ? 'Отправить вопрос' : language === 'pt' ? 'Enviar pergunta' : language === 'it' ? 'Invia domanda' : language === 'de' ? 'Frage senden' : language === 'fr' ? 'Envoyer la question' : language === 'es' ? 'Enviar pregunta' : language === 'en' ? 'Send question' : 'إرسال السؤال');
    const suggestions = $$('#assistantSuggestions button');
    suggestions.forEach(button => {
      button.textContent = language === 'ur' ? (button.dataset.promptUr || button.dataset.promptEn) : language === 'id' ? (button.dataset.promptId || button.dataset.promptEn) : language === 'tr' ? (button.dataset.promptTr || button.dataset.promptEn) : language === 'bn' ? (button.dataset.promptBn || button.dataset.promptEn) : language === 'hi' ? (button.dataset.promptHi || button.dataset.promptEn) : language === 'ko' ? (button.dataset.promptKo || button.dataset.promptEn) : language === 'ja' ? (button.dataset.promptJa || button.dataset.promptEn) : language === 'zh' ? (button.dataset.promptZh || button.dataset.promptEn) : language === 'ru' ? (button.dataset.promptRu || button.dataset.promptEn) : language === 'pt' ? (button.dataset.promptPt || button.dataset.promptEn) : language === 'it' ? (button.dataset.promptIt || button.dataset.promptEn) : language === 'de' ? (button.dataset.promptDe || button.dataset.promptEn) : language === 'fr' ? (button.dataset.promptFr || button.dataset.promptEn) : language === 'es' ? (button.dataset.promptEs || button.dataset.promptEn) : language === 'en' ? button.dataset.promptEn : button.dataset.promptAr;
    });
    updateStatusLabel();
    const metaDesc = document.querySelector('meta[name="description"]')?.content || dict.subtitle || '';
    window.FUNCTIVO_UPDATE_SEO?.({ lang: language, title: document.title, description: String(metaDesc).slice(0, 155) });
  }

  function setLanguage(next) {
    if (!TEXT[next]) return;
    language = next;
    const url = new URL(location.href);
    url.searchParams.set('lang', next);
    history.replaceState({}, '', url);
    try { localStorage.setItem(LANGUAGE_KEY, next); } catch { /* optional */ }
    translatePage();
  }

  function updateStatusLabel() {
    const node = $('#assistantModeLabel');
    if (!node) return;
    node.classList.remove('is-ready', 'is-local', 'is-error');
    const text = node.querySelector('span');
    if (serviceStatus.enabled) {
      node.classList.add('is-ready');
      text.textContent = words('apiReady');
    } else if (serviceStatus.serverAvailable) {
      node.classList.add('is-local');
      text.textContent = words('localReady');
    } else {
      node.classList.add('is-error');
      text.textContent = words('apiUnavailable');
    }
    const count = $('#assistantKnowledgeCount');
    if (count) count.textContent = String(serviceStatus.knowledgeCount || window.FUNCTIVO_SEARCH?.count || 0);
    const indexStatus = $('#assistantIndexStatus');
    if (indexStatus) indexStatus.textContent = serviceStatus.serverAvailable ? '●' : '◌';
  }

  async function checkStatus() {
    try {
      const response = await fetch('/api/assistant/status', { headers: { accept: 'application/json' }, cache: 'no-store' });
      if (!response.ok) throw new Error('Status unavailable');
      const payload = await response.json();
      serviceStatus = { ...payload, serverAvailable: true };
    } catch {
      serviceStatus = { enabled: false, serverAvailable: false, knowledgeCount: window.FUNCTIVO_SEARCH?.count || 0 };
    }
    updateStatusLabel();
  }

  function appendTextWithCitations(container, text, citations) {
    const pattern = /\[(S\d+)\]/g;
    const sourceById = new Map((citations || []).map(source => [source.id, source]));
    let cursor = 0;
    let match;
    while ((match = pattern.exec(text)) !== null) {
      container.append(document.createTextNode(text.slice(cursor, match.index)));
      const citation = sourceById.get(match[1]);
      if (citation) {
        const anchor = document.createElement('a');
        anchor.className = 'assistant-citation-link';
        anchor.href = validHref(citation.href);
        anchor.textContent = `[${match[1]}]`;
        anchor.title = citation.title;
        container.append(anchor);
      } else {
        container.append(document.createTextNode(match[0]));
      }
      cursor = pattern.lastIndex;
    }
    container.append(document.createTextNode(text.slice(cursor)));
  }

  function createSourceBlock(sources) {
    const block = document.createElement('section');
    block.className = 'assistant-source-block';
    const heading = document.createElement('div');
    heading.className = 'assistant-source-title';
    heading.textContent = words('sourcesTitle');
    block.append(heading);
    const list = document.createElement('div');
    list.className = 'assistant-source-list';
    for (const source of (sources || []).slice(0, 5)) {
      const item = document.createElement('article');
      item.className = 'assistant-source-item';
      const localLink = document.createElement('a');
      localLink.href = validHref(source.href);
      localLink.textContent = source.title || words('sourcePage');
      localLink.rel = 'noopener noreferrer';
      localLink.style.textDecoration = 'none';
      const summary = document.createElement('small');
      summary.textContent = safeText(source.summary || source.excerpt || '');
      item.append(localLink, summary);
      if (source.date) {
        const date = document.createElement('em');
        date.textContent = `${words('referenceDate')}: ${source.date}`;
        item.append(date);
      }
      for (const external of (source.sources || []).slice(0, 3)) {
        if (!/^https:\/\//i.test(external.url || '')) continue;
        const reference = document.createElement('a');
        reference.href = external.url;
        reference.target = '_blank';
        reference.rel = 'noopener noreferrer';
        reference.className = 'assistant-source-item-external';
        reference.textContent = `${external.publisher || words('officialReference')} · ${external.title || external.url}`;
        reference.style.cssText = 'color:#A58AE9;font-size:9px;text-decoration:none;overflow-wrap:anywhere;margin-top:2px;';
        item.append(reference);
      }
      list.append(item);
    }
    if (!list.children.length) {
      const empty = document.createElement('small');
      empty.textContent = words('noSources');
      list.append(empty);
    }
    block.append(list);
    return block;
  }

  function addMessage({ role, text, citations = [], sources = [], mode = '', insufficientEvidence = false, error = false }) {
    const article = document.createElement('article');
    article.className = `assistant-message ${role === 'user' ? 'user-message' : 'assistant-reply'}`;
    const avatar = document.createElement('div');
    avatar.className = 'assistant-message-avatar';
    avatar.textContent = role === 'user' ? (language === 'ur' ? 'آ' : language === 'id' ? 'A' : language === 'tr' ? 'S' : language === 'bn' ? 'আ' : language === 'hi' ? 'आ' : language === 'ko' ? '나' : language === 'ja' ? 'あ' : language === 'zh' ? '你' : language === 'ru' ? 'В' : language === 'pt' ? 'T' : language === 'it' ? 'T' : language === 'de' ? 'S' : language === 'fr' ? 'V' : language === 'es' ? 'T' : language === 'en' ? 'Y' : 'أ') : '✦';
    const content = document.createElement('div');
    content.className = 'assistant-message-content';
    const author = document.createElement('div');
    author.className = 'assistant-message-author';
    author.textContent = role === 'user' ? words('you') : words('answerAuthor');
    content.append(author);
    const paragraph = document.createElement('p');
    if (role === 'assistant') appendTextWithCitations(paragraph, safeText(text), citations);
    else paragraph.textContent = safeText(text);
    content.append(paragraph);
    if (role === 'assistant' && mode === 'ai') {
      const note = document.createElement('div');
      note.className = `assistant-mode-note${insufficientEvidence ? ' warning' : ''}`;
      note.textContent = insufficientEvidence ? words('noEvidence') : words('aiMode');
      content.append(note);
    } else if (role === 'assistant' && mode === 'sources-only') {
      const note = document.createElement('div');
      note.className = `assistant-mode-note${insufficientEvidence ? ' warning' : ''}`;
      note.textContent = insufficientEvidence ? words('noEvidence') : words('sourceMode');
      content.append(note);
    } else if (error) {
      const note = document.createElement('div');
      note.className = 'assistant-mode-note warning';
      note.textContent = words('requestError');
      content.append(note);
    }
    if (role === 'assistant' && sources.length) content.append(createSourceBlock(sources));
    article.append(avatar, content);
    $('#assistantMessages').append(article);
    $('#assistantSuggestions')?.remove();
    $('#assistantMessages').scrollTop = $('#assistantMessages').scrollHeight;
    return article;
  }

  function addTyping() {
    const row = document.createElement('div');
    row.className = 'assistant-message assistant-typing-row';
    row.id = 'assistantTyping';
    const avatar = document.createElement('div');
    avatar.className = 'assistant-message-avatar';
    avatar.textContent = '✦';
    const dots = document.createElement('div');
    dots.className = 'assistant-typing';
    dots.setAttribute('aria-label', words('sending'));
    dots.innerHTML = '<span></span><span></span><span></span>';
    row.append(avatar, dots);
    $('#assistantMessages').append(row);
    $('#assistantMessages').scrollTop = $('#assistantMessages').scrollHeight;
  }

  function localSearch(question) {
    const search = window.FUNCTIVO_SEARCH?.search;
    if (typeof search !== 'function') return [];
    return search(question, { language, limit: 5 }).map(item => ({
      id: item.kind === 'topic' ? item.id : item.id,
      title: item.displayTitle || item.title || item.titleAr || item.titleEn,
      summary: item.displaySummary || item.summary || item.summaryAr || item.summaryEn || '',
      excerpt: item.displaySummary || item.summary || '',
      href: item.href || 'search.html',
      date: item.date || '',
      sources: []
    }));
  }

  async function submitQuestion(question) {
    const normalized = safeText(question).trim();
    if (busy) return;
    if (normalized.length < 2) { $('#assistantQuestion').focus(); return; }
    if (normalized.length > MAX_QUESTION) { addMessage({ role: 'assistant', text: words('characterLimit'), error: true }); return; }
    busy = true;
    $('#assistantQuestion').value = '';
    updateCharacterCount();
    $('#assistantSend').disabled = true;
    addMessage({ role: 'user', text: normalized });
    addTyping();
    const historyForRequest = conversation.slice(-6);
    let result = null;
    let responseError = false;
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ question: normalized, language, history: historyForRequest })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (payload.fallback?.sources) {
          result = { mode: 'sources-only', answer: payload.fallback.answer || words('localFound'), sources: payload.fallback.sources, insufficientEvidence: false };
          responseError = true;
        } else throw new Error(payload.error || 'Request failed');
      } else result = payload;
    } catch {
      responseError = true;
      result = null;
    }
    $('#assistantTyping')?.remove();
    if (!result) {
      const localSources = localSearch(normalized);
      addMessage({
        role: 'assistant',
        text: localSources.length ? words('localFound') : words('noEvidence'),
        mode: 'sources-only',
        sources: localSources,
        insufficientEvidence: !localSources.length,
        error: responseError
      });
      conversation.push({ role: 'user', content: normalized });
    } else {
      const validSources = Array.isArray(result.sources) ? result.sources.slice(0, 5) : [];
      const validCitations = Array.isArray(result.citations) ? result.citations : [];
      addMessage({
        role: 'assistant',
        text: result.answer || words('noEvidence'),
        citations: validCitations,
        sources: validSources,
        mode: result.mode || 'sources-only',
        insufficientEvidence: result.insufficientEvidence === true,
        error: responseError
      });
      conversation.push({ role: 'user', content: normalized }, { role: 'assistant', content: safeText(result.answer || '') });
    }
    conversation = conversation.slice(-6);
    busy = false;
    $('#assistantSend').disabled = false;
    $('#assistantQuestion').focus();
  }

  function updateCharacterCount() {
    const textarea = $('#assistantQuestion');
    $('#assistantCharacterCount').textContent = `${textarea.value.length} / ${MAX_QUESTION}`;
  }

  function setUpControls() {
    const languageButton = $('#languageButton');
    const popover = $('#languagePopover');
    languageButton?.addEventListener('click', () => {
      popover.hidden = !popover.hidden;
      languageButton.setAttribute('aria-expanded', String(!popover.hidden));
    });
    popover?.addEventListener('click', event => {
      const button = event.target.closest('[data-lang]');
      if (!button) return;
      setLanguage(button.dataset.lang);
      popover.hidden = true;
      languageButton.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('click', event => {
      if (!event.target.closest('.language-menu-wrap') && popover) {
        popover.hidden = true;
        languageButton?.setAttribute('aria-expanded', 'false');
      }
    });
    const menuButton = $('#mobileMenuButton');
    const nav = $('#mainNavigation');
    menuButton?.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? (language === 'ur' ? 'نیویگیشن مینو بند کریں' : language === 'id' ? 'Tutup menu navigasi' : language === 'tr' ? 'Menüyü kapat' : language === 'bn' ? 'মেনু বন্ধ করুন' : language === 'hi' ? 'मेनू बंद करें' : language === 'ko' ? '메뉴 닫기' : language === 'ja' ? 'メニューを閉じる' : language === 'zh' ? '关闭菜单' : language === 'ru' ? 'Закрыть меню' : language === 'pt' ? 'Fechar menu' : language === 'it' ? 'Chiudi menu' : language === 'de' ? 'Menü schließen' : language === 'fr' ? 'Fermer le menu' : language === 'es' ? 'Cerrar menú' : language === 'en' ? 'Close navigation menu' : 'إغلاق القائمة') : (language === 'ur' ? 'نیویگیشن مینو کھولیں' : language === 'id' ? 'Buka menu navigasi' : language === 'tr' ? 'Menüyü aç' : language === 'bn' ? 'মেনু খুলুন' : language === 'hi' ? 'मेनू खोलें' : language === 'ko' ? '메뉴 열기' : language === 'ja' ? 'メニューを開く' : language === 'zh' ? '打开菜单' : language === 'ru' ? 'Открыть меню' : language === 'pt' ? 'Abrir menu' : language === 'it' ? 'Apri menu' : language === 'de' ? 'Menü öffnen' : language === 'fr' ? 'Ouvrir le menu' : language === 'es' ? 'Abrir menú' : language === 'en' ? 'Open navigation menu' : 'فتح القائمة'));
    });
    nav?.addEventListener('click', event => {
      if (event.target.closest('a')) {
        nav.classList.remove('is-open');
        menuButton?.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && popover) {
        popover.hidden = true;
        languageButton?.setAttribute('aria-expanded', 'false');
      }
    });
    $('#assistantQuestion').addEventListener('input', updateCharacterCount);
    $('#assistantQuestion').addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        $('#assistantForm').requestSubmit();
      }
    });
    $('#assistantForm').addEventListener('submit', event => {
      event.preventDefault();
      submitQuestion($('#assistantQuestion').value);
    });
    $('#assistantSuggestions').addEventListener('click', event => {
      const button = event.target.closest('[data-prompt-ar]');
      if (!button) return;
      submitQuestion(language === 'ur' ? (button.dataset.promptUr || button.dataset.promptEn) : language === 'id' ? (button.dataset.promptId || button.dataset.promptEn) : language === 'tr' ? (button.dataset.promptTr || button.dataset.promptEn) : language === 'bn' ? (button.dataset.promptBn || button.dataset.promptEn) : language === 'hi' ? (button.dataset.promptHi || button.dataset.promptEn) : language === 'ko' ? (button.dataset.promptKo || button.dataset.promptEn) : language === 'ja' ? (button.dataset.promptJa || button.dataset.promptEn) : language === 'zh' ? (button.dataset.promptZh || button.dataset.promptEn) : language === 'ru' ? (button.dataset.promptRu || button.dataset.promptEn) : language === 'pt' ? (button.dataset.promptPt || button.dataset.promptEn) : language === 'it' ? (button.dataset.promptIt || button.dataset.promptEn) : language === 'de' ? (button.dataset.promptDe || button.dataset.promptEn) : language === 'fr' ? (button.dataset.promptFr || button.dataset.promptEn) : language === 'es' ? (button.dataset.promptEs || button.dataset.promptEn) : language === 'en' ? button.dataset.promptEn : button.dataset.promptAr);
    });
    $('#clearConversation').addEventListener('click', () => {
      if (busy) return;
      conversation = [];
      const messages = $('#assistantMessages');
      messages.innerHTML = '';
      const welcome = document.createElement('p');
      welcome.textContent = words('newConversation');
      const article = document.createElement('article');
      article.className = 'assistant-message assistant-message-welcome';
      const avatar = document.createElement('div'); avatar.className = 'assistant-message-avatar'; avatar.textContent = '✦';
      const content = document.createElement('div'); content.className = 'assistant-message-content'; content.append(welcome);
      article.append(avatar, content); messages.append(article);
      $('#assistantQuestion').focus();
    });
  }

  function init() {
    translatePage();
    setUpControls();
    updateCharacterCount();
    checkStatus();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
