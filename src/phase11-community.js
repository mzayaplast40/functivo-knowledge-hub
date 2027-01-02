(() => {
  'use strict';

  const ROOT_SELECTOR = '#pageContent';
  const ARTICLE_SELECTOR = '.topic-article-panel, .record-article-panel';
  let latestStatus = null;
  let csrfToken = '';
  let target = { type:'page', slug:'knowledge-hub' };
  const DATE_LOCALES = { ar:'ar-EG', en:'en-US', es:'es-ES', fr:'fr-FR', de:'de-DE', it:'it-IT', pt:'pt-BR', ru:'ru-RU', zh:'zh-CN', ja:'ja-JP', ko:'ko-KR', hi:'hi-IN', bn:'bn-BD', tr:'tr-TR', id:'id-ID', ur:'ur-PK' };
  const activeLang = () => {
    const l = String(document.documentElement.lang || 'en').trim().toLowerCase().split('-')[0];
    return COPY[l] ? l : 'en';
  };
  const COPY = {
    ar: {
      eyebrow:'المجتمع المعرفي · قبل الإطلاق', title:'مجتمع المعرفة قيد الإعداد', body:'نعمل على تجهيز التعليقات والتفاعلات المفيدة والملفات الشخصية، مع إعطاء الأولوية لأمان الحسابات والإشراف على المحتوى.', cta:'استكشف خطة المجتمع', status:'لم يُفعّل بعد', statusLabel:'حالة إطلاق المجتمع', member:'عضو Functivo',
      liveEyebrow:'مجتمع المعرفة · نقاشات خاضعة للمراجعة', liveTitle:'شارك سؤالًا أو معرفة مرتبطة بالموضوع', liveBody:'تظهر المشاركات بعد مراجعتها. يرجى الالتزام بالدقة والاحترام وعدم مشاركة البيانات الشخصية.', signIn:'سجّل الدخول للمشاركة', commentPlaceholder:'اكتب تعليقًا مفيدًا أو سؤالًا…', submit:'إرسال للمراجعة', pending:'سيظهر تعليقك بعد المراجعة.', noComments:'لا توجد تعليقات منشورة على هذا الموضوع حتى الآن.', loading:'جارٍ تحميل التعليقات…', error:'تعذر تحميل التعليقات الآن.', like:'مفيد', useful:'أفادني', insightful:'ملاحظة قيّمة', report:'إبلاغ', reply:'رد', replyTo:'الرد على', cancelReply:'إلغاء الرد', sent:'تم إرسال التعليق للمراجعة.', short:'اكتب 3 أحرف على الأقل وبحد أقصى 2000 حرف.', reportReason:'سبب البلاغ: spam أو abuse أو misinformation أو copyright أو privacy أو other', reportSent:'تم إرسال البلاغ إلى فريق الإشراف.'
    },
    en: {
      eyebrow:'COMMUNITY · PRE-LAUNCH', title:'A knowledge community is taking shape', body:'Comments, thoughtful reactions and member profiles are being prepared with account security and moderation as the first priority.', cta:'Explore the community plan', status:'Not live yet', statusLabel:'Community launch status', member:'Functivo member',
      liveEyebrow:'KNOWLEDGE COMMUNITY · MODERATED DISCUSSION', liveTitle:'Share a question or knowledge related to this topic', liveBody:'Posts appear after review. Be accurate and respectful, and do not share personal data.', signIn:'Sign in to participate', commentPlaceholder:'Write a useful comment or question…', submit:'Submit for review', pending:'Your comment will appear after moderation.', noComments:'No published comments on this topic yet.', loading:'Loading comments…', error:'Comments could not be loaded right now.', like:'Useful', useful:'Helpful', insightful:'Insightful', report:'Report', reply:'Reply', replyTo:'Replying to', cancelReply:'Cancel reply', sent:'Your comment was submitted for review.', short:'Enter at least 3 characters and no more than 2,000.', reportReason:'Report reason: spam, abuse, misinformation, copyright, privacy or other', reportSent:'Your report was sent to moderators.'
    },
    es: {
      eyebrow:'COMUNIDAD · PRELANZAMIENTO', title:'Se está preparando una comunidad de conocimiento', body:'Preparamos comentarios, reacciones útiles y perfiles de miembros priorizando la seguridad y la moderación.', cta:'Explorar el plan comunitario', status:'Aún no disponible', statusLabel:'Estado de lanzamiento de la comunidad', member:'Miembro de Functivo',
      liveEyebrow:'COMUNIDAD · DISCUSIÓN MODERADA', liveTitle:'Comparte una pregunta o aporte sobre este tema', liveBody:'Las publicaciones aparecen tras revisión. Sé preciso y respetuoso, y no compartas datos personales.', signIn:'Inicia sesión para participar', commentPlaceholder:'Escribe un comentario o pregunta útil…', submit:'Enviar a revisión', pending:'Tu comentario aparecerá tras la moderación.', noComments:'Aún no hay comentarios publicados en este tema.', loading:'Cargando comentarios…', error:'No se pudieron cargar los comentarios ahora.', like:'Útil', useful:'Me ayudó', insightful:'Valioso', report:'Reportar', reply:'Responder', replyTo:'Respondiendo a', cancelReply:'Cancelar respuesta', sent:'Tu comentario fue enviado a revisión.', short:'Escribe entre 3 y 2.000 caracteres.', reportReason:'Motivo: spam, abuse, misinformation, copyright, privacy u other', reportSent:'Tu reporte fue enviado a moderación.'
    },
    fr: {
      eyebrow:'COMMUNAUTÉ · PRÉ-LANCEMENT', title:'Une communauté de savoir prend forme', body:'Commentaires, réactions utiles et profils membres sont préparés en donnant la priorité à la sécurité et à la modération.', cta:'Découvrir le plan communautaire', status:'Pas encore actif', statusLabel:'Statut de lancement de la communauté', member:'Membre Functivo',
      liveEyebrow:'COMMUNAUTÉ · DISCUSSION MODÉRÉE', liveTitle:'Partagez une question ou une information liée au sujet', liveBody:'Les contributions apparaissent après vérification. Restez précis, respectueux et ne partagez aucune donnée personnelle.', signIn:'Se connecter pour participer', commentPlaceholder:'Écrivez un commentaire ou une question utile…', submit:'Envoyer pour révision', pending:'Votre commentaire apparaîtra après modération.', noComments:'Aucun commentaire publié sur ce sujet pour le moment.', loading:'Chargement des commentaires…', error:'Impossible de charger les commentaires actuellement.', like:'Utile', useful:'Pertinent', insightful:'Éclairant', report:'Signaler', reply:'Répondre', replyTo:'Réponse à', cancelReply:'Annuler la réponse', sent:'Votre commentaire a été envoyé pour révision.', short:'Saisissez entre 3 et 2 000 caractères.', reportReason:'Motif : spam, abuse, misinformation, copyright, privacy ou other', reportSent:'Votre signalement a été transmis aux modérateurs.'
    },
    de: {
      eyebrow:'COMMUNITY · VORABVERSION', title:'Eine Wissens-Community entsteht', body:'Kommentare, hilfreiche Reaktionen und Mitgliederprofile werden mit höchstem Fokus auf Sicherheit und Moderation vorbereitet.', cta:'Community-Plan ansehen', status:'Noch nicht aktiv', statusLabel:'Status des Community-Starts', member:'Functivo-Mitglied',
      liveEyebrow:'COMMUNITY · MODERIERTE DISKUSSION', liveTitle:'Teilen Sie eine Frage oder Wissen zu diesem Thema', liveBody:'Beiträge erscheinen nach Prüfung. Bitte bleiben Sie sachlich, respektvoll und teilen Sie keine persönlichen Daten.', signIn:'Zum Teilnehmen anmelden', commentPlaceholder:'Hilfreichen Kommentar oder Frage schreiben…', submit:'Zur Prüfung senden', pending:'Ihr Kommentar erscheint nach der Moderation.', noComments:'Zu diesem Thema wurden noch keine Kommentare veröffentlicht.', loading:'Kommentare werden geladen…', error:'Kommentare konnten derzeit nicht geladen werden.', like:'Hilfreich', useful:'Nützlich', insightful:'Aufschlussreich', report:'Melden', reply:'Antworten', replyTo:'Antwort an', cancelReply:'Antwort abbrechen', sent:'Ihr Kommentar wurde zur Prüfung gesendet.', short:'Bitte 3 bis 2.000 Zeichen eingeben.', reportReason:'Meldegrund: spam, abuse, misinformation, copyright, privacy oder other', reportSent:'Ihre Meldung wurde an die Moderation gesendet.'
    },
    it: {
      eyebrow:'COMMUNITY · PRE-LANCIO', title:'Una community della conoscenza sta nascendo', body:'Commenti, reazioni utili e profili membro sono in preparazione con priorità a sicurezza e moderazione.', cta:'Esplora il piano della community', status:'Non ancora attiva', statusLabel:'Stato di lancio della community', member:'Membro Functivo',
      liveEyebrow:'COMMUNITY · DISCUSSIONE MODERATA', liveTitle:'Condividi una domanda o un contributo su questo tema', liveBody:'I messaggi compaiono dopo revisione. Mantieni un tono preciso e rispettoso e non condividere dati personali.', signIn:'Accedi per partecipare', commentPlaceholder:'Scrivi un commento o una domanda utile…', submit:'Invia per revisione', pending:'Il tuo commento apparirà dopo la moderazione.', noComments:'Non ci sono ancora commenti pubblicati su questo tema.', loading:'Caricamento commenti…', error:'Impossibile caricare i commenti ora.', like:'Utile', useful:'Di aiuto', insightful:'Approfondito', report:'Segnala', reply:'Rispondi', replyTo:'In risposta a', cancelReply:'Annulla risposta', sent:'Commento inviato per la revisione.', short:'Inserisci da 3 a 2.000 caratteri.', reportReason:'Motivo: spam, abuse, misinformation, copyright, privacy o other', reportSent:'La segnalazione è stata inviata ai moderatori.'
    },
    pt: {
      eyebrow:'COMUNIDADE · PRÉ-LANÇAMENTO', title:'Uma comunidade de conhecimento está a nascer', body:'Comentários, reações úteis e perfis de membros estão a ser preparados com prioridade para a segurança e moderação.', cta:'Explorar o plano da comunidade', status:'Ainda não ativo', statusLabel:'Estado de lançamento da comunidade', member:'Membro Functivo',
      liveEyebrow:'COMUNIDADE · DISCUSSÃO MODERADA', liveTitle:'Partilhe uma questão ou conhecimento sobre este tema', liveBody:'As publicações aparecem após revisão. Seja rigoroso e respeitoso e não partilhe dados pessoais.', signIn:'Iniciar sessão para participar', commentPlaceholder:'Escreva um comentário ou questão útil…', submit:'Enviar para revisão', pending:'O seu comentário aparecerá após moderação.', noComments:'Ainda não existem comentários publicados neste tema.', loading:'A carregar comentários…', error:'Não foi possível carregar os comentários agora.', like:'Útil', useful:'Ajudou', insightful:'Pertinente', report:'Denunciar', reply:'Responder', replyTo:'Em resposta a', cancelReply:'Cancelar resposta', sent:'O seu comentário foi enviado para revisão.', short:'Introduza entre 3 e 2 000 caracteres.', reportReason:'Motivo: spam, abuse, misinformation, copyright, privacy ou other', reportSent:'A sua denúncia foi enviada aos moderadores.'
    },
    ru: {
      eyebrow:'СООБЩЕСТВО · СКОРО', title:'Формируется сообщество знаний', body:'Готовятся комментарии, полезные реакции и профили участников с приоритетом безопасности аккаунтов и модерации.', cta:'План развития сообщества', status:'Пока не запущено', statusLabel:'Статус запуска сообщества', member:'Участник Functivo',
      liveEyebrow:'СООБЩЕСТВО · МОДЕРИРУЕМОЕ ОБСУЖДЕНИЕ', liveTitle:'Задайте вопрос или поделитесь знаниями по теме', liveBody:'Сообщения публикуются после проверки. Соблюдайте точность, уважение и не публикуйте личные данные.', signIn:'Войдите, чтобы участвовать', commentPlaceholder:'Напишите полезный комментарий или вопрос…', submit:'Отправить на проверку', pending:'Комментарий появится после модерации.', noComments:'По этой теме пока нет опубликованных комментариев.', loading:'Загрузка комментариев…', error:'Не удалось загрузить комментарии.', like:'Полезно', useful:'Помогло', insightful:'Ценно', report:'Пожаловаться', reply:'Ответить', replyTo:'Ответ пользователю', cancelReply:'Отменить ответ', sent:'Комментарий отправлен на проверку.', short:'Введите от 3 до 2 000 символов.', reportReason:'Причина: spam, abuse, misinformation, copyright, privacy или other', reportSent:'Жалоба отправлена модераторам.'
    },
    zh: {
      eyebrow:'社区 · 即将推出', title:'知识社区正在筹备中', body:'评论、有用反馈与成员资料正在建设中，我们将账户安全与内容审核放在首位。', cta:'查看社区计划', status:'尚未上线', statusLabel:'社区上线状态', member:'Functivo 成员',
      liveEyebrow:'知识社区 · 审核制讨论', liveTitle:'分享与本主题相关的问题或见解', liveBody:'内容将在审核后显示。请保持准确与尊重，切勿分享个人隐私数据。', signIn:'登录后参与', commentPlaceholder:'写下有价值的评论或问题…', submit:'提交审核', pending:'您的评论将在审核后显示。', noComments:'此主题暂无已发布的评论。', loading:'正在加载评论…', error:'暂时无法加载评论。', like:'有用', useful:'有帮助', insightful:'有见地', report:'举报', reply:'回复', replyTo:'回复', cancelReply:'取消回复', sent:'您的评论已提交审核。', short:'请输入 3 至 2,000 个字符。', reportReason:'原因：spam、abuse、misinformation、copyright、privacy 或 other', reportSent:'您的举报已发送至审核团队。'
    },
    ja: {
      eyebrow:'コミュニティ · 公開準備中', title:'知識コミュニティを準備しています', body:'アカウントの安全性とモデレーションを最優先に、コメント・リアクション・プロフィール機能を整備中です。', cta:'コミュニティ計画を見る', status:'未公開', statusLabel:'コミュニティ公開状況', member:'Functivo メンバー',
      liveEyebrow:'知識コミュニティ · モデレーション対象', liveTitle:'このテーマに関する質問や知見を共有', liveBody:'投稿は確認後に公開されます。正確性と敬意を守り、個人情報は共有しないでください。', signIn:'ログインして参加', commentPlaceholder:'役立つコメントや質問を入力…', submit:'確認のため送信', pending:'コメントは確認後に表示されます。', noComments:'このテーマにはまだ公開されたコメントがありません。', loading:'コメントを読み込み中…', error:'現在コメントを読み込めません。', like:'有益', useful:'参考になった', insightful:'鋭い視点', report:'報告', reply:'返信', replyTo:'返信先', cancelReply:'返信をキャンセル', sent:'コメントを確認のために送信しました。', short:'3 文字以上 2,000 文字以内で入力してください。', reportReason:'理由: spam, abuse, misinformation, copyright, privacy, other', reportSent:'報告をモデレーターに送信しました。'
    },
    ko: {
      eyebrow:'커뮤니티 · 출시 준비 중', title:'지식 커뮤니티를 준비하고 있습니다', body:'계정 보안과 콘텐츠 관리를 최우선으로 댓글, 반응, 회원 프로필 기능을 준비 중입니다.', cta:'커뮤니티 계획 보기', status:'아직 비공개', statusLabel:'커뮤니티 출시 상태', member:'Functivo 회원',
      liveEyebrow:'지식 커뮤니티 · 검토 후 게시', liveTitle:'이 주제와 관련된 질문이나 지식을 공유하세요', liveBody:'게시물은 검토 후 표시됩니다. 정확하고 존중하는 태도를 유지하며 개인정보는 공유하지 마세요.', signIn:'로그인하여 참여', commentPlaceholder:'유익한 댓글이나 질문을 작성하세요…', submit:'검토 요청 보내기', pending:'댓글은 검토 후 표시됩니다.', noComments:'아직 게시된 댓글이 없습니다.', loading:'댓글을 불러오는 중…', error:'지금은 댓글을 불러올 수 없습니다.', like:'유익함', useful:'도움됨', insightful:'통찰력 있음', report:'신고', reply:'답글', replyTo:'답글 대상', cancelReply:'답글 취소', sent:'댓글이 검토를 위해 전송되었습니다.', short:'3자 이상 2,000자 이하로 입력하세요.', reportReason:'사유: spam, abuse, misinformation, copyright, privacy, other', reportSent:'신고가 운영진에게 전달되었습니다.'
    },
    hi: {
      eyebrow:'समुदाय · पूर्व-लॉन्च', title:'ज्ञान समुदाय तैयार हो रहा है', body:'खाता सुरक्षा और मॉडरेशन को प्राथमिकता देते हुए टिप्पणियाँ, उपयोगी प्रतिक्रियाएँ और सदस्य प्रोफ़ाइल तैयार की जा रही हैं।', cta:'समुदाय योजना देखें', status:'अभी सक्रिय नहीं', statusLabel:'समुदाय लॉन्च स्थिति', member:'Functivo सदस्य',
      liveEyebrow:'ज्ञान समुदाय · समीक्षित चर्चा', liveTitle:'इस विषय से जुड़ा प्रश्न या जानकारी साझा करें', liveBody:'समीक्षा के बाद टिप्पणियाँ दिखाई देंगी। कृपया सटीक और सम्मानजनक रहें और व्यक्तिगत डेटा साझा न करें।', signIn:'भाग लेने के लिए साइन इन करें', commentPlaceholder:'उपयोगी टिप्पणी या प्रश्न लिखें…', submit:'समीक्षा के लिए भेजें', pending:'समीक्षा के बाद आपकी टिप्पणी दिखाई देगी।', noComments:'इस विषय पर अभी तक कोई प्रकाशित टिप्पणी नहीं है।', loading:'टिप्पणियाँ लोड हो रही हैं…', error:'अभी टिप्पणियाँ लोड नहीं हो सकीं।', like:'उपयोगी', useful:'मददगार', insightful:'सार्थक', report:'रिपोर्ट करें', reply:'उत्तर दें', replyTo:'उत्तर दे रहे हैं', cancelReply:'उत्तर रद्द करें', sent:'आपकी टिप्पणी समीक्षा के लिए भेज दी गई है।', short:'कृपया 3 से 2,000 अक्षर लिखें।', reportReason:'कारण: spam, abuse, misinformation, copyright, privacy या other', reportSent:'आपकी रिपोर्ट मॉडरेटर टीम को भेज दी गई है।'
    },
    bn: {
      eyebrow:'কমিউনিটি · প্রাক-উদ্বোধন', title:'জ্ঞান কমিউনিটি প্রস্তুত হচ্ছে', body:'অ্যাকাউন্টের নিরাপত্তা ও মডারেশনকে অগ্রাধিকার দিয়ে মন্তব্য, উপকারী প্রতিক্রিয়া এবং সদস্য প্রোফাইল তৈরি করা হচ্ছে।', cta:'কমিউনিটি পরিকল্পনা দেখুন', status:'এখনো চালু হয়নি', statusLabel:'কমিউনিটি চালুর অবস্থা', member:'Functivo সদস্য',
      liveEyebrow:'জ্ঞান কমিউনিটি · পর্যালোচিত আলোচনা', liveTitle:'এই বিষয় সম্পর্কিত প্রশ্ন বা জ্ঞান শেয়ার করুন', liveBody:'পর্যালোচনার পর মন্তব্য প্রকাশিত হবে। অনুগ্রহ করে সঠিক ও শ্রদ্ধাশীল থাকুন এবং ব্যক্তিগত তথ্য শেয়ার করবেন না।', signIn:'অংশ নিতে সাইন ইন করুন', commentPlaceholder:'একটি উপকারী মন্তব্য বা প্রশ্ন লিখুন…', submit:'পর্যালোচনার জন্য পাঠান', pending:'পর্যালোচনার পর আপনার মন্তব্য দেখা যাবে।', noComments:'এই বিষয়ে এখনো কোনো প্রকাশিত মন্তব্য নেই।', loading:'মন্তব্য লোড হচ্ছে…', error:'এই মুহূর্তে মন্তব্য লোড করা যায়নি।', like:'উপকারী', useful:'সহায়ক', insightful:'তথ্যবহুল', report:'অভিযোগ করুন', reply:'উত্তর দিন', replyTo:'উত্তর দেওয়া হচ্ছে', cancelReply:'উত্তর বাতিল করুন', sent:'আপনার মন্তব্য পর্যালোচনার জন্য পাঠানো হয়েছে।', short:'অনুগ্রহ করে ৩ থেকে ২,০০০ অক্ষরের মধ্যে লিখুন।', reportReason:'কারণ: spam, abuse, misinformation, copyright, privacy অথবা other', reportSent:'আপনার অভিযোগ মডারেশন দলে পাঠানো হয়েছে।'
    },
    tr: {
      eyebrow:'TOPLULUK · YAYIN ÖNCESİ', title:'Bilgi topluluğu hazırlanıyor', body:'Hesap güvenliği ve moderasyona öncelik verilerek yorumlar, faydalı tepkiler ve üye profilleri hazırlanmaktadır.', cta:'Topluluk planını incele', status:'Henüz yayında değil', statusLabel:'Topluluk yayın durumu', member:'Functivo üyesi',
      liveEyebrow:'BİLGİ TOPLULUĞU · DENETİMLİ TARTIŞMA', liveTitle:'Bu konuyla ilgili bir soru veya bilgi paylaşın', liveBody:'Paylaşımlar incelemeden sonra yayınlanır. Lütfen doğru ve saygılı olun; kişisel veri paylaşmayın.', signIn:'Katılmak için giriş yapın', commentPlaceholder:'Faydalı bir yorum veya soru yazın…', submit:'İncelemeye gönder', pending:'Yorumunuz moderasyondan sonra görünecektir.', noComments:'Bu konuda henüz yayınlanmış yorum yok.', loading:'Yorumlar yükleniyor…', error:'Yorumlar şu anda yüklenemedi.', like:'Faydalı', useful:'Yardımcı', insightful:'Değerli', report:'Bildir', reply:'Yanıtla', replyTo:'Yanıtlanan', cancelReply:'Yanıtı iptal et', sent:'Yorumunuz incelemeye gönderildi.', short:'Lütfen 3 ile 2.000 karakter arasında girin.', reportReason:'Neden: spam, abuse, misinformation, copyright, privacy veya other', reportSent:'Bildiriminiz moderasyon ekibine iletildi.'
    },
    id: {
      eyebrow:'KOMUNITAS · PRAPELUNCURAN', title:'Komunitas pengetahuan sedang disiapkan', body:'Komentar, tanggapan bermanfaat, dan profil anggota sedang disiapkan dengan mengutamakan keamanan akun serta moderasi.', cta:'Jelajahi rencana komunitas', status:'Belum diluncurkan', statusLabel:'Status peluncuran komunitas', member:'Anggota Functivo',
      liveEyebrow:'KOMUNITAS PENGETAHUAN · DISKUSI TERMODERASI', liveTitle:'Bagikan pertanyaan atau pengetahuan terkait topik ini', liveBody:'Kiriman ditampilkan setelah ditinjau. Harap akurat, sopan, dan jangan membagikan data pribadi.', signIn:'Masuk untuk berpartisipasi', commentPlaceholder:'Tulis komentar atau pertanyaan yang bermanfaat…', submit:'Kirim untuk ditinjau', pending:'Komentar Anda akan tampil setelah moderasi.', noComments:'Belum ada komentar yang diterbitkan pada topik ini.', loading:'Memuat komentar…', error:'Komentar belum dapat dimuat saat ini.', like:'Bermanfaat', useful:'Membantu', insightful:'Berwawasan', report:'Laporkan', reply:'Balas', replyTo:'Membalas', cancelReply:'Batalkan balasan', sent:'Komentar Anda telah dikirim untuk ditinjau.', short:'Masukkan minimal 3 dan maksimal 2.000 karakter.', reportReason:'Alasan: spam, abuse, misinformation, copyright, privacy, atau other', reportSent:'Laporan Anda telah dikirim ke tim moderasi.'
    },
    ur: {
      eyebrow:'کمیونٹی · قبل از آغاز', title:'علمی کمیونٹی زیر تیاری ہے', body:'اکاؤنٹ کی حفاظت اور نگرانی کو اولین ترجیح دیتے ہوئے تبصرے، مفید ردعمل اور رکن پروفائلز تیار کیے جا رہے ہیں۔', cta:'کمیونٹی منصوبہ دیکھیں', status:'ابھی فعال نہیں', statusLabel:'کمیونٹی کے آغاز کی کیفیت', member:'Functivo رکن',
      liveEyebrow:'علمی کمیونٹی · زیر نگرانی گفتگو', liveTitle:'اس موضوع سے متعلق سوال یا معلومات شیئر کریں', liveBody:'تحریریں جائزے کے بعد شائع ہوتی ہیں۔ براہ کرم درست اور شائستہ رہیں اور ذاتی معلومات شیئر نہ کریں۔', signIn:'شرکت کے لیے سائن ان کریں', commentPlaceholder:'ایک مفید تبصرہ یا سوال لکھیں…', submit:'جائزے کے لیے بھیجیں', pending:'آپ کا تبصرہ نگرانی کے بعد ظاہر ہوگا۔', noComments:'اس موضوع پر ابھی تک کوئی شائع شدہ تبصرہ موجود نہیں۔', loading:'تبصرے لوڈ ہو رہے ہیں…', error:'فی الحال تبصرے لوڈ نہیں ہو سکے۔', like:'مفید', useful:'مددگار', insightful:'بصیرت افروز', report:'رپورٹ کریں', reply:'جواب دیں', replyTo:'جواب بنام', cancelReply:'جواب منسوخ کریں', sent:'آپ کا تبصرہ جائزے کے لیے بھیج دیا گیا ہے۔', short:'کم از کم 3 اور زیادہ سے زیادہ 2,000 حروف درج کریں۔', reportReason:'وجہ: spam، abuse، misinformation، copyright، privacy یا other', reportSent:'آپ کی رپورٹ نگرانی کی ٹیم کو بھیج دی گئی ہے۔'
    }
  };
  const text = () => {
    const l = activeLang();
    const base = COPY[l] || COPY.en;
    const i18n = window.FUNCTIVO_I18N?.[l];
    if (!i18n?.communityTitle) return base;
    return {
      ...base,
      eyebrow: i18n.communityEyebrow || base.eyebrow,
      title: i18n.communityTitle || base.title,
      body: i18n.communityBody || base.body,
      cta: i18n.communityCta || base.cta,
      status: i18n.communityStatus || base.status,
      statusLabel: i18n.communityStatusLabel || base.statusLabel,
      member: i18n.communityMember || base.member
    };
  };

  function getTarget() {
    const params = new URLSearchParams(location.search);
    const id = String(params.get('id') || '');
    if (location.pathname.endsWith('/topic.html')) return { type:'topic', slug:id || 'knowledge-topic' };
    if (location.pathname.endsWith('/record.html')) {
      const type = String(params.get('type') || 'page');
      return { type:['definition','device','company','brand','product'].includes(type) ? type : 'page', slug:id || 'knowledge-record' };
    }
    return { type:'page', slug:'knowledge-hub' };
  }

  function node(tag, className, value) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (value !== undefined) element.textContent = value;
    return element;
  }

  async function api(url, options = {}) {
    const response = await fetch(url, { credentials:'same-origin', cache:'no-store', ...options, headers:{ accept:'application/json', ...(options.headers || {}) } });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || 'Request failed');
    return payload;
  }
  async function csrf() {
    if (csrfToken) return csrfToken;
    const result = await api('/api/auth/csrf'); csrfToken = result.csrfToken; return csrfToken;
  }

  function renderNotice(article) {
    if (!article || article.querySelector('[data-phase11-community]')) return;
    const section = node('section','phase11-community-notice');
    section.dataset.phase11Community = 'true';
    const mark = node('div','phase11-community-mark'); mark.setAttribute('aria-hidden','true');
    for (let i=0;i<3;i++) mark.append(node('span'));
    const copy = node('div','phase11-community-copy');
    copy.append(node('span','phase11-community-eyebrow',text().eyebrow),node('h2','',text().title),node('p','',text().body));
    const link = node('a','phase11-community-link',text().cta + ' ↗'); link.href=`community-preview.html?lang=${encodeURIComponent(activeLang())}`; copy.append(link);
    const badge = node('span','phase11-community-state',text().status); badge.setAttribute('aria-label',text().statusLabel);
    section.append(mark,copy,badge); article.append(section);
  }

  function renderComment(comment, root) {
    const card = node('article','phase11-comment');
    const head = node('div','phase11-comment-head');
    const author = node('strong','',comment.author_display_name || text().member);
    const date = node('time','',new Date(comment.created_at).toLocaleDateString(DATE_LOCALES[activeLang()] || 'en-US'));
    head.append(author,date);
    const body = node('p','phase11-comment-body',comment.body || '');
    const actions = node('div','phase11-comment-actions');
    for (const [kind,label] of [['like',text().like],['useful',text().useful],['insightful',text().insightful]]) {
      const button = node('button','phase11-comment-action',`${label} · ${comment.reactions?.[kind] || 0}`);
      button.type='button'; button.addEventListener('click',async()=>{
        try { await writeAction(`/api/community/comments/${comment.id}/reactions`,'POST',{reaction:kind}); button.disabled=true; button.textContent=label+' ✓'; }
        catch { button.textContent=label; }
      }); actions.append(button);
    }
    const report = node('button','phase11-comment-report',text().report); report.type='button'; report.addEventListener('click',async()=>{
      const raw = window.prompt(text().reportReason,'other');
      if (!raw) return;
      const reason = raw.trim().toLowerCase().split(/\s+/)[0];
      if (!['spam','abuse','misinformation','copyright','privacy','other'].includes(reason)) return;
      try { await writeAction(`/api/community/comments/${comment.id}/reports`,'POST',{reason}); report.textContent='✓'; report.disabled=true; }
      catch { /* no sensitive report text is shown back to the page */ }
    }); actions.append(report);
    card.append(head,body,actions); root.append(card);
    return card;
  }

  async function writeAction(url, method, body) {
    const token = await csrf();
    return api(url,{method,headers:{'content-type':'application/json','x-csrf-token':token},body:JSON.stringify(body)});
  }

  async function renderLiveCommunity(article) {
    if (!article || article.querySelector('[data-phase11-community]')) return;
    const section = node('section','phase11-community-live'); section.dataset.phase11Community='true';
    const header=node('div','phase11-community-live-heading');
    header.append(node('span','phase11-community-eyebrow',text().liveEyebrow),node('h2','',text().liveTitle),node('p','',text().liveBody));
    const content=node('div','phase11-community-content');
    const list=node('div','phase11-comments-list',text().loading); list.setAttribute('aria-live','polite');
    const formWrap=node('div','phase11-community-form-wrap');
    const form=node('form','phase11-community-form');
    const replyLabel=node('p','phase11-reply-label'); replyLabel.hidden=true;
    const textarea=node('textarea',''); textarea.rows=4; textarea.maxLength=2000; textarea.required=true; textarea.minLength=3; textarea.placeholder=text().commentPlaceholder; textarea.setAttribute('aria-label',text().commentPlaceholder);
    const submit=node('button','phase11-community-submit',text().submit); submit.type='submit';
    const formMessage=node('p','phase11-community-message'); formMessage.setAttribute('role','status'); formMessage.hidden=true;
    form.append(replyLabel,textarea,submit,formMessage); formWrap.append(form);
    const accountLink=node('a','phase11-community-account',text().signIn);accountLink.href=`account.html?lang=${encodeURIComponent(activeLang())}`;accountLink.hidden=true;
    content.append(list,formWrap,accountLink); section.append(header,content); article.append(section);

    let parentId=null;
    let authenticated=false;
    try { const me=await api('/api/auth/me'); authenticated=Boolean(me.authenticated); }
    catch { authenticated=false; }
    if (!authenticated) { form.hidden=true; accountLink.hidden=false; }
    else form.hidden=false;

    async function loadComments() {
      try {
        const query=new URLSearchParams({targetType:target.type,targetSlug:target.slug});
        const result=await api(`/api/community/comments?${query}`);
        list.replaceChildren();
        const comments=result.comments||[];
        if (!comments.length) { list.append(node('p','phase11-comments-empty',text().noComments)); return; }
        comments.forEach(comment=>{
          const card=renderComment(comment,list);
          const reply=node('button','phase11-comment-reply',text().reply); reply.type='button';
          reply.addEventListener('click',()=>{ if (!authenticated) { location.href=`account.html?lang=${encodeURIComponent(activeLang())}`; return; } parentId=comment.id; replyLabel.hidden=false; replyLabel.textContent=`${text().replyTo}: ${comment.author_display_name || text().member}`; textarea.focus(); });
          card?.querySelector('.phase11-comment-actions')?.append(reply);
        });
      } catch { list.replaceChildren(node('p','phase11-comments-empty',text().error)); }
    }
    form.addEventListener('submit',async event=>{
      event.preventDefault(); const value=textarea.value.trim();
      if (value.length<3 || value.length>2000) { formMessage.hidden=false; formMessage.textContent=text().short; return; }
      submit.disabled=true;
      try {
        await writeAction('/api/community/comments','POST',{targetType:target.type,targetSlug:target.slug,parentId,body:value});
        textarea.value=''; parentId=null; replyLabel.hidden=true; formMessage.hidden=false; formMessage.textContent=text().sent; await loadComments();
      } catch(error) { formMessage.hidden=false; formMessage.textContent=error.message || text().error; }
      finally { submit.disabled=false; }
    });
    await loadComments();
  }

  function apply() {
    const root=document.querySelector(ROOT_SELECTOR); if (!root) return;
    const articles=root.querySelectorAll(ARTICLE_SELECTOR);
    articles.forEach(article=>{
      if (latestStatus?.enabled) renderLiveCommunity(article);
      else renderNotice(article);
    });
  }

  async function refreshStatus() {
    try {
      const response=await fetch('/api/community/status',{headers:{accept:'application/json'},cache:'no-store'});
      if (!response.ok) return;
      latestStatus=await response.json();
    } catch { latestStatus=null; }
  }
  target=getTarget();
  const root=document.querySelector(ROOT_SELECTOR);
  if (root && 'MutationObserver' in window) {
    const observer=new MutationObserver(()=>apply()); observer.observe(root,{childList:true,subtree:true});
  }
  const languageObserver=new MutationObserver(()=>{
    document.querySelectorAll('[data-phase11-community]').forEach(node=>node.remove()); apply();
  });
  languageObserver.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  refreshStatus().finally(apply); apply();
  window.FUNCTIVO_COMMUNITY_STATUS=()=>latestStatus?structuredClone(latestStatus):null;
})();
