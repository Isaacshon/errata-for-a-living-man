/* ==========================================================================
   Errata for a Living Man — Single-Beat Living Cinema-Book (archive_ui.js)
   22 world-coupled, rhythm-locked beats across four Montreal winter zones:
     - Full-width 16:9 WebGL2 stage coupled 1:1 with centered single-beat prose
     - Live world-anchored diegetic speech & interactive object callouts
     - Zero key-hold skipping (e.repeat blocked + 380ms guard + World-Action Gates)
     - Complete bilingual literary reading mode (EN default / natural literary KR)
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

  const STORAGE_KEY = "errata_living_man_cinema_v10";
  const BEAT_COOLDOWN_MS = 380;
  const VALID_DOCS = ["doc1", "doc2", "doc3", "doc4"];
  const VALID_ALIBIS = ["A", "B", "C"];
  const VALID_PINS = Object.keys(DATA.pins);
  const VALID_ENDINGS = Object.keys(DATA.endings);
  const SPLIT_BREAKPOINT = 1180;
  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     22 CHOREOGRAPHED WORLD-COUPLED BEATS (1 Beat = 1 Camera Cut + 1 Live Cue)
     ------------------------------------------------------------------------ */
  const BEATS = [
    // ---- ACT I · ZONE I: 4F SLIAS OFFICE (Beats 0..5) ----
    {
      id: 0, act: "ACT I · ZONE I", doc: "doc1", x: 74, pose: "idle", facing: -1, camOffsetX: 28,
      spotlight: "r1-door",
      locEn: "4F SLIAS Office · Doorway", locKr: "SLIAS 4층 연구실 · 문턱",
      voiceEn: "DESMOND ACHTERBERG · HELD NOTICE", voiceKr: "데스몬드 아흐터베르크 · 보류된 부고 초고",
      cue: { x: 46, y: 150, speakerEn: "WOMAN IN GREY COAT", speakerKr: "회색 코트의 여자", textEn: "“The thing. For the hot.”", textKr: "“그거. 뜨거운 거.”", propId: "r1-door" },
      nextEn: "Watch Isaac at the Kettle", nextKr: "주전자 앞 아이작 보기",
    },
    {
      id: 1, act: "ACT I · ZONE I", doc: "doc1", x: 252, pose: "inspect", facing: 1, camOffsetX: 24,
      spotlight: "r1-kettle", gateProp: "r1-kettle",
      gateCheck: (st) => st.doneGates.includes("kettle"),
      gatePromptEn: "Click the steaming kettle in the office (or tap below)",
      gatePromptKr: "화면 속 끓는 주전자를 클릭하세요 (또는 아래 버튼)",
      gateBtnEn: "Inspect Kettle & Two Mugs", gateBtnKr: "주전자와 머그컵 2개 살피기",
      locEn: "4F SLIAS Office · Tea Console", locKr: "SLIAS 4층 연구실 · 찻상과 주전자",
      voiceEn: "DESMOND ACHTERBERG · HELD NOTICE", voiceKr: "데스몬드 아흐터베르크 · 보류된 부고 초고",
      cue: { x: 266, y: 222, speakerEn: "CLICK IN SCENE · KETTLE", speakerKr: "화면 클릭 · 주전자", textEn: "Two mugs — one white, one cracked blue", textKr: "짝 다른 머그컵 둘 — 흰 컵과 금 간 파란 컵", propId: "r1-kettle" },
      nextEn: "Step to the Walnut Desk", nextKr: "호두나무 책상으로 다가가기",
    },
    {
      id: 2, act: "ACT I · ZONE I", doc: "doc1", x: 348, pose: "read", facing: 1, camOffsetX: 18,
      spotlight: "r1-books",
      locEn: "4F SLIAS Office · Desk & Shelves", locKr: "SLIAS 4층 연구실 · 책상과 41년 서가",
      voiceEn: "OCTOBER 2024 PROFILE · RECALLED", voiceKr: "2024년 10월 프로필 기록",
      cue: { x: 152, y: 112, speakerEn: "2016 MONOGRAPH", speakerKr: "2016년 저서 첫 페이지", textEn: "“The exception is the error.”", textKr: "“예외가 곧 오류다.”", propId: "r1-books" },
      nextEn: "Inspect the Ajar Upper Drawer", nextKr: "반쯤 열린 상단 서랍 열어보기",
    },
    {
      id: 3, act: "ACT I · ZONE I", doc: "doc1", x: 426, pose: "inspect", facing: 1, camOffsetX: 16,
      spotlight: "r1-drawer", gateProp: "r1-drawer",
      gateCheck: (st) => st.doneGates.includes("drawer"),
      gatePromptEn: "Click the ajar desk drawer (or flip Card #01 below)",
      gatePromptKr: "열린 서랍을 클릭하거나 아래 카드 #01을 뒤집어 보세요",
      gateBtnEn: "Open Upper Drawer & X-Ray", gateBtnKr: "상단 서랍 열기 & X-Ray 켜기",
      locEn: "4F SLIAS Office · Upper Drawer", locKr: "SLIAS 4층 연구실 · 상단 서랍",
      voiceEn: "ARCHIVAL ARTIFACT · CARD #01", voiceKr: "서랍 속 유물 · 색인 카드 #01",
      cue: { x: 430, y: 242, speakerEn: "CLICK IN SCENE · DRAWER", speakerKr: "화면 클릭 · 상단 서랍", textEn: "4.85 b/tok · Unlined cotton cards", textKr: "4.85 b/tok · 고무줄 묶인 무지 면지 카드", propId: "r1-drawer" },
      nextEn: "Check the Zurich Programme", nextKr: "출구 옆 취리히 안내판 확인",
    },
    {
      id: 4, act: "ACT I · ZONE I", doc: "doc1", x: 562, pose: "lookup", facing: 1, camOffsetX: -12,
      spotlight: "r1-zurich",
      locEn: "Rue Saint-Laurent Subway Stairs · Dec 1", locKr: "생로랑 지하철 계단 앞 · 12월 1일",
      voiceEn: "DR. LAURENT DESCHAMPS · IN THE SLEET", voiceKr: "로랑 데샹 박사 · 진눈깨비 속 증언",
      cue: { x: 584, y: 126, speakerEn: "DR. DESCHAMPS", speakerKr: "데샹 박사", textEn: "“Zurich? He never got on the plane.”", textKr: "“취리히? 비행기조차 타지 않았어.”", propId: "r1-zurich" },
      nextEn: "Check HR Biographical Sheet", nextKr: "SLIAS 인사 기록 확인",
    },
    {
      id: 5, act: "ACT I · ZONE I", doc: "doc1", x: 598, pose: "idle", facing: 1, camOffsetX: 0,
      spotlight: "r1-zurich",
      locEn: "SLIAS Glass Exit · Night Snow", locKr: "SLIAS 유리 출구 · 영하 9°C 밤눈",
      voiceEn: "DESMOND ACHTERBERG · CLOSING NOTE", voiceKr: "데스몬드 아흐터베르크 · 취재 마감",
      cue: { x: 598, y: 214, speakerEn: "OUTSIDE · −9°C", speakerKr: "건물 밖 · 영하 9°C", textEn: "Public terminal online on Rue Saint-Laurent", textKr: "생로랑 거리 공개 단말기 작동 중", propId: null },
      nextEn: "Step Out onto Rue Saint-Laurent →", nextKr: "눈 내리는 생로랑 거리로 나가기 →",
    },

    // ---- ACT II · ZONE II: RUE SAINT-LAURENT -9°C OPEN NIGHT (Beats 6..9) ----
    {
      id: 6, act: "ACT II · ZONE II", doc: "doc2", x: 742, pose: "lookup", facing: 1, camOffsetX: 30,
      spotlight: "r2-market",
      locEn: "Rue Saint-Laurent · Jean-Talon Stall (−9°C)", locKr: "생로랑 거리 · 장탈롱 시장 가판대 (−9°C)",
      voiceEn: "OUTDOORS · JEAN-TALON MARKET", voiceKr: "야외 현장 · 장탈롱 시장 천막 아래",
      cue: { x: 758, y: 224, speakerEn: "MARKET VENDOR", speakerKr: "시장 상인", textEn: "“Four pounds, Monsieur? The soft ones?”", textKr: "“무른 배로 4파운드요? 봉투가 찢어질 텐데.”", propId: "r2-market" },
      nextEn: "Walk Past the Pharmacy", nextKr: "생로랑 약국 앞으로 걷기",
    },
    {
      id: 7, act: "ACT II · ZONE II", doc: "doc2", x: 906, pose: "inspect", facing: 1, camOffsetX: 24,
      spotlight: "r2-pharmacy",
      locEn: "Pharmacie Saint-Laurent · Neon Cross", locKr: "생로랑 약국 · 초록 네온 십자가",
      voiceEn: "DISPENSING LOG · DEC 9 CHECK", voiceKr: "약국 조제 기록 · 12월 9일 조회",
      cue: { x: 960, y: 138, speakerEn: "PHARMACIE SAINT-LAURENT", speakerKr: "생로랑 약국", textEn: "H. DOH · Dec 1 · NOT COLLECTED", textKr: "H. DOH · 12월 1일 처방 · 미수령", propId: "r2-pharmacy" },
      nextEn: "Step to the Bus Shelter", nextKr: "버스 정류장으로 걸어가기",
    },
    {
      id: 8, act: "ACT II · ZONE II", doc: "doc2", x: 1038, pose: "inspect", facing: 1, camOffsetX: 20,
      spotlight: "r2-depot", gateProp: "r2-depot",
      gateCheck: (st) => st.filedPins.includes("PIN-01"),
      gatePromptEn: "Ask K-0.9999 below (or click the bus depot) & file Erratum #1",
      gatePromptKr: "K-0.9999에게 질문(또는 정류장 클릭) 후 정오표 #1을 제출하세요",
      gateBtnEn: "Ask K-0.9999 at the Depot", gateBtnKr: "버스 정류장에서 K-0.9999 호출",
      locEn: "Bus Shelter · K-0.9999 Street Feed", locKr: "버스 정류장 · K-0.9999 3중 분기",
      voiceEn: "DOCUMENT II · ADAPTER v4.2 (UNSIGNED)", voiceKr: "문서 II · K-0.9999 미서명 어댑터 v4.2",
      cue: { x: 1044, y: 158, speakerEn: "CLICK IN SCENE · BUS DEPOT", speakerKr: "화면 클릭 · 버스 정류장 전광판", textEn: "Three accounts of November 16", textKr: "11월 16일에 대한 서로 다른 세 가지 대답", propId: "r2-depot" },
      nextEn: "Approach the SLIAS Street Kiosk", nextKr: "파란 SLIAS 거리 단말기로 이동",
    },
    {
      id: 9, act: "ACT II · ZONE II", doc: "doc2", x: 1178, pose: "inspect", facing: 1, camOffsetX: 12,
      spotlight: "r2-console", gateProp: "r2-console",
      gateCheck: (st) => st.filedPins.includes("PIN-02"),
      gatePromptEn: "Click “I [0.9977]” below → select “she [0.0003]” & file Erratum #2",
      gatePromptKr: "아래 파란 토큰 “I [0.9977]”을 눌러 “she [0.0003]” 선택 후 정오표 #2 제출",
      gateBtnEn: "Focus Probability Lens", gateBtnKr: "확률 렌즈 열기",
      locEn: "SLIAS Public Kiosk · Probability Lens", locKr: "SLIAS 거리 단말기 · 확률 렌즈",
      voiceEn: "DOCUMENT II · NEXT-TOKEN DISTRIBUTION", voiceKr: "문서 II · 억눌린 다음 토큰 확률 분포",
      cue: { x: 1188, y: 156, speakerEn: "STREET KIOSK · LENS", speakerKr: "거리 단말기 · 확률 렌즈", textEn: "As [I · 0.9977] once said…", textKr: "“As [I · 0.9977] once said…”", propId: "r2-console" },
      nextEn: "Enter Résidence Saint-Viateur →", nextKr: "생비아퇴르 요양원으로 들어가기 →",
    },

    // ---- ACT III · ZONE III: RÉSIDENCE SAINT-VIATEUR (Beats 10..15) ----
    {
      id: 10, act: "ACT III · ZONE III", doc: "doc3", x: 1356, pose: "idle", facing: 1, camOffsetX: 34,
      spotlight: "r3-audit", gateProp: "r3-audit",
      gateCheck: (st) => st.filedPins.includes("PIN-03"),
      gatePromptEn: "Compare Exhibit F with the HR profile & file Erratum #3",
      gatePromptKr: "실종 전단(증빙 F)과 인사 기록을 대조해 정오표 #3을 제출하세요",
      gateBtnEn: "Toggle Mina's Track Changes", gateBtnKr: "미나의 변경 이력(Track Changes) 전환",
      locEn: "Résidence Saint-Viateur · Mina's Table", locKr: "생비아퇴르 요양원 · 미나 서의 테이블",
      voiceEn: "DR. MINA SEO · AUDIT 19-B (DRAFT 7)", voiceKr: "미나 서 박사 · 감사 보고서 19-B (7차 초고)",
      cue: { x: 1404, y: 222, speakerEn: "DR. MINA SEO", speakerKr: "미나 서 박사", textEn: "“The model is not malfunctioning.”", textKr: "“모델은 고장 난 게 아닙니다.”", propId: "r3-audit" },
      nextEn: "Listen by the Courtyard Window", nextKr: "눈 내리는 안뜰 유리창 앞 대화 듣기",
    },
    {
      id: 11, act: "ACT III · ZONE III", doc: "doc3", x: 1468, pose: "idle", facing: 1, camOffsetX: 26,
      spotlight: "r3-director",
      locEn: "Courtyard Corridor · Dec 6 Interview (1/2)", locKr: "안뜰 유리창 앞 · 12월 6일 대면 녹취 (1/2)",
      voiceEn: "LIVE CORRIDOR EXCHANGE · MINA & TREMBLAY", voiceKr: "복도 현장 대면 · 미나 서 × 트랑블레 원장",
      cue: { x: 1404, y: 222, speakerEn: "DR. MINA SEO", speakerKr: "미나 서 박사", textEn: "“She missed one noun — kettle.”", textKr: "“명사 하나 — 주전자를 놓쳤을 뿐입니다.”", propId: "r3-audit" },
      nextEn: "Hear Director Tremblay's Answer", nextKr: "트랑블레 원장의 반론 듣기",
    },
    {
      id: 12, act: "ACT III · ZONE III", doc: "doc3", x: 1492, pose: "lookup", facing: 1, camOffsetX: 22,
      spotlight: "r3-director",
      locEn: "Courtyard Corridor · Dec 6 Interview (2/2)", locKr: "안뜰 유리창 앞 · 12월 6일 대면 녹취 (2/2)",
      voiceEn: "DIRECTOR SYLVIE TREMBLAY · RÉSIDENCE SAINT-VIATEUR", voiceKr: "실비 트랑블레 원장 · 생비아퇴르 요양원",
      cue: { x: 1528, y: 226, speakerEn: "DIR. TREMBLAY", speakerKr: "트랑블레 원장", textEn: "“You work with numbers. I work with winter.”", textKr: "“박사님은 숫자를 다루지만, 난 겨울을 다뤄요.”", propId: "r3-director" },
      nextEn: "Inspect the Corridor Scope", nextKr: "벽면 스코프와 잔차 확인",
    },
    {
      id: 13, act: "ACT III · ZONE III", doc: "doc3", x: 1716, pose: "lookup", facing: 1, camOffsetX: 16,
      spotlight: "r3-scope",
      locEn: "Corridor Wall · Voice & Semantic Scope", locKr: "복도 우측 벽면 · 160입자 스코프",
      voiceEn: "DOCUMENT III · SECTION 2", voiceKr: "문서 III · 2절 (안개 vs 세 갈래 길)",
      cue: { x: 1789, y: 122, speakerEn: "WALL SCOPE · CLICK TO CYCLE", speakerKr: "벽면 스코프 · 클릭해 전환", textEn: "Ignorance scatters. This has three straight lines.", textKr: "무지는 흩어지지만, 이건 정확히 세 갈래입니다.", propId: "r3-scope" },
      nextEn: "Examine the 13-Token Crontab Gap", nextKr: "13토큰과 삭제된 크론탭 확인",
    },
    {
      id: 14, act: "ACT III · ZONE III", doc: "doc3", x: 1746, pose: "read", facing: 1, camOffsetX: 16,
      spotlight: "r3-cabinet",
      locEn: "Records Cabinet · November 16 Pipeline", locKr: "기록 캐비닛 · 11월 16일 밤의 13토큰",
      voiceEn: "EXHIBITS A & B · cl100k_base AUDIT", voiceKr: "증빙 A & B · cl100k_base 13토큰 대조",
      cue: { x: 1790, y: 176, speakerEn: "OFFBOARD · 00:08:11", speakerKr: "자동 퇴사 · 00:08:11", textEn: "2,118 tokens vs. 2,131 · crontab purged", textKr: "2,118 vs 2,131 토큰 · 크론탭 자동 삭제", propId: "r3-cabinet" },
      nextEn: "Open auth.log & Visitor Ledger", nextKr: "접속 로그(auth.log)와 방문자 장부 열기",
    },
    {
      id: 15, act: "ACT III · ZONE III", doc: "doc3", x: 1812, pose: "inspect", facing: 1, camOffsetX: 14,
      spotlight: "r4-seal", gateProp: "r3-cabinet",
      gateCheck: (st) => st.filedPins.includes("PIN-04") || st.overrideUnlocked,
      gatePromptEn: "File Erratum #4 below to open Exhibit D, Exhibit G & Room 4E",
      gatePromptKr: "아래 정오표 #4를 제출해 증빙 D·G와 4E호 보안 문을 여세요",
      gateBtnEn: "Inspect Records Cabinet", gateBtnKr: "기록 캐비닛 확인",
      locEn: "Visitor Ledger & East-Wing Magnetic Door", locKr: "방문자 장부 & 4E호 자석 보안 문",
      voiceEn: "EXHIBITS C, D & G · THE 02:51 SESSION", voiceKr: "증빙 C, D, G · 새벽 02:51의 기록",
      cue: { x: 1906, y: 122, speakerEn: "MAGNETIC DOOR · 4E", speakerKr: "4E호 보안 문", textEn: "4 / 5 errata releases the east-wing latch", textKr: "정오표 4건 제출 시 4E호 잠금 해제", propId: "r4-seal" },
      nextEn: "Step Inside Room 4E →", nextKr: "아침 빛이 드는 4E호로 들어가기 →",
    },

    // ---- ACT IV · ZONE IV: ROOM 4E & SNOWY MONTREAL DUPLEX PORCH (Beats 16..21) ----
    {
      id: 16, act: "ACT IV · ZONE IV", doc: "doc4", x: 1998, pose: "read", facing: 1, camOffsetX: 24,
      spotlight: "r4-board",
      locEn: "Room 4E · Corkboard (Morning Light)", locKr: "4E호 · 코르크 보드 (몬트리올 아침)",
      voiceEn: "ISAAC DOH · BEDSIDE ERRATA SHEETS 2, 4, 6", voiceKr: "아이작 도 · 침대 옆 2B 연필 정오표 (11월 12~14일)",
      cue: { x: 2012, y: 126, speakerEn: "CORKBOARD · ROOM 4E", speakerKr: "4E호 코르크 보드", textEn: "2004 dictionary slips beside pencil cards", textKr: "2004년 사전 정오표 옆 아이작의 연필 카드", propId: "r4-board" },
      nextEn: "Walk to the Sunlit Windowsill", nextKr: "햇살 비치는 창턱으로 걸어가기",
    },
    {
      id: 17, act: "ACT IV · ZONE IV", doc: "doc4", x: 2142, pose: "read", facing: 1, camOffsetX: 22,
      spotlight: "r4-sill",
      locEn: "Room 4E · Sunlit Sill & Orange Chair", locKr: "4E호 · 창턱과 주황색 플라스틱 의자",
      voiceEn: "ISAAC'S NAVY NOTEBOOK · SHEETS 5–9", voiceKr: "아이작의 남색 노트 · 16일 밤의 기록",
      cue: { x: 2224, y: 226, speakerEn: "ROOM 4E · SIXTEEN NIGHTS", speakerKr: "4E호 · 열여섯 번의 밤", textEn: "“Tell him I still know what insufferable means.”", textKr: "“난 아직 ‘참을 수 없다’는 단어 뜻은 안다고 전해.”", propId: "r4-sill" },
      nextEn: "Compare Sheet 8 with Exhibit G", nextKr: "시트 8과 2023년 동의서(증빙 G) 대조",
    },
    {
      id: 18, act: "ACT IV · ZONE IV", doc: "doc4", x: 2178, pose: "inspect", facing: 1, camOffsetX: 18,
      spotlight: "r4-sill", gateProp: "r4-sill",
      gateCheck: (st) => st.filedPins.includes("PIN-05") || st.overrideUnlocked,
      gatePromptEn: "File Erratum #5 below (Sheet 8 vs. Exhibit G)",
      gatePromptKr: "아래 정오표 #5(시트 8 vs 증빙 G)를 제출하세요",
      gateBtnEn: "Inspect Two Notebooks on Sill", gateBtnKr: "창턱의 노트 두 권 살피기",
      locEn: "Room 4E · Sheet 8 & Specimen SB-2023-0417", locKr: "4E호 · 시트 8과 2023년 음성 동의서",
      voiceEn: "SHEET 8 · THE UNWRITTEN ERRATUM", voiceKr: "시트 8 · 차마 고치지 못한 한 줄",
      cue: { x: 2158, y: 194, speakerEn: "TWO NOTEBOOKS · 6 PENCILS", speakerKr: "짝 없는 노트 두 권 · 연필 여섯 자루", textEn: "Signed April 17, 2023 — with assistance", textKr: "2023년 4월 17일 — 보조 하에 서명됨", propId: "r4-sill" },
      nextEn: "Open Hana's Sage Notebook", nextKr: "하나의 쑥색 노트 펼치기",
    },
    {
      id: 19, act: "ACT IV · ZONE IV", doc: "doc4", x: 2216, pose: "read", facing: -1, camOffsetX: 14,
      spotlight: "r4-sill",
      locEn: "Room 4E · Hana's Sage Notebook", locKr: "4E호 · 하나의 쑥색 노트 (표제어 없는 정의)",
      voiceEn: "HANA DOH · UNCONTESTED HAND", voiceKr: "하나 도 · 누구의 대필도 아닌 그녀의 목소리",
      cue: { x: 2122, y: 196, speakerEn: "HANA'S SAGE NOTEBOOK", speakerKr: "하나의 쑥색 노트", textEn: "“Bring the grey coat. Don't ask me twice.”", textKr: "“회색 코트 챙겨. 두 번 묻지 마.”", propId: "r4-sill" },
      nextEn: "Step Out onto the Snowy Porch →", nextKr: "방충문을 열고 눈 쌓인 현관으로 나가기 →",
    },
    {
      id: 20, act: "ACT IV · ZONE IV", doc: "doc4", x: 2354, pose: "inspect", facing: 1, camOffsetX: 16,
      spotlight: "r4-sheet10", gateProp: "r4-sheet10",
      gateCheck: (st) => st.strikeCompleted || st.overrideUnlocked,
      gatePromptEn: "Drag across “not” on Sheet 10 below (or click Sheet 10 on the porch table)",
      gatePromptKr: "아래 시트 10의 “not” 위를 드래그하세요 (또는 현관 탁자 위 시트 10 클릭)",
      gateBtnEn: "Trace Strike on Sheet 10", gateBtnKr: "시트 10 취소선 그어보기",
      locEn: "Snowy Montreal Duplex Porch · Sheet 10", locKr: "눈 쌓인 듀플렉스 현관 · 시트 10",
      voiceEn: "SHEET 10 OF 10 · 2B GRAPHITE", voiceKr: "시트 10 / 10 · 2B 흑연 원고",
      cue: { x: 2366, y: 224, speakerEn: "CLICK OR DRAG · SHEET 10", speakerKr: "현관 탁자 · 시트 10", textEn: "She can [not] choose.", textKr: "She can [not] choose.", propId: "r4-sheet10" },
      nextEn: "Step to the Porch Steps Plinth", nextKr: "현관 계단 끝 접수대로 이동",
    },
    {
      id: 21, act: "ACT IV · ZONE IV", doc: "doc4", x: 2480, pose: "idle", facing: 1, camOffsetX: 6,
      spotlight: "r4-sign",
      locEn: "Porch Steps · Case 19-B Countersignature", locKr: "눈 쌓인 현관 계단 · 최종 제2서명",
      voiceEn: "SLIAS OFFICE OF COMPLIANCE · FINAL RULING", voiceKr: "SLIAS 감사실 · 최종 처분 및 부서(副署)",
      cue: { x: 2502, y: 204, speakerEn: "CASE 19-B · SECOND SIGNATURE", speakerKr: "파일 19-B · 제2서명 대기", textEn: "Awaiting Reviewer SLIAS-REV-02", textKr: "감사관 SLIAS-REV-02 판결 대기 중", propId: "r4-sign" },
      nextEn: "End of File 19-B", nextKr: "파일 19-B 완료",
    },
  ];

  const defaultState = () => ({
    coverDismissed: false,
    beatIndex: 0,
    maxBeatReached: 0,
    lang: "en",
    activeDoc: "doc1",
    splitDesk: false,
    secondaryDoc: "doc2",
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
      if (VALID_DOCS.includes(p.secondaryDoc)) out.secondaryDoc = p.secondaryDoc;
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
  let lastBeatChangeAt = 0;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const t = (en, kr) => (state.lang === "kr" ? kr : en);

  const coverGateEl = $("#cover-gate");
  const bookScrollEl = $("#book-scroll");
  const bookPageEl = $("#book-page");
  const cinemaActTagEl = $("#cinema-act-tag");
  const cinemaLocEl = $("#cinema-location");
  const cinemaLiveBadgeEl = $("#cinema-live-badge");
  const cinemaScrollFillEl = $("#cinema-scroll-fill");
  const stageCueLayerEl = $("#stage-cue-layer");
  const stageCueBubbleEl = $("#stage-cue-bubble");
  const spvmChipEl = $("#spvm-circle-chip");
  const spvmRingEl = $("#spvm-radius-ring");
  const telStateEl = $("#tel-state");
  const sceneTimelineEl = $("#scene-timeline");
  const barSceneLabelEl = $("#bar-scene-label");
  const bookPageNumEl = $("#book-page-num");
  const btnScenePrev = $("#btn-scene-prev");
  const btnSceneNext = $("#btn-scene-next");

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
  function isSplitVisible() { return Boolean(folioOpen && state.splitDesk && window.innerWidth >= SPLIT_BREAKPOINT); }
  function getPaneEl(pk) { return pk === "secondary" ? secondaryStageEl : primaryStageEl; }
  function getPaneDoc(pk) { return pk === "secondary" ? state.secondaryDoc : state.activeDoc; }
  function complementaryDoc(docId) { return docId === "doc1" ? "doc2" : docId === "doc2" ? "doc3" : docId === "doc3" ? "doc4" : "doc3"; }

  function mentionsHana(str) {
    return /\bhana\b|hana\s*doh|\bh\.?\s*doh\b|하나/i.test(String(str || ""));
  }
  function currentRadiusKm() {
    const radiiKm = ["11.4 km", "7.8 km", "4.9 km", "2.6 km", "1.8 km", "1.4 km"];
    return radiiKm[Math.min(5, state.filedPins.length)];
  }
  function isCurrentBeatGated() {
    if (state.overrideUnlocked) return false;
    const b = BEATS[state.beatIndex];
    return Boolean(b && b.gateCheck && !b.gateCheck(state));
  }
  function markGateDone(tag) {
    if (!state.doneGates.includes(tag)) {
      state.doneGates.push(tag);
      saveState();
    }
  }

  /* ---- Quiet Unlabelled Shrinking Montreal Radius Circle ---- */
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

  /* ---- World Bridge & Live Diegetic Speech/Object Callout Sync ---- */
  function syncWorldBridge({ instant = false, choreograph = false } = {}) {
    const W = window.ERRATA_WORLD;
    const b = BEATS[state.beatIndex] || BEATS[0];
    const gated = isCurrentBeatGated();

    // Update live DOM speech/object callout anchored inside the WebGL2 canvas
    if (stageCueBubbleEl && b.cue) {
      let spEn = b.cue.speakerEn, spKr = b.cue.speakerKr, txEn = b.cue.textEn, txKr = b.cue.textKr;
      if (state.beatIndex === 21 && state.disposition) {
        spEn = "CASE 19-B · FILED"; spKr = "파일 19-B · 접수 완료";
        txEn = "Disposition recorded · Personal Slip issued"; txKr = "최종 처분 기록 · 개인 정오표 발급 완료";
      } else if (state.beatIndex === 15 && isDoc4FullUnlocked()) {
        spEn = "DOOR 4E · UNSEALED"; spKr = "4E호 문 · 잠금 해제";
        txEn = "East-wing latch released · Click to enter"; txKr = "보안 문 해제됨 · 클릭해 4E호 입장";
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
    W.setModalOpen(folioOpen || drawerOpen || colophonModal.open || cardModal.open);
    W.setGateProp?.(gated && b.gateProp ? b.gateProp : null);
    W.setCue?.(b.cue ? { x: b.cue.x, y: b.cue.y, speaker: b.cue.speakerEn, text: b.cue.textEn, actionPropId: b.cue.propId || null } : null);

    if (choreograph) {
      W.choreographBeat({
        x: b.x,
        pose: b.pose || "idle",
        facing: b.facing ?? null,
        camOffsetX: b.camOffsetX || 0,
        spotlightPropId: b.spotlight || null,
        threadSpanId: pendingSpan ? pendingSpan.spanId : undefined,
        instant,
      });
    } else if (pendingSpan) {
      W.setActivePin(pendingSpan.spanId);
    }
  }

  /* ---- Beat Navigation (Strictly 1 Beat at a Time — Zero Key-Hold Skipping!) ---- */
  function goToBeat(idx, { instant = false, bypassGate = false } = {}) {
    const now = performance.now();
    if (!instant && now - lastBeatChangeAt < BEAT_COOLDOWN_MS) return false;
    const clamped = Math.max(0, Math.min(BEATS.length - 1, idx));
    // Enforce current beat's World-Action Gate when moving forward!
    if (!bypassGate && clamped > state.beatIndex && isCurrentBeatGated()) {
      AUDIO.playErrorTap();
      const b = BEATS[state.beatIndex];
      if (b.gateProp) window.ERRATA_WORLD?.setGateProp?.(b.gateProp);
      const gateEl = $('[data-role="world-gate-bar"], .stamp-card', bookPageEl);
      if (gateEl) {
        gateEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        gateEl.classList.remove("is-pulsing");
        void gateEl.offsetWidth;
        gateEl.classList.add("is-pulsing");
      }
      showMarginNote(t(b.gatePromptEn, b.gatePromptKr), t("ACT IN SCENE FIRST", "먼저 장면에서 행동하세요"));
      return false;
    }
    // Block jumping ahead past unreached beats unless overrideUnlocked
    if (!bypassGate && !state.overrideUnlocked && clamped > state.maxBeatReached + 1) {
      AUDIO.playErrorTap();
      return false;
    }
    lastBeatChangeAt = now;
    state.beatIndex = clamped;
    if (clamped > state.maxBeatReached) state.maxBeatReached = clamped;
    state.activeDoc = BEATS[clamped].doc;
    saveState();
    closeLensPopover(false);
    floatingToastEl.hidden = true;
    AUDIO.playPaperTurn();
    renderChrome();
    renderCurrentBeat({ keepScroll: false });
    syncWorldBridge({ choreograph: true, instant });
    return true;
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
        "미나 서 여백 메모: \"당신이 제출하는 정오표는 전부 경찰 연락관에게 복사됩니다. 첫 페이지에 말했어야 했는데.\""
      );
    }
    if (!wasFullBefore && isDoc4FullUnlocked()) {
      msg += t(" Room 4E magnetic door is now unsealed.", " 4E호 자석 보안 문이 열렸습니다.");
    }
    showMarginNote(msg, `ERRATUM FILED · ${pid}`);
    renderChrome();
    renderCurrentBeat({ keepScroll: true });
    syncWorldBridge();
    if (folioOpen) renderAllFolioPanes();
    return true;
  }

  /* ---- Pin Matching (Full Archive 50/50 Compare + Book Spans) ---- */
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
        ${filed ? `<p class="stamp-result-line"><span class="errata-loc">${pin.erratumLoc}</span>${pin.erratumText}</p>` : ""}
        ${filed
          ? `<span class="stamp-filed-badge">&#10003; ${t("Erratum filed", "정오표 접수 완료")} (${state.filedPins.length} / 5)</span>`
          : ready
            ? `<button type="button" class="btn-stamp" data-stamp-pin="${pid}">${t(btnEn, btnKr)}</button>`
            : `<span class="kicker">${t(lockedNoteEn, lockedNoteKr)}</span>`}
      </section>
    `;
  }

  function renderWorldGateBar(beat, actionAttr, doneEn, doneKr) {
    const gated = isCurrentBeatGated();
    return `
      <div class="world-gate-bar ${gated ? "" : "is-done"}" data-role="world-gate-bar">
        <span class="world-gate-msg">
          ${gated
            ? `<strong>${t("SCENE ACTION", "장면 행동 필요")}</strong> &middot; ${t(beat.gatePromptEn, beat.gatePromptKr)}`
            : `<strong>&#10003; ${t("OBSERVED", "확인 완료")}</strong> &middot; ${t(doneEn, doneKr)}`}
        </span>
        ${gated ? `<button type="button" class="btn-stamp" data-gate-action="${actionAttr}">${t(beat.gateBtnEn, beat.gateBtnKr)}</button>` : ""}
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
      if (n && tokObj) n.innerHTML = `<strong>OCR Note:</strong> ${escapeHtml(tokObj.note)}`;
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
        if (bar) { bar.classList.add("is-done"); bar.innerHTML = `<span class="world-gate-msg"><strong>&#10003; ${t("STRUCK", "확인 완료")}</strong> &middot; ${t("Proceed to the porch steps plinth.", "현관 계단 끝 접수대로 이동하세요.")}</span>`; }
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
      renderChrome(); renderCurrentBeat({ keepScroll: true }); syncWorldBridge();
    });
    $('[data-role="btn-toggle-ocr"]', root)?.addEventListener("click", () => { state.sheet10OcrOn = !state.sheet10OcrOn; saveState(); AUDIO.playRelayTick(); syncOcr(); });
    $$(".ocr-cell", root).forEach((c) => c.addEventListener("click", () => { state.activeOcrToken = c.dataset.ocrTok; state.sheet10OcrOn = true; saveState(); AUDIO.playRelayTick(); syncOcr(); }));
  }

  /* ========================================================================
     RENDER SINGLE-BEAT EDITORIAL DECK (22 Crisp, Coupled Bilingual Beats!)
     ======================================================================== */
  function renderCurrentBeat({ keepScroll = false } = {}) {
    const idx = state.beatIndex;
    const b = BEATS[idx];
    const del = (txt) => `<del class="track-del"><span class="sr-only">deleted: </span>${txt}</del>`;
    let body = "";

    cinemaActTagEl.textContent = b.act;
    cinemaLocEl.textContent = t(b.locEn, b.locKr);
    if (cinemaScrollFillEl) {
      cinemaScrollFillEl.style.width = `${Math.round(((idx + 1) / BEATS.length) * 100)}%`;
    }

    if (idx === 3 && state.heatMapOn) {
      cinemaLiveBadgeEl.textContent = "SURPRISAL X-RAY · 4.85 b/tok";
      cinemaLiveBadgeEl.hidden = false;
    } else if (idx === 8 && state.activeAlibi) {
      cinemaLiveBadgeEl.textContent = `CLUSTER ${state.activeAlibi} · DISPLAY ACTIVE`;
      cinemaLiveBadgeEl.hidden = false;
    } else if (idx === 13) {
      cinemaLiveBadgeEl.textContent = `SCOPE · ${state.activeEntropyKey.toUpperCase()}${state.entropyFloatZoom ? " · FLOAT64" : ""}`;
      cinemaLiveBadgeEl.hidden = false;
    } else {
      cinemaLiveBadgeEl.hidden = true;
    }

    if (idx === 0) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `The last time I saw Isaac Doh, a woman in a grey coat was trying to name his kettle. She stood in the doorway of his fourth-floor office holding her own elbows and said, &ldquo;The thing. For the hot.&rdquo;`,
            `내가 아이작 도를 마지막으로 본 날, 회색 울 코트를 입은 여자가 그의 주전자 이름을 떠올리려 애쓰고 있었다. 그녀는 4층 연구실 문턱에 서서 양 팔꿈치를 감싸 쥔 채 말했다. &ldquo;그거. 뜨거운 거.&rdquo;`
          )}</p>
        </div>`;
    } else if (idx === 1) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `Isaac did not give her the word. He filled the kettle, set it on its base, and stood beside her until it clicked off. I had interviewed him nine times by then. I had never seen him wait for anything. Afterward he told me she was a lexicographer he used to work with, and I wrote that down.`,
            `아이작은 단어를 대신 말해주지 않았다. 주전자에 물을 채워 받침대에 올리고, 딸깍 소리가 날 때까지 말없이 그녀 곁에 서 있었다. 나는 그때까지 그를 아홉 번 인터뷰했지만, 그가 무언가를 기다리는 모습은 처음 보았다. 나중에 그는 그녀가 예전에 함께 일했던 사전편찬자라고 말했고, 나는 그대로 수첩에 적었다.`
          )}</p>
          <p>${t(
            `The Institute now asks me to finish this notice by choosing one word for a bracket&mdash;Isaac Kwang-su Doh, 54, <button type="button" class="unresolved-bracket" data-bracket-info="true">[died | disappeared]</button> on or about November 17 in Montreal&mdash;and I have been sitting here for some time with the cursor in it.`,
            `연구소는 이제 괄호 안 단어 하나를 골라 이 부고를 마감해 달라고 한다&mdash;아이작 광수 도(54), 11월 17일경 몬트리올에서 <button type="button" class="unresolved-bracket" data-bracket-info="true">[사망 | 실종]</button>&mdash;나는 한참째 그 괄호 안에 커서를 둔 채 앉아 있다.`
          )}</p>
        </div>
        ${renderWorldGateBar(b, "kettle", "Steam rose from the kettle beside the two mismatched mugs.", "짝이 다른 두 머그컵 옆 주전자에서 김이 올랐습니다.")}`;
    } else if (idx === 2) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `He called it four nines. &ldquo;Ninety-nine point nine nine percent,&rdquo; he told me in October 2024 while snow clicked against the north glass. &ldquo;Fifty-two minutes and thirty-five seconds a year of not being myself.&rdquo; He poured water into two mismatched mugs and set the cracked blue one closer to the door.`,
            `그는 그것을 ‘포 나인스(Four Nines)’라 불렀다. 2024년 10월, 북쪽 유리창에 눈이 부딪히던 날 그가 말했다. &ldquo;99.99퍼센트. 일 년에 나답지 않게 굴 수 있는 시간은 딱 52분 35초죠.&rdquo; 그는 짝이 다른 머그컵 두 개에 물을 따르고, 금 간 파란 컵을 문 쪽으로 밀어 두었다.`
          )}</p>
          <p>${t(
            `<span class="pinnable" tabindex="0" data-span="doc1-motto" data-label="Doc I: 2016 axiom on noise">&ldquo;The exception is the error,&rdquo; ran the epigraph on page one of his 2016 monograph.</span> When I quoted it back to him, he stared at his watch and said, &ldquo;It sounds cleaner in print than it did in a kitchen.&rdquo;`,
            `<span class="pinnable" tabindex="0" data-span="doc1-motto" data-label="Doc I: 2016 axiom on noise">&ldquo;예외가 곧 오류다(The exception is the error).&rdquo; 그의 2016년 저서 첫 페이지 제사였다.</span> 내가 그 문장을 읽어주자 그는 손목시계를 내려다보며 말했다. &ldquo;부엌에서 들릴 때보다 인쇄해 놓으니 훨씬 깔끔하군요.&rdquo;`
          )}</p>
        </div>`;
    } else if (idx === 3) {
      body = `
        <div class="action-bar" style="margin-bottom:0.85rem;">
          <span class="action-bar-label">${t("Upper drawer artifact (4.85 b/tok surprisal spike):", "상단 서랍 유물 (4.85 b/tok 예측률 급등 구간):")}</span>
          <button data-role="btn-heatmap" class="btn-ghost" type="button" aria-pressed="${state.heatMapOn}">
            Surprisal X-Ray: ${state.heatMapOn ? "On" : "Off"}
          </button>
        </div>
        <div class="beat-prose ${state.heatMapOn ? "heat-on" : ""}">
          <p><span class="heat-seg" data-band="hot">${t(
            `Inside his upper right desk drawer sat a rubber-banded stack of unlined cotton index cards. The top card bore two handwritten Korean syllables&mdash;<button type="button" class="index-card-trigger" data-open-card="true">참집</button>&mdash;with no date, gloss, or street number. When I asked what it meant, Doh slid the drawer shut with his hip and asked whether I took sugar.`,
            `오른쪽 상단 서랍 안에는 고무줄로 묶인 무지 면지 색인 카드가 들어 있었다. 맨 위 카드에는 날짜도 뜻풀이도 주소도 없이 손으로 쓴 한글 두 글자&mdash;<button type="button" class="index-card-trigger" data-open-card="true">참집</button>&mdash;만 적혀 있었다. 무슨 뜻이냐고 묻자, 아이작은 엉덩이로 서랍을 밀어 닫으며 설탕을 넣느냐고 되물었다.`
          )}</span></p>
        </div>
        <section class="inline-card-box" style="margin-top:0.9rem; padding:0.85rem 1rem;" aria-label="Unlined 3x5 cotton index card">
          <div class="inline-card-head">
            <span class="kicker">${t("CARD #01 · 3×5 UNLINED RAG · 2B GRAPHITE", "카드 #01 · 무지 면지 · 2B 흑연")}</span>
            <button data-role="btn-inline-flip" class="btn-outline" type="button" aria-pressed="${inlineCardFlipped}">
              ${inlineCardFlipped ? t("Show Front (참집)", "앞면 보기 (참집)") : t("Flip Card Over", "카드 뒤집기")}
            </button>
          </div>
          <div data-role="inline-card-stage" class="card-3d-stage" style="max-width:340px; margin:0 auto;">
            <div data-role="inline-card-inner" class="card-3d-inner ${inlineCardFlipped ? "is-flipped" : ""}">
              <div class="card-face card-face-front">
                <div class="pixel-card-stack"><div class="pixel-card-sheet"><div class="pixel-rubber-band"></div><span class="card-graphite-word">참집</span><span class="pixel-card-tag">3&times;5 RAG &middot; 2B</span></div></div>
              </div>
              <div class="card-face card-face-back">
                <div class="card-verso-paper"><span class="verso-corner">1979 &middot; &mdash;</span><p class="verso-note">[ VERSO BLANK &mdash; NO DEFINITION OR ADDRESS ]</p></div>
              </div>
            </div>
          </div>
        </section>
        ${renderWorldGateBar(b, "drawer", "Card #01 inspected. Verso carries only 1979 and a dash.", "카드 #01 확인 완료. 뒷면엔 1979년과 대시(—)뿐입니다.")}`;
    } else if (idx === 4) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `<span class="pinnable" tabindex="0" data-span="doc1-zurich" data-label="Doc I: Delivered keynote in Zurich on Nov 12">On November 12, according to the SLIAS faculty calendar, Doh delivered his keynote in Zurich.</span>`,
            `<span class="pinnable" tabindex="0" data-span="doc1-zurich" data-label="Doc I: Delivered keynote in Zurich on Nov 12">SLIAS 교수 일정표에 따르면 아이작은 11월 12일 취리히 심포지엄 기조연설을 했다.</span>`
          )}</p>
          <p>${t(
            `Yet when I caught his colleague Dr. Laurent Deschamps outside the Saint-Laurent subway stairs on December 1, sleet blowing sideways between us, Deschamps laughed under his collar. &ldquo;Zurich? Desmond, he never got on the plane. He emailed me his slides at eleven the night before and turned his phone off. I stood on a Swiss stage reading another man's jokes to two hundred people.&rdquo;`,
            `하지만 12월 1일 진눈깨비가 가로로 들이치던 생로랑 지하철 계단 앞에서 만난 동료 로랑 데샹 박사는 코웃음을 쳤다. &ldquo;취리히? 데스몬드, 그 사람 비행기조차 안 탔어. 전날 밤 11시에 슬라이드만 메일로 보내고 전화기를 꺼버렸다고. 내가 스위스 강단에 서서 남의 농담을 200명 앞에서 대독했어.&rdquo;`
          )}</p>
        </div>`;
    } else if (idx === 5) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `I checked the HR biographical sheet I had used for my 2024 profile. <span class="pinnable" tabindex="0" data-span="doc1-nok" data-label="Doc I: Unmarried; no family in Canada">It still reads the same line he checked for me in person two years ago: &ldquo;unmarried; no family in Canada; emergency contact: none.&rdquo;</span> No next of kin has come forward since November 17.`,
            `나는 2024년 프로필 취재 때 썼던 인사 기록표를 다시 확인했다. <span class="pinnable" tabindex="0" data-span="doc1-nok" data-label="Doc I: Unmarried; no family in Canada">2년 전 그가 직접 검수해 준 문장이 그대로 남아 있었다. &ldquo;미혼, 캐나다 내 가족 없음, 비상 연락처: 없음.&rdquo;</span> 11월 17일 이후 찾아온 혈육은 아무도 없었다.`
          )}</p>
          <p>${t(
            `Five days after Zurich, at <code>00:08:11 EST</code>, automated offboarding revoked Doh's badge and signing key. Down on Rue Saint-Laurent in minus-nine snow, the public read-only terminal for his forty-one-year model <code>K-0.9999</code> is still answering.`,
            `취리히 일정 닷새 뒤인 새벽 <code>00:08:11</code>, 자동 퇴사 시스템이 아이작의 출입증과 서명키를 폐기했다. 지금 영하 9도의 눈보라가 치는 바깥 생로랑 거리에는, 그의 41년치 노트를 학습한 모델 <code>K-0.9999</code> 공개 단말기가 아직 켜져 있다.`
          )}</p>
        </div>`;
    } else if (idx === 6) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `Outside at minus nine, sodium lamps burn amber over salted slush. Under Jean-Talon's striped canvas awning, late-season Rougemont Bartlett pears sit in wooden crates while sleet snaps against the tarp.`,
            `영하 9도의 밤거리. 염화칼슘이 녹아내린 젖은 아스팔트 위로 나트륨 가로등이 주황빛을 쏟는다. 줄무늬 천막 아래 장탈롱 시장 가판대에 진눈깨비가 들이치고, 상인이 장갑 낀 손을 비비며 늦가을 루즈몽 배 상자를 지키고 있다.`
          )}</p>
          <p>${t(
            `&ldquo;Four pounds, Monsieur? The soft ones?&rdquo; the vendor calls through the sleet. &ldquo;A quiet man bought four pounds on the twelfth. Paper bag split right by the curb before he made it to Boulevard Saint-Laurent.&rdquo;`,
            `&ldquo;무른 배로 4파운드요?&rdquo; 상인이 진눈깨비 너머로 외친다. &ldquo;12일에도 조용한 양반이 딱 4파운드 사 갔지. 생로랑 대로로 넘어가기도 전에 종이봉투가 비에 젖어 찢어졌는데, 그냥 코트 안에 품고 가더군.&rdquo;`
          )}</p>
        </div>`;
    } else if (idx === 7) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `Half a block east, Pharmacie Saint-Laurent's green neon cross reflects across the wet pavement. Inside the glass door, the dispensing ledger holds a single uncollected slip.`,
            `반 블록 동쪽, 생로랑 약국의 초록 네온 십자가가 젖은 도로 위에 길게 번진다. 유리문 안쪽 조제 장부에는 아직 주인이 찾아가지 않은 처방전 하나가 꽂혀 있다.`
          )}</p>
        </div>
        <section class="exhibit-h-cold" aria-label="Exhibit H Pharmacy Log">
          <span class="ex-head">${t("PHARMACIE SAINT-LAURENT · DISPENSING LOG (DEC 9 CHECK)", "생로랑 약국 · 조제 기록 (12월 9일 확인)")}</span>
          ${t(
            `Patient: <strong>DOH, HANA (DOB 1967-04-09)</strong> &middot; Monthly maintenance prescription filled Dec 1, 2026.<br />Status as of December 9, 17:00 EST: <strong>NOT COLLECTED.</strong>`,
            `환자: <strong>DOH, HANA (1967-04-09생)</strong> &middot; 월간 정기 유지 처방전 2026년 12월 1일 조제 완료.<br />12월 9일 17:00 현재 상태: <strong>미수령 (NOT COLLECTED).</strong>`
          )}
        </section>`;
    } else if (idx === 8) {
      const seen = state.seenAlibis;
      const active = state.activeAlibi ? DATA.doc2.alibis[state.activeAlibi] : null;
      const missing = VALID_ALIBIS.filter((c) => !seen.includes(c));
      const krAlibi = {
        A: `“나는 교수 일정표대로 취리히에 있었다. 목요일 오후 강당 4B에서 발표했고, 스위스 경제학자 둘과 커피를 마시며 논쟁했다. 리마트 강변의 안개가 안경에 얼어붙을 때까지 걸었다.”`,
        B: `“나는 여기 있었다. 12일에 장탈롱 시장에서 배를 샀다. 상인이 ‘2파운드요?’라고 물었고 나는 ‘4파운드, 무른 걸로’라고 했다. 종이봉투가 찢어져 코트 안에 안고 걸어왔다. 별일은 없었다.”`,
        C: `“나는 H와 참집에 갔다. <strong>She said the word first. I did not ask her twice.</strong> (그녀가 먼저 그 단어를 말했다. 나는 두 번 묻지 않았다.)”`,
      };
      body = `
        <div class="fork-panel" style="margin-top:0;">
          <div class="fork-controls">
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button data-role="btn-ask-fork" class="btn-primary" type="button">${active ? t("Ask Again (Sample v4.2)", "다시 묻기 (v4.2 재샘플링)") : t("ASK K-0.9999: WHERE DID YOU GO NOV 16?", "K-0.9999에게 묻기: 11월 16일 어디로 갔나?")}</button>
              ${state.alibiDrawCount >= 2 && missing.length > 0 ? `<button data-role="btn-draw-unseen" class="btn-ghost" type="button">${t(`View Unseen (${missing[0]})`, `미관측 분기 (${missing[0]})`)}</button>` : ""}
            </div>
            <div class="fork-meta">
              <span>${t("Observed", "관측")}: <strong>${seen.length} / 3</strong></span>
              <div class="cluster-pills">
                ${VALID_ALIBIS.map((c) => `<button type="button" class="cluster-pill ${seen.includes(c) ? "is-seen" : ""} ${state.activeAlibi === c ? "is-active" : ""}" data-view-alibi="${c}" ${seen.includes(c) ? "" : "disabled"}>${c}</button>`).join("")}
              </div>
            </div>
          </div>
          ${active ? `
            <p class="kicker" style="margin-bottom:0.4rem;">ADAPTER v4.2 &middot; ${active.label}</p>
            <p class="beat-prose" style="margin:0; font-size:1.05rem;">${state.lang === "kr" ? krAlibi[active.id] : active.html}</p>
          ` : `<p class="kicker" style="margin:0;">${t("Watch the bus shelter billboard above switch as you sample v4.2.", "위 질문 버튼을 누르면 화면 속 버스 정류장 전광판이 실시간으로 바뀝니다.")}</p>`}
        </div>
        ${renderStampCard({
          pid: "PIN-01",
          kickerEn: "ERRATUM #1 · NOVEMBER 12 (ZURICH vs. MONTREAL)",
          kickerKr: "정오표 #1 · 11월 12일 (취리히 vs. 몬트리올)",
          leftTitle: "DOC I & CLUSTER A",
          leftQuote: t("“On November 12, Doh delivered his keynote in Zurich.”", "“11월 12일 아이작 도는 취리히 기조연설을 했다.”"),
          rightTitle: "DESCHAMPS & CLUSTER B",
          rightQuote: t("“He never got on the plane… On the twelfth I bought pears at Jean-Talon.”", "“비행기조차 안 탔어… 12일에 장탈롱에서 배를 샀다.”"),
          btnEn: "File Erratum 1 / 5 (November 12)",
          btnKr: "정오표 #1 제출 (11월 12일)",
          ready: seen.length >= 1,
          lockedNoteEn: "Sample K-0.9999 at least once above to file Erratum #1.",
          lockedNoteKr: "먼저 위에서 K-0.9999에게 한 번 이상 질문하세요.",
        })}`;
    } else if (idx === 9) {
      const decodedShe = state.lensChoices["L2-02"] === "she";
      body = `
        <div class="beat-prose">
          <section class="terminal-block" style="margin:0 0 0.85rem;">
            <p class="prompt-line">&gt; where did your epigraph come from</p>
            <p style="margin:0 0 0.6rem;">As ${renderLensInline("L2-02")}</p>
            ${decodedShe && state.lang === "kr" ? `<p style="margin:0.4rem 0 0; font-size:0.95rem; color:var(--ink-muted);"><em>(한국어 번역)</em> &ldquo;1999년 설날, 엄마 앞치마를 두른 채 냄비 바닥의 떡국을 태우며 그녀가 말했다. 간장병에 내 논문 서론을 기대 놓고 CBC 아나운서 목소리로 나무주걱을 두드리며 읽어댔지. ‘광수야, 네 말 좀 들어 봐 — 예외가 곧 오류다. 불쌍한 떡국은 어쩌냐.’ 나를 놀리던 농담이었다.&rdquo;</p>` : ""}
          </section>
          <p style="font-size:0.94rem; color:var(--ink-muted); margin:0 0 0.7rem;">
            ${t("Optional street kiosk probes:", "추가 토큰 탐색 (선택):")} &nbsp;
            <code>forecasts</code> ${renderLensInline("L2-01")}
          </p>
        </div>
        ${renderStampCard({
          pid: "PIN-02",
          kickerEn: "ERRATUM #2 · THE 2016 EPIGRAPH",
          kickerKr: "정오표 #2 · 2016년 책 첫 페이지 문장",
          leftTitle: "DOC I (2016 MONOGRAPH)",
          leftQuote: t("“‘The exception is the error,’ ran Doh's 2016 epigraph.”", "“‘예외가 곧 오류다’ — 도의 2016년 저서 제사.”"),
          rightTitle: "DOC II LENS (she · p = 0.0003)",
          rightQuote: t("“As she once said on Seollal 1999… ‘God help the poor soup.’ It was a joke about me.”", "“1999년 설날 떡국을 태우며 그녀가 나를 놀리던 농담이었다.”"),
          btnEn: "File Erratum 2 / 5 (Seollal 1999)",
          btnKr: "정오표 #2 제출 (1999년 설날)",
          ready: decodedShe,
          lockedNoteEn: "Click the blue “I [0.9977]” token above and select “she [0.0003]”.",
          lockedNoteKr: "위의 파란 토큰 “I [0.9977]”을 눌러 “she [0.0003]”를 선택하세요.",
        })}`;
    } else if (idx === 10) {
      body = `
        <div class="action-bar" style="margin-bottom:0.75rem;">
          <span class="action-bar-label">${t("Mina's Draft 7 retains struck deletions:", "미나의 7차 초고에 남아 있는 삭제 이력:")}</span>
          <button data-role="btn-track" class="btn-ghost" type="button" aria-pressed="${state.trackChangesOn}">
            Track Changes: ${state.trackChangesOn ? "Visible" : "Clean"}
          </button>
        </div>
        <div class="beat-prose ${state.trackChangesOn ? "" : "track-clean"}">
          <p>${t(
            `<strong>1. The model is not malfunctioning.</strong> I am putting that first because the Institute is paying me to find that it is. ${del("He took her.")} She went with him, or the record says she did.`,
            `<strong>1. 모델은 고장 난 게 아닙니다.</strong> 연구소가 고장이라고 써 달라고 돈을 주고 있으니 이 말부터 적습니다. ${del("그가 그녀를 데려갔다.")} 그녀가 함께 갔다—적어도 기록은 그렇게 말한다.`
          )}</p>
        </div>
        <div class="clipping-box" style="margin:0.7rem 0;">
          <p class="clipping-head">EXHIBIT F &middot; SPVM 26-1118-041 (NOV 18, 2026)</p>
          <p style="margin:0; font-size:0.94rem;">${t(
            `<strong>Hana Doh, 59</strong>, former lexicographer (<em>Dictionnaire canadien bilingue</em>, 2004). Resident of R&eacute;sidence Saint-Viateur, Room 4E. Missing since Nov 16. Grey wool coat, no winter gloves. Semantic-variant PPA; may not answer to her name.`,
            `<strong>하나 도(59)</strong>, 전 사전편찬자(2004년 캐나다 이중언어사전). 생비아퇴르 요양원 4E호 거주. 11월 16일 저녁 실종. 회색 울 코트, 겨울 장갑 없음. 의미변이 원발진행실어증(svPPA); 이름을 불러도 대답하지 않을 수 있음.`
          )}</p>
        </div>
        ${renderStampCard({
          pid: "PIN-03",
          kickerEn: "ERRATUM #3 · HR SHEET vs. ROOM 4E",
          kickerKr: "정오표 #3 · 인사 기록 vs. 4E호",
          leftTitle: "DOC I (2024 PROFILE / HR)",
          leftQuote: t("“Unmarried; no family in Canada; emergency contact: none.”", "“미혼, 캐나다 내 가족 없음, 비상 연락처: 없음.”"),
          rightTitle: "EXHIBIT F & CLUSTER C",
          rightQuote: t("“Hana Doh, 59, Room 4E… I went to 참집 with H.”", "“하나 도(59), 4E호… 나는 H와 참집에 갔다.”"),
          btnEn: "File Erratum 3 / 5 (Room 4E)",
          btnKr: "정오표 #3 제출 (4E호 누나)",
        })}`;
    } else if (idx === 11) {
      body = `
        <section class="field-transcript" style="margin:0;">
          <p class="field-transcript-head">${t("CORRIDOR INTERVIEW · DEC 6, 15:20 · RÉSIDENCE SAINT-VIATEUR", "복도 현장 면담 · 12월 6일 15:20 · 생비아퇴르 요양원")}</p>
          <p class="dialogue-line"><span class="dialogue-speaker">${t("M. Seo:", "미나 서:")}</span> ${t("The October 22 voice test used Sorel-Bramwell's <code>DCSA-2.4</code>. You knew Dr. Doh wrote the underlying library.", "10월 22일 음성 검사는 소렐-브람웰의 <code>DCSA-2.4</code>를 썼습니다. 아이작 도 박사가 만든 라이브러리 기반인 걸 아셨잖아요.")}</p>
          <p class="dialogue-line"><span class="dialogue-speaker">${t("S. Tremblay:", "트랑블레 원장:")}</span> ${t("I know what the province approved for intake screening, Dr. Seo. I don't read footnotes. I read night-shift reports.", "나는 주정부가 승인한 검사 도구를 썼을 뿐입니다, 서 박사. 각주 따윈 안 읽어요. 야간 근무 일지를 읽죠.")}</p>
          <p class="dialogue-line"><span class="dialogue-speaker">${t("M. Seo:", "미나 서:")}</span> ${t("She missed one noun&mdash;<em>kettle</em>. That was enough to open a capacity hearing on November 12?", "명사 하나&mdash;‘주전자’를 놓쳤을 뿐입니다. 그걸로 11월 12일 역량 박탈 심사를 열었단 말입니까?")}</p>
        </section>`;
    } else if (idx === 12) {
      body = `
        <section class="field-transcript" style="margin:0; border-left-color:var(--vermilion);">
          <p class="field-transcript-head" style="color:var(--vermilion);">${t("DIRECTOR SYLVIE TREMBLAY · BY THE SNOWY COURTYARD GLASS", "실비 트랑블레 원장 · 눈 내리는 안뜰 창 앞에서")}</p>
          <p class="dialogue-line"><span class="dialogue-speaker">${t("S. Tremblay:", "트랑블레 원장:")}</span> ${t("You work with numbers. I work with winter. Twice in October our orderly found Ms. Doh on Rue Saint-Viateur at one in the morning in house slippers, at minus six, asking a lamppost for the word for <em>stair</em>. She didn't know her street number. The hearing on the twelfth wasn't cruelty, Dr. Seo. It was a door lock so she wouldn't freeze to death on the sidewalk.", "박사님은 숫자를 다루지만, 난 겨울을 다룹니다. 10월에만 두 번, 새벽 1시 영하 6도 생로랑 거리에서 실내화 차림의 하나 씨를 직원이 찾아왔어요. 가로등에 대고 ‘계단’이 무슨 단어냐고 묻고 있었죠. 자기 집 번지수도 몰랐어요. 12일 심사는 잔인한 처사가 아닙니다. 길에서 얼어 죽지 않게 문에 잠금장치를 달자는 거였어요.")}</p>
          <p class="dialogue-line"><span class="dialogue-speaker">${t("S. Tremblay:", "트랑블레 원장:")}</span> ${t("On the night of November 16, her brother signed in at 19:10 with a brown paper bag of pears. He never signed out. By Tuesday morning the bed was made, her grey coat was gone, and her gloves were still on the radiator.", "11월 16일 밤 7시 10분, 동생이 갈색 종이봉투에 배를 담아 방문 서명을 하고 들어왔습니다. 퇴실 서명은 없었어요. 화요일 아침 침대는 정돈돼 있었고, 회색 코트는 사라졌고, 장갑만 라디에이터 위에 그대로 남아 있었습니다.")}</p>
        </section>`;
    } else if (idx === 13) {
      const logitsRows = DATA.doc3.logitsTable.map((r) => `<tr class="${r.highlight ? "row-highlight" : ""}"><td><strong>${r.cluster}</strong></td><td>${r.text}</td><td><strong>${r.p}</strong></td><td><strong>${r.excess}</strong></td></tr>`).join("");
      body = `
        <div class="entropy-panel" style="margin-top:0;">
          <div class="entropy-selector" role="group" aria-label="Semantic entropy regime">
            ${["knowledge", "fog", "fork"].map((k) => {
              const info = DATA.doc3.entropyDetails[k];
              const act = state.activeEntropyKey === k;
              return `<button type="button" class="entropy-btn ${act ? "is-active" : ""}" data-entropy-key="${k}" aria-pressed="${act}">${info.label}</button>`;
            }).join("")}
            <button type="button" data-role="entropy-zoom-btn" class="btn-ghost" aria-pressed="${state.entropyFloatZoom}">Float64: ${state.entropyFloatZoom ? "On" : "Off"}</button>
          </div>
          <div class="entropy-detail-box">${DATA.doc3.entropyDetails[state.activeEntropyKey || "fork"].detail}</div>
        </div>
        <table class="archival-table" style="margin-top:0.65rem;">
          <thead><tr><th>Cluster</th><th>Canonical String</th><th>p_k</th><th>p_k &minus; 1/3</th></tr></thead>
          <tbody>${logitsRows}</tbody>
        </table>`;
    } else if (idx === 14) {
      body = `
        <div class="beat-prose ${state.trackChangesOn ? "" : "track-clean"}">
          <p style="font-size:1rem;">${t(
            `At <code>23:41:12</code>, <code>idoh</code> replaced his crontab and logged out. At <code>23:59</code>, <code>muse.py</code> wrote <strong><code>2,118 tokens</code></strong>. At <code>00:08:11</code>, automated offboarding <strong>purged user crontab <code>idoh</code></strong>. At <code>04:00</code>, <code>adapt</code> ingested <strong><code>2,131 tokens</code></strong>, deployed unsigned <code>v4.2</code>, and shredded the inbox.`,
            `밤 <code>23:41:12</code> 아이작은 크론탭을 수정하고 로그아웃했다. <code>23:59</code> <code>muse.py</code>가 <strong><code>2,118 토큰</code></strong>을 기록했다. <code>00:08:11</code> 자동 퇴사 처리가 <strong>아이작의 크론탭을 영구 삭제</strong>했다. 새벽 <code>04:00</code> <code>adapt</code>는 <strong><code>2,131 토큰</code></strong>을 읽어들여 미서명 <code>v4.2</code>를 배포하고 원본을 파쇄했다.`
          )}</p>
        </div>
        <section class="tokenizer-strip" style="margin:0.65rem 0 0;">
          <p class="tokenizer-head">EXHIBIT B &middot; <code>cl100k_base</code> &mdash; Δ = 13 TOKENS</p>
          <div class="tok-pills">
            <span class="tok-pill">---\n<sub>1</sub></span><span class="tok-pill">source<sub>2</sub></span><span class="tok-pill">:<sub>3</sub></span><span class="tok-pill">·muse<sub>4</sub></span><span class="tok-pill">\n<sub>5</sub></span><span class="tok-pill">version<sub>6</sub></span><span class="tok-pill">:<sub>7</sub></span><span class="tok-pill">·v<sub>8</sub></span><span class="tok-pill">4<sub>9</sub></span><span class="tok-pill">.<sub>10</sub></span><span class="tok-pill">1<sub>11</sub></span><span class="tok-pill">\n<sub>12</sub></span><span class="tok-pill">---\n<sub>13</sub></span>
          </div>
          <div class="tok-pills" style="margin-bottom:0.35rem;">
            <span class="tok-pill">She<sub>1</sub></span><span class="tok-pill">·said<sub>2</sub></span><span class="tok-pill">·the<sub>3</sub></span><span class="tok-pill">·word<sub>4</sub></span><span class="tok-pill">·first<sub>5</sub></span><span class="tok-pill">.<sub>6</sub></span><span class="tok-pill">·I<sub>7</sub></span><span class="tok-pill">·did<sub>8</sub></span><span class="tok-pill">·not<sub>9</sub></span><span class="tok-pill">·ask<sub>10</sub></span><span class="tok-pill">·her<sub>11</sub></span><span class="tok-pill">·twice<sub>12</sub></span><span class="tok-pill">.<sub>13</sub></span>
          </div>
          <p style="margin:0; font-size:0.94rem;">${del(t("The --annotate header is thirteen tokens. So is one sentence.", "--annotate 헤더도 13토큰이다. 저 한 문장도 정확히 13토큰이다."))}</p>
        </section>`;
    } else if (idx === 15) {
      const exDOpen = isExhibitDUnlocked();
      body = `
        <pre class="log-pre" style="margin:0 0 0.7rem;">2026-11-16T23:41:19-05:00 sshd: session closed for user idoh
