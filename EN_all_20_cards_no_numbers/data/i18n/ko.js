/* =====================================================================
 *  한국어 (KO)  ·  기계 번역
 *  ---------------------------------------------------------------------
 *  • 비어 있거나 없는 항목은 영어(data/archive.js, data/i18n/en.js)로 표시됩니다.
 *  • 카드 노트(note)가 없으면 해당 카드의 번역 노트 영역은 자동으로 숨겨집니다.
 *  • 밴드명·앨범명·트랙명·인명·지명 등 고유명사는 원문 그대로 둡니다.
 *  • cards 키(s1c01 …)는 data/archive.js 의 카드 id 와 같습니다.
 *  • note 는 문단 배열입니다: note: ["첫 문단", "둘째 문단"]
 * ===================================================================== */
window.I18N = window.I18N || {};
window.I18N.ko = {
  name: "한국어",
  htmlLang: "ko",

  ui: {
    metaDescription:
      "팬이 만든 The Crown(스웨덴) 아카이브, 1990–2026: 히스토리, 밴드 비하인드, Seoul 공연 가이드를 카드 20장으로.",
    archive: "아카이브",
    skip: "아카이브로 건너뛰기",
    backToTop: "맨 위로",
    footerTop: "맨 위로 ↑",
    chaptersNav: "챕터",
    erasNav: "이 챕터의 카드",
    langLabel: "언어",
    scroll: "스크롤",
    cardsCount: "카드 {n}장",
    openInSpotify: "Spotify에서 열기",
    openOnSpotifyAria: "Spotify에서 {label} 열기 (새 탭)",
    listenOn: "{platform}에서 듣기",
    listenOnAria: "{platform}에서 플레이리스트 열기 (새 탭)",
    playerTitle: "{title} — Spotify 플레이어",
    playerPlaceholder: "Spotify 플레이리스트 플레이어",
    codeAlt: "{title} Spotify 코드",
    noteLabel: "번역 노트",
    noteMachine: "카드 내용 기계 번역 요약",
  },

  site: {
    title: "The Crown — 아카이브 1990–2026",
    kicker: "팬이 만든 20장의 카드 아카이브",
    intro:
      "Trollhättan의 Crown of Thorns에서 고별 투어 No Tomorrow의 마지막 공연까지. 스웨디시 데스/스래시 36년을 카드 한 장씩 따라갑니다.",
    disclaimer: "100% DIY, 오직 밴드를 위해 만들었습니다. 공식 홍보물이 아닙니다.",
    rights: "앨범 커버와 Spotify 코드의 권리는 각 소유자에게 있습니다.",
  },

  chapters: {
    chronicle: { label: "I · 히스토리", short: "히스토리", title: "히스토리" },
    behind: { label: "II · 밴드 비하인드", short: "비하인드", title: "밴드 비하인드", span: "에피소드 & 트리비아" },
    seoul: { label: "III · Seoul 공연 가이드", short: "Seoul", title: "Seoul 공연 가이드" },
  },

  cards: {
    s1c01: {
      note: [
        "1990년 스웨덴 Västra Götaland 주 Trollhättan에서 결성되었고, 원래 이름은 Crown of Thorns였습니다.",
        "데뷔 앨범 The Burning(1995)에는 초기 데모 곡(Forever Heaven Gone, Forget the Light)을 다시 녹음한 곡이 실려 있으며, 이어서 Eternal Death(1997)를 발표했습니다. 두 장의 앨범 이후 밴드는 이름을 The Crown으로 바꿨습니다.",
        "추천곡 — The Burning: Of Good and Evil / Forget the Light · Eternal Death: Angels Die / In Bitterness and Sorrow / The Serpent Garden",
      ],
    },
    s1c02: {
      title: "전성기",
      note: [
        "전성기의 밴드는 속도, 날것의 파워, 멈추지 않는 추진력을 전면에 내세웠습니다. Hell Is Here(1999), Deathrace King(2000), Crowned in Terror(2002) 세 장은 스웨디시 데스/스래시 역사에 확고한 자리를 차지했습니다.",
        "Deathrace King(2000)은 Decibel 명예의 전당에 올랐습니다(2023년 3월, 221호). 스탠더드 튜닝의 날카로운 공격에 펑키한 로큰롤 감성과 묵직한 톤이 결합된 걸작입니다. *게스트: Tomas Lindberg(At The Gates), Mika Luttinen(Impaled Nazarene)",
        "Crowned in Terror(2002)에서는 Tomas Lindberg가 보컬을 맡아 속도와 공격성, 맹렬한 보컬을 쏟아냈습니다.",
        "추천곡 — Hell Is Here: The Poison / At the End · Deathrace King: Deathexplosion / Blitzkrieg Witchcraft / Killing Star · Crowned in Terror: Crowned in Terror / Under the Whip",
      ],
    },
    s1c03: {
      note: [
        "Possessed 13(2003)은 밴드 결성 13년째에 발표된 13곡짜리 앨범입니다. 레이블의 요청으로 원년 보컬 Johan Lindstrand와 함께 Crowned in Terror를 다시 녹음한 Crowned Unholy도 발표했습니다.",
        "2004년 — 첫 번째 활동 중단. 3월, 투어 환경과 여러 사정을 이유로 해산을 발표했습니다. 하지만 이들의 음악 여정은 거기서 끝나지 않았습니다.",
        "추천곡 — Possessed 13: Face Of Destruction / Deep Hit Of Death",
      ],
    },
    s1c04: {
      title: "The Crown 재결성",
      note: [
        "밴드는 새 보컬 Jonas Stålhammar와 함께 돌아왔습니다. 2008년 Dobermann으로 시작해 2009년 12월 The Crown이 되었습니다.",
        "2010년 발표한 Doomsday King은 복귀작이었습니다. 그리고 2011년, 원년 보컬 Johan Lindstrand가 돌아옵니다.",
        "추천곡 — Doomsday King: Doomsday King / Angel of Death 1839",
      ],
    },
    s1c05: {
      note: [
        "2015년, Johan Lindstrand와 함께한 Death Is Not Dead는 밴드 결성 25주년을 기념해 발표된 앨범입니다.",
        "2018년 열 번째 앨범 Cobra Speed Venom은 스웨덴 데스 메탈 베테랑에게 새로운 활력을 불어넣었고, 2021년에는 Royal Destroyer를 발표했습니다. (사진: Party.San Metal Open Air 2019)",
        "추천곡 — Death Is Not Dead: Headhunter · Cobra Speed Venom: Iron Crown / Cobra Speed Venom · Royal Destroyer: Let the Hammering Begin! / Motordeath",
      ],
    },
    s1c06: {
      title: "Crown of Thorns · 작별",
      note: [
        "원점으로의 귀환, 그리고 피날레. 마지막 앨범 Crown of Thorns는 30년 여정을 모든 것이 시작된 곳으로 되돌려 놓습니다.",
        "트랙리스트는 한 사람의 비전이 아니라 멤버들의 합의와 솔직한 선택으로 정해졌고, 날것의 공격성과 과거와 현재를 잇는 멜로디 사이의 균형을 잡았습니다. 커버 아트는 90년대 초 제록스 인쇄물의 거칠고 강렬한 질감을 살려 고향 Trollhättan의 다리를 담았습니다.",
        "2026년 고별 투어로 마무리되는 이 앨범은 유산을 돌아보는 작품이 아니라, 밴드가 후회 없이 스스로의 방식으로 원을 닫는 작품입니다.",
        "“믿는 것에 충실하라 — 모든 것은 정직한 마음과 예술적 신념에서 나온다.” — Marko Tervonen",
        "2026 — No Tomorrow, 작별. 추천곡 — Crown of Thorns: Churchburner / Gone to Hell",
      ],
    },
    s1c07: {
      era: "추천곡",
      title: "추천 트랙",
      links: { "Recommended Tracks": "추천 트랙" },
      note: [
        "The Crown 디스코그래피 추천 트랙 (Eternal Death, Hell Is Here, The Burning, Deathrace King). Spotify 코드를 스캔하거나 눌러서 들을 수 있으며, YouTube와 Apple Music에서도 들을 수 있습니다.",
      ],
    },

    s2c01: {
      era: "밴드명",
      title: "버린 이름, 한 바퀴 돌아 제자리로",
      note: [
        "처음 Crown of Thorns로 결성된 밴드는 세 번째 앨범을 녹음하던 중 같은 이름의 미국 그룹이 이미 있다는 사실을 알게 되어 이름을 바꿔야 했습니다. 그래서 기존 로고에서 “of Thorns”만 잘라내 The Crown이 되었습니다. Marko는 이를 “쉬운 탈출구(easy way out)”였다고 회상합니다.",
        "돌이켜 보면 다소 아쉬운 결정이었습니다. 검색하면 밴드보다 Netflix 드라마나 영국 펍이 먼저 나오곤 하니까요. 그래도 이들은 웃으며 돌아보고, 끝까지 밴드를 놓치지 않은 팬들에게 고마워합니다.",
        "2024년, 마지막 앨범이 원래 이름인 Crown of Thorns라는 제목으로 발표되면서 밴드는 한 바퀴를 돌아 제자리로 왔습니다. 커버에는 고향 Trollhättan의 다리가 담겼습니다.",
        "Crown of Thorns 시절 라인업(The Burning, 1집) — 보컬 Johan Lindstrand · 리듬 기타 Marko Tervonen · 리드 기타 Marcus Sunesson · 베이스 Magnus Olsfelt · 드럼 Janne Saarenpää",
      ],
    },
    s2c02: {
      era: "활동 중단",
      title: "정점에서 내려놓다",
      note: [
        "밴드는 Hell Is Here(1999), Deathrace King(2000), Crowned in Terror(2002)로 정점에 올랐습니다. 1999년에는 Morbid Angel, Emperor와 유럽 투어를, 이어서 Cannibal Corpse, Nile, Krisiun과 북미 투어를 돌았습니다.",
        "하지만 2004년, 끊임없는 투어로 인한 경제적 부담과 가족에 대한 책임이 한계에 다다랐습니다. Marcus와 Johan은 해체를 주저했지만, 멤버들은 합의하에 활동을 멈췄고 모두 깊이 아쉬워했습니다.",
        "공백기 동안 Marcus는 Engel에서, Johan은 One Man Army and the Undead Quartet의 프런트맨으로 활동했습니다. 그리고 2009년, Magnus의 새 프로젝트 Dobermann으로 원년 멤버들이 다시 모이며 5년의 침묵 끝에 불씨가 되살아났습니다.",
        "★ 투어의 멈춤이 멤버들 사이의 유대의 끝은 아니었습니다.",
      ],
    },
    s2c03: {
      era: "라인업",
      title: "떠난 이, 돌아온 이, 합류한 이",
      note: [
        "재결성 후 기타리스트 Marcus와 드러머 Janne가 물러나고 Robin Sörqvist와 Henrik Axelsson이 들어왔습니다. 2022년에는 오랜 베이시스트이자 송라이터인 Magnus도 떠났습니다.",
        "Decibel 매거진의 Deathrace King 취재를 계기로 Marcus는 Marko와 다시 연락하게 되었고, 몇 년 만에 처음으로 함께 기타를 녹음했습니다. 그의 복귀는 자연스럽고 조용했습니다.",
        "2022년 Mikael과 Mattias가 합류하면서 타협 없는 새 동력이 생겼습니다. Marko가 제안한 데모 12곡 중 절반을 버리고 더 빠른 템포를 택했고, 새 곡들은 단 일주일 만에 완성되어 최신 앨범에 실렸습니다.",
        "그 케미스트리는 Tolkien의 The Silmarillion에 바탕을 둔 Mikael의 “God King” 가사와, Mattias가 직접 쓴 “I Hunt with the Devil”에서도 드러납니다.",
        "★ 떠나는 이를 붙잡지 않고, 돌아오는 이를 반기며, 새 멤버를 품습니다.",
      ],
    },
    s2c04: {
      era: "추모",
      note: [
        "Tomas Lindberg는 Crowned in Terror(2002)에서 보컬을 맡았습니다. Grotesque와 At the Gates 시절부터 그의 팬이었던 Marko는, 씬에서 그의 위상이 워낙 대단해 그가 궁전에 산다고 상상했었다며 농담처럼 회상합니다.",
        "Possessed 13 시절, Metal Blade는 복귀한 보컬 Johan Lindstrand와 앨범을 다시 만들자고 제안했고 이것이 Crowned Unholy로 이어졌습니다. Johan은 앨범은 있는 그대로 남아야 하며 다시 녹음할 필요가 없다고 굳게 믿었고, 솔직하게 이렇게 털어놓았습니다: “나는 검은 양(외톨이)이 된 기분이었다.”",
        "★ 음악보다 먼저, 서로에 대한 존중과 애정이 있습니다.",
      ],
    },
    s2c05: {
      era: "트리비아",
      title: "밴드 트리비아",
      note: [
        "뿌리와 형제애 — Crown of Thorns라는 이름은 베이시스트 Magnus의 아이디어였습니다. 밴드는 Trollhättan의 지역 청소년 센터(Fritidsgård) 연습실에서 실력을 쌓았고, Marko와 Janne는 교회 견진 성사 수업에서 헤비메탈이라는 공통 관심사로 처음 친해졌습니다.",
        "맥주 캔이 가져온 계약 — 프랑스의 한 페스티벌에서 “Blackheart”를 연주하던 중 Johan이 손에 든 맥주를 관객석으로 걷어찼는데, 하필 Metal Blade Records 관계자의 머리에 맞았습니다. 그런데 그는 맹렬한 공연에 감명받았고, 투어 직후 레이블과 계약이 성사되었습니다.",
        "Kerry King과의 만남 — 2000년 첫 미국 투어 공연에 Slayer의 Kerry King이 찾아왔습니다. 밴드가 음반을 건네자 그는 늘 갖고 싶었던 음반이라며 따뜻하게 고마워했습니다.",
        "진짜 취향과 핑크 기타 — 90년대 초 Marcus는 동네 레코드 가게에서 전단을 보고 찾아왔습니다. 그는 Lucky Luke 스티커가 붙은 핑크 기타를 꺼냈고, Deicide와 함께 Mr. Big과 Poison을 좋아한다는 걸 숨기지 않았습니다. Marko는 그 진짜 취향이 멋있다고 생각했습니다.",
        "장르를 잇는 다리 — 하드코어/펑크 씬 출신인 Mattias는 The Crown에서 처음으로 메탈 곡을 썼습니다. 그 답례로 Marko는 Mattias의 밴드 Deny의 호평받은 앨범 Wildfire를 믹싱하고 프로듀싱했습니다.",
      ],
    },
    s2c06: {
      title: "처음이자 마지막 챕터",
      note: [
        "Johan Lindstrand는 아직 가 보지 못한 곳으로 호주와, 어쩌면 한국을 꼽은 적이 있습니다. 한국 무대를 뒤흔드는 익스트림 메탈 밴드들의 영상을 보며 그는 이렇게 말했습니다: “정말 멋졌을 텐데.”",
        "한국에 대한 그 호기심은 이번 고별 투어의 더 큰 흐름의 일부였습니다. 밴드는 익숙한 무대를 반복하기보다 아직 가 보지 못한 곳과 경험을 찾아다녔습니다.",
        "2026년 10월 24일, 그 꿈이 현실이 되었습니다. The Crown은 Seoul 무대에 올라 한국에서의 처음이자 마지막 공연을 펼쳤습니다.",
        "36년 전 Trollhättan의 10대 메탈헤드 몇 명이 Hymen Magazine에 데모 리뷰가 실리기를 바라며 시작된 이야기는, 이제 지구 반대편에서 마침표를 찍습니다.",
        "현재 라인업(Crown of Thorns 녹음 라인업) — 보컬 Johan Lindstrand · 리듬 기타 Marko Tervonen · 리드 기타 Marcus Sunesson · 베이스 Mattias Rasmussen · 드럼 Mikael Noren",
      ],
    },

    s3c01: {
      era: "고별 투어",
      note: [
        "THE CROWN · ANTANIA · SPIT ON MY TOMB — 2026. 10. 24 (토) · Gamma Hall · Seoul",
        "마지막 챕터: No Tomorrow — Farewell Tour 2026. 2025년 12월 1일, 스웨덴 데스 메탈의 아이콘 The Crown은 해체를 발표하고 막을 내리기 전 마지막 월드 투어에 나섰습니다.",
        "유럽, Maryland Deathfest(미국), 여름 야외 페스티벌을 거친 고별 투어는 10월 아시아로 향했습니다: Tokyo, Nagoya, Osaka, 그리고 마지막으로 10월 24일 Seoul.",
        "남은 일정(2026년 11월 2일 기준)은 11월 스웨덴 각지와 12월 Eindhoven Metal Meeting 2026을 거쳐, 12월 19일(토) Gothenburg Monument 031의 마지막 공연으로 끝납니다.",
      ],
    },
    s3c02: {
      era: "셋리스트",
      title: "Seoul 셋리스트 미리보기",
      links: { "Predicted Setlist": "예상 셋리스트" },
      note: [
        "피트에서 기대했던 것: Seoul 셋리스트 미리보기.",
        "최근 셋리스트 — Killing Star (Superbia Luxuria XXX) · Deathexplosion · Under the Whip · Churchburner · At the End · Neverending Dream · Total Satan · Zombiefied! · Blitzkrieg Witchcraft",
        "가장 많이 연주된 곡(setlist.fm 기준) — Deathexplosion 44회 · Total Satan 42회 · Blitzkrieg Witchcraft 34회 · Crowned in Terror 34회 · Face of Destruction / Deep Hit of Death 29회",
        "*공연 전 라이브 통계를 바탕으로 예측한 것으로, 실제 셋리스트는 달랐을 수 있습니다. 카드의 Spotify 코드는 예상 셋리스트 플레이리스트로 연결됩니다.",
      ],
    },
    s3c03: {
      note: [
        "Antania: 캘리포니아 출신의 아방가르드 인더스트리얼 블랙 메탈. Doc Luna와 Kali Mortem이 결성한 Antania는 아방가르드 블랙 메탈과 실험적인 인더스트리얼 일렉트로닉을 숨 막히게 뒤섞습니다.",
        "싱글 “33”에서는 기타 대신 신시사이저가 전면에 나섭니다. 일그러지고 짓누르는 저음과 집요한 기계적 리듬은 Dødheimsgard, Mysticum, Thorns, Skinny Puppy, Ministry 같은 거장들을 떠올리게 합니다.",
        "가사는 실제 범죄, 심리 호러, 날것의 인간 폭력을 정면으로 다룹니다. 10월 16일 The Unholy 33을 발표한 뒤, 이 듀오는 UAE, 일본, 한국에서 The Crown과 함께했습니다.",
      ],
    },
    s3c04: {
      title: "Antania: 필청 앨범",
      note: [
        "The God Complex (2024) — 타이틀곡부터 황량하고 가차 없는 인더스트리얼 분위기를 깔아 줍니다. “Angels and Demons III”부터 “D3D Solz”까지 이어지는 흐름은 꼭 들어 보세요. 대표곡: D3D Solz / Angels and Demons III / The God Complex",
        "The Unholy 33 (2026) — Seoul 공연 직전에 발표되었습니다. 강렬한 리드 싱글 “33”으로 시작해 보세요. 대표곡: 33",
      ],
    },
    s3c05: {
      note: [
        "Spit On My Tomb: Seoul의 타협 없는 데스/스래시. 2016년 8월 결성된 Spit On My Tomb은 Seoul 익스트림 메탈 언더그라운드의 강자로, 날카로운 스래시와 브루털 데스 메탈을 섞은 폭풍 같은 사운드를 들려줍니다.",
        "2020년 EP와 2021년 데뷔 LP Necrosis 이후, 강렬한 싱글들(The Extinction of Existence, Be Dyed Black, Cacophony of Chaos)을 거쳐 2025년 호평받은 2집 Symbiosis of Mutated Transfiguration을 발표했습니다.",
        "현재 라인업은 Cho Guk(베이스/보컬)과 Kim Jun-seong(기타)이며, New Modern Authentic 소속입니다.",
      ],
    },
    s3c06: {
      title: "Spit On My Tomb: 필청 앨범",
      note: [
        "Necrosis (2021) — 맹렬한 정규 데뷔작. YouTube에 있는 “God's Lesson”의 섬뜩한 뮤직비디오도 놓치지 마세요. 대표곡: God's Lesson / Human Hatred / Winter Is Coming",
        "Symbiosis of Mutated Transfiguration (2025) — 데뷔작보다 더 무겁고 가혹해진 2집. 폭발적인 싱글 “Cacophony of Chaos”로 시작해 보세요. 대표곡: Cacophony of Chaos / Born to Decay / Human Plague",
      ],
    },
    s3c07: {
      era: "플레이리스트",
      title: "피트 워밍업 플레이리스트",
    },
  },

  finale: {
    title: "피트 워밍업 플레이리스트",
    note: "귀를 예열하고, 피트에서 만났다.",
  },
};
