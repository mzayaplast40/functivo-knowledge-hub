/* Korean (ko) localization overlay for all 52 taxonomy topics. */
(() => {
  "use strict";
  const TAIL = " 이 페이지는 해당 주제의 배경을 체계적으로 정리하고 관련 용어와 핵심 관점을 함께 제공합니다. 기술·법률·재무 관련 의사 결정을 내릴 때는 반드시 공식 문서와 공인된 전문 자료를 확인하시기 바랍니다.";
  const GROUPS = {
    "Core concepts": "핵심 개념",
    "Companies & brands": "기업 및 브랜드",
    "Hardware & devices": "하드웨어 및 장치",
    "Support & compatibility": "지원 및 호환성",
    "Software by use": "용도별 소프트웨어",
    "Systems & editions": "시스템 및 에디션",
    "Artificial intelligence": "인공지능",
    "Economics & markets": "경제 및 시장",
    "Natural sciences": "자연과학",
    "Education & disciplines": "교육 및 학문 분야",
    "Geography & places": "지리 및 장소",
    "Industry & products": "산업 및 제품",
    "Sports & entertainment": "스포츠 및 엔터테인먼트"
  };
  const BY_ID = {
    "scientific-terminology": ["과학 용어", "다양한 과학 분야 전반의 현상, 원리 및 과정을 설명하기 위해 사용되는 전문 용어입니다.", "Core concepts"],
    "technical-concepts": ["기술 개념", "디지털 시스템, 장치 및 서비스의 작동 방식을 이해하는 데 필요한 핵심 용어입니다.", "Core concepts"],
    "economic-terms": ["경제 용어", "시장, 생산, 가격 결정 및 경제 정책을 이해하기 위한 기초 개념입니다.", "Core concepts"],
    "legal-concepts": ["법률 개념", "법원칙과 법률 용어에 대한 입문 안내입니다. 공식 해석은 해당 법령 원문을 참조하시기 바랍니다.", "Core concepts"],
    "samsung": ["Samsung", "전자제품, 스마트 기기 및 디지털 서비스를 제공하는 글로벌 기술 기업입니다.", "Companies & brands"],
    "apple": ["Apple", "통합된 생태계 아래 하드웨어, 소프트웨어 및 디지털 서비스를 개발하는 기술 기업입니다.", "Companies & brands"],
    "hp": ["HP", "개인용 컴퓨터, 프린터 및 오피스 솔루션으로 잘 알려진 기술 브랜드입니다.", "Companies & brands"],
    "microsoft": ["Microsoft", "Windows 운영체제, 클라우드 서비스 및 각종 장치를 제공하는 소프트웨어 및 기술 기업입니다.", "Companies & brands"],
    "cpu-processor": ["CPU 프로세서", "컴퓨터와 디지털 장치 내부에서 명령어를 실행하고 데이터를 처리하는 핵심 연산 장치입니다.", "Hardware & devices"],
    "computer-printer": ["컴퓨터 프린터", "디지털 문서와 이미지를 종이 등의 물리적 매체로 출력하는 출력 장치입니다.", "Hardware & devices"],
    "scanner": ["스캐너", "종이 문서나 사진을 디지털 이미지로 변환하여 저장·편집할 수 있도록 캡처하는 장치입니다.", "Hardware & devices"],
    "router": ["라우터", "네트워크 간 및 연결된 장치 간에 데이터 트래픽을 중계하고 전달하는 네트워크 장치입니다.", "Hardware & devices"],
    "printer-drivers": ["프린터 드라이버", "운영체제가 프린터와 통신하고 인쇄 작업을 정확하게 전달하도록 돕는 소프트웨어입니다.", "Support & compatibility"],
    "audio-drivers": ["오디오 드라이버", "운영체제가 사운드 하드웨어를 제어하고 오디오 입출력을 관리하도록 하는 소프트웨어입니다.", "Support & compatibility"],
    "network-drivers": ["네트워크 드라이버", "운영체제가 네트워크 어댑터를 제어하고 유·무선 통신을 수행하도록 하는 소프트웨어입니다.", "Support & compatibility"],
    "firmware": ["펌웨어", "전자 장치의 기본적인 하드웨어 동작을 직접 제어하는 내장 소프트웨어입니다.", "Support & compatibility"],
    "design-software": ["디자인 소프트웨어", "시각 디자인, 그래픽 및 다양한 출판물을 제작하기 위한 응용 프로그램입니다.", "Software by use"],
    "photo-editing": ["사진 편집", "이미지 보정, 화질 향상, 색상 관리, 레이어 작업 및 내보내기를 위한 도구입니다.", "Software by use"],
    "video-editing": ["영상 편집", "영상 클립을 자르고 배치하며 오디오, 효과 및 자막을 추가하는 소프트웨어입니다.", "Software by use"],
    "developer-tools": ["개발자 도구", "소프트웨어 코드를 작성, 테스트, 관리하고 성능을 모니터링하는 환경과 도구입니다.", "Software by use"],
    "windows-11": ["Windows 11", "다양한 에디션, 시스템 요구 사항 및 지속적인 업데이트 체계를 갖춘 데스크톱 운영체제입니다.", "Systems & editions"],
    "macos": ["macOS", "하드웨어와 소프트웨어의 긴밀한 통합을 중심으로 설계된 Mac용 Apple 운영체제입니다.", "Systems & editions"],
    "linux": ["Linux", "Linux 커널을 기반으로 다양한 배포판 형태로 제공되는 운영체제 계열입니다.", "Systems & editions"],
    "android-ios": ["Android 및 iOS", "고유의 앱 생태계, 업데이트 체계 및 기능을 갖춘 주요 모바일 운영체제입니다.", "Systems & editions"],
    "artificial-intelligence": ["인공지능", "일반적으로 인간의 인지 능력이 필요한 작업을 시스템으로 구현하는 기술 연구 분야입니다.", "Artificial intelligence"],
    "machine-learning": ["머신러닝", "데이터로부터 패턴을 학습해 특정 작업의 예측과 분류를 수행하는 인공지능 기법입니다.", "Artificial intelligence"],
    "cloud-computing": ["클라우드 컴퓨팅", "네트워크를 통해 컴퓨팅 자원과 스토리지 등 IT 리소스를 온디맨드로 제공하는 모델입니다.", "Artificial intelligence"],
    "cybersecurity": ["사이버 보안", "시스템, 네트워크 및 데이터를 디지털 위협으로부터 보호하기 위한 실무와 기술 체계입니다.", "Artificial intelligence"],
    "economic-inflation": ["인플레이션", "시간이 지남에 따라 전반적인 물가 수준이 지속적으로 상승하는 경제 현상입니다.", "Economics & markets"],
    "currency-exchange": ["환율", "경제적 요인과 시장 수급에 따라 변동하는 한 통화 대비 다른 통화의 교환 비율입니다.", "Economics & markets"],
    "stocks": ["주식", "기업에 대한 지분 소유권을 나타내며 발행 조건과 관련 법규의 적용을 받는 유가증권입니다.", "Economics & markets"],
    "accounting": ["회계학", "재무 거래를 기록, 분류, 요약하여 재무제표로 보고하는 체계적인 정보 산출 절차입니다.", "Economics & markets"],
    "physics": ["물리학", "물질, 에너지, 운동, 힘 및 자연 현상의 근본 법칙을 탐구하는 기초 과학입니다.", "Natural sciences"],
    "chemistry": ["화학", "물질의 조성, 성질, 변화 및 화학 반응을 연구하는 자연과학입니다.", "Natural sciences"],
    "biology": ["생물학", "생명체의 구조, 기능, 진화 및 환경과의 상호작용을 연구하는 자연과학입니다.", "Natural sciences"],
    "astronomy": ["천문학", "천체, 우주 공간 및 지구 대기권 밖의 자연 현상을 연구하는 과학 분야입니다.", "Natural sciences"],
    "university-majors": ["대학 전공", "고등교육 기관에서 교육 과정과 학위 체계에 따라 개설되는 세부 학문 분야입니다.", "Education & disciplines"],
    "academic-degrees": ["학위", "정해진 교육 과정을 이수한 학습자에게 교육 기관이 수여하는 공인 학력 자격입니다.", "Education & disciplines"],
    "scientific-method": ["과학적 방법", "질문 설정, 가설 검증 및 결과 분석을 통해 지식을 탐구하는 체계적 연구 방법론입니다.", "Education & disciplines"],
    "inventions": ["발명", "특정 문제를 해결하고 새로운 기능이나 수단을 구현하는 혁신적인 장치와 방법입니다.", "Education & disciplines"],
    "countries-capitals": ["국가 및 수도", "전 세계 국가, 수도, 지리적 위치 및 주요 특징에 관한 기초 정보입니다.", "Geography & places"],
    "continents": ["대륙", "지구의 주요 육지 덩어리를 구분하는 대단위 지리 구분으로, 경계 기준은 지리 모델에 따라 다를 수 있습니다.", "Geography & places"],
    "oceans-seas": ["해양", "면적, 수심 및 지리적 특성이 서로 다른 지구의 광대한 염수 수역입니다.", "Geography & places"],
    "rivers": ["하천", "육지를 따라 흐르며 생태계와 인간 생활에 밀접한 영향을 미치는 자연 물길입니다.", "Geography & places"],
    "3d-printing": ["3D 프린팅", "디지털 모델을 바탕으로 재료를 층층이 적층해 입체 구조물을 제작하는 적층 제조 기술입니다.", "Industry & products"],
    "raw-materials": ["원자재", "다른 제품을 제조하거나 가공하는 데 투입되는 기초 원료 및 자재입니다.", "Industry & products"],
    "industrial-machines": ["산업 기계", "생산, 성형, 조립 및 자재 이송 공정에 활용되는 산업용 설비와 기계 장치입니다.", "Industry & products"],
    "technical-specifications": ["기술 사양", "제품이나 장비의 특성, 성능 지표 및 사용 요구 사항을 상세히 기술한 제원 정보입니다.", "Industry & products"],
    "olympic-sports": ["올림픽 종목", "올림픽 대회에 포함되는 정식 스포츠 종목, 세부 경기 및 기본 규칙입니다.", "Sports & entertainment"],
    "football-rules": ["축구 경기 규칙", "현대 축구의 기본 경기 규칙, 심판 판정 기준 및 경기 구성 방식입니다.", "Sports & entertainment"],
    "sports-equipment": ["스포츠 장비", "종목과 경기 수준에 맞추어 훈련 및 실제 경기에 사용되는 전문 용구입니다.", "Sports & entertainment"],
    "video-games": ["비디오 게임", "PC, 콘솔, 모바일 기기 및 클라우드 플랫폼에서 실행되는 인터랙티브 게임 소프트웨어입니다.", "Sports & entertainment"]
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
  window.FUNCTIVO_TAXONOMY_KO = payload;
  if (Array.isArray(window.FUNCTIVO_TAXONOMY?.topics)) {
    for (const topic of window.FUNCTIVO_TAXONOMY.topics) {
      const ko = payload.byId[topic.id];
      if (ko) {
        topic.titleKo = ko.title;
        topic.summaryKo = ko.summary;
        topic.groupKo = ko.group;
        topic.contentKo = ko.content;
      }
    }
  }
})();