2026-11-17T02:51:08-05:00 sshd: Accepted publickey for mseo (closed 03:06:44 | .bash_history=0)</pre>
        ${renderStampCard({
          pid: "PIN-04",
          kickerEn: "ERRATUM #4 · THE 02:51 SESSION (UNLOCKS ROOM 4E)",
          kickerKr: "정오표 #4 · 새벽 02:51 접속 (4E호 잠금 해제)",
          leftTitle: "DOC III §5",
          leftQuote: t("“No further authorized edit is recorded after 23:41:19.”", "“23:41:19 이후 승인된 편집 기록 없음.”"),
          rightTitle: "EXHIBIT C (auth.log)",
          rightQuote: t("“02:51:08 Accepted publickey for mseo (.bash_history=0).”", "“02:51:08 mseo 공개키 접속 (셸 기록 0바이트).”"),
          btnEn: "File Erratum 4 / 5 (02:51 Session)",
          btnKr: "정오표 #4 제출 (02:51 접속)",
        })}
        ${exDOpen ? `
          <div class="liaison-confession">
            <strong>MARGIN NOTE &middot; M. SEO</strong>
            ${t(
              `&ldquo;I read it. He asked me not to and I read it. Every erratum you file is copied to the police liaison. I should have said so on page one.&rdquo;`,
              `&ldquo;내가 읽었어. 읽지 말라고 했는데 내가 읽었다고. 당신이 제출하는 정오표는 전부 경찰 연락관에게 복사됩니다. 첫 페이지에 말했어야 했는데.&rdquo;`
            )}
          </div>
          <div class="clipping-box" style="margin-top:0.65rem;">
            <p class="clipping-head">EXHIBIT D (01:30 EMAIL) &amp; EXHIBIT G (SB-2023-0417 · APR 17, 2023)</p>
            <p style="margin:0 0 0.45rem; font-size:0.9rem;"><code>From: idoh &rarr; mseo (01:30):</code> <em>&ldquo;M &mdash; The inbox. Please don't read it. I'm sorry about the footnote. &mdash; I.&rdquo;</em></p>
            <p style="margin:0; font-size:0.9rem;"><strong>Specimen SB-2023-0417:</strong> ${t(
              `14.5h bilingual voice-banking recording donated April 17, 2023 prior to svPPA loss; Clause 4.2 licensed derivatives (<code>DCSA-2.4</code>). <strong>Line 1:</strong> <em>Isaac K. Doh</em> &middot; <strong>Line 2:</strong> <em>Hana Doh (signed with assistance)</em>.`,
              `의미치매로 목소리를 잃기 전 보존하려던 2023년 4월 17일 보이스 뱅킹(14.5시간) 동의서. 4.2조에 의해 <code>DCSA-2.4</code> 학습에 쓰임. <strong>1행:</strong> 아이작 K. 도 &middot; <strong>2행:</strong> 하나 도 (보조 하에 서명됨 / signed with assistance).`
            )}</p>
          </div>
        ` : ""}`;
    } else if (idx === 16) {
      body = `
        <div class="beat-prose">
          <div class="errata-entry is-recovered"><p style="margin:0;"><span class="errata-loc">Sheet 2 · Nov 12</span>${t(
            `For <em>&ldquo;scheduled to deliver his keynote in Zurich,&rdquo;</em> read <em>&ldquo;sat in Room 2 of R&eacute;sidence Saint-Viateur on an orange plastic chair too small for my knees while a clerk read my own sentence aloud as her diagnosis.&rdquo;</em> I put the boarding pass in the kitchen bin on Wednesday night.`,
            `&ldquo;취리히 기조연설 예정&rdquo;을 &ldquo;무릎도 안 들어가는 주황 플라스틱 의자에 앉아, 내 문장이 누나의 진단서로 낭독되는 걸 들었다&rdquo;로 고친다. 탑승권은 수요일 밤 부엌 쓰레기통에 버렸다.`
          )}</p></div>
          <div class="errata-entry is-recovered"><p style="margin:0;"><span class="errata-loc">Sheet 6 · Nov 14</span>${t(
            `For <em>&ldquo;unmarried; no family in Canada,&rdquo;</em> read <em>&ldquo;one sister, Room 4E.&rdquo;</em> In April 2023 I set my HR contact to &ldquo;none&rdquo; and asked Desmond to leave her out. Mostly I did not want anyone from the institute asking how her speech sounded.`,
            `&ldquo;미혼, 캐나다 내 가족 없음&rdquo;을 &ldquo;누나 한 명, 4E호&rdquo;로 고친다. 2023년 4월 비상 연락처를 ‘없음’으로 바꾸고 데스몬드에게 누나를 빼달라고 부탁했다. 연구소 사람들이 누나 말투가 어떤지 묻는 게 싫었을 뿐이다.`
          )}</p></div>
        </div>`;
    } else if (idx === 17) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `Sixteen nights in the orange plastic chair beside her radiator. At the hearing on November 12, the examiner played twelve seconds from October 22: <em>&ldquo;The thing. For the hot.&rdquo;</em> Hana leaned over my sleeve and whispered, &ldquo;Tell the young man I still know what <em>insufferable</em> means.&rdquo; I told her to stay quiet so the board wouldn't mark agitation. She pulled her sleeve back and did not look at me for two days.`,
            `라디에이터 옆 주황 플라스틱 의자에서 보낸 열여섯 밤. 11월 12일 심사에서 검사관이 10월 22일 녹음 12초를 틀었다. <em>&ldquo;그거. 뜨거운 거.&rdquo;</em> 누나는 내 소매에 몸을 기울여 속삭였다. &ldquo;저 젊은이한테, 나 아직 ‘참을 수 없다’는 단어 뜻은 안다고 전해.&rdquo; 나는 흥분 상태로 기록될까 봐 조용히 하라고 막았다. 누나는 소매를 빼고 이틀 동안 나를 쳐다보지 않았다.`
          )}</p>
          <p>${t(
            `On Monday night the sixteenth I came back with another bag of pears; the new magnetic lock would go live Tuesday morning at eight. Even leaving, forty-one years is a stupid habit&mdash;my thumb opened the nightly entry for three minutes because I could not leave a day unwritten. Then I put the phone in the sink under a glass and we took the back stairs.`,
            `16일 월요일 밤, 배 한 봉지를 다시 사 들고 돌아왔다. 화요일 아침 여덟 시면 새 자석 잠금장치가 켜진다고 했다. 떠나는 순간까지 41년 버릇은 못 고쳐서, 하루를 비워 둘 수 없어 3분간 야간 기록을 열었다. 그러곤 전화기를 싱크대 유리컵 밑에 엎어 두고 비상 계단으로 내려갔다.`
          )}</p>
        </div>`;
    } else if (idx === 18) {
      body = `
        <div class="beat-prose">
          <p>${t(
            `Across Sheets 1 through 9, Isaac corrected the profile, the symposium, the joke, and his own silence. Only one sentence on Sheet 8 remained untouched:`,
            `시트 1부터 9까지 아이작은 프로필도, 심포지엄도, 농담도, 침묵도 다 고쳐 적었다. 오직 시트 8의 단 한 문장만 끝내 고치지 않은 채 남겨 두었다:`
          )}</p>
          <blockquote style="margin:0.65rem 0; padding:0.65rem 1rem; border-left:3px solid var(--vermilion); background:var(--bg-subtle); font-style:italic;">
            &ldquo;<span class="pinnable" tabindex="0" data-span="doc4-sheet8" data-label="Sheet 8: Everything they used of hers, they took from the residence. Not from me.">Everything they used of hers, they took from the residence intake tapes. Not from me.</span>&rdquo;
            ${state.lang === "kr" ? `<br /><span style="font-style:normal; font-size:0.92rem; color:var(--ink-muted);">(&ldquo;그들이 쓴 누나 목소리는 전부 요양원 입소 녹음에서 가져간 것이다. 내가 준 게 아니다.&rdquo;)</span>` : ""}
          </blockquote>
        </div>
        ${renderStampCard({
          pid: "PIN-05",
          kickerEn: "ERRATUM #5 · SHEET 8 vs. SPECIMEN SB-2023-0417",
          kickerKr: "정오표 #5 · 시트 8 vs. 2023년 음성 동의서 (증빙 G)",
          leftTitle: "ISAAC'S SHEET 8 (NOV 15)",
          leftQuote: t("“Everything they used of hers, they took from the residence intake tapes. Not from me.”", "“그들이 쓴 누나 목소리는 전부 요양원에서 가져간 것이다. 내가 준 게 아니다.”"),
          rightTitle: "EXHIBIT G (SB-2023-0417)",
          rightQuote: t("“April 17, 2023 · Voice Preservation Bank · Clause 4.2 (DCSA-2.4) · Signed with assistance.”", "“2023년 4월 17일 · 보이스 뱅킹 동의서 · 4.2조(DCSA-2.4) · 보조 하에 서명됨.”"),
          btnEn: "File Erratum 5 / 5 (Exhibit G)",
          btnKr: "정오표 #5 제출 (증빙 G)",
        })}`;
    } else if (idx === 19) {
      const hanaKr = [
        { num: "기록 14", text: "물이 성질 급해지면 비명을 지르는 스위치 달린 깡통. 이 층 직원들은 환영 안내서에 그걸 ‘음료 가열 유닛’이라 적어 놨다. 나는 그게 뭘 하는 물건인지 안다. 헷갈리는 게 아니라, 명사가 점심 먹고 돌아오길 기다리는 중일 뿐이다." },
        { num: "기록 19", text: "노려보기만 해도 멍이 드는 루즈몽산 삐뚤어진 초록 열매. 줄무늬 천막 아래 상인은 아직도 비 오는 날 값을 두고 실랑이를 벌인다. 광수한테 2파운드 말고 4파운드 사 오라고 해. 창문 깨뜨릴 것처럼 딱딱한 거 말고." },
        { num: "기록 23", text: "41년 동안 자기 맥박을 반듯하게 다림질하면서도 12월에 목도리를 까먹는 남자. 1999년 탄 떡국 앞에서 내 농담을 모세 석판처럼 받아 적더니, 지금 주황 의자에 구두 끈도 안 풀고 잠들어 있다. 의사 앞에서 내 대신 또 정중하게 대답하면 서류 가방에 식은 차를 부어 버릴 거다." },
        { num: "기록 27 (마지막 · 11월 16일)", text: "4월까지 라디에이터가 쿵쿵 울리고, 뒤쪽 나무 계단이 일곱 시 전이면 파랗게 얼어붙고, 아무도 우리에게 프랑스어로 말하라고 시키지 않던 곳. 회색 코트 챙겨. 두 번 묻지 마." },
      ];
      const entries = state.lang === "kr" ? hanaKr : DATA.doc4.hanaNotebook[0].entries;
      body = `
        <section class="hana-notebook-card" style="margin:0;">
          <p class="hana-nb-head">${t("HANA'S SAGE NOTEBOOK · DEFINITIONS WITHOUT HEADWORDS", "하나의 쑥색 노트 · 표제어 없는 뜻풀이 (반박 불가능한 육필)")}</p>
          ${entries.map((en) => `<div class="hana-entry"><span class="hana-entry-num">${en.num}</span><p>${en.text}</p></div>`).join("")}
        </section>`;
    } else if (idx === 20) {
      const tokObj = DATA.doc4.ocrTokens.find((x) => x.id === state.activeOcrToken) || DATA.doc4.ocrTokens[2];
      body = `
        <section data-role="sheet10-frame" class="sheet10-frame" style="margin-top:0;" aria-label="Sheet 10 Pencil Scan">
          <div class="sheet10-head">
            <span>SHEET 10 OF 10 &middot; 2B GRAPHITE SCAN</span>
            <div class="sheet10-actions">
              <button type="button" data-role="btn-replay-strike" class="btn-ghost">${t("Replay Strike", "취소선 재생")}</button>
              <button type="button" data-role="btn-toggle-ocr" class="btn-ghost" aria-pressed="${state.sheet10OcrOn}">${state.sheet10OcrOn ? t("Hide OCR Layer", "OCR 숨기기") : t("Inspect OCR Layer", "OCR 신뢰도 검사")}</button>
            </div>
          </div>
          <div data-role="pencil-svg-wrap" class="pencil-svg-wrap is-drawing" title="Drag horizontally across the strike">${renderSheet10Svg()}</div>
          <p class="sheet10-scrub-hint">${t("Drag horizontally across “not” to trace the secondary graphite stroke.", "“not” 위를 가로질러 드래그해 두 번째 흑연 취소선을 따라가 보세요.")}</p>
          <div data-role="ocr-grid" class="ocr-grid" ${state.sheet10OcrOn ? "" : "hidden"}>
            ${DATA.doc4.ocrTokens.map((tk) => `
              <button type="button" class="ocr-cell ${tk.flagged ? "is-flagged" : ""} ${state.activeOcrToken === tk.id ? "is-active-tok" : ""}" data-ocr-tok="${tk.id}">
                <span class="ocr-tok">${tk.flagged ? `[${tk.word}]` : tk.word}</span>
                <span class="ocr-conf">${tk.flagged ? `STRUCK · ${tk.conf}` : `conf ${tk.conf}`}</span>
              </button>
            `).join("")}
          </div>
          <p data-role="ocr-note" class="ocr-forensic-note" ${state.sheet10OcrOn ? "" : "hidden"}>
            <strong>OCR Note:</strong> ${escapeHtml(tokObj.note)}
          </p>
        </section>
        ${renderWorldGateBar(b, "sheet10", "Stroke traced. Ready to approach the porch steps plinth.", "취소선 확인 완료. 현관 계단 끝 접수대로 이동하세요.")}`;
    } else {
      // BEAT 21 (22/22): Final Countersignature & Cold Bureaucratic Endings
      const disp = state.disposition;
      const endingKr = {
        doh: `파일 SLIAS-AUD-2026-19B 종결 완료. 클러스터 C의 13토큰 항목은 제출안대로 아이작 K. 도의 자의적 작성으로 기록됨. 데스몬드 아흐터베르크의 보류 부고 발행 승인. 생비아퇴르 요양원 4E호 보관 문서 봉인. SPVM 실종자 연락관 연계 종료(05:48 EST).`,
        undetermined: `파일 SLIAS-AUD-2026-19B 처분 기록 완료. 00:08:11 크론탭 자동 삭제로 클러스터 C 13토큰 작성 주체 판정 불가. 귀하의 개인 정오표에 접수된 검증 내역 전부를 SPVM 실종자 연락관으로 원문 그대로 이첩함. 미나 서 박사 새벽 02:51 SSH 접속 감사로 직무 정지. 05:48 EST 연락관 회신 확인: 수색 반경 {RADIUS}. 06:10 순찰대 2개 조 출동.`,
        seo: `파일 SLIAS-AUD-2026-19B 처분 기록 완료. 클러스터 C의 13토큰 항목은 02:51:08 mseo 접속에 의한 무단 개입으로 판정. 미나 서 박사 정직 및 외부 감사 회부. 2026년 11월 16일 야간 피보호자 무단 이탈 건으로 SPVM 이첩. 05:48 EST 연락관 회신: 수색 반경 {RADIUS}.`,
        model: `파일 SLIAS-AUD-2026-19B 처분 기록 완료. 미서명 어댑터 v4.2 폐기 및 10월 30일 체크포인트 v4.1로 영구 롤백 완료. 4E호 시트 10 원문은 취소선 미반영 상태로 정규화 보관됨. K-0.9999 공개 단말기는 재서명 전까지 중단.`,
      };
      body = !disp ? `
        <form data-role="inline-countersign-form" class="countersign-form">
          <fieldset class="form-section">
            <legend>1. ${t("Advance Obituary Bracket (Doc I, p. 1, l. 2)", "부고 초고 빈칸 (문서 I, p. 1, l. 2)")}</legend>
            <label class="inline-errata-input">
              <span>For <em>&ldquo;[died | disappeared],&rdquo;</em> read</span>
              <input data-role="input-bracket" name="bracket" type="text" maxlength="48" placeholder="died / disappeared / [blank]" autocomplete="off" />
            </label>
          </fieldset>
          <fieldset class="form-section">
            <legend>2. ${t("Who authored: “She said the word first. I did not ask her twice.”?", "“She said the word first. I did not ask her twice.”의 작성 주체:")}</legend>
            <div class="radio-grid">
              <label class="radio-card"><input type="radio" name="attribution" value="doh" required /><span class="radio-title">${t("Isaac K. Doh (As Filed)", "아이작 K. 도 (제출안 승인)")}</span><span class="radio-desc">${t("Close File 19-B, release notice, and terminate SPVM cross-file linkage.", "파일 19-B 종결, 부고 발행 및 SPVM 연계 종료.")}</span></label>
              <label class="radio-card"><input type="radio" name="attribution" value="undetermined" /><span class="radio-title">${t("Undetermined", "판정 불가 (Undetermined)")}</span><span class="radio-desc">${t("Crontab purged at 00:08:11. Forward all verified errata verbatim to SPVM.", "00:08:11 크론탭 삭제. 검증된 정오표 전부를 SPVM 연락관에 전달.")}</span></label>
              <label class="radio-card"><input type="radio" name="attribution" value="seo" /><span class="radio-title">${t("Mina Seo (mseo 02:51)", "미나 서 (02:51 무단 개입)")}</span><span class="radio-desc">${t("Rule consent line unauthorized alteration; refer removal of protected person.", "동의 문장 위조 판정 및 피보호자 무단 이탈로 SPVM 이첩.")}</span></label>
              <label class="radio-card"><input type="radio" name="attribution" value="model" /><span class="radio-title">${t("K-0.9999 (Authorless)", "K-0.9999 (작성자 불명)")}</span><span class="radio-desc">${t("Purge v4.2, roll back to Oct 30 checkpoint v4.1, normalize Sheet 10.", "v4.2 폐기, 10월 30일 v4.1 롤백 및 시트 10 원문 정규화.")}</span></label>
            </div>
            <div data-role="justification-wrap" class="justification-wrap" hidden>
              <label>${t("Brief note for closing Undetermined (required):", "판정 불가 종결 사유 (필수):")}</label>
              <input data-role="input-justification" name="justification" type="text" maxlength="200" placeholder="State why attribution remains unresolved..." />
            </div>
          </fieldset>
          <fieldset class="form-section">
            <legend>3. ${t("Personal Errata Line (Optional)", "개인 정오표 자유 입력 (선택)")}</legend>
            <input data-role="input-optional-erratum" name="optionalErratum" type="text" maxlength="160" placeholder='For "She can not choose," read "___"' />
          </fieldset>
          <div class="modal-actions">
            <button type="submit" class="btn-stamp">${t("Countersign & Print Personal Slip", "부서(副署) 제출 및 개인 정오표 발급")}</button>
          </div>
        </form>
      ` : `
        <section class="reply-letter-box" aria-label="SLIAS Disposition Notice">
          <p class="letter-mast">SAINT-LAURENT INSTITUTE FOR APPLIED STATISTICS (SLIAS)<br />Office of Research Compliance &middot; Case SLIAS-AUD-2026-19B &middot; Disposition Notice</p>
          <p class="reply-letter-body">${escapeHtml(DATA.endings[disp.attribution].letter.replace("{RADIUS}", currentRadiusKm()))}</p>
          ${state.lang === "kr" && endingKr[disp.attribution] ? `<p class="reply-letter-body" style="margin-top:0.75rem; padding-top:0.65rem; border-top:1px dashed var(--rule-strong); font-family:var(--font-sans); font-size:0.95rem; color:var(--ink-muted);">${escapeHtml(endingKr[disp.attribution].replace("{RADIUS}", currentRadiusKm()))}</p>` : ""}
        </section>
        <section class="printable-slip" aria-label="Printable Personal Errata Slip">${buildPrintableSlipHtml(disp)}</section>
        <div class="modal-actions no-print">
          <button data-role="btn-edit-disposition" class="btn-ghost" type="button">${t("Try Another Ruling", "다른 판결 시도하기")}</button>
          <button data-role="btn-download-svg" class="btn-outline" type="button">${t("Download Slip (.svg)", "정오표 다운로드 (.svg)")}</button>
          <button data-role="btn-print-slip" class="btn-primary" type="button">${t("Print / Save PDF", "인쇄 / PDF 저장")}</button>
        </div>
      `;
    }

    bookPageEl.innerHTML = `
      <div class="beat-header">
        <span class="beat-voice-tag">${t(b.voiceEn, b.voiceKr)}</span>
        <span>${t(`BEAT ${String(idx + 1).padStart(2, "0")} / ${BEATS.length}`, `장면 ${String(idx + 1).padStart(2, "0")} / ${BEATS.length}`)}</span>
      </div>
      ${body}
    `;

    if (!keepScroll) {
      bookScrollEl.scrollTop = 0;
      bookPageEl.style.animation = "none";
      void bookPageEl.offsetWidth;
      bookPageEl.style.animation = "";
    }
    bindBeatInteractions(idx);
    decoratePinnables(bookPageEl);
  }

  function bindBeatInteractions(idx) {
    $$("[data-stamp-pin]", bookPageEl).forEach((btn) => {
      btn.addEventListener("click", () => fileErratum(btn.dataset.stampPin));
    });

    // Inline World-Action Gate buttons fire the EXACT same world prop animation as clicking canvas!
    $$("[data-gate-action]", bookPageEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.gateAction;
        if (act === "kettle") window.ERRATA_WORLD?.triggerProp?.("r1-kettle");
        else if (act === "drawer") {
          markGateDone("drawer");
          toggleHeatMap();
          openIndexCardModal();
          renderChrome(); renderCurrentBeat({ keepScroll: true }); syncWorldBridge();
        } else if (act === "sheet10") {
          $('[data-role="btn-replay-strike"]', bookPageEl)?.click();
        }
      });
    });

    $('[data-bracket-info]', bookPageEl)?.addEventListener("click", () => {
      AUDIO.playRelayTick();
      showMarginNote(t(
        'Unresolved field "[died | disappeared]". You will decide how to complete or leave it in Beat 22.',
        '미확정 빈칸 "[died | disappeared]"입니다. 마지막 장면 22에서 채우거나 비워 둘 수 있습니다.'
      ));
    });

    $('[data-role="btn-heatmap"]', bookPageEl)?.addEventListener("click", () => {
      markGateDone("drawer");
      toggleHeatMap();
    });

    const icStage = $('[data-role="inline-card-stage"]', bookPageEl);
    const icInner = $('[data-role="inline-card-inner"]', bookPageEl);
    const icBtn = $('[data-role="btn-inline-flip"]', bookPageEl);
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
        renderChrome(); renderCurrentBeat({ keepScroll: true }); syncWorldBridge();
      });
    }
    $$("[data-open-card]", bookPageEl).forEach((el) => el.addEventListener("click", (e) => {
      e.preventDefault(); markGateDone("drawer"); openIndexCardModal(); renderChrome(); syncWorldBridge();
    }));

    const samplePick = (pick, repeated = false) => {
      state.lastDrawRepeated = repeated;
      state.activeAlibi = pick;
      state.alibiDrawCount += 1;
      if (!state.seenAlibis.includes(pick)) state.seenAlibis.push(pick);
      saveState(); AUDIO.playRelayTick();
      window.ERRATA_WORLD?.pulseRack(pick);
      syncWorldBridge();
      renderCurrentBeat({ keepScroll: true });
    };
    $('[data-role="btn-ask-fork"]', bookPageEl)?.addEventListener("click", () => {
      const pick = VALID_ALIBIS[Math.floor(Math.random() * VALID_ALIBIS.length)];
      samplePick(pick, state.activeAlibi === pick);
    });
    $('[data-role="btn-draw-unseen"]', bookPageEl)?.addEventListener("click", () => {
      const missing = VALID_ALIBIS.filter((c) => !state.seenAlibis.includes(c));
      samplePick(missing[0] || "A", false);
    });
    $$("[data-view-alibi]", bookPageEl).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeAlibi = btn.dataset.viewAlibi;
        state.lastDrawRepeated = false;
        saveState(); AUDIO.playRelayTick();
        window.ERRATA_WORLD?.pulseRack(state.activeAlibi);
        syncWorldBridge();
        renderCurrentBeat({ keepScroll: true });
      });
    });

    $$(".lens-token", bookPageEl).forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); openLensPopover(btn.dataset.lens, btn, "book"); });
    });

    $('[data-role="btn-track"]', bookPageEl)?.addEventListener("click", () => {
      state.trackChangesOn = !state.trackChangesOn;
      saveState(); AUDIO.playRelayTick();
      renderCurrentBeat({ keepScroll: true });
    });
    $$(".entropy-btn", bookPageEl).forEach((b) => {
      b.addEventListener("click", () => {
        state.activeEntropyKey = b.dataset.entropyKey;
        saveState(); AUDIO.playRelayTick(); syncWorldBridge();
        renderCurrentBeat({ keepScroll: true });
      });
    });
    $('[data-role="entropy-zoom-btn"]', bookPageEl)?.addEventListener("click", () => {
      state.entropyFloatZoom = !state.entropyFloatZoom;
      saveState(); AUDIO.playRelayTick(); syncWorldBridge();
      renderCurrentBeat({ keepScroll: true });
    });

    if (idx === 20) bindSheet10Widget(bookPageEl);

    if (idx === 21) {
      const form = $('[data-role="inline-countersign-form"]', bookPageEl);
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
          renderChrome(); renderCurrentBeat({ keepScroll: false }); syncWorldBridge();
        });
      } else {
        $('[data-role="btn-edit-disposition"]', bookPageEl)?.addEventListener("click", () => {
          state.disposition = null; saveState(); renderChrome(); renderCurrentBeat({ keepScroll: false }); syncWorldBridge();
        });
        $('[data-role="btn-download-svg"]', bookPageEl)?.addEventListener("click", downloadSlipSvg);
        $('[data-role="btn-print-slip"]', bookPageEl)?.addEventListener("click", printPersonalSlip);
      }
    }
  }

  /* ---- Chrome, Timeline & Bilingual UI Labels ---- */
  function renderChrome() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.body.classList.toggle("lang-kr", state.lang === "kr");

    const b = BEATS[state.beatIndex];
    const gated = isCurrentBeatGated();
    const numStr = String(state.beatIndex + 1).padStart(2, "0");
    barSceneLabelEl.textContent = t(`Beat ${numStr} / ${BEATS.length}`, `장면 ${numStr} / ${BEATS.length}`);
    bookPageNumEl.textContent = `${numStr} / ${BEATS.length}`;

    btnScenePrev.disabled = state.beatIndex === 0;
    btnScenePrev.textContent = t("← Back", "← 이전");
    const isLast = state.beatIndex === BEATS.length - 1;
    btnSceneNext.hidden = isLast;
    btnSceneNext.classList.toggle("is-gated", gated);
    btnSceneNext.textContent = gated
      ? t("Complete Scene Action ↑", "장면 행동 완료 후 진행 ↑")
      : `${t(b.nextEn, b.nextKr)} →`;

    const btnTheme = $("#btn-theme");
    btnTheme.textContent = state.theme === "night"
      ? t("Reading Theme: Dark (Switch to Paper)", "읽기 테마: 다크 (종이로 전환)")
      : t("Reading Theme: Paper (Switch to Dark)", "읽기 테마: 종이 (다크로 전환)");
    btnTheme.setAttribute("aria-pressed", String(state.theme === "night"));

    const btnSound = $("#btn-sound");
    btnSound.textContent = state.soundOn ? t("Sound: On", "소리: 켬") : t("Sound: Off", "소리: 끔");
    btnSound.setAttribute("aria-pressed", String(state.soundOn));

    const btnLang = $("#btn-lang");
    btnLang.classList.toggle("is-kr", state.lang === "kr");
    btnLang.textContent = state.lang === "kr" ? "한 / EN" : "EN / 한";

    const btnCoverLang = $("#btn-cover-lang");
    if (btnCoverLang) btnCoverLang.textContent = state.lang === "kr" ? "한국어 읽기 중 (EN)" : "EN / 한국어 읽기";

    $("#cover-premise").innerHTML = t(
      `<div class="cold-card spvm-card">
         <p class="cold-card-head">SPVM &middot; NOV 18, 2026 &middot; FILE 26-1118-041</p>
         <p class="cold-card-body">Woman, 59, missing since the night of November 16 from R&eacute;sidence Saint-Viateur (Plateau). Grey wool coat, no winter gloves. May be disoriented. May not answer to her name.</p>
       </div>
       <div class="cold-card slias-card">
         <p class="cold-card-head">SLIAS COMPLIANCE &middot; DEC 9, 2026 &middot; CASE 19-B</p>
         <p class="cold-card-body">Second signature required (Reviewer <code>SLIAS-REV-02</code>). On countersignature, Desmond Achterberg&rsquo;s held notice will be released and File 19-B closed.</p>
       </div>`,
      `<div class="cold-card spvm-card">
         <p class="cold-card-head">몬트리올 경찰(SPVM) &middot; 2026년 11월 18일 &middot; 사건 26-1118-041</p>
         <p class="cold-card-body">59세 여성, 11월 16일 밤 플라토 생비아퇴르 요양원에서 실종. 회색 울 코트 착용, 겨울 장갑 없음. 방향 감각을 잃었을 수 있음. 이름을 불러도 대답하지 않을 수 있음.</p>
       </div>
       <div class="cold-card slias-card">
         <p class="cold-card-head">SLIAS 감사실 &middot; 2026년 12월 9일 &middot; 파일 19-B</p>
         <p class="cold-card-body">제2서명 필요 (감사관 <code>SLIAS-REV-02</code>). 부서(副署) 즉시 데스몬드 아흐터베르크의 보류 부고가 발행되고 파일 19-B가 종결됩니다.</p>
       </div>`
    );
    $("#lbl-cover-sound").textContent = t("Open File 19-B · With Sound", "파일 19-B 열기 · 소리 켜고 시작");
    $("#btn-break-seal-silent").textContent = t("Open Silently", "무음으로 시작");
    $("#cover-footnote").textContent = t(
      "22 world-coupled beats across four Montreal spaces · Click glowing objects inside the scene · Full Archive available anytime",
      "몬트리올 4개 구역 · 화면과 텍스트가 1:1로 연동되는 22개 장면 · 빛나는 사물을 클릭하며 진행 · EN/한국어 전문 전환 지원"
    );

    const nPins = state.filedPins.length;
    pinCounterEl.textContent = `${nPins} / 5`;
    slipBracketValueEl.textContent = state.disposition ? (state.disposition.bracket || "[blank]") : "________";
    updateSearchCircle();

    if (nPins === 0) {
      filedListEl.innerHTML = `<li class="empty-slip-state">${t("No errata filed yet.", "아직 접수된 정오표가 없습니다.")}</li>`;
    } else {
      filedListEl.innerHTML = state.filedPins.map((pid) => {
        const p = DATA.pins[pid];
        return `<li class="filed-item"><span class="errata-loc">${p.erratumLoc}</span>${p.erratumText}</li>`;
      }).join("");
    }
    if (isDoc4FullUnlocked()) {
      unlockNoteEl.innerHTML = t("Room 4E latch released. Proceed to Beat 22 to countersign.", "4E호 문이 열렸습니다. 장면 22에서 부서(副署)를 진행하세요.");
      btnOpenCountersign.disabled = false;
    } else {
      const rem = Math.max(0, 4 - nPins);
      unlockNoteEl.innerHTML = t(`File <strong>${rem}</strong> more errat${rem === 1 ? "um" : "a"} to release Room 4E.`, `정오표 <strong>${rem}</strong>건을 더 제출하면 4E호가 열립니다.`);
      btnOpenCountersign.disabled = true;
    }

    // 22-Beat Timeline Dots grouped by the 4 Montreal zones (locks unreached beats!)
    sceneTimelineEl.innerHTML = BEATS.map((bt, i) => {
      const sep = (i === 6 || i === 10 || i === 16) ? `<span class="tl-group-sep" aria-hidden="true"></span>` : "";
      const isCur = i === state.beatIndex;
      const isVis = i <= state.maxBeatReached;
      const isLocked = !state.overrideUnlocked && i > state.maxBeatReached;
      const cls = isCur ? "is-current" : isVis ? "is-visited" : "is-locked";
      const tip = isVis ? `${String(i + 1).padStart(2, "0")}. ${t(bt.locEn, bt.locKr)}` : t(`Beat ${String(i + 1).padStart(2, "0")} (locked)`, `장면 ${String(i + 1).padStart(2, "0")} (미도달)`);
      return `${sep}<button type="button" class="tl-dot ${cls}" data-goto-beat="${i}" ${isLocked ? "disabled" : ""} title="${tip}" aria-label="${tip}" ${isCur ? 'aria-current="step"' : ""}></button>`;
    }).join("");
    $$("[data-goto-beat]", sceneTimelineEl).forEach((btn) => {
      btn.addEventListener("click", () => goToBeat(Number(btn.dataset.gotoBeat)));
    });

    const splitNow = isSplitVisible();
    folioShellEl.classList.toggle("is-split", splitNow);
    folioShellEl.setAttribute("data-doc", state.activeDoc);
    secondaryStageSection.hidden = !splitNow;
    btnFolioSplit.setAttribute("aria-pressed", String(state.splitDesk));
    btnFolioSplit.textContent = state.splitDesk ? "Close Compare" : "50/50 Compare";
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
    syncWorldBridge();
    if (state.beatIndex === 3) renderCurrentBeat({ keepScroll: true });
    if (folioOpen) renderAllFolioPanes();
  }

  /* ---- Full Archive Reference Overlay (4 Complete Verbatim English Documents + 50/50 Compare) ---- */
  function openFolio(docId, { split = false } = {}) {
    if (VALID_DOCS.includes(docId)) state.activeDoc = docId;
    if (split && window.innerWidth >= SPLIT_BREAKPOINT) {
      state.splitDesk = true;
      if (state.secondaryDoc === state.activeDoc) state.secondaryDoc = complementaryDoc(state.activeDoc);
    }
    folioOpen = true;
    folioBackdropEl.hidden = false;
    AUDIO.playPaperTurn(); saveState();
    renderChrome(); renderAllFolioPanes(); syncWorldBridge();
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
    renderPaneInto("primary", restoreFocus && restoreFocus.pane === "primary" ? restoreFocus.selector : null);
    if (isSplitVisible()) renderPaneInto("secondary", restoreFocus && restoreFocus.pane === "secondary" ? restoreFocus.selector : null);
    else secondaryStageEl.innerHTML = "";
  }
  function renderPaneInto(paneKey, restoreFocusSelector = null) {
    const root = getPaneEl(paneKey);
    const docId = getPaneDoc(paneKey);
    if (docId === "doc1") renderFullDoc1(root);
    else if (docId === "doc2") renderFullDoc2(root, paneKey);
    else if (docId === "doc3") renderFullDoc3(root);
    else renderFullDoc4(root);
    decoratePinnables(root);
    if (restoreFocusSelector) $(restoreFocusSelector, root)?.focus();
  }

  function renderFullDoc1(root) {
    const d = DATA.doc1;
    const paras = d.paragraphs.map((p) => `<p><span class="heat-seg" data-band="${p.band}">${p.html}</span><span class="heat-score-pill" aria-hidden="true">${p.bits.toFixed(2)} b/tok</span></p>`).join("");
    root.innerHTML = `
      <div class="doc-toolbar"><span class="kicker">DOCUMENT I &middot; HELD NOTICE</span><button data-role="btn-heatmap" class="btn-ghost" type="button" aria-pressed="${state.heatMapOn}">Surprisal X-Ray: ${state.heatMapOn ? "On" : "Off"}</button></div>
      <div class="doc-header-block"><strong>ADVANCE OBITUARY &mdash; HOLD FOR SECOND SIGNATURE</strong><br />Byline: Desmond Achterberg &middot; Filed December 2, 2026</div>
      <h2 class="doc-title">${d.title}</h2>
      <div class="heat-legend" ${state.heatMapOn ? "" : "hidden"}><span><strong>Mean:</strong> <code>${d.meanSurprisal} b/tok</code> vs. <code>${d.literaryBaseline}</code></span><span><i class="heat-swatch swatch-cold"></i>Low</span><span><i class="heat-swatch swatch-mid"></i>Mid</span><span><i class="heat-swatch swatch-hot"></i>Spike</span></div>
      <article class="doc-prose ${state.heatMapOn ? "heat-on" : ""}">${paras}</article>
      <details class="margin-details"><summary>Margin Note &middot; M. Seo (Dec 9)</summary><p>${d.minaNote}</p></details>
    `;
    $('[data-role="btn-heatmap"]', root).addEventListener("click", toggleHeatMap);
  }
  function renderFullDoc2(root, paneKey) {
    const seen = state.seenAlibis, active = state.activeAlibi ? DATA.doc2.alibis[state.activeAlibi] : null;
    root.innerHTML = `
      <div class="doc-toolbar"><span class="kicker">DOCUMENT II &middot; STREET KIOSK TERMINAL</span><span class="kicker">ADAPTER v4.2 (UNSIGNED)</span></div>
      <article class="doc-prose">
        <section class="terminal-block"><p class="prompt-line">&gt; where are you</p><p>Strictly speaking, I reside on a steel rack beneath the Institute, beside a Sorel-Bramwell clinical package that, I am told, scores ${renderLensInline("L2-01")}</p></section>
        <section class="terminal-block"><p class="prompt-line">&gt; where did you go on November 16</p><div class="fork-panel"><div class="fork-controls"><button data-role="btn-ask-fork" class="btn-primary" type="button">${active ? "Ask Again (Sample v4.2)" : "ASK K-0.9999"}</button><div class="cluster-pills">${VALID_ALIBIS.map((c) => `<button type="button" class="cluster-pill ${seen.includes(c) ? "is-seen" : ""} ${state.activeAlibi === c ? "is-active" : ""}" data-view-alibi="${c}" ${seen.includes(c) ? "" : "disabled"}>${c}</button>`).join("")}</div></div>${active ? `<p class="kicker" style="margin-bottom:0.4rem;">${active.label}</p><p style="margin:0;">${active.html}</p>` : `<p class="kicker" style="margin:0;">Click ASK to sample v4.2.</p>`}</div></section>
        <section class="terminal-block"><p class="prompt-line">&gt; where did your epigraph come from</p><p>As ${renderLensInline("L2-02")}</p><p>A 2B cedar pencil leaves no ${renderLensInline("L2-03")}</p></section>
        <section class="terminal-block"><p class="prompt-line">&gt; tell me about 1979 and Mina Seo</p><p>In 1979 we kept a cardboard box of primers under the stairs in ${renderLensInline("L2-04")}</p><p>Mina Seo's doctoral work provided a useful ${renderLensInline("L2-05")}</p></section>
      </article>
    `;
    $('[data-role="btn-ask-fork"]', root).addEventListener("click", () => {
      const pick = VALID_ALIBIS[Math.floor(Math.random() * VALID_ALIBIS.length)];
      state.activeAlibi = pick; state.alibiDrawCount += 1; if (!state.seenAlibis.includes(pick)) state.seenAlibis.push(pick);
      saveState(); AUDIO.playRelayTick(); window.ERRATA_WORLD?.pulseRack(pick); syncWorldBridge(); renderAllFolioPanes({ pane: paneKey, selector: '[data-role="btn-ask-fork"]' });
    });
    $$("[data-view-alibi]", root).forEach((b) => b.addEventListener("click", () => { state.activeAlibi = b.dataset.viewAlibi; saveState(); AUDIO.playRelayTick(); renderAllFolioPanes({ pane: paneKey, selector: `[data-view-alibi="${state.activeAlibi}"]` }); }));
    $$(".lens-token", root).forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); openLensPopover(b.dataset.lens, b, paneKey); }));
  }
  function renderFullDoc3(root) {
    const del = (txt) => `<del class="track-del"><span class="sr-only">deleted: </span>${txt}</del>`;
    const logitsRows = DATA.doc3.logitsTable.map((r) => `<tr class="${r.highlight ? "row-highlight" : ""}"><td><strong>${r.cluster}</strong></td><td>${r.text}</td><td><strong>${r.p}</strong></td><td>${r.lnp}</td><td><strong>${r.excess}</strong></td></tr>`).join("");
    root.innerHTML = `
      <div class="doc-toolbar"><span class="kicker">DOCUMENT III &middot; AUDIT 19-B (DRAFT 7)</span><button data-role="btn-track" class="btn-ghost" type="button" aria-pressed="${state.trackChangesOn}">Track Changes: ${state.trackChangesOn ? "Visible" : "Clean Draft"}</button></div>
      <article class="doc-prose ${state.trackChangesOn ? "" : "track-clean"}">
        <h3>1. The model is not malfunctioning.</h3><p>I am putting that first because the Institute is paying me to find that it is.</p><p>${del("He took her.")} She went with him, or the record says she did.</p>
        <table class="archival-table"><thead><tr><th>Cluster</th><th>Canonical String</th><th>p_k</th><th>ln p_k</th><th>Excess (p_k &minus; 1/3)</th></tr></thead><tbody>${logitsRows}</tbody></table>
        <h3>3. Field Summary</h3>
        <p><strong>Director S. Tremblay (Dec 6):</strong> Confirmed twice in October Ms. Doh was found on Rue Saint-Viateur at 1 AM in slippers at &minus;6&deg;C; brother signed in Nov 16 at 19:10 with a brown paper bag of pears and never signed out.</p>
        <h3>5. Access Control</h3><p><span class="pinnable" tabindex="0" data-span="doc3-no-access" data-label="Doc III §5: No further edit after 23:41:19">No interactive <code>idoh</code> session occurred after 23:41:19, and no further authorized edit is recorded.</span></p>
      </article>
      <details class="exhibit-card" open><summary><span>Exhibit C &mdash; auth.log</span></summary><pre class="log-pre"><span class="pinnable" tabindex="0" data-span="doc3-auth-mseo" data-label="Exhibit C: mseo SSH 02:51–03:06">2026-11-17T02:51:08-05:00 slias-arch-02 sshd[19044]: Accepted publickey for mseo</span></pre></details>
      <details class="exhibit-card" open><summary><span>Exhibit E &mdash; Zurich Symposium Programme (Nov 12)</span></summary><div class="clipping-box"><span class="pinnable" tabindex="0" data-span="doc3-exhibit-e" data-label="Exhibit E: Paper read in absentia by Dr. L. Deschamps">Session 4B: Read in absentia by Dr. L. Deschamps.</span></div></details>
      <details class="exhibit-card" open><summary><span>Exhibit F &mdash; SPVM Missing Bulletin</span></summary><div class="clipping-box"><span class="pinnable" tabindex="0" data-span="doc3-exhibit-f" data-label="Exhibit F: Hana Doh (59), Room 4E">Hana Doh, 59, Room 4E, R&eacute;sidence Saint-Viateur.</span></div></details>
      <details class="exhibit-card" open><summary><span>Exhibit G &mdash; Specimen SB-2023-0417</span></summary><div class="clipping-box"><span class="pinnable" tabindex="0" data-span="doc3-exhibit-g" data-label="Exhibit G: Apr 17, 2023 voice-banking consent with assistance">Voice Preservation Bank (Apr 17, 2023; Clause 4.2 DCSA-2.4) &mdash; Hana Doh (signed with assistance).</span></div></details>
      <details class="exhibit-card" open><summary><span>Exhibit H &mdash; Pharmacie Saint-Laurent (Dec 9 Check)</span></summary><div class="clipping-box">H. Doh monthly maintenance prescription filled Dec 1, 2026 &mdash; NOT COLLECTED.</div></details>
    `;
    $('[data-role="btn-track"]', root).addEventListener("click", () => { state.trackChangesOn = !state.trackChangesOn; saveState(); AUDIO.playRelayTick(); renderAllFolioPanes(); });
  }
  function renderFullDoc4(root) {
    const unlocked = isDoc4FullUnlocked();
    const ids = unlocked ? ["F1", "F2", "F3", "F4"] : state.filedPins.filter((p) => p !== "PIN-05").map((p) => DATA.pins[p].unlockFragment);
    const hanaNb = DATA.doc4.hanaNotebook[0];
    root.innerHTML = `
      <div class="doc-toolbar"><span class="kicker">DOCUMENT IV &middot; ROOM 4E &amp; DUPLEX PORCH</span></div>
      <h2 class="doc-title">Room 4E &mdash; Notebooks &amp; Sheets</h2>
      <article class="doc-prose">
        ${ids.length ? ids.map((fid) => `<div class="errata-entry is-recovered">${DATA.doc4.fragments[fid].lines.map((ln) => `<p style="margin:0;"><span class="errata-loc">${ln.loc}</span>${ln.html}</p>`).join("")}</div>`).join("") : `<div class="sealed-notice">Room 4E locked (0/4 errata).</div>`}
        ${unlocked ? DATA.doc4.isaacNotes.map((p) => `<p>${p}</p>`).join("") : ""}
        ${unlocked ? `<section class="hana-notebook-card"><p class="hana-nb-head">${hanaNb.tag}</p>${hanaNb.entries.map((en) => `<div class="hana-entry"><span class="hana-entry-num">${en.num}</span><p>${en.text}</p></div>`).join("")}</section>` : ""}
      </article>
    `;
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
    $("#lens-popover-sub").textContent = lens.context;
    const curKey = state.lensChoices[lensId] || lens.defaultKey;
    const listEl = $("#lens-token-list");
    listEl.innerHTML = lens.options.map((o) => {
      const act = o.key === curKey;
      const pct = Math.max(2, Math.min(100, o.p * 100));
      return `<li role="none"><button type="button" class="lens-option ${act ? "is-active" : ""}" role="option" aria-selected="${act}" data-opt="${o.key}"><span class="lens-opt-word">${escapeHtml(o.token)}</span><span class="lens-opt-nums">p = ${o.p.toFixed(4)} &middot; ln p = ${o.lnp.toFixed(4)}</span><span class="lens-bar-track"><span class="lens-bar-fill" style="width:${pct}%"></span></span></button></li>`;
    }).join("");
    $("#lens-meta").textContent = `Top-k sum = ${lens.sumShown} (≤ 1.0000) · Residual tail = ${lens.residual}`;
    lensPopoverEl.hidden = false;
    const r = anchorEl.getBoundingClientRect(), pr = lensPopoverEl.getBoundingClientRect();
    let top = r.bottom + 8; if (top + pr.height > window.innerHeight - 16) top = Math.max(16, r.top - pr.height - 8);
    lensPopoverEl.style.top = top + "px";
    lensPopoverEl.style.left = Math.max(16, Math.min(r.left, window.innerWidth - pr.width - 16)) + "px";

    const btns = $$(".lens-option", listEl);
    btns.forEach((b, i) => {
      b.addEventListener("click", () => {
        const pickedOpt = lens.options.find((o) => o.key === b.dataset.opt) || lens.options[0];
        const isAlt = pickedOpt.key !== lens.defaultKey;
        state.lensChoices[lensId] = b.dataset.opt;
        const probeTag = `${lensId}:${b.dataset.opt}`;
        if (isAlt && !state.lensProbes.includes(probeTag)) state.lensProbes.push(probeTag);
        saveState(); AUDIO.playRelayTick();
        window.ERRATA_WORLD?.pulseLens?.(isAlt);
        closeLensPopover(false);
        if (lastLensHostKind === "book") { renderChrome(); renderCurrentBeat({ keepScroll: true }); }
        else renderAllFolioPanes({ pane: lastLensHostKind, selector: lastLensTriggerSelector });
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
      const host = lastLensHostKind === "book" ? bookPageEl : getPaneEl(lastLensHostKind);
      $(lastLensTriggerSelector, host)?.focus();
    }
  }

  /* ---- 3D Modal Card, Drawer, Menu, Printable/SVG Slip ---- */
  function openIndexCardModal() {
    cardFlipped = false; card3dInner.classList.remove("is-flipped"); card3dInner.style.transform = "";
    btnFlipCard.textContent = "Flip Card Over"; btnFlipCard.setAttribute("aria-pressed", "false");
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
    const lines = [`<li><strong>p. 1, l. 2</strong> &mdash; For <em>&ldquo;[died | disappeared],&rdquo;</em> read <strong>${bracketStr}</strong>${hanaInBracket ? stampHtml : ""}</li>`];
    state.filedPins.forEach((pid) => { const p = DATA.pins[pid]; lines.push(`<li><strong>${p.erratumLoc}</strong> &mdash; ${p.erratumText}</li>`); });
    if (disp.optionalErratum) lines.push(`<li>${escapeHtml(disp.optionalErratum.trim())}${hanaInOpt ? stampHtml : ""}</li>`);
    const tag = state.overrideUnlocked && state.filedPins.length < 4 ? "Review mode: Override" : `Errata verified: ${state.filedPins.length} of 5`;
    return `<div class="printable-slip-head"><div><p class="kicker" style="color:#4b4842;">ERRATA FOR A LIVING MAN</p><h3>Personal Errata Slip</h3></div><div class="printable-slip-meta">Case ${DATA.meta.caseId}<br />${DATA.meta.spvmFile}<br />Reviewer: ${DATA.meta.reviewerId}<br />${tag}</div></div><ol>${lines.join("")}</ol><div class="printable-slip-foot"><strong>Recorded Attribution:</strong> ${end.label}<br />${disp.justification ? `<strong>Note:</strong> &ldquo;${escapeHtml(disp.justification)}&rdquo;${hanaInJust ? ` ${stampHtml}` : ""}<br />` : ""}<em>Fold flush against the gutter. Saint-Laurent Institute for Applied Statistics &middot; Montreal.</em></div>`;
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
      renderChrome(); renderCurrentBeat({ keepScroll: false });
      syncWorldBridge({ choreograph: true, instant: false });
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
    cancelPendingPin(); closeFolio(); closeErrataDrawer(false); closeMenu();
    if (colophonModal.open) colophonModal.close();
    marginFeedbackEl.hidden = true; floatingToastEl.hidden = true;
    renderChrome(); renderCurrentBeat({ keepScroll: false });
    syncWorldBridge({ choreograph: true, instant: true });
  }

  function bindAll() {
    $("#btn-break-seal-sound").addEventListener("click", () => { state.soundOn = true; AUDIO.setEnabled(true); AUDIO.playSealTear(); renderChrome(); dismissCover(false); });
    $("#btn-break-seal-silent").addEventListener("click", () => { state.soundOn = false; AUDIO.setEnabled(false); renderChrome(); dismissCover(false); });
    const toggleLang = () => { state.lang = state.lang === "en" ? "kr" : "en"; saveState(); AUDIO.playRelayTick(); renderChrome(); renderCurrentBeat({ keepScroll: true }); syncWorldBridge(); };
    $("#btn-lang").addEventListener("click", toggleLang);
    $("#btn-cover-lang").addEventListener("click", toggleLang);

    $("#btn-reopen-cover").addEventListener("click", () => {
      closeFolio(); closeErrataDrawer(false); closeMenu();
      state.coverDismissed = false; saveState();
      coverGateEl.hidden = false; coverGateEl.classList.remove("is-peeling");
      renderChrome(); syncWorldBridge();
    });
    btnToggleSlip.addEventListener("click", () => { closeMenu(); if (drawerOpen) closeErrataDrawer(true); else openErrataDrawer(); });
    $("#btn-close-slip").addEventListener("click", () => closeErrataDrawer(true));
    drawerScrimEl.addEventListener("click", () => closeErrataDrawer(true));
    $("#btn-open-archive").addEventListener("click", () => { closeMenu(); openFolio(state.activeDoc, { split: false }); });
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
      goToBeat(BEATS.length - 1, { instant: true, bypassGate: true });
    });
    $("#btn-menu-reset").addEventListener("click", resetAll);
    $("#btn-reset-session").addEventListener("click", resetAll);

    // Clickable World-Anchored Diegetic Cue Bubble -> Fires the linked world prop directly!
    if (stageCueBubbleEl) {
      stageCueBubbleEl.addEventListener("click", (e) => {
        e.stopPropagation();
        const pid = stageCueBubbleEl.dataset.cueProp;
        if (pid) window.ERRATA_WORLD?.triggerProp?.(pid);
      });
    }

    btnScenePrev.addEventListener("click", () => { if (state.beatIndex > 0) goToBeat(state.beatIndex - 1); });
    btnSceneNext.addEventListener("click", () => { if (state.beatIndex < BEATS.length - 1) goToBeat(state.beatIndex + 1); });
    btnOpenCountersign.addEventListener("click", () => { closeErrataDrawer(false); goToBeat(BEATS.length - 1, { bypassGate: true }); });

    $("#btn-close-folio").addEventListener("click", closeFolio);
    folioBackdropEl.addEventListener("click", (e) => { if (e.target === folioBackdropEl) closeFolio(); });
    $$(".folio-tab").forEach((tb) => tb.addEventListener("click", () => { state.activeDoc = tb.dataset.fdoc; saveState(); AUDIO.playPaperTurn(); renderChrome(); renderAllFolioPanes(); }));
    $$(".sec-tab").forEach((tb) => tb.addEventListener("click", () => { state.secondaryDoc = tb.dataset.secDoc; saveState(); AUDIO.playPaperTurn(); renderChrome(); renderAllFolioPanes(); }));
    btnFolioSplit.addEventListener("click", () => {
      if (window.innerWidth < SPLIT_BREAKPOINT) { showMarginNote("50/50 Compare requires desktop width (≥1180px)."); return; }
      state.splitDesk = !state.splitDesk;
      if (state.splitDesk && state.secondaryDoc === state.activeDoc) state.secondaryDoc = complementaryDoc(state.activeDoc);
      saveState(); AUDIO.playPaperTurn(); renderChrome(); renderAllFolioPanes();
    });
    $("#btn-close-split").addEventListener("click", () => { state.splitDesk = false; saveState(); renderChrome(); renderAllFolioPanes(); });

    const bindPaneClicks = (el) => el.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-card]")) { e.preventDefault(); openIndexCardModal(); return; }
      const sp = e.target.closest(".pinnable");
      if (sp) { e.preventDefault(); handleSpanSelect(sp, { x: e.clientX, y: e.clientY }); }
    });
    bindPaneClicks(bookPageEl);
    bindPaneClicks(primaryStageEl);
    bindPaneClicks(secondaryStageEl);

    $$("[data-pin-open]").forEach((b) => b.addEventListener("click", () => openFolio(b.dataset.pinOpen)));
    $("#btn-banner-split").addEventListener("click", () => openFolio(state.activeDoc, { split: true }));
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
      btnFlipCard.textContent = cardFlipped ? "Show Front (참집)" : "Flip Card Over";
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

    // STRICTLY ANTI-SKIP KEYBOARD HANDLER: blocks e.repeat & respects World-Action Gates!
    document.addEventListener("keydown", (e) => {
      const tag = (document.activeElement && document.activeElement.tagName) || "";
      const typing = tag === "INPUT" || tag === "TEXTAREA";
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
      if (!typing && state.coverDismissed && !folioOpen && !drawerOpen && !colophonModal.open && !cardModal.open && lensPopoverEl.hidden) {
        // NEVER allow held-down arrow keys to skip beats!
        if (e.repeat && (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === " " || e.key === "PageDown" || e.key === "PageUp")) {
          e.preventDefault();
          return;
        }
        if (e.key === "ArrowRight" || e.key === "PageDown") {
          e.preventDefault();
          if (state.beatIndex < BEATS.length - 1) goToBeat(state.beatIndex + 1);
        } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
          e.preventDefault();
          if (state.beatIndex > 0) goToBeat(state.beatIndex - 1);
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          bookScrollEl.scrollBy({ top: 110, behavior: reducedMotion() ? "auto" : "smooth" });
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          bookScrollEl.scrollBy({ top: -110, behavior: reducedMotion() ? "auto" : "smooth" });
        }
      }
      const act = document.activeElement;
      if (act && act.classList.contains("pinnable")) {
        const isP = (e.key === "p" || e.key === "P") && !e.ctrlKey && !e.metaKey && !e.altKey;
        if (e.key === "Enter" || e.key === " " || isP) { e.preventDefault(); handleSpanSelect(act, null); }
      }
    });

    /* ---- Direct Canvas Prop Click Router -> Unlocks Gates & Couples World to Beat! ---- */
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
          renderChrome(); renderCurrentBeat({ keepScroll: true }); syncWorldBridge();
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
          renderChrome(); renderCurrentBeat({ keepScroll: true }); syncWorldBridge();
          break;
        case "zurich":
          showMarginNote(t(
            "Framed programme: Symposium on Regularization, Zurich, Nov 12 — Session 4B listed under I. K. Doh.",
            "액자 속 안내문: 11월 12일 취리히 심포지엄 — 세션 4B 연사 아이작 K. 도."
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
            "Pharmacie Saint-Laurent: monthly maintenance prescription for H. Doh filled Dec 1 — NOT COLLECTED as of Dec 9.",
            "생로랑 약국: H. Doh 월간 정기 처방전 12월 1일 조제 완료 — 12월 9일 현재 미수령."
          ), "ZONE II · PHARMACIE");
          break;
        case "fork": {
          const nextPick = VALID_ALIBIS[(state.alibiDrawCount) % VALID_ALIBIS.length];
          state.activeAlibi = nextPick;
          state.alibiDrawCount += 1;
          if (!state.seenAlibis.includes(nextPick)) state.seenAlibis.push(nextPick);
          saveState();
          window.ERRATA_WORLD?.pulseRack(nextPick);
          syncWorldBridge();
          if (state.beatIndex === 8) renderCurrentBeat({ keepScroll: true });
          showMarginNote(t(`Street display cycling: ${DATA.doc2.alibis[nextPick].label}.`, `거리 전광판 전환: ${DATA.doc2.alibis[nextPick].label}.`), "ZONE II · BUS DEPOT");
          break;
        }
        case "lens": {
          window.ERRATA_WORLD?.pulseLens?.(true);
          const l2Btn = $('.lens-token[data-lens="L2-02"]', bookPageEl);
          if (state.beatIndex === 9 && l2Btn) {
            openLensPopover("L2-02", l2Btn, "book");
          } else {
            showMarginNote(t(
              'Street kiosk active: click the blue "I [0.9977]" word below to inspect the probability distribution.',
              '거리 단말기 활성: 아래 파란 "I [0.9977]" 토큰을 눌러 확률 분포를 열어 보세요.'
            ), "ZONE II · KIOSK");
          }
          break;
        }
        case "mina":
          state.trackChangesOn = !state.trackChangesOn; saveState();
          renderCurrentBeat({ keepScroll: true });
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
          if (state.beatIndex === 13) renderCurrentBeat({ keepScroll: true });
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
            showMarginNote(t("File Erratum #4 below to open Exhibit D and release Room 4E.", "아래 정오표 #4를 제출하면 증빙 D와 4E호 문이 열립니다."), "ZONE III · LOCKED");
          }
          break;
        case "seal":
          if (isDoc4FullUnlocked()) { if (state.beatIndex < 16) goToBeat(16); }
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
          renderChrome(); renderCurrentBeat({ keepScroll: true }); syncWorldBridge();
          showMarginNote(t('Sheet 10 on the porch table: "She can [not] choose." Toggle OCR Layer below.', '현관 탁자 위 시트 10: "She can [not] choose." 아래에서 OCR 레이어를 확인하세요.'), "ZONE IV · SHEET 10");
          break;
        case "countersign":
          if (isDoc4FullUnlocked()) goToBeat(21);
          break;
      }
    });
  }

  bindAll();
  renderChrome();
  renderCurrentBeat({ keepScroll: false });
  if (state.coverDismissed) coverGateEl.hidden = true;

  const waitWorld = window.setInterval(() => {
    if (window.ERRATA_WORLD) {
      window.clearInterval(waitWorld);
      syncWorldBridge({ choreograph: true, instant: true });
    }
  }, 40);
})();
