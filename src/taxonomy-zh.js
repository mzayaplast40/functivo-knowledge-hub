/* Simplified Chinese (zh) localization overlay for all 52 taxonomy topics. */
(() => {
  "use strict";
  const TAIL = " 本页面将该主题置于清晰背景中，并提供相关术语与关键维度以便进一步查阅。在作出技术、法律或财务决策前，请务必参考官方文档与专业权威来源。";
  const GROUPS = {
    "Core concepts": "核心概念",
    "Companies & brands": "企业与品牌",
    "Hardware & devices": "硬件与设备",
    "Support & compatibility": "支持与兼容性",
    "Software by use": "按用途分类的软件",
    "Systems & editions": "系统与版本",
    "Artificial intelligence": "人工智能",
    "Economics & markets": "经济与市场",
    "Natural sciences": "自然科学",
    "Education & disciplines": "教育与学科",
    "Geography & places": "地理与地点",
    "Industry & products": "工业与产品",
    "Sports & entertainment": "体育与娱乐"
  };
  const BY_ID = {
    "scientific-terminology": ["科学术语", "用于描述各科学学科中的现象、原理与过程的专业术语。", "Core concepts"],
    "technical-concepts": ["技术概念", "用于解释数字系统、设备及服务工作原理的核心术语。", "Core concepts"],
    "economic-terms": ["经济术语", "用于理解市场、生产、价格与经济政策的基础概念。", "Core concepts"],
    "legal-concepts": ["法律概念", "法律原则与术语的入门指引；如需权威解释请查阅官方立法文本。", "Core concepts"],
    "samsung": ["Samsung", "业务涵盖电子产品、智能设备及数字服务的全球科技公司。", "Companies & brands"],
    "apple": ["Apple", "在一体化生态中开发硬件设备、软件与数字服务的科技公司。", "Companies & brands"],
    "hp": ["HP", "以个人电脑、打印设备及办公解决方案著称的科技品牌。", "Companies & brands"],
    "microsoft": ["Microsoft", "以 Windows 等产品及云服务、设备闻名的软件与科技公司。", "Companies & brands"],
    "cpu-processor": ["CPU 处理器", "在计算机与数字设备中执行指令并处理数据的核心运算单元。", "Hardware & devices"],
    "computer-printer": ["计算机打印机", "将数字文档或图像输出为纸质打印件的外围设备。", "Hardware & devices"],
    "scanner": ["扫描仪", "将纸质文档或照片采集为数字图像以便存储或处理的设备。", "Hardware & devices"],
    "router": ["路由器", "在网络与已连接设备之间转发和调度数据流量的网络设备。", "Hardware & devices"],
    "printer-drivers": ["打印机驱动程序", "使操作系统能够与打印机通信并发送打印任务的软件组件。", "Support & compatibility"],
    "audio-drivers": ["音频驱动程序", "帮助操作系统调用音频硬件并管理声音输出的软件组件。", "Support & compatibility"],
    "network-drivers": ["网络驱动程序", "使操作系统能够驱动网络适配器并通过有线或无线网络通信的软件。", "Support & compatibility"],
    "firmware": ["固件", "直接控制电子设备底层核心硬件功能的嵌入式软件。", "Support & compatibility"],
    "design-software": ["设计软件", "用于创作视觉设计、图形及各类出版素材的应用程序。", "Software by use"],
    "photo-editing": ["图像编辑", "用于调整图像、提升画质、管理色彩、图层及导出的工具。", "Software by use"],
    "video-editing": ["视频编辑", "用于剪辑排列素材、处理音频以及添加特效和字幕的软件。", "Software by use"],
    "developer-tools": ["开发工具", "用于编写、测试、管理软件以及监控性能的环境与工具。", "Software by use"],
    "windows-11": ["Windows 11", "包含多个版本、系统要求及持续更新机制的桌面操作系统。", "Systems & editions"],
    "macos": ["macOS", "Apple 为 Mac 计算机打造的操作系统，围绕软硬件深度集成设计。", "Systems & editions"],
    "linux": ["Linux", "基于 Linux 内核构建、拥有众多发行版的操作系统家族。", "Systems & editions"],
    "android-ios": ["Android 与 iOS", "两大主流移动操作系统，各自拥有独立的应用生态、更新机制与功能特性。", "Systems & editions"],
    "artificial-intelligence": ["人工智能", "研究如何让系统执行通常需要人类认知能力任务的领域。", "Artificial intelligence"],
    "machine-learning": ["机器学习", "让模型从数据中自动学习规律以完成特定任务的人工智能方法。", "Artificial intelligence"],
    "cloud-computing": ["云计算", "通过网络按需提供计算、存储及其他 IT 资源的交付模式。", "Artificial intelligence"],
    "cybersecurity": ["网络安全", "保护系统、网络与数据免受数字威胁的实践与技术体系。", "Artificial intelligence"],
    "economic-inflation": ["通货膨胀", "整体价格水平随时间推移出现的普遍且持续的上涨。", "Economics & markets"],
    "currency-exchange": ["货币汇率", "一种货币相对于另一种货币的价值，受经济与市场因素影响。", "Economics & markets"],
    "stocks": ["股票", "代表对公司所有权份额的有价证券，受发行条款及相关法律约束。", "Economics & markets"],
    "accounting": ["会计学", "用于记录、分类、汇总财务交易并编制报告的系统。", "Economics & markets"],
    "physics": ["物理学", "研究物质、能量、运动、力以及自然现象规律的基础科学。", "Natural sciences"],
    "chemistry": ["化学", "研究物质的组成、性质、转化及化学反应的自然科学。", "Natural sciences"],
    "biology": ["生物学", "研究生命体及其结构、功能、进化与环境的自然科学。", "Natural sciences"],
    "astronomy": ["天文学", "研究天体、宇宙空间及地球大气层以外自然现象的科学。", "Natural sciences"],
    "university-majors": ["大学专业", "高校围绕不同课程体系与学位类型设置的学术领域。", "Education & disciplines"],
    "academic-degrees": ["学位", "教育机构在学生完成规定培养要求后授予的学历资格。", "Education & disciplines"],
    "scientific-method": ["科学方法", "通过提出问题、验证假设与分析结果来探索规律的系统方法。", "Education & disciplines"],
    "inventions": ["发明", "用于解决特定问题或实现特定功能的新方案、工具或方法。", "Education & disciplines"],
    "countries-capitals": ["国家与首都", "关于世界各国、首都、地理位置与地理特征的基础介绍。", "Geography & places"],
    "continents": ["大洲", "地球陆地的大型地理分区，其划分边界因地理模型而异。", "Geography & places"],
    "oceans-seas": ["海洋", "在面积、深度与地理特征上各不相同的咸水体。", "Geography & places"],
    "rivers": ["河流", "流经陆地并与生态系统及人类聚落紧密相连的自然水道。", "Geography & places"],
    "3d-printing": ["3D 打印", "依据数字模型逐层堆积材料以制造实体物体的增材制造技术。", "Industry & products"],
    "raw-materials": ["原材料", "用于制造或加工其他产品的基础投入材料。", "Industry & products"],
    "industrial-machines": ["工业机械", "用于生产、成型、装配及物料搬运的工业设备。", "Industry & products"],
    "technical-specifications": ["技术规格", "描述产品或设备的特性、性能参数与使用要求的详细资料。", "Industry & products"],
    "olympic-sports": ["奥林匹克项目", "探索奥林匹克运动会所设项目、分项及通用规则。", "Sports & entertainment"],
    "football-rules": ["足球规则", "介绍现代足球运动的基本竞赛规则、裁判制度与比赛结构。", "Sports & entertainment"],
    "sports-equipment": ["体育器材", "用于训练与比赛的装备，因运动项目与竞技水平而异。", "Sports & entertainment"],
    "video-games": ["电子游戏", "运行在电脑、主机、移动设备或云平台上的交互式游戏。", "Sports & entertainment"]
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
  window.FUNCTIVO_TAXONOMY_ZH = payload;
  if (Array.isArray(window.FUNCTIVO_TAXONOMY?.topics)) {
    for (const topic of window.FUNCTIVO_TAXONOMY.topics) {
      const zh = payload.byId[topic.id];
      if (zh) {
        topic.titleZh = zh.title;
        topic.summaryZh = zh.summary;
        topic.groupZh = zh.group;
        topic.contentZh = zh.content;
      }
    }
  }
})();
