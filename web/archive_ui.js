/* ==========================================================================
   Errata for a Living Man — Fullscreen Scrollytelling Engine (archive_ui.js)
   Inspired by NYT Snow Fall, The Pudding, & SBS The Boat (NMWP Grand Prize):
     - 100vw x 100vh edge-to-edge sticky WebGL2 pixelcore Montreal backdrop
     - Continuous scroll-driven horizontal camera tracking across 4 Montreal zones
     - 4 Full-Screen Act Interstitials + 22 alternating Left/Right frosted cards
     - Direct click-through onto every pixel prop + world-anchored callout bubbles
     - Complete bilingual literary mode (EN / natural literary KR)
     - Full 4-Document Archive & 50/50 Compare + W3C XML 1.0 SVG Slip
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.ARCHIVE_DATA;
  const AUDIO = window.ArchiveAudio || {
    setEnabled() {}, isEnabled() { return false; }, stopAll() {},
    playSealTear() {}, playPaperTurn() {}, playRelayTick() {},
    playStampThud() {}, playBulkheadOpen() {}, playPencilScratch() {}, playErrorTap() {},
  };

  const STORAGE_KEY = "errata_living_man_scrolly_v11";
  const VALID_DOCS = ["book", "doc1", "doc2", "doc3", "doc4"];
  const VALID_ALIBIS = ["A", "B", "C"];
  const VALID_PINS = Object.keys(DATA.pins);
  const VALID_ENDINGS = Object.keys(DATA.endings);
  const SPLIT_BREAKPOINT = 1180;
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const smoothstep = (t) => { const c = Math.max(0, Math.min(1, t)); return c * c * (3 - 2 * c); };

  /* ------------------------------------------------------------------------
     4 CINEMATIC ACT INTERSTITIALS (Continuous Horizontal Pan Thresholds!)
     ------------------------------------------------------------------------ */
  const ACTS = [
    {
      index: 0, beforeBeat: 0, camFrom: 0, camTo: 0,
      kickerEn: "ACT I · ZONE I · SAINT-LAURENT INSTITUTE (4F)",
      kickerKr: "제1막 · 생로랑 응용통계연구소 4층",
      titleEn: "The Thing for the Hot",
      titleKr: "그거. 뜨거운 거.",
      subEn: "December 2, 2026 · Snow clicks against the north glass of Isaac Sohn's overheated office.",
      subKr: "2026년 12월 2일 · 후끈한 아이작 손의 4층 연구실, 북쪽 유리창에 눈발이 부딪힌다.",
    },
    {
      index: 1, beforeBeat: 6, camFrom: 80, camTo: 600,
      kickerEn: "ACT II · ZONE II · RUE SAINT-LAURENT (−9°C)",
      kickerKr: "제2막 · 영하 9도의 생로랑 거리",
      titleEn: "Out in the Salted Slush",
      titleKr: "소금기 어린 눈길 위로",
      subEn: "Outside the glass exit, Jean-Talon's awning, Pharmacie Saint-Laurent, and the public K-0.9999 street kiosk.",
      subKr: "유리 출구 너머 장탈롱 시장의 줄무늬 천막과 생로랑 약국, 그리고 꺼지지 않은 K-0.9999 거리 단말기.",
    },
    {
      index: 2, beforeBeat: 10, camFrom: 960, camTo: 1240,
      kickerEn: "ACT III · ZONE III · RÉSIDENCE SAINT-VIATEUR",
      kickerKr: "제3막 · 생비아퇴르 요양원",
      titleEn: "Three Straight Lines in the Winter",
      titleKr: "겨울을 지나 세 갈래로",
      subEn: "Dr. Mina Seo's Draft 7 audit, Director Sylvie Tremblay by the snowy courtyard glass, and the 02:51 log.",
      subKr: "미나 서 박사의 감사 보고서 7차 초고, 눈 내리는 안뜰 창가의 트랑블레 원장, 그리고 새벽 2시 51분의 기록.",
    },
    {
      index: 3, beforeBeat: 16, camFrom: 1440, camTo: 1920,
      kickerEn: "ACT IV · ZONE IV · ROOM 4E & MONTREAL DUPLEX PORCH",
      kickerKr: "제4막 · 4E호와 눈 쌓인 듀플렉스 현관",
      titleEn: "Definitions Without Headwords",
      titleKr: "표제어 없는 뜻풀이",
      subEn: "Pale Montreal winter dawn. Two unmatched notebooks on the sill, and a warm kitchen window past the screen door.",
      subKr: "창백한 몬트리올의 겨울 새벽. 창턱 위 짝 없는 노트 두 권, 방충문 너머 불 켜진 부엌 창문.",
    },
  ];

  /* ------------------------------------------------------------------------
     22 SCROLL-COUPLED BEATS (Card alignment leaves the exact pixel prop open!)
     ------------------------------------------------------------------------ */
  const BEATS = [
    // ---- ACT I · ZONE I: 4F SLIAS OFFICE ----
    {
      id: 0, act: "ACT I", doc: "doc1", camX: 0, align: "right", nearGap: 165, x: 74, pose: "idle", facing: -1,
      spotlight: "r1-door",
      locEn: "4F SLIAS Office · Doorway", locKr: "SLIAS 4층 연구실 · 문턱",
      voiceEn: "DESMOND ACHTERBERG · HELD NOTICE", voiceKr: "데스몬드 아흐터베르크 · 보류된 부고 초고",
      cue: { x: 52, y: 150, speakerEn: "WOMAN IN GREY COAT", speakerKr: "회색 코트의 여자", textEn: "“The thing. For the hot.”", textKr: "“그거. 뜨거운 거.”", propId: "r1-door" },
    },
    {
      id: 1, act: "ACT I", doc: "doc1", camX: 0, align: "right", nearGap: 96, x: 252, pose: "inspect", facing: 1,
      spotlight: "r1-kettle", gateProp: "r1-kettle",
      gateCheck: (st) => st.doneGates.includes("kettle"),
      gatePromptEn: "Click the steaming kettle beside this card (or tap below)",
      gatePromptKr: "바로 옆 끓는 주전자를 클릭해 보세요 (또는 아래 버튼)",
      gateBtnEn: "Inspect Kettle & Two Mugs", gateBtnKr: "주전자와 머그컵 2개 살피기",
      locEn: "4F SLIAS Office · Tea Console", locKr: "SLIAS 4층 연구실 · 찻상과 주전자",
      voiceEn: "DESMOND ACHTERBERG · HELD NOTICE", voiceKr: "데스몬드 아흐터베르크 · 보류된 부고 초고",
      cue: { x: 266, y: 222, speakerEn: "CLICK IN SCENE · KETTLE", speakerKr: "화면 클릭 · 주전자", textEn: "Two mugs — one white, one cracked blue", textKr: "짝 다른 머그컵 둘 — 흰 컵과 금 간 파란 컵", propId: "r1-kettle" },
    },
    {
      id: 2, act: "ACT I", doc: "doc1", camX: 0, align: "right", nearGap: 110, x: 214, pose: "read", facing: -1,
      spotlight: "r1-books",
      locEn: "4F SLIAS Office · Desk & Shelves", locKr: "SLIAS 4층 연구실 · 책상과 41년 서가",
      voiceEn: "OCTOBER 2024 PROFILE · RECALLED", voiceKr: "2024년 10월 프로필 기록",
      cue: { x: 152, y: 122, speakerEn: "2016 MONOGRAPH", speakerKr: "2016년 저서 첫 페이지", textEn: "“The exception is the error.”", textKr: "“예외가 곧 오류다.”", propId: "r1-books" },
    },
    {
      id: 3, act: "ACT I", doc: "doc1", camX: 0, align: "left", nearGap: 98, x: 426, pose: "inspect", facing: 1,
      spotlight: "r1-drawer", gateProp: "r1-drawer",
      gateCheck: (st) => st.doneGates.includes("drawer"),
      gatePromptEn: "Click the ajar upper desk drawer right beside this card (or flip Card #01)",
      gatePromptKr: "바로 오른쪽 열린 서랍을 클릭하거나 카드 #01을 뒤집어 보세요",
      gateBtnEn: "Open Upper Drawer & X-Ray", gateBtnKr: "상단 서랍 열기 & X-Ray 켜기",
      locEn: "4F SLIAS Office · Upper Drawer", locKr: "SLIAS 4층 연구실 · 상단 서랍",
      voiceEn: "ARCHIVAL ARTIFACT · CARD #01", voiceKr: "서랍 속 유물 · 색인 카드 #01",
      cue: { x: 430, y: 240, speakerEn: "CLICK IN SCENE · DRAWER", speakerKr: "화면 클릭 · 상단 서랍", textEn: "4.85 b/tok · Unlined cotton cards", textKr: "4.85 b/tok · 고무줄 묶인 무지 면지 카드", propId: "r1-drawer" },
    },
    {
      id: 4, act: "ACT I", doc: "doc1", camX: 80, align: "left", nearGap: 108, x: 562, pose: "lookup", facing: 1,
      spotlight: "r1-zurich",
      locEn: "Saint-Laurent Subway Stairs · Dec 1", locKr: "생로랑 지하철 계단 앞 · 12월 1일",
      voiceEn: "DR. LAURENT DESCHAMPS · IN THE SLEET", voiceKr: "로랑 데샹 박사 · 진눈깨비 속 증언",
      cue: { x: 580, y: 128, speakerEn: "DR. DESCHAMPS", speakerKr: "데샹 박사", textEn: "“Zurich? He never got on the plane.”", textKr: "“취리히? 비행기조차 타지 않았어.”", propId: "r1-zurich" },
    },
    {
      id: 5, act: "ACT I", doc: "doc1", camX: 80, align: "left", nearGap: 108, x: 598, pose: "idle", facing: 1,
      spotlight: "r1-zurich",
      locEn: "SLIAS Glass Exit · Night Snow", locKr: "SLIAS 유리 출구 · 영하 9°C 밤눈",
      voiceEn: "DESMOND ACHTERBERG · CLOSING NOTE", voiceKr: "데스몬드 아흐터베르크 · 취재 마감",
      cue: { x: 594, y: 214, speakerEn: "OUTSIDE · −9°C", speakerKr: "건물 밖 · 영하 9°C", textEn: "Scroll down to step onto Rue Saint-Laurent", textKr: "스크롤해 영하 9°C 생로랑 거리로 나가기", propId: null },
    },

    // ---- ACT II · ZONE II: RUE SAINT-LAURENT −9°C OPEN STREET ----
    {
      id: 6, act: "ACT II", doc: "doc2", camX: 600, align: "right", nearGap: 135, x: 742, pose: "lookup", facing: 1,
      spotlight: "r2-market",
      locEn: "Rue Saint-Laurent · Jean-Talon Stall", locKr: "생로랑 거리 · 장탈롱 시장 가판대",
      voiceEn: "OUTDOORS · JEAN-TALON MARKET (−9°C)", voiceKr: "야외 현장 · 장탈롱 시장 천막 아래 (−9°C)",
      cue: { x: 756, y: 186, speakerEn: "MARKET VENDOR", speakerKr: "시장 상인", textEn: "“Four pounds, Monsieur? The soft ones?”", textKr: "“무른 배로 4파운드요? 봉투가 찢어질 텐데.”", propId: "r2-market" },
    },
    {
      id: 7, act: "ACT II", doc: "doc2", camX: 740, align: "right", nearGap: 112, x: 906, pose: "inspect", facing: 1,
      spotlight: "r2-pharmacy",
      locEn: "Pharmacie Saint-Laurent · Neon Cross", locKr: "생로랑 약국 · 초록 네온 십자가",
      voiceEn: "DISPENSING LOG · DEC 9 CHECK", voiceKr: "약국 조제 기록 · 12월 9일 조회",
      cue: { x: 960, y: 142, speakerEn: "PHARMACIE SAINT-LAURENT", speakerKr: "생로랑 약국", textEn: "H. SOHN · Dec 1 · NOT COLLECTED", textKr: "H. SOHN · 12월 1일 처방 · 미수령", propId: "r2-pharmacy" },
    },
    {
      id: 8, act: "ACT II", doc: "doc2", camX: 820, align: "right", nearGap: 122, x: 1038, pose: "inspect", facing: 1,
      spotlight: "r2-depot", gateProp: "r2-depot",
      gateCheck: (st) => st.filedPins.includes("PIN-01"),
      locEn: "Bus Shelter · K-0.9999 Street Feed", locKr: "버스 정류장 · K-0.9999 3중 분기",
      voiceEn: "DOCUMENT II · ADAPTER v4.2 (UNSIGNED)", voiceKr: "문서 II · K-0.9999 미서명 어댑터 v4.2",
      cue: { x: 1044, y: 158, speakerEn: "CLICK IN SCENE · BUS DEPOT", speakerKr: "화면 클릭 · 버스 정류장 전광판", textEn: "Three accounts of November 16", textKr: "11월 16일에 대한 서로 다른 세 가지 대답", propId: "r2-depot" },
    },
    {
      id: 9, act: "ACT II", doc: "doc2", camX: 960, align: "right", nearGap: 115, x: 1178, pose: "inspect", facing: 1,
      spotlight: "r2-console", gateProp: "r2-console",
      gateCheck: (st) => st.filedPins.includes("PIN-02"),
      locEn: "SLIAS Public Kiosk · Probability Lens", locKr: "SLIAS 거리 단말기 · 확률 렌즈",
      voiceEn: "DOCUMENT II · NEXT-TOKEN DISTRIBUTION", voiceKr: "문서 II · 억눌린 다음 토큰 확률 분포",
      cue: { x: 1184, y: 156, speakerEn: "CLICK IN SCENE · STREET KIOSK", speakerKr: "화면 클릭 · 거리 단말기", textEn: "As [I · 0.9977] once said…", textKr: "“As [I · 0.9977] once said…”", propId: "r2-console" },
    },

    // ---- ACT III · ZONE III: RÉSIDENCE SAINT-VIATEUR ----
    {
      id: 10, act: "ACT III", doc: "doc3", camX: 1240, align: "right", nearGap: 135, x: 1356, pose: "idle", facing: 1,
      spotlight: "r3-audit", gateProp: "r3-audit",
      gateCheck: (st) => st.filedPins.includes("PIN-03"),
      locEn: "Résidence Saint-Viateur · Mina's Table", locKr: "생비아퇴르 요양원 · 미나 서의 테이블",
      voiceEn: "DR. MINA SEO · AUDIT 19-B (DRAFT 7)", voiceKr: "미나 서 박사 · 감사 보고서 19-B (7차 초고)",
      cue: { x: 1404, y: 220, speakerEn: "DR. MINA SEO", speakerKr: "미나 서 박사", textEn: "“The model is not malfunctioning.”", textKr: "“모델은 고장 난 게 아닙니다.”", propId: "r3-audit" },
    },
    {
      id: 11, act: "ACT III", doc: "doc3", camX: 1280, align: "right", nearGap: 125, x: 1468, pose: "idle", facing: 1,
      spotlight: "r3-director",
      locEn: "Courtyard Corridor · Dec 6 (1/2)", locKr: "안뜰 유리창 앞 · 12월 6일 면담 (1/2)",
      voiceEn: "LIVE CORRIDOR EXCHANGE · MINA & TREMBLAY", voiceKr: "복도 현장 대면 · 미나 서 × 트랑블레 원장",
      cue: { x: 1404, y: 220, speakerEn: "DR. MINA SEO", speakerKr: "미나 서 박사", textEn: "“She missed one noun — kettle.”", textKr: "“명사 하나 — 주전자를 놓쳤을 뿐입니다.”", propId: "r3-audit" },
    },
    {
      id: 12, act: "ACT III", doc: "doc3", camX: 1280, align: "right", nearGap: 125, x: 1492, pose: "lookup", facing: 1,
      spotlight: "r3-director",
      locEn: "Courtyard Corridor · Dec 6 (2/2)", locKr: "안뜰 유리창 앞 · 12월 6일 면담 (2/2)",
      voiceEn: "DIRECTOR SYLVIE TREMBLAY · RÉSIDENCE SAINT-VIATEUR", voiceKr: "실비 트랑블레 원장 · 생비아퇴르 요양원",
      cue: { x: 1528, y: 224, speakerEn: "DIR. TREMBLAY", speakerKr: "트랑블레 원장", textEn: "“You work with numbers. I work with winter.”", textKr: "“박사님은 숫자를 보시지만, 저는 겨울을 봅니다.”", propId: "r3-director" },
    },
    {
      id: 13, act: "ACT III", doc: "doc3", camX: 1360, align: "left", nearGap: 108, x: 1716, pose: "lookup", facing: 1,
      spotlight: "r3-scope",
      locEn: "Corridor Wall · 160-Particle Scope", locKr: "복도 우측 벽면 · 160입자 스코프",
      voiceEn: "DOCUMENT III · SECTION 2", voiceKr: "문서 III · 2절 (안개 vs 세 갈래 길)",
      cue: { x: 1789, y: 126, speakerEn: "WALL SCOPE · CLICK TO CYCLE", speakerKr: "벽면 스코프 · 클릭해 전환", textEn: "Ignorance scatters. This has three straight lines.", textKr: "모르면 흩어집니다. 이건 정확히 세 갈래예요.", propId: "r3-scope" },
    },
    {
      id: 14, act: "ACT III", doc: "doc3", camX: 1380, align: "left", nearGap: 108, x: 1746, pose: "read", facing: 1,
      spotlight: "r3-cabinet",
      locEn: "Records Cabinet · 13-Token Gap", locKr: "기록 캐비닛 · 11월 16일 밤의 13토큰",
      voiceEn: "EXHIBITS A & B · cl100k_base AUDIT", voiceKr: "증빙 A & B · cl100k_base 13토큰 대조",
      cue: { x: 1790, y: 178, speakerEn: "OFFBOARD · 00:08:11", speakerKr: "자동 퇴사 · 00:08:11", textEn: "2,118 tokens vs. 2,131 · crontab purged", textKr: "2,118 vs 2,131 토큰 · 크론탭 자동 삭제", propId: "r3-cabinet" },
    },
    {
      id: 15, act: "ACT III", doc: "doc3", camX: 1440, align: "left", nearGap: 112, x: 1812, pose: "inspect", facing: 1,
      spotlight: "r4-seal", gateProp: "r3-cabinet",
      gateCheck: (st) => st.filedPins.includes("PIN-04") || st.overrideUnlocked,
      locEn: "Visitor Ledger & East-Wing Door", locKr: "방문자 장부 & 4E호 자석 보안 문",
      voiceEn: "EXHIBITS C, D & G · THE 02:51 SESSION", voiceKr: "증빙 C, D, G · 새벽 02:51의 기록",
      cue: { x: 1894, y: 132, speakerEn: "MAGNETIC DOOR · 4E", speakerKr: "4E호 보안 문", textEn: "4 / 5 errata releases the east-wing latch", textKr: "정오표 4건 제출 시 4E호 잠금 해제", propId: "r4-seal" },
    },

    // ---- ACT IV · ZONE IV: ROOM 4E & SNOWY MONTREAL DUPLEX PORCH ----
    {
      id: 16, act: "ACT IV", doc: "doc4", camX: 1920, align: "right", nearGap: 135, x: 1998, pose: "read", facing: 1,
      spotlight: "r4-board",
      locEn: "Room 4E · Corkboard (Morning)", locKr: "4E호 · 코르크 보드 (겨울 아침)",
      voiceEn: "ISAAC SOHN · BEDSIDE ERRATA SHEETS 2, 4, 6", voiceKr: "아이작 손 · 침대 옆 2B 연필 정오표",
      cue: { x: 2012, y: 130, speakerEn: "CORKBOARD · ROOM 4E", speakerKr: "4E호 코르크 보드", textEn: "2004 dictionary slips beside pencil cards", textKr: "2004년 사전 정오표 옆 아이작의 연필 카드", propId: "r4-board" },
    },
    {
      id: 17, act: "ACT IV", doc: "doc4", camX: 1920, align: "right", nearGap: 108, x: 2142, pose: "read", facing: 1,
      spotlight: "r4-sill",
      locEn: "Room 4E · Sunlit Sill & Orange Chair", locKr: "4E호 · 창턱과 주황색 플라스틱 의자",
      voiceEn: "ISAAC'S NAVY NOTEBOOK · SHEETS 5–9", voiceKr: "아이작의 남색 노트 · 16일 밤의 기록",
      cue: { x: 2224, y: 224, speakerEn: "ROOM 4E · SIXTEEN NIGHTS", speakerKr: "4E호 · 열여섯 번의 밤", textEn: "“Tell him I still know what insufferable means.”", textKr: "“나 아직 ‘가관이다’라는 말 뜻은 안다고 전해.”", propId: "r4-sill" },
    },
    {
      id: 18, act: "ACT IV", doc: "doc4", camX: 1920, align: "right", nearGap: 108, x: 2178, pose: "inspect", facing: 1,
      spotlight: "r4-sill", gateProp: "r4-sill",
      gateCheck: (st) => st.filedPins.includes("PIN-05") || st.overrideUnlocked,
      locEn: "Room 4E · Sheet 8 & SB-2023-0417", locKr: "4E호 · 시트 8과 2023년 음성 동의서",
      voiceEn: "SHEET 8 · THE UNWRITTEN ERRATUM", voiceKr: "시트 8 · 차마 고치지 못한 한 줄",
      cue: { x: 2158, y: 194, speakerEn: "TWO NOTEBOOKS · 6 PENCILS", speakerKr: "짝 없는 노트 두 권 · 연필 여섯 자루", textEn: "Signed April 17, 2023 — with assistance", textKr: "2023년 4월 17일 · 보조 서명", propId: "r4-sill" },
    },
    {
      id: 19, act: "ACT IV", doc: "doc4", camX: 1920, align: "right", nearGap: 108, x: 2216, pose: "read", facing: -1,
      spotlight: "r4-sill",
      locEn: "Room 4E · Hana's Sage Notebook", locKr: "4E호 · 하나의 쑥색 노트",
      voiceEn: "HANA SOHN · UNCONTESTED HAND", voiceKr: "하나 손 · 자기 손으로 쓴 기록",
      cue: { x: 2122, y: 196, speakerEn: "HANA'S SAGE NOTEBOOK", speakerKr: "하나의 쑥색 노트", textEn: "“Bring the grey coat. Don't ask me twice.”", textKr: "“회색 코트 챙겨. 두 번 묻지 말고.”", propId: "r4-sill" },
    },
    {
      id: 20, act: "ACT IV", doc: "doc4", camX: 1920, align: "left", nearGap: 108, x: 2354, pose: "inspect", facing: 1,
      spotlight: "r4-sheet10", gateProp: "r4-sheet10",
      gateCheck: (st) => st.strikeCompleted || st.overrideUnlocked,
      gatePromptEn: "Drag horizontally across “not” on Sheet 10 (or click the porch table)",
      gatePromptKr: "시트 10의 “not” 위를 드래그하거나 오른쪽 현관 탁자를 클릭하세요",
      gateBtnEn: "Trace Strike on Sheet 10", gateBtnKr: "시트 10 취소선 그어보기",
      locEn: "Snowy Duplex Porch · Sheet 10", locKr: "눈 쌓인 듀플렉스 현관 · 시트 10",
      voiceEn: "SHEET 10 OF 10 · 2B GRAPHITE", voiceKr: "시트 10 / 10 · 2B 연필 원고",
      cue: { x: 2366, y: 222, speakerEn: "CLICK OR DRAG · SHEET 10", speakerKr: "현관 탁자 · 시트 10", textEn: "She can [not] choose.", textKr: "She can [not] choose.", propId: "r4-sheet10" },
    },
    {
      id: 21, act: "ACT IV", doc: "doc4", camX: 1920, align: "center", x: 2480, pose: "idle", facing: 1,
      spotlight: "r4-sign",
      locEn: "Porch Steps · Case 19-B Countersignature", locKr: "눈 쌓인 현관 계단 · 최종 확인 서명",
      voiceEn: "SLIAS OFFICE OF COMPLIANCE · FINAL RULING", voiceKr: "SLIAS 감사실 · 최종 처분 및 확인 서명",
      cue: { x: 2496, y: 204, speakerEn: "CASE 19-B · SECOND SIGNATURE", speakerKr: "사건 19-B · 최종 서명 대기", textEn: "Awaiting Reviewer SLIAS-REV-02", textKr: "검토자 SLIAS-REV-02 결정 대기", propId: "r4-sign" },
    },
  ];

  const defaultState = () => ({
    coverDismissed: false,
    beatIndex: 0,
    maxBeatReached: 0,
    lang: "en",
    activeDoc: "book",
    splitDesk: false,
    secondaryDoc: "doc2",
    bookUnabridged: false,
    bookScale: 1.0,
    theme: "paper",
    soundOn: false,
    heatMapOn: false,
    trackChangesOn: true,
    sheet10OcrOn: false,
    activeEntropyKey: "fork",
    entropyFloatZoom: false,
    activeOcrToken: "tok3",
    activeAlibi: null,
    seenAlibis: [],
    alibiDrawCount: 0,
    lastDrawRepeated: false,
    lensChoices: {
      "L2-01": "influenza",
      "L2-02": "I",
      "L2-03": "ambiguity",
      "L2-04": "Montreal",
      "L2-05": "confirmation",
    },
    filedPins: [],
    doneGates: [],
    touchedProps: [],
    lensProbes: [],
    strikeCompleted: false,
    overrideUnlocked: false,
    disposition: null,
  });

  function loadState() {
    const base = defaultState();
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const p = JSON.parse(raw);
      if (!p || typeof p !== "object") return base;
      const out = defaultState();
      out.coverDismissed = Boolean(p.coverDismissed);
      if (Number.isInteger(p.beatIndex) && p.beatIndex >= 0 && p.beatIndex < BEATS.length) out.beatIndex = p.beatIndex;
      if (Number.isInteger(p.maxBeatReached) && p.maxBeatReached >= 0 && p.maxBeatReached < BEATS.length) out.maxBeatReached = Math.max(out.beatIndex, p.maxBeatReached);
      if (p.lang === "en" || p.lang === "kr") out.lang = p.lang;
      if (VALID_DOCS.includes(p.activeDoc)) out.activeDoc = p.activeDoc;
      out.splitDesk = Boolean(p.splitDesk);
      if (VALID_DOCS.includes(p.secondaryDoc) && p.secondaryDoc !== "book") out.secondaryDoc = p.secondaryDoc;
      out.bookUnabridged = Boolean(p.bookUnabridged);
      if (typeof p.bookScale === "number" && p.bookScale >= 0.84 && p.bookScale <= 1.32) out.bookScale = p.bookScale;
      if (p.theme === "paper" || p.theme === "night") out.theme = p.theme;
      out.soundOn = false;
      out.heatMapOn = Boolean(p.heatMapOn);
      out.trackChangesOn = p.trackChangesOn !== undefined ? Boolean(p.trackChangesOn) : true;
      out.sheet10OcrOn = Boolean(p.sheet10OcrOn);
      if (["knowledge", "fork", "fog"].includes(p.activeEntropyKey)) out.activeEntropyKey = p.activeEntropyKey;
      out.entropyFloatZoom = Boolean(p.entropyFloatZoom);
      if (["tok1", "tok2", "tok3", "tok4"].includes(p.activeOcrToken)) out.activeOcrToken = p.activeOcrToken;
      if (VALID_ALIBIS.includes(p.activeAlibi)) out.activeAlibi = p.activeAlibi;
      if (Array.isArray(p.seenAlibis)) out.seenAlibis = [...new Set(p.seenAlibis.filter((x) => VALID_ALIBIS.includes(x)))];
      if (Number.isInteger(p.alibiDrawCount) && p.alibiDrawCount >= 0) out.alibiDrawCount = p.alibiDrawCount;
      out.lastDrawRepeated = Boolean(p.lastDrawRepeated);
      if (p.lensChoices && typeof p.lensChoices === "object") {
        Object.keys(DATA.doc2.lenses).forEach((lid) => {
          const vk = DATA.doc2.lenses[lid].options.map((o) => o.key);
          if (vk.includes(p.lensChoices[lid])) out.lensChoices[lid] = p.lensChoices[lid];
        });
      }
      if (Array.isArray(p.filedPins)) out.filedPins = [...new Set(p.filedPins.filter((x) => VALID_PINS.includes(x)))];
      if (Array.isArray(p.doneGates)) out.doneGates = [...new Set(p.doneGates.map(String))];
      if (Array.isArray(p.touchedProps)) out.touchedProps = [...new Set(p.touchedProps.map(String))];
      if (Array.isArray(p.lensProbes)) out.lensProbes = [...new Set(p.lensProbes.map(String))];
      out.strikeCompleted = Boolean(p.strikeCompleted);
      out.overrideUnlocked = Boolean(p.overrideUnlocked);
      if (p.disposition && typeof p.disposition === "object" && VALID_ENDINGS.includes(p.disposition.attribution)) {
        out.disposition = {
          bracket: String(p.disposition.bracket || "").trim(),
          attribution: p.disposition.attribution,
          justification: String(p.disposition.justification || "").trim(),
          optionalErratum: String(p.disposition.optionalErratum || "").trim(),
        };
      }
      return out;
    } catch (_) {
      return base;
    }
  }

  function saveState() {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  let state = loadState();
  let folioOpen = false;
  let drawerOpen = false;
  let menuOpen = false;
  let pendingSpan = null;
  let openLensId = null;
  let lastLensTriggerSelector = null;
  let lastLensHostKind = "book";
  let cardFlipped = false;
  let inlineCardFlipped = false;
  let toastTimer = null;
  let scrollRafPending = false;
  let lastRoom4Unlocked = false;
  let lastChoreographedBeat = -1;
  let interstitialFocused = false;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const t = (en, kr) => (state.lang === "kr" ? kr : en);

  const coverGateEl = $("#cover-gate");
  const scrollyTrackEl = $("#scrolly-track");
  const cinemaActTagEl = $("#cinema-act-tag");
  const cinemaLocEl = $("#cinema-location");
  const cinemaLiveBadgeEl = $("#cinema-live-badge");
  const cinemaScrollFillEl = $("#cinema-scroll-fill");
  const stageCueBubbleEl = $("#stage-cue-bubble");
  const scrollCueHintEl = $("#scroll-cue-hint");
  const scrollCueTextEl = $("#scroll-cue-text");
  const spvmChipEl = $("#spvm-circle-chip");
  const spvmRingEl = $("#spvm-radius-ring");
  const telStateEl = $("#tel-state");
  const sceneTimelineEl = $("#scene-timeline");
  const barSceneLabelEl = $("#bar-scene-label");

  const folioBackdropEl = $("#folio-backdrop");
  const folioShellEl = $("#folio-shell");
  const primaryStageEl = $("#panel-stage");
  const secondaryStageSection = $("#secondary-stage");
  const secondaryStageEl = $("#panel-secondary");
  const announcerEl = $("#sr-announcer");
  const threadSvgEl = $("#evidence-thread-svg");

  const drawerScrimEl = $("#drawer-scrim");
  const errataDrawerEl = $("#errata-drawer");
  const btnToggleSlip = $("#btn-toggle-slip");
  const btnMenu = $("#btn-menu");
  const menuPopoverEl = $("#top-menu-popover");
  const btnFolioSplit = $("#btn-folio-split");
  const btnOpenCountersign = $("#btn-open-countersign");
  const pinCounterEl = $("#pin-counter");
  const slipBracketValueEl = $("#slip-bracket-value");
  const filedListEl = $("#filed-errata-list");
  const marginFeedbackEl = $("#margin-feedback");
  const marginFeedbackBodyEl = $("#margin-feedback-body");
  const unlockNoteEl = $("#unlock-note");

  const pinBannerEl = $("#pin-banner");
  const pinBannerTextEl = $("#pin-banner-text");
  const floatingToastEl = $("#floating-toast");
  const toastKickerEl = $("#toast-kicker");
  const floatingToastTextEl = $("#floating-toast-text");

  const lensPopoverEl = $("#lens-popover");
  const colophonModal = $("#colophon-modal");
  const cardModal = $("#card-modal");
  const card3dStage = $("#card-3d-stage");
  const card3dInner = $("#card-3d-inner");
  const btnFlipCard = $("#btn-flip-card");
  const printMountEl = $("#print-mount");

  /* ---- Helpers ---- */
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])); }
  function escapeXml(s) { return escapeHtml(String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")); }
  function charUnits(ch) { const c = ch.codePointAt(0); return (c >= 0x1100 && c <= 0xD7AF) || (c >= 0x3000 && c <= 0x9FFF) || (c >= 0xFF00 && c <= 0xFFEF) ? 2 : 1; }
  function wrapSvg(str, max = 70) {
    const words = str.split(/\s+/).filter(Boolean), out = []; let cur = "", u = 0;
    for (const w of words) {
      let wu = 0; for (const ch of w) wu += charUnits(ch);
      if (!cur) { cur = w; u = wu; }
      else if (u + 1 + wu <= max) { cur += " " + w; u += 1 + wu; }
      else { out.push(cur); cur = w; u = wu; }
    }
    if (cur) out.push(cur);
    return out;
  }

  function announce(msg) {
    announcerEl.textContent = "";
    window.setTimeout(() => { announcerEl.textContent = msg; }, 30);
  }
  function isDoc4FullUnlocked() { return state.overrideUnlocked || state.filedPins.length >= 4; }
  function isExhibitDUnlocked() { return state.overrideUnlocked || state.filedPins.includes("PIN-04"); }
  function isLiaisonConfessed() { return state.overrideUnlocked || state.filedPins.includes("PIN-04") || state.filedPins.length >= 4; }
  function isSplitVisible() { return Boolean(folioOpen && state.splitDesk && state.activeDoc !== "book" && window.innerWidth >= SPLIT_BREAKPOINT); }
  function getPaneEl(pk) { return pk === "secondary" ? secondaryStageEl : primaryStageEl; }
  function getPaneDoc(pk) { return pk === "secondary" ? state.secondaryDoc : state.activeDoc; }
  function complementaryDoc(docId) { return docId === "doc1" ? "doc2" : docId === "doc2" ? "doc3" : docId === "doc3" ? "doc4" : "doc3"; }
  function pinLoc(pid) { return state.lang === "kr" && DATA.kr?.pins?.[pid] ? DATA.kr.pins[pid].erratumLoc : DATA.pins[pid].erratumLoc; }
  function pinText(pid) { return state.lang === "kr" && DATA.kr?.pins?.[pid] ? DATA.kr.pins[pid].erratumText : DATA.pins[pid].erratumText; }
  function ocrNoteText(tokObj) { return state.lang === "kr" && DATA.kr?.doc3?.ocrNotes?.[tokObj.id] ? DATA.kr.doc3.ocrNotes[tokObj.id] : tokObj.note; }
  function entropyInfo(k) { return state.lang === "kr" && DATA.kr?.doc3?.entropyDetails?.[k] ? DATA.kr.doc3.entropyDetails[k] : DATA.doc3.entropyDetails[k]; }

  function mentionsHana(str) {
    return /\bhana\b|hana\s*sohn|\bh\.?\s*sohn\b|하나/i.test(String(str || ""));
  }
  function currentRadiusKm() {
    const radiiKm = ["11.4 km", "7.8 km", "4.9 km", "2.6 km", "1.8 km", "1.4 km"];
    return radiiKm[Math.min(5, state.filedPins.length)];
  }
  function isBeatGated(idx) {
    if (state.overrideUnlocked) return false;
    const b = BEATS[idx];
    return Boolean(b && b.gateCheck && !b.gateCheck(state));
  }
  function markGateDone(tag) {
    if (!state.doneGates.includes(tag)) {
      state.doneGates.push(tag);
      saveState();
    }
  }

  function updateSearchCircle() {
    const n = Math.min(5, state.filedPins.length);
    const radiiPx = [10.5, 8.4, 6.5, 4.9, 3.7, 2.9];
    const km = currentRadiusKm();
    if (spvmRingEl) spvmRingEl.setAttribute("r", String(radiiPx[n]));
    const revealed = isLiaisonConfessed();
    if (spvmChipEl) spvmChipEl.classList.toggle("is-liaison", revealed);
    if (telStateEl) telStateEl.textContent = revealed ? `SPVM · ${km}` : km;
  }

  function showMarginNote(text, kicker = "CASE NOTE") {
    marginFeedbackBodyEl.textContent = text;
    marginFeedbackEl.hidden = false;
    toastKickerEl.textContent = kicker;
    floatingToastTextEl.textContent = text;
    floatingToastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { floatingToastEl.hidden = true; }, 6500);
    announce(kicker + ": " + text);
  }

  /* ---- Live SVG Archival Thread (Full Archive 50/50 Compare) ---- */
  let threadOriginEl = null;
  let threadPointer = null;
  function renderThreadLine(x1, y1, x2, y2, snapped) {
    if (!threadSvgEl) return;
    const mx = (x1 + x2) * 0.5;
    const sag = Math.min(48, Math.hypot(x2 - x1, y2 - y1) * 0.14);
    const my = (y1 + y2) * 0.5 + sag;
    threadSvgEl.innerHTML = `<path d="M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}" fill="none" stroke="var(--vermilion)" stroke-width="${snapped ? 2.6 : 1.7}" stroke-dasharray="${snapped ? "" : "6 5"}" opacity="${snapped ? 0.94 : 0.78}" /><circle cx="${x1}" cy="${y1}" r="5" fill="var(--vermilion)" /><circle cx="${x2}" cy="${y2}" r="${snapped ? 5.5 : 3.8}" fill="var(--vermilion)" />`;
  }
  function updateThreadFromPointer() {
    if (!folioOpen || !threadOriginEl || !threadPointer || !document.body.contains(threadOriginEl)) {
      if (threadSvgEl) threadSvgEl.innerHTML = "";
      return;
    }
    const r = threadOriginEl.getBoundingClientRect();
    if (!r.width && !r.height) { threadSvgEl.innerHTML = ""; return; }
    renderThreadLine(r.left + r.width * 0.5, r.top + r.height * 0.5, threadPointer.x, threadPointer.y, false);
  }
  window.addEventListener("mousemove", (e) => {
    if (!threadOriginEl) return;
    threadPointer = { x: e.clientX, y: e.clientY };
    updateThreadFromPointer();
  }, { passive: true });
  window.addEventListener("scroll", updateThreadFromPointer, { passive: true, capture: true });

  /* ---- World Bridge & Continuous Scroll Choreography ---- */
  function syncWorldBridge({ instant = false, choreograph = false, camX = undefined } = {}) {
    const W = window.ERRATA_WORLD;
    const b = BEATS[state.beatIndex] || BEATS[0];
    const gated = isBeatGated(state.beatIndex);
    const modalAny = folioOpen || drawerOpen || colophonModal.open || cardModal.open;

    document.body.classList.toggle("is-cover-open", !state.coverDismissed);
    document.body.classList.toggle("is-modal-open", modalAny);

    if (stageCueBubbleEl && b.cue) {
      let spEn = b.cue.speakerEn, spKr = b.cue.speakerKr, txEn = b.cue.textEn, txKr = b.cue.textKr;
      if (state.beatIndex === 21 && state.disposition) {
        spEn = "CASE 19-B · FILED"; spKr = "파일 19-B · 접수 완료";
        txEn = "Disposition recorded · Personal Slip issued"; txKr = "최종 처분 기록 · 개인 정오표 발급 완료";
      } else if (state.beatIndex === 15 && isDoc4FullUnlocked()) {
        spEn = "DOOR 4E · UNSEALED"; spKr = "4E호 문 · 잠금 해제";
        txEn = "East-wing latch released · Scroll down to enter"; txKr = "보안 문 해제됨 · 아래로 스크롤해 4E호 입장";
      }
      stageCueBubbleEl.classList.toggle("is-gate", gated);
      stageCueBubbleEl.dataset.cueProp = b.cue.propId || "";
      stageCueBubbleEl.innerHTML = `
        <span class="cue-speaker">${escapeHtml(t(spEn, spKr))}</span>
        <span class="cue-text">${escapeHtml(t(txEn, txKr))}</span>
      `;
    }

    if (!W) return;
    W.setCinemaMode(true);
    W.syncArchiveState(state);
    W.setCoverOpen(!state.coverDismissed);
    W.setModalOpen(modalAny);
    W.setGateProp?.(!interstitialFocused && gated && b.gateProp ? b.gateProp : null);
    W.setCue?.(!interstitialFocused && b.cue ? { x: b.cue.x, y: b.cue.y, speaker: b.cue.speakerEn, text: b.cue.textEn, actionPropId: b.cue.propId || null } : null);

    if (camX !== undefined) W.setScrollCamera?.(camX, instant);
    else if (choreograph) W.setScrollCamera?.(b.camX, instant);

    if (choreograph) {
      lastChoreographedBeat = state.beatIndex;
      W.choreographBeat({
        x: b.x,
        pose: b.pose || "idle",
        facing: b.facing ?? null,
        camOffsetX: 0,
        spotlightPropId: b.spotlight || null,
        threadSpanId: pendingSpan ? pendingSpan.spanId : undefined,
        instant,
      });
    } else if (pendingSpan) {
      W.setActivePin(pendingSpan.spanId);
    }
  }

  function scrollToBeat(idx, instant = false) {
    const clamped = Math.max(0, Math.min(BEATS.length - 1, idx));
    if (clamped >= 16 && !isDoc4FullUnlocked()) {
      const gate = $("#act4-gate-step");
      if (gate) gate.scrollIntoView({ behavior: instant || reducedMotion() ? "auto" : "smooth", block: "center" });
      showMarginNote(t("File 4 of 5 errata to unseal the Room 4E magnetic door.", "정오표 4건을 제출하면 4E호 자석 보안 문이 열립니다."), t("ROOM 4E SEALED", "4E호 잠김"));
      return;
    }
    const sec = $(`.scrolly-step[data-beat="${clamped}"]`, scrollyTrackEl);
    if (sec) {
      sec.scrollIntoView({ behavior: instant || reducedMotion() ? "auto" : "smooth", block: "center" });
      state.beatIndex = clamped;
      if (clamped > state.maxBeatReached) state.maxBeatReached = clamped;
      saveState();
      syncWorldBridge({ choreograph: true, instant, camX: BEATS[clamped].camX });
      renderChrome();
    }
  }

  /* ---- Continuous Scroll-Driven Camera & Beat Tracker ---- */
  function updateScrollChoreography(instant = false) {
    scrollRafPending = false;
    if (!state.coverDismissed) return;

    const vh = window.innerHeight || 900;
    const vpMid = vh * 0.48;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    if (cinemaScrollFillEl) cinemaScrollFillEl.style.width = `${Math.max(2, Math.round(pct * 100))}%`;

    // Fade initial scroll prompt once user scrolls down
    if (scrollCueHintEl) {
      scrollCueHintEl.hidden = false;
      scrollCueHintEl.classList.toggle("is-faded", window.scrollY > 120);
    }

    // 1. Highlight active Act Interstitials & compute continuous pan camX across zones!
    const inters = $$(".act-interstitial", scrollyTrackEl);
    const steps = $$(".scrolly-step", scrollyTrackEl);
    let activeBeat = state.beatIndex;
    let bestDist = Infinity;
    steps.forEach((el) => {
      const r = el.getBoundingClientRect();
      const center = r.top + r.height * 0.5;
      const dist = Math.abs(center - vpMid);
      if (dist < bestDist) {
        bestDist = dist;
        activeBeat = Number(el.dataset.beat);
      }
    });
    steps.forEach((el) => el.classList.toggle("is-active", Number(el.dataset.beat) === activeBeat));

    // Continuous smooth camera pan across Act Interstitials!
    let targetCamX = BEATS[activeBeat] ? BEATS[activeBeat].camX : 0;
    let anyInterFocused = false;
    inters.forEach((el) => {
      const r = el.getBoundingClientRect();
      const centerDist = Math.abs((r.top + r.height * 0.5) - vpMid);
      const isActVis = r.top < vh * 0.72 && r.bottom > vh * 0.28;
      el.classList.toggle("is-active", isActVis);
      if (centerDist < vh * 0.28) anyInterFocused = true;
      const from = Number(el.dataset.camFrom);
      const to = Number(el.dataset.camTo);
      if (from !== to && r.top < vh && r.bottom > 0) {
        const raw = (vh * 0.92 - r.top) / (vh * 0.85 + r.height * 0.45);
        const prog = smoothstep(raw);
        targetCamX = from + (to - from) * prog;
      }
    });
    interstitialFocused = anyInterFocused;

    // Subtle intra-zone tracking drift so even inside a zone the world glides gently as you scroll
    const actBeatObj = BEATS[activeBeat];
    if (actBeatObj) {
      const activeStepEl = $(`.scrolly-step[data-beat="${activeBeat}"]`, scrollyTrackEl);
      if (activeStepEl) {
        const sr = activeStepEl.getBoundingClientRect();
        const stepProg = Math.max(-0.5, Math.min(0.5, (vpMid - (sr.top + sr.height * 0.5)) / Math.max(1, sr.height)));
        if (Math.abs(targetCamX - actBeatObj.camX) < 1) {
          targetCamX = actBeatObj.camX + stepProg * 10;
        }
      }
    }

    const beatChanged = activeBeat !== state.beatIndex;
    if (beatChanged) {
      state.beatIndex = activeBeat;
      if (activeBeat > state.maxBeatReached) state.maxBeatReached = activeBeat;
      floatingToastEl.hidden = true;
      closeLensPopover(false);
      saveState();
      renderChrome();
    }

    // Live badge in top-left of fullscreen canvas
    if (activeBeat === 3 && state.heatMapOn) {
      cinemaLiveBadgeEl.textContent = "SURPRISAL X-RAY · 4.85 b/tok";
      cinemaLiveBadgeEl.hidden = false;
    } else if (activeBeat === 8 && state.activeAlibi) {
      cinemaLiveBadgeEl.textContent = `CLUSTER ${state.activeAlibi} · DISPLAY ACTIVE`;
      cinemaLiveBadgeEl.hidden = false;
    } else if (activeBeat === 13) {
      cinemaLiveBadgeEl.textContent = `SCOPE · ${state.activeEntropyKey.toUpperCase()}${state.entropyFloatZoom ? " · FLOAT64" : ""}`;
      cinemaLiveBadgeEl.hidden = false;
    } else {
      cinemaLiveBadgeEl.hidden = true;
    }

    syncWorldBridge({
      choreograph: beatChanged || lastChoreographedBeat !== activeBeat,
      instant,
      camX: targetCamX,
    });
  }

  function scheduleScrollUpdate() {
    if (scrollRafPending) return;
    scrollRafPending = true;
    window.requestAnimationFrame(() => updateScrollChoreography(false));
  }

  /* ---- File Erratum ---- */
  function fileErratum(pid) {
    if (!DATA.pins[pid]) return false;
    if (state.filedPins.includes(pid)) {
      showMarginNote(DATA.marginalNotes.alreadyFiled);
      return false;
    }
    const wasFullBefore = isDoc4FullUnlocked();
    state.filedPins.push(pid);
    saveState();

    AUDIO.playStampThud();
    if (!wasFullBefore && isDoc4FullUnlocked()) AUDIO.playBulkheadOpen();

    btnToggleSlip.classList.remove("is-pulsing");
    void btnToggleSlip.offsetWidth;
    btnToggleSlip.classList.add("is-pulsing");

    const W = window.ERRATA_WORLD;
    if (W) {
      const sampleSpan = DATA.pins[pid].spanAGroup[0];
      W.setActivePin(sampleSpan);
      W.syncArchiveState(state);
      W.burstAtHero?.();
      window.setTimeout(() => { if (!pendingSpan) W.setActivePin(null); }, 1800);
    }

    const pin = DATA.pins[pid];
    let msg = `${pin.erratumLoc} — ${pin.erratumText}`;
    if (pid === "PIN-04") {
      msg = t(
        "M. Seo margin note: \"Every erratum you file is copied to the police liaison. I should have said so on page one.\"",
        "미나 서의 여백 메모: \"당신이 여기서 제출하는 정오표는 모두 경찰 연락관에게 그대로 전달됩니다. 첫 장에 미리 밝혔어야 했는데.\""
      );
    }
    if (!wasFullBefore && isDoc4FullUnlocked()) {
      msg += t(" Room 4E magnetic door is now unsealed — scroll down to enter.", " 4E호 자석 보안 문이 열렸습니다 — 아래로 스크롤해 입장하세요.");
      renderScrollyTrack();
    } else {
      const beatForPin = { "PIN-01": 8, "PIN-02": 9, "PIN-03": 10, "PIN-04": 15, "PIN-05": 18 }[pid];
      if (beatForPin !== undefined) refreshBeatCard(beatForPin);
      refreshAct4GateCard();
    }
    showMarginNote(msg, `ERRATUM FILED · ${pid}`);
    renderChrome();
    syncWorldBridge();
    if (folioOpen) renderAllFolioPanes();
    return true;
  }

  /* ---- Pin Matching (Full Archive 50/50 Compare + Story Cards) ---- */
  function getPinIdForSpan(spanId) {
    for (const pid of state.filedPins) {
      const p = DATA.pins[pid];
      if (p.spanAGroup.includes(spanId) || p.spanBGroup.includes(spanId)) return pid;
    }
    return null;
  }
  function isSpanPinned(spanId) { return Boolean(getPinIdForSpan(spanId)); }
  function isSamePinSide(a, b) {
    return Object.values(DATA.pins).some(
      (p) => (p.spanAGroup.includes(a) && p.spanAGroup.includes(b)) || (p.spanBGroup.includes(a) && p.spanBGroup.includes(b))
    );
  }
  function matchPin(a, b) {
    for (const pid of VALID_PINS) {
      const p = DATA.pins[pid];
      if ((p.spanAGroup.includes(a) && p.spanBGroup.includes(b)) || (p.spanBGroup.includes(a) && p.spanAGroup.includes(b))) return pid;
    }
    return null;
  }
  function chooseMarginalNote(a, b) {
    if (isSpanPinned(a) && isSpanPinned(b)) return DATA.marginalNotes.alreadyFiled;
    if ((a === "doc1-motto" && b === "doc2-i-surface") || (b === "doc1-motto" && a === "doc2-i-surface")) return DATA.marginalNotes.needsLens;
    if (isSamePinSide(a, b)) return DATA.marginalNotes.nonContradictory;
    if (a.startsWith("doc2-") && b.startsWith("doc2-")) return DATA.marginalNotes.alreadyExplained;
    if (a.startsWith("doc1-") && b.startsWith("doc1-")) return DATA.marginalNotes.toneVsFact;
    return DATA.marginalNotes.nonContradictory;
  }
  function cancelPendingPin() {
    pendingSpan = null; threadOriginEl = null; threadPointer = null;
    if (threadSvgEl) threadSvgEl.innerHTML = "";
    pinBannerEl.hidden = true;
    $$(".pinnable.is-selected").forEach((el) => { el.classList.remove("is-selected"); el.setAttribute("aria-pressed", "false"); });
    syncWorldBridge();
  }
  function handleSpanSelect(el, pointerPt = null) {
    const spanId = el.dataset.span;
    const label = el.dataset.label || spanId;
    if (pendingSpan && pendingSpan.spanId === spanId) { cancelPendingPin(); AUDIO.playRelayTick(); return; }
    if (!pendingSpan) {
      pendingSpan = { spanId, label, el };
      threadOriginEl = el; threadPointer = pointerPt;
      el.classList.add("is-selected"); el.setAttribute("aria-pressed", "true");
      pinBannerTextEl.textContent = label; pinBannerEl.hidden = false;
      updateThreadFromPointer(); AUDIO.playRelayTick(); syncWorldBridge();
      return;
    }
    const firstId = pendingSpan.spanId;
    const originEl = pendingSpan.el && document.body.contains(pendingSpan.el) ? pendingSpan.el : $(`.pinnable[data-span="${firstId}"]`);
    const matchedPid = matchPin(firstId, spanId);
    if (matchedPid) {
      if (state.filedPins.includes(matchedPid)) { showMarginNote(DATA.marginalNotes.alreadyFiled); cancelPendingPin(); AUDIO.playErrorTap(); return; }
      pendingSpan = null; threadOriginEl = null; pinBannerEl.hidden = true;
      $$(".pinnable.is-selected").forEach((s) => { s.classList.remove("is-selected"); s.setAttribute("aria-pressed", "false"); });
      if (originEl && el && folioOpen) {
        const rA = originEl.getBoundingClientRect(), rB = el.getBoundingClientRect();
        if (rA.width && rB.width) {
          renderThreadLine(rA.left + rA.width * 0.5, rA.top + rA.height * 0.5, rB.left + rB.width * 0.5, rB.top + rB.height * 0.5, true);
          window.setTimeout(() => { if (!threadOriginEl && threadSvgEl) threadSvgEl.innerHTML = ""; }, 900);
        }
      }
      fileErratum(matchedPid);
      return;
    }
    showMarginNote(chooseMarginalNote(firstId, spanId));
    cancelPendingPin();
    AUDIO.playErrorTap();
  }
  function decoratePinnables(container) {
    $$(".pinnable", container).forEach((el) => {
      const sid = el.dataset.span;
      const pid = getPinIdForSpan(sid);
      const isSel = Boolean(pendingSpan && pendingSpan.spanId === sid);
      el.setAttribute("role", "button");
      el.setAttribute("aria-pressed", String(isSel));
      el.classList.toggle("is-selected", isSel);
      el.classList.toggle("is-pinned", Boolean(pid));
      const badge = $(".pin-tag-badge", el);
      if (pid && !badge) {
        const b = document.createElement("span");
        b.className = "pin-tag-badge";
        b.textContent = `[${pid}]`;
        el.appendChild(b);
      } else if (!pid && badge) badge.remove();
    });
  }

  /* ---- Shared Inline Widget Helpers ---- */
  function renderLensInline(lensId) {
    const lens = DATA.doc2.lenses[lensId];
    const defaultOpt = lens.options.find((o) => o.key === lens.defaultKey) || lens.options[0];
    const selectedKey = state.lensChoices[lensId] || lens.defaultKey;
    const opt = lens.options.find((o) => o.key === selectedKey) || lens.options[0];
    const isAlt = opt.key !== lens.defaultKey;
    const struck = isAlt ? `<del class="lens-struck-orig">${escapeHtml(defaultOpt.token)}</del>` : "";
    return `${struck}<button type="button" class="lens-token ${isAlt ? "is-decoded" : ""}" data-lens="${lensId}" aria-haspopup="dialog" aria-expanded="false">${escapeHtml(opt.token)}<span class="lens-prob-sup">${opt.p.toFixed(4)}</span></button><span class="${isAlt ? "lens-decoded-tail" : ""}">${opt.tailHtml}</span>`;
  }

  function renderStampCard({ pid, kickerEn, kickerKr, leftTitle, leftQuote, rightTitle, rightQuote, btnEn, btnKr, ready = true, lockedNoteEn = "", lockedNoteKr = "" }) {
    const filed = state.filedPins.includes(pid);
    const pin = DATA.pins[pid];
    return `
      <section class="stamp-card ${filed ? "is-filed" : ""}" aria-label="Erratum ${pid}">
        <p class="stamp-card-kicker">${filed ? t(`FILED ON PERSONAL ERRATA SLIP · ${pid}`, `개인 정오표에 접수됨 · ${pid}`) : t(kickerEn, kickerKr)}</p>
        <div class="stamp-compare-grid">
          <div class="stamp-quote"><strong>${leftTitle}</strong>${leftQuote}</div>
          <div class="stamp-quote"><strong>${rightTitle}</strong>${rightQuote}</div>
        </div>
        ${filed ? `<p class="stamp-result-line"><span class="errata-loc">${pinLoc(pid)}</span>${pinText(pid)}</p>` : ""}
        ${filed
          ? `<span class="stamp-filed-badge">&#10003; ${t("Erratum filed", "정오표 접수 완료")} (${state.filedPins.length} / 5)</span>`
          : ready
            ? `<button type="button" class="btn-stamp" data-stamp-pin="${pid}">${t(btnEn, btnKr)}</button>`
            : `<span class="kicker">${t(lockedNoteEn, lockedNoteKr)}</span>`}
      </section>
    `;
  }

  function renderWorldGateBar(idx, actionAttr, doneEn, doneKr) {
    const b = BEATS[idx];
    const gated = isBeatGated(idx);
    return `
      <div class="world-gate-bar ${gated ? "" : "is-done"}" data-role="world-gate-bar">
        <span class="world-gate-msg">
          ${gated
            ? `<strong>${t("IN THE SCENE", "장면 살펴보기")}</strong> &middot; ${t(b.gatePromptEn, b.gatePromptKr)}`
            : `<strong>&#10003; ${t("OBSERVED", "확인 완료")}</strong> &middot; ${t(doneEn, doneKr)}`}
        </span>
        ${gated ? `<button type="button" class="btn-stamp" data-gate-action="${actionAttr}">${t(b.gateBtnEn, b.gateBtnKr)}</button>` : ""}
      </div>
    `;
  }

  /* ---- Sheet 10 SVG: "She can [not] choose." ---- */
  function renderSheet10Svg() {
    const sel = state.activeOcrToken || "tok3";
    const box = (id, fl) => fl
      ? `fill="rgba(168,40,30,${sel === id ? "0.22" : "0.11"})" stroke="#a8281e" stroke-width="${sel === id ? "2.4" : "1.5"}"`
      : `fill="${sel === id ? "rgba(24,74,104,0.15)" : "none"}" stroke="#184a68" stroke-width="${sel === id ? "2.1" : "1.2"}" ${sel === id ? "" : 'stroke-dasharray="3 2"'}`;
    return `
      <svg viewBox="0 0 540 130" width="100%" style="max-width:540px; height:auto;" role="img" aria-label="Sheet 10: She can not choose, with not struck through by a heavier irregular stroke.">
        <rect x="0" y="0" width="540" height="130" fill="#f3efe4" />
        <line x1="24" y1="88" x2="516" y2="88" stroke="#dcd5c6" stroke-width="0.9" />
        <text x="56"  y="81" fill="#2c2a27" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="35">She</text>
        <text x="148" y="81" fill="#2c2a27" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="35">can</text>
        <text x="234" y="81" fill="#2c2a27" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="35">not</text>
        <text x="316" y="81" fill="#2c2a27" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="35">choose.</text>
        <path class="strike-anim-1" data-role="strike-path-1" d="M 224 72 C 239 68, 250 77, 265 70 C 277 66, 287 74, 299 69" fill="none" stroke="#181615" stroke-width="3.6" stroke-linecap="round" opacity="0.93" />
        <path class="strike-anim-2" data-role="strike-path-2" d="M 228 75 C 245 71, 261 76, 294 71" fill="none" stroke="#45413c" stroke-width="1.3" stroke-linecap="round" opacity="0.68" />
        ${state.sheet10OcrOn ? `
          <rect x="46"  y="47" width="76"  height="44" ${box("tok1", false)} /><text x="48"  y="42" fill="#184a68" font-family="IBM Plex Mono, monospace" font-size="9.5">0.99</text>
          <rect x="138" y="47" width="72"  height="44" ${box("tok2", false)} /><text x="140" y="42" fill="#184a68" font-family="IBM Plex Mono, monospace" font-size="9.5">0.98</text>
          <rect x="220" y="47" width="84"  height="44" ${box("tok3", true)}  /><text x="222" y="42" fill="#a8281e" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700">STRUCK · 0.51</text>
          <rect x="308" y="47" width="136" height="44" ${box("tok4", false)} /><text x="310" y="42" fill="#184a68" font-family="IBM Plex Mono, monospace" font-size="9.5">0.97</text>
        ` : ""}
      </svg>`;
  }

  function bindSheet10Widget(root) {
    const syncOcr = () => {
      const wrap = $('[data-role="pencil-svg-wrap"]', root);
      if (wrap) wrap.innerHTML = renderSheet10Svg();
      const b = $('[data-role="btn-toggle-ocr"]', root);
      if (b) { b.textContent = state.sheet10OcrOn ? t("Hide OCR Layer", "OCR 숨기기") : t("Inspect OCR Layer", "OCR 신뢰도 검사"); b.setAttribute("aria-pressed", String(state.sheet10OcrOn)); }
      const g = $('[data-role="ocr-grid"]', root); if (g) g.hidden = !state.sheet10OcrOn;
      const n = $('[data-role="ocr-note"]', root); if (n) n.hidden = !state.sheet10OcrOn;
      const tokObj = DATA.doc4.ocrTokens.find((x) => x.id === state.activeOcrToken) || DATA.doc4.ocrTokens[2];
      if (n && tokObj) n.innerHTML = `<strong>${t("OCR Note:", "OCR 감식 소견:")}</strong> ${escapeHtml(ocrNoteText(tokObj))}`;
      $$(".ocr-cell", root).forEach((c) => c.classList.toggle("is-active-tok", c.dataset.ocrTok === state.activeOcrToken));
    };

    const wrap = $('[data-role="pencil-svg-wrap"]', root);
    let dragging = false;
    const scrub = (e) => {
      if (!dragging || !wrap) return;
      const r = wrap.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const p1 = $('[data-role="strike-path-1"]', wrap), p2 = $('[data-role="strike-path-2"]', wrap);
      if (p1) p1.style.strokeDashoffset = String(Math.max(0, (1 - pct) * 120));
      if (p2) p2.style.strokeDashoffset = String(Math.max(0, (1 - Math.max(0, (pct - 0.15) / 0.85)) * 120));
      window.ERRATA_WORLD?.setStrikeProgress?.(pct);
      if (pct > 0.68 && !state.strikeCompleted) {
        state.strikeCompleted = true; saveState();
        renderChrome(); syncWorldBridge();
        const bar = $('[data-role="world-gate-bar"]', root);
        if (bar) { bar.classList.add("is-done"); bar.innerHTML = `<span class="world-gate-msg"><strong>&#10003; ${t("STRUCK", "확인 완료")}</strong> &middot; ${t("Scroll down to the porch steps plinth.", "아래로 스크롤해 현관 계단 접수대로 이동하세요.")}</span>`; }
      }
    };
    if (wrap) {
      wrap.addEventListener("pointerdown", (e) => { dragging = true; wrap.setPointerCapture(e.pointerId); AUDIO.playPencilScratch(); scrub(e); });
      wrap.addEventListener("pointermove", scrub);
      wrap.addEventListener("pointerup", () => { dragging = false; });
      wrap.addEventListener("pointercancel", () => { dragging = false; });
    }
    $('[data-role="btn-replay-strike"]', root)?.addEventListener("click", () => {
      if (!wrap) return;
      $$('[data-role="strike-path-1"],[data-role="strike-path-2"]', wrap).forEach((p) => { p.style.strokeDashoffset = ""; });
      wrap.classList.remove("is-drawing"); void wrap.offsetWidth; wrap.classList.add("is-drawing");
      state.strikeCompleted = true; saveState();
      window.ERRATA_WORLD?.setStrikeProgress?.(1);
      AUDIO.playPencilScratch();
      renderChrome(); refreshBeatCard(20); syncWorldBridge();
    });
    $('[data-role="btn-toggle-ocr"]', root)?.addEventListener("click", () => { state.sheet10OcrOn = !state.sheet10OcrOn; saveState(); AUDIO.playRelayTick(); syncOcr(); });
    $$(".ocr-cell", root).forEach((c) => c.addEventListener("click", () => { state.activeOcrToken = c.dataset.ocrTok; state.sheet10OcrOn = true; saveState(); AUDIO.playRelayTick(); syncOcr(); }));
  }

  /* ========================================================================
     BUILD INDIVIDUAL BEAT CARD HTML (22 Bilingual World-Coupled Beats)
     ======================================================================== */
  function buildBeatCardInnerHtml(idx) {
    const b = BEATS[idx];
    const del = (txt) => `<del class="track-del"><span class="sr-only">deleted: </span>${txt}</del>`;
    let body = "";

    if (idx === 0) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `The last time I saw Isaac Sohn, a woman in a grey coat was trying to name his kettle. She stood in the doorway of his fourth-floor office holding her own elbows and said, &ldquo;The thing. For the hot.&rdquo;`,
            `아이작 손을 마지막으로 본 날, 회색 코트 차림의 여자가 주전자 이름을 떠올리지 못하고 있었다. 4층 연구실 문턱에 서서 두 팔꿈치를 감싸 쥔 채 여자가 중얼거렸다. &ldquo;그거. 뜨거운 거.&rdquo;`
          )}</p>
        </div>`;
    } else if (idx === 1) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `Isaac did not give her the word. He filled the kettle, set it on its base, and stood beside her until it clicked off. I had interviewed him nine times by then. I had never seen him wait for anything. Afterward he told me she was a lexicographer he used to work with, and I wrote that down.`,
            `아이작은 대신 단어를 일러 주지 않았다. 묵묵히 주전자에 물을 채워 받침대에 올려놓고, 스위치가 딸깍 내려갈 때까지 여자의 곁을 지켰다. 그날까지 나는 그를 아홉 번이나 인터뷰했지만, 그가 그렇게 잠자코 무언가를 기다리는 모습은 처음 보았다. 나중에 그는 여자가 예전에 함께 일했던 사전편찬자라고 말했고, 나는 그 말을 그대로 수첩에 받아 적었다.`
          )}</p>
          <p>${t(
            `The Institute now asks me to finish this notice by choosing one word for a bracket&mdash;Isaac Sohn, 54, <button type="button" class="unresolved-bracket" data-bracket-info="true">[died | disappeared]</button> on or about November 17 in Montreal&mdash;and I have been sitting here for some time with the cursor in it.`,
            `이제 연구소는 괄호 속 단어 하나를 골라 이 부고를 마감해 달라고 요구한다&mdash;아이작 손, 향년 54세, 11월 17일경 몬트리올에서 <button type="button" class="unresolved-bracket" data-bracket-info="true">[사망 | 실종]</button>&mdash;나는 한참째 그 괄호 안에 커서를 세워 둔 채 앉아 있다.`
          )}</p>
        </div>
        ${renderWorldGateBar(1, "kettle", "Steam rose from the kettle beside the two mismatched mugs.", "짝이 다른 두 머그컵 옆 주전자에서 김이 피어올랐습니다.")}`;
    } else if (idx === 2) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `He called it four nines. &ldquo;Ninety-nine point nine nine percent,&rdquo; he told me in October 2024 while snow clicked against the north glass. &ldquo;Fifty-two minutes and thirty-five seconds a year of not being myself.&rdquo; He poured water into two mismatched mugs and set the cracked blue one closer to the door.`,
            `그는 그것을 ‘포 나인스’라 불렀다. 2024년 10월, 북쪽 유리창에 눈발이 부딪히던 날 그가 말했다. &ldquo;99.99퍼센트. 일 년에 나답지 않게 굴 수 있는 시간이 딱 52분 35초 남는 셈입니다.&rdquo; 그는 짝이 다른 머그컵 두 개에 뜨거운 물을 따르고, 가장자리가 이 빠진 파란 컵을 문 쪽으로 밀어 두었다.`
          )}</p>
          <p>${t(
            `<span class="pinnable" tabindex="0" data-span="doc1-motto" data-label="Doc I: 2016 axiom on noise">&ldquo;The exception is the error,&rdquo; ran the epigraph on page one of his 2016 monograph.</span> When I quoted it back to him, he stared at his watch and said, &ldquo;It sounds cleaner in print than it did in a kitchen.&rdquo;`,
            `<span class="pinnable" tabindex="0" data-span="doc1-motto" data-label="Doc I: 2016 axiom on noise">&ldquo;예외가 곧 오류다.&rdquo; 2016년에 낸 저서 첫 페이지 제사였다.</span> 내가 그 구절을 읊어 주자 그는 손목시계를 내려다보며 말했다. &ldquo;부엌에서 들리던 때보다 활자로 찍어 놓으니 훨씬 그럴듯하군요.&rdquo;`
          )}</p>
        </div>`;
    } else if (idx === 3) {
      body = `
        <div class="action-bar" style="margin:0 0 0.75rem;">
          <span class="action-bar-label">${t("Upper drawer artifact (4.85 b/tok):", "상단 서랍 유물 (4.85 b/tok):")}</span>
          <button data-role="btn-heatmap" class="btn-ghost" type="button" aria-pressed="${state.heatMapOn}">
            ${t("Surprisal X-Ray", "문장 예측도 X-Ray")}: ${state.heatMapOn ? t("On", "켜짐") : t("Off", "꺼짐")}
          </button>
        </div>
        <div class="beat-prose ${state.heatMapOn ? "heat-on" : ""}">
          <p><span class="heat-seg" data-band="hot">${t(
            `Inside his upper right desk drawer sat a rubber-banded stack of unlined cotton index cards. The top card bore two handwritten Korean syllables&mdash;<button type="button" class="index-card-trigger" data-open-card="true">참집</button>&mdash;with no date, gloss, or street number. When I asked what it meant, Sohn slid the drawer shut with his hip and asked whether I took sugar.`,
            `오른쪽 맨 위 서랍에는 고무줄로 묶인 줄 없는 면지 색인 카드 뭉치가 들어 있었다. 맨 위 카드에는 날짜도, 뜻풀이도, 집 주소도 없이 연필로 눌러 쓴 한글 두 글자&mdash;<button type="button" class="index-card-trigger" data-open-card="true">참집</button>&mdash;만 적혀 있었다. 무슨 뜻이냐고 묻자, 아이작은 엉덩이로 서랍을 툭 밀어 닫으며 차에 설탕을 넣느냐고 되물었다.`
          )}</span></p>
        </div>
        <section class="inline-card-box" style="margin:0.85rem 0 0; padding:0.75rem 0.9rem;" aria-label="Unlined 3x5 cotton index card">
          <div class="inline-card-head">
            <span class="kicker">${t("CARD #01 · 3×5 RAG · 2B", "카드 #01 · 무지 면지 · 2B")}</span>
            <button data-role="btn-inline-flip" class="btn-outline" type="button" aria-pressed="${inlineCardFlipped}">
              ${inlineCardFlipped ? t("Show Front (참집)", "앞면 보기 (참집)") : t("Flip Card Over", "카드 뒤집기")}
            </button>
          </div>
          <div data-role="inline-card-stage" class="card-3d-stage" style="max-width:300px; margin:0 auto;">
            <div data-role="inline-card-inner" class="card-3d-inner ${inlineCardFlipped ? "is-flipped" : ""}">
              <div class="card-face card-face-front">
                <div class="pixel-card-stack"><div class="pixel-card-sheet"><div class="pixel-rubber-band"></div><span class="card-graphite-word">참집</span><span class="pixel-card-tag">3&times;5 RAG &middot; 2B</span></div></div>
              </div>
              <div class="card-face card-face-back">
                <div class="card-verso-paper"><span class="verso-corner">1979 &middot; &mdash;</span><p class="verso-note">${t("[ VERSO BLANK — NO DEFINITION OR ADDRESS ]", "[ 뒷면 공백 — 뜻풀이도 주소도 없음 ]")}</p></div>
              </div>
            </div>
          </div>
        </section>
        ${renderWorldGateBar(3, "drawer", "Card #01 inspected. Verso carries only 1979 and a dash.", "카드 #01 확인 완료. 뒷면에는 1979년과 짧은 줄표(—)뿐입니다.")}`;
    } else if (idx === 4) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `<span class="pinnable" tabindex="0" data-span="doc1-zurich" data-label="Doc I: Delivered keynote in Zurich on Nov 12">On November 12, according to the SLIAS faculty calendar, Sohn delivered his keynote in Zurich.</span>`,
            `<span class="pinnable" tabindex="0" data-span="doc1-zurich" data-label="Doc I: Delivered keynote in Zurich on Nov 12">연구소 교수 일정표에 따르면 아이작 손은 11월 12일 취리히 심포지엄에서 기조연설을 맡았다.</span>`
          )}</p>
          <p>${t(
            `Yet when I caught his colleague Dr. Laurent Deschamps outside the Saint-Laurent subway stairs on December 1, sleet blowing sideways between us, Deschamps laughed under his collar. &ldquo;Zurich? Desmond, he never got on the plane. He emailed me his slides at eleven the night before and turned his phone off. I stood on a Swiss stage reading another man's jokes to two hundred people.&rdquo;`,
            `그러나 12월 1일 진눈깨비가 가로로 들이치던 생로랑 지하철 계단 앞에서 마주친 동료 로랑 데샹 박사는 코트 깃 아래로 헛웃음을 흘렸다. &ldquo;취리히? 데스몬드, 그 사람 비행기조차 타지 않았어. 전날 밤 열한 시에 발표 슬라이드만 메일로 보내고 전화기를 꺼 버렸다고. 내가 스위스 강단에 서서 남의 농담을 이백 명 앞에서 대신 읽었단 말이야.&rdquo;`
          )}</p>
        </div>`;
    } else if (idx === 5) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `I checked the HR biographical sheet I had used for my 2024 profile. <span class="pinnable" tabindex="0" data-span="doc1-nok" data-label="Doc I: Unmarried; no family in Canada">It still reads the same line he checked for me in person two years ago: &ldquo;unmarried; no family in Canada; emergency contact: none.&rdquo;</span> No next of kin has come forward since November 17.`,
            `2024년 프로필 기사를 쓸 때 참고했던 인사 기록표를 다시 펼쳐 보았다. <span class="pinnable" tabindex="0" data-span="doc1-nok" data-label="Doc I: Unmarried; no family in Canada">이 년 전 아이작이 내 앞에서 직접 훑어보고 확인해 준 문장이 그대로 남아 있었다. &ldquo;미혼, 캐나다 내 가족 없음, 비상 연락처 없음.&rdquo;</span> 11월 17일 이후 연구소를 찾아온 혈육은 아무도 없었다.`
          )}</p>
          <p>${t(
            `Five days after Zurich, at <code>00:08:11 EST</code>, automated offboarding revoked Sohn's badge and signing key. Down on Rue Saint-Laurent in minus-nine snow, the public read-only terminal for his forty-one-year model <code>K-0.9999</code> is still answering.`,
            `취리히 일정 닷새 뒤인 새벽 <code>00:08:11</code>, 자동 퇴사 처리가 아이작의 출입증과 서명키를 폐기했다. 지금도 영하 9도의 눈발이 날리는 바깥 생로랑 거리에는 마흔한 해 치 노트를 학습한 <code>K-0.9999</code> 공개 단말기가 켜진 채 남아 있다.`
          )}</p>
        </div>`;
    } else if (idx === 6) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `Outside at minus nine, sodium lamps burn amber over salted slush. Under Jean-Talon's striped canvas awning, late-season Rougemont Bartlett pears sit in wooden crates while sleet snaps against the tarp.`,
            `영하 9도의 밤거리. 염화칼슘이 녹아내린 젖은 아스팔트 위로 나트륨 가로등이 주황빛을 쏟아 낸다. 장탈롱 시장의 줄무늬 천막에 진눈깨비가 후드득 들이치고, 상인이 장갑 낀 손을 비비며 늦가을 루즈몽 배 상자를 지키고 서 있다.`
          )}</p>
          <p>${t(
            `&ldquo;Four pounds, Monsieur? The soft ones?&rdquo; the vendor calls through the sleet. &ldquo;A quiet man bought four pounds on the twelfth. Paper bag split right by the curb before he made it to Boulevard Saint-Laurent.&rdquo;`,
            `&ldquo;무른 배로 4파운드요?&rdquo; 진눈깨비 너머로 상인이 소리친다. &ldquo;12일에도 웬 조용한 양반이 딱 4파운드 사 갔지. 생로랑 대로로 건너가기도 전에 종이봉투가 젖어서 찢어졌는데, 그냥 코트 품에 안고 가더군.&rdquo;`
          )}</p>
        </div>`;
    } else if (idx === 7) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `Half a block east, Pharmacie Saint-Laurent's green neon cross reflects across the wet pavement. Inside the glass door, the dispensing ledger holds a single uncollected slip.`,
            `반 블록 동쪽, 생로랑 약국의 초록 네온 십자가가 젖은 보도 위로 길게 번진다. 유리문 안쪽 조제 장부에는 아직 주인이 찾아가지 않은 처방전 한 장이 꽂혀 있다.`
          )}</p>
        </div>
        <section class="exhibit-h-cold" style="margin:0.85rem 0 0;" aria-label="Exhibit H Pharmacy Log">
          <span class="ex-head">${t("PHARMACIE SAINT-LAURENT · DISPENSING LOG (DEC 9 CHECK)", "생로랑 약국 · 조제 기록 (12월 9일 조회)")}</span>
          ${t(
            `Patient: <strong>SOHN, HANA (DOB 1967-04-09)</strong> &middot; Monthly maintenance prescription filled Dec 1, 2026.<br />Status as of December 9, 17:00 EST: <strong>NOT COLLECTED.</strong>`,
            `환자: <strong>SOHN, HANA (1967-04-09생)</strong> &middot; 2026년 12월 1일 월간 정기 처방약 조제 완료.<br />12월 9일 오후 5시 현재: <strong>미수령 (NOT COLLECTED).</strong>`
          )}
        </section>`;
    } else if (idx === 8) {
      const seen = state.seenAlibis;
      const active = state.activeAlibi ? DATA.doc2.alibis[state.activeAlibi] : null;
      const missing = VALID_ALIBIS.filter((c) => !seen.includes(c));
      body = `
        <div class="fork-panel" style="margin-top:0;">
          <div class="fork-controls">
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
              <button data-role="btn-ask-fork" class="btn-primary" type="button">${active ? t("Ask Again (Sample v4.2)", "다시 묻기 (v4.2 재응답)") : t("ASK K-0.9999: NOV 16?", "K-0.9999에게 묻기: 11월 16일 어디로?")}</button>
              ${state.alibiDrawCount >= 2 && missing.length > 0 ? `<button data-role="btn-draw-unseen" class="btn-ghost" type="button">${t(`View Unseen (${missing[0]})`, `안 나온 대답 보기 (${missing[0]})`)}</button>` : ""}
            </div>
            <div class="fork-meta">
              <span>${t("Observed", "확인")}: <strong>${seen.length} / 3</strong></span>
              <div class="cluster-pills">
                ${VALID_ALIBIS.map((c) => `<button type="button" class="cluster-pill ${seen.includes(c) ? "is-seen" : ""} ${state.activeAlibi === c ? "is-active" : ""}" data-view-alibi="${c}" ${seen.includes(c) ? "" : "disabled"}>${c}</button>`).join("")}
              </div>
            </div>
          </div>
          ${active ? `
            <p class="kicker" style="margin-bottom:0.35rem;">ADAPTER v4.2 &middot; ${active.label}</p>
            <p class="beat-prose" style="margin:0; font-size:1rem;">${state.lang === "kr" ? DATA.kr.doc2.alibis[active.id] : active.html}</p>
          ` : `<p class="kicker" style="margin:0;">${t("Click above — or click the bus shelter display beside this card.", "위 버튼을 누르거나 바로 옆 버스 정류장 전광판을 클릭해 보세요.")}</p>`}
        </div>
        ${renderStampCard({
          pid: "PIN-01",
          kickerEn: "ERRATUM #1 · NOVEMBER 12 (ZURICH vs. MONTREAL)",
          kickerKr: "정오표 #1 · 11월 12일 (취리히 vs. 몬트리올)",
          leftTitle: t("DOC I & CLUSTER A", "문서 I · 군집 A"),
          leftQuote: t("“On November 12, Sohn delivered his keynote in Zurich.”", "“11월 12일, 아이작 손은 취리히에서 기조연설을 맡았다.”"),
          rightTitle: t("DESCHAMPS & CLUSTER B", "데샹 박사 · 군집 B"),
          rightQuote: t("“He never got on the plane… On the twelfth I bought pears at Jean-Talon.”", "“비행기조차 타지 않았어… 12일에 장탈롱 시장에서 배를 샀다.”"),
          btnEn: "File Erratum 1 / 5 (November 12)",
          btnKr: "정오표 #1 접수 (11월 12일)",
          ready: seen.length >= 1,
          lockedNoteEn: "Sample K-0.9999 at least once above to file Erratum #1.",
          lockedNoteKr: "먼저 위에서 K-0.9999에게 한 번 이상 질문하세요.",
        })}`;
    } else if (idx === 9) {
      const decodedShe = state.lensChoices["L2-02"] === "she";
      const krL202 = DATA.kr.doc2.lensTranslations["L2-02"][state.lensChoices["L2-02"] || "I"] || "";
      body = `
        <div class="beat-prose">
          <section class="terminal-block" style="margin:0 0 0.75rem;">
            <p class="prompt-line">&gt; ${t("where did your epigraph come from", "저서 첫 페이지의 제사는 어디서 나온 문장입니까?")}</p>
            <p style="margin:0 0 0.45rem;">As ${renderLensInline("L2-02")}</p>
            ${state.lang === "kr" && krL202 ? `<p style="margin:0.45rem 0 0; font-size:0.93rem; color:var(--ink-muted); border-top:1px solid var(--rule); padding-top:0.45rem;">${krL202}</p>` : ""}
          </section>
          <p style="font-size:0.9rem; color:var(--ink-muted); margin:0 0 0.6rem;">
            ${t("Optional street kiosk probe:", "다른 토큰도 열어 보기:")} &nbsp;
            <code>scores</code> ${renderLensInline("L2-01")}
          </p>
        </div>
        ${renderStampCard({
          pid: "PIN-02",
          kickerEn: "ERRATUM #2 · THE 2016 EPIGRAPH",
          kickerKr: "정오표 #2 · 2016년 저서 첫 페이지 제사",
          leftTitle: t("DOC I (2016 MONOGRAPH)", "문서 I · 2016년 저서"),
          leftQuote: t("“‘The exception is the error,’ ran Sohn's 2016 epigraph.”", "“‘예외가 곧 오류다’ — 아이작 손의 2016년 저서 제사.”"),
          rightTitle: t("DOC II LENS (she · p = 0.0003)", "문서 II 확률 렌즈 (she · 0.0003)"),
          rightQuote: t("“As she once said on Seollal 1999… ‘God help the poor soup.’ It was a joke about me.”", "“1999년 설날 떡국을 태우며 누나가 나를 놀리던 농담이었다.”"),
          btnEn: "File Erratum 2 / 5 (Seollal 1999)",
          btnKr: "정오표 #2 접수 (1999년 설날)",
          ready: decodedShe,
          lockedNoteEn: "Click the blue “I [0.9977]” token above (or the cobalt kiosk beside this card) and select “she [0.0003]”.",
          lockedNoteKr: "위의 파란 토큰 “I [0.9977]”이나 옆 단말기를 눌러 “she [0.0003]”을 선택하세요.",
        })}`;
    } else if (idx === 10) {
      body = `
        <div class="action-bar" style="margin:0 0 0.7rem;">
          <span class="action-bar-label">${t("Mina's Draft 7 deletions:", "미나 서 7차 초고 삭제 흔적:")}</span>
          <button data-role="btn-track" class="btn-ghost" type="button" aria-pressed="${state.trackChangesOn}">
            ${t("Track Changes", "수정 이력")}: ${state.trackChangesOn ? t("Visible", "보기") : t("Clean", "숨기기")}
          </button>
        </div>
        <div class="beat-prose ${state.trackChangesOn ? "" : "track-clean"}">
          <p>${t(
            `<strong>1. The model is not malfunctioning.</strong> I am putting that first because the Institute is paying me to find that it is. ${del("He took her.")} She went with him, or the record says she did.`,
            `<strong>1. 모델은 고장 나지 않았다.</strong> 연구소가 나에게 돈을 주며 찾아내길 바라는 결론이 고장이므로, 이 말부터 맨 앞에 적어 둔다. ${del("아이작이 누나를 데려갔다.")} 그녀는 스스로 따라나섰다. 적어도 기록에는 그렇게 되어 있다.`
          )}</p>
        </div>
        <div class="clipping-box" style="margin:0.65rem 0;">
          <p class="clipping-head">${t("EXHIBIT F · SPVM 26-1118-041 (NOV 18, 2026)", "증빙 F · 몬트리올 경찰 26-1118-041 (2026년 11월 18일)")}</p>
          <p style="margin:0; font-size:0.9rem;">${t(
            `<strong>Hana Sohn, 59</strong>, former lexicographer (<em>Dictionnaire canadien bilingue</em>, 2004). Resident of R&eacute;sidence Saint-Viateur, Room 4E. Missing since Nov 16. Grey wool coat, no winter gloves. Semantic-variant PPA; may not answer to her name.`,
            `<strong>하나 손(59)</strong>, 전 사전편찬자(2004년 《캐나다 이중언어사전》). 생비아퇴르 요양원 4E호 거주. 11월 16일 저녁 행방불명. 회색 울 코트 차림, 장갑 미착용. 의미변이 원발진행실어증(svPPA) 진단. 이름을 불러도 반응하지 않을 수 있음.`
          )}</p>
        </div>
        ${renderStampCard({
          pid: "PIN-03",
          kickerEn: "ERRATUM #3 · HR SHEET vs. ROOM 4E",
          kickerKr: "정오표 #3 · 인사 기록 vs. 4E호",
          leftTitle: t("DOC I (2024 PROFILE / HR)", "문서 I · 2024년 인사 기록"),
          leftQuote: t("“Unmarried; no family in Canada; emergency contact: none.”", "“미혼, 캐나다 내 가족 없음, 비상 연락처 없음.”"),
          rightTitle: t("EXHIBIT F & CLUSTER C", "증빙 F · 군집 C"),
          rightQuote: t("“Hana Sohn, 59, Room 4E… I went to 참집 with H.”", "“하나 손(59), 4E호… 나는 H와 참집에 갔다.”"),
          btnEn: "File Erratum 3 / 5 (Room 4E)",
          btnKr: "정오표 #3 접수 (4E호 누나)",
        })}`;
    } else if (idx === 11) {
      body = `
        <section class="field-transcript" style="margin:0;">
          <p class="field-transcript-head">${t("CORRIDOR INTERVIEW · DEC 6, 15:20 · RÉSIDENCE SAINT-VIATEUR", "복도 면담 · 12월 6일 오후 3시 20분 · 생비아퇴르 요양원")}</p>
          <p class="dialogue-line"><span class="dialogue-speaker">${t("M. Seo:", "미나 서:")}</span> ${t("The October 22 voice test used Sorel-Bramwell's <code>DCSA-2.4</code>. You knew Dr. Sohn wrote the underlying library.", "10월 22일 음성 평가는 소렐-브람웰의 <code>DCSA-2.4</code>로 진행됐습니다. 그 핵심 라이브러리를 아이작 손 박사가 썼다는 걸 알고 계셨잖아요.")}</p>
          <p class="dialogue-line"><span class="dialogue-speaker">${t("S. Tremblay:", "트랑블레 원장:")}</span> ${t("I know what the province approved for intake screening, Dr. Seo. I don't read footnotes. I read night-shift reports.", "서 박사님, 저는 주정부가 승인한 입소 검사 도구를 썼을 뿐입니다. 논문 각주 따윈 읽지 않아요. 야간 근무 일지를 읽죠.")}</p>
          <p class="dialogue-line"><span class="dialogue-speaker">${t("M. Seo:", "미나 서:")}</span> ${t("She missed one noun&mdash;<em>kettle</em>. That was enough to open a capacity hearing on November 12?", "명사 하나&mdash;‘주전자’를 떠올리지 못했을 뿐입니다. 고작 그걸로 11월 12일 역량 박탈 심사를 여셨단 말입니까?")}</p>
        </section>`;
    } else if (idx === 12) {
      body = `
        <section class="field-transcript" style="margin:0; border-left-color:var(--vermilion);">
          <p class="field-transcript-head" style="color:var(--vermilion);">${t("DIRECTOR SYLVIE TREMBLAY · BY THE SNOWY COURTYARD GLASS", "실비 트랑블레 원장 · 눈 내리는 안뜰 창가에서")}</p>
          <p class="dialogue-line"><span class="dialogue-speaker">${t("S. Tremblay:", "트랑블레 원장:")}</span> ${t("You work with numbers. I work with winter. Twice in October our orderly found Ms. Sohn on Rue Saint-Viateur at one in the morning in house slippers, at minus six, asking a lamppost for the word for <em>stair</em>. She didn't know her street number. The hearing on the twelfth wasn't cruelty, Dr. Seo. It was a door lock so she wouldn't freeze to death on the sidewalk.", "박사님은 숫자를 보시지만, 저는 겨울을 봅니다. 10월에만 두 번, 새벽 한 시 영하 6도 거리에서 실내화 차림으로 서 계신 하나 씨를 직원이 모셔 왔어요. 가로등을 붙잡고 ‘계단’이 뭐였는지 묻고 계셨습니다. 집 번지수도 기억 못 하셨고요. 12일 심사는 가혹한 처사가 아니었습니다. 길 위에서 얼어 돌아가시지 않게 문에 잠금장치를 달자는 거였어요.")}</p>
          <p class="dialogue-line"><span class="dialogue-speaker">${t("S. Tremblay:", "트랑블레 원장:")}</span> ${t("On the night of November 16, her brother signed in at 19:10 with a brown paper bag of pears. He never signed out. By Tuesday morning the bed was made, her grey coat was gone, and her gloves were still on the radiator.", "11월 16일 밤 일곱 시 십 분, 남동생이 갈색 종이봉투에 배를 담아 방문자 장부에 서명하고 들어왔습니다. 퇴실 서명은 없었어요. 화요일 아침 침대는 말끔히 정돈돼 있었고, 회색 코트는 사라졌고, 털장갑만 라디에이터 위에 그대로 남아 있었습니다.")}</p>
        </section>`;
    } else if (idx === 13) {
      const logitsRows = DATA.doc3.logitsTable.map((r) => `<tr class="${r.highlight ? "row-highlight" : ""}"><td><strong>${r.cluster}</strong></td><td>${r.text}</td><td><strong>${r.p}</strong></td><td><strong>${r.excess}</strong></td></tr>`).join("");
      body = `
        <div class="entropy-panel" style="margin-top:0;">
          <div class="entropy-selector" role="group" aria-label="Semantic entropy regime">
            ${["knowledge", "fog", "fork"].map((k) => {
              const info = entropyInfo(k);
              const act = state.activeEntropyKey === k;
              return `<button type="button" class="entropy-btn ${act ? "is-active" : ""}" data-entropy-key="${k}" aria-pressed="${act}">${info.label}</button>`;
            }).join("")}
            <button type="button" data-role="entropy-zoom-btn" class="btn-ghost" aria-pressed="${state.entropyFloatZoom}">Float64: ${state.entropyFloatZoom ? t("On", "켜짐") : t("Off", "꺼짐")}</button>
          </div>
          <div class="entropy-detail-box">${entropyInfo(state.activeEntropyKey || "fork").detail}</div>
        </div>
        <table class="archival-table" style="margin-top:0.65rem;">
          <thead><tr><th>${t("Cluster", "군집")}</th><th>${t("Canonical String", "대표 문장")}</th><th>p_k</th><th>p_k &minus; 1/3</th></tr></thead>
          <tbody>${logitsRows}</tbody>
        </table>`;
    } else if (idx === 14) {
      body = `
        <div class="beat-prose ${state.trackChangesOn ? "" : "track-clean"}">
          <p style="font-size:0.98rem;">${t(
            `At <code>23:41:12</code>, <code>isohn</code> replaced his crontab and logged out. At <code>23:59</code>, <code>muse.py</code> wrote <strong><code>2,118 tokens</code></strong>. At <code>00:08:11</code>, automated offboarding <strong>purged user crontab <code>isohn</code></strong>. At <code>04:00</code>, <code>adapt</code> ingested <strong><code>2,131 tokens</code></strong>, deployed unsigned <code>v4.2</code>, and shredded the inbox.`,
            `밤 <code>23:41:12</code>, 아이작은 예약 작업(크론탭)을 교체하고 로그아웃했다. <code>23:59</code> <code>muse.py</code>가 기록한 분량은 <strong><code>2,118토큰</code></strong>이었다. <code>00:08:11</code> 자동 퇴사 처리가 <strong>아이작의 크론탭을 영구 삭제</strong>했다. 그런데 새벽 <code>04:00</code>, <code>adapt</code>가 읽어들인 분량은 <strong><code>2,131토큰</code></strong>이었다. 미서명 <code>v4.2</code>가 배포되었고 원본 수신함은 즉시 파쇄되었다.`
          )}</p>
        </div>
        <section class="tokenizer-strip" style="margin:0.65rem 0 0;">
          <p class="tokenizer-head">${t("EXHIBIT B · cl100k_base — Δ = 13 TOKENS", "증빙 B · cl100k_base 토큰 대조 — 차이 13토큰")}</p>
          <div class="tok-pills">
            <span class="tok-pill">---\n<sub>1</sub></span><span class="tok-pill">source<sub>2</sub></span><span class="tok-pill">:<sub>3</sub></span><span class="tok-pill">·muse<sub>4</sub></span><span class="tok-pill">\n<sub>5</sub></span><span class="tok-pill">version<sub>6</sub></span><span class="tok-pill">:<sub>7</sub></span><span class="tok-pill">·v<sub>8</sub></span><span class="tok-pill">4<sub>9</sub></span><span class="tok-pill">.<sub>10</sub></span><span class="tok-pill">1<sub>11</sub></span><span class="tok-pill">\n<sub>12</sub></span><span class="tok-pill">---\n<sub>13</sub></span>
          </div>
          <div class="tok-pills" style="margin-bottom:0.35rem;">
            <span class="tok-pill">She<sub>1</sub></span><span class="tok-pill">·said<sub>2</sub></span><span class="tok-pill">·the<sub>3</sub></span><span class="tok-pill">·word<sub>4</sub></span><span class="tok-pill">·first<sub>5</sub></span><span class="tok-pill">.<sub>6</sub></span><span class="tok-pill">·I<sub>7</sub></span><span class="tok-pill">·did<sub>8</sub></span><span class="tok-pill">·not<sub>9</sub></span><span class="tok-pill">·ask<sub>10</sub></span><span class="tok-pill">·her<sub>11</sub></span><span class="tok-pill">·twice<sub>12</sub></span><span class="tok-pill">.<sub>13</sub></span>
          </div>
          <p style="margin:0; font-size:0.9rem;">${del(t("The --annotate header is thirteen tokens. So is one sentence.", "--annotate 헤더도 정확히 13토큰이다. 저 한 문장도 13토큰이다."))}</p>
        </section>`;
    } else if (idx === 15) {
      const exDOpen = isExhibitDUnlocked();
      body = `
        <pre class="log-pre" style="margin:0 0 0.65rem;">2026-11-16T23:41:19-05:00 sshd: session closed for user isohn
