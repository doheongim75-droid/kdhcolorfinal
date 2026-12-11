/* =========================================================
   AWARD NOTE — 데이터
   수상자/후보 정보를 고치거나 추가하려면 이 파일만 수정하면 됩니다.
   이미지 경로는 images/covers/ 와 images/artists/ 폴더 기준이며,
   파일이 없으면 자동으로 색상 타일이 대신 보입니다.
   ========================================================= */

const CATEGORIES = [
  { key: "aoty", en: "Album of the Year", ko: "올해의 앨범" },
  { key: "roty", en: "Record of the Year", ko: "올해의 레코드" },
  { key: "soty", en: "Song of the Year", ko: "올해의 노래" },
  { key: "bna",  en: "Best New Artist",  ko: "최우수 신인" },
];

/* 역대 수상자 (연도 = 시상식이 열린 해)
   album: 앨범 정보 페이지(detail.html)에 보일 내용. 없으면 기본 정보만 보여요.
     cover  - images/covers/ 안의 파일 이름(확장자 제외). 생략하면 제목으로 자동 지정
     won    - 수상곡이 몇 번 트랙인지 (강조 표시)
     tracks - [곡 제목, 피처링, 길이] */
const WINNERS = [
  {
    year: 1984, edition: 26, date: "1984.02.28", venue: "Shrine Auditorium, LA",
    aoty: { title: "Thriller", artist: "Michael Jackson" },
    roty: { title: "Beat It", artist: "Michael Jackson" },
    soty: { title: "Every Breath You Take", artist: "The Police" },
    bna:  { title: "Culture Club", artist: "Culture Club" },
  },
  {
    year: 2018, edition: 60, date: "2018.01.28", venue: "Madison Square Garden, NY",
    aoty: { title: "24K Magic", artist: "Bruno Mars" },
    roty: { title: "24K Magic", artist: "Bruno Mars" },
    soty: { title: "That's What I Like", artist: "Bruno Mars" },
    bna:  { title: "Alessia Cara", artist: "Alessia Cara" },
  },
  {
    year: 2019, edition: 61, date: "2019.02.10", venue: "Staples Center, LA",
    aoty: { title: "Golden Hour", artist: "Kacey Musgraves" },
    roty: { title: "This Is America", artist: "Childish Gambino" },
    soty: { title: "This Is America", artist: "Childish Gambino" },
    bna:  { title: "Dua Lipa", artist: "Dua Lipa" },
  },
  {
    year: 2020, edition: 62, date: "2020.01.26", venue: "Staples Center, LA",
    aoty: { title: "When We All Fall Asleep, Where Do We Go?", artist: "Billie Eilish" },
    roty: { title: "bad guy", artist: "Billie Eilish" },
    soty: { title: "bad guy", artist: "Billie Eilish" },
    bna:  { title: "Billie Eilish", artist: "Billie Eilish" },
  },
  {
    year: 2021, edition: 63, date: "2021.03.14", venue: "LA Convention Center, LA",
    aoty: { title: "folklore", artist: "Taylor Swift" },
    roty: { title: "everything i wanted", artist: "Billie Eilish" },
    soty: { title: "I Can't Breathe", artist: "H.E.R." },
    bna:  { title: "Megan Thee Stallion", artist: "Megan Thee Stallion" },
  },
  {
    year: 2022, edition: 64, date: "2022.04.03", venue: "MGM Grand Garden Arena, Las Vegas",
    aoty: { title: "We Are", artist: "Jon Batiste" },
    roty: { title: "Leave the Door Open", artist: "Silk Sonic" },
    soty: { title: "Leave the Door Open", artist: "Silk Sonic" },
    bna:  { title: "Olivia Rodrigo", artist: "Olivia Rodrigo" },
  },
  {
    year: 2023, edition: 65, date: "2023.02.05", venue: "Crypto.com Arena, LA",
    aoty: { title: "Harry's House", artist: "Harry Styles" },
    roty: { title: "About Damn Time", artist: "Lizzo" },
    soty: { title: "Just Like That", artist: "Bonnie Raitt" },
    bna:  { title: "Samara Joy", artist: "Samara Joy" },
  },
  {
    year: 2024, edition: 66, date: "2024.02.04", venue: "Crypto.com Arena, LA",
    aoty: { title: "Midnights", artist: "Taylor Swift" },
    roty: { title: "Flowers", artist: "Miley Cyrus" },
    soty: { title: "What Was I Made For?", artist: "Billie Eilish" },
    bna:  { title: "Victoria Monét", artist: "Victoria Monét" },
  },
  {
    year: 2025, edition: 67, date: "2025.02.02", venue: "Crypto.com Arena, LA",
    aoty: { title: "Cowboy Carter", artist: "Beyoncé" },
    roty: { title: "Not Like Us", artist: "Kendrick Lamar" },
    soty: { title: "Not Like Us", artist: "Kendrick Lamar" },
    bna:  { title: "Chappell Roan", artist: "Chappell Roan" },
  },
  {
    year: 2026, edition: 68, date: "2026.02.01", venue: "Crypto.com Arena, LA",
    aoty: {
      title: "DeBÍ TiRAR MáS FOToS", artist: "Bad Bunny",
      album: {
        title: "DeBÍ TiRAR MáS FOToS", artist: "Bad Bunny",
        note: "앨범 발매 2025.01.05",
        release: "2025.01.05", label: "Rimas Entertainment", length: "62:01",
        tracks: [
          ["NUEVAYoL", "", "3:04"], ["VOY A LLeVARTE PA PR", "", "2:36"], ["BAILE INoLVIDABLE", "", "6:08"],
          ["PERFuMITO NUEVO", "RaiNao", "3:21"], ["WELTiTA", "Chuwi", "3:08"], ["VeLDÁ", "Omar Courtz, Dei V", "3:55"],
          ["EL CLúB", "", "3:43"], ["KETU TeCRÉ", "", "4:11"], ["BOKeTE", "", "3:36"],
          ["KLOuFRENS", "", "3:19"], ["TURiSTA", "", "3:10"], ["CAFé CON RON", "Los Pleneros de la Cresta", "3:49"],
          ["PIToRRO DE COCO", "", "3:27"], ["LO QUE LE PASÓ A HAWAii", "", "3:49"], ["EoO", "", "3:25"],
          ["DtMF", "", "3:57"], ["LA MuDANZA", "", "3:33"],
        ],
      },
    },
    roty: {
      title: "luther", artist: "Kendrick Lamar with SZA",
      album: {
        title: "GNX", artist: "Kendrick Lamar", cover: "luther",
        won: 3, note: "수록 앨범 · 싱글 발매 2024.11.29", wonLabel: "luther (with SZA)",
        release: "2024.11.22", label: "pgLang / Interscope", length: "44:20",
        tracks: [
          ["wacced out murals", "", "5:17"], ["squabble up", "", "2:37"], ["luther", "SZA", "2:57"],
          ["man at the garden", "", "3:53"], ["hey now", "Dody6", "3:37"], ["reincarnated", "", "4:35"],
          ["tv off", "Lefty Gunplay", "3:40"], ["dodger blue", "Wallie the Sensei, Siete7x", "2:11"],
          ["peekaboo", "AzChike", "2:35"], ["heart pt. 6", "", "4:52"],
          ["gnx", "Hitta J3, YoungThreat, Peysoh", "3:13"], ["gloria", "SZA", "4:47"],
        ],
      },
    },
    soty: {
      title: "WILDFLOWER", artist: "Billie Eilish",
      album: {
        title: "HIT ME HARD AND SOFT", artist: "Billie Eilish", cover: "wildflower",
        won: 5, note: "수록 앨범 · 싱글 발매 2025.03.04", wonLabel: "WILDFLOWER",
        release: "2024.05.17", label: "Darkroom / Interscope", length: "43:45",
        tracks: [
          ["SKINNY", "", "3:39"], ["LUNCH", "", "3:00"], ["CHIHIRO", "", "5:03"], ["BIRDS OF A FEATHER", "", "3:30"],
          ["WILDFLOWER", "", "4:21"], ["THE GREATEST", "", "4:53"], ["L'AMOUR DE MA VIE", "", "5:33"],
          ["THE DINER", "", "3:06"], ["BITTERSUITE", "", "4:58"], ["BLUE", "", "5:43"],
        ],
      },
    },
    bna: {
      title: "Olivia Dean", artist: "Olivia Dean",
      album: {
        title: "The Art of Loving", artist: "Olivia Dean", cover: "the-art-of-loving",
        note: "최우수 신인 수상 당시의 최신 정규 앨범",
        release: "2025.09.26", label: "Capitol / Polydor", length: "34:23",
        tracks: [
          ["The Art of Loving (Intro)", "", "0:40"], ["Nice to Each Other", "", "3:29"], ["Lady Lady", "", "3:29"],
          ["Close Up", "", "3:15"], ["So Easy (To Fall in Love)", "", "2:49"], ["Let Alone the One You Love", "", "3:06"],
          ["Man I Need", "", "3:04"], ["Something Inbetween", "", "2:32"], ["Loud", "", "3:04"],
          ["Baby Steps", "", "3:17"], ["A Couple Minutes", "", "3:32"], ["I've Seen It", "", "2:06"],
        ],
      },
    },
  },
];

