/* 역사 지도책 — 콘텐츠 데이터 (화면 코드와 분리)
   구조: 한국사 → 시대 → 전쟁·주제 → 인물·사건·장소. 인물·사건·장소·사료는 각각 독립 저장하고 ID로 연결한다.
   tag: verified(자료로 확인) / debated(해석이 갈림) / legend(후대 전승) / need(추가 확인 필요) / pending(검토 대기) */
window.HISTORY_DATA = {
  mapQueries: {
    okpo: "거제 옥포만",
    happo: "창원 마산합포구 산호동",
    jeokjinpo: "통영 광도면 적진포",
    sacheon: "사천 선진리성",
    dangpo: "통영 당포성지",
    danghangpo: "고성 당항포 관광지",
    yulpo: "거제 장목면",
    hansan: "통영 한산도 제승당",
    angolpo: "창원 진해구 안골동",
    busanpo: "부산 동구 좌천동",
    danghangpo2: "고성 당항포 관광지",
    myeongnyang: "진도 울돌목",
    noryang: "남해 관음포 이락사"
  },
  meta: { title: "이순신과 임진왜란", question: "이순신은 왜 바다로 나갔을까?", version: "0.1" },
  hierarchy: [
    { id: "kr", level: "한국사", name: "한국사" },
    { id: "joseon", level: "시대", name: "조선 시대" },
    { id: "imjin", level: "전쟁·주제", name: "임진왜란 (1592–1598)" }
  ],
  tags: {
    verified: "자료로 확인", debated: "해석이 갈림", legend: "후대 전승",
    need: "추가 확인 필요", pending: "검토 대기"
  },
  sides: {
    joseon: { name: "조선 수군", color: "#2f6fe0", shape: "circle" },
    japan: { name: "일본 수군", color: "#d8372e", shape: "triangle" },
    ming: { name: "명 수군", color: "#8a49c4", shape: "diamond" }
  },

  /* ---------- 사료·자료 목록 ---------- */
  sources: [
    { id: "S1", title: "옥포해전", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "조성도(해군사관학교)", written: "1995년 집필 · 2023-02-07 최종 수정", url: "https://encykorea.aks.ac.kr/Article/E0038825", status: "reviewed", scope: "날짜·위치·참여 인물·규모·결과", refs: "항목 참고문헌: 선조실록, 임진장초, 징비록, 이충무공전서, 일본전사조선역", note: "도구로 열람한 항목 정리본 기준. 원문 문장·쪽 단위 대조는 남아 있음." },
    { id: "S2", title: "한산도대첩", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "조성도(해군사관학교)", written: "1995년 집필 · 2024-05-27 최종 수정", url: "https://encykorea.aks.ac.kr/Article/E0061676", status: "reviewed", scope: "날짜 경과·병력·전술·결과·의의", refs: "항목 참고문헌: 선조실록, 이충무공전서, 임진장초 등", note: "도구로 열람한 항목 정리본 기준. 교전 당일 표기는 추가 확인." },
    { id: "S3", title: "명량대첩", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "조성도(해군사관학교)", written: "1995년 집필 · 2026-08-18 최종 수정", url: "https://encykorea.aks.ac.kr/Article/E0018250", status: "reviewed", scope: "날짜·위치·참여 인물·병력·결과·해류 해석", refs: "항목 참고문헌: 선조실록, 사대문궤, 난중일기, 징비록, 이충무공전서, 명량대첩비문, 「명량해전연구」(조성도, 1982) 등", note: "항목 안에서 연도 표기(선조 30/31)가 서로 다른 곳이 있다고 확인됨. 도구로 열람한 정리본 기준." },
    { id: "S4", title: "노량해전", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "조성도(해군사관학교)", written: "1995년 집필 · 2023-02-07 최종 수정", url: "https://encykorea.aks.ac.kr/Article/E0012716", status: "reviewed", scope: "날짜·병력·결과·이순신 전사 서술", refs: "항목 참고문헌: 선조실록, 징비록, 이충무공전서, 선묘중흥지, 일본전사조선역", note: "음력·양력 표기가 없음. 도구로 열람한 정리본 기준." },
    { id: "S13", title: "합포해전", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "조성도(해군사관학교)", written: "1995년 집필 · 2023-02-07 최종 수정", url: "https://encykorea.aks.ac.kr/Article/E0062376", status: "reviewed", scope: "날짜·위치·참여 인물·결과", refs: "", note: "도구로 열람한 항목 정리본 기준. 날짜의 음력·양력 표기가 항목에 없음." },
    { id: "S14", title: "삼도수군통제사", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "2025-04-11 최종 수정", url: "https://encykorea.aks.ac.kr/Article/E0031240", status: "reviewed", scope: "통제사 신설 시기·초대 통제사 임명", refs: "항목 안에서 『이충무공전서』 수록 교서를 인용", note: "도구로 열람한 항목 정리본 기준. 1597년 재임명 서술은 이 항목에서 확인하지 못함." },
    { id: "S15", title: "임진왜란 (수군 활약 표)", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "1995년 집필 · 2024-09-03 최종 수정", url: "https://encykorea.aks.ac.kr/Article/E0047674", status: "reviewed", scope: "이순신 수군의 1~4차 출동 날짜·전과 개요", refs: "", note: "본문과 표의 날짜가 서로 다른 곳이 있고(예: 한산도 본문 7월 6~13일, 표 7월 8일), 음력·양력 표기가 없음. 사천~율포는 전과가 합산돼 있음." },
    { id: "S16", title: "『선조실록』 85권, 선조 30년 2월 6일 — 이순신을 잡아오도록 김홍미에게 전교하다", kind: "실록 기사 (후대 편찬)", org: "국사편찬위원회 조선왕조실록", author: "실록청", written: "후대 편찬", url: "https://sillok.history.go.kr/id/kna_13002006_003", status: "reviewed", scope: "체포 명령과 원균의 지휘권 인수 조건", refs: "", note: "기사 한 건을 열람. 원문 문장 단위 대조와 번역문 확인은 남아 있음." },
    { id: "S17", title: "『선조실록』 90권, 선조 30년 7월 22일 — 선전관 김식이 한산의 사정을 탐지하고 돌아와서 보고하다", kind: "실록 기사 (후대 편찬)", org: "국사편찬위원회 조선왕조실록", author: "실록청", written: "후대 편찬", url: "https://sillok.history.go.kr/id/kna_13007022_002", status: "reviewed", scope: "칠천량 전투의 시각과 피해 보고", refs: "", note: "기사 머리의 7월 22일은 보고가 실린 날이고, 보고 속 시각은 ‘15일 밤 2경’과 ‘닭이 울 무렵’. 기사 한 건 열람." },
    { id: "S18", title: "『선조실록』 90권, 선조 30년 7월 22일 — 조즙·이순신·권준에게 관직을 제수하다", kind: "실록 기사 (후대 편찬)", org: "국사편찬위원회 조선왕조실록", author: "실록청", written: "후대 편찬", url: "https://sillok.history.go.kr/id/kna_13007022_005", status: "reviewed", scope: "이순신의 삼도 통제사 제수", refs: "", note: "기사 한 건 열람. 이순신이 명령을 실제로 받은 날짜는 이 기사로 확인되지 않음." },
    { id: "S19", title: "『선조수정실록』 26권, 선조 25년 7월 1일 — 이순신이 왜병을 고성 견내량에서 격파하다", kind: "수정실록 기사 (후대 편찬)", org: "국사편찬위원회 조선왕조실록", author: "실록청", written: "후대 편찬(수정)", url: "https://sillok.history.go.kr/id/knb_12507001_009", status: "reviewed", scope: "한산 해전의 장소·전개·적선 수 서술", refs: "", note: "기사 한 건 열람. 기사 머리 날짜(7월 1일)는 전투일이 아닐 수 있어 항목 자료와 따로 적음." },
    { id: "S20", title: "『선조실록』 85권, 선조 30년 2월 4일 — 통제사 이순신을 잡아 율에 따라 죄를 정할 것을 사헌부가 건의하다", kind: "실록 기사 (후대 편찬)", org: "국사편찬위원회 조선왕조실록", author: "실록청", written: "후대 편찬", url: "https://sillok.history.go.kr/id/kna_13002004_001", status: "reviewed", scope: "사헌부의 처벌 건의와 선조의 답", refs: "", note: "기사 한 건 열람. 사헌부가 제기한 혐의는 조정 쪽 주장이라 사실 확인과는 구분해야 함." },
    { id: "S21", title: "『선조수정실록』 31권, 선조 30년 2월 1일 — 통제사 이순신을 하옥시키라 명하고 원균으로 대신하다", kind: "수정실록 기사 (후대 편찬)", org: "국사편찬위원회 조선왕조실록", author: "실록청", written: "후대 편찬(수정)", url: "https://sillok.history.go.kr/id/knb_13002001_001", status: "reviewed", scope: "출전 명령 불이행 경위와 원균 교체", refs: "", note: "기사 한 건 열람. 기사 머리의 2월 1일로 실제 하옥일을 확정할 수 없음." },
    { id: "S22", title: "명량해전 (우리역사넷 · 국사편찬위원회)", kind: "교육용 역사 정보", org: "국사편찬위원회 우리역사넷", author: "", written: "", url: "https://contents.history.go.kr/mobile/kc/view.do?levelId=kc_i302300&code=kc_age_30", status: "reviewed", scope: "7월 18일 패전 소식, 8월 3일 통제사 제수 명령 수령, 9월 7일 벽파진 일본 군선 접근", refs: "", note: "해당 단락을 열람. 날짜의 음력 표기 여부는 페이지에 명시되지 않음." },
    { id: "S23", title: "『선조실록』 27권, 선조 25년 6월 21일 — 원균과 이순신이 한산도·당포에서 승전한 일에 대한 기록", kind: "실록 기사 (후대 편찬)", org: "국사편찬위원회 조선왕조실록", author: "실록청", written: "후대 편찬", url: "https://sillok.history.go.kr/id/kna_12506021_004", status: "reviewed", scope: "한산 해전의 7월 6일·8일 경과와 불태운 일본 배 수", refs: "", note: "기사 한 건 열람. 기사 머리 날짜(6월 21일)와 본문 사건일(7월 8일)이 다름. 음력 표기 여부는 페이지에 명시되지 않음." },
    { id: "S24", title: "이순신과 한산도 대첩 (우리역사넷 · 사료로 본 한국사)", kind: "교육용 사료 해설", org: "국사편찬위원회 우리역사넷", author: "", written: "", url: "https://contents.history.go.kr/mobile/hm/view.do?period=&tabId=e&theme=&levelId=hm_079_0040", status: "reviewed", scope: "『선조실록』 27권 인용 번역문(63척)", refs: "인용 사료: 『선조실록』 27권, 25년 6월 21일", note: "검색으로 열람한 본문 발췌 기준." },
    { id: "S25", title: "승전비 해설 (서울시 광화문광장)", kind: "기관 해설", org: "서울특별시 광화문광장", author: "", written: "", url: "https://gwanghwamun.seoul.go.kr/contents/information.do?cid=1&lid=2&t=con", status: "reviewed", scope: "웅포(1593년 2월 10일~3월 6일, 음력)·절이도(1598년 7월 19일, 음력)·당포(1592년 6월 2일) 해설", refs: "", note: "서울시의 대중 해설. 『조선왕조실록』 등 원사료 대조는 남아 있음." },
    { id: "S26", title: "한산도 해전 (우리역사넷 · 한국사 연대기 해설)", kind: "교육용 해설", org: "국사편찬위원회 우리역사넷", author: "", written: "", url: "https://contents.history.go.kr/mobile/kc/view.do?levelId=kc_i306000&code=kc_age_30", status: "reviewed", scope: "합포·적진포 경과(적진포 13척)", refs: "", note: "검색으로 열람한 발췌 기준." },
    { id: "S27", title: "광화문 친구들 — 이순신 장군 (서울시 광화문광장)", kind: "기관 해설", org: "서울특별시 광화문광장", author: "", written: "", url: "https://gwanghwamun.seoul.go.kr/ghm/cardNews/ghm/friend.do?mid=1040", status: "reviewed", scope: "출생(1545년 한양)과 무과 합격(1576년)", refs: "", note: "서울시의 대중 해설. 출생지 동네 이름과 어린 시절은 이 해설로 확인되지 않음." },
    { id: "S28", title: "이순신", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0044900", status: "reviewed", scope: "출생·성장·무과·관직·전쟁 준비·파직·전사·추증", refs: "", note: "도구로 열람한 항목 정리본 기준." },
    { id: "S29", title: "『정조실록』 43권, 정조 19년 9월 14일 — 《충무공이순신전서》를 발간하다", kind: "실록 기사 (후대 편찬)", org: "국사편찬위원회 조선왕조실록", author: "실록청", written: "후대 편찬", url: "https://sillok.history.go.kr/id/kva_11909014_001", status: "reviewed", scope: "『이충무공전서』 편찬·간행과 인쇄 비용 지원", refs: "", note: "기사 한 건 열람. 번역·원문 문장 단위 대조는 남아 있음." },
    { id: "S30", title: "조선 수군의 활약 — 명량 (우리역사넷 · 한국사 해설)", kind: "교육용 해설", org: "국사편찬위원회 우리역사넷", author: "", written: "", url: "https://contents.history.go.kr/mobile/nh/view.do?levelId=nh_029_0020_0030_0030_0020", status: "reviewed", scope: "9월 7일 어란포 방면 일본 함대와 벽파진 야습 서술", refs: "", note: "검색으로 열람한 발췌 기준. S22와 일본 배 수 서술이 다름." },
    { id: "S31", title: "『이충무공전서』 권8 「난중일기」 정유년 4월 초1일 (공개 전사 텍스트)", kind: "후대 편찬 전집 (공개 전사본)", org: "위키문헌 계열 전사 사이트(wk.100ke.info)", author: "이순신(원저), 후대 편찬", written: "1795년 간행본 계열", url: "https://wk.100ke.info/zh/李忠武公全書/卷八", status: "excerpt", scope: "‘得出圓門’ 포함 여부와 그날 행적", refs: "", note: "한문 전사 텍스트에서 해당 날짜 대목을 열람. 친필본 사진 대조나 간행본 쪽 단위 대조는 아님." },
    { id: "S32", title: "『이충무공전서』 권5 「난중일기」 계사년 2월 초10일 (공개 전사 텍스트)", kind: "후대 편찬 전집 (공개 전사본)", org: "위키문헌 계열 전사 사이트(wk.100ke.info)", author: "이순신(원저), 후대 편찬", written: "1795년 간행본 계열", url: "https://wk.100ke.info/zh-hans/李忠武公全書/卷五", status: "excerpt", scope: "웅포 첫날(2월 10일) 경과", refs: "", note: "간체자 전사 텍스트에서 해당 날짜 대목을 열람. 친필본·간행본 대조는 아님. ‘再度誘引’의 주어(누가 유인했는가)는 번역을 비교해야 함." },
    { id: "S33", title: "난중일기, 시대를 담은 기록 (국립중앙박물관 강연)", kind: "기관 강연 해설", org: "국립중앙박물관", author: "", written: "", url: "https://modu.museum.go.kr/explore/video/20373", status: "reviewed", scope: "정유년 4월 1일 석방과 백의종군 처분", refs: "", note: "강연 자막을 열람. 음력 표기는 페이지에 명시되지 않음." },
    { id: "S34", title: "난중일기 갑오년 6월 2일 (난중일기 원문·국역 사이트)", kind: "원문·국역 사이트", org: "난중일기 사이트(nanjung.goz.kr)", author: "이순신(원저)", written: "", url: "https://nanjung.goz.kr/read?id=473", status: "excerpt", scope: "1594년 6월 2일 하루의 기록", refs: "", note: "해당 날짜의 국역을 열람. 운영 기관과 번역 기준은 따로 확인해야 함." },
    { id: "S35", title: "『선조수정실록』 32권, 선조 31년 11월 1일 — 이순신의 전사 기사", kind: "수정실록 기사 (후대 편찬)", org: "국사편찬위원회 조선왕조실록", author: "실록청", written: "후대 편찬(수정)", url: "https://sillok.history.go.kr/id/knb_13111001_002", status: "reviewed", scope: "왜교 일대 작전과 노량 전투·이순신 전사 서술", refs: "", note: "기사 한 건 열람. 기사 머리 날짜(11월 1일)는 작전 시작일이 아님." },
    { id: "S36", title: "『이충무공전서』 권9 행록 — 7월 24일 대목 (위키문헌 전사)", kind: "후대 편찬 전집 (공개 전사본)", org: "위키문헌", author: "이순신 관련 기록, 후대 편찬", written: "1795년 간행본 계열", url: "https://zh.wikisource.org/wiki/%E6%9D%8E%E5%BF%A0%E6%AD%A6%E5%85%AC%E5%85%A8%E6%9B%B8/%E5%8D%B7%E4%B9%9D", status: "excerpt", scope: "절이도에서 온 보고와 송여종의 노획선 헌납", refs: "", note: "한문 전사 텍스트에서 해당 대목을 열람. 간행본 면 단위 대조는 아님. 연도 표기는 이번에 확인하지 못함." },
    { id: "S37", title: "『선조수정실록』 32권, 선조 31년 8월 1일 — 통제사 이순신이 적병을 강진의 고금도에서 크게 격파하다", kind: "수정실록 기사 (후대 편찬)", org: "국사편찬위원회 조선왕조실록", author: "실록청", written: "후대 편찬(수정)", url: "https://sillok.history.go.kr/id/wnb_13108001_003", status: "reviewed", scope: "고금도 격파 기사(50여 척 소각)", refs: "", note: "기사 한 건 열람. 이 기사를 절이도와 연결하는 것은 후대 연구자의 판단이며 기사에는 절이도 지명이 없음." },
    { id: "S38", title: "『선조실록』 103권, 선조 31년 8월 13일 — 통제사 이순신이 해상 전투 상황과 진 도독의 무례함을 치계하다", kind: "실록 기사 (후대 편찬)", org: "국사편찬위원회 조선왕조실록", author: "실록청", written: "후대 편찬", url: "https://sillok.history.go.kr/id/kna_13108013_004", status: "reviewed", scope: "이순신의 전투 보고(수급 70여 급)", refs: "", note: "기사 한 건 열람. 절이도 지명과 격파한 배의 수는 기사에 없음. ‘70여 급’은 수급 수라서 배의 수가 아님." },
    { id: "S39", title: "『이충무공전서』 권2 장계 — 「당포파왜병장」·「부산파왜병장」 (공개 전사)", kind: "후대 편찬 전집 (공개 전사본)", org: "위키문헌 계열 전사 사이트(wk.100ke.info)", author: "이순신(장계 작성), 후대 편찬", written: "1795년 간행본 계열", url: "https://wk.100ke.info/zh/李忠武公全書/卷二", status: "excerpt", scope: "1592년 사천(5/29)·당항포(6/5~6)·율포(6/7)·부산포(9/1) 대목", refs: "", note: "한문 전사 텍스트에서 해당 날짜 대목을 열람. 간행본 면 단위·장계 원본 대조는 아님. 일본 배 척수는 지점별 서술이 섞여 있어 확정하지 않음." },
    { id: "S40", title: "『이충무공전서』 권4 장계 — 「당항포파왜병장」(1594년) (공개 전사)", kind: "후대 편찬 전집 (공개 전사본)", org: "위키문헌 계열 전사 사이트(wk.100ke.info)", author: "이순신(장계 작성), 후대 편찬", written: "1795년 간행본 계열", url: "https://wk.100ke.info/zh/李忠武公全書/卷四", status: "excerpt", scope: "1594년 3월 3~5일 제2차 당항포 움직임", refs: "", note: "한문 전사 텍스트에서 해당 날짜 대목을 열람. 장계 원본·간행본 면 대조는 아님. 지휘관 이름 표기는 ‘魚泳潭’(어영담)으로 확인." },
    { id: "S41", title: "사천해전", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0026034", status: "reviewed", scope: "사천해전 경과·거북선 첫 실전", refs: "", note: "검색으로 열람한 본문 기준." },
    { id: "S42", title: "군함 (거북선 항목)", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0006731", status: "reviewed", scope: "거북선 진수일·첫 실전 사용", refs: "", note: "검색으로 열람한 본문 기준. ‘배’ 항목은 거북선의 첫 출전을 당포로 적어 항목마다 다름." },
    { id: "S43", title: "나대용", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0011309", status: "reviewed", scope: "거북선 건조 참여 군관", refs: "", note: "검색으로 열람한 본문 기준." },
    { id: "S44", title: "마하수", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0017479", status: "reviewed", scope: "명량해전에서 네 아들과 돌진한 장수", refs: "", note: "검색으로 열람한 본문 기준." },
    { id: "S45", title: "현충사", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0063444", status: "reviewed", scope: "현충사 창건·시설", refs: "", note: "검색으로 열람한 본문 기준." },
    { id: "S46", title: "아산 이충무공 유허", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Contents/Item/E0034347", status: "reviewed", scope: "이순신이 자란 아산과 현충사 연혁", refs: "", note: "검색으로 열람한 본문 기준." },
    { id: "S47", title: "여수 충민사", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0036406", status: "reviewed", scope: "이순신을 모신 최초의 사당", refs: "", note: "검색으로 열람한 본문 기준." },
    { id: "S48", title: "통영 충렬사", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0058141", status: "reviewed", scope: "통영 충렬사 건립", refs: "", note: "검색으로 열람한 본문 기준." },
    { id: "S49", title: "이순신의 첫 번째 출동 – 옥포 해전 [정명섭의 실록 읽기㊽]", kind: "해설 기사", org: "데일리안", author: "정명섭", written: "2026-11-17", url: "https://m.dailian.co.kr/news/view/1715876/", status: "reviewed", scope: "옥포해전 일자진 해설", refs: "", note: "검색으로 열람한 본문 기준." },
    { id: "S49", title: "남해 충렬사", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0012300", status: "reviewed", scope: "관음포 순국을 기리는 사당", refs: "", note: "검색으로 열람한 본문 기준." },
    { id: "S50", title: "이순신 (우리역사넷)", kind: "교육용 해설", org: "국사편찬위원회 우리역사넷", author: "", written: "", url: "https://contents.history.go.kr/mobile/kc/view.do?levelId=kc_n309000&code=kc_age_30", status: "reviewed", scope: "사후 추증·공신 책록·사당", refs: "", note: "검색으로 열람한 발췌 기준." },
    { id: "S51", title: "이순신 증시교지", kind: "국가유산 기록", org: "국가유산청 국가유산포털", author: "", written: "", url: "https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaKdcd=12&ccbaAsno=15641200&ccbaCtcd=34&ccbaCpno=1123415641200&ccbaGcode=MH&ccbaBcode=02&ccbaMcode=01", status: "reviewed", scope: "1643년 충무 시호 교지", refs: "", note: "검색으로 열람한 발췌 기준." },
    { id: "S52", title: "적진포해전", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0049194", status: "reviewed", scope: "적진포해전 날짜·경과·격파 수", refs: "", note: "검색으로 열람한 본문 기준." },
    { id: "S53", title: "당항포해전", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0013958", status: "reviewed", scope: "1592년 제1차·1594년 제2차 당항포해전", refs: "", note: "본문 전체 열람." },
    { id: "S54", title: "율포해전", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0042766", status: "reviewed", scope: "율포해전 날짜·경과·결과", refs: "", note: "본문 열람. 격파 숫자는 항목 안에서도 분명하지 않음." },
    { id: "S55", title: "안골포해전", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0034518", status: "reviewed", scope: "안골포해전 경과·결과", refs: "", note: "본문 열람. 조선 전선 수와 격파 수는 항목에 없음." },
    { id: "S56", title: "부산포해전", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0024286", status: "reviewed", scope: "부산포해전 병력·경과·피해", refs: "", note: "본문 열람." },
    { id: "S57", title: "정운", kind: "문헌 항목", org: "한국민족문화대백과사전(한국학중앙연구원)", author: "", written: "", url: "https://encykorea.aks.ac.kr/Article/E0050645", status: "reviewed", scope: "정운의 부산포 전사", refs: "", note: "검색으로 열람한 본문 기준." },
    { id: "S58", title: "[이순신 승전길을 걷다] (7) 통영 당포해전길", kind: "신문 기사", org: "경남신문", author: "", written: "", url: "http://www.knnews.co.kr/news/articleView.php?idxno=1540855", status: "reviewed", scope: "당포해전 경과", refs: "", note: "신문 해설 기사. 당포해전 전용 문헌은 찾지 못해 보조 자료로 사용." },
    { id: "S59", title: "거북선 (『우리나라의 전통무기』 글)", kind: "학술 글", org: "KISTI 코리아사이언스", author: "", written: "", url: "https://www.koreascience.or.kr/article/JAKO200750541253374.pdf", status: "excerpt", scope: "당포해전 장계의 거북선 돌격 대목", refs: "", note: "검색으로 열람한 발췌 기준. 원문 전체 대조는 아님." },
    { id: "S60", title: "승전지23 메모리투어 장소3_적진포해전장소", kind: "해설 자료", org: "이순신포럼", author: "", written: "", url: "https://yisunshinforum.or.kr/sunshin/sunshin_view.php?board_id=historic&bbs_contents_seq=2275", status: "reviewed", scope: "적진포해전 경과·장계 인용·위치(고성 거류면 화당리 일대)", refs: "옥포파왜병장", note: "검색으로 열람한 본문 기준. 장계 전문과 장수별 격파 수는 열람하지 못함." },
    { id: "S61", title: "적진포해전지 논쟁에 부쳐", kind: "신문 기사", org: "고성신문", author: "", written: "", url: "http://www.gosnews.kr/default/index_view_page.php?part_idx=229&idx=13338", status: "reviewed", scope: "적진포 위치 논쟁(광도면 적덕리·거류면 당동리·동해면 내산리 적포)", refs: "", note: "검색으로 열람한 일부 문장 기준." },
    { id: "S62", title: "[이순신 승전길을 걷다] (8) 고성 당항포해전길", kind: "신문 기사", org: "경남신문", author: "", written: "", url: "http://www.knnews.co.kr/news/articleView.php?idxno=1541894", status: "reviewed", scope: "당항포해전 경과(첩보·합류·공격·퇴로 차단)", refs: "", note: "신문 해설 기사. 보조 자료로 사용." },
    { id: "S63", title: "당항포 해전", kind: "백과 항목", org: "위키백과(한국어)", author: "", written: "", url: "https://ko.wikipedia.org/wiki/당항포_해전", status: "reviewed", scope: "유인 작전·불화살 공격 서술", refs: "", note: "보조 자료. 다른 문헌과 서술이 달라 ‘자료마다 달라요’로만 표시." },
    { id: "S64", title: "임진왜란기 부산대첩의 명칭 유래 (부산파왜병장 인용)", kind: "신문 기고", org: "오마이뉴스", author: "", written: "", url: "https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003146796", status: "reviewed", scope: "이순신 장계(부산파왜병장) 요지 — 지점별 일본 배 수, 정운 추배 장계", refs: "", note: "장계를 인용한 기고문. 보조 자료로 사용." },
    { id: "S65", title: "부산포해전 연구논문(항도부산 제39호)", kind: "학술 논문", org: "항도부산", author: "", written: "2020", url: "https://www.busandabom.net/data/history/ebook/KCI_FI002563568.pdf", status: "reviewed", scope: "출전부터 부산포까지 날짜별 이동·정박", refs: "", note: "논문 일부 열람. 날짜·정박지는 다른 글과 달라 ‘자료마다 달라요’로 표시." },
    { id: "S66", title: "충무공 이순신과 거북선 [27회] 부산포 해전 (1)", kind: "신문 연재", org: "시민의소리", author: "", written: "", url: "https://www.siminsori.com/news/articleView.html?idxno=234394", status: "reviewed", scope: "날짜별 정박(사량·당포·원포·가덕도)과 장림포 전투", refs: "", note: "신문 연재. 보조 자료로 사용." },
    { id: "S67", title: "[특별기획] 이순신의 바다, 옛 뱃길로 톺아보다", kind: "신문 기획", org: "부산일보", author: "", written: "2023", url: "https://mobile.busan.com/view/busan/view.php?code=2023102317000847490", status: "reviewed", scope: "관음포·사량도·천성 선창 등 항로", refs: "", note: "신문 기획 기사. 보조 자료로 사용." },
    { id: "S68", title: "그 유명한 학익진으로 적의 중심 타격한 부산포해전", kind: "신문 기고", org: "오마이뉴스", author: "", written: "", url: "https://www.ohmynews.com/NWS_Web/View/at_pg.aspx?CNTN_CD=A0003039714", status: "reviewed", scope: "가덕도 부근 정박과 8월 26일 날씨 서술", refs: "", note: "현장 답사기. 보조 자료로 사용." },
    { id: "S69", title: "부산포해전을 병법의 관점에서 조망한 논문", kind: "학술 논문(초록)", org: "교보 스콜라", author: "", written: "", url: "https://scholar.kyobobook.co.kr/article/detail/4010026201675", status: "reviewed", scope: "출동 거리 220여 km, 전략적 의의 평가", refs: "", note: "초록만 열람. 보조 자료로 사용." },
    { id: "S70", title: "제2차 당항포 해전", kind: "백과 항목", org: "위키백과(한국어)", author: "", written: "", url: "https://ko.wikipedia.org/wiki/제2차_당항포_해전", status: "reviewed", scope: "공격 부대 편성, 포구별 격침 수, 학익진 시위 서술", refs: "", note: "배 수 등 일부 수치가 서로 맞지 않아 보조 자료로만 사용." },
    { id: "S71", title: "이순신 장계 번역 — 1594년 당항포 승첩 보고 (한국사데이터베이스)", kind: "사료 번역", org: "국사편찬위원회 한국사데이터베이스", author: "이순신(장계 작성)", written: "1594년", url: "https://db.history.go.kr/diachronic/level.do?levelId=sa_070r_0010_0010_0020", status: "excerpt", scope: "일본 배 31척의 이동, 증도 학익진, 진해 선창 10척, 당항포 21척, 이빈 이문, 5일 보고", refs: "", note: "번역문에서 해당 대목을 열람. 원문 대조는 아님." },
    { id: "S72", title: "난중일기 갑오년(1594) 3월 3~5일 (국역 원문)", kind: "원문·국역 사이트", org: "다빈치맵 난중일기 원문/전문", author: "이순신(일기 작성)", written: "1594년", url: "http://www.davincimap.co.kr/davBase/Source/davSource.jsp?Job=Body&SourID=SOUR001258&Lang=한글&Page=3", status: "excerpt", scope: "벽방 척후장 보고, 출항 시각, 빈 배 17척 보고", refs: "", note: "국역 사이트에서 해당 날짜를 열람. 장계와 척수가 달라 비교용으로 사용." },
    { id: "S73", title: "제2차 당항포해전지의 위치 고찰 (동방학지 제210집, 2025)", kind: "학술 논문(초록)", org: "연세대학교 국학연구원", author: "", written: "2025", url: "https://scholar.kyobobook.co.kr/article/detail/4010070956615", status: "reviewed", scope: "괭이바다의 지형, 진해 선창·시구질포·오리량·어선포 위치 검토", refs: "", note: "초록만 확인." },
    { id: "S74", title: "난중일기 속 ‘이순신 전적지’ 경남 4곳 밝혀냈다", kind: "신문 기사", org: "경남신문", author: "", written: "", url: "https://v.daum.net/v/8Itd8gsdTa?f=p", status: "reviewed", scope: "제2차 당항포해전의 포구별 격침 수와 지금의 위치", refs: "", note: "신문 기사. 보조 자료로 사용." },
    { id: "S75", title: "임진왜란 제2차 당항포해전 당시 어선포해전지의 위치를 정확하게 찾았다", kind: "신문 기사", org: "이통합뉴스", author: "", written: "", url: "http://www.etonghapnews.co.kr/news/259586", status: "reviewed", scope: "3월 3~5일 작전 개요, 어선포 위치", refs: "", note: "신문 기사. 보조 자료로 사용." },
    { id: "S76", title: "노량지전(露梁之戰)", kind: "백과 항목", org: "한국학중앙연구원 실록위키", author: "", written: "", url: "https://dh.aks.ac.kr/sillokwiki/index.php/노량지전(露梁之戰)", status: "reviewed", scope: "고니시 선발대·구원 요청, 일본 구원군 편성, 진린·이순신 대기 위치, 관음포 고립, 전과", refs: "항목이 인용한 선조실록 31년 11월 27일 기사", note: "항목 본문을 열람. 실록 원문 대조는 아님." },
    { id: "S77", title: "Battle of Noryang", kind: "백과 항목", org: "위키백과(영어)", author: "", written: "", url: "https://en.wikipedia.org/wiki/Battle_of_Noryang", status: "reviewed", scope: "병력 비교, 전투 초반 양상, 이순신 전사 때 곁에 있던 사람 서술", refs: "", note: "한국 쪽 자료와 숫자·서술이 다른 곳이 있어 비교용으로만 사용." },
    { id: "S78", title: "성웅의 별, 노량에 지다 (이충무공행록 인용)", kind: "신문 기사", org: "이투데이", author: "", written: "2017-08-24", url: "https://bravo.etoday.co.kr/view/atc_view/7556", status: "reviewed", scope: "밤 10시 출발·새벽 2시 도착, 하무, 선봉 배치, 불화살·장작, 관음포 간척", refs: "기사가 인용한 이충무공행록", note: "신문 기사. 행록 원문 대조는 아님." },
    { id: "S79", title: "노량해전과 이순신 전사 상황 검토", kind: "학술 논문(초록)", org: "교보문고 스콜라", author: "", written: "", url: "https://scholar.kyobobook.co.kr/article/detail/4010026201682", status: "reviewed", scope: "전사 해역(관음포 입구 부근)과 시각(동틀 무렵 전후) 추정", refs: "", note: "초록만 확인." },
    { id: "S80", title: "(105) ‘성웅’ 이순신과 대해전 (下)", kind: "신문 기사", org: "한경 sgsg", author: "", written: "2022", url: "https://sgsg.hankyung.com/article/2022072222561", status: "reviewed", scope: "축시 전투, 북서풍을 이용한 화공", refs: "", note: "검색 결과 일부만 확인. 보조 자료로 사용." },
    { id: "S81", title: "노량 해전", kind: "백과 항목", org: "위키 문서(itwiki)", author: "", written: "", url: "https://itwiki.kr/w/노량해전", status: "reviewed", scope: "이덕형의 보고(300여 척), 사관의 이순신 전사 서술, 전사 장수", refs: "항목이 인용한 선조실록 106권 선조 31년 11월 27일, 한국민족문화대백과사전", note: "위키 문서. 실록 원문 대조는 아님." },
    { id: "S82", title: "[기고] 노량해전과 충무공의 순국", kind: "신문 기사", org: "경남신문(제장명 충무공수련원 연구교관)", author: "제장명", written: "", url: "https://knnews.co.kr/news/articleView.php?idxno=489291", status: "reviewed", scope: "전투가 정오 무렵까지 이어졌다는 서술, 병력 서술", refs: "", note: "검색 결과 일부만 확인. 보조 자료로 사용." },
    { id: "S83", title: "임진왜란의 영웅 이순신", kind: "백과 항목", org: "한국학중앙연구원 한국학 100", author: "", written: "", url: "https://dh.aks.ac.kr/Korea100/wiki/index.php/임진왜란의_영웅_이순신", status: "reviewed", scope: "이순신의 유언, ‘죽은 순신이 산 왜군을 물리쳤다’는 말", refs: "", note: "검색 결과 일부만 확인." },
    { id: "S5", title: "한국사데이터베이스", kind: "사료 데이터베이스", org: "국사편찬위원회", author: "", written: "", url: "https://db.history.go.kr", status: "need", scope: "선조실록 등 원문 대조 예정", refs: "", note: "접속을 시도했지만 사이트의 자동 접근 제한으로 열람하지 못함. 직접 열람 후 대조 필요." },
    { id: "S6", title: "난중일기 및 서간첩 임진장초 (국가유산 상세)", kind: "국가유산 정보", org: "국가유산청", author: "", written: "", url: "https://www.heritage.go.kr/heri/cul/culSelectDetail.do?VdkVgwKey=11%2C00760000%2C34&pageNo=1_1_0", status: "need", scope: "지정 정보·소장 정보", refs: "", note: "접속을 시도했지만 자동 접근 규칙을 읽지 못해 열람하지 못함. 직접 열람 후 확인 필요." },
    { id: "S7", title: "『난중일기』", kind: "일기 (본인 기록)", org: "", author: "이순신", written: "전쟁 중 작성", url: "", status: "missing", scope: "날짜·날씨·본인의 판단 (원문 대조 예정)", refs: "", note: "아직 확보하지 못함." },
    { id: "S8", title: "『임진장초』와 장계", kind: "공문서 (보고)", org: "", author: "이순신", written: "전쟁 중 작성", url: "", status: "missing", scope: "전과·병력 보고 (원문 대조 예정)", refs: "", note: "아직 확보하지 못함." },
    { id: "S9", title: "『선조실록』", kind: "실록 (후대 편찬)", org: "", author: "실록청", written: "후대 편찬", url: "", status: "missing", scope: "조정의 기록 (원문 대조 예정)", refs: "", note: "일부 기사(S16~S19)만 열람. 나머지 기사는 아직 확보하지 못함. 후대 편찬본은 수록된 원자료와 편찬 정보를 구분해 기록할 예정." },
    { id: "S10", title: "『징비록』", kind: "회고록", org: "", author: "류성룡", written: "전쟁 뒤 작성", url: "", status: "missing", scope: "당시 조정 관점의 회고 (원문 대조 예정)", refs: "", note: "아직 확보하지 못함." },
    { id: "S11", title: "『이충무공전서』", kind: "후대 편찬 전집", org: "", author: "후대 편찬", written: "후대 편찬", url: "", status: "missing", scope: "수록 원자료와 편찬 정보 구분 필요", refs: "", note: "아직 확보하지 못함." },
    { id: "S12", title: "현충사·국가유산포털 해설", kind: "기관 해설", org: "국가유산청", author: "", written: "", url: "", status: "missing", scope: "일대기 보강", refs: "", note: "아직 확보하지 못함." }
  ],

  /* ---------- 장소 (지도 좌표는 개략도용 상대 위치) ---------- */
  places: [
    { id:"sacheon", name:"사천 선창", modern:"경남 사천시 일대", x:226, y:90, note:"사천해전 장소. 현재 위치는 개략." },
    { id:"happo", name:"합포", modern:"경남 창원시 마산합포구 앞바다", x:284, y:78, note:"합포해전 장소. 개략 위치." },
    { id:"jeokjinpo", name:"적진포", modern:"경남 통영시 광도면 앞바다", x:252, y:99, note:"적진포해전 장소. 개략 위치." },
    { id:"danghangpo", name:"당항포", modern:"경남 고성군 당항만", x:236, y:110, note:"1592·1594년 당항포해전 장소. 개략 위치." },
    { id:"yulpo", name:"율포 앞바다", modern:"경남 거제시 장목면 일대", x:274, y:94, note:"율포해전 장소. 개략 위치." },
    { id:"angolpo", name:"안골포", modern:"경남 창원시 진해구 안골동", x:308, y:88, note:"안골포해전 장소. 개략 위치." },
    { id:"busanpo", name:"부산포", modern:"부산 동구 일대", x:338, y:114, note:"부산포해전 장소. 개략 위치." },
    { id: "yeosu", name: "여수 일대", modern: "전남 여수시", x: 189, y: 139, note: "전라좌수영 본영 위치로 보는 설명을 따른 개략 위치(이 앱의 자료에서는 추가 확인 필요)." },
    { id: "okpo", name: "옥포 앞바다", modern: "경남 거제시 옥포동", x: 287, y: 106, note: "옥포(거제시 옥포동) 앞바다임." },
    { id: "dangpo", name: "당포", modern: "경남 통영시 일대", x: 249, y: 133, note: "한산도대첩 전 7일 저녁 도착한 곳으로 기록됨. 현재 위치는 개략." },
    { id: "gyeonnaeryang", name: "견내량", modern: "경남 거제시 사등면 일대", x: 263, y: 113, note: "좁고 암초가 많은 바다. 일본 수군이 머물렀다고 기록됨." },
    { id: "hansan_sea", name: "한산섬 앞바다", modern: "경남 통영시 한산도 앞", x: 258, y: 150, note: "범위로 표시한 곳. 정확한 지점은 확인 대기." },
    { id: "beopajin", name: "벽파진", modern: "전남 진도군 고군면 벽파리", x: 80, y: 186, note: "명량 이전 조선 수군이 머문 곳으로 기록됨." },
    { id: "usuyeong", name: "우수영", modern: "전남 해남군 문내면", x: 34, y: 157, note: "9월 15일 조선 수군이 옮긴 곳으로 기록됨." },
    { id: "uldolmok", name: "울돌목(명량)", modern: "전남 진도와 해남 사이 해협", x: 46, y: 178, note: "진도와 육지 사이의 좁은 바닷길." },
    { id: "nore", name: "노량", modern: "경남 남해도와 하동 사이 해협", x: 202, y: 96, note: "남해도와 육지 사이의 해협." },
    { id: "gwaneumpo", name: "관음포", modern: "경남 남해군 일대", x: 196, y: 118, note: "일본 배가 달아났고 이순신이 쓰러진 곳이라고 문헌에서 발췌한 내용에 나옴." },
    { id: "waegyo", name: "왜교 일대", modern: "전남 순천시 일대", x: 172, y: 127, note: "고니시 부대와 관련해 항목에 언급됨. 정확한 위치는 확인 대기." }
  ],

  /* ---------- 인물 ---------- */
  people: [
    {"id": "jeong_un", "name": "정운", "side": "joseon", "title": "녹도만호", "bio": "이순신의 부관으로 싸운 장수예요. 부산포해전에서 앞장서 싸우다 전사했다고 기록돼요.", "src": ["S56", "S57"]},
    {"id": "eo_yeongdam", "name": "어영담", "side": "joseon", "title": "조방장", "bio": "합포해전에 이름이 나오고, 1594년 당항포해전에서는 포구로 들어가 싸운 장수로 기록돼요.", "src": ["S13", "S53"]},
    {"id": "na_daeyong", "name": "나대용", "side": "joseon", "title": "군관", "bio": "거북선을 만드는 데 공이 컸고, 사천해전에서 화살을 맞아 다쳤다고 기록돼요.", "src": ["S41", "S43"]},
    { id: "yi_sunsin", name: "이순신", side: "joseon", title: "전라좌수사 → 정헌대부(정2품) 등으로 기록", bio: "임진왜란 때 조선 수군을 이끈 장수예요. 옥포 뒤 가선대부(종2품), 한산도·안골포의 공으로 정헌대부(정2품)에 올랐고, 노량에서 쓰러졌다고 기록돼요.", src: ["S1", "S2", "S4"] },
    { id: "won_gyun", name: "원균", side: "joseon", title: "경상우수사", bio: "경상우수사로, 옥포에서는 전선 4척과 협선 2척으로, 한산도에서는 전선 7척으로 함께했어요. 한산도의 공으로 가의대부(종2품)를 받았다고 기록돼요.", src: ["S1", "S2"] },
    { id: "yi_eokgi", name: "이억기", side: "joseon", title: "전라우수사", bio: "한산도대첩에 전라우수사로 참여했어요. 전라 좌·우도 배 48척이 이순신과 이억기 쪽이에요.", src: ["S2"] },
    { id: "gwon_jun", name: "권준", side: "joseon", title: "중위장", bio: "한산도대첩의 전공 기록에 중위장으로 이름이 나와요.", src: ["S2"] },
    { id: "kim_wan", name: "김완", side: "joseon", title: "사도첨사(척후장)", bio: "옥포에서 앞서 적을 살피는 척후장을 맡았다고 기록돼요.", src: ["S1"] },
    { id: "yi_yeongnam", name: "이영남", side: "joseon", title: "율포만호 / 가리포첨사", bio: "옥포 항목에는 율포만호로, 노량 항목에는 가리포첨사로 나와요. 두 항목의 직함이 달라 같은 사람인지 추가 확인이 필요해요.", src: ["S1", "S4"], caution: "동일 인물 여부 추가 확인 필요" },
    { id: "an_wi", name: "안위", side: "joseon", title: "거제현령", bio: "명량대첩 기록에 이름이 나오는 장수예요.", src: ["S3"] },
    { id: "kim_eungham", name: "김응함", side: "joseon", title: "중군", bio: "명량대첩 기록에 이름이 나오는 장수예요.", src: ["S3"] },
    { id: "song_yeojong", name: "송여종", side: "joseon", title: "녹도만호", bio: "명량대첩 기록에 이름이 나오는 장수예요.", src: ["S3"] },
    { id: "jeong_eungdu", name: "정응두", side: "joseon", title: "평산포대장", bio: "명량대첩 기록에 이름이 나오는 장수예요.", src: ["S3"] },
    { id: "kim_seokson", name: "김석손", side: "joseon", title: "(직함 확인 대기)", bio: "명량대첩 기록에 이름이 나와요. 직함은 확인 대기예요.", src: ["S3"] },
    { id: "junsa", name: "준사", side: "japan", title: "투항한 일본 사람(투항왜인)", bio: "싸움 중 일본 장수 마다시를 가리킨 사람으로 기록돼요.", src: ["S3"] },
    { id: "madashi", name: "마다시", side: "japan", title: "일본 장수", bio: "명량에서 전사한 것으로 기록된 일본 장수예요.", src: ["S3"] },
    { id: "jin_rin", name: "진린", side: "ming", title: "명 수군도독", bio: "노량해전에서 조선 수군과 함께 싸운 명 수군의 총지휘자예요.", src: ["S4"] },
    { id: "deng_zilong", name: "등자룡", side: "ming", title: "명 장수", bio: "노량해전에서 전사한 명 장수로 기록돼요.", src: ["S4"] },
    { id: "bang_deokryong", name: "방덕룡", side: "joseon", title: "낙안군수", bio: "노량해전에서 전사한 것으로 기록돼요.", src: ["S4"] },
    { id: "yu_jeong", name: "유정", side: "ming", title: "명 육군 장수", bio: "노량 항목에 수륙합동작전 계획과 함께 언급돼요(직접 참전 여부는 확인 대기).", src: ["S4"], caution: "노량 직접 참전 여부 확인 대기" },
    { id: "wakisaka", name: "와키자카", side: "japan", title: "일본 수군 장수(脇坂安治)", bio: "한산도대첩에서 일본 수군을 이끈 장수로 기록돼요.", src: ["S2"] },
    { id: "todo", name: "도도", side: "japan", title: "일본 수군 장수(藤堂高虎로 기술)", bio: "옥포에서 일본 수군을 지휘했다고 해요. 다른 자료와 대조가 더 필요해요.", src: ["S1"], caution: "추가 확인 필요" },
    { id: "konishi", name: "고니시", side: "japan", title: "일본군 장수(小西行長)", bio: "노량 항목에 왜교 일대의 부대와 함께 언급돼요.", src: ["S4"] },
    { id: "shimazu", name: "시마쓰", side: "japan", title: "일본군 장수(島津義弘)", bio: "노량 항목에 사천의 부대로 언급돼요.", src: ["S4"] }
  ],

  /* ---------- 사건(해전) ---------- */
  events: [
    {"id": "happo", "name": "합포해전", "aliases": [], "type": "direct", "campaign": "c1592-05", "year": 1592, "sortKey": "1592-05-07b", "dateText": "1592년 5월 7일(옥포와 같은 날)", "dateNote": "문헌에서 발췌한 내용에는 음력·양력 구분이 없어요.", "placeText": "경남 창원시 마산합포구 앞바다", "placeIds": ["happo", "okpo"], "view": [180, 18, 180, 120], "marker": {"x": 284, "y": 78}, "area": {"cx": 284, "cy": 78, "rx": 15, "ry": 10}, "labelOff": {"dx": 4, "dy": -14}, "summary": "옥포에서 이긴 조선 수군이 같은 날 합포로 달아난 일본 배 5척을 뒤쫓아 모두 불태웠어요.", "chapter": "ch3", "sections": {"why": [{"t": "옥포에서 이긴 조선 수군은 같은 날 영등포 앞바다로 옮겨 쉬고 있었어요.", "tag": "verified", "c": ["n1"]}, {"t": "그때 일본 배 5척이 지나간다는 급한 보고가 들어와, 이순신은 곧바로 뒤쫓았어요.", "tag": "verified", "c": ["n2"]}], "what": [{"t": "일본 배들은 합포로 달아나 배를 버리고 육지로 올라가 조총으로 맞섰어요. 김완, 어영담 같은 장수들이 총통과 화살로 공격해 5척을 모두 불태웠어요.", "tag": "verified", "c": ["n3"]}], "after": [{"t": "일본 병사들을 모두 잡지는 못했고, 밤중에 남포 앞바다로 옮겨 갔어요.", "tag": "verified", "c": ["n4"]}, {"t": "항목은 배가 5척뿐이었지만 이순신이 빈틈없이 경계한 덕분에 쉽게 이겼다고 설명해요.", "tag": "debated", "c": ["n5"]}]}, "forces": [{"side": "joseon", "label": "옥포에서 이어진 조선 함대", "count": "척수는 항목에 없음", "tag": "verified"}, {"side": "japan", "label": "일본 배", "count": "5척", "tag": "verified"}], "phases": {"before": {"caption": "옥포 승리 뒤 영등포 앞바다에서 쉬던 조선 수군에게, 일본 배 5척이 지나간다는 보고가 왔어요.", "focus": ["happo"], "forces": [{"side": "joseon", "at": "happo", "dx": -18, "dy": 10, "label": "조선"}, {"side": "japan", "at": "happo", "dx": 14, "dy": 12, "label": "일본 5척"}], "moves": []}, "during": {"caption": "일본 배들은 합포로 달아나 배를 버리고, 육지에서 조총을 쏘았어요.", "focus": ["happo"], "forces": [{"side": "joseon", "at": "happo", "dx": -18, "dy": 10, "label": "조선"}, {"side": "japan", "at": "happo", "dx": 14, "dy": 12, "label": "일본"}], "moves": []}, "after": {"caption": "일본 배 5척이 모두 불탔어요. 일본 병사들은 밤에 남포 앞바다로 옮겨 갔어요.", "focus": ["happo"], "forces": [{"side": "joseon", "at": "happo", "dx": -18, "dy": 10, "label": "조선"}], "moves": []}}, "quiz": {"q": "합포해전에서 일본 배들은 어떻게 했을까요?", "options": ["바다 한가운데서 끝까지 싸웠어요.", "배를 버리고 육지로 올라가 조총으로 맞섰어요.", "항복하고 돌아갔어요."], "answer": 1, "why": "항목은 일본 배들이 합포로 달아나 배를 버리고 육지에서 조총으로 맞섰다고 적어요."}, "participants": [{"id": "yi_sunsin", "role": "총지휘"}, {"id": "kim_wan", "role": "공격에 참여"}, {"id": "eo_yeongdam", "role": "공격에 참여"}], "deeper": [{"t": "일본 쪽 지휘관을 이 항목은 와키사카로, 옥포 항목은 도도로 적어요. 같은 날 일본 쪽 서술이 달라 추가 확인이 필요해요.", "tag": "need"}, {"t": "항목에 ‘중위장 이순신(李純信)’이 나와요. 장군 이순신(李舜臣)과 이름이 같은 다른 사람이에요.", "tag": "verified"}], "claims": [{"id": "n1", "t": "옥포에서 이긴 조선 수군은 같은 날 영등포 앞바다로 옮겨 쉬고 있었어요.", "tag": "verified", "src": "S13", "loc": "항목 본문"}, {"id": "n2", "t": "그때 일본 배 5척이 지나간다는 급한 보고가 들어와, 이순신은 곧바로 뒤쫓았어요.", "tag": "verified", "src": "S13", "loc": "항목 본문"}, {"id": "n3", "t": "일본 배들은 합포로 달아나 배를 버리고 육지로 올라가 조총으로 맞섰어요. 김완, 어영담 같은 장수들이 총통과 화살로 공격해 5척을 모두 불태웠어요.", "tag": "verified", "src": "S13", "loc": "항목 본문"}, {"id": "n4", "t": "일본 병사들을 모두 잡지는 못했고, 밤중에 남포 앞바다로 옮겨 갔어요.", "tag": "verified", "src": "S13", "loc": "항목 본문"}, {"id": "n5", "t": "항목은 배가 5척뿐이었지만 이순신이 빈틈없이 경계한 덕분에 쉽게 이겼다고 설명해요.", "tag": "debated", "src": "S13", "loc": "집필자의 평가"}]},
    {"id": "jeokjinpo", "areaEst": true, "name": "적진포해전", "aliases": [], "type": "direct", "campaign": "c1592-05", "year": 1592, "sortKey": "1592-05-08", "dateText": "1592년 5월 8일", "dateNote": "문헌에서 발췌한 내용에는 음력·양력 구분이 없어요.", "placeText": "경남 통영시 광도면 적진포 앞바다", "placeIds": ["jeokjinpo", "okpo"], "view": [162, 39, 180, 120], "marker": {"x": 252, "y": 99}, "area": {"cx": 252, "cy": 99, "rx": 15, "ry": 10}, "labelOff": {"dx": 4, "dy": -14}, "summary": "첫 출동의 마지막 싸움. 포구에 머물던 일본 배 11척을 불태웠어요.", "chapter": "ch3", "sections": {"why": [{"t": "5월 4일 여수를 떠난 조선 수군은 옥포·합포 등에서 일본 배 31척을 부수고, 8일 남포 앞바다에서 쉬고 있었어요.", "tag": "verified", "c": ["n1"]}, {"t": "그때 고리량에 일본 배가 머문다는 정보가 들어왔어요.", "tag": "verified", "c": ["n2"]}], "what": [{"t": "이순신의 명령으로 신호, 정운 같은 장수들이 포구로 돌진해 큰 배 9척과 중간 배 2척, 모두 11척을 부쉈어요.", "tag": "verified", "c": ["n3"]}, {"t": "일본군 일부는 육지로 도망쳤어요.", "tag": "verified", "c": ["n4"]}], "after": [{"t": "옥포·합포·적진포에서 이긴 조선 수군은 일본과의 싸움에 자신감을 얻었고, 이것이 이후 작전에 크게 영향을 주었다고 항목은 설명해요.", "tag": "debated", "c": ["n5"]}]}, "forces": [{"side": "joseon", "label": "첫 출동 함대(옥포·합포에서 이어짐)", "count": "판옥선 28(이순신 24 + 원균 4) · 협선 17 · 포작선 46 — 옥포 항목 기준, 적진포 날의 정확한 수는 자료에 없음", "tag": "need"}, {"side": "japan", "label": "일본 배", "count": "11척(대선 9·중선 2)", "tag": "verified"}], "phases": {"before": {"caption": "남포 앞바다에서 쉬던 조선 수군은 고리량에 일본 배가 있다는 소식을 들었어요.", "focus": ["jeokjinpo"], "forces": [{"side": "joseon", "at": "jeokjinpo", "dx": -18, "dy": 10, "label": "조선"}], "moves": []}, "during": {"caption": "장수들이 포구로 돌진해 일본 배를 공격했어요.", "focus": ["jeokjinpo"], "forces": [{"side": "joseon", "at": "jeokjinpo", "dx": -18, "dy": 10, "label": "조선"}, {"side": "japan", "at": "jeokjinpo", "dx": 14, "dy": 12, "label": "일본"}], "moves": []}, "after": {"caption": "일본 배 11척이 부서졌고, 일본군 일부는 육지로 달아났어요. 조선 수군은 9일 여수로 돌아갔어요.", "focus": ["jeokjinpo"], "forces": [{"side": "joseon", "at": "jeokjinpo", "dx": -18, "dy": 10, "label": "조선"}], "moves": []}}, "quiz": {"q": "적진포해전에서 조선 수군은 몇 척의 일본 배를 부쉈다고 문헌에서 발췌한 내용에 적혀 있을까요?", "options": ["5척", "11척", "26척"], "answer": 1, "why": "큰 배 9척과 중간 배 2척, 모두 11척이라고 해요."}, "participants": [{"id": "yi_sunsin", "role": "총지휘"}, {"id": "jeong_un", "role": "포구로 돌진"}], "deeper": [{"t": "다른 해설은 이 해전의 일본 배를 13척으로 적어요. 척수 차이는 확인이 남았어요.", "tag": "need"}, {"t": "조선 수군이 여수로 돌아온 날(9일)은 옥포 항목의 서술이에요.", "tag": "verified"}], "claims": [{"id": "n1", "t": "5월 4일 여수를 떠난 조선 수군은 옥포·합포 등에서 일본 배 31척을 부수고, 8일 남포 앞바다에서 쉬고 있었어요.", "tag": "verified", "src": "S52", "loc": "항목 본문"}, {"id": "n2", "t": "그때 고리량에 일본 배가 머문다는 정보가 들어왔어요.", "tag": "verified", "src": "S52", "loc": "항목 본문"}, {"id": "n3", "t": "이순신의 명령으로 신호, 정운 같은 장수들이 포구로 돌진해 큰 배 9척과 중간 배 2척, 모두 11척을 부쉈어요.", "tag": "verified", "src": "S52", "loc": "항목 본문"}, {"id": "n4", "t": "일본군 일부는 육지로 도망쳤어요.", "tag": "verified", "src": "S52", "loc": "항목 본문"}, {"id": "n5", "t": "옥포·합포·적진포에서 이긴 조선 수군은 일본과의 싸움에 자신감을 얻었고, 이것이 이후 작전에 크게 영향을 주었다고 항목은 설명해요.", "tag": "debated", "src": "S52", "loc": "집필자의 평가"}]},
    {"id": "sacheon", "areaEst": true, "name": "사천해전", "aliases": [], "type": "direct", "campaign": "c1592-05-06", "year": 1592, "sortKey": "1592-05-29", "dateText": "1592년 5월 29일(다음 날까지 이어짐)", "dateNote": "항목에 음력·양력 구분이 없어요.", "placeText": "경남 사천 앞바다(선창)", "placeIds": ["sacheon", "yeosu"], "view": [136, 30, 180, 120], "marker": {"x": 226, "y": 90}, "area": {"cx": 226, "cy": 90, "rx": 15, "ry": 10}, "labelOff": {"dx": 4, "dy": -14}, "summary": "거북선이 처음 실제 싸움에 나선 해전이에요. 이순신은 어깨에 총알을 맞았어요.", "chapter": "ch3", "sections": {"why": [{"t": "이순신은 거북선을 포함한 전선 23척을 이끌고 5월 29일 여수를 떠났어요.", "tag": "verified", "c": ["n1"]}, {"t": "노량 앞바다에서 원균의 전선 3척과 합세했어요.", "tag": "verified", "c": ["n2"]}, {"t": "곤양 쪽에서 사천으로 향하던 일본 배 1척을 발견해 뒤쫓아 부쉈어요.", "tag": "verified", "c": ["n3"]}], "what": [{"t": "이순신은 일부러 물러나는 척해 사천 선창의 일본 배 12척을 바깥 바다로 끌어냈어요.", "tag": "verified", "c": ["n4"]}, {"t": "물이 차오르자 거북선을 맨 앞에 세워 일본 배들 한가운데로 돌진하게 했고, 뒤따른 배들이 철환과 장편전을 쏘았어요. 일본 배 10척을 부수고 다음 날 나머지 2척도 부쉈어요.", "tag": "verified", "c": ["n5"]}], "after": [{"t": "거북선을 만드는 데 공이 컸던 나대용과 이설이 화살에 맞아 다쳤고, 이순신도 왼쪽 어깨에 총알을 맞았어요.", "tag": "verified", "c": ["n6"]}, {"t": "이 싸움은 거북선이 처음으로 실제 싸움에 나선 해전이라고 항목은 적어요.", "tag": "verified", "c": ["n7"]}]}, "forces": [{"side": "joseon", "label": "이순신 함대(거북선 포함)", "count": "전선 23척", "tag": "verified"}, {"side": "joseon", "label": "원균 합세", "count": "전선 3척", "tag": "verified"}, {"side": "japan", "label": "사천 선창의 일본 배", "count": "12척", "tag": "verified"}], "phases": {"before": {"caption": "조선 수군이 여수를 떠나 노량 앞바다에서 원균의 배와 합쳤어요.", "focus": ["sacheon", "yeosu"], "forces": [{"side": "joseon", "at": "yeosu", "dx": 0, "dy": 0, "label": "조선 23척(출발)"}], "moves": []}, "during": {"caption": "이순신은 일부러 물러나 일본 배를 끌어낸 뒤, 거북선을 앞세워 돌진했어요.", "focus": ["sacheon"], "forces": [{"side": "joseon", "at": "sacheon", "dx": -18, "dy": 10, "label": "조선·거북선"}, {"side": "japan", "at": "sacheon", "dx": 14, "dy": 12, "label": "일본 12척"}], "moves": []}, "after": {"caption": "일본 배 10척이 부서지고 다음 날 나머지 2척도 부서졌어요.", "focus": ["sacheon"], "forces": [{"side": "joseon", "at": "sacheon", "dx": -18, "dy": 10, "label": "조선"}], "moves": []}}, "quiz": {"q": "사천해전에서 처음 실제 싸움에 나선 것은 무엇일까요?", "options": ["거북선", "화차", "비격진천뢰"], "answer": 0, "why": "사천해전 항목은 거북선이 처음으로 실전에 참가한 해전이라고 적어요."}, "participants": [{"id": "yi_sunsin", "role": "총지휘(어깨 부상)"}, {"id": "won_gyun", "role": "합세"}, {"id": "na_daeyong", "role": "거북선 건조 군관(부상)"}], "deeper": [{"t": "거북선이 처음 싸운 곳은 자료마다 달라요. 이 항목은 사천해전이라고 하고, 다른 문헌에서 발췌한 내용은 당포해전이라고 해요.", "tag": "debated"}, {"t": "사천해전이 벌어진 날을 이 항목은 5월 29일로, 다른 글은 29일~6월 1일로 적어요.", "tag": "debated"}, {"t": "부서진 일본 배 수는 이 항목이 12척, 사천시 안내와 신문 글은 13척으로 적어요. 척수 차이는 확인이 남았어요.", "tag": "need"}], "claims": [{"id": "n1", "t": "이순신은 거북선을 포함한 전선 23척을 이끌고 5월 29일 여수를 떠났어요.", "tag": "verified", "src": "S41", "loc": "항목 본문"}, {"id": "n2", "t": "노량 앞바다에서 원균의 전선 3척과 합세했어요.", "tag": "verified", "src": "S41", "loc": "항목 본문"}, {"id": "n3", "t": "곤양 쪽에서 사천으로 향하던 일본 배 1척을 발견해 뒤쫓아 부쉈어요.", "tag": "verified", "src": "S41", "loc": "항목 본문"}, {"id": "n4", "t": "이순신은 일부러 물러나는 척해 사천 선창의 일본 배 12척을 바깥 바다로 끌어냈어요.", "tag": "verified", "src": "S41", "loc": "항목 본문"}, {"id": "n5", "t": "물이 차오르자 거북선을 맨 앞에 세워 일본 배들 한가운데로 돌진하게 했고, 뒤따른 배들이 철환과 장편전을 쏘았어요. 일본 배 10척을 부수고 다음 날 나머지 2척도 부쉈어요.", "tag": "verified", "src": "S41", "loc": "항목 본문"}, {"id": "n6", "t": "거북선을 만드는 데 공이 컸던 나대용과 이설이 화살에 맞아 다쳤고, 이순신도 왼쪽 어깨에 총알을 맞았어요.", "tag": "verified", "src": "S41", "loc": "항목 본문"}, {"id": "n7", "t": "이 싸움은 거북선이 처음으로 실제 싸움에 나선 해전이라고 항목은 적어요.", "tag": "verified", "src": "S41", "loc": "항목 본문"}]},
    {"id": "dangpo", "areaEst": true, "name": "당포해전", "aliases": [], "type": "direct", "campaign": "c1592-05-06", "year": 1592, "sortKey": "1592-06-02", "dateText": "1592년 6월 2일(음력, 사천해전 다음 날)", "dateNote": "당포해전 전용 문헌은 찾지 못했어요. 광화문광장 해설·신문·논문 발췌로 정리했어요.", "placeText": "경남 통영시 산양읍 일대(당포 앞 선창)", "placeIds": ["dangpo", "sacheon"], "view": [159, 73, 180, 120], "marker": {"x": 249, "y": 133}, "area": {"cx": 249, "cy": 133, "rx": 15, "ry": 10}, "labelOff": {"dx": 4, "dy": -14}, "summary": "거북선이 앞장서 일본 배 21척을 모두 부순 해전이에요.", "chapter": "ch3", "sections": {"why": [{"t": "사천해전 다음 날 아침, 조선 수군은 일본 배가 당포에 정박해 있다는 소식을 듣고 곧바로 당포로 갔어요.", "tag": "verified", "c": ["n1"]}], "what": [{"t": "이순신은 거북선을 먼저 돌격시켜 일본 배의 가장 큰 지휘 배를 공격하게 했어요.", "tag": "verified", "c": ["n2"]}, {"t": "조선 수군이 총통과 화살로 이어서 공격해 일본 배 21척을 모두 부수거나 불태웠어요.", "tag": "verified", "c": ["n3"]}, {"t": "당포에는 큰 배 9척과 중간·작은 배 12척이 있었고, 일본군 300여 명이 성 안팎에서 노략질하고 있었어요.", "tag": "need", "c": ["n4"]}, {"t": "중위장 권준이 일본 장수를 활로 쏘아 맞혔고, 다른 장수들이 그 머리를 베었다고 해요.", "tag": "need", "c": ["n5"]}], "after": [{"t": "지휘하던 장수를 잃은 일본군은 달아났다고 해요.", "tag": "need", "c": ["n6"]}, {"t": "당포에서 달아난 일본 배가 당항포에 머문다는 것을 조선 수군이 알아내, 당항포해전으로 이어졌어요.", "tag": "verified", "c": ["n7"]}]}, "forces": [{"side": "joseon", "label": "이순신 함대(거북선 포함)", "count": "척수는 자료에 따로 없음", "tag": "need"}, {"side": "japan", "label": "당포 선창의 일본 배", "count": "21척", "tag": "verified"}], "phases": {"before": {"caption": "조선 수군은 일본 배가 당포에 정박해 있다는 소식을 듣고 당포로 향했어요.", "focus": ["dangpo"], "forces": [{"side": "joseon", "at": "dangpo", "dx": -18, "dy": 10, "label": "조선"}], "moves": []}, "during": {"caption": "거북선이 먼저 돌격해 일본 배의 지휘 배를 공격했어요.", "focus": ["dangpo"], "forces": [{"side": "joseon", "at": "dangpo", "dx": -18, "dy": 10, "label": "조선·거북선"}, {"side": "japan", "at": "dangpo", "dx": 14, "dy": 12, "label": "일본 21척"}], "moves": []}, "after": {"caption": "일본 배 21척이 모두 부서지거나 불탔어요.", "focus": ["dangpo"], "forces": [{"side": "joseon", "at": "dangpo", "dx": -18, "dy": 10, "label": "조선"}], "moves": []}}, "quiz": {"q": "당포해전에서 이순신은 거북선에게 무엇을 시켰을까요?", "options": ["먼저 돌격해 일본 지휘 배를 공격하게 했어요.", "적의 배를 몰래 뒤쫓게 했어요.", "바다 밖에서 기다리게 했어요."], "answer": 0, "why": "당포해전 장계에서 거북선을 먼저 보내 적의 큰 배 아래로 곧바로 다가가게 했다고 해요."}, "participants": [{"id": "yi_sunsin", "role": "총지휘"}, {"id": "gwon_jun", "role": "중위장(일본 장수를 맞힘, 신문 기준)"}], "deeper": [{"t": "당포해전 일본 장수의 이름은 자료마다 달라요. 율포해전 항목은 일본 장수 구루시마가 율포에서 죽었다고 적어요.", "tag": "need"}, {"t": "일본 배 수 21척은 광화문광장 해설과 신문이 같고, 난중일기는 ‘20여 척’이라고 적었다고 신문이 전해요.", "tag": "debated"}], "claims": [{"id": "n1", "t": "사천해전 다음 날 아침, 조선 수군은 일본 배가 당포에 정박해 있다는 소식을 듣고 곧바로 당포로 갔어요.", "tag": "verified", "src": "S58", "loc": "신문 기사 — 경과"}, {"id": "n2", "t": "이순신은 거북선을 먼저 돌격시켜 일본 배의 가장 큰 지휘 배를 공격하게 했어요.", "tag": "verified", "src": "S59", "loc": "당포해전 장계 대목 발췌"}, {"id": "n3", "t": "조선 수군이 총통과 화살로 이어서 공격해 일본 배 21척을 모두 부수거나 불태웠어요.", "tag": "verified", "src": "S25", "loc": "광화문광장 해설"}, {"id": "n4", "t": "당포에는 큰 배 9척과 중간·작은 배 12척이 있었고, 일본군 300여 명이 성 안팎에서 노략질하고 있었어요.", "tag": "need", "src": "S58", "loc": "신문 기사 — 경과"}, {"id": "n5", "t": "중위장 권준이 일본 장수를 활로 쏘아 맞혔고, 다른 장수들이 그 머리를 베었다고 해요.", "tag": "need", "src": "S58", "loc": "신문 기사 — 경과"}, {"id": "n6", "t": "지휘하던 장수를 잃은 일본군은 달아났다고 해요.", "tag": "need", "src": "S58", "loc": "신문 기사 — 결과"}, {"id": "n7", "t": "당포에서 달아난 일본 배가 당항포에 머문다는 것을 조선 수군이 알아내, 당항포해전으로 이어졌어요.", "tag": "verified", "src": "S53", "loc": "항목 본문"}]},
    {"id": "danghangpo", "name": "당항포해전(1592)", "aliases": ["제1차 당항포해전"], "type": "direct", "campaign": "c1592-05-06", "year": 1592, "sortKey": "1592-06-05", "dateText": "1592년 6월 5일(이튿날 새벽까지)", "dateNote": "항목에 음력·양력 구분이 없어요. 1594년 제2차 당항포와는 다른 싸움이에요.", "placeText": "경남 고성군 당항포(당항리 앞바다)", "placeIds": ["danghangpo", "dangpo"], "view": [146, 50, 180, 120], "marker": {"x": 236, "y": 110}, "area": {"cx": 236, "cy": 110, "rx": 15, "ry": 10}, "labelOff": {"dx": 4, "dy": -14}, "summary": "당포에서 달아난 일본 배를 당항포에서 찾아내 26척을 부순 해전이에요.", "chapter": "ch3", "sections": {"why": [{"t": "당포해전 때 달아난 일본 배가 당항포에 머물고 있다는 것을 이순신이 알아냈어요.", "tag": "verified", "c": ["n1"]}, {"t": "이순신은 이억기, 원균과 힘을 합쳐 조선 배 51척으로 공격했어요.", "tag": "verified", "c": ["n2"]}], "what": [{"t": "일본 배 26척을 부수고, 일본군 50여 명을 쓰러뜨렸다고 해요.", "tag": "verified", "c": ["n3"]}, {"t": "이순신의 장계는 일본 배를 큰 배 9척, 중간 배 4척, 작은 배 13척으로 적었어요.", "tag": "verified", "c": ["n4"]}], "after": [{"t": "6일 새벽에는 포구 밖에서 배 1척을 더 막아 일본군 백여 명을 쓰러뜨렸다고 장계는 보고해요.", "tag": "verified", "c": ["n5"]}, {"t": "1594년에도 같은 당항포에서 다시 싸웠어요(제2차).", "tag": "verified", "c": ["n6"]}]}, "forces": [{"side": "joseon", "label": "이순신·이억기·원균 합동 함대", "count": "51척", "tag": "verified"}, {"side": "japan", "label": "당항포의 일본 배", "count": "26척(대 9·중 4·소 13)", "tag": "verified"}], "phases": {"before": {"caption": "당포에서 달아난 일본 배가 당항포에 머문다는 것을 알아낸 조선 수군이 당항포로 향했어요.", "focus": ["danghangpo"], "forces": [{"side": "joseon", "at": "danghangpo", "dx": -18, "dy": 10, "label": "조선 51척"}], "moves": []}, "during": {"caption": "조선 수군이 당항포의 일본 배를 공격했어요.", "focus": ["danghangpo"], "forces": [{"side": "joseon", "at": "danghangpo", "dx": -18, "dy": 10, "label": "조선"}, {"side": "japan", "at": "danghangpo", "dx": 14, "dy": 12, "label": "일본 26척"}], "moves": []}, "after": {"caption": "일본 배 26척이 부서졌어요. 이튿날 새벽에는 도망치려던 배 1척도 막았어요.", "focus": ["danghangpo"], "forces": [{"side": "joseon", "at": "danghangpo", "dx": -18, "dy": 10, "label": "조선"}], "moves": []}}, "quiz": {"q": "1592년 당항포해전에서 조선 수군은 몇 척으로 공격했을까요?", "options": ["51척", "85척", "13척"], "answer": 0, "why": "이순신, 이억기, 원균이 합쳐 51척으로 공격했다고 해요."}, "participants": [{"id": "yi_sunsin", "role": "총지휘"}, {"id": "yi_eokgi", "role": "합세"}, {"id": "won_gyun", "role": "합세"}], "deeper": [{"t": "장계 전사는 6월 6일 새벽 일을 따로 적어요. 항목에는 그 대목이 없어서, 장계 원본과 대조가 남아 있어요.", "tag": "need"}], "claims": [{"id": "n1", "t": "당포해전 때 달아난 일본 배가 당항포에 머물고 있다는 것을 이순신이 알아냈어요.", "tag": "verified", "src": "S53", "loc": "항목 본문"}, {"id": "n2", "t": "이순신은 이억기, 원균과 힘을 합쳐 조선 배 51척으로 공격했어요.", "tag": "verified", "src": "S53", "loc": "항목 본문"}, {"id": "n3", "t": "일본 배 26척을 부수고, 일본군 50여 명을 쓰러뜨렸다고 해요.", "tag": "verified", "src": "S53", "loc": "항목 본문"}, {"id": "n4", "t": "이순신의 장계는 일본 배를 큰 배 9척, 중간 배 4척, 작은 배 13척으로 적었어요.", "tag": "verified", "src": "S39", "loc": "장계 전사 — 6월 5일 대목"}, {"id": "n5", "t": "6일 새벽에는 포구 밖에서 배 1척을 더 막아 일본군 백여 명을 쓰러뜨렸다고 장계는 보고해요.", "tag": "verified", "src": "S39", "loc": "장계 전사 — 6일 새벽 대목"}, {"id": "n6", "t": "1594년에도 같은 당항포에서 다시 싸웠어요(제2차).", "tag": "verified", "src": "S53", "loc": "항목 본문"}]},
    {"id": "yulpo", "areaEst": true, "name": "율포해전", "aliases": [], "type": "direct", "campaign": "c1592-05-06", "year": 1592, "sortKey": "1592-06-07", "dateText": "1592년 6월 7일", "dateNote": "항목에 음력·양력 구분이 없어요.", "placeText": "경남 거제시 장목면 율포 앞바다", "placeIds": ["yulpo", "happo"], "view": [180, 34, 180, 120], "marker": {"x": 274, "y": 94}, "area": {"cx": 274, "cy": 94, "rx": 15, "ry": 10}, "labelOff": {"dx": 4, "dy": -14}, "summary": "두 번째 출동의 마지막 싸움. 율포에서 달아나던 일본 배를 쫓아 무찔렀어요.", "chapter": "ch3", "sections": {"why": [{"t": "6월 7일 영등포 앞바다에서 경계하던 이순신은, 일본 큰 배 5척과 중간 배 2척이 율포에서 나와 부산 쪽으로 달아나는 것을 보았어요.", "tag": "verified", "c": ["n1"]}], "what": [{"t": "이순신이 곧바로 쫓으라고 명령했어요. 조선 배들이 거센 맞바람을 뚫고 율포 앞바다까지 따라붙자, 일본군은 배의 짐을 버리고 육지로 달아나려 했어요.", "tag": "verified", "c": ["n2"]}, {"t": "여도권관 김인영과 소비포권관 이영남이 적진에 뛰어들어 남은 일본 병사들을 처치하며 마지막 승리를 장식했어요.", "tag": "verified", "c": ["n3"]}, {"t": "조선 수군은 일본 배를 붙잡거나 불태웠어요.", "tag": "verified", "c": ["n4"]}], "after": [{"t": "율포해전은 제2차 출동의 마지막 전투였어요.", "tag": "verified", "c": ["n5"]}, {"t": "일본 장수 구루시마가 불리해지자 육지로 도망쳐 스스로 목숨을 끊었다고 항목은 적어요.", "tag": "debated", "c": ["n6"]}]}, "forces": [{"side": "japan", "label": "율포의 일본 배", "count": "큰 배 5 · 중간 배 2 = 7척", "tag": "verified"}], "phases": {"before": {"caption": "영등포 앞바다에서 경계하던 조선 수군이 달아나는 일본 배 7척을 보았어요.", "focus": ["yulpo"], "forces": [{"side": "joseon", "at": "yulpo", "dx": -18, "dy": 10, "label": "조선"}], "moves": []}, "during": {"caption": "조선 수군이 맞바람을 뚫고 쫓아가자 일본군은 짐을 버리고 육지로 달아나려 했어요.", "focus": ["yulpo"], "forces": [{"side": "joseon", "at": "yulpo", "dx": -18, "dy": 10, "label": "조선"}, {"side": "japan", "at": "yulpo", "dx": 14, "dy": 12, "label": "일본 7척"}], "moves": []}, "after": {"caption": "남은 일본 병사들도 처치하며 두 번째 출동의 마지막 승리를 거뒀어요.", "focus": ["yulpo"], "forces": [{"side": "joseon", "at": "yulpo", "dx": -18, "dy": 10, "label": "조선"}], "moves": []}}, "quiz": {"q": "율포해전에서 이순신이 한 일은 무엇일까요?", "options": ["달아나는 일본 배를 곧바로 쫓으라고 명령했어요.", "싸우지 않고 여수로 돌아갔어요.", "일본 배를 기다리지 않고 부산으로 갔어요."], "answer": 0, "why": "항목은 이순신이 즉시 추격을 명했다고 적어요."}, "participants": [{"id": "yi_sunsin", "role": "추격 명령"}, {"id": "yi_yeongnam", "role": "남은 일본군 처치"}], "deeper": [{"t": "항목은 일본 배를 ‘붙잡거나 부순 수’를 5척으로 적지만, 앞의 큰 배 1척 나포·1척 불태움과 겹치는지 분명하지 않아요. 격파 숫자는 확정하지 않았어요.", "tag": "debated"}], "claims": [{"id": "n1", "t": "6월 7일 영등포 앞바다에서 경계하던 이순신은, 일본 큰 배 5척과 중간 배 2척이 율포에서 나와 부산 쪽으로 달아나는 것을 보았어요.", "tag": "verified", "src": "S54", "loc": "항목 본문"}, {"id": "n2", "t": "이순신이 곧바로 쫓으라고 명령했어요. 조선 배들이 거센 맞바람을 뚫고 율포 앞바다까지 따라붙자, 일본군은 배의 짐을 버리고 육지로 달아나려 했어요.", "tag": "verified", "src": "S54", "loc": "항목 본문"}, {"id": "n3", "t": "여도권관 김인영과 소비포권관 이영남이 적진에 뛰어들어 남은 일본 병사들을 처치하며 마지막 승리를 장식했어요.", "tag": "verified", "src": "S54", "loc": "항목 본문"}, {"id": "n4", "t": "조선 수군은 일본 배를 붙잡거나 불태웠어요.", "tag": "verified", "src": "S54", "loc": "항목 본문"}, {"id": "n5", "t": "율포해전은 제2차 출동의 마지막 전투였어요.", "tag": "verified", "src": "S54", "loc": "항목 본문"}, {"id": "n6", "t": "일본 장수 구루시마가 불리해지자 육지로 도망쳐 스스로 목숨을 끊었다고 항목은 적어요.", "tag": "debated", "src": "S54", "loc": "당포 일본 장수 이름과 서술이 다름"}]},
    {"id": "angolpo", "areaEst": true, "name": "안골포해전", "aliases": [], "type": "direct", "campaign": "c1592-07", "year": 1592, "sortKey": "1592-07-10", "dateText": "1592년 7월(한산도대첩 뒤)", "dateNote": "한산도 항목은 ‘하루 뒤’, 이 항목은 10일 새벽 작전으로 적어 날짜 서술이 달라요.", "placeText": "경남 창원시 진해구 안골동 앞바다", "placeIds": ["angolpo", "hansan_sea"], "view": [180, 28, 180, 120], "marker": {"x": 308, "y": 88}, "area": {"cx": 308, "cy": 88, "rx": 15, "ry": 10}, "labelOff": {"dx": 4, "dy": -14}, "summary": "한산도대첩 직후 안골포에 머물던 일본 배 42척을 공격한 해전이에요.", "chapter": "ch4", "sections": {"why": [{"t": "7월 8일 한산섬 앞바다에서 일본 주력 부대를 무찌른 이순신은 가덕으로 가다가, 안골포에 일본 배가 머문다는 소식을 들었어요.", "tag": "verified", "c": ["n1"]}, {"t": "일본 배는 모두 42척이었고, 큰 배 2척은 포구 밖에 떠 있었어요. 이들은 일본 수군의 두 번째 주력 부대였어요.", "tag": "verified", "c": ["n2"]}], "what": [{"t": "이순신은 이억기에게 포구 밖에서 기다리다 싸움이 시작되면 참여하게 하고, 자신의 함대는 학익진으로 앞장섰어요.", "tag": "verified", "c": ["n3"]}, {"t": "포구가 얕아 큰 배가 쉽게 나오지 못하고 일본군도 유인에 응하지 않자, 이순신은 장수들이 번갈아 포구에 들어가 총통과 화살로 공격하게 했어요.", "tag": "verified", "c": ["n4"]}, {"t": "일본군이 맞서자 이억기의 배들도 합류해 싸움이 가장 뜨거워졌어요.", "tag": "verified", "c": ["n5"]}], "after": [{"t": "일본군은 하루 종일 맞서다 대부분의 배를 잃고, 250여 명이 쓰러진 뒤 육지로 달아났어요.", "tag": "verified", "c": ["n6"]}, {"t": "밤에 일본군이 바다로 다시 나올 것을 예상한 이순신은 일부 배를 남겨 두고 포구 밖으로 물러났어요.", "tag": "verified", "c": ["n7"]}, {"t": "이 싸움으로 평양성의 일본군이 수군의 도움을 받지 못해 고립되었다고 항목은 평가해요.", "tag": "debated", "c": ["n8"]}]}, "forces": [{"side": "joseon", "label": "이순신·원균·이억기 함대", "count": "척수는 항목에 없음", "tag": "verified"}, {"side": "japan", "label": "안골포의 일본 배", "count": "42척", "tag": "verified"}], "phases": {"before": {"caption": "한산도대첩 뒤 조선 수군은 안골포에 일본 배가 머문다는 소식을 들었어요.", "focus": ["angolpo"], "forces": [{"side": "joseon", "at": "angolpo", "dx": -18, "dy": 10, "label": "조선"}], "moves": []}, "during": {"caption": "장수들이 번갈아 얕은 포구로 들어가 공격했고, 이억기의 배들도 합류했어요.", "focus": ["angolpo"], "forces": [{"side": "joseon", "at": "angolpo", "dx": -18, "dy": 10, "label": "조선"}, {"side": "japan", "at": "angolpo", "dx": 14, "dy": 12, "label": "일본 42척"}], "moves": []}, "after": {"caption": "일본군은 대부분의 배를 잃고 육지로 달아났어요. 조선 수군은 일부 배를 남기고 포구 밖으로 물러났어요.", "focus": ["angolpo"], "forces": [{"side": "joseon", "at": "angolpo", "dx": -18, "dy": 10, "label": "조선"}], "moves": []}}, "quiz": {"q": "안골포에서 이순신은 왜 장수들이 번갈아 포구에 들어가게 했을까요?", "options": ["포구가 얕아 큰 배가 나오지 못하고 일본군도 유인에 응하지 않았기 때문이에요.", "일본군이 항복했기 때문이에요.", "날씨가 맑았기 때문이에요."], "answer": 0, "why": "항목은 포구가 얕고 일본군이 유인에 응하지 않아 작전을 바꿨다고 적어요."}, "participants": [{"id": "yi_sunsin", "role": "학익진으로 선봉"}, {"id": "won_gyun", "role": "뒤따라 공격"}, {"id": "yi_eokgi", "role": "포구 밖 대기 후 합류"}], "deeper": [{"t": "『선조수정실록』은 안골포에서 일본 배 40척을 불태웠다고 적어요. 문헌에서 발췌한 내용에는 격파 수가 나와 있지 않아요.", "tag": "debated"}], "claims": [{"id": "n1", "t": "7월 8일 한산섬 앞바다에서 일본 주력 부대를 무찌른 이순신은 가덕으로 가다가, 안골포에 일본 배가 머문다는 소식을 들었어요.", "tag": "verified", "src": "S55", "loc": "항목 본문"}, {"id": "n2", "t": "일본 배는 모두 42척이었고, 큰 배 2척은 포구 밖에 떠 있었어요. 이들은 일본 수군의 두 번째 주력 부대였어요.", "tag": "verified", "src": "S55", "loc": "항목 본문"}, {"id": "n3", "t": "이순신은 이억기에게 포구 밖에서 기다리다 싸움이 시작되면 참여하게 하고, 자신의 함대는 학익진으로 앞장섰어요.", "tag": "verified", "src": "S55", "loc": "항목 본문"}, {"id": "n4", "t": "포구가 얕아 큰 배가 쉽게 나오지 못하고 일본군도 유인에 응하지 않자, 이순신은 장수들이 번갈아 포구에 들어가 총통과 화살로 공격하게 했어요.", "tag": "verified", "src": "S55", "loc": "항목 본문"}, {"id": "n5", "t": "일본군이 맞서자 이억기의 배들도 합류해 싸움이 가장 뜨거워졌어요.", "tag": "verified", "src": "S55", "loc": "항목 본문"}, {"id": "n6", "t": "일본군은 하루 종일 맞서다 대부분의 배를 잃고, 250여 명이 쓰러진 뒤 육지로 달아났어요.", "tag": "verified", "src": "S55", "loc": "항목 본문"}, {"id": "n7", "t": "밤에 일본군이 바다로 다시 나올 것을 예상한 이순신은 일부 배를 남겨 두고 포구 밖으로 물러났어요.", "tag": "verified", "src": "S55", "loc": "항목 본문"}, {"id": "n8", "t": "이 싸움으로 평양성의 일본군이 수군의 도움을 받지 못해 고립되었다고 항목은 평가해요.", "tag": "debated", "src": "S55", "loc": "집필자의 평가"}]},
    {"id": "busanpo", "areaEst": true, "name": "부산포해전", "aliases": [], "type": "direct", "campaign": "c1592-09", "year": 1592, "sortKey": "1592-09-01", "dateText": "1592년 9월 1일", "dateNote": "임진왜란 항목은 8월 24일~9월 2일로, 이 항목은 9월 1일 교전으로 적어요.", "placeText": "부산 앞바다(부산포)", "placeIds": ["busanpo", "yeosu"], "view": [180, 54, 180, 120], "marker": {"x": 338, "y": 114}, "area": {"cx": 338, "cy": 114, "rx": 15, "ry": 10}, "labelOff": {"dx": 4, "dy": -14}, "summary": "일본 수군의 근거지 부산포에 직접 들어가 일본 배 100여 척을 부순 해전이에요.", "chapter": "ch4", "sections": {"why": [{"t": "이순신은 8월 24일 전라 좌·우도 배를 이끌고 출전해 원균과 합류했어요.", "tag": "verified", "c": ["n1"]}, {"t": "낙동강 어귀를 지나 부산포로 가는 길에 화준구미, 다대포, 서평포, 절영도 등에서 일본 배 24척을 불태웠어요.", "tag": "verified", "c": ["n2"]}], "what": [{"t": "부산포 선창 동쪽에는 일본 배 470여 척이 늘어서 있었고, 조선 배 160여 척 넘게 공격에 나섰어요.", "tag": "verified", "c": ["n3"]}, {"t": "조선 수군은 긴 줄 모양(장사진)으로 나아갔고, 정운·권준 같은 장수들이 맨 앞에서 병사들을 이끌었어요.", "tag": "verified", "c": ["n4"]}, {"t": "일본 배 100여 척을 불태우거나 부쉈어요.", "tag": "verified", "c": ["n5"]}], "after": [{"t": "녹도만호 정운이 이 싸움에서 전사했어요. 조선 쪽 전사자는 6명, 부상자는 25명이었어요.", "tag": "verified", "c": ["n6"]}, {"t": "싸움이 끝난 뒤 이순신은 가덕도에서 세 도의 수군 진영을 풀고 그날 바로 돌아갔어요.", "tag": "verified", "c": ["n7"]}]}, "forces": [{"side": "joseon", "label": "이순신 함대(전라 좌·우도 + 원균)", "count": "160여 척 이상", "tag": "verified"}, {"side": "japan", "label": "부산포의 일본 배", "count": "470여 척", "tag": "verified"}], "phases": {"before": {"caption": "이순신은 8월 24일 출전해 원균과 합류하고, 부산포로 가는 길에 일본 배 24척을 불태웠어요.", "focus": ["busanpo", "yeosu"], "forces": [{"side": "joseon", "at": "yeosu", "dx": 0, "dy": 0, "label": "조선(출발)"}], "moves": []}, "during": {"caption": "부산포 앞바다에서 조선 수군이 긴 줄을 지어 470여 척의 일본 배를 공격했어요.", "focus": ["busanpo"], "forces": [{"side": "joseon", "at": "busanpo", "dx": -20, "dy": 10, "label": "조선 160여 척"}, {"side": "japan", "at": "busanpo", "dx": 14, "dy": 12, "label": "일본 470여 척"}], "moves": []}, "after": {"caption": "일본 배 100여 척이 부서졌어요. 정운이 전사했고, 조선 수군은 그날 돌아갔어요.", "focus": ["busanpo"], "forces": [{"side": "joseon", "at": "busanpo", "dx": -20, "dy": 10, "label": "조선"}], "moves": []}}, "quiz": {"q": "부산포해전에서 전사한 장수는 누구일까요?", "options": ["녹도만호 정운", "경상우수사 원균", "전라우수사 이억기"], "answer": 0, "why": "녹도만호 정운이 이 전투에서 전사했다고 해요."}, "participants": [{"id": "yi_sunsin", "role": "총지휘"}, {"id": "won_gyun", "role": "합류"}, {"id": "jeong_un", "role": "선봉(전사)"}, {"id": "gwon_jun", "role": "선봉"}], "deeper": [{"t": "한 논문은 해전 당일 화준구미~절영도 등 5곳에서 30여 척을 부수었다고 보고, 이 항목의 24척과 숫자가 달라요.", "tag": "debated"}, {"t": "일본 배 470여 척은 장계 전사(S39)와 같아요. 수정실록 기사는 열람하지 못했어요.", "tag": "need"}], "claims": [{"id": "n1", "t": "이순신은 8월 24일 전라 좌·우도 배를 이끌고 출전해 원균과 합류했어요.", "tag": "verified", "src": "S56", "loc": "항목 본문"}, {"id": "n2", "t": "낙동강 어귀를 지나 부산포로 가는 길에 화준구미, 다대포, 서평포, 절영도 등에서 일본 배 24척을 불태웠어요.", "tag": "verified", "src": "S56", "loc": "항목 본문"}, {"id": "n3", "t": "부산포 선창 동쪽에는 일본 배 470여 척이 늘어서 있었고, 조선 배 160여 척 넘게 공격에 나섰어요.", "tag": "verified", "src": "S56", "loc": "항목 본문"}, {"id": "n4", "t": "조선 수군은 긴 줄 모양(장사진)으로 나아갔고, 정운·권준 같은 장수들이 맨 앞에서 병사들을 이끌었어요.", "tag": "verified", "src": "S56", "loc": "항목 본문"}, {"id": "n5", "t": "일본 배 100여 척을 불태우거나 부쉈어요.", "tag": "verified", "src": "S56", "loc": "항목 본문"}, {"id": "n6", "t": "녹도만호 정운이 이 싸움에서 전사했어요. 조선 쪽 전사자는 6명, 부상자는 25명이었어요.", "tag": "verified", "src": "S56", "loc": "항목 본문"}, {"id": "n7", "t": "싸움이 끝난 뒤 이순신은 가덕도에서 세 도의 수군 진영을 풀고 그날 바로 돌아갔어요.", "tag": "verified", "src": "S56", "loc": "항목 본문"}]},
    {"id": "danghangpo2", "name": "제2차 당항포해전(1594)", "aliases": ["당항포해전(1594)"], "type": "direct", "campaign": "c1594-03", "year": 1594, "sortKey": "1594-03-05", "dateText": "1594년 3월(장계는 3~5일)", "dateNote": "항목은 ‘3월’로만, 장계 전사는 3~5일로 적어요.", "placeText": "경남 고성군 당항포", "placeIds": ["danghangpo", "hansan_sea"], "view": [146, 50, 180, 120], "marker": {"x": 236, "y": 110}, "area": {"cx": 236, "cy": 110, "rx": 15, "ry": 10}, "labelOff": {"dx": -10, "dy": 22}, "summary": "통제사 이순신이 퇴로를 막고 당항포의 일본 배 31척을 모두 부순 해전이에요.", "chapter": "ch4", "sections": {"why": [{"t": "삼도수군통제사가 된 이순신은 한산도에서 일본군의 움직임을 살피다가, 1594년 3월 일본 배 31척이 당항포로 옮겨 간다는 것을 알아냈어요.", "tag": "verified", "c": ["n1"]}], "what": [{"t": "이순신은 세 도의 수군을 견내량과 증도 앞바다에 먼저 두어 일본 배의 길을 막았어요.", "tag": "verified", "c": ["n2"]}, {"t": "조방장 어영담이 당항포 앞바다에서 일본 배 10척을 부수었고, 이어 모든 군사가 한꺼번에 공격해 포구에 있던 나머지 21척을 불태웠어요.", "tag": "verified", "c": ["n3"]}, {"t": "장계 전사는 이순신과 이억기가 바깥 바다에서 기다리고 어영담이 장수들을 이끌고 포구로 들어가 일본 배 21척을 부수었다고 적어요.", "tag": "verified", "c": ["n4"]}], "after": [{"t": "같은 곳에서 두 번이나 일본 배를 크게 무찌른 것은 이순신의 빈틈없는 계획 덕분이라고 항목은 평가해요.", "tag": "debated", "c": ["n5"]}]}, "forces": [{"side": "japan", "label": "당항포로 옮겨 간 일본 배", "count": "31척", "tag": "verified"}, {"side": "joseon", "label": "삼도수군", "count": "척수는 항목에 없음", "tag": "verified"}], "phases": {"before": {"caption": "한산도의 이순신은 일본 배 31척이 당항포로 간다는 것을 알아냈어요. 견내량과 증도 앞바다에 수군을 두어 길을 막았어요.", "focus": ["danghangpo", "hansan_sea"], "forces": [{"side": "joseon", "at": "hansan_sea", "dx": 0, "dy": 0, "label": "조선(길 막기)"}], "moves": []}, "during": {"caption": "어영담이 당항포 앞바다에서 일본 배 10척을 부수고, 이어 전군이 공격했어요.", "focus": ["danghangpo"], "forces": [{"side": "joseon", "at": "danghangpo", "dx": -18, "dy": 10, "label": "조선"}, {"side": "japan", "at": "danghangpo", "dx": 14, "dy": 12, "label": "일본 31척"}], "moves": []}, "after": {"caption": "포구에 있던 나머지 21척도 모두 불탔어요.", "focus": ["danghangpo"], "forces": [{"side": "joseon", "at": "danghangpo", "dx": -18, "dy": 10, "label": "조선"}], "moves": []}}, "quiz": {"q": "1594년 당항포해전에서 이순신은 먼저 무엇을 했을까요?", "options": ["일본 배의 길을 막으려고 수군을 견내량과 증도 앞바다에 두었어요.", "바로 포구로 돌격했어요.", "싸움을 하지 않고 돌아갔어요."], "answer": 0, "why": "항목은 세 도의 수군을 견내량과 증도 근해에 먼저 배치해 일본 배의 퇴로를 막았다고 적어요."}, "participants": [{"id": "yi_sunsin", "role": "통제사로 총지휘"}, {"id": "eo_yeongdam", "role": "포구로 들어가 공격"}], "deeper": [{"t": "항목은 어영담이 10척, 전군이 나머지 21척을 부수었다고 적고, 장계 전사는 어영담이 21척을 부수었다고 적어 구성이 달라요. 합계 31척은 항목만 확인했어요.", "tag": "debated"}], "claims": [{"id": "n1", "t": "삼도수군통제사가 된 이순신은 한산도에서 일본군의 움직임을 살피다가, 1594년 3월 일본 배 31척이 당항포로 옮겨 간다는 것을 알아냈어요.", "tag": "verified", "src": "S53", "loc": "항목 본문"}, {"id": "n2", "t": "이순신은 세 도의 수군을 견내량과 증도 앞바다에 먼저 두어 일본 배의 길을 막았어요.", "tag": "verified", "src": "S53", "loc": "항목 본문"}, {"id": "n3", "t": "조방장 어영담이 당항포 앞바다에서 일본 배 10척을 부수었고, 이어 모든 군사가 한꺼번에 공격해 포구에 있던 나머지 21척을 불태웠어요.", "tag": "verified", "src": "S53", "loc": "항목 본문"}, {"id": "n4", "t": "장계 전사는 이순신과 이억기가 바깥 바다에서 기다리고 어영담이 장수들을 이끌고 포구로 들어가 일본 배 21척을 부수었다고 적어요.", "tag": "verified", "src": "S40", "loc": "장계 전사 — 3월 5일 대목"}, {"id": "n5", "t": "같은 곳에서 두 번이나 일본 배를 크게 무찌른 것은 이순신의 빈틈없는 계획 덕분이라고 항목은 평가해요.", "tag": "debated", "src": "S53", "loc": "집필자의 평가"}]},
    {
      id: "okpo", name: "옥포해전", aliases: ["옥포대첩"], type: "direct", campaign: "c1592-05",
      year: 1592, sortKey: "1592-05-07", dateText: "1592년 5월 7일",
      dateNote: "문헌에서 발췌한 내용에는 음력·양력 구분이 없어 달력 기준은 아직 확인되지 않았어요.",
      placeText: "경남 거제시 옥포동 앞바다", placeIds: ["okpo", "yeosu"],
      view: [120, 50, 240, 160], marker: { x: 287, y: 106 }, area: { cx: 287, cy: 106, rx: 16, ry: 11 }, labelOff: { dx: 4, dy: -15 },
      summary: "전쟁이 시작된 해, 이순신의 조선 수군이 옥포 앞바다에서 일본 수군을 처음으로 크게 이겼다고 기록돼요.",
      chapter: "ch3",
      sections: {
        why: [
          { t: "1592년에 일본과의 전쟁이 일어났어요. 이순신은 그때 전라좌수사, 곧 전라도 왼쪽 바다를 지키는 수군 대장이었어요.", tag: "verified", c: ["ok1"] },
          { t: "이순신은 경상도 수군 대장 원균과 힘을 합쳤어요. 이순신의 배는 모두 85척이었고, 그중 싸우는 큰 배는 24척이었어요.", tag: "verified", c: ["ok2"] },
          { t: "옥포 앞바다에는 일본 배 30여 척이 있었다고 해요. 왜 하필 옥포였는지는 문헌에서 발췌한 내용에서 따로 설명하지 않아서, 『난중일기』와 『임진장초』를 대조한 뒤에 채울 예정이에요.", tag: "pending", c: ["ok3"] }
        ],
        what: [
          { t: "조선 수군은 일본 배 26척을 부수고, 붙잡혀 있던 사람 3명을 구했어요. 도망친 일본 배는 몇 척뿐이었다고 해요.", tag: "verified", c: ["ok4"] },
          { t: "일본 쪽 지휘관은 ‘도도’라고 해요. 다만 이 부분은 다른 자료와 더 맞춰 봐야 해요.", tag: "need", c: ["ok5"] }
        ],
        after: [
          { t: "임진왜란 해전에서 처음 거둔 승리로 기록돼요. 조선 수군은 이어서 다른 바다에서도 일본 배를 더 무찔렀어요.", tag: "verified", c: ["ok6"] },
          { t: "이순신은 이 공으로 더 높은 벼슬을 받았어요.", tag: "verified", c: ["ok7"] }
        ]
      },
      forces: [
        { side: "joseon", label: "이순신 함대(본영 출발 때)", count: "전선 24 · 협선 15 · 포작선 46 = 85척", tag: "verified" },
        { side: "joseon", label: "원균 합세", count: "전선 4 · 협선 2", tag: "verified" },
        { side: "japan", label: "일본 수군", count: "30여 척", tag: "verified" }
      ],
      phases: {
        before: {
          caption: "조선 수군이 본영을 떠나 경상도 바다로 향했어요. 원균의 배도 합세했어요. 가는 길은 기록에서 확인하지 못해 점선으로만 보여 줘요.",
          focus: ["okpo"], forces: [{ side: "joseon", at: "yeosu", dx: 0, dy: 0, label: "조선 85척(출발)" }],
          moves: [{ from: "yeosu", to: "okpo", kind: "est", side: "joseon", label: "추정 경로" }]
        },
        during: {
          caption: "옥포 앞바다에서 조선 수군과 일본 배 30여 척이 맞붙었어요.",
          focus: ["okpo"], forces: [
            { side: "joseon", at: "okpo", dx: -20, dy: 12, label: "조선" },
            { side: "japan", at: "okpo", dx: 14, dy: 14, label: "일본 30여 척" }], moves: []
        },
        after: {
          caption: "일본 배 26척이 부서졌어요. 조선 수군은 이어서 영등포·합포·적진포로 가서 더 싸웠어요(그 위치는 확인 대기).",
          focus: ["okpo"], forces: [{ side: "joseon", at: "okpo", dx: -20, dy: 12, label: "조선" }], moves: []
        }
      },
      quiz: {
        q: "옥포해전이 끝난 뒤 조선 수군은 어떻게 했을까요?",
        options: ["싸움을 멈추고 아무 일도 하지 않았어요.", "영등포·합포·적진포에서 일본 배를 더 무찔렀어요.", "일본 땅으로 건너가 공격했어요."],
        answer: 1,
        why: "옥포는 연달아 이어진 싸움의 첫 장면이에요. 이후 영등포·합포·적진포에서 일본 배를 더 무찔렀다고 해요."
      },
      participants: [{ id: "yi_sunsin", role: "총지휘" }, { id: "won_gyun", role: "합세" }, { id: "kim_wan", role: "척후장" }, { id: "yi_yeongnam", role: "원균의 사자(율포만호)" }, { id: "todo", role: "일본 쪽 지휘관으로 기술됨" }],
      deeper: [
        { t: "‘임진왜란 해전의 첫 승리’라는 표현은 문헌에서 발췌한 내용에 나오는 말이에요. 다른 사료에서 같은 평가가 있는지 대조가 남아 있어요.", tag: "need" },
        { t: "이순신이 속한 ‘출전 단위’를 어떻게 부를지(몇 차 출전인지)는 아직 확인하지 않아 ‘1592년 5월 출전’으로만 표시했어요.", tag: "pending" }
      ],
      claims: [
        { id: "ok1", t: "이순신은 전라좌수사로서 옥포해전을 지휘했다.", tag: "verified", src: "S1", loc: "항목 본문 — 참여 인물" },
        { id: "ok2", t: "본영 출발 때 조선 전선 24·협선 15·포작선 46, 총 85척. 원균의 전선 4·협선 2가 합세했다.", tag: "verified", src: "S1", loc: "항목 본문 — 병력" },
        { id: "ok3", t: "일본 배 30여 척이 옥포 앞바다에 있었다. 위치 선택의 이유는 항목에 따로 없음.", tag: "pending", src: "S1", loc: "항목 본문 — 병력·위치" },
        { id: "ok4", t: "왜선 26척 격파, 포로 3명 구출, 탈출한 배는 몇 척.", tag: "verified", src: "S1", loc: "항목 본문 — 결과" },
        { id: "ok5", t: "일본 쪽은 도도(藤堂高虎)가 지휘한 것으로 기술됨.", tag: "need", src: "S1", loc: "항목 본문 — 참여 인물(‘기술됨’)" },
        { id: "ok6", t: "임진왜란 해전의 첫 승리로 기술됨. 이후 영등포·합포·적진포에서 추가 격파.", tag: "verified", src: "S1", loc: "항목 본문 — 결과" },
        { id: "ok7", t: "이 공으로 종2품 가선대부 관계를 받음.", tag: "verified", src: "S1", loc: "항목 본문 — 결과" }
      ]
    },
    {
      id: "hansan", name: "한산도대첩", aliases: ["한산해전", "한산도 해전"], type: "direct", campaign: "c1592-07",
      year: 1592, sortKey: "1592-07-08", dateText: "1592년 7월 (8일 한산섬 앞바다에서 일본 수군 확인)",
      dateNote: "문헌에서 발췌한 내용에는 7월 5일 훈련, 6일 출발, 7일 저녁 당포 도착, 8일 한산섬 앞바다에서 일본 수군 확인이 나와요. 교전 당일 표기와 음력·양력 기준은 추가 확인이 필요해요.",
      placeText: "경남 통영시 한산도 앞바다 (일본 수군은 거제 견내량 일대에 있었음)", placeIds: ["hansan_sea", "gyeonnaeryang", "dangpo"],
      view: [180, 70, 180, 120], marker: { x: 262, y: 138 }, area: { cx: 260, cy: 130, rx: 20, ry: 34 }, labelOff: { dx: -6, dy: 32 },
      summary: "이순신은 좁은 바다에 머물던 일본 수군을 넓은 바다로 끌어내어 크게 이겼어요.",
      chapter: "ch4",
      sections: {
        why: [
          { t: "일본 수군 73척이 견내량이라는 좁은 바다에 머물러 있었어요. 조선 쪽은 이순신, 전라우수사 이억기, 경상우수사 원균의 배 55척이 함께했어요.", tag: "verified", c: ["hs1"] },
          { t: "견내량은 좁고 바위가 숨은 곳(암초)이 많아서 판옥전선이 마음껏 움직이기 어려웠어요. 판옥전선은 조선 수군의 큰 전투선이에요.", tag: "verified", c: ["hs2"] }
        ],
        what: [
          { t: "이순신은 판옥전선 몇 척으로 일본 배를 건드려서, 한산섬 앞바다로 끌어냈어요.", tag: "verified", c: ["hs3"] },
          { t: "조선 수군은 학익진, 곧 학이 날개를 편 것처럼 배를 둥글게 벌려 세운 모양으로 총통(큰 화포)을 쏘며 돌격했어요.", tag: "verified", c: ["hs4"] }
        ],
        after: [
          { t: "일본 배 47척을 불태우거나 부수고 12척을 빼앗았어요. 일본군 약 400명은 배를 버리고 육지로 달아났어요. 조선 쪽은 사람이 다쳤지만 배는 잃지 않았다고 해요.", tag: "verified", c: ["hs5"] },
          { t: "이 승리로 일본이 바다와 육지로 함께 올라가려던 계획이 틀어지고, 남쪽 바다의 제해권(바다를 지배하는 힘)을 조선이 얻어 전쟁의 흐름이 바뀌었다고 평가해요. 이 평가는 항목 집필자의 해석이에요.", tag: "debated", c: ["hs6"] },
          { t: "이순신은 이 공으로 더 높은 벼슬을 받았어요.", tag: "verified", c: ["hs7"] }
        ]
      },
      forces: [
        { side: "joseon", label: "조선 수군", count: "전선 55척 (전라 좌·우도 48 + 원균 7)", tag: "verified" },
        { side: "japan", label: "일본 수군", count: "전선 73척 (대선 36 · 중선 24 · 소선 13)", tag: "verified" }
      ],
      lifeScene: { title: "출전 전 합동 훈련", t: "배를 띄우기 전, 7월 5일에 함께 훈련을 했고 6일에 출발했다고 기록돼요. 여러 수사의 배가 한 번에 움직이려면 미리 손발을 맞춰야 했을 거예요(훈련 사실만 자료로 확인, 장면 묘사는 하지 않았어요).", tag: "verified" },
      phases: {
        before: {
          caption: "7월 5일 합동 훈련, 6일 출발, 7일 저녁 당포 도착, 8일 한산섬 앞바다에서 일본 수군 확인. 일본 수군은 견내량에 머물러 있었어요.",
          focus: ["dangpo", "gyeonnaeryang"],
          forces: [
            { side: "joseon", at: "dangpo", dx: -18, dy: 14, label: "조선 55척" },
            { side: "japan", at: "gyeonnaeryang", dx: 24, dy: -6, label: "일본 73척" }],
          moves: [{ from: "dangpo", to: "hansan_sea", kind: "src", side: "joseon", label: "", note: "당포 → 한산섬 앞바다 (기록에 있음)" }]
        },
        during: {
          caption: "조선 배 몇 척이 일본 배를 유인했어요. 일본 배가 넓은 바다로 따라 나오자 조선 수군이 학익진으로 에워싸듯 공격했어요.",
          focus: ["hansan_sea"],
          forces: [
            { side: "joseon", at: "hansan_sea", dx: -30, dy: 10, label: "조선(학익진)" },
            { side: "japan", at: "hansan_sea", dx: 26, dy: 18, label: "일본" }],
          moves: [{ from: "gyeonnaeryang", to: "hansan_sea", kind: "src", side: "japan", label: "", note: "견내량 → 한산섬 앞바다 (유인 이동, 문헌에서 발췌한 내용)" }]
        },
        after: {
          caption: "일본 배 47척이 부서지거나 불탔고 12척을 빼앗겼어요. 약 400명은 육지로 달아났어요(달아난 곳의 위치는 확인 대기).",
          focus: ["hansan_sea"], forces: [{ side: "joseon", at: "hansan_sea", dx: -22, dy: 8, label: "조선(배 손실 없음)" }], moves: []
        }
      },
      quiz: {
        q: "이순신은 왜 일본 수군을 견내량에서 한산섬 앞바다로 끌어냈을까요?",
        options: ["견내량은 좁고 암초가 많아 조선의 큰 배가 움직이기 어려웠기 때문이에요.", "한산섬 앞바다가 일본 수군의 본거지였기 때문이에요.", "날씨가 너무 나빠서 견내량에서는 배를 띄울 수 없었기 때문이에요."],
        answer: 0,
        why: "좁은 곳에서는 판옥전선이 자유롭게 움직이기 어려웠어요. 이순신은 일본 배를 넓은 바다로 끌어낸 뒤 학익진으로 공격했다고 해요."
      },
      participants: [{ id: "yi_sunsin", role: "총지휘" }, { id: "yi_eokgi", role: "전라우수사" }, { id: "won_gyun", role: "경상우수사" }, { id: "gwon_jun", role: "중위장(전공 기록)" }, { id: "wakisaka", role: "일본 수군 장수" }],
      deeper: [
        { t: "‘임진왜란 3대첩’이라는 표현과 ‘수륙병진계획이 좌절됐다’는 설명은 평가의 말이에요. 『선조실록』 등 원사료와 비교해 근거를 더 달아야 해요.", tag: "debated" },
        { t: "함께 언급된 안골포해전은 ‘준비 중’ 목록에 후보로 올려 두었어요.", tag: "pending" }
      ],
      claims: [
        { id: "hs1", t: "조선 전선 55척(전라 좌·우도 48 + 원균 7), 일본 전선 73척(대 36·중 24·소 13). 일본 수군은 견내량에 있었다.", tag: "verified", src: "S2", loc: "항목 본문 — 병력·위치" },
        { id: "hs2", t: "견내량은 좁고 암초가 많아 판옥전선이 자유롭게 움직이기 어려웠다.", tag: "verified", src: "S2", loc: "항목 본문 — 전술" },
        { id: "hs3", t: "판옥전선 일부로 도발해 한산섬 앞바다로 유인했다.", tag: "verified", src: "S2", loc: "항목 본문 — 전술" },
        { id: "hs4", t: "학익진을 펼쳐 총통을 쏘며 돌격했다.", tag: "verified", src: "S2", loc: "항목 본문 — 전술" },
        { id: "hs5", t: "일본 전선 47척 격파, 12척 나포, 약 400명 육지로 도주, 조선 측 전선 손실 없음.", tag: "verified", src: "S2", loc: "항목 본문 — 결과" },
        { id: "hs6", t: "임진왜란 3대첩으로 꼽히고, 수륙병진계획 좌절·남해 제해권 확보로 전세가 바뀌었다고 서술.", tag: "debated", src: "S2", loc: "항목 본문 — 의의(집필자 평가)" },
        { id: "hs7", t: "한산도·안골포해전의 공으로 이순신 정헌대부(정2품), 이억기·원균 가의대부(종2품).", tag: "verified", src: "S2", loc: "항목 본문 — 의의" }
      ]
    },
    {
      id: "myeongnyang", name: "명량대첩", aliases: ["명량해전", "울돌목 해전"], type: "direct", campaign: "c1597-09",
      year: 1597, sortKey: "1597-09-16", dateText: "1597년 9월 16일",
      dateNote: "음력·양력 구분은 문헌에서 발췌한 내용에 없어요. 항목 안에서도 연도를 ‘선조 30’(본문)과 ‘선조 31’(비문 설명)로 달리 적은 곳이 있어 추가 확인이 필요해요.",
      placeText: "전남 진도와 육지 사이 울돌목(명량)", placeIds: ["uldolmok", "beopajin", "usuyeong"],
      view: [0, 120, 180, 120], marker: { x: 52, y: 180 }, area: { cx: 52, cy: 178, rx: 34, ry: 18 }, labelOff: { dx: 6, dy: 30 },
      summary: "배가 13척뿐이던 조선 수군이 좁고 물살 센 울돌목에서 133척의 일본 수군을 막아 냈다고 기록돼요.",
      chapter: "ch6",
      sections: {
        why: [
          { t: "칠천량에서 크게 진 뒤 살아남은 배는 12척이었어요. 여기에 민간에서 가져온 배 1척이 더해져 모두 13척이 되었어요.", tag: "verified", c: ["my1"] },
          { t: "일본 수군 배는 133척으로 확인돼요. 싸움터는 진도와 육지 사이의 좁은 바닷길 울돌목(명량)이었어요.", tag: "verified", c: ["my2"] },
          { t: "조선 수군은 처음에 진도 벽파진에 있다가 9월 15일에 우수영(지금의 해남 문내면)으로 옮겼어요.", tag: "verified", c: ["my3"] }
        ],
        what: [
          { t: "9월 16일, 이순신은 13척을 이끌고 일본 수군과 맞섰어요. 여러 장수가 함께 싸운 것으로 기록돼요.", tag: "verified", c: ["my4"] },
          { t: "싸움 초반에는 물살이 거의 멈춰 있다가 곧 방향이 바뀌며, 좁은 길에서 일본 배들의 줄이 흐트러졌다고 보는 설명이 있어요. 물살이 얼마나 큰 역할을 했는지는 해석이 갈릴 수 있어서 단정하지 않아요.", tag: "debated", c: ["my5"] },
          { t: "일본 장수 한 명이 이 싸움에서 전사했다고 기록돼요.", tag: "verified", c: ["my6"] },
          { t: "백성의 피난선 100여 척을 전투선처럼 꾸몄다는 이야기는 ‘일부 전해 온다’고만 적혀 있어 확실하지 않아요.", tag: "legend", c: ["my7"] }
        ],
        after: [
          { t: "조선 수군은 일본 배 31척을 부수었고, 일본 수군은 물러났어요.", tag: "verified", c: ["my8"] },
          { t: "이 승리로 일본 수군이 서해로 올라가는 길이 막혀 정유재란의 흐름이 조선에게 유리해졌다고 설명해요. 이것은 집필자의 해석이에요.", tag: "debated", c: ["my9"] }
        ]
      },
      forces: [
        { side: "joseon", label: "조선 수군", count: "전선 13척 (칠천량에서 빠져나온 12 + 민간 1)", tag: "verified" },
        { side: "japan", label: "일본 수군", count: "전선 133척", tag: "verified" }
      ],
      lifeScene: { title: "민간이 가져온 배 1척", t: "남은 배 12척에 민간이 가져온 1척이 보태져 13척이 되었다고 기록돼요. 싸울 배가 부족했던 때에 군인 아닌 사람의 도움도 있었다는 뜻이에요(누가 어떻게 가져왔는지는 확인 대기).", tag: "verified" },
      phases: {
        before: {
          caption: "조선 수군 13척은 벽파진에 있다가 9월 15일에 우수영으로 옮겼어요. 일본 수군이 어디서 어떻게 다가왔는지는 자료 확인 대기라 그리지 않았어요.",
          focus: ["beopajin", "usuyeong"],
          forces: [{ side: "joseon", at: "beopajin", dx: 16, dy: 4, label: "조선 13척" }],
          moves: [{ from: "beopajin", to: "usuyeong", kind: "src", side: "joseon", label: "9/15 이동" }]
        },
        during: {
          caption: "울돌목에서 13척과 133척이 맞붙었어요. 물살의 역할은 해석이 갈려요.",
          focus: ["uldolmok"], forces: [
            { side: "joseon", at: "uldolmok", dx: -4, dy: -18, label: "조선 13척" },
            { side: "japan", at: "uldolmok", dx: 26, dy: -8, label: "일본 133척" }], moves: []
        },
        after: {
          caption: "일본 배 31척이 부서지고 일본 수군은 물러났어요(물러난 방향은 확인 대기).",
          focus: ["uldolmok"], forces: [{ side: "joseon", at: "uldolmok", dx: -4, dy: -18, label: "조선 13척" }], moves: []
        }
      },
      quiz: {
        q: "일본 배가 훨씬 많았는데도 좁은 울돌목이 일본 수군에게 불리했던 까닭으로 문헌에서 발췌한 내용이 꼽는 것은 무엇일까요?",
        options: ["울돌목의 불규칙한 물살 때문에 많은 배의 줄이 흐트러졌다고 봐요.", "울돌목에는 일본 배가 들어올 수 있는 길이 없었어요.", "일본 배가 모두 한꺼번에 불타 버렸어요."],
        answer: 0,
        why: "좁은 길의 불규칙한 흐름이 많은 배를 거느린 쪽에 상대적으로 불리했다고 설명해요. 다만 물살의 역할은 해석이 갈릴 수 있는 부분이에요."
      },
      participants: [{ id: "yi_sunsin", role: "총지휘" }, { id: "an_wi", role: "거제현령" }, { id: "kim_eungham", role: "중군" }, { id: "song_yeojong", role: "녹도만호" }, { id: "jeong_eungdu", role: "평산포대장" }, { id: "kim_seokson", role: "기록에 이름이 나옴" }, { id: "junsa", role: "투항한 일본 사람" }, { id: "madashi", role: "일본 장수" }],
      deeper: [
        { t: "물살(해류)의 역할: 조류가 바뀌며 일본 수군의 진형이 무너졌다고 보지만, 얼마나 결정적이었는지는 『난중일기』 등 원사료와 학술 연구를 더 비교해야 해요.", tag: "debated" },
        { t: "피난선 위장 이야기는 항목에서도 ‘전해 온다’고만 적었어요. 후대 전승으로 표시했어요.", tag: "legend" },
        { t: "연도 표기 차이: 본문은 선조 30년(1597), 해남 명량대첩비 설명은 ‘선조 31’로 적혀 있어요. 추가 확인이 필요해요.", tag: "need" }
      ],
      claims: [
        { id: "my1", t: "조선 수군 전선은 13척(칠천량에서 빠져나온 12척 + 민간이 가져온 1척).", tag: "verified", src: "S3", loc: "항목 본문 — 병력" },
        { id: "my2", t: "일본 수군 전선 133척. 싸움터는 명량(울돌목).", tag: "verified", src: "S3", loc: "항목 본문 — 병력·위치" },
        { id: "my3", t: "조선 수군은 벽파진에 있다가 9월 15일 우수영으로 옮겼다.", tag: "verified", src: "S3", loc: "항목 본문 — 위치" },
        { id: "my4", t: "9월 16일 이순신 지휘. 안위·김응함·송여종·정응두·김석손 등이 언급됨.", tag: "verified", src: "S3", loc: "항목 본문 — 날짜·참여 인물" },
        { id: "my5", t: "초기 조류는 거의 정조 상태였다가 남동류로 바뀌며 불규칙한 흐름이 일본 진형을 무너뜨렸다고 ‘본다’.", tag: "debated", src: "S3", loc: "항목 본문 — 해류 해석" },
        { id: "my6", t: "투항왜인 준사가 일본 장수 마다시를 가리켰고, 마다시는 전사했다.", tag: "verified", src: "S3", loc: "항목 본문 — 참여 인물" },
        { id: "my7", t: "피난선 100여 척을 전선처럼 위장했다는 기록은 ‘일부 전해오고 있다’고만 되어 있다.", tag: "legend", src: "S3", loc: "항목 본문 — 병력" },
        { id: "my8", t: "일본 배 31척 격파, 일본 수군 퇴각.", tag: "verified", src: "S3", loc: "항목 본문 — 결과" },
        { id: "my9", t: "서해 진출이 차단되어 정유재란 전세가 조선에 유리해졌다고 서술.", tag: "debated", src: "S3", loc: "항목 본문 — 결과(집필자 평가)" }
      ]
    },
    {
      id: "noryang", name: "노량해전", aliases: ["노량대첩"], type: "direct", campaign: "c1598-11",
      year: 1598, sortKey: "1598-11-18", dateText: "1598년 11월 18일~19일",
      dateNote: "‘선조 31년’ 표기라 음력으로 보이지만 문헌에서 발췌한 내용에는 음력·양력이 명시되어 있지 않아 달력 기준은 확인 대기예요.",
      placeText: "경남 남해도와 하동 사이 노량 앞바다, 관음포", placeIds: ["nore", "gwaneumpo", "waegyo"],
      view: [140, 60, 150, 100], marker: { x: 202, y: 98 }, area: { cx: 202, cy: 102, rx: 14, ry: 16 }, labelOff: { dx: -6, dy: -18 },
      summary: "조선 수군과 명 수군이 힘을 합쳐 노량에서 일본 수군과 싸웠고, 이 해전으로 정유재란이 끝났다고 기록돼요.",
      chapter: "ch7",
      sections: {
        why: [
          { t: "이 무렵 조선과 명은 일본군을 물리치려고 육지와 바다에서 함께 움직이고 있었어요.", tag: "verified", c: ["nr1"] },
          { t: "11월 18일 밤에는 일본 배 500여 척이 모였고, 조선과 명의 배는 200여 척이었어요.", tag: "verified", c: ["nr2"] },
          { t: "고니시가 명의 진린에게 뇌물을 주고 돌아갈 길을 부탁했다는 서술도 있어요. 하나의 서술이라 다른 사료와 맞춰 보기 전에는 단정하지 않아요.", tag: "need", c: ["nr3"] }
        ],
        what: [
          { t: "11월 18일 밤부터 19일까지 노량 앞바다에서 싸움이 이어졌어요. 조선의 이순신과 명의 수군도독 진린이 함께 싸웠어요.", tag: "verified", c: ["nr4"] },
          { t: "일본 배 200여 척이 불타거나 부서져 가라앉았고, 100여 척은 붙잡혔어요. 남은 배들은 관음포 쪽으로 달아났어요.", tag: "verified", c: ["nr5"] }
        ],
        after: [
          { t: "19일 오전, 이순신은 관음포로 달아나는 일본 배를 쫓다가 총탄에 맞아 쓰러졌다고 기록돼요. 이순신은 자신의 죽음을 알리지 말라는 뜻의 말을 남겼다고 해요. 이 말은 하나의 서술이라 다른 사료와 대조가 필요해요.", tag: "need", c: ["nr6"] },
          { t: "이 해전에서 여러 장수가 전사했어요. 이 해전으로 정유재란이 끝났어요.", tag: "verified", c: ["nr7"] },
          { t: "항목 집필자는 이순신의 마지막 말을 매우 높게 평가해요. 이런 평가는 해석이에요.", tag: "debated", c: ["nr8"] }
        ]
      },
      forces: [
        { side: "joseon", label: "조선·명 연합 수군", count: "200여 척", tag: "verified" },
        { side: "japan", label: "일본 수군", count: "11월 18일 밤 500여 척 집결", tag: "verified" }
      ],
      phases: {
        before: {
          caption: "고니시 부대는 왜교 일대에, 일본 배들은 노량 쪽으로 모이고 있었어요. 조선·명 수군의 이동 경로는 자료 확인 대기라 그리지 않았어요.",
          focus: ["nore", "waegyo"],
          forces: [{ side: "japan", at: "waegyo", dx: 0, dy: 16, label: "고니시 부대" }], moves: []
        },
        during: {
          caption: "노량 앞바다에서 조선·명 연합 수군 200여 척과 일본 배 500여 척이 맞붙었어요.",
          focus: ["nore"], forces: [
            { side: "joseon", at: "nore", dx: -16, dy: 16, label: "조선" },
            { side: "ming", at: "nore", dx: -16, dy: 40, label: "명" },
            { side: "japan", at: "nore", dx: 12, dy: 30, label: "일본 500여 척" }], moves: []
        },
        after: {
          caption: "남은 일본 배들이 관음포 쪽으로 달아났고, 이순신은 이를 쫓다가 쓰러졌다고 기록돼요.",
          focus: ["gwaneumpo"], forces: [], moves: [{ from: "nore", to: "gwaneumpo", kind: "src", side: "japan", label: "" }],
          marks: [{ at: "gwaneumpo", dx: 14, dy: 8, label: "이순신 전사 기록", kind: "star" }]
        }
      },
      quiz: {
        q: "노량해전이 끝난 뒤 전쟁은 어떻게 되었다고 기록돼 있을까요?",
        options: ["정유재란이 끝났어요.", "전쟁이 더 크게 번졌어요.", "조선과 명이 서로 싸우게 되었어요."],
        answer: 0,
        why: "노량해전으로 정유재란이 끝났다고 해요. 이 해전에서 이순신이 쓰러졌다는 기록과 함께, 전쟁을 마무리 지은 싸움으로 기억돼요."
      },
      participants: [{ id: "yi_sunsin", role: "조선 수군 지휘" }, { id: "jin_rin", role: "명 수군도독" }, { id: "deng_zilong", role: "명 장수(전사)" }, { id: "yi_yeongnam", role: "가리포첨사(전사)로 기록" }, { id: "bang_deokryong", role: "낙안군수(전사)" }, { id: "yu_jeong", role: "명 육군 장수(계획에 언급)" }, { id: "konishi", role: "일본군 장수" }, { id: "shimazu", role: "일본군 장수(사천)" }],
      deeper: [
        { t: "이순신의 마지막 말: 문헌에서 발췌한 내용에 옮겨 적힌 말이에요. 『징비록』·『이충무공전서』 등에서 같은 말이 어떤 형태로 전하는지 대조가 남아 있어요.", tag: "need" },
        { t: "고니시가 진린에게 뇌물을 주었다는 서술은 사료의 관점(누가, 언제 쓴 글인지)에 따라 다를 수 있어요.", tag: "need" },
        { t: "‘이영남’이 옥포 항목의 율포만호와 같은 사람인지 확인이 필요해요.", tag: "need" }
      ],
      claims: [
        { id: "nr1", t: "수륙합동작전 계획과 명 육군 장수 유정이 언급됨.", tag: "verified", src: "S4", loc: "항목 본문 — 참여 인물" },
        { id: "nr2", t: "고니시 부대(왜교 일대)·시마쓰(사천)와 연계. 일본 수군 11월 18일 밤 500여 척 집결, 조·명 연합 200여 척.", tag: "verified", src: "S4", loc: "항목 본문 — 병력" },
        { id: "nr3", t: "고니시가 진린에게 뇌물을 주고 퇴로를 요청했다고 서술(이순신은 이를 꾸짖었다고 서술).", tag: "need", src: "S4", loc: "항목 본문 — 고니시 관련 서술" },
        { id: "nr4", t: "11월 18일~19일 노량 앞바다에서 교전. 조선 이순신, 명 수군도독 진린.", tag: "verified", src: "S4", loc: "항목 본문 — 날짜·참여 인물" },
        { id: "nr5", t: "왜 선박 200여 척 불타거나 파손·침몰, 100여 척 나포, 패잔선은 관음포 쪽으로 도주.", tag: "verified", src: "S4", loc: "항목 본문 — 결과" },
        { id: "nr6", t: "19일 오전 관음포로 도주하는 왜군을 추격하다 총탄에 맞아 쓰러짐. 항목이 그의 말을 옮김.", tag: "need", src: "S4", loc: "항목 본문 — 이순신 전사 서술" },
        { id: "nr7", t: "등자룡·이영남(가리포첨사)·방덕룡 전사. 정유재란이 끝남.", tag: "verified", src: "S4", loc: "항목 본문 — 결과" },
        { id: "nr8", t: "항목이 그 말을 세계사적으로 빛나는 유언이라 평가.", tag: "debated", src: "S4", loc: "항목 본문 — 평가(집필자)" }
      ]
    }
  ],

  /* ---------- 일대기 8개 장 ---------- */
  chapters: [
    { id: "ch1", no: 1, title: "어린 시절과 무과", years: "1545년 ~ 1576년", status: "partial", events: [], story: [{ t: "1545년, 이순신은 서울 건천동에서 태어났어요. 지금의 서울 중구 인현동 근처예요.", tag: "verified", src: "S28" },
        { t: "본관은 덕수예요. 고려 때 장군이던 이돈수의 12대손이고, 5대조 이변과 증조부 이거는 높은 벼슬을 지냈어요. 이순신은 글을 닦는 문관 집안에서 태어난 거예요.", tag: "verified", src: "S28" },
        { t: "그런데 할아버지 이백록이 기묘사화라는 조정의 정치 싸움에 휘말린 뒤로 집안 형편이 기울었어요. 아버지는 이정, 어머니는 초계 변씨였고, 위로 형 이희신·이요신, 아래로 동생 이우신이 있었어요.", tag: "verified", src: "S28" },
        { t: "어머니 변씨는 아들들을 엄하게 가르쳤어요.", tag: "verified", src: "S28" },
        { t: "유성룡이 쓴 『징비록』에는 어린 이순신의 모습이 나와요. 나무로 화살을 만들어 전쟁놀이를 하고, 말타기와 활쏘기를 즐겼으며 글씨도 잘 썼다고 해요. 여기서는 이 내용을 소개한 문헌에서 발췌한 내용을 따랐어요.", tag: "verified", src: "S28" },
        { t: "이순신은 여덟 살이 되기 전에 충청도 아산으로 옮겨 가, 무과에 합격할 때까지 그곳에서 살았다고 전해져요. 그곳이 지금의 현충사 자리예요.", tag: "verified", src: "S46" },
        { t: "문관 집안에서 자랐지만 이순신이 선택한 길은 군인이 되는 것이었어요. 스물여덟 살에 군인을 뽑는 시험인 훈련원 별과에 도전했어요.", tag: "verified", src: "S28" },
        { t: "그런데 시험 도중 달리던 말이 넘어지면서 이순신이 떨어져 왼쪽 발을 다쳤고, 시험은 실격 처리됐어요.", tag: "verified", src: "S28" },
        { t: "한 번 크게 실패했지만 이순신은 포기하지 않았어요. 4년 뒤인 1576년, 서른두 살에 식년 무과에서 병과의 성적으로 합격했어요.", tag: "verified", src: "S28" },
        { t: "합격 뒤 처음 받은 벼슬은 권지훈련원봉사였어요. 정식 발령 전의 견습 같은 자리예요. 이순신의 긴 관직 생활은 이렇게 작게 시작됐어요.", tag: "verified", src: "S28" }],
      blocks: {
        what: [{ t: "이순신은 1545년 한양에서 태어났어요. 1576년, 서른두 살에 무과(군인을 뽑는 시험)에 합격했어요.", tag: "verified", src: "S27" },
        { t: "태어난 곳은 서울 건천동이에요. 지금의 서울 중구 인현동 근처예요.", tag: "verified", src: "S28" }],
        situation: [{ t: "어린 시절의 생활과 일화는 아직 확인한 자료가 없어요.", tag: "pending" }],
        change: [{ t: "무과 합격 뒤 관직 경력은 『이충무공전서』·『난중일기』를 열람한 뒤에 채워요.", tag: "pending" }]
      },
      extra: [{ t: "이순신의 집안은 할아버지 때 어려움을 겪어 형편이 기울었어요. 어머니 변씨는 아들을 엄하게 가르쳤어요.", tag: "verified", src: "S28" },
        { t: "어릴 때부터 활쏘기와 글씨를 잘했어요.", tag: "verified", src: "S28" },
        { t: "이순신은 여덟 살이 되기 전에 충청도 아산으로 옮겨 가 무과에 합격할 때까지 살았다고 전해져요. 그곳이 지금의 현충사 자리예요.", tag: "verified", src: "S46" },
        { t: "스물여덟 살에 무과 시험을 보다가 말이 넘어져 왼쪽 발을 다쳐 시험에서 떨어졌어요. 4년 뒤 다시 도전해 합격했어요.", tag: "verified", src: "S28" }],
      todo: "출생지는 확인했어요. 어린 시절 일화는 후대 전승이 섞이기 쉬워서 확인한 자료가 있을 때만 ‘후대 전승’ 표시와 함께 실을 예정이에요." },
    { id: "ch2", no: 2, title: "전쟁 전 관직과 수군 준비", years: "1592년 이전", status: "partial", events: [],
      story: [{ t: "합격한 이순신이 처음 간 곳은 북쪽 함경도 국경의 작은 군 초소인 동구비보였어요. 그곳에서 권관이라는 낮은 지휘관을 맡았어요.", tag: "verified", src: "S28" },
        { t: "이듬해에는 발포 수군만호가 되어 처음으로 바다를 지키는 일을 맡았어요. 만호는 수군 기지를 맡은 지휘관이에요. 이어서 1583년에 건원보 권관과 훈련원 참군을 지내고, 1586년에는 사복시 주부가 되었어요.", tag: "verified", src: "S28" },
        { t: "그 뒤 이순신은 북쪽 조산보의 만호가 되어 녹둔도라는 곳의 농사짓는 땅(둔전)도 함께 맡았어요. 국경을 지키려면 군사를 더 보내 달라고 조정에 요청했지만, 받아들여지지 않았어요.", tag: "verified", src: "S28" },
        { t: "그러는 사이 북쪽 오랑캐가 쳐들어왔고, 군사가 모자랐던 이순신은 물러났다가 벌을 받게 되었어요. 이순신은 자기 잘못이 아니라고 끝까지 따졌고, 무거운 벌은 피했지만 벼슬 없이 군대를 따르는 첫 번째 백의종군을 하게 되었어요.", tag: "verified", src: "S28" },
        { t: "이후 전라도 관찰사 이광이 이순신의 능력을 알아보고 불러 전라도의 조방장과 선전관 일을 맡겼어요.", tag: "verified", src: "S28" },
        { t: "1589년에는 정읍 고을의 원님인 정읍현감이 되었어요. 이때 유성룡이 이순신을 추천해, 이순신은 고사리 첨사로 높은 자리에 올랐고 이어 만포 첨사와 진도 군수를 지냈어요.", tag: "verified", src: "S28" },
        { t: "1591년, 마흔일곱 살에 전라좌도 수군절도사(전라좌수사)가 되었어요. 전라도 왼쪽 바다의 수군을 맡은 대장이고, 본부는 여수의 전라좌수영이에요. 변방의 낮은 지휘관으로 시작한 지 15년 만이었어요.", tag: "verified", src: "S28" },
        { t: "이순신은 일본이 쳐들어올 것에 대비해 여수 전라좌수영을 근거지로 전쟁 배를 만들고 군사 준비를 늘렸어요. 군사들이 먹을 곡식을 마련하려고 섬에 둔전을 만들게 해 달라고 조정에 부탁하기도 했어요.", tag: "verified", src: "S28" },
        { t: "전쟁이 나기 전, 다른 곳은 준비가 부족했지만 전라좌수사 이순신만은 전쟁에 대비하고 있었다고 기록돼요.", tag: "verified", src: "S15" },
        { t: "군관 나대용이 이순신 곁에서 거북선 만드는 일을 도왔어요. 거북선은 1592년 3월 27일 여수 앞바다에서 처음 물에 띄웠다고 전해져요.", tag: "verified", src: "S42" }],
      blocks: {
        what: [{ t: "옥포해전 기록에서 이순신은 전라좌수사로 나와요. 전라좌수사는 전라도 왼쪽 바다의 수군을 맡은 대장이에요.", tag: "verified", src: "S1" }],
        situation: [{ t: "전쟁 전 어떤 관직을 거쳤는지, 수군을 어떻게 준비했는지는 아직 확인한 자료가 없어요.", tag: "pending" }],
        change: [{ t: "준비의 구체적인 내용(전선 정비, 훈련 등)은 『난중일기』 대조 뒤에 채워요.", tag: "pending" }]
      },
      extra: [{ t: "1576년 합격한 뒤 처음 맡은 일은 북쪽 함경도의 작은 성을 지키는 일이었어요.", tag: "verified", src: "S28" },
        { t: "1587년쯤 함경도에서 적이 쳐들어왔을 때 군사가 모자라 물러났다가 벌을 받았어요. 이때 이순신은 처음으로 벼슬 없이 군대를 따르는 백의종군을 했어요. 이순신은 평생 두 번 백의종군을 했어요.", tag: "verified", src: "S28" },
        { t: "1589년 정읍 고을의 원님으로 있을 때 유성룡이 이순신을 추천해 더 높은 자리로 올라갔어요.", tag: "verified", src: "S28" },
        { t: "1591년, 마흔일곱 살에 전라좌수사가 되었어요. 본부는 여수의 전라좌수영이에요.", tag: "verified", src: "S28" },
        { t: "이순신은 일본이 쳐들어올 것에 대비해 전쟁 배를 만들고 군사 준비를 늘렸어요. 군사들이 먹을 곡식을 마련하려고 섬에 농사짓는 땅을 만들게 해 달라고 조정에 부탁하기도 했어요.", tag: "verified", src: "S28" },
        { t: "전쟁이 나기 전, 다른 곳은 준비가 부족했지만 전라좌수사 이순신만은 전쟁에 대비하고 있었다고 기록돼요.", tag: "verified", src: "S15" },
        { t: "이순신 곁에서 군관 나대용이 거북선을 만드는 일을 도왔어요.", tag: "verified", src: "S43" },
        { t: "거북선은 전쟁이 일어나기 얼마 전인 1592년 3월 27일 여수 앞바다에서 처음 물에 띄웠다고 전해져요.", tag: "verified", src: "S42" }],
      todo: "군량과 병사들의 생활 장면은 『난중일기』·『임진장초』를 열람한 뒤 추가해요." },
    { id: "ch3", no: 3, title: "임진왜란 발발과 첫 출전", years: "1592년 5월", status: "partial", events: ["okpo", "happo", "jeokjinpo", "sacheon", "dangpo", "danghangpo", "yulpo"],
      story: [{ t: "1592년 4월 13일, 임진왜란이 일어났어요. 급한 소식은 이틀 뒤 전라좌수영에 닿았어요.", tag: "verified", src: "S28" },
        { t: "그때 경상도 수군은 일본 배들에 맞서지 못했고, 원균 등이 제대로 싸우지 못해 일본군이 남쪽 바다를 차지하고 있었어요. 이대로면 바다에서 곡식과 군사를 나르는 길까지 일본에 넘어갈 수 있었어요.", tag: "verified", src: "S28" },
        { t: "이순신은 4월 29일 함대를 모으고, 5월 4일 85척을 이끌고 첫 출동에 나섰어요. 경상도 수군 대장 원균의 배도 함께했어요. 85척 가운데 싸우는 배는 24척이었고, 나머지는 작은 배들이었어요.", tag: "verified", src: "S1" },
        { t: "5월 7일 옥포 앞바다에서 조선 수군과 일본 배 30여 척이 맞붙었고, 이순신은 일본 배 26척을 부수며 첫 승리를 거뒀어요. 옥포·합포·적진포에서 8일까지 이어진 첫 출동의 전과는 일본 배 37척이라고도 적혀요.", tag: "verified", src: "S15" },
        { t: "적진포에서는 일본 배 13척을 부수고 불태웠다고 해요. 자료마다 숫자가 조금씩 달라서, 이 책에서는 해전마다 숫자를 따로 소개해요.", tag: "verified", src: "S28" },
        { t: "5월 29일부터 6월 10일까지 이어진 두 번째 출동에서는 사천·당포·당항포·율포에서 네 번 싸워 일본 배 72척을 가라앉혔어요. 조선 수군은 전사 11명, 부상 26명으로 피해가 적었어요.", tag: "verified", src: "S15" },
        { t: "사천해전에서는 거북선이 처음 싸움에 나섰어요. 일본 배 12척이 줄지어 있던 사천 바다에서 이순신은 일부러 물러나는 척해 일본 배를 바깥 바다로 끌어냈어요.", tag: "verified", src: "S41" },
        { t: "물이 차오르자 거북선을 맨 앞에 세워 일본 배들 한가운데로 돌진하게 했어요. 일본 배 10척을 부수고, 다음 날 나머지 2척도 부쉈어요.", tag: "verified", src: "S41" },
        { t: "이 싸움에서 거북선을 만든 나대용도 다쳤고, 이순신도 왼쪽 어깨에 총알을 맞았어요.", tag: "verified", src: "S41" },
        { t: "6월 2일 당포에서는 일본 장수 구루시마가 전사했다고 해요. 이어진 당항포에서는 이억기의 함대와 힘을 합쳐 일본 배를 부쉈고, 거북선이 적진으로 파고들어 맹공을 퍼부었어요.", tag: "verified", src: "S28" },
        { t: "이순신은 이 공으로 자헌대부라는 높은 품계에 올랐어요. 두 번의 출동에서 일본 수군을 연달아 꺾은 일은, 곧 이어질 한산도 대첩의 발판이 되었어요.", tag: "verified", src: "S28" }],
      blocks: {
        what: [{ t: "1592년에 전쟁이 일어났고, 5월 7일 옥포 앞바다에서 조선 수군과 일본 배 30여 척이 맞붙었어요.", tag: "verified", src: "S1" }],
        situation: [{ t: "이순신은 배 85척을 이끌고 나갔어요. 경상도 수군 대장 원균의 배도 함께했어요.", tag: "verified", src: "S1" }],
        change: [{ t: "일본 배 26척을 부수며 첫 승리를 거뒀어요. 이어서 다른 바다에서도 일본 배와 싸웠어요.", tag: "verified", src: "S1" }]
      },
      extra: [{ t: "제1차 출동은 5월 4일부터 8일까지였어요. 옥포·합포·적진포에서 일본 배 37척을 부수는 큰 승리를 거두었어요.", tag: "verified", src: "S15" },
        { t: "제2차 출동은 5월 29일부터 6월 10일까지였어요. 사천·당포·당항포·율포에서 네 번 싸워 일본 배 72척을 가라앉혔어요. 조선 수군은 전사 11명, 부상 26명으로 피해가 적었어요.", tag: "verified", src: "S15" },
        { t: "5월 29일 사천해전에서 거북선이 처음 싸움에 나섰어요. 일본 배 12척이 줄지어 있던 사천 바다에서 이순신은 일부러 물러나는 척해서 일본 배를 바깥 바다로 끌어냈어요.", tag: "verified", src: "S41" },
        { t: "물이 차오르자 이순신은 거북선을 맨 앞에 세워 일본 배들 한가운데로 돌진하게 했어요. 일본 배 10척을 부수고, 다음 날 나머지 2척도 부쉈어요.", tag: "verified", src: "S41" },
        { t: "이 싸움에서 거북선을 만든 나대용도 다쳤고, 이순신도 왼쪽 어깨에 총알을 맞았어요.", tag: "verified", src: "S41" }],
      scene: { title: "배의 종류", t: "이순신의 배 85척 가운데 싸우는 배는 24척이었고, 나머지는 작은 배들이었어요. 싸우는 배 말고도 여러 종류의 배가 함께 움직였어요.", tag: "verified", src: "S1" } },
    { id: "ch4", no: 4, title: "주요 해전과 통제사 시기", years: "1592년 7월 ~", status: "partial", events: ["hansan", "angolpo", "busanpo", "danghangpo2"],
      story: [{ t: "1592년 7월, 일본은 와키자카가 이끄는 정예 배 73척을 거제도 쪽으로 내보냈어요. 옥포·당포·당항포·율포에서 연달아 진 일본 수군이 다시 힘을 모으려는 움직임이었어요.", tag: "verified", src: "S2" },
        { t: "7월 5일 이순신과 전라우수사 이억기는 배 48척을 여수 앞바다에 모아 함께 훈련했어요. 6일 노량에서 원균의 배 7척이 합쳐져 모두 55척이 되었어요.", tag: "verified", src: "S2" },
        { t: "7일 당포 앞바다에서 목동 김천손에게 일본 배 70여 척이 견내량에 있다는 소식을 들었어요. 8일 한산섬 앞바다에서 확인한 일본 배는 큰 배 36척, 중간 배 24척, 작은 배 13척, 모두 73척이었어요.", tag: "verified", src: "S2" },
        { t: "견내량은 바다가 좁고 암초가 많아서 조선의 큰 배(판옥선)가 마음대로 움직이기 어려웠어요. 그래서 이순신은 판옥선 5~6척을 먼저 보내 공격하게 한 뒤 한산섬 쪽으로 물러나는 척해 일본 배를 넓은 바다로 끌어냈어요.", tag: "verified", src: "S2" },
        { t: "일본 배들이 쫓아오자 조선 배들은 학익진(학이 날개를 펼친 모양)을 펼쳐 둘러싸고, 지자총통·현자총통 같은 대포를 쏘며 돌진했어요.", tag: "verified", src: "S2" },
        { t: "결과는 일본 배 47척을 부수고 12척을 빼앗은 큰 승리였어요. 일본군 400여 명은 배를 버리고 육지로 달아났고, 조선은 사상자는 있었지만 잃은 배는 없었다고 해요. 부순 배의 숫자는 자료마다 달라서 이 책에서는 문헌에서 발췌한 내용을 따랐어요.", tag: "verified", src: "S2" },
        { t: "한산도대첩은 진주성 싸움, 행주 싸움과 함께 임진왜란 3대첩으로 꼽혀요. 일본 수군의 주력이 꺾여 바다로 곡식과 군사를 나르려던 계획이 막혔고, 육지에서 지던 조선의 사기도 올랐어요.", tag: "verified", src: "S2" },
        { t: "이 싸움과 다음 날 안골포 싸움의 공으로 이순신은 정헌대부, 이억기와 원균은 가의대부 품계를 받았어요. 수정실록은 안골포에서 일본 배 40척을 불태웠다고 적어요.", tag: "verified", src: "S2" },
        { t: "9월 1일에는 부산포로 가서 정박해 있던 일본 배를 공격했어요. 일본 배 100여 척을 부쉈지만, 녹도만호 정운이 전사하는 아픔도 있었어요.", tag: "verified", src: "S39" },
        { t: "1593년, 이순신은 부산과 웅천의 일본 수군을 무너뜨리고 진을 한산도로 옮겨 본영으로 삼았어요. 그해 8월 세 도의 수군을 한 사람이 이끌도록 삼도수군통제사라는 자리를 새로 만들었고, 이순신이 첫 번째 통제사가 되었어요.", tag: "verified", src: "S14" },
        { t: "1594년에는 진을 죽도로 옮겼고 장문포에서 일본군을 쳤어요. 3월 당항포에서도 다시 싸웠는데, 이순신과 이억기는 바깥 바다에서 기다리고 어영담이 장수들을 이끌고 포구로 들어가 일본 배 21척을 부수고 불태웠어요.", tag: "verified", src: "S40" },
        { t: "전투가 없는 날에는 무엇을 했을까요? 1594년 6월 2일 일기에는 이순신이 활을 쏘고, 몸이 좋지 않아 일찍 돌아와 누워서 두 사람이 장기 두는 모습을 구경했다고 적혀 있어요.", tag: "verified", src: "S34" }],
      blocks: {
        what: [{ t: "1592년 7월, 일본 배 73척이 머문 견내량 근처에서 한산도대첩이 벌어졌어요.", tag: "verified", src: "S2" }],
        situation: [{ t: "이순신은 이억기, 원균과 함께 배 55척을 이끌었어요. 견내량은 바다가 좁아서 큰 배가 움직이기 어려웠어요.", tag: "verified", src: "S2" }],
        change: [{ t: "일본 배 47척을 부수고 12척을 빼앗았어요. 이순신은 정헌대부(정2품)가 되었고, 항목 집필자는 남쪽 바다의 제해권을 얻었다고 평가해요(해석).", tag: "debated", src: "S2" }]
      },
      scene: { title: "출전 전 합동 훈련", t: "7월 5일에 함께 훈련하고 6일에 출발했어요.", tag: "verified", src: "S2" },
      extra: [{ t: "한산도대첩 며칠 뒤에는 안골포에서도 일본 배를 공격했어요. 수정실록은 이때 일본 배 40척을 불태웠다고 적어요.", tag: "verified", src: "S19" },
        { t: "1592년 9월 1일에는 부산포로 가서 정박해 있던 일본 배를 공격했어요. 일본 배 100여 척을 부쉈지만, 장수 정운이 전사하는 아픔도 있었어요.", tag: "verified", src: "S39" },
        { t: "1594년 3월에는 당항포에서 다시 싸웠어요. 이순신과 이억기는 바깥 바다에서 기다렸고, 어영담이 장수들을 이끌고 포구로 들어가 일본 배 21척을 부수고 불태웠어요.", tag: "verified", src: "S40" },
        { t: "1593년 8월, 세 도의 수군을 한 사람이 이끌도록 삼도수군통제사라는 자리를 새로 만들었어요. 이순신이 그 첫 번째 통제사가 되었어요.", tag: "verified", src: "S14" },
        { t: "『선조수정실록』은 한산 해전을 견내량에서 만나 거짓으로 물러나 한산도 앞바다로 적을 끌어들인 뒤 싸웠다고 적고, 격파한 일본 배를 70여 척으로 써요. 문헌에서 발췌한 내용의 47척 격파·12척 나포와 숫자가 달라요. 같은 기사에 적힌 ‘일본 병사 9천 명 사망’은 전해 들은 말이라고 되어 있어요.", tag: "debated", src: "S19" },
        { t: "『선조실록』 27권은 7월 6일 이순신이 이억기와 노량에서 만났고, 8일 일본 배 70여 척을 한산 앞바다까지 끌어냈다고 적어요. 학익진으로 싸워 일본 배 63척을 불태웠고 남은 일본군 400여 명이 배를 버리고 육지로 달아났다고 해요. 그래서 전투일은 7월 8일로 확인돼요. 격파 숫자는 자료마다 달라요(실록 63척, 수정실록 70여 척, 문헌 47척 격파·12척 나포).", tag: "debated", src: "S23" },
        { t: "전투가 없는 날에는 무엇을 했을까요? 1594년 6월 2일 일기에는 이순신이 활을 쏘고, 몸이 좋지 않아 일찍 돌아와 누워서 두 사람이 장기 두는 모습을 구경했다고 적혀 있어요.", tag: "verified", src: "S34" }],
      todo: "통제사 항목은 검토했어요. 군량과 병사들의 생활, 교서 원문 대조는 아직 남았어요." },
    { id: "ch5", no: 5, title: "파직·백의종군", years: "1597년 2월 ~ 7월", status: "partial", events: [],
      story: [{ t: "전쟁이 길어지면서 일본과의 강화 이야기가 오갔지만 끝내 깨졌고, 1597년 정유재란이 일어났어요.", tag: "verified", src: "S28" },
        { t: "이때 요시라라는 사람이 준 정보로, 일본 장수 가토를 바다에서 잡으라는 명령이 내려왔다고 해요. 이순신은 함정일 수 있다고 보고도 출동했지만 가토는 이미 서생포에 들어간 뒤였어요.", tag: "verified", src: "S28" },
        { t: "이 일을 구실로 원균 등이 이순신을 헐뜯었고, 임금(선조)은 원균의 글을 믿어 이순신의 벼슬을 거두고 잡아오라고 명령했어요. 1597년 2월의 일이에요.", tag: "verified", src: "S16" },
        { t: "유성룡은 이순신을 바꿀 수 없다고 간곡히 말했고 이원익도 반대했지만, 받아들여지지 않았어요. 이순신은 한산도로 돌아가 원균에게 자리를 넘겼는데, 그때 군량 9,914석과 화약 등이 남아 있었다고 해요.", tag: "verified", src: "S28" },
        { t: "서울로 끌려온 이순신은 한 달 남짓 혹독한 조사를 받았어요. 정탁이라는 신하가 이순신을 적극 변호해 준 덕에, 이순신은 더 심한 조사를 피했어요.", tag: "verified", src: "S28" },
        { t: "4월 1일, 이순신은 감옥에서 풀려났어요. 하지만 벼슬 없이 권율 장군의 군대로 가서 따르라는 명령을 받았어요. 이것이 두 번째 백의종군이에요.", tag: "verified", src: "S33" },
        { t: "백의종군 길에 이순신은 어머니가 세상을 떠났다는 소식을 받았어요. 슬픔 속에서 상복을 입는 절차를 마친 뒤, 다시 남쪽으로 길을 떠났어요.", tag: "verified", src: "S28" },
        { t: "한편 수군을 맡은 원균은 7월 15일 밤 일본 배의 기습을 받았어요. 일본 배가 몰래 와서 조선 배에 불을 질렀고, 새벽에는 수많은 일본 배가 몰려왔어요. 조선 수군은 칠천량에서 크게 졌어요. 이 싸움에는 이순신이 없었어요.", tag: "verified", src: "S17" },
        { t: "이순신이 길러 온 수군은 이 싸움으로 거의 무너졌어요. 이순신은 7월 18일에 칠천량에서 졌다는 소식을 들었어요.", tag: "verified", src: "S22" },
        { t: "조정은 혼란에 빠졌고, 이항복이 이순신을 다시 써야 한다고 주장했어요. 임금은 지난 일을 얼버무리는 글(교서)을 내려 이순신을 다시 통제사로 임명했어요. 임명 날짜는 자료마다 달라서, 실록에는 7월 22일로 적혀 있어요.", tag: "verified", src: "S18" },
        { t: "한편 우리역사넷은 이순신이 8월 3일에 다시 통제사를 맡으라는 명령을 받았다고 설명해요.", tag: "verified", src: "S22" },
        { t: "칠천량에서 살아남은 배 12척이 이순신의 다시 시작하는 힘이 되었어요.", tag: "verified", src: "S18" }],
      blocks: {
        what: [{ t: "1597년 2월, 임금(선조)은 이순신을 잡아오라고 명령했어요. 수군은 원균이 이끌게 되었어요.", tag: "verified", src: "S16" }],
        situation: [{ t: "2월 4일 사헌부는 이순신이 5년 동안 바다에서 군사만 거느리고 적을 치지 않았다며 잡아 죄를 묻자고 건의했고, 선조는 바로 결정하지 않고 나중에 처리하겠다고 답했어요. 이것은 사헌부가 내세운 혐의예요.", tag: "debated", src: "S20" },
        { t: "『선조수정실록』은 이순신이 바닷길이 험하고 적이 숨어 기다릴 것이라며 작전을 실행하지 않았고, 조정이 명령을 따르지 않았다며 그를 가두고 원균을 통제사로 삼았다고 적어요.", tag: "debated", src: "S21" },
        { t: "7월 15일 밤, 일본 배가 몰래 와서 조선 배에 불을 질렀어요. 새벽에는 수많은 일본 배가 몰려왔어요. 조선 수군은 크게 졌어요. 이 칠천량 싸움에는 이순신이 없었어요.", tag: "verified", src: "S17" }],
        change: [{ t: "이 일이 있고 나서 이순신은 다시 삼도수군통제사가 되었어요. 칠천량에서 살아남은 배 12척이 이순신의 다시 시작하는 힘이 되었어요.", tag: "verified", src: "S18" }]
      },
      extra: [{ t: "감옥에 갇힌 이순신을 정탁이라는 신하가 변호해 주어서, 이순신은 더 심한 조사를 피했어요. 그리고 권율 장군 밑에서 두 번째 백의종군을 했어요.", tag: "verified", src: "S28" },
        { t: "이순신은 7월 18일에 칠천량에서 졌다는 소식을 들었어요. 그리고 8월 3일, 다시 통제사를 맡으라는 명령을 받았어요.", tag: "verified", src: "S22" },
        { t: "1597년 4월 1일, 이순신은 감옥에서 풀려났어요. 하지만 벼슬 없이 권율 장군의 군대에 가서 따르라는 명령을 받았어요. 이것을 백의종군이라고 해요.", tag: "verified", src: "S33" },
        { t: "일기에 나오는 사람들이 누구인지(가족인지 등)는 열람한 전사본에 관계가 적혀 있지 않아 쓰지 않았어요.", tag: "need", src: "S31" }],
      todo: "칠천량 날짜는 ‘15일 밤~16일 새벽’이 보고 속 시각이고 문헌에서 발췌한 내용에서는 15일로 적혀 있어요. 실록 머리의 22일은 보고가 실린 날이에요. 일기 원문은 한문 전사 텍스트로만 확인했고 친필본 대조는 남았어요."},
    { id: "ch6", no: 6, title: "복귀와 명량", years: "1597년 9월", status: "partial", events: ["myeongnyang"],
      story: [{ t: "다시 통제사가 된 이순신에게 남은 건 칠천량에서 빠져나온 배 12척이 전부였어요. 여기에 백성이 가져온 배 1척이 더해져 전선 13척이 되었어요.", tag: "verified", src: "S3" },
        { t: "이때 남은 병사가 120명 정도로 아주 적었다고도 해요.", tag: "verified", src: "S28" },
        { t: "이순신은 이진과 어란포를 거쳐 8월 29일 벽파진으로 옮겼어요. 서해로 나가는 길목인 명량을 지키려는 거였어요. 그 사이 일본 수군이 벽파진에 밤에 몰래 여러 번 쳐들어왔지만 철저한 경계에 막혔어요.", tag: "verified", src: "S3" },
        { t: "회령포에서는 마하수라는 장수가 네 아들과 함께 배 10여 척을 이끌고 와서 도왔어요.", tag: "verified", src: "S44" },
        { t: "병사들은 일본 배가 너무 무서웠고, 날씨까지 나빠 힘든 때였어요. 이순신은 병사들의 두려움을 없애고 자신감을 심어 주려고 애썼어요.", tag: "verified", src: "S22" },
        { t: "9월 7일, 일본 배 12척이 벽파진 가까이 왔어요. 이순신은 쫓아갔다가 돌아왔고, 밤에 다시 올 것에 대비했어요.", tag: "verified", src: "S22" },
        { t: "명량을 등지고 싸우면 불리하다고 본 이순신은 14~15일쯤 우수영으로 배를 옮겼어요. 날짜는 자료마다 달라요. 장수들을 모아 ‘죽기를 각오하면 살고 살려고 하면 죽는다’는 뜻의 옛 병법을 들려주며 마음을 모았어요.", tag: "verified", src: "S30" },
        { t: "9월 16일 이른 아침, 일본 배 133척이 명량(울돌목)으로 들어왔어요. 이순신은 맨 앞에 서서 배를 일자로 늘어세워 길목을 막았어요. 이때는 바닷물의 흐름이 거의 멈춰 있었어요.", tag: "verified", src: "S3" },
        { t: "얼마 뒤 물살이 남동쪽으로 바뀌면서 좁은 물길에서 일본 배들의 줄이 무너졌고, 서로 뒤엉킨 싸움이 벌어졌어요.", tag: "verified", src: "S3" },
        { t: "가장 위험한 순간에 안위와 김응함 등이 적진으로 돌진했어요. 이순신이 일본 배에 둘러싸이자, 마하수는 ‘사나이로 태어나 이때가 죽을 때’라며 네 아들과 함께 일본 배로 돌진하다 전사했어요.", tag: "verified", src: "S44" },
        { t: "투항한 일본 사람 준사가 일본 장수 마다시를 가리켰고, 그의 목을 베어 높이 매달자 일본 수군의 사기가 크게 떨어졌어요. 현자총통과 화전의 맹공에 일본 수군은 물러났고, 조선 수군은 적선 31척을 부쉈다고 해요.", tag: "verified", src: "S3" },
        { t: "명량에서 이기자 일본군의 육지와 바다 합동 공격 계획이 실패로 돌아갔고, 크게 졌던 조선 수군이 다시 일어설 수 있었어요.", tag: "verified", src: "S22" },
        { t: "이순신은 명량 뒤 보화도(고하도)를 근거지로 삼았고, 이듬해 2월 고금도로 옮겼어요. 농사를 짓고 소금과 물고기를 팔며 백성을 불러 모았더니 군사와 피난민이 모여들어 수만 집을 이루었고, 그 힘이 한산도 시절의 열 배라고 평가돼요.", tag: "verified", src: "S28" }],
      blocks: {
        what: [{ t: "9월 15일 우수영으로 옮기고, 16일 울돌목에서 명량대첩이 벌어졌어요.", tag: "verified", src: "S3" }],
        situation: [{ t: "배는 13척뿐이고 일본 배는 133척이었어요. 칠천량에서 빠져나온 12척에 민간이 가져온 1척이 더해졌어요.", tag: "verified", src: "S3" }],
        change: [{ t: "일본 배 31척을 부수고 일본 수군이 물러났어요. 이 승리로 서해로 가는 길이 막혔다고 항목은 해석해요.", tag: "debated", src: "S3" }]
      },
      extra: [{ t: "명량해전 직전 이순신에게 있던 배는 싸울 수 있는 전선 13척과 정찰하는 작은 배 32척뿐이었어요.", tag: "verified", src: "S22" },
        { t: "조선 수군 병사들은 일본 배가 너무 무서웠고, 날씨까지 나빠 힘든 때였어요. 이순신은 병사들의 두려움을 없애고 자신감을 심어 주려고 애썼어요.", tag: "verified", src: "S22" },
        { t: "9월 14일 이순신은 우수영으로 배를 옮기고, 장수들을 모아 ‘죽기를 각오하면 살고 살려고 하면 죽는다’는 뜻의 옛 병법을 들려주며 마음을 모았어요.", tag: "verified", src: "S30" },
        { t: "명량에서 이기자 일본군의 육지와 바다 합동 공격 계획이 실패로 돌아갔고, 크게 졌던 조선 수군이 다시 일어설 수 있었어요.", tag: "verified", src: "S22" },
        { t: "이순신이 통제사로 돌아와 회령포에 이르렀을 때, 마하수라는 장수가 네 아들과 함께 배 10여 척을 이끌고 와서 도왔어요.", tag: "verified", src: "S44" },
        { t: "명량해전에서 이순신이 일본 배에 둘러싸이자, 마하수는 ‘사나이로 태어나 이때가 죽을 때’라며 네 아들과 함께 일본 배로 돌진하다 전사했어요.", tag: "verified", src: "S44" },
        { t: "9월 7일, 일본 배 12척이 벽파진 가까이 왔어요. 이순신은 쫓아갔다가 돌아왔고, 밤에 다시 올 것에 대비했어요. 명량해전은 아흐레 뒤인 16일에 벌어졌어요.", tag: "verified", src: "S22" },
        { t: "같은 날을 다른 해설은 일본 선발 함대 50여 척이 어란포 쪽으로 가고 돌격함 10여 척이 가까이 오려 했으나 풍랑으로 실패했다고 적어요. 12척이 가까이 온 배의 수인지 다른 집계인지는 확인이 남았어요.", tag: "debated", src: "S30" }],
        scene: { title: "민간이 가져온 배 1척", t: "민간에서 가져온 배 1척이 13척 중 하나였다고 기록돼요.", tag: "verified", src: "S3" } },
    { id: "ch7", no: 7, title: "노량과 전사", years: "1598년 11월", status: "partial", events: ["noryang"],
      story: [{ t: "1598년 8월, 일본의 우두머리 도요토미 히데요시가 죽자 일본군은 순천 일대로 모여 서둘러 돌아갈 준비를 했어요.", tag: "verified", src: "S4" },
        { t: "9월 이순신은 명나라 수군 장수 진린과 함께 고금도 진영을 떠나 노량 쪽으로 나아갔어요. 명나라 육군 장수 유정과 육지·바다에서 함께 쳐서, 왜교에 머문 고니시의 부대를 무너뜨리려는 계획이었어요.", tag: "verified", src: "S4" },
        { t: "고니시는 진린에게 뇌물을 바치며 퇴로를 열어 달라고 했어요. 진린은 연락선 1척이 지나가도록 허락하고 이를 이순신에게 알렸어요. 고니시가 시마쓰와 연락해 조선·명 연합 수군을 앞뒤에서 치고 도망가려는 속셈이었어요.", tag: "verified", src: "S4" },
        { t: "이순신은 진린을 꾸짖고 진형을 다시 짠 뒤 일본군을 맞기로 했어요. 노량에서 달아나려는 일본 배 500여 척을 발견한 이순신은, 출전을 꺼리던 진린을 설득해 함께 공격에 나섰어요.", tag: "verified", src: "S28" },
        { t: "11월 18일 밤부터 19일까지, 노량 앞바다에서 조선·명 연합 수군 200여 척이 일본 수군과 싸웠어요.", tag: "verified", src: "S4" },
        { t: "일본 배 200여 척이 부서지거나 불탔고, 100여 척은 빼앗겼으며, 나머지는 관음포 쪽으로 달아났어요. 이 싸움을 끝으로 정유재란은 막을 내렸어요.", tag: "verified", src: "S4" },
        { t: "19일 오전, 관음포로 달아나는 일본 배를 쫓던 이순신은 총알에 맞아 쓰러졌어요. ‘싸움이 한창 급하니 내가 죽었다는 말을 하지 마라’는 유언을 남겼다고 전해져요.", tag: "verified", src: "S4" },
        { t: "아들이 통곡하려 하자 이문욱이 막고 북을 울려 싸움을 계속하게 했어요. 군사들은 이순신의 죽음을 모른 채 계속 싸워 일본군을 크게 물리쳤어요.", tag: "verified", src: "S28" },
        { t: "이 싸움에서 명나라 장수 등자룡, 가리포첨사 이영남, 낙안군수 방덕룡도 전사했어요.", tag: "verified", src: "S4" },
        { t: "진린은 이순신의 죽음을 듣고 크게 소리 내어 울었어요. 이순신의 관이 지나는 곳마다 백성들이 제사를 지내며 울었다고 기록돼요.", tag: "verified", src: "S35" }],
      blocks: {
        what: [{ t: "11월 18일 밤~19일, 노량 앞바다에서 조선·명 연합 수군이 일본 수군과 싸웠어요.", tag: "verified", src: "S4" }],
        situation: [{ t: "일본 배는 500여 척이 모였고, 조선과 명의 배는 200여 척이었어요. 명나라 장군 진린과 함께 싸웠어요.", tag: "verified", src: "S4" }],
        change: [{ t: "일본 배 200여 척이 부서지거나 불탔고 정유재란이 끝났어요. 이순신은 달아나는 일본 배를 쫓다가 쓰러졌다고 기록돼요.", tag: "verified", src: "S4" }]
      },
      extra: [{ t: "이순신은 노량에서 달아나려는 일본 배 500여 척을 발견했어요. 명나라 장군 진린을 설득해 함께 공격에 나섰어요.", tag: "verified", src: "S28" },
        { t: "선두에서 싸우다 날아온 총알에 맞은 이순신은 ‘싸움이 한창 급하니 내가 죽었다는 말을 하지 마라’고 했다고 전해져요. 군사들은 그 사실을 모른 채 계속 싸워 일본군을 물리쳤어요.", tag: "verified", src: "S28" },
        { t: "진린은 이순신의 죽음을 듣고 크게 소리 내어 울었어요. 이순신의 관이 지나는 곳마다 백성들이 제사를 지내며 울었다고 기록돼요.", tag: "verified", src: "S35" },
        { t: "노량해전 전에, 육지에서는 명나라 장군 유정이 순천의 일본군을 공격했어요. 이순신은 진린과 함께 바다를 막아서 일본군이 도망가지 못하게 했어요. 일본군을 도우러 온 일본 배들은 이순신에게 크게 졌어요.", tag: "verified", src: "S35" },
        { t: "같은 기사는 이순신이 탄환에 맞아 ‘전투가 급하니 죽음을 알리지 말라’고 했고, 조카 이완이 죽음을 숨기고 싸움을 독려했다고 적어요. 다른 항목과 서술이 달라서 마지막 말은 본문에 단정해 쓰지 않아요.", tag: "debated", src: "S35" }],
      todo: "마지막 말은 하나의 서술이라 원사료 대조 전까지 본문에 단정해 쓰지 않았어요." },
    { id: "ch8", no: 8, title: "이후의 평가와 기억", years: "전쟁 이후", status: "partial", events: [],
      story: [{ t: "이순신이 세상을 떠났다는 소식을 들은 임금(선조)은 사람을 보내 조의를 표하고 우의정 벼슬을 내렸어요. 1604년에는 나라를 지킨 공신 가운데 으뜸인 선무공신 1등에 올랐고, 덕풍부원군으로 높여지며 좌의정에 올랐어요. 1793년 정조 때에는 영의정에 올랐어요.", tag: "verified", src: "S28" },
        { t: "이순신의 무덤은 충청남도 아산에 있어요.", tag: "verified", src: "S28" },
        { t: "1601년 여수에 지은 충민사는 이순신을 모신 첫 사당으로 알려져 있어요. 1606년에는 통영에 충렬사가 세워졌고, 1658년에는 이순신이 전사한 관음포 가까운 남해 노량에도 충렬사가 세워졌어요.", tag: "verified", src: "S47" },
        { t: "1643년 인조 임금은 이순신에게 ‘충무공’이라는 이름(시호)을 내렸어요. 이름을 내린다는 문서가 지금도 남아 있어요.", tag: "verified", src: "S51" },
        { t: "충청남도 아산의 현충사는 1706년에 처음 세웠고, 다음 해 임금이 ‘현충사’라는 이름을 내렸어요. 이순신을 기리는 사당 가운데 가장 규모가 커요. 안에는 이순신이 자란 집과 활터가 있어요.", tag: "verified", src: "S45" },
        { t: "1795년, 임금(정조)이 이순신이 한 일과 남긴 글을 모아 책으로 만들게 했어요. 그 책이 『이충무공전서』예요. 이순신의 충성과 공을 널리 알리려는 뜻이었어요.", tag: "verified", src: "S29" },
        { t: "『선조실록』을 쓴 사관은 이순신의 충절과 죽음을 높이 평가하면서도, 조정이 그의 재능을 다 쓰지 못한 것을 안타까워했어요.", tag: "verified", src: "S28" },
        { t: "함께 싸운 명나라의 진린도 이순신을 높이 칭송했어요. 먼 훗날 학자 정인보는 이순신을 명장을 넘어 성자에 가깝다고 했고, 서양의 해군 제독 발라드는 영국의 넬슨에 견줄 만한 해군 사령관이라고 평가했다고 해요.", tag: "verified", src: "S28" },
        { t: "서울 광화문광장에는 지금도 이순신 장군의 승리를 소개하는 비가 있어요.", tag: "verified", src: "S25" }],
      blocks: {
        what: [{ t: "한산도·명량·노량 항목은 각각 ‘제해권 확보’, ‘정유재란 전세 유리’, ‘높게 평가한 마지막 말’ 같은 평가를 담아요. 이런 말은 집필자의 해석이에요.", tag: "debated", src: "S2" }],
        situation: [{ t: "이순신에게 통제사를 맡긴다는 임금의 글은 『이충무공전서』라는 책에 실려 전해져요.", tag: "verified", src: "S14" },
        { t: "1795년, 임금(정조)이 이순신이 한 일과 남긴 글을 모아 책으로 만들게 했어요. 그 책이 『이충무공전서』예요. 이순신의 충성과 공을 널리 알리려는 뜻이었어요.", tag: "verified", src: "S29" },
        { t: "서울 광화문광장에는 이순신 장군의 승리를 소개하는 비가 있어요.", tag: "verified", src: "S25" }],
        change: [{ t: "현충사·국가유산 자료를 열람한 뒤 채워요.", tag: "pending" }]
      },
      extra: [{ t: "이순신이 세상을 떠났다는 소식을 들은 임금(선조)은 사람을 보내 조의를 표하고 우의정 벼슬을 내렸어요. 1604년에는 나라를 지킨 공신 가운데 으뜸인 1등에 올랐어요.", tag: "verified", src: "S50" },
        { t: "1643년 인조 임금은 이순신에게 ‘충무공’이라는 이름(시호)을 내렸어요. 이름을 내린다는 문서가 지금도 남아 있어요.", tag: "verified", src: "S51" },
        { t: "이순신의 무덤은 충청남도 아산에 있어요.", tag: "verified", src: "S28" },
        { t: "이순신을 기리는 사당이 여러 곳에 세워졌어요. 1601년 여수에 지은 충민사는 이순신을 모신 첫 사당으로 알려져 있어요.", tag: "verified", src: "S47" },
        { t: "1606년에는 통영에 충렬사가 세워졌고, 1658년에는 이순신이 전사한 관음포 가까운 남해 노량에도 충렬사가 세워졌어요.", tag: "verified", src: "S48" },
        { t: "충청남도 아산의 현충사는 1706년에 처음 세웠고, 다음 해 임금이 ‘현충사’라는 이름을 내렸어요. 이순신을 기리는 사당 가운데 가장 규모가 커요.", tag: "verified", src: "S45" },
        { t: "현충사 안에는 이순신이 자란 집과, 이순신이 활을 쏘며 무예를 닦던 활터가 있어요.", tag: "verified", src: "S45" }],
      todo: "‘이후의 평가’는 한 항목의 평가만 있어서 여러 연구를 비교해야 해요." }
  ],

  /* ---------- 연표 ---------- */
  timeline: [
    { "date": "1592-05-07", "label": "5월 7일 · 옥포해전", "eventId": "okpo", "tag": "verified" },
    { "date": "1592-05-07", "label": "5월 7일 · 합포해전(옥포와 같은 날)", "eventId": "happo", "tag": "verified" },
    { "date": "1592-05-08", "label": "5월 8일 · 적진포해전", "eventId": "jeokjinpo", "tag": "verified" },
    { "date": "1592-05-29", "label": "5월 29일 · 사천해전(거북선 첫 실전)", "eventId": "sacheon", "tag": "verified" },
    { "date": "1592-06-02", "label": "6월 2일 · 당포해전", "eventId": "dangpo", "tag": "verified" },
    { "date": "1592-06-05", "label": "6월 5일 · 당항포해전", "eventId": "danghangpo", "tag": "verified" },
    { "date": "1592-06-07", "label": "6월 7일 · 율포해전", "eventId": "yulpo", "tag": "verified" },
    { "date": "1592-07-05", "label": "7월 5일 · 한산도대첩 전 합동 훈련", "eventId": "hansan", "tag": "verified" },
    { "date": "1592-07-07", "label": "7월 7일 저녁 · 당포 도착", "eventId": "hansan", "tag": "verified" },
    { "date": "1592-07-08", "label": "7월 8일 · 한산섬 앞바다에서 일본 수군 확인 → 한산도대첩", "eventId": "hansan", "tag": "verified" },
    { "date": "1592-07-10", "label": "7월 · 안골포해전(한산도대첩 뒤)", "eventId": "angolpo", "tag": "verified" },
    { "date": "1592-09-01", "label": "9월 1일 · 부산포해전", "eventId": "busanpo", "tag": "verified" },
    { "date": "1594-03-05", "label": "1594년 3월 · 제2차 당항포해전", "eventId": "danghangpo2", "tag": "verified" },
    { "date": "1597-09-15", "label": "9월 15일 · 우수영으로 이동", "eventId": "myeongnyang", "tag": "verified" },
    { "date": "1597-09-16", "label": "9월 16일 · 명량대첩", "eventId": "myeongnyang", "tag": "verified" },
    { "date": "1598-11-18", "label": "11월 18일 밤 · 노량해전 시작(일본 500여 척 집결)", "eventId": "noryang", "tag": "verified" },
    { "date": "1598-11-19", "label": "11월 19일 · 이순신이 관음포 쪽으로 도주하는 일본 배를 쫓다 쓰러졌다고 기록", "eventId": "noryang", "tag": "need" }
  ],

  /* ---------- 준비 중인 후보 (검토 대기) ---------- */
  candidates: [
    
    
    
    
    
    
    
    
    
    { id: "c-ungpo", name: "웅포 일대 작전", typeLabel: "지휘한 작전(후보)", campaign: "c1593", date: "1593년 2월 10일~3월 6일(음력, S25)", place: "경남 창원 웅포", status: "need", basis: "광화문광장 해설(S25): 7차례 전투. 2월 10일 첫날은 난중일기 전사(S32)로 확인 — 일본 배가 나왔다 들어가기를 반복했고 밤에 소진포로 돌아왔다고 적힘" },
    { id: "c-chilcheonryang", name: "칠천량해전", typeLabel: "이해에 필요한 전투 (이순신의 참전 아님)", campaign: "c1597-07", date: "1597년 7월 15일 밤~16일 새벽(S17 보고 속 시각)", place: "경남 거제 일대(잠정)", status: "need", basis: "실록 보고(S17)와 명량 항목(S3). 복귀 배경으로만 연결" },
    { id: "c-beopajin", name: "벽파진 교전", typeLabel: "직접 참여(후보)", campaign: "c1597-09", date: "1597년 9월 7일(명량 아흐레 전, S22)", place: "전남 진도 벽파진 일대", status: "need", basis: "우리역사넷(S22): 일본 군선 12척이 접근해 추격했고 그날 밤 야습에 대비. 명량 항목(S3)과 연결해 전용 사건 화면은 아직 만들지 않음" },
    { id: "c-jeoriDo", name: "절이도해전", typeLabel: "직접 참여(후보)", campaign: "c1598", date: "1598년 음력 7월(19일: 서울시 해설 기준 · 24일: 전서의 보고·헌납 대목, 같은 하루로 합칠 근거 부족)", place: "전남 고흥 절이도 근처", status: "need", basis: "자료별로 다름 — 서울시 해설(S25): 일본 군선 6척 격파 / 전서 권9(S36): 절이도에서 온 보고, 송여종이 노획선 6척을 바침 / 수정실록 고금도 기사(S37): 50여 척 소각(절이도 지명 없음) / 선조실록 8월 13일(S38): 수급 70여 급, 지명·배 수 없음" },
    { id: "c-waegyo", name: "왜교 일대 수륙합동작전", typeLabel: "지휘한 작전(후보)", campaign: "c1598", date: "1598년 가을(수정실록 기사 머리의 11월 1일은 작전 시작일이 아님)", place: "전남 순천 왜교 일대", status: "need", basis: "수정실록(S35): 유정의 재공격과 이순신·진린의 바닷길 봉쇄. 구체적 날짜는 열람한 자료로 확인하지 못함" }
  ],
  campaigns: {
    "c1592-05": "1592년 5월 출전", "c1592-05-06": "1592년 5~6월 출전", "c1592-07": "1592년 7월 출전",
    "c1592-09": "1592년 9월 출전", "c1593": "1593년 작전(잠정)", "c1594-03": "1594년 3월 출전", "c1597-07": "1597년 7월(배경)",
    "c1597-09": "1597년 9월 명량 작전", "c1598": "1598년 작전(잠정)", "c1598-11": "1598년 11월 조·명 연합 작전"
  },
  typeLabels: { direct: "직접 참여", command: "지휘한 작전", context: "이해에 필요한 전투" },

  /* ---------- 추가 확인 목록 ---------- */
  todoChecks: [
    "음력·양력 환산 근거와 달력 기준 확인(원자료 표기 먼저)",
    "옥포 일본 쪽 지휘관(도도) 서술 교차 확인",
    "이영남: 율포만호(옥포)와 가리포첨사(노량)가 같은 인물인지",
    "명량 연도 표기(선조 30/31) 차이",
    "고니시의 뇌물 서술과 이순신의 마지막 말, 원사료 비교",
    "영등포는 옥포 항목(S1)에 나오는 지명이고 임진왜란 항목(S15) 표에는 별도 해전으로 없음 — 별도 사건으로 다룰지 확인",
    "사천·당항포·율포·부산포는 장계 전사로 날짜와 경과를 확인 — 장계 원본·간행본 대조와 지점별 척수는 확인 필요. 합포·적진포·안골포·당포는 전용 항목 대조 필요",
    "한산도: 항목 본문(7월 6~13일)과 표(7월 8일) 표기 차이, 수정실록 기사 머리(7월 1일)와 70여 척 서술, 참전 규모(55척 vs 90여 척)",
    "난중일기 3개 날짜(1593-2-10, 1594-6-2, 1597-4-1)는 공개 전사·국역 텍스트로만 확인 — 친필본·간행본 쪽 단위 대조 필요",
    "마다시의 전사 장소, 거북선 첫 사용 전투 서술이 항목마다 다름",
    "웅포 첫날은 난중일기 전사로 확인(‘再度誘引’의 주어는 번역 비교 필요). 절이도는 서울시 해설·전서 권9·수정실록·선조실록을 열어 비교했지만 날짜(19일/24일)와 숫자(6척 격파·6척 노획·50여 척 소각)가 자료마다 달라 하나로 정하지 않음 — 『군사』 78호 논문(제장명)은 열지 못함",
    "벽파진 9월 7일: 접근한 일본 군선 12척 vs 다른 해설의 50여 척·10여 척 서술 비교. 왜교 수륙합동작전은 열람한 자료 없음",
    "적진포 척수: 우리역사넷 13척, 옥포 항목 서술과 비교 필요",
    "지도에 쓸 검증된 지리 자료(해안선·좌표) 확보 — 확보 전까지는 개략도 사용",
    "삽화·아이콘·지도 디자인은 독자 제작. 외부 지도·사진·번역문은 이용 조건을 확인한 뒤에만 사용"
  ]
};