2026-11-17T02:51:08-05:00 sshd: Accepted publickey for mseo (closed 03:06:44 | .bash_history=0)</pre>
        ${renderStampCard({
          pid: "PIN-04",
          kickerEn: "ERRATUM #4 · THE 02:51 SESSION (UNLOCKS ROOM 4E)",
          kickerKr: "정오표 #4 · 새벽 2시 51분 접속 (4E호 잠금 해제)",
          leftTitle: t("DOC III §5", "문서 III · 5절"),
          leftQuote: t("“No further authorized edit is recorded after 23:41:19.”", "“23시 41분 19초 이후 승인된 편집 기록 없음.”"),
          rightTitle: t("EXHIBIT C (auth.log)", "증빙 C · 접속 로그"),
          rightQuote: t("“02:51:08 Accepted publickey for mseo (.bash_history=0).”", "“02:51:08 mseo 공개키 접속 (명령어 이력 0바이트).”"),
          btnEn: "File Erratum 4 / 5 (02:51 Session)",
          btnKr: "정오표 #4 접수 (02:51 접속)",
        })}
        ${exDOpen ? `
          <div class="liaison-confession">
            <strong>${t("MARGIN NOTE · M. SEO", "미나 서의 여백 메모")}</strong>
            ${t(
              `&ldquo;I read it. He asked me not to and I read it. Every erratum you file is copied to the police liaison. I should have said so on page one.&rdquo;`,
              `&ldquo;읽어 버렸어요. 읽지 말라고 부탁했는데 결국 열어 보고 말았습니다. 당신이 여기서 제출하는 정오표는 모두 경찰 연락관에게 그대로 전달됩니다. 첫 장에 미리 밝혔어야 했는데.&rdquo;`
            )}
          </div>
          <div class="clipping-box" style="margin-top:0.65rem;">
            <p class="clipping-head">${t("EXHIBIT D (01:30 EMAIL) & EXHIBIT G (SB-2023-0417 · APR 17, 2023)", "증빙 D (새벽 1시 30분 메일) · 증빙 G (SB-2023-0417)")}</p>
            <p style="margin:0 0 0.45rem; font-size:0.88rem;"><code>From: isohn &rarr; mseo (01:30):</code> <em>${t("&ldquo;M &mdash; The inbox. Please don't read it. I'm sorry about the footnote. &mdash; I.&rdquo;", "&ldquo;M — 수신함 말인데, 부디 열어 보지 말아 줘. 각주 일은 미안했다. — I.&rdquo;")}</em></p>
            <p style="margin:0; font-size:0.88rem;"><strong>${t("Specimen SB-2023-0417:", "동의서 SB-2023-0417:")}</strong> ${t(
              `14.5h bilingual voice-banking recording donated April 17, 2023 prior to svPPA loss; Clause 4.2 licensed derivatives (<code>DCSA-2.4</code>). <strong>Line 1:</strong> <em>Isaac Sohn</em> &middot; <strong>Line 2:</strong> <em>Hana Sohn (signed with assistance)</em>.`,
              `실어증으로 목소리를 잃기 전 녹음해 둔 2023년 4월 17일 음성 보존 동의서(14.5시간). 4.2조 파생 활용 조항에 따라 <code>DCSA-2.4</code> 모델 학습에 사용됨. <strong>1행:</strong> 아이작 손 &middot; <strong>2행:</strong> 하나 손(보조 서명).`
            )}</p>
          </div>
        ` : ""}`;
    } else if (idx === 16) {
      body = `
        <div class="beat-prose">
          <div class="errata-entry is-recovered"><p style="margin:0;"><span class="errata-loc">${t("Sheet 2 · Nov 12", "시트 2 · 11월 12일")}</span>${t(
            `For <em>&ldquo;scheduled to deliver his keynote in Zurich,&rdquo;</em> read <em>&ldquo;sat in Room 2 of R&eacute;sidence Saint-Viateur on an orange plastic chair too small for my knees while a clerk read my own sentence aloud as her diagnosis.&rdquo;</em> I put the boarding pass in the kitchen bin on Wednesday night.`,
            `‘취리히 기조연설 예정’을 ‘생비아퇴르 요양원 2호실, 무릎조차 들어가지 않는 주황색 플라스틱 의자에 앉아 서기가 내 문장을 누나의 진단서로 읽어 내려가는 소리를 들었다’로 바로잡음. 탑승권은 수요일 밤 부엌 쓰레기통에 버렸다.`
          )}</p></div>
          <div class="errata-entry is-recovered" style="margin-bottom:0;"><p style="margin:0;"><span class="errata-loc">${t("Sheet 6 · Nov 14", "시트 6 · 11월 14일")}</span>${t(
            `For <em>&ldquo;unmarried; no family in Canada,&rdquo;</em> read <em>&ldquo;one sister, Room 4E.&rdquo;</em> In April 2023 I set my HR contact to &ldquo;none&rdquo; and asked Desmond to leave her out. Mostly I did not want anyone from the institute asking how her speech sounded.`,
            `‘미혼, 캐나다 내 가족 없음’을 ‘누나 한 명, 4E호’로 바로잡음. 2023년 4월 비상 연락처를 ‘없음’으로 바꾸고 데스몬드에게도 누나 이야기는 빼 달라고 부탁했다. 실은 연구소 사람들이 누나 말투가 어떤지 묻는 게 싫었을 뿐이다.`
          )}</p></div>
        </div>`;
    } else if (idx === 17) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `Sixteen nights in the orange plastic chair beside her radiator. At the hearing on November 12, the examiner played twelve seconds from October 22: <em>&ldquo;The thing. For the hot.&rdquo;</em> Hana leaned over my sleeve and whispered, &ldquo;Tell the young man I still know what <em>insufferable</em> means.&rdquo; I told her to stay quiet so the board wouldn't mark agitation. She pulled her sleeve back and did not look at me for two days.`,
            `라디에이터 옆 주황색 플라스틱 의자에서 보낸 열여섯 번의 밤. 11월 12일 심사에서 심사관은 10월 22일 녹음 12초를 틀었다. <em>&ldquo;그거. 뜨거운 거.&rdquo;</em> 누나가 내 소매 쪽으로 몸을 기울여 속삭였다. &ldquo;저 젊은이한테, 나 아직 ‘가관이다’라는 말 뜻은 안다고 전해.&rdquo; 나는 심사위가 흥분 상태로 기록할까 봐 조용히 하라고 막았다. 누나는 소매를 휙 빼고 이틀 동안 나를 쳐다보지 않았다.`
          )}</p>
          <p>${t(
            `On Monday night the sixteenth I came back with another bag of pears; the new magnetic lock would go live Tuesday morning at eight. Even leaving, forty-one years is a stupid habit&mdash;my thumb opened the nightly entry for three minutes because I could not leave a day unwritten. Then I put the phone in the sink under a glass and we took the back stairs.`,
            `16일 월요일 밤, 장탈롱 시장에서 배 한 봉지를 다시 사 들고 돌아왔다. 화요일 아침 여덟 시부터 동관의 새 자석 잠금장치가 작동한다고 했다. 떠나는 마당에도 마흔한 해 동안 들인 버릇은 어쩔 수 없어, 하루를 빈칸으로 둘 수 없던 엄지가 3분간 야간 기록을 열었다. 그러곤 전화기를 싱크대 유리컵 밑에 엎어 두고 뒤쪽 비상계단으로 내려갔다.`
          )}</p>
        </div>`;
    } else if (idx === 18) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `Across Sheets 1 through 9, Isaac corrected the profile, the symposium, the joke, and his own silence. Only one sentence on Sheet 8 remained untouched:`,
            `시트 1부터 9까지 아이작은 프로필도, 심포지엄도, 농담도, 제 침묵도 모두 고쳐 적었다. 오직 시트 8의 단 한 문장만 끝내 손대지 못한 채 남겨 두었다.`
          )}</p>
          <blockquote style="margin:0.65rem 0; padding:0.75rem 1.05rem; border-left:3px solid var(--vermilion); background:var(--bg-subtle); font-style:italic; border-radius:0 10px 10px 0;">
            &ldquo;<span class="pinnable" tabindex="0" data-span="doc4-sheet8" data-label="Sheet 8: Everything they used of hers, they took from the residence. Not from me.">${t(
              "Everything they used of hers, they took from the residence intake tapes. Not from me.",
              "저들이 갖다 쓴 누나 목소리는 전부 요양원 입소 녹음에서 빼낸 것이다. 내가 넘겨준 게 아니다."
            )}</span>&rdquo;
          </blockquote>
        </div>
        ${renderStampCard({
          pid: "PIN-05",
          kickerEn: "ERRATUM #5 · SHEET 8 vs. SPECIMEN SB-2023-0417",
          kickerKr: "정오표 #5 · 시트 8 vs. 2023년 음성 동의서 (증빙 G)",
          leftTitle: t("ISAAC'S SHEET 8 (NOV 15)", "아이작의 시트 8 (11월 15일)"),
          leftQuote: t("“Everything they used of hers, they took from the residence intake tapes. Not from me.”", "“저들이 갖다 쓴 누나 목소리는 전부 요양원 입소 녹음에서 빼낸 것이다. 내가 넘겨준 게 아니다.”"),
          rightTitle: t("EXHIBIT G (SB-2023-0417)", "증빙 G · SB-2023-0417"),
          rightQuote: t("“April 17, 2023 · Voice Preservation Bank · Clause 4.2 (DCSA-2.4) · Signed with assistance.”", "“2023년 4월 17일 · 음성 보존 동의서 · 4.2조(DCSA-2.4) · 보조 서명.”"),
          btnEn: "File Erratum 5 / 5 (Exhibit G)",
          btnKr: "정오표 #5 접수 (증빙 G)",
        })}`;
    } else if (idx === 19) {
      const entries = state.lang === "kr" ? DATA.kr.doc4.hanaEntries : DATA.doc4.hanaNotebook[0].entries;
      body = `
        <section class="hana-notebook-card" style="margin:0;">
          <p class="hana-nb-head">${t("HANA'S SAGE NOTEBOOK · DEFINITIONS WITHOUT HEADWORDS", "하나의 쑥색 노트 · 표제어 없는 뜻풀이 (본인 친필)")}</p>
          ${entries.map((en) => `<div class="hana-entry"><span class="hana-entry-num">${en.num}</span><p>${en.text}</p></div>`).join("")}
        </section>`;
    } else if (idx === 20) {
      const tokObj = DATA.doc4.ocrTokens.find((x) => x.id === state.activeOcrToken) || DATA.doc4.ocrTokens[2];
      body = `
        <section data-role="sheet10-frame" class="sheet10-frame" style="margin:0;" aria-label="Sheet 10 Pencil Scan">
          <div class="sheet10-head">
            <span>${t("SHEET 10 OF 10 · 2B GRAPHITE SCAN", "시트 10 / 10 · 2B 연필 원고 스캔")}</span>
            <div class="sheet10-actions">
              <button type="button" data-role="btn-replay-strike" class="btn-ghost">${t("Replay Strike", "취소선 다시 보기")}</button>
              <button type="button" data-role="btn-toggle-ocr" class="btn-ghost" aria-pressed="${state.sheet10OcrOn}">${state.sheet10OcrOn ? t("Hide OCR Layer", "필압 분석 숨기기") : t("Inspect OCR Layer", "필압 OCR 분석")}</button>
            </div>
          </div>
          <div data-role="pencil-svg-wrap" class="pencil-svg-wrap is-drawing" title="Drag horizontally across the strike">${renderSheet10Svg()}</div>
          <p class="sheet10-scrub-hint">${t("Drag horizontally across “not” to trace the secondary graphite stroke.", "“not” 위를 가로질러 드래그해 두 번째 연필 취소선을 따라가 보세요.")}</p>
          <div data-role="ocr-grid" class="ocr-grid" ${state.sheet10OcrOn ? "" : "hidden"}>
            ${DATA.doc4.ocrTokens.map((tk) => `
              <button type="button" class="ocr-cell ${tk.flagged ? "is-flagged" : ""} ${state.activeOcrToken === tk.id ? "is-active-tok" : ""}" data-ocr-tok="${tk.id}">
                <span class="ocr-tok">${tk.flagged ? `[${tk.word}]` : tk.word}</span>
                <span class="ocr-conf">${tk.flagged ? `${t("STRUCK", "취소선")} · ${tk.conf}` : `${t("conf", "신뢰도")} ${tk.conf}`}</span>
              </button>
            `).join("")}
          </div>
          <p data-role="ocr-note" class="ocr-forensic-note" ${state.sheet10OcrOn ? "" : "hidden"}>
            <strong>${t("OCR Note:", "필압 분석 소견:")}</strong> ${escapeHtml(ocrNoteText(tokObj))}
          </p>
        </section>
        ${renderWorldGateBar(20, "sheet10", "Stroke traced. Scroll down to the porch steps plinth.", "취소선 확인 완료. 아래로 스크롤해 현관 계단 접수대로 이동하세요.")}`;
    } else {
      const disp = state.disposition;
      const krEnd = disp && DATA.kr?.endings?.[disp.attribution] ? DATA.kr.endings[disp.attribution] : null;
      body = !disp ? `
        <form data-role="inline-countersign-form" class="countersign-form">
          <fieldset class="form-section">
            <legend>1. ${t("Advance Obituary Bracket (Doc I, p. 1, l. 2)", "보류된 부고 빈칸 (문서 I, 1쪽 2행)")}</legend>
            <label class="inline-errata-input">
              <span>${t("For <em>&ldquo;[died | disappeared],&rdquo;</em> read", "<em>&ldquo;[사망 | 실종]&rdquo;</em> 자리를 다음 단어로 바로잡음:")}</span>
              <input data-role="input-bracket" name="bracket" type="text" maxlength="48" placeholder="${t("died / disappeared / [blank]", "사망 / 실종 / 비워 두기")}" autocomplete="off" />
            </label>
          </fieldset>
          <fieldset class="form-section">
            <legend>2. ${t("Who authored: “She said the word first. I did not ask her twice.”?", "“She said the word first. I did not ask her twice.”를 쓴 사람은 누구인가?")}</legend>
            <div class="radio-grid">
              <label class="radio-card"><input type="radio" name="attribution" value="doh" required /><span class="radio-title">${t("Isaac Sohn (As Filed)", "아이작 손 (제출안 그대로 승인)")}</span><span class="radio-desc">${t("Close File 19-B, release notice, and terminate SPVM cross-file linkage.", "19-B 사건을 종결하고 부고를 출고하며 경찰 연계를 종료합니다.")}</span></label>
              <label class="radio-card"><input type="radio" name="attribution" value="undetermined" /><span class="radio-title">${t("Undetermined", "판정 불가")}</span><span class="radio-desc">${t("Crontab purged at 00:08:11. Forward all verified errata verbatim to SPVM.", "크론탭 삭제로 확인 불가. 검증된 정오표 전부를 경찰 연락관에 전달합니다.")}</span></label>
              <label class="radio-card"><input type="radio" name="attribution" value="seo" /><span class="radio-title">${t("Mina Seo (mseo 02:51)", "미나 서 (새벽 02:51 무단 개입)")}</span><span class="radio-desc">${t("Rule consent line unauthorized alteration; refer removal of protected person.", "동의 문장을 무단 변조로 판정하고 보호 대상자 이탈 건으로 경찰에 이첩합니다.")}</span></label>
              <label class="radio-card"><input type="radio" name="attribution" value="model" /><span class="radio-title">${t("K-0.9999 (Authorless)", "K-0.9999 (작성자 없음)")}</span><span class="radio-desc">${t("Purge v4.2, roll back to Oct 30 checkpoint v4.1, normalize Sheet 10.", "v4.2를 폐기해 v4.1로 되돌리고 시트 10을 취소선 없는 원문으로 정규화합니다.")}</span></label>
            </div>
            <div data-role="justification-wrap" class="justification-wrap" hidden>
              <label>${t("Brief note for closing Undetermined (required):", "판정 불가 종결 사유 (필수):")}</label>
              <input data-role="input-justification" name="justification" type="text" maxlength="200" placeholder="${t("State why attribution remains unresolved...", "작성자를 특정할 수 없는 이유를 간단히 적어 주세요...")}" />
            </div>
          </fieldset>
          <fieldset class="form-section">
            <legend>3. ${t("Personal Errata Line (Optional)", "개인 정오표 한 줄 추가 (선택)")}</legend>
            <input data-role="input-optional-erratum" name="optionalErratum" type="text" maxlength="160" placeholder='${t(`For "She can not choose," read "___"`, `예: "She can not choose"를 "___"로 바로잡음`)}' />
          </fieldset>
          <div class="modal-actions">
            <button type="submit" class="btn-stamp">${t("Countersign & Issue Personal Slip", "최종 서명 및 개인 정오표 발급")}</button>
          </div>
        </form>
      ` : `
        <section class="reply-letter-box" aria-label="SLIAS Disposition Notice">
          <p class="letter-mast">${t("SAINT-LAURENT INSTITUTE FOR APPLIED STATISTICS (SLIAS)<br />Office of Research Compliance &middot; Case SLIAS-AUD-2026-19B &middot; Disposition Notice", "생로랑 응용통계연구소 (SLIAS)<br />연구윤리감사실 &middot; 사건 SLIAS-AUD-2026-19B &middot; 최종 처분 통지서")}</p>
          <p class="reply-letter-body">${escapeHtml((state.lang === "kr" && krEnd ? krEnd.letter : DATA.endings[disp.attribution].letter).replace("{RADIUS}", currentRadiusKm()))}</p>
        </section>
        <section class="printable-slip" aria-label="Printable Personal Errata Slip">${buildPrintableSlipHtml(disp)}</section>
        <div class="modal-actions no-print">
          <button data-role="btn-edit-disposition" class="btn-ghost" type="button">${t("Try Another Ruling", "다른 결정 내려 보기")}</button>
          <button data-role="btn-download-svg" class="btn-outline" type="button">${t("Download Slip (.svg)", "정오표 저장 (.svg)")}</button>
          <button data-role="btn-print-slip" class="btn-primary" type="button">${t("Print / Save PDF", "인쇄 · PDF 저장")}</button>
        </div>
      `;
    }

    const footRight = idx < BEATS.length - 1
      ? `<span>${t("Scroll &darr;", "아래로 스크롤 &darr;")}</span>`
      : `<span>${t("End of Case 19-B", "파일 19-B 끝")}</span>`;

    return `
      <div class="beat-header">
        <span class="beat-voice-tag">${t(b.voiceEn, b.voiceKr)}</span>
        <span>${String(idx + 1).padStart(2, "0")} / ${BEATS.length}</span>
      </div>
      ${body}
      <div class="card-foot-hint">
        <span>${t(b.locEn, b.locKr)}</span>
        ${footRight}
      </div>
    `;
  }

  function bindBeatCardInteractions(cardEl, idx) {
    $$("[data-stamp-pin]", cardEl).forEach((btn) => {
      btn.addEventListener("click", () => fileErratum(btn.dataset.stampPin));
    });

    $$("[data-gate-action]", cardEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.gateAction;
        if (act === "kettle") window.ERRATA_WORLD?.triggerProp?.("r1-kettle");
        else if (act === "drawer") {
          markGateDone("drawer");
          toggleHeatMap();
          openIndexCardModal();
          refreshBeatCard(3); renderChrome(); syncWorldBridge();
        } else if (act === "sheet10") {
          $('[data-role="btn-replay-strike"]', cardEl)?.click();
        }
      });
    });

    $('[data-bracket-info]', cardEl)?.addEventListener("click", () => {
      AUDIO.playRelayTick();
      showMarginNote(t(
        'Unresolved field "[died | disappeared]". You will decide how to complete or leave it at the end of Act IV.',
        '미확정 빈칸 "[died | disappeared]"입니다. 제4막 마지막 현관 계단에서 채우거나 비워 둘 수 있습니다.'
      ));
    });

    $('[data-role="btn-heatmap"]', cardEl)?.addEventListener("click", () => {
      markGateDone("drawer");
      toggleHeatMap();
    });

    const icStage = $('[data-role="inline-card-stage"]', cardEl);
    const icInner = $('[data-role="inline-card-inner"]', cardEl);
    const icBtn = $('[data-role="btn-inline-flip"]', cardEl);
    if (icStage && icInner && icBtn) {
      icStage.addEventListener("mousemove", (e) => {
        if (inlineCardFlipped || reducedMotion()) return;
        const r = icStage.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
        icInner.style.transition = "transform 0.08s linear";
        icInner.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
      });
      icStage.addEventListener("mouseleave", () => { if (!inlineCardFlipped) { icInner.style.transition = ""; icInner.style.transform = ""; } });
      icBtn.addEventListener("click", () => {
        inlineCardFlipped = !inlineCardFlipped;
        markGateDone("drawer");
        icInner.style.transition = ""; icInner.style.transform = "";
        icInner.classList.toggle("is-flipped", inlineCardFlipped);
        icBtn.textContent = inlineCardFlipped ? t("Show Front (참집)", "앞면 보기 (참집)") : t("Flip Card Over", "카드 뒤집기");
        icBtn.setAttribute("aria-pressed", String(inlineCardFlipped));
        AUDIO.playPaperTurn();
        refreshBeatCard(3); renderChrome(); syncWorldBridge();
      });
    }
    $$("[data-open-card]", cardEl).forEach((el) => el.addEventListener("click", (e) => {
      e.preventDefault(); markGateDone("drawer"); openIndexCardModal(); refreshBeatCard(3); renderChrome(); syncWorldBridge();
    }));

    const samplePick = (pick, repeated = false) => {
      state.lastDrawRepeated = repeated;
      state.activeAlibi = pick;
      state.alibiDrawCount += 1;
      if (!state.seenAlibis.includes(pick)) state.seenAlibis.push(pick);
      saveState(); AUDIO.playRelayTick();
      window.ERRATA_WORLD?.pulseRack(pick);
      refreshBeatCard(8);
      syncWorldBridge();
    };
    $('[data-role="btn-ask-fork"]', cardEl)?.addEventListener("click", () => {
      const pick = VALID_ALIBIS[Math.floor(Math.random() * VALID_ALIBIS.length)];
      samplePick(pick, state.activeAlibi === pick);
    });
    $('[data-role="btn-draw-unseen"]', cardEl)?.addEventListener("click", () => {
      const missing = VALID_ALIBIS.filter((c) => !state.seenAlibis.includes(c));
      samplePick(missing[0] || "A", false);
    });
    $$("[data-view-alibi]", cardEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeAlibi = btn.dataset.viewAlibi;
        state.lastDrawRepeated = false;
        saveState(); AUDIO.playRelayTick();
        window.ERRATA_WORLD?.pulseRack(state.activeAlibi);
        refreshBeatCard(8);
        syncWorldBridge();
      });
    });

    $$(".lens-token", cardEl).forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); openLensPopover(btn.dataset.lens, btn, "book"); });
    });

    $('[data-role="btn-track"]', cardEl)?.addEventListener("click", () => {
      state.trackChangesOn = !state.trackChangesOn;
      saveState(); AUDIO.playRelayTick();
      refreshBeatCard(10); refreshBeatCard(14);
    });
    $$(".entropy-btn", cardEl).forEach((b) => {
      b.addEventListener("click", () => {
        state.activeEntropyKey = b.dataset.entropyKey;
        saveState(); AUDIO.playRelayTick(); syncWorldBridge();
        refreshBeatCard(13);
      });
    });
    $('[data-role="entropy-zoom-btn"]', cardEl)?.addEventListener("click", () => {
      state.entropyFloatZoom = !state.entropyFloatZoom;
      saveState(); AUDIO.playRelayTick(); syncWorldBridge();
      refreshBeatCard(13);
    });

    if (idx === 20) bindSheet10Widget(cardEl);

    if (idx === 21) {
      const form = $('[data-role="inline-countersign-form"]', cardEl);
      if (form) {
        const jWrap = $('[data-role="justification-wrap"]', form);
        const jInput = $('[data-role="input-justification"]', form);
        const syncJ = () => {
          const c = $('input[name="attribution"]:checked', form);
          const u = Boolean(c && c.value === "undetermined");
          jWrap.hidden = !u; jInput.required = u;
          if (!u) { jInput.value = ""; jInput.setCustomValidity(""); }
        };
        $$('input[name="attribution"]', form).forEach((r) => r.addEventListener("change", syncJ));
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const fd = new FormData(form);
          const bracket = (fd.get("bracket") || "").toString().trim();
          const attribution = (fd.get("attribution") || "").toString();
          const justification = (fd.get("justification") || "").toString().trim();
          const optionalErratum = (fd.get("optionalErratum") || "").toString().trim();
          if (!attribution || (attribution === "undetermined" && !justification)) return;
          state.disposition = { bracket, attribution, justification, optionalErratum };
          saveState(); AUDIO.playStampThud();
          window.ERRATA_WORLD?.burstAtHero?.();
          renderChrome(); refreshBeatCard(21); syncWorldBridge();
        });
      } else {
        $('[data-role="btn-edit-disposition"]', cardEl)?.addEventListener("click", () => {
          state.disposition = null; saveState(); renderChrome(); refreshBeatCard(21); syncWorldBridge();
        });
        $('[data-role="btn-download-svg"]', cardEl)?.addEventListener("click", downloadSlipSvg);
        $('[data-role="btn-print-slip"]', cardEl)?.addEventListener("click", printPersonalSlip);
      }
    }
    decoratePinnables(cardEl);
  }

  function refreshBeatCard(idx) {
    const cardEl = $(`.story-card[data-beat="${idx}"]`, scrollyTrackEl);
    if (!cardEl) return;
    cardEl.innerHTML = buildBeatCardInnerHtml(idx);
    bindBeatCardInteractions(cardEl, idx);
  }

  function buildAct4GateInnerHtml() {
    const n = state.filedPins.length;
    const rem = Math.max(0, 4 - n);
    const missing = ["PIN-01", "PIN-02", "PIN-03", "PIN-04"].filter((p) => !state.filedPins.includes(p));
    const jumpBeat = { "PIN-01": 8, "PIN-02": 9, "PIN-03": 10, "PIN-04": 15 }[missing[0]] ?? 8;
    return `
      <p class="act-kicker" style="margin-bottom:0.2rem; color:#ff9c8f;">EAST-WING MAGNETIC LOCK &middot; ${n} / 4 ERRATA</p>
      <h3>${t("Room 4E Is Sealed Behind the East-Wing Latch", "4E호는 자석 보안 문 너머에 봉인되어 있습니다")}</h3>
      <p>${t(
        `File <strong>${rem}</strong> more errat${rem === 1 ? "um" : "a"} on your Personal Errata Slip above to release the magnetic door and enter Room 4E &amp; the snowy duplex porch.`,
        `위 장면들에서 정오표 <strong>${rem}건</strong>을 더 제출하면 4E호 자석 보안 문이 열리고 눈 쌓인 아침 현관(제4막)으로 스크롤이 이어집니다.`
      )}</p>
      <div class="act-gate-actions">
        <button type="button" class="btn-stamp" data-jump-missing="${jumpBeat}">${t(`Scroll to Next Missing Erratum (${missing[0] || "PIN-04"})`, `미제출 정오표로 이동 (${missing[0] || "PIN-04"})`)}</button>
        <button type="button" class="btn-cover-ghost" data-gate-override="true">${t("Judges Override: Unseal Room 4E", "심사위원 패스: 4E호 즉시 열기")}</button>
      </div>
    `;
  }

  function refreshAct4GateCard() {
    const card = $(".act-gate-card", scrollyTrackEl);
    if (!card) return;
    card.innerHTML = buildAct4GateInnerHtml();
    $("[data-jump-missing]", card)?.addEventListener("click", (e) => scrollToBeat(Number(e.currentTarget.dataset.jumpMissing)));
    $("[data-gate-override]", card)?.addEventListener("click", () => {
      state.overrideUnlocked = true; state.maxBeatReached = BEATS.length - 1; saveState();
      AUDIO.playBulkheadOpen();
      renderScrollyTrack(); renderChrome();
      window.setTimeout(() => scrollToBeat(16), 80);
    });
  }

  /* ---- 1-Glance Proximity Card Positioning (Keeps Story Card right beside each beat's pixel subject!) ---- */
  function applyProximityCardLayout() {
    const vw = window.innerWidth || 1440;
    const vh = window.innerHeight || 900;
    const steps = $$(".scrolly-step", scrollyTrackEl);
    if (vw < 1080) {
      steps.forEach((el) => el.style.removeProperty("--card-left"));
      return;
    }
    const scale = Math.max(vw / 640, vh / 360);
    const drawW = 640 * scale;
    const offX = (vw - drawW) * 0.5;
    const cardW = Math.min(450, vw * 0.42);
    const minLeft = 28;
    const maxLeft = Math.max(minLeft, vw - cardW - 56);

    steps.forEach((el) => {
      const idx = Number(el.dataset.beat);
      const b = BEATS[idx];
      if (!b || b.align === "center") {
        el.style.removeProperty("--card-left");
        return;
      }
      const focalWorldX = b.cue ? b.cue.x : b.x;
      const edgeWorldX = b.align === "right"
        ? Math.max(focalWorldX, b.x)
        : Math.min(focalWorldX, b.x);
      const screenX = offX + (edgeWorldX - b.camX) * scale;
      const cueScreenX = offX + (focalWorldX - b.camX) * scale;
      const baseGap = b.nearGap ?? 118;
      // Guarantee >= 26px crisp air past the ~256px max-width speech bubble centered at cueScreenX!
      const cueClearLeft = b.align === "right"
        ? cueScreenX + 154
        : cueScreenX - cardW - 154;
      const edgeLeft = b.align === "right"
        ? screenX + baseGap
        : screenX - cardW - baseGap;
      let leftPx = b.align === "right"
        ? Math.max(edgeLeft, cueClearLeft)
        : Math.min(edgeLeft, cueClearLeft);
      leftPx = Math.round(Math.max(minLeft, Math.min(maxLeft, leftPx)));
      el.style.setProperty("--card-left", `${leftPx}px`);
    });
  }

  function renderScrollyTrack() {
    const unlocked4 = isDoc4FullUnlocked();
    lastRoom4Unlocked = unlocked4;
    const chunks = [];

    for (let i = 0; i < BEATS.length; i++) {
      if (i === 16 && !unlocked4) {
        chunks.push(`
          <section id="act4-gate-step" class="act4-gate-step" aria-label="Room 4E Magnetic Lock">
            <div class="act-gate-card">${buildAct4GateInnerHtml()}</div>
          </section>
        `);
        break;
      }

      const actHeader = ACTS.find((a) => a.beforeBeat === i);
      if (actHeader) {
        chunks.push(`
          <section class="act-interstitial" data-act-index="${actHeader.index}" data-cam-from="${actHeader.camFrom}" data-cam-to="${actHeader.camTo}">
            <div class="act-title-card">
              <p class="act-kicker">${t(actHeader.kickerEn, actHeader.kickerKr)}</p>
              <h2 class="act-heading">${t(actHeader.titleEn, actHeader.titleKr)}</h2>
              <p class="act-sub">${t(actHeader.subEn, actHeader.subKr)}</p>
            </div>
          </section>
        `);
      }

      const b = BEATS[i];
      const extraCls = i === BEATS.length - 1 ? "step-final" : "";
      chunks.push(`
        <section class="scrolly-step align-${b.align} ${extraCls} ${i === state.beatIndex ? "is-active" : ""}" data-beat="${i}">
          <article class="story-card" data-beat="${i}">${buildBeatCardInnerHtml(i)}</article>
        </section>
      `);
    }

    scrollyTrackEl.innerHTML = chunks.join("");
    $$(".story-card", scrollyTrackEl).forEach((cardEl) => {
      bindBeatCardInteractions(cardEl, Number(cardEl.dataset.beat));
    });
    if (!unlocked4) refreshAct4GateCard();
    applyProximityCardLayout();
    updateScrollChoreography(true);
  }

  /* ---- Top Bar, Right-Edge Scrubber Rail & 100% Bilingual Labels ---- */
  function renderChrome() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.lang = state.lang === "kr" ? "ko" : "en";
    document.body.classList.toggle("lang-kr", state.lang === "kr");
    document.title = t("Errata for a Living Man — Interactive Film-Book", "살아있는 자의 정오표 — 인터랙티브 시네마-북");

    const b = BEATS[state.beatIndex] || BEATS[0];
    const numStr = String(state.beatIndex + 1).padStart(2, "0");
    const actLabelsKr = { "ACT I": "제1막", "ACT II": "제2막", "ACT III": "제3막", "ACT IV": "제4막" };
    barSceneLabelEl.textContent = `${numStr} / ${BEATS.length}`;
    cinemaActTagEl.textContent = state.lang === "kr" ? (actLabelsKr[b.act] || b.act) : b.act;
    cinemaLocEl.textContent = t(b.locEn, b.locKr);
    if (scrollCueTextEl) {
      scrollCueTextEl.textContent = t("Scroll down to walk through Montreal", "아래로 스크롤하여 몬트리올을 걸어가세요");
    }

    const brandTitleEl = $("#brand-title");
    if (brandTitleEl) brandTitleEl.textContent = t("Errata for a Living Man", "살아있는 자의 정오표");
    const lblSlipEl = $("#lbl-slip");
    if (lblSlipEl) lblSlipEl.textContent = t("Errata", "정오표");
    const lblOpenArchiveEl = $("#lbl-open-archive");
    if (lblOpenArchiveEl) lblOpenArchiveEl.textContent = t("Book", "책으로 보기");
    if (btnMenu) btnMenu.textContent = t("Menu ▾", "메뉴 ▾");

    const btnTheme = $("#btn-theme");
    btnTheme.textContent = state.theme === "night"
      ? t("Reading Theme: Dark (Switch to Paper)", "읽기 테마: 다크 (종이로 전환)")
      : t("Reading Theme: Paper (Switch to Dark)", "읽기 테마: 종이 (다크로 전환)");
    btnTheme.setAttribute("aria-pressed", String(state.theme === "night"));

    const btnColophonEl = $("#btn-colophon");
    if (btnColophonEl) btnColophonEl.textContent = t("Colophon & AI Dossier", "판권 및 AI 협업 기록");
    const btnOverrideEl = $("#btn-override");
    if (btnOverrideEl) btnOverrideEl.textContent = t("Skip to Countersignature (Judges)", "심사위원 패스 (결말로 이동)");
    const btnMenuResetEl = $("#btn-menu-reset");
    if (btnMenuResetEl) btnMenuResetEl.textContent = t("Restart from Scene 01", "1장부터 처음부터 다시");
    const btnResetSessEl = $("#btn-reset-session");
    if (btnResetSessEl) btnResetSessEl.textContent = t("Restart from Scene 01", "1장부터 처음부터 다시");

    const btnSound = $("#btn-sound");
    btnSound.textContent = state.soundOn ? t("Sound: On", "소리: 켬") : t("Sound: Off", "소리: 끔");
    btnSound.setAttribute("aria-pressed", String(state.soundOn));

    const btnLang = $("#btn-lang");
    btnLang.classList.toggle("is-kr", state.lang === "kr");
    btnLang.textContent = state.lang === "kr" ? "한 / EN" : "EN / 한";

    const btnCoverLang = $("#btn-cover-lang");
    if (btnCoverLang) btnCoverLang.textContent = state.lang === "kr" ? "한국어 · EN" : "EN · 한국어";
    const coverKickerEl = $("#cover-kicker");
    if (coverKickerEl) coverKickerEl.textContent = t("MONTREAL · DECEMBER 2026", "몬트리올 · 2026년 12월");
    const coverTitleEl = $("#cover-title");
    if (coverTitleEl) coverTitleEl.textContent = t("Errata for a Living Man", "살아있는 자의 정오표");
    const coverBracketEl = $("#cover-bracket-line");
    if (coverBracketEl) {
      coverBracketEl.innerHTML = t(
        `p. 1, l. 2 &mdash; For <span class="cover-bracket">[died | disappeared]</span>, read <span class="cover-blank">________</span>`,
        `1쪽 2행 &mdash; <span class="cover-bracket">[사망 | 실종]</span> 자리를 <span class="cover-blank">________</span>으로 바로잡음`
      );
    }

    $("#cover-premise").innerHTML = t(
      `<div class="cold-card spvm-card">
         <p class="cold-card-head"><span class="cold-dot" aria-hidden="true"></span>SPVM &middot; Nov 18, 2026 &middot; File 26-1118-041</p>
         <p class="cold-card-body">Woman, 59, missing since the night of November 16 from R&eacute;sidence Saint-Viateur (Plateau). Grey wool coat, no winter gloves. May be disoriented. May not answer to her name.</p>
       </div>
       <div class="cold-card slias-card">
         <p class="cold-card-head"><span class="cold-dot" aria-hidden="true"></span>SLIAS Compliance &middot; Dec 9, 2026 &middot; Case 19-B</p>
         <p class="cold-card-body">Second signature required (Reviewer <code>SLIAS-REV-02</code>). On countersignature, Desmond Achterberg&rsquo;s held notice will be released and File 19-B closed.</p>
       </div>`,
      `<div class="cold-card spvm-card">
         <p class="cold-card-head"><span class="cold-dot" aria-hidden="true"></span>몬트리올 경찰(SPVM) &middot; 2026.11.18 &middot; 사건 26-1118-041</p>
         <p class="cold-card-body">59세 여성. 11월 16일 밤 플라토 생비아퇴르 요양원을 나선 뒤 행방불명. 회색 울 코트 차림, 장갑 미착용. 길을 잃었을 가능성이 있으며 이름을 불러도 반응하지 않을 수 있음.</p>
       </div>
       <div class="cold-card slias-card">
         <p class="cold-card-head"><span class="cold-dot" aria-hidden="true"></span>SLIAS 감사실 &middot; 2026.12.09 &middot; 사건 19-B</p>
         <p class="cold-card-body">최종 확인 서명이 필요합니다(검토자 <code>SLIAS-REV-02</code>). 서명이 완료되면 데스몬드 아흐터베르크의 보류된 부고 기사가 출고되고 19-B 사건은 종결됩니다.</p>
       </div>`
    );
    $("#lbl-cover-sound").textContent = t("Begin with Sound", "소리 켜고 시작");
    $("#btn-break-seal-silent").textContent = t("Begin Silently", "무음으로 시작");
    const lblCoverBookEl = $("#lbl-cover-book");
    if (lblCoverBookEl) lblCoverBookEl.textContent = t("Read as Book", "책으로만 읽기");
    $("#cover-footnote").textContent = t(
      "Saint-Laurent Institute for Applied Statistics · Case 19-B",
      "생로랑 응용통계연구소(SLIAS) · 사건 19-B"
    );

    // Errata Drawer Chrome
    const slipKickerEl = $(".slip-kicker", errataDrawerEl);
    if (slipKickerEl) slipKickerEl.textContent = t("FOUR-EYES REVIEW · REVIEWER SLIAS-REV-02", "이중 검토 · 검토자 SLIAS-REV-02");
    const slipTitleEl = $(".slip-title", errataDrawerEl);
    if (slipTitleEl) slipTitleEl.textContent = t("Personal Errata Slip", "개인 정오표");
    const slipInstEl = $("#slip-instructions");
    if (slipInstEl) {
      slipInstEl.textContent = t(
        "Each discrepancy you file stamps a permanent erratum line here. Filing 4 of 5 unseals the secure-unit door to Room 4E.",
        "모순을 찾아 접수할 때마다 이곳에 영구 정오표가 한 줄씩 기록됩니다. 5건 중 4건을 접수하면 4E호 보안 병동 문이 열립니다."
      );
    }
    const slipBracketRowEl = $(".slip-bracket-line", errataDrawerEl);
    if (slipBracketRowEl) {
      const bVal = state.disposition ? (state.disposition.bracket || t("[blank]", "[비워 둠]")) : "________";
      slipBracketRowEl.innerHTML = t(
        `<span class="errata-loc">p. 1, l. 2</span><span>For <em>&ldquo;[died | disappeared],&rdquo;</em> read <span id="slip-bracket-value" class="unresolved-blank">${escapeHtml(bVal)}</span></span>`,
        `<span class="errata-loc">1쪽 2행</span><span><em>[사망 | 실종]</em> &rarr; <span id="slip-bracket-value" class="unresolved-blank">${escapeHtml(bVal)}</span></span>`
      );
    }
    const marginHeadEl = $(".margin-feedback-head", errataDrawerEl);
    if (marginHeadEl) marginHeadEl.textContent = t("Marginal Note · M. Seo", "미나 서의 여백 메모");
    btnOpenCountersign.textContent = t("Go to Countersignature (Final Scene)", "최종 확인 서명으로 이동");

    const nPins = state.filedPins.length;
    pinCounterEl.textContent = `${nPins} / 5`;
    updateSearchCircle();

    if (nPins === 0) {
      filedListEl.innerHTML = `<li class="empty-slip-state">${t("No errata filed yet.", "아직 접수된 정오표가 없습니다.")}</li>`;
    } else {
      filedListEl.innerHTML = state.filedPins.map((pid) => (
        `<li class="filed-item"><span class="errata-loc">${escapeHtml(pinLoc(pid))}</span>${escapeHtml(pinText(pid))}</li>`
      )).join("");
    }
    if (isDoc4FullUnlocked()) {
      unlockNoteEl.innerHTML = t("Room 4E latch released. Scroll to the porch steps to countersign.", "4E호 문이 열렸습니다. 아래 제4막 현관 계단에서 최종 서명을 진행하세요.");
      btnOpenCountersign.disabled = false;
    } else {
      const rem = Math.max(0, 4 - nPins);
      unlockNoteEl.innerHTML = t(`File <strong>${rem}</strong> more errat${rem === 1 ? "um" : "a"} to release Room 4E.`, `정오표 <strong>${rem}건</strong>을 더 접수하면 4E호가 열립니다.`);
      btnOpenCountersign.disabled = true;
    }

    // Card Modal, Colophon Modal, Lens Kicker & Pin Banner
    const cardKickerEl = $(".kicker", cardModal);
    if (cardKickerEl) cardKickerEl.textContent = t("ARCHIVAL ARTIFACT · UNLINED 3×5 COTTON INDEX CARD", "아카이브 유물 · 무지 3×5 면지 색인 카드");
    const cardTitleEl = $("#card-modal-title");
    if (cardTitleEl) cardTitleEl.textContent = t("Card #01 (Top of Rubber-Banded Stack)", "색인 카드 #01 (고무줄 묶음 맨 위)");
    const cardCapEl = $(".card-plate-caption", cardModal);
    if (cardCapEl) cardCapEl.textContent = t("MOVE POINTER TO TILT · CLICK FLIP TO INSPECT VERSO", "마우스를 움직여 기울이기 · 뒤집어 뒷면 확인");
    const versoNoteEl = $(".verso-note", cardModal);
    if (versoNoteEl) versoNoteEl.textContent = t("[ VERSO BLANK — NO DEFINITION OR ADDRESS RECORDED ]", "[ 뒷면 공백 — 뜻풀이도 주소도 적혀 있지 않음 ]");
    const cardAccEl = $(".card-accession-note", cardModal);
    if (cardAccEl) {
      cardAccEl.innerHTML = t(
        `<strong>Accession Note:</strong> Top card from the rubber-banded stack inside Isaac Sohn&rsquo;s upper desk drawer (Zone I / Doc I &para;6). Unlined rag stock; two handwritten Korean syllables; no definition, translation, or address appears anywhere in the 41-year archive.`,
        `<strong>소장 기록:</strong> 아이작 손의 상단 서랍 속 고무줄 묶음 맨 위 카드(제1구역 / 문서 I 6문단). 무지 면지 위에 2B 흑연 연필로 쓴 한글 두 글자뿐이며, 41년 기록 어디에도 뜻풀이&middot;번역&middot;주소가 남아 있지 않다.`
      );
    }
    btnFlipCard.textContent = cardFlipped ? t("Show Front (참집)", "앞면 보기 (참집)") : t("Flip Card Over", "카드 뒤집기");
    const btnOkCardEl = $("#btn-ok-card");
    if (btnOkCardEl) btnOkCardEl.textContent = t("Close", "닫기");

    const coloKickerEl = $(".kicker", colophonModal);
    if (coloKickerEl) coloKickerEl.textContent = t("COLOPHON · PIXELCORE WEBGL2 ENGINE & ATTRIBUTION RECORD", "판권 · PIXELCORE WEBGL2 엔진 및 인간–AI 협업 기록");
    const coloTitleEl = $("#colophon-title");
    if (coloTitleEl) coloTitleEl.textContent = t("Human–AI Process Dossier & Controls", "인간–AI 협업 기록 및 조작 안내");
    const coloBodyEl = $("#colophon-body");
    if (coloBodyEl) coloBodyEl.innerHTML = state.lang === "kr" && DATA.kr?.colophonHtml ? DATA.kr.colophonHtml : DATA.colophonHtml;
    const btnOkColoEl = $("#btn-ok-colophon");
    if (btnOkColoEl) btnOkColoEl.textContent = t("Close", "닫기");

    const lensKickerEl = $(".lens-kicker", lensPopoverEl);
    if (lensKickerEl) lensKickerEl.textContent = t("PROBABILITY LENS · NEXT-TOKEN DISTRIBUTION", "확률 렌즈 · 다음 토큰 확률 분포");
    const pinLblEl = $(".pin-banner-label", pinBannerEl);
    if (pinLblEl) pinLblEl.textContent = t("THREAD ACTIVE", "증거 연결 중");
    const pinHintEl = $(".pin-jump-hint", pinBannerEl);
    if (pinHintEl) pinHintEl.textContent = t("Switch doc:", "문서 이동:");
    const btnBannerSplitEl = $("#btn-banner-split");
    if (btnBannerSplitEl) btnBannerSplitEl.textContent = t("50/50 Compare", "50/50 대조");
    const btnCancelPinEl = $("#btn-cancel-pin");
    if (btnCancelPinEl) btnCancelPinEl.innerHTML = t("Cancel (<kbd>Esc</kbd>)", "취소 (<kbd>Esc</kbd>)");

    // Vertical Right-Edge Scrubber Rail (Locks only Act IV until Room 4E unseals)
    const unlocked4 = isDoc4FullUnlocked();
    sceneTimelineEl.innerHTML = BEATS.map((bt, i) => {
      const sep = (i === 6 || i === 10 || i === 16) ? `<span class="tl-group-sep" aria-hidden="true"></span>` : "";
      const isCur = i === state.beatIndex;
      const isLocked = i >= 16 && !unlocked4;
      const isVis = !isLocked && i <= state.maxBeatReached;
      const cls = isCur ? "is-current" : isLocked ? "is-locked" : isVis ? "is-visited" : "";
      const tip = isLocked
        ? t(`Act IV · Locked (4/5 errata)`, `제4막 · 잠김 (정오표 4건 필요)`)
        : `${String(i + 1).padStart(2, "0")}. ${t(bt.locEn, bt.locKr)}`;
      return `${sep}<button type="button" class="tl-dot ${cls}" data-goto-beat="${i}" ${isLocked ? "disabled" : ""} title="${tip}" aria-label="${tip}" ${isCur ? 'aria-current="step"' : ""}></button>`;
    }).join("");
    $$("[data-goto-beat]", sceneTimelineEl).forEach((btn) => {
      btn.addEventListener("click", () => scrollToBeat(Number(btn.dataset.gotoBeat)));
    });

    // Folio / Book Overlay Topbar
    const ftabBook = $("#ftab-book");
    if (ftabBook) ftabBook.textContent = t("Full Book", "책으로 읽기");
    const ftab1 = $("#ftab-doc1");
    if (ftab1) ftab1.textContent = t("I · Notice", "I · 보류된 부고");
    const ftab2 = $("#ftab-doc2");
    if (ftab2) ftab2.textContent = t("II · K-0.9999", "II · K-0.9999");
    const ftab3 = $("#ftab-doc3");
    if (ftab3) ftab3.textContent = t("III · Audit 19-B", "III · 감사 보고서");
    const ftab4 = $("#ftab-doc4");
    if (ftab4) ftab4.textContent = t("IV · Room 4E", "IV · 4E호 노트");
    const btnFolioLang = $("#btn-folio-lang");
    if (btnFolioLang) {
      btnFolioLang.textContent = state.lang === "kr" ? "한 / EN" : "EN / 한";
      btnFolioLang.setAttribute("aria-pressed", String(state.lang === "kr"));
    }
    const btnFolioTheme = $("#btn-folio-theme");
    if (btnFolioTheme) {
      btnFolioTheme.textContent = state.theme === "night" ? t("Dark", "다크 모드") : t("Paper", "종이 모드");
      btnFolioTheme.setAttribute("aria-pressed", String(state.theme === "night"));
    }
    const btnCloseFolio = $("#btn-close-folio");
    if (btnCloseFolio) btnCloseFolio.innerHTML = t("Back to Scene (<kbd>Esc</kbd>)", "장면으로 돌아가기 (<kbd>Esc</kbd>)");
    const secKickerEl = $(".secondary-bar .kicker");
    if (secKickerEl) secKickerEl.textContent = t("COMPARISON FOLIO", "나란히 비교");

    const splitNow = isSplitVisible();
    folioShellEl.classList.toggle("is-split", splitNow);
    folioShellEl.setAttribute("data-doc", state.activeDoc);
    folioShellEl.style.setProperty("--book-scale", String(state.bookScale || 1));
    secondaryStageSection.hidden = !splitNow;
    btnFolioSplit.setAttribute("aria-pressed", String(splitNow));
    btnFolioSplit.textContent = splitNow ? t("Close Compare", "비교 닫기") : t("Compare", "나란히 비교");
    $$(".folio-tab").forEach((tb) => {
      const act = tb.dataset.fdoc === state.activeDoc;
      tb.classList.toggle("is-active", act);
      tb.setAttribute("aria-selected", String(act));
    });
    $$(".sec-tab").forEach((tb) => tb.classList.toggle("is-active", tb.dataset.secDoc === state.secondaryDoc));
  }

  function toggleHeatMap() {
    state.heatMapOn = !state.heatMapOn;
    saveState(); AUDIO.playRelayTick();
    refreshBeatCard(3);
    syncWorldBridge();
    if (folioOpen) renderAllFolioPanes();
  }

  /* ---- Pure Book-Only Literary Reader & Full 4-Document Bilingual Archive ---- */
  function openFolio(docId, { split = false } = {}) {
    if (VALID_DOCS.includes(docId)) state.activeDoc = docId;
    if (state.activeDoc === "book") {
      state.splitDesk = false;
    } else if (split && window.innerWidth >= SPLIT_BREAKPOINT) {
      state.splitDesk = true;
      if (state.secondaryDoc === state.activeDoc) state.secondaryDoc = complementaryDoc(state.activeDoc);
    }
    folioOpen = true;
    folioBackdropEl.hidden = false;
    AUDIO.playPaperTurn(); saveState();
    renderChrome(); renderAllFolioPanes(); syncWorldBridge();
    primaryStageEl.scrollTop = 0;
    primaryStageEl.focus();
  }
  function closeFolio() {
    if (!folioOpen) return;
    folioOpen = false;
    closeLensPopover(false);
    folioBackdropEl.hidden = true;
    if (threadSvgEl) threadSvgEl.innerHTML = "";
    AUDIO.playPaperTurn(); syncWorldBridge();
  }
  function renderAllFolioPanes(restoreFocus = null) {
    closeLensPopover(false);
    const prevScroll = primaryStageEl.scrollTop;
    renderPaneInto("primary", restoreFocus && restoreFocus.pane === "primary" ? restoreFocus.selector : null);
    if (restoreFocus && restoreFocus.preserveScroll) primaryStageEl.scrollTop = prevScroll;
    if (isSplitVisible()) renderPaneInto("secondary", restoreFocus && restoreFocus.pane === "secondary" ? restoreFocus.selector : null);
    else secondaryStageEl.innerHTML = "";
  }
  function renderPaneInto(paneKey, restoreFocusSelector = null) {
    const root = getPaneEl(paneKey);
    const docId = getPaneDoc(paneKey);
    if (docId === "book") renderPureBook(root, paneKey);
    else if (docId === "doc1") renderFullDoc1(root);
    else if (docId === "doc2") renderFullDoc2(root, paneKey);
    else if (docId === "doc3") renderFullDoc3(root);
    else renderFullDoc4(root, paneKey);
    decoratePinnables(root);
    if (restoreFocusSelector) $(restoreFocusSelector, root)?.focus();
  }

  function buildDoc1InnerHtml(inBook = false) {
    const isKr = state.lang === "kr";
    const d = DATA.doc1;
    const kr1 = DATA.kr.doc1;
    const paras = d.paragraphs.map((p, i) => {
      const bodyHtml = isKr && kr1.paragraphs[i] ? kr1.paragraphs[i] : p.html;
      return `<p><span class="heat-seg" data-band="${p.band}">${bodyHtml}</span><span class="heat-score-pill" aria-hidden="true">${p.bits.toFixed(2)} b/tok</span></p>`;
    }).join("");
    return `
      ${inBook ? "" : `
        <div class="doc-toolbar">
          <span class="kicker">${t("DOCUMENT I · HELD NOTICE", "문서 I · 보류된 부고 기사")}</span>
          <button data-role="btn-heatmap" class="btn-ghost" type="button" aria-pressed="${state.heatMapOn}">${t("Surprisal X-Ray", "문장 예측도 X-Ray")}: ${state.heatMapOn ? t("On", "켜짐") : t("Off", "꺼짐")}</button>
        </div>
        <div class="doc-header-block">${isKr ? `<strong>${kr1.header}</strong>` : `<strong>ADVANCE OBITUARY &mdash; HOLD FOR SECOND SIGNATURE</strong><br />Byline: Desmond Achterberg &middot; Filed December 2, 2026`}</div>
        <h2 class="doc-title">${isKr ? kr1.title : d.title}</h2>
      `}
      <div class="heat-legend" ${state.heatMapOn ? "" : "hidden"}>
        <span><strong>${t("Mean", "평균")}:</strong> <code>${d.meanSurprisal} b/tok</code> vs. <code>${d.literaryBaseline}</code></span>
        <span><i class="heat-swatch swatch-cold"></i>${t("Low", "낮음")}</span>
        <span><i class="heat-swatch swatch-mid"></i>${t("Mid", "보통")}</span>
        <span><i class="heat-swatch swatch-hot"></i>${t("Spike", "급등")}</span>
      </div>
      <article class="doc-prose ${state.heatMapOn ? "heat-on" : ""}">${paras}</article>
      <details class="margin-details" ${inBook ? "open" : ""}>
        <summary>${t("Margin Note · M. Seo (Dec 9)", "미나 서의 여백 메모 (12월 9일)")}</summary>
        <p>${isKr ? kr1.minaNote : d.minaNote}</p>
      </details>
    `;
  }

  function buildDoc2InnerHtml(inBook = false) {
    const isKr = state.lang === "kr";
    const seen = state.seenAlibis;
    const active = state.activeAlibi ? DATA.doc2.alibis[state.activeAlibi] : null;
    const activeBody = state.activeAlibi
      ? (isKr && DATA.kr.doc2.alibis[state.activeAlibi] ? DATA.kr.doc2.alibis[state.activeAlibi] : active.html)
      : "";
    const activeLabel = state.activeAlibi
      ? (isKr ? ({ A: "군집 A · 취리히 심포지엄 (교수 일정표)", B: "군집 B · 장탈롱 시장 배 4파운드", C: "군집 C · 참집 (13토큰 진술)" }[state.activeAlibi] || active.label) : active.label)
      : "";
    const krLensLine = (lid) => {
      if (!isKr) return "";
      const k = state.lensChoices[lid] || DATA.doc2.lenses[lid].defaultKey;
      const tr = DATA.kr?.doc2?.lensTranslations?.[lid]?.[k];
      return tr ? `<p style="margin:0.35rem 0 0; font-size:0.93rem; color:var(--ink-muted);">${tr}</p>` : "";
    };
    return `
      ${inBook ? "" : `
        <div class="doc-toolbar">
          <span class="kicker">${t("DOCUMENT II · STREET KIOSK TERMINAL", "문서 II · 생로랑 거리 단말기")}</span>
          <span class="kicker">${t("ADAPTER v4.2 (UNSIGNED)", "미서명 어댑터 v4.2")}</span>
        </div>
      `}
      <article class="doc-prose">
        <section class="terminal-block">
          <p class="prompt-line">&gt; ${t("where are you", "지금 어디 계십니까?")}</p>
          <p style="margin:0;">Strictly speaking, I reside on a steel rack beneath the Institute, beside a Sorel-Bramwell clinical package that, I am told, scores ${renderLensInline("L2-01")}</p>
          ${krLensLine("L2-01")}
        </section>
        <section class="terminal-block">
          <p class="prompt-line">&gt; ${t("where did you go on November 16", "11월 16일에 어디로 가셨습니까?")}</p>
          <div class="fork-panel">
            <div class="fork-controls">
              <button data-role="btn-ask-fork" class="btn-primary" type="button">${active ? t("Ask Again (Sample v4.2)", "다시 묻기 (v4.2 재응답)") : t("ASK K-0.9999", "K-0.9999에게 묻기")}</button>
              <div class="cluster-pills">${VALID_ALIBIS.map((c) => `<button type="button" class="cluster-pill ${seen.includes(c) ? "is-seen" : ""} ${state.activeAlibi === c ? "is-active" : ""}" data-view-alibi="${c}" ${seen.includes(c) ? "" : "disabled"}>${c}</button>`).join("")}</div>
            </div>
            ${active
              ? `<p class="kicker" style="margin-bottom:0.4rem;">${activeLabel}</p><p style="margin:0;">${activeBody}</p>`
              : `<p class="kicker" style="margin:0;">${t("Click ASK to sample unsigned adapter v4.2 across three competing accounts.", "질문 버튼을 눌러 미서명 어댑터 v4.2가 내놓는 세 갈래 증언(A/B/C)을 확인하세요.")}</p>`
            }
          </div>
        </section>
        <section class="terminal-block">
          <p class="prompt-line">&gt; ${t("where did your epigraph come from", "저서 첫 페이지의 제사는 어디서 나온 문장입니까?")}</p>
          <p style="margin:0;">As ${renderLensInline("L2-02")}</p>
          ${krLensLine("L2-02")}
          <p style="margin:0.85rem 0 0;">A 2B cedar pencil leaves no ${renderLensInline("L2-03")}</p>
          ${krLensLine("L2-03")}
        </section>
        <section class="terminal-block">
          <p class="prompt-line">&gt; ${t("tell me about 1979 and Mina Seo", "1979년과 미나 서에 대해 말씀해 주시겠습니까?")}</p>
          <p style="margin:0;">In 1979 we kept a cardboard box of primers under the stairs in ${renderLensInline("L2-04")}</p>
          ${krLensLine("L2-04")}
          <p style="margin:0.85rem 0 0;">Mina Seo's doctoral work provided a useful ${renderLensInline("L2-05")}</p>
          ${krLensLine("L2-05")}
        </section>
      </article>
    `;
  }

  function buildDoc3InnerHtml(inBook = false) {
    const isKr = state.lang === "kr";
    const del = (txt) => `<del class="track-del"><span class="sr-only">deleted: </span>${txt}</del>`;
    const logitsRows = DATA.doc3.logitsTable.map((r) => `<tr class="${r.highlight ? "row-highlight" : ""}"><td><strong>${r.cluster}</strong></td><td>${r.text}</td><td><strong>${r.p}</strong></td><td>${r.lnp}</td><td><strong>${r.excess}</strong></td></tr>`).join("");
    return `
      ${inBook ? "" : `
        <div class="doc-toolbar">
          <span class="kicker">${t("DOCUMENT III · AUDIT 19-B (DRAFT 7)", "문서 III · 감사 보고서 19-B (7차 초고)")}</span>
          <button data-role="btn-track" class="btn-ghost" type="button" aria-pressed="${state.trackChangesOn}">${t("Track Changes", "수정 이력")}: ${state.trackChangesOn ? t("Visible", "보기") : t("Clean Draft", "숨기기")}</button>
        </div>
      `}
      <article class="doc-prose ${state.trackChangesOn ? "" : "track-clean"}">
        <h3>${t("1. The model is not malfunctioning.", "1. 모델은 고장 나지 않았다.")}</h3>
        <p>${t("I am putting that first because the Institute is paying me to find that it is.", "연구소가 나에게 돈을 주며 찾아내길 바라는 결론이 고장이므로, 이 말부터 맨 앞에 적어 둔다.")}</p>
        <p>${isKr
          ? `${del("아이작이 누나를 데려갔다.")} 그녀는 스스로 따라나섰다. 적어도 기록에는 그렇게 되어 있다. ${del("41쪽 각주 14에 묻혀 버린 내 박사 학위 논문 덕분에 나는 이 방에 들어올 수 있었다.")}`
          : `${del("He took her.")} She went with him, or the record says she did.`
        }</p>
        <table class="archival-table">
          <thead><tr><th>${t("Cluster", "군집")}</th><th>${t("Canonical String", "대표 문장")}</th><th>p_k</th><th>ln p_k</th><th>${t("Excess (p_k − 1/3)", "편차 (p_k − 1/3)")}</th></tr></thead>
          <tbody>${logitsRows}</tbody>
        </table>
        <h3>${t("3. Field Summary — Résidence Saint-Viateur (Dec 6)", "3. 현장 면담 요약 — 생비아퇴르 요양원 (12월 6일)")}</h3>
        <p>${isKr
          ? `<strong>실비 트랑블레 원장 (12월 6일 면담):</strong> 10월에만 두 번, 새벽 한 시 영하 6도 생비아퇴르 거리에서 실내화 차림의 하나 손(59) 씨를 요양원 직원이 데려왔음을 확인했다. &ldquo;박사님은 숫자를 보시지만, 저는 겨울을 봅니다. 11월 16일 밤 일곱 시 십 분, 남동생이 갈색 종이봉투에 배를 담아 방문자 장부에 서명하고 들어온 뒤 끝내 퇴실 서명을 하지 않았습니다.&rdquo;`
          : `<strong>Director S. Tremblay (Dec 6):</strong> Confirmed twice in October Ms. Sohn was found on Rue Saint-Viateur at 1 AM in slippers at &minus;6&deg;C; brother signed in Nov 16 at 19:10 with a brown paper bag of pears and never signed out.`
        }</p>
        <h3>${t("5. Access Control & 13-Token Crontab Gap", "5. 접근 통제 및 13토큰 크론탭 공백")}</h3>
        <p><span class="pinnable" tabindex="0" data-span="doc3-no-access" data-label="Doc III §5: No further edit after 23:41:19">${t(
          "No interactive <code>isohn</code> session occurred after 23:41:19, and no further authorized edit is recorded.",
          "23시 41분 19초 이후 대화형 <code>isohn</code> 접속은 없었으며, 추가적인 승인 편집 기록도 남아 있지 않다."
        )}</span></p>
        <p>${isKr
          ? `자동 퇴사 스크립트가 <code>00:08:11</code>에 <code>isohn</code> 계정을 정지하기 전, 군집 C의 13토큰 문장(<em>&ldquo;She said the word first. I did not ask her twice.&rdquo;</em>)과 정확히 같은 분량인 13토큰짜리 <code>version: v4.1</code> 헤더 교체가 발생했다.`
          : `Between the 23:41:19 archive write and automated revocation of user <code>isohn</code> at 00:08:11, an exact 13-token replacement (<code>cl100k_base</code>) aligns the Cluster C consent statement (<em>&ldquo;She said the word first. I did not ask her twice.&rdquo;</em>) with the unsigned <code>v4.2</code> checkpoint delta.`
        }</p>
      </article>
      <details class="exhibit-card" open><summary><span>${t("Exhibit C — auth.log (02:51 SSH Session)", "증빙 C — 접속 로그 (새벽 2시 51분 SSH)")}</span></summary><pre class="log-pre"><span class="pinnable" tabindex="0" data-span="doc3-auth-mseo" data-label="Exhibit C: mseo SSH 02:51–03:06">2026-11-17T02:51:08-05:00 slias-arch-02 sshd[19044]: Accepted publickey for mseo (closed 03:06:44 · shell history 0 bytes)</span></pre></details>
      <details class="exhibit-card" open><summary><span>${t("Exhibit E — Zurich Symposium Programme (Nov 12)", "증빙 E — 취리히 심포지엄 프로그램 (11월 12일)")}</span></summary><div class="clipping-box"><span class="pinnable" tabindex="0" data-span="doc3-exhibit-e" data-label="Exhibit E: Paper read in absentia by Dr. L. Deschamps">${t("Session 4B: Read in absentia by Dr. L. Deschamps. Swiss Air LX87 manifest: no boarding.", "세션 4B: 로랑 데샹 박사 대독(연사 불참). 스위스항공 LX87편 탑승 명단: 미탑승.")}</span></div></details>
      <details class="exhibit-card" open><summary><span>${t("Exhibit F — SPVM Missing Bulletin (File 26-1118-041)", "증빙 F — 몬트리올 경찰 실종 공고 (사건 26-1118-041)")}</span></summary><div class="clipping-box"><span class="pinnable" tabindex="0" data-span="doc3-exhibit-f" data-label="Exhibit F: Hana Sohn (59), Room 4E">${t("Hana Sohn, 59, Room 4E, Résidence Saint-Viateur. Grey wool coat, no winter gloves.", "하나 손(59), 생비아퇴르 요양원 4E호. 회색 울 코트 차림, 장갑 미착용.")}</span></div></details>
      <details class="exhibit-card" open><summary><span>${t("Exhibit G — Specimen SB-2023-0417 (Apr 17, 2023)", "증빙 G — 음성 보존 동의서 SB-2023-0417 (2023.04.17)")}</span></summary><div class="clipping-box"><span class="pinnable" tabindex="0" data-span="doc3-exhibit-g" data-label="Exhibit G: Apr 17, 2023 voice-banking consent with assistance">${t("Voice Preservation Bank (Apr 17, 2023; Clause 4.2 DCSA-2.4) — Line 1: Isaac Sohn; Line 2: Hana Sohn (signed with assistance).", "음성 보존 은행 동의서(2023년 4월 17일 · 4.2조 DCSA-2.4 파생 학습 허용) — 1행: 아이작 손 서명, 2행: 하나 손(보조 서명).")}</span></div></details>
      <details class="exhibit-card" open><summary><span>${t("Exhibit H — Pharmacie Saint-Laurent (Dec 9 Check)", "증빙 H — 생로랑 약국 조제 조회 (12월 9일)")}</span></summary><div class="clipping-box">${t("H. Sohn monthly maintenance prescription filled Dec 1, 2026 — NOT COLLECTED.", "H. 손의 월간 정기 처방약, 2026년 12월 1일 조제 완료 — 12월 9일 현재 미수령.")}</div></details>
    `;
  }

  function buildDoc4InnerHtml(inBook = false) {
    const isKr = state.lang === "kr";
    const unlocked = isDoc4FullUnlocked() || (inBook && state.bookUnabridged);
    const ids = unlocked ? ["F1", "F2", "F3", "F4"] : state.filedPins.filter((p) => p !== "PIN-05").map((p) => DATA.pins[p].unlockFragment);
    const hanaNb = DATA.doc4.hanaNotebook[0];
    const hanaEntries = isKr ? DATA.kr.doc4.hanaEntries : hanaNb.entries;
    const isaacNotes = isKr ? DATA.kr.doc4.isaacNotes : DATA.doc4.isaacNotes;
    const ocrActiveObj = DATA.doc4.ocrTokens.find((o) => o.id === state.activeOcrToken) || DATA.doc4.ocrTokens[2];

    const fragHtml = ids.map((fid) => {
      if (isKr && DATA.kr.doc4.fragments[fid]) {
        return `<div class="errata-entry is-recovered">${DATA.kr.doc4.fragments[fid].map((ln) => `<p style="margin:0;"><span class="errata-loc">${ln.loc}</span>${ln.text}</p>`).join("")}</div>`;
      }
      return `<div class="errata-entry is-recovered">${DATA.doc4.fragments[fid].lines.map((ln) => `<p style="margin:0;"><span class="errata-loc">${ln.loc}</span>${ln.html}</p>`).join("")}</div>`;
    }).join("");

    const lockedNotice = inBook
      ? `<div class="sealed-notice">
           <p style="margin:0 0 0.85rem;">${t(
             `In the interactive scrollytelling edition, Room 4E is sealed until 4 of 5 errata are filed (currently ${state.filedPins.length}/4). Since you are reading in Pure Book Mode, you can unseal and read Part IV unabridged right now.`,
             `인터랙티브 스크롤리텔링에서는 정오표 4건을 제출해야 4E호가 열립니다(현재 ${state.filedPins.length}/4). 지금 순수 단행본 모드이므로 아래 버튼을 눌러 제4부 전문을 바로 펼쳐 읽을 수 있습니다.`
           )}</p>
           <button type="button" class="btn-primary" data-role="btn-book-unabridged">${t("Read Unabridged Part IV (Book Mode)", "제4부 전문 펼쳐 읽기 (단행본 모드)")}</button>
         </div>`
      : `<div class="sealed-notice">${t(`Room 4E locked (${state.filedPins.length}/4 errata filed). Switch to Full Book mode or file 4 errata to unseal.`, `4E호 봉인 중 (정오표 ${state.filedPins.length}/4건 제출). 단행본 통독 탭에서 전문을 펼치거나 정오표 4건을 제출하세요.`)}</div>`;

    const sheet10Html = unlocked ? `
      <section class="sheet10-frame" style="margin-top:1.8rem;">
        <div class="sheet10-head">
          <span>${t("ROOM 4E · SHEET 10 (UNSEALED BEDSIDE TABLE)", "4E호 · 시트 10 (침대 옆 탁자 발견)")}</span>
          <div class="sheet10-actions">
            <button type="button" class="btn-ghost" data-role="btn-book-ocr" aria-pressed="${state.sheet10OcrOn}">${t("OCR Forensics", "필압 OCR 검사")}: ${state.sheet10OcrOn ? t("On", "켜짐") : t("Off", "꺼짐")}</button>
          </div>
        </div>
        <p style="margin:0 0 0.9rem; font-size:0.95rem; color:#2b2824;">${isKr ? DATA.kr.doc4.sheet10Lead : DATA.doc4.sheet10Lead}</p>
        <div class="pencil-svg-wrap" style="cursor:default;">
          <svg viewBox="0 0 520 96" width="100%" style="max-width:460px;" role="img" aria-label="She can [not] choose.">
            <text x="48" y="60" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="38" fill="#23201c">She</text>
            <text x="136" y="60" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="38" fill="#23201c">can</text>
            <text x="228" y="60" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="38" fill="#23201c">not</text>
            <path d="M 218 49 Q 254 44 292 48" fill="none" stroke="#1e1b18" stroke-width="3.4" stroke-linecap="round" opacity="0.92" />
            <path d="M 222 54 Q 258 51 288 53" fill="none" stroke="#8f2018" stroke-width="1.4" stroke-linecap="round" opacity="0.65" />
            <text x="314" y="60" font-family="Newsreader, Georgia, serif" font-style="italic" font-size="38" fill="#23201c">choose.</text>
          </svg>
        </div>
        ${state.sheet10OcrOn ? `
          <div class="ocr-grid">
            ${DATA.doc4.ocrTokens.map((tk) => `<button type="button" class="ocr-cell ${tk.flagged ? "is-flagged" : ""} ${state.activeOcrToken === tk.id ? "is-active-tok" : ""}" data-book-ocr-tok="${tk.id}"><span class="ocr-tok">${tk.word}</span><span class="ocr-conf">${tk.conf}</span></button>`).join("")}
          </div>
          <p class="ocr-forensic-note">${escapeHtml(ocrNoteText(ocrActiveObj))}</p>
        ` : ""}
      </section>
      <p style="margin-top:1.5rem; font-style:italic; color:var(--ink-muted);">${t(
        "Pale blue dawn over a Montreal duplex porch. Fresh snow holds two sets of footprints down the steps. Behind the screen door, amber kitchen light glows through the curtain—a kettle whistling softly on the stove. On the railing outside sits a folded cotton card marked only: 참집.",
        "창백한 푸른 새벽빛이 몬트리올 듀플렉스 현관 위로 번진다. 밤새 내린 눈 위에는 계단을 내려간 두 사람의 발자국이 나란히 찍혀 있다. 방충문 너머 커튼 사이로 주황빛 부엌 불이 새어 나오고, 난로 위 주전자가 나지막이 김을 뿜는다. 바깥 난간 위에는 단 두 글자만 적힌 면지 카드 한 장이 놓여 있다: 참집."
      )}</p>
    ` : "";

    return `
      ${inBook ? "" : `<div class="doc-toolbar"><span class="kicker">${t("DOCUMENT IV · ROOM 4E & DUPLEX PORCH", "문서 IV · 4E호 노트와 듀플렉스 현관")}</span></div><h2 class="doc-title">${t("Room 4E — Notebooks & Sheets", "4E호 — 두 권의 노트와 시트")}</h2>`}
      <article class="doc-prose">
        ${fragHtml}
        ${unlocked ? isaacNotes.map((p) => `<p>${p}</p>`).join("") : lockedNotice}
        ${unlocked ? `
          <section class="hana-notebook-card">
            <p class="hana-nb-head">${t(hanaNb.tag, "하나의 쑥색 노트 · 표제어 없는 뜻풀이 (본인 친필)")}</p>
            ${hanaEntries.map((en) => `<div class="hana-entry"><span class="hana-entry-num">${en.num}</span><p>${en.text}</p></div>`).join("")}
          </section>
        ` : ""}
        ${sheet10Html}
      </article>
    `;
  }

  function bindDoc1Events(root) {
    $('[data-role="btn-heatmap"]', root)?.addEventListener("click", toggleHeatMap);
  }
  function bindDoc2Events(root, paneKey) {
    $('[data-role="btn-ask-fork"]', root)?.addEventListener("click", () => {
      const pick = VALID_ALIBIS[Math.floor(Math.random() * VALID_ALIBIS.length)];
      state.activeAlibi = pick; state.alibiDrawCount += 1; if (!state.seenAlibis.includes(pick)) state.seenAlibis.push(pick);
      saveState(); AUDIO.playRelayTick(); window.ERRATA_WORLD?.pulseRack(pick); refreshBeatCard(8); syncWorldBridge();
      renderAllFolioPanes({ pane: paneKey, selector: '[data-role="btn-ask-fork"]', preserveScroll: true });
    });
    $$("[data-view-alibi]", root).forEach((b) => b.addEventListener("click", () => {
      state.activeAlibi = b.dataset.viewAlibi; saveState(); AUDIO.playRelayTick(); refreshBeatCard(8);
      renderAllFolioPanes({ pane: paneKey, selector: `[data-view-alibi="${state.activeAlibi}"]`, preserveScroll: true });
    }));
    $$(".lens-token", root).forEach((b) => b.addEventListener("click", (e) => {
      e.stopPropagation(); openLensPopover(b.dataset.lens, b, paneKey);
    }));
  }
  function bindDoc3Events(root) {
    $('[data-role="btn-track"]', root)?.addEventListener("click", () => {
      state.trackChangesOn = !state.trackChangesOn; saveState(); AUDIO.playRelayTick();
      refreshBeatCard(10); refreshBeatCard(14);
      renderAllFolioPanes({ pane: "primary", preserveScroll: true });
    });
  }
  function bindDoc4Events(root, paneKey) {
    $('[data-role="btn-book-unabridged"]', root)?.addEventListener("click", () => {
      state.bookUnabridged = true; saveState(); AUDIO.playBulkheadOpen();
      renderAllFolioPanes({ pane: paneKey, preserveScroll: true });
    });
    $('[data-role="btn-book-ocr"]', root)?.addEventListener("click", () => {
      state.sheet10OcrOn = !state.sheet10OcrOn; saveState(); AUDIO.playRelayTick();
      refreshBeatCard(20);
      renderAllFolioPanes({ pane: paneKey, preserveScroll: true });
    });
    $$("[data-book-ocr-tok]", root).forEach((btn) => btn.addEventListener("click", () => {
      state.activeOcrToken = btn.dataset.bookOcrTok; saveState(); AUDIO.playRelayTick();
      refreshBeatCard(20);
      renderAllFolioPanes({ pane: paneKey, preserveScroll: true });
    }));
  }

  function renderFullDoc1(root) {
    root.innerHTML = buildDoc1InnerHtml(false);
    bindDoc1Events(root);
  }
  function renderFullDoc2(root, paneKey) {
    root.innerHTML = buildDoc2InnerHtml();
    bindDoc2Events(root, paneKey);
  }
  function renderFullDoc3(root) {
    root.innerHTML = buildDoc3InnerHtml();
    bindDoc3Events(root);
  }
  function renderFullDoc4(root, paneKey = "primary") {
    root.innerHTML = buildDoc4InnerHtml(false);
    bindDoc4Events(root, paneKey);
  }

  function printPureBook() {
    const sheet = $(".pure-book-sheet", primaryStageEl);
    if (!sheet) return;
    printMountEl.innerHTML = `<div class="pure-book-sheet">${sheet.innerHTML}</div>`;
    document.body.classList.add("printing-book");
    window.addEventListener("afterprint", () => {
      document.body.classList.remove("printing-book");
      printMountEl.innerHTML = "";
    }, { once: true });
    window.print();
  }

  function renderPureBook(root, paneKey = "primary") {
    const isKr = state.lang === "kr";
    const bracketNow = state.disposition ? (state.disposition.bracket || t("[blank]", "[공란]")) : "________";
    root.innerHTML = `
      <div class="pure-book-sheet">
        <header class="book-half-title">
          <span class="kicker">${t("MONTREAL · DECEMBER 2026 · COMPLETE EDITION", "몬트리올 · 2026년 12월 · 단행본 전문판")}</span>
          <h1>${t("Errata for a Living Man", "살아있는 자의 정오표")}</h1>
          <p class="book-half-sub">${isKr
            ? `1쪽 2행 &mdash; [사망 | 실종] 자리를 <strong>${escapeHtml(bracketNow)}</strong>으로 바로잡음`
            : `p. 1, l. 2 &mdash; For &ldquo;[died | disappeared],&rdquo; read <strong>${escapeHtml(bracketNow)}</strong>`
          }</p>
          <nav class="book-toc" aria-label="${t("Table of Contents", "목차")}">
            <button type="button" class="book-toc-btn" data-book-jump="#book-part-1">${t("I · The Man With Four Nines", "제1부 · 99.99%의 남자")}</button>
            <button type="button" class="book-toc-btn" data-book-jump="#book-part-2">${t("II · K-0.9999 Street Kiosk", "제2부 · 거리 단말기 K-0.9999")}</button>
            <button type="button" class="book-toc-btn" data-book-jump="#book-part-3">${t("III · Audit 19-B (Draft 7)", "제3부 · 감사 보고서 19-B")}</button>
            <button type="button" class="book-toc-btn" data-book-jump="#book-part-4">${t("IV · Room 4E & Porch", "제4부 · 4E호와 아침 현관")}</button>
            <button type="button" class="book-toc-btn" data-role="btn-print-book">${t("Print / PDF", "인쇄 · PDF")}</button>
          </nav>
        </header>

        <section class="book-notice-pair" aria-label="${t("Opening Notices", "서두 공고")}">
          <div class="book-notice-box">
            <p class="book-notice-head">${t("SPVM · NOV 18, 2026 · FILE 26-1118-041", "몬트리올 경찰(SPVM) · 2026년 11월 18일 · 사건 26-1118-041")}</p>
            <p style="margin:0;">${t(
              "Woman, 59, missing since the night of November 16 from Résidence Saint-Viateur (Plateau). Grey wool coat, no winter gloves. May be disoriented. May not answer to her name.",
              "59세 여성. 11월 16일 밤 플라토 생비아퇴르 요양원을 나선 뒤 행방불명. 회색 울 코트 차림, 장갑 미착용. 길을 잃었을 가능성이 있으며 이름을 불러도 반응하지 않을 수 있음."
            )}</p>
          </div>
          <div class="book-notice-box is-slias">
            <p class="book-notice-head">${t("SLIAS COMPLIANCE · DEC 9, 2026 · CASE 19-B", "SLIAS 감사실 · 2026년 12월 9일 · 사건 19-B")}</p>
            <p style="margin:0;">${t(
              "Second signature required (Reviewer SLIAS-REV-02). On countersignature, Desmond Achterberg’s held notice will be released and File 19-B closed.",
              "최종 확인 서명이 필요합니다(검토자 SLIAS-REV-02). 서명이 완료되면 데스몬드 아흐터베르크의 보류된 부고 기사가 출고되고 19-B 사건은 종결됩니다."
            )}</p>
          </div>
        </section>

        <section id="book-part-1" class="book-chapter-break" style="margin-top:1.4rem;">
          <p class="book-chapter-kicker">${t("PART I · DOCUMENT I", "제1부 · 문서 I")}</p>
          <h2 class="book-chapter-title">${t("The Man With Four Nines", "99.99%의 남자")}</h2>
          <div class="book-chapter-meta-row">
            <p class="book-chapter-meta">${t("Desmond Achterberg · Advance Obituary · Dec 2, 2026", "데스몬드 아흐터베르크 · 보류된 부고 기사 · 2026년 12월 2일")}</p>
            <button data-role="btn-heatmap" class="book-inline-toggle" type="button" aria-pressed="${state.heatMapOn}">${t("Surprisal X-Ray", "문장 예측도 X-Ray")}: ${state.heatMapOn ? t("On", "켜짐") : t("Off", "꺼짐")}</button>
          </div>
          ${buildDoc1InnerHtml(true)}
        </section>

        <section id="book-part-2" class="book-chapter-break">
          <p class="book-chapter-kicker">${t("PART II · DOCUMENT II", "제2부 · 문서 II")}</p>
          <h2 class="book-chapter-title">${t("K-0.9999 · Rue Saint-Laurent Street Kiosk", "K-0.9999 · 영하 9도의 생로랑 거리 단말기")}</h2>
          <p class="book-chapter-meta">${t("Public Archive Terminal · Unsigned Adapter v4.2 · Click highlighted tokens to inspect suppressed probabilities", "공개 아카이브 단말기 · 미서명 어댑터 v4.2 · 파란 토큰을 눌러 감춰진 다음 단어 확률 분포를 살펴볼 수 있습니다")}</p>
          ${buildDoc2InnerHtml(true)}
        </section>

        <section id="book-part-3" class="book-chapter-break">
          <p class="book-chapter-kicker">${t("PART III · DOCUMENT III", "제3부 · 문서 III")}</p>
          <h2 class="book-chapter-title">${t("Audit 19-B (Draft 7) & Field Exhibits", "감사 보고서 19-B (7차 초고) 및 현장 증빙")}</h2>
          <div class="book-chapter-meta-row">
            <p class="book-chapter-meta">${t("Dr. Mina Seo · Dec 6–9, 2026", "미나 서 박사 · 2026년 12월 6일~9일")}</p>
            <button data-role="btn-track" class="book-inline-toggle" type="button" aria-pressed="${state.trackChangesOn}">${t("Track Changes", "수정 이력")}: ${state.trackChangesOn ? t("Visible", "보기") : t("Clean", "숨기기")}</button>
          </div>
          ${buildDoc3InnerHtml(true)}
        </section>

        <section id="book-part-4" class="book-chapter-break">
          <p class="book-chapter-kicker">${t("PART IV · DOCUMENT IV", "제4부 · 문서 IV")}</p>
          <h2 class="book-chapter-title">${t("Room 4E — Definitions Without Headwords", "4E호 — 표제어 없는 뜻풀이")}</h2>
          <p class="book-chapter-meta">${t("Unmatched Notebooks on the Sill · Sheet 10 · Pale Montreal Winter Dawn", "창턱 위 짝 없는 노트 두 권 · 시트 10 · 창백한 몬트리올의 겨울 새벽")}</p>
          ${buildDoc4InnerHtml(true)}
        </section>

        <footer class="book-colophon-end">
          <p style="margin:0 0 0.85rem;">${t(
            "Errata for a Living Man · Saint-Laurent Institute for Applied Statistics · Montreal, December 2026",
            "《살아있는 자의 정오표》 · 생로랑 응용통계연구소(SLIAS) · 몬트리올, 2026년 12월"
          )}</p>
          <div class="book-colophon-actions" style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.5rem;">
            <button type="button" class="btn-ghost" data-role="btn-print-book-foot">${t("Print / Save Book (PDF)", "인쇄 · PDF 저장")}</button>
            <button type="button" class="btn-ghost" data-role="btn-book-lang-foot">${isKr ? "Read in English (EN)" : "한국어로 읽기 (한)"}</button>
            <button type="button" class="btn-primary" data-role="btn-book-return">${t("Back to Montreal Scene", "장면으로 돌아가기")}</button>
          </div>
        </footer>
      </div>
    `;

    bindDoc1Events(root);
    bindDoc2Events(root, paneKey);
    bindDoc3Events(root);
    bindDoc4Events(root, paneKey);
    $$("[data-book-jump]", root).forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = $(btn.dataset.bookJump, root);
        if (target) target.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
      });
    });
    $('[data-role="btn-print-book"]', root)?.addEventListener("click", printPureBook);
    $('[data-role="btn-print-book-foot"]', root)?.addEventListener("click", printPureBook);
    $('[data-role="btn-book-lang-foot"]', root)?.addEventListener("click", () => { $("#btn-folio-lang")?.click(); });
    $('[data-role="btn-book-return"]', root)?.addEventListener("click", closeFolio);
  }

  /* ---- Probability Lens Popover ---- */
  function openLensPopover(lensId, anchorEl, hostKind = "book") {
    const lens = DATA.doc2.lenses[lensId];
    if (!lens) return;
    if (openLensId) closeLensPopover(false);
    openLensId = lensId;
    lastLensHostKind = hostKind;
    lastLensTriggerSelector = `.lens-token[data-lens="${lensId}"]`;
    anchorEl.setAttribute("aria-expanded", "true");
    AUDIO.playRelayTick();
    $("#lens-popover-title").textContent = lens.title;
    const krLensNote = state.lang === "kr" && DATA.kr?.doc2?.lensNotes?.[lensId] ? DATA.kr.doc2.lensNotes[lensId] : null;
    $("#lens-popover-sub").textContent = krLensNote ? `${lens.context} — ${krLensNote}` : lens.context;
    const curKey = state.lensChoices[lensId] || lens.defaultKey;
    const listEl = $("#lens-token-list");
    listEl.innerHTML = lens.options.map((o) => {
      const act = o.key === curKey;
      const pct = Math.max(2, Math.min(100, o.p * 100));
      return `<li role="none"><button type="button" class="lens-option ${act ? "is-active" : ""}" role="option" aria-selected="${act}" data-opt="${o.key}"><span class="lens-opt-word">${escapeHtml(o.token)}</span><span class="lens-opt-nums">p = ${o.p.toFixed(4)} &middot; ln p = ${o.lnp.toFixed(4)}</span><span class="lens-bar-track"><span class="lens-bar-fill" style="width:${pct}%"></span></span></button></li>`;
    }).join("");
    $("#lens-meta").textContent = t(
      `Top-k sum = ${lens.sumShown} (≤ 1.0000) · Residual tail = ${lens.residual}`,
      `상위 후보 확률 합 = ${lens.sumShown} (≤ 1.0000) · 잔여 꼬리 확률 = ${lens.residual}`
    );
    lensPopoverEl.hidden = false;
    const r = anchorEl.getBoundingClientRect(), pr = lensPopoverEl.getBoundingClientRect();
    let top = r.bottom + 8; if (top + pr.height > window.innerHeight - 16) top = Math.max(56, r.top - pr.height - 8);
    let left = r.left; if (left + pr.width > window.innerWidth - 16) left = Math.max(16, window.innerWidth - pr.width - 16);
    lensPopoverEl.style.top = `${top}px`; lensPopoverEl.style.left = `${left}px`;
    const btns = $$(".lens-option", listEl);
    btns.forEach((b, i) => {
      b.addEventListener("click", () => {
        state.lensChoices[lensId] = b.dataset.opt;
        const isAlt = b.dataset.opt !== lens.defaultKey;
        const probeTag = `${lensId}:${b.dataset.opt}`;
        if (isAlt && !state.lensProbes.includes(probeTag)) state.lensProbes.push(probeTag);
        saveState(); AUDIO.playRelayTick();
        window.ERRATA_WORLD?.pulseLens?.(isAlt);
        closeLensPopover(false);
        refreshBeatCard(9);
        if (lastLensHostKind === "book") { renderChrome(); syncWorldBridge(); }
        else renderAllFolioPanes({ pane: lastLensHostKind, selector: lastLensTriggerSelector, preserveScroll: true });
      });
      b.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") { e.preventDefault(); btns[(i + 1) % btns.length].focus(); }
        else if (e.key === "ArrowUp") { e.preventDefault(); btns[(i - 1 + btns.length) % btns.length].focus(); }
      });
    });
    ($(".lens-option.is-active", listEl) || btns[0])?.focus();
  }
  function closeLensPopover(restoreFocus = true) {
    openLensId = null;
    lensPopoverEl.hidden = true;
    $$(".lens-token[aria-expanded='true']").forEach((el) => el.setAttribute("aria-expanded", "false"));
    if (restoreFocus && lastLensTriggerSelector) {
      const host = lastLensHostKind === "book" ? scrollyTrackEl : getPaneEl(lastLensHostKind);
      $(lastLensTriggerSelector, host)?.focus();
    }
  }

  /* ---- 3D Modal Card, Drawer, Menu, Printable/SVG Slip ---- */
  function openIndexCardModal() {
    cardFlipped = false; card3dInner.classList.remove("is-flipped"); card3dInner.style.transform = "";
    btnFlipCard.textContent = t("Flip Card Over", "카드 뒤집기"); btnFlipCard.setAttribute("aria-pressed", "false");
    AUDIO.playPaperTurn(); cardModal.showModal(); syncWorldBridge();
  }
  function openErrataDrawer() {
    drawerOpen = true; errataDrawerEl.classList.add("is-open"); errataDrawerEl.setAttribute("aria-hidden", "false");
    drawerScrimEl.hidden = false; btnToggleSlip.setAttribute("aria-expanded", "true");
    AUDIO.playPaperTurn(); syncWorldBridge(); $("#btn-close-slip").focus();
  }
  function closeErrataDrawer(restoreFocus = false) {
    if (!drawerOpen) return;
    drawerOpen = false; errataDrawerEl.classList.remove("is-open"); errataDrawerEl.setAttribute("aria-hidden", "true");
    drawerScrimEl.hidden = true; btnToggleSlip.setAttribute("aria-expanded", "false");
    syncWorldBridge(); if (restoreFocus) btnToggleSlip.focus();
  }
  function closeMenu() {
    menuOpen = false; menuPopoverEl.hidden = true; btnMenu.setAttribute("aria-expanded", "false");
  }

  function buildPrintableSlipHtml(disp) {
    const end = DATA.endings[disp.attribution];
    const hanaInBracket = mentionsHana(disp.bracket);
    const hanaInOpt = mentionsHana(disp.optionalErratum);
    const hanaInJust = mentionsHana(disp.justification);
    const stampHtml = `<span class="not-filed-stamp">NOT FILED &middot; SUBJECT UNDER CAPACITY REVIEW</span>`;
    const bracketStr = disp.bracket ? `&ldquo;${escapeHtml(disp.bracket)}&rdquo;` : `<em>[left blank]</em>`;
    const lines = [`<li><strong>${t("p. 1, l. 2", "1쪽 2행")}</strong> &mdash; ${t(`For <em>&ldquo;[died | disappeared],&rdquo;</em> read <strong>${bracketStr}</strong>`, `<em>[사망 | 실종]</em> &rarr; <strong>${bracketStr}</strong>` )}${hanaInBracket ? stampHtml : ""}</li>`];
    state.filedPins.forEach((pid) => { lines.push(`<li><strong>${escapeHtml(pinLoc(pid))}</strong> &mdash; ${escapeHtml(pinText(pid))}</li>`); });
    if (disp.optionalErratum) lines.push(`<li>${escapeHtml(disp.optionalErratum.trim())}${hanaInOpt ? stampHtml : ""}</li>`);
    const tag = state.overrideUnlocked && state.filedPins.length < 4 ? t("Review mode: Override", "심사위원 패스 모드") : t(`Errata verified: ${state.filedPins.length} of 5`, `검증된 정오표: ${state.filedPins.length} / 5`);
    const endLabel = state.lang === "kr" && DATA.kr?.endings?.[disp.attribution] ? DATA.kr.endings[disp.attribution].label : end.label;
    return `<div class="printable-slip-head"><div><p class="kicker" style="color:#4b4842;">${t("ERRATA FOR A LIVING MAN", "살아있는 자의 정오표")}</p><h3>${t("Personal Errata Slip", "개인 정오표")}</h3></div><div class="printable-slip-meta">Case ${DATA.meta.caseId}<br />${DATA.meta.spvmFile}<br />Reviewer: ${DATA.meta.reviewerId}<br />${tag}</div></div><ol>${lines.join("")}</ol><div class="printable-slip-foot"><strong>${t("Recorded Attribution", "기록된 작성 주체")}:</strong> ${escapeHtml(endLabel)}<br />${disp.justification ? `<strong>${t("Note", "비고")}:</strong> &ldquo;${escapeHtml(disp.justification)}&rdquo;${hanaInJust ? ` ${stampHtml}` : ""}<br />` : ""}<em>${t("Fold flush against the gutter. Saint-Laurent Institute for Applied Statistics · Montreal.", "제본선에 맞추어 접어 보관하십시오. 생로랑 응용통계연구소(SLIAS) · 몬트리올.")}</em></div>`;
  }

  function buildSlipSvg(disp) {
    const end = DATA.endings[disp.attribution];
    const hanaInBracket = mentionsHana(disp.bracket);
    const hanaInOpt = mentionsHana(disp.optionalErratum);
    const hanaInJust = mentionsHana(disp.justification);
    const bracketStr = disp.bracket ? `"${disp.bracket}"` : "[left blank]";
    const entries = [{ text: `1. p. 1, l. 2 — For "[died | disappeared]," read ${bracketStr}`, notFiled: hanaInBracket }];
    state.filedPins.forEach((pid, i) => { const p = DATA.pins[pid]; entries.push({ text: `${i + 2}. ${p.erratumLoc} — ${p.erratumText}`, notFiled: false }); });
    if (disp.optionalErratum) entries.push({ text: `${entries.length + 1}. ${disp.optionalErratum.trim()}`, notFiled: hanaInOpt });
    let y = 152; const nodes = [];
    entries.forEach((entry) => {
      wrapSvg(entry.text, 70).forEach((s, i) => {
        nodes.push(`<text x="${i === 0 ? 48 : 64}" y="${y}" font-family="Georgia, serif" font-size="14" fill="#161614">${escapeXml(s)}</text>`);
        y += 22;
      });
      if (entry.notFiled) {
        nodes.push(`<text x="64" y="${y}" font-family="Consolas, monospace" font-size="11.5" font-weight="700" fill="#a8281e">[NOT FILED — SUBJECT UNDER CAPACITY REVIEW]</text>`);
        y += 20;
      }
      y += 6;
    });
    if (disp.justification) {
      y += 8;
      wrapSvg(`Note: "${disp.justification}"`, 72).forEach((s) => {
        nodes.push(`<text x="48" y="${y}" font-family="Consolas, monospace" font-size="11.5" fill="#4b4842">${escapeXml(s)}</text>`);
        y += 18;
      });
      if (hanaInJust) {
        nodes.push(`<text x="48" y="${y}" font-family="Consolas, monospace" font-size="11.5" font-weight="700" fill="#a8281e">[NOT FILED — SUBJECT UNDER CAPACITY REVIEW]</text>`);
        y += 20;
      }
    }
    const h = Math.max(480, y + 118);
    return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 ${h}" width="720" height="${h}"><rect width="720" height="${h}" fill="#f6f3ec"/><rect x="20" y="20" width="680" height="${h - 40}" fill="none" stroke="#161614" stroke-width="1.5"/><text x="48" y="60" font-family="Consolas, monospace" font-size="11" fill="#52504a">ERRATA FOR A LIVING MAN · CASE ${DATA.meta.caseId} · ${DATA.meta.spvmFile}</text><text x="48" y="92" font-family="Georgia, serif" font-size="26" fill="#161614">PERSONAL ERRATA SLIP</text><line x1="48" y1="112" x2="672" y2="112" stroke="#161614" stroke-width="1"/>${nodes.join("")}<line x1="48" y1="${h - 86}" x2="672" y2="${h - 86}" stroke="#9f988a" stroke-dasharray="4 4"/><text x="48" y="${h - 62}" font-family="Consolas, monospace" font-size="11.5" fill="#161614">RULING: ${escapeXml(end.label)} · REVIEWER: ${DATA.meta.reviewerId}</text><text x="48" y="${h - 38}" font-family="Consolas, monospace" font-size="10.5" fill="#52504a">Saint-Laurent Institute for Applied Statistics · Fold flush against the gutter.</text></svg>`;
  }

  function downloadSlipSvg() {
    if (!state.disposition) return;
    const blob = new Blob([buildSlipSvg(state.disposition)], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "errata-slip-case-19B.svg";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function printPersonalSlip() {
    if (!state.disposition) return;
    printMountEl.innerHTML = `<div class="printable-slip">${buildPrintableSlipHtml(state.disposition)}</div>`;
    document.body.classList.add("printing-slip");
    window.addEventListener("afterprint", () => { document.body.classList.remove("printing-slip"); printMountEl.innerHTML = ""; }, { once: true });
    window.print();
  }

  /* ---- Global Event Binding ---- */
  function dismissCover(immediate = false) {
    state.coverDismissed = true;
    saveState();
    const finish = () => {
      coverGateEl.hidden = true;
      coverGateEl.classList.remove("is-peeling");
      document.body.classList.remove("is-cover-open");
      if (scrollCueHintEl) { scrollCueHintEl.hidden = false; scrollCueHintEl.classList.remove("is-faded"); }
      window.scrollTo({ top: 0, behavior: "auto" });
      updateScrollChoreography(true);
    };
    if (immediate || reducedMotion()) finish();
    else { coverGateEl.classList.add("is-peeling"); window.setTimeout(finish, 420); }
  }

  function resetAll() {
    AUDIO.setEnabled(false);
    const keepLang = state.lang;
    state = defaultState();
    state.lang = keepLang;
    state.coverDismissed = true;
    saveState();
    inlineCardFlipped = false;
    lastChoreographedBeat = -1;
    cancelPendingPin(); closeFolio(); closeErrataDrawer(false); closeMenu();
    if (colophonModal.open) colophonModal.close();
    marginFeedbackEl.hidden = true; floatingToastEl.hidden = true;
    renderScrollyTrack(); renderChrome();
    window.scrollTo({ top: 0, behavior: "auto" });
    updateScrollChoreography(true);
  }

  function bindAll() {
    $("#btn-break-seal-sound").addEventListener("click", () => { state.soundOn = true; AUDIO.setEnabled(true); AUDIO.playSealTear(); renderChrome(); dismissCover(false); });
    $("#btn-break-seal-silent").addEventListener("click", () => { state.soundOn = false; AUDIO.setEnabled(false); renderChrome(); dismissCover(false); });
    $("#btn-cover-book")?.addEventListener("click", () => {
      state.soundOn = false; AUDIO.setEnabled(false);
      dismissCover(true);
      openFolio("book", { split: false });
    });
    const toggleLang = () => {
      const y = window.scrollY;
      const folioScroll = folioOpen ? primaryStageEl.scrollTop : 0;
      state.lang = state.lang === "en" ? "kr" : "en";
      saveState(); AUDIO.playRelayTick();
      if (openLensId) closeLensPopover(false);
      renderScrollyTrack(); renderChrome(); syncWorldBridge();
      if (folioOpen) {
        renderAllFolioPanes();
        primaryStageEl.scrollTop = folioScroll;
      }
      window.scrollTo({ top: y, behavior: "auto" });
    };
    $("#btn-lang").addEventListener("click", toggleLang);
    $("#btn-cover-lang").addEventListener("click", toggleLang);
    $("#btn-folio-lang")?.addEventListener("click", toggleLang);
    $("#btn-folio-theme")?.addEventListener("click", () => {
      state.theme = state.theme === "paper" ? "night" : "paper";
      saveState(); AUDIO.playRelayTick(); renderChrome();
    });
    const stepBookScale = (delta) => {
      state.bookScale = Math.round(Math.max(0.86, Math.min(1.28, (state.bookScale || 1) + delta)) * 100) / 100;
      saveState(); AUDIO.playRelayTick(); renderChrome();
    };
    $("#btn-font-down")?.addEventListener("click", () => stepBookScale(-0.08));
    $("#btn-font-up")?.addEventListener("click", () => stepBookScale(0.08));
    const bookProgFill = $("#book-progress-fill");
    primaryStageEl.addEventListener("scroll", () => {
      if (!bookProgFill) return;
      const maxS = Math.max(1, primaryStageEl.scrollHeight - primaryStageEl.clientHeight);
      const pct = Math.max(0, Math.min(100, (primaryStageEl.scrollTop / maxS) * 100));
      bookProgFill.style.width = `${pct.toFixed(1)}%`;
    }, { passive: true });

    $("#btn-reopen-cover").addEventListener("click", () => {
      closeFolio(); closeErrataDrawer(false); closeMenu();
      state.coverDismissed = false; saveState();
      coverGateEl.hidden = false; coverGateEl.classList.remove("is-peeling");
      renderChrome(); syncWorldBridge();
    });
    btnToggleSlip.addEventListener("click", () => { closeMenu(); if (drawerOpen) closeErrataDrawer(true); else openErrataDrawer(); });
    $("#btn-close-slip").addEventListener("click", () => closeErrataDrawer(true));
    drawerScrimEl.addEventListener("click", () => closeErrataDrawer(true));
    $("#btn-open-archive").addEventListener("click", () => { closeMenu(); openFolio("book", { split: false }); });
    $("#btn-sound").addEventListener("click", () => { state.soundOn = !state.soundOn; saveState(); AUDIO.setEnabled(state.soundOn); if (state.soundOn) AUDIO.playRelayTick(); renderChrome(); });

    btnMenu.addEventListener("click", (e) => {
      e.stopPropagation(); menuOpen = !menuOpen;
      menuPopoverEl.hidden = !menuOpen;
      btnMenu.setAttribute("aria-expanded", String(menuOpen));
    });
    $("#btn-theme").addEventListener("click", () => { state.theme = state.theme === "paper" ? "night" : "paper"; saveState(); AUDIO.playRelayTick(); renderChrome(); closeMenu(); });
    $("#colophon-body").innerHTML = DATA.colophonHtml;
    $("#btn-colophon").addEventListener("click", () => { closeMenu(); closeErrataDrawer(false); AUDIO.playPaperTurn(); colophonModal.showModal(); syncWorldBridge(); });
    $("#btn-close-colophon").addEventListener("click", () => colophonModal.close());
    $("#btn-ok-colophon").addEventListener("click", () => colophonModal.close());
    colophonModal.addEventListener("close", syncWorldBridge);
    $("#btn-override").addEventListener("click", () => {
      closeMenu(); closeFolio(); closeErrataDrawer(false);
      state.overrideUnlocked = true; state.maxBeatReached = BEATS.length - 1; saveState();
      AUDIO.playBulkheadOpen();
      renderScrollyTrack(); renderChrome();
      window.setTimeout(() => scrollToBeat(BEATS.length - 1), 80);
    });
    $("#btn-menu-reset").addEventListener("click", resetAll);
    $("#btn-reset-session").addEventListener("click", resetAll);
    btnOpenCountersign.addEventListener("click", () => { closeErrataDrawer(false); scrollToBeat(BEATS.length - 1); });

    // Clickable World-Anchored Diegetic Cue Bubble -> Fires the linked world prop directly!
    if (stageCueBubbleEl) {
      stageCueBubbleEl.addEventListener("click", (e) => {
        e.stopPropagation();
        const pid = stageCueBubbleEl.dataset.cueProp;
        if (pid) window.ERRATA_WORLD?.triggerProp?.(pid);
      });
    }

    $("#btn-close-folio").addEventListener("click", closeFolio);
    folioBackdropEl.addEventListener("click", (e) => { if (e.target === folioBackdropEl) closeFolio(); });
    $$(".folio-tab").forEach((tb) => tb.addEventListener("click", () => {
      state.activeDoc = tb.dataset.fdoc;
      if (state.activeDoc === "book") state.splitDesk = false;
      saveState(); AUDIO.playPaperTurn(); renderChrome(); renderAllFolioPanes();
      primaryStageEl.scrollTop = 0;
    }));
    $$(".sec-tab").forEach((tb) => tb.addEventListener("click", () => { state.secondaryDoc = tb.dataset.secDoc; saveState(); AUDIO.playPaperTurn(); renderChrome(); renderAllFolioPanes(); }));
    btnFolioSplit.addEventListener("click", () => {
      if (window.innerWidth < SPLIT_BREAKPOINT) { showMarginNote(t("50/50 Compare requires desktop width (≥1180px).", "50/50 대조는 데스크톱 화면(≥1180px)에서 지원됩니다.")); return; }
      if (state.activeDoc === "book") {
        state.activeDoc = "doc1";
        state.secondaryDoc = "doc2";
        state.splitDesk = true;
      } else {
        state.splitDesk = !state.splitDesk;
        if (state.splitDesk && state.secondaryDoc === state.activeDoc) state.secondaryDoc = complementaryDoc(state.activeDoc);
      }
      saveState(); AUDIO.playPaperTurn(); renderChrome(); renderAllFolioPanes();
    });
    $("#btn-close-split").addEventListener("click", () => { state.splitDesk = false; saveState(); renderChrome(); renderAllFolioPanes(); });

    const bindPaneClicks = (el) => el.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-card]")) { e.preventDefault(); openIndexCardModal(); return; }
      const sp = e.target.closest(".pinnable");
      if (sp) { e.preventDefault(); handleSpanSelect(sp, { x: e.clientX, y: e.clientY }); }
    });
    bindPaneClicks(scrollyTrackEl);
    bindPaneClicks(primaryStageEl);
    bindPaneClicks(secondaryStageEl);

    $$("[data-pin-open]").forEach((b) => b.addEventListener("click", () => openFolio(b.dataset.pinOpen)));
    $("#btn-banner-split").addEventListener("click", () => openFolio(state.activeDoc === "book" ? "doc1" : state.activeDoc, { split: true }));
    $("#btn-cancel-pin").addEventListener("click", cancelPendingPin);
    $("#btn-dismiss-toast").addEventListener("click", () => { floatingToastEl.hidden = true; });
    $("#btn-close-lens").addEventListener("click", () => closeLensPopover(true));

    card3dStage.addEventListener("mousemove", (e) => {
      if (cardFlipped || reducedMotion()) return;
      const r = card3dStage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      card3dInner.style.transition = "transform 0.08s linear";
      card3dInner.style.transform = `rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg)`;
    });
    card3dStage.addEventListener("mouseleave", () => { if (!cardFlipped) { card3dInner.style.transition = ""; card3dInner.style.transform = ""; } });
    btnFlipCard.addEventListener("click", () => {
      cardFlipped = !cardFlipped; card3dInner.style.transition = ""; card3dInner.style.transform = "";
      card3dInner.classList.toggle("is-flipped", cardFlipped);
      btnFlipCard.textContent = cardFlipped ? t("Show Front (참집)", "앞면 보기 (참집)") : t("Flip Card Over", "카드 뒤집기");
      btnFlipCard.setAttribute("aria-pressed", String(cardFlipped));
      AUDIO.playPaperTurn();
    });
    $("#btn-close-card").addEventListener("click", () => cardModal.close());
    $("#btn-ok-card").addEventListener("click", () => cardModal.close());
    cardModal.addEventListener("close", syncWorldBridge);

    document.addEventListener("click", (e) => {
      if (menuOpen && !menuPopoverEl.contains(e.target) && e.target !== btnMenu) closeMenu();
      if (!lensPopoverEl.hidden && !lensPopoverEl.contains(e.target) && !e.target.closest(".lens-token") && !e.target.closest("#stage-cue-bubble")) closeLensPopover(false);
    });

    // Natural Scrollytelling: native browser scroll handles ArrowUp/Down/PageUp/Down smoothly!
    // No ArrowRight beat-skipping ever!
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (colophonModal.open || cardModal.open) return;
        if (!coverGateEl.hidden) return;
        if (menuOpen) { e.preventDefault(); closeMenu(); }
        else if (!lensPopoverEl.hidden) { e.preventDefault(); closeLensPopover(true); }
        else if (drawerOpen) { e.preventDefault(); closeErrataDrawer(true); }
        else if (folioOpen) { e.preventDefault(); closeFolio(); }
        else if (pendingSpan) { e.preventDefault(); cancelPendingPin(); }
        return;
      }
      const act = document.activeElement;
      if (act && act.classList.contains("pinnable")) {
        const isP = (e.key === "p" || e.key === "P") && !e.ctrlKey && !e.metaKey && !e.altKey;
        if (e.key === "Enter" || e.key === " " || isP) { e.preventDefault(); handleSpanSelect(act, null); }
      }
    });

    window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
    window.addEventListener("resize", () => { applyProximityCardLayout(); scheduleScrollUpdate(); }, { passive: true });

    /* ---- Direct Fullscreen Canvas Prop Click Router ---- */
    window.addEventListener("errata:prop-click", (e) => {
      const prop = e.detail;
      if (!prop) return;
      if (!state.touchedProps.includes(prop.id)) { state.touchedProps.push(prop.id); saveState(); }

      switch (prop.action) {
        case "doorway":
          showMarginNote(t(
            'The doorway where the woman in the grey wool coat stood holding her elbows: "The thing. For the hot."',
            '회색 울 코트의 여자가 양 팔꿈치를 감싸 쥐고 서 있던 문턱: "그거. 뜨거운 거."'
          ), "ZONE I · DOORWAY");
          break;
        case "books":
          showMarginNote(t(
            'Forty-one years of bound notebooks and the 2016 monograph marked with a red ribbon: "The exception is the error."',
            '41년 치 제본 노트와 붉은 리본이 꽂힌 2016년 저서: "예외가 곧 오류다."'
          ), "ZONE I · ARCHIVE SHELF");
          break;
        case "kettle":
          markGateDone("kettle");
          showMarginNote(t(
            "Steam rises from the steel kettle. Beside it sit two mismatched mugs—the blue one chipped at the rim.",
            "주전자에서 김이 피어오릅니다. 옆에는 짝이 다른 머그컵 두 개—파란 컵은 입구가 살짝 깨져 있습니다."
          ), "ZONE I · KETTLE");
          refreshBeatCard(1); renderChrome(); syncWorldBridge();
          break;
        case "xray":
          toggleHeatMap();
          showMarginNote(t(
            `Surprisal X-Ray ${state.heatMapOn ? "on" : "off"} — notice the 4.85 b/tok reticle on the upper drawer.`,
            `Surprisal X-Ray ${state.heatMapOn ? "켜짐" : "꺼짐"} — 상단 서랍의 4.85 b/tok 레티클을 확인하세요.`
          ), "ZONE I · X-RAY");
          break;
        case "card":
          markGateDone("drawer");
          openIndexCardModal();
          refreshBeatCard(3); renderChrome(); syncWorldBridge();
          break;
        case "zurich":
          showMarginNote(t(
            "Framed programme: Symposium on Regularization, Zurich, Nov 12 — Session 4B listed under I. Sohn.",
            "액자 속 안내문: 11월 12일 취리히 심포지엄 — 세션 4B 연사 아이작 손."
          ), "ZONE I · ZURICH PROGRAMME");
          break;
        case "market":
          showMarginNote(t(
            'Jean-Talon vendor: "Four pounds of the soft Rougemont pears, Monsieur? They bruise in this sleet."',
            '장탈롱 시장 상인: "무른 루즈몽 배 4파운드요? 이런 진눈깨비엔 봉투가 금방 찢어지는데."'
          ), "ZONE II · JEAN-TALON");
          break;
        case "pharmacy":
          showMarginNote(t(
            "Pharmacie Saint-Laurent: monthly maintenance prescription for H. Sohn filled Dec 1 — NOT COLLECTED as of Dec 9.",
            "생로랑 약국: H. Sohn 월간 정기 처방전 12월 1일 조제 완료 — 12월 9일 현재 미수령."
          ), "ZONE II · PHARMACIE");
          break;
        case "fork": {
          const nextPick = VALID_ALIBIS[(state.alibiDrawCount) % VALID_ALIBIS.length];
          state.activeAlibi = nextPick;
          state.alibiDrawCount += 1;
          if (!state.seenAlibis.includes(nextPick)) state.seenAlibis.push(nextPick);
          saveState();
          window.ERRATA_WORLD?.pulseRack(nextPick);
          refreshBeatCard(8);
          syncWorldBridge();
          showMarginNote(t(`Street display cycling: ${DATA.doc2.alibis[nextPick].label}.`, `거리 전광판 전환: ${DATA.doc2.alibis[nextPick].label}.`), "ZONE II · BUS DEPOT");
          break;
        }
        case "lens": {
          window.ERRATA_WORLD?.pulseLens?.(true);
          const l2Btn = $('.story-card[data-beat="9"] .lens-token[data-lens="L2-02"]', scrollyTrackEl);
          if (l2Btn) {
            openLensPopover("L2-02", l2Btn, "book");
          } else {
            showMarginNote(t(
              'Street kiosk active: click the blue "I [0.9977]" word in the card to open the probability distribution.',
              '거리 단말기 활성: 카드 속 파란 "I [0.9977]" 토큰을 눌러 확률 분포를 열어 보세요.'
            ), "ZONE II · KIOSK");
          }
          break;
        }
        case "mina":
          state.trackChangesOn = !state.trackChangesOn; saveState();
          refreshBeatCard(10); refreshBeatCard(14);
          showMarginNote(t(
            `Dr. Mina Seo looks up from her laptop. Track Changes ${state.trackChangesOn ? "visible" : "hidden"}.`,
            `미나 서가 노트북에서 고개를 듭니다. 변경 이력 ${state.trackChangesOn ? "표시" : "숨김"}.`
          ), "ZONE III · DR. MINA SEO");
          break;
        case "director":
          showMarginNote(t(
            'Director Sylvie Tremblay: "Twice in October we found her on Rue Saint-Viateur at 1 AM in slippers, at minus six."',
            '트랑블레 원장: "10월에만 두 번, 새벽 1시 영하 6도 거리에 실내화 차림으로 서 계셨습니다."'
          ), "ZONE III · DIRECTOR TREMBLAY");
          break;
        case "scope": {
          const order = ["knowledge", "fog", "fork"];
          const curIdx = order.indexOf(state.activeEntropyKey || "fork");
          if (state.activeEntropyKey === "fork" && !state.entropyFloatZoom) state.entropyFloatZoom = true;
          else { state.entropyFloatZoom = false; state.activeEntropyKey = order[(curIdx + 1) % order.length]; }
          saveState(); syncWorldBridge();
          refreshBeatCard(13);
          break;
        }
        case "cabinet":
          if (isExhibitDUnlocked()) {
            showMarginNote(t(
              "Visitor ledger open to Dec 3 (M. Seo, 14:12–14:29). Top drawer holds Exhibit D and Specimen SB-2023-0417.",
              "방문자 장부 12월 3일 기록(M. Seo, 14:12–14:29). 상단 서랍에 증빙 D와 동의서 SB-2023-0417이 있습니다."
            ), "ZONE III · VISITOR LEDGER");
          } else {
            AUDIO.playErrorTap();
            showMarginNote(t("File Erratum #4 in the card to open Exhibit D and unseal Room 4E.", "카드에서 정오표 #4를 제출하면 증빙 D와 4E호 문이 열립니다."), "ZONE III · LOCKED");
          }
          break;
        case "seal":
          if (isDoc4FullUnlocked()) scrollToBeat(16);
          else {
            AUDIO.playErrorTap();
            showMarginNote(t(`Secure-unit door locked (${state.filedPins.length}/4 errata).`, `보안 병동 문 잠김 (${state.filedPins.length}/4 정오표).`), "ROOM 4E · LOCKED");
          }
          break;
        case "corkboard":
          showMarginNote(t("Hana's corkboard: 2004 dictionary slips beside Isaac's pencil cards.", "하나의 코르크 보드: 2004년 사전 정오표 옆 아이작의 연필 카드."), "ZONE IV · CORKBOARD");
          break;
        case "sill":
          showMarginNote(t(
            "Two notebooks on the sunlit sill—hers: definitions without headwords; his: headwords without definitions.",
            "창턱 위 두 권의 노트—누나의 노트는 표제어 없는 뜻풀이, 동생의 노트는 뜻풀이 없는 표제어."
          ), "ZONE IV · SILL");
          break;
        case "sheet10":
          state.strikeCompleted = true; saveState();
          window.ERRATA_WORLD?.setStrikeProgress?.(1);
          refreshBeatCard(20); renderChrome(); syncWorldBridge();
          showMarginNote(t('Sheet 10 on the porch table: "She can [not] choose." Toggle OCR Layer in the card.', '현관 탁자 위 시트 10: "She can [not] choose." 카드에서 OCR 레이어를 확인하세요.'), "ZONE IV · SHEET 10");
          break;
        case "countersign":
          if (isDoc4FullUnlocked()) scrollToBeat(21);
          break;
      }
    });
  }

  bindAll();
  renderScrollyTrack();
  renderChrome();
  if (state.coverDismissed) {
    coverGateEl.hidden = true;
    document.body.classList.remove("is-cover-open");
    if (scrollCueHintEl) scrollCueHintEl.hidden = false;
  } else {
    document.body.classList.add("is-cover-open");
  }

  const waitWorld = window.setInterval(() => {
    if (window.ERRATA_WORLD) {
      window.clearInterval(waitWorld);
      updateScrollChoreography(true);
    }
  }, 40);
})();