/* 제69회 (2027) 본상 후보 */
const NOMINEES = {
  edition: 69,
  aoty: [
    { title: "Lost Weekend", artist: "Phoebe Bridgers" },
    { title: "The Art of Loving", artist: "Olivia Dean" },
    { title: "Dandelion", artist: "Ella Langley" },
    { title: "The Romantic", artist: "Bruno Mars" },
    { title: "THIS MUSIC MAY CONTAIN HOPE.", artist: "RAYE" },
    { title: "you seem pretty sad for a girl so in love", artist: "Olivia Rodrigo" },
    { title: "LUX (Complete Works)", artist: "ROSALÍA" },
    { title: "The Life of a Showgirl", artist: "Taylor Swift" },
  ],
  roty: [
    { title: "Man I Need", artist: "Olivia Dean" },
    { title: "Choosin' Texas", artist: "Ella Langley" },
    { title: "I Just Might", artist: "Bruno Mars" },
    { title: "WHERE IS MY HUSBAND!", artist: "RAYE" },
    { title: "the cure", artist: "Olivia Rodrigo" },
    { title: "Berghain", artist: "ROSALÍA, Björk, Yves Tumor" },
    { title: "The Fate of Ophelia", artist: "Taylor Swift" },
    { title: "Dracula", artist: "Tame Impala with JENNIE" },
  ],
  soty: [
    { title: "Berghain", artist: "ROSALÍA, Björk, Yves Tumor" },
    { title: "Choosin' Texas", artist: "Ella Langley" },
    { title: "the cure", artist: "Olivia Rodrigo" },
    { title: "hate that i made you love me", artist: "Ariana Grande" },
    { title: "I Knew It, I Knew You", artist: "Taylor Swift" },
    { title: "Man I Need", artist: "Olivia Dean" },
    { title: "Risk It All", artist: "Bruno Mars" },
    { title: "WHERE IS MY HUSBAND!", artist: "RAYE" },
  ],
  bna: [
    { title: "Angine de Poitrine", artist: "" },
    { title: "Geese", artist: "" },
    { title: "Ella Langley", artist: "" },
    { title: "Slayyyter", artist: "" },
    { title: "SIENNA SPIRO", artist: "" },
    { title: "Don Toliver", artist: "" },
    { title: "Remi Wolf", artist: "" },
    { title: "The Womack Sisters", artist: "" },
  ],
};

/* 시상식 일정 (ROAD TO 69TH) */
const ROAD = [
  { label: "후보 발표", date: "2026.11.16", start: "2026-11-16", end: "2026-11-16" },
  { label: "최종 투표", date: "2026.12.10 – 2027.01.07", start: "2026-12-10", end: "2027-01-07" },
  { label: "시상식", date: "2027.02.07 (현지)", start: "2027-02-07", end: "2027-02-07" },
];
