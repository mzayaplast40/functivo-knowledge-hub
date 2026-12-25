/* Japanese (ja) localization overlay for all 52 taxonomy topics. */
(() => {
  "use strict";
  const TAIL = " このページでは、当該トピックの背景を分かりやすく整理し、関連用語や重要な観点をまとめています。技術的・法的・財務的な判断を行う際は、必ず公式ドキュメントおよび信頼できる専門情報源をご確認ください。";
  const GROUPS = {
    "Core concepts": "基本概念",
    "Companies & brands": "企業・ブランド",
    "Hardware & devices": "ハードウェア・機器",
    "Support & compatibility": "サポート・互換性",
    "Software by use": "用途別ソフトウェア",
    "Systems & editions": "システム・エディション",
    "Artificial intelligence": "人工知能",
    "Economics & markets": "経済・市場",
    "Natural sciences": "自然科学",
    "Education & disciplines": "教育・学問分野",
    "Geography & places": "地理・場所",
    "Industry & products": "産業・製品",
    "Sports & entertainment": "スポーツ・エンターテインメント"
  };
  const BY_ID = {
    "scientific-terminology": ["科学用語", "各科学分野における現象、原理、プロセスを記述するための専門用語。", "Core concepts"],
    "technical-concepts": ["技術概念", "デジタルシステム、機器、サービスの仕組みを理解するための中核用語。", "Core concepts"],
    "economic-terms": ["経済用語", "市場、生産、価格、経済政策を理解するための基礎的な概念。", "Core concepts"],
    "legal-concepts": ["法律概念", "法原則および法律用語の入門ガイド。正式な解釈については関係法令をご参照ください。", "Core concepts"],
    "samsung": ["Samsung", "電子機器、スマートデバイス、デジタルサービスを手がけるグローバルテクノロジー企業。", "Companies & brands"],
    "apple": ["Apple", "統合されたエコシステムのもとでハードウェア、ソフトウェア、デジタルサービスを開発するテクノロジー企業。", "Companies & brands"],
    "hp": ["HP", "パソコン、プリンター、オフィス向けソリューションで知られるテクノロジーブランド。", "Companies & brands"],
    "microsoft": ["Microsoft", "Windows をはじめ、クラウドサービスやデバイスを展開するソフトウェア・テクノロジー企業。", "Companies & brands"],
    "cpu-processor": ["CPU プロセッサ", "コンピュータやデジタル機器で命令を実行し、データを処理する中核演算装置。", "Hardware & devices"],
    "computer-printer": ["コンピュータプリンタ", "デジタル文書や画像を紙などの媒体へ印刷出力する周辺機器。", "Hardware & devices"],
    "scanner": ["スキャナ", "紙の文書や写真をデジタル画像として取り込み、保存や加工を可能にする機器。", "Hardware & devices"],
    "router": ["ルーター", "ネットワーク間および接続機器間でデータトラフィックを中継・転送する通信機器。", "Hardware & devices"],
    "printer-drivers": ["プリンタドライバ", "OS がプリンタと通信し、印刷ジョブを正確に送信するためのソフトウェア。", "Support & compatibility"],
    "audio-drivers": ["オーディオドライバ", "OS が音響ハードウェアを制御し、音声入出力を管理するためのソフトウェア。", "Support & compatibility"],
    "network-drivers": ["ネットワークドライバ", "OS がネットワークアダプタを制御し、有線・無線通信を行うためのソフトウェア。", "Support & compatibility"],
    "firmware": ["ファームウェア", "電子機器の基本的なハードウェア機能を直接制御する組み込みソフトウェア。", "Support & compatibility"],
    "design-software": ["デザインソフトウェア", "ビジュアルデザイン、グラフィック、各種出版物を制作するためのアプリケーション。", "Software by use"],
    "photo-editing": ["写真編集", "画像の補正、画質向上、カラー管理、レイヤー編集、書き出しを行うツール。", "Software by use"],
    "video-editing": ["動画編集", "映像素材のカット・配置、音声処理、エフェクトや字幕の追加を行うソフトウェア。", "Software by use"],
    "developer-tools": ["開発ツール", "ソフトウェアの記述、テスト、管理、パフォーマンス監視を行う環境およびツール。", "Software by use"],
    "windows-11": ["Windows 11", "複数のエディション、システム要件、継続的な更新機構を備えたデスクトップ OS。", "Systems & editions"],
    "macos": ["macOS", "ハードウェアとソフトウェアの緊密な統合を前提に設計された、Mac 向け Apple 製 OS。", "Systems & editions"],
    "linux": ["Linux", "Linux カーネルを基盤とし、多様なディストリビューションを持つオペレーティングシステム群。", "Systems & editions"],
    "android-ios": ["Android と iOS", "それぞれ独自のアプリエコシステム、更新方式、機能を備えた主要モバイル OS。", "Systems & editions"],
    "artificial-intelligence": ["人工知能", "通常は人間の認知能力を必要とするタスクをシステムで実現するための研究分野。", "Artificial intelligence"],
    "machine-learning": ["機械学習", "データから規則性を学習させ、特定タスクの予測や分類を行う人工知能の手法。", "Artificial intelligence"],
    "cloud-computing": ["クラウドコンピューティング", "ネットワーク経由で計算資源やストレージなどの IT リソースをオンデマンド提供する形態。", "Artificial intelligence"],
    "cybersecurity": ["サイバーセキュリティ", "システム、ネットワーク、データをデジタル上の脅威から保護するための実践と技術。", "Artificial intelligence"],
    "economic-inflation": ["インフレーション", "時間の経過とともに物価水準全体が持続的に上昇する経済現象。", "Economics & markets"],
    "currency-exchange": ["為替レート", "経済や市場要因の影響を受けて変動する、ある通貨に対する別通貨の交換比率。", "Economics & markets"],
    "stocks": ["株式", "企業に対する所有権の一部を表し、発行条件や関連法令の規律を受ける有価証券。", "Economics & markets"],
    "accounting": ["会計学", "財務取引を記録・分類・集計し、財務諸表として報告するための体系。", "Economics & markets"],
    "physics": ["物理学", "物質、エネルギー、運動、力、および自然現象の法則を解明する基礎科学。", "Natural sciences"],
    "chemistry": ["化学", "物質の組成、性質、変化、および化学反応を研究する自然科学。", "Natural sciences"],
    "biology": ["生物学", "生命体の構造、機能、進化、および環境との相互作用を研究する自然科学。", "Natural sciences"],
    "astronomy": ["天文学", "天体、宇宙空間、および地球大気圏外の自然現象を研究する科学。", "Natural sciences"],
    "university-majors": ["大学専攻", "高等教育機関においてカリキュラムや学位区分ごとに設けられる学問分野。", "Education & disciplines"],
    "academic-degrees": ["学位", "所定の履修要件を修了した者に対し、教育機関が授与する学歴資格。", "Education & disciplines"],
    "scientific-method": ["科学的方法", "問いの立て方、仮説検証、結果分析を通じて真理を探究する体系的手法。", "Education & disciplines"],
    "inventions": ["発明", "特定の課題を解決し、新たな機能や手段を実現する革新的な仕組みや道具。", "Education & disciplines"],
    "countries-capitals": ["国と首都", "世界各国、首都、地理的位置および特徴に関する基礎情報。", "Geography & places"],
    "continents": ["大陸", "地球の陸地を大区分する地理的単位。境界定義は地理モデルにより異なる場合があります。", "Geography & places"],
    "oceans-seas": ["海洋", "面積、水深、地理的特性が異なる地球上の広大な塩水域。", "Geography & places"],
    "rivers": ["河川", "陸上を流れ、生態系や人々の暮らしと深く関わる自然の水路。", "Geography & places"],
    "3d-printing": ["3D プリント", "デジタルモデルに基づき材料を層状に積み上げて立体物を造形する付加製造技術。", "Industry & products"],
    "raw-materials": ["原材料", "他の製品の製造や加工に用いられる基礎的な投入資材。", "Industry & products"],
    "industrial-machines": ["産業機械", "生産、成形、組立、搬送などの工程で使用される工業用設備。", "Industry & products"],
    "technical-specifications": ["技術仕様", "製品や機器の特性、性能パラメータ、使用要件を記述した詳細データ。", "Industry & products"],
    "olympic-sports": ["オリンピック競技", "オリンピック大会で実施される競技、種目、および基本ルール。", "Sports & entertainment"],
    "football-rules": ["サッカーのルール", "現代サッカーの基本的な競技規則、審判制度、試合構成。", "Sports & entertainment"],
    "sports-equipment": ["スポーツ用品", "競技種目やレベルに応じてトレーニングや試合で使用される用具。", "Sports & entertainment"],
    "video-games": ["ビデオゲーム", "PC、ゲーム機、モバイル機器、クラウド環境で動作するインタラクティブゲーム。", "Sports & entertainment"]
  };
  const payload = Object.freeze({
    groups: Object.freeze(GROUPS),
    byId: Object.freeze(Object.fromEntries(
      Object.entries(BY_ID).map(([id, [title, summary, group]]) => [
        id,
        Object.freeze({ title, summary, group: GROUPS[group] || group, content: summary + TAIL })
      ])
    ))
  });
  window.FUNCTIVO_TAXONOMY_JA = payload;
  if (Array.isArray(window.FUNCTIVO_TAXONOMY?.topics)) {
    for (const topic of window.FUNCTIVO_TAXONOMY.topics) {
      const ja = payload.byId[topic.id];
      if (ja) {
        topic.titleJa = ja.title;
        topic.summaryJa = ja.summary;
        topic.groupJa = ja.group;
        topic.contentJa = ja.content;
      }
    }
  }
})();
