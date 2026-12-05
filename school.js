/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   지도는 송도캠퍼스 OSM(관계 19249532). start 는 정문 안쪽 광장, yaw 는 1호관(대학본부)을 보는 쪽(0 = 남쪽, +는 동쪽으로 돈다). */
window.SCHOOL = {
 "id": "inu",
 "short": [
  "인천대",
  "INU"
 ],
 "full": [
  "인천대학교",
  "Incheon National University"
 ],
 "campus": [
  "송도캠퍼스",
  "Songdo campus"
 ],
 "start": [
  205,
  -288
 ],
 "yaw": -0.12,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "캠퍼스 산책러",
   "Campus Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "연못 벤치 단골",
   "Pond Bench Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "연구실 야행성",
   "Lab Night Owl"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "인천대 전설",
   "INU Legend"
  ]
 ],
 "quests": [
  {
   "id": "front",
   "t": [
    "정문 앞 세 동(대학본부, 홍보관, 교수회관) 둘러보기",
    "Tour the three buildings by the main gate"
   ],
   "rx": "대학본부|홍보관|교수회관",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "lib",
   "t": [
    "학산도서관 찾아가기",
    "Visit Haksan Library"
   ],
   "kind": "library",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "biz",
   "t": [
    "14호관 세 날개 모두 들르기",
    "Visit all three wings of Bldg 14"
   ],
   "rx": "글로벌정경대학|동북아경제통상대학|물류대학원",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "eng",
   "t": [
    "남쪽 공대 라인 네 곳(정보기술, 공과, 도시과학, 생명과학)",
    "Southern engineering row: four colleges"
   ],
   "rx": "정보기술대학|공과대학|도시과학대학|생명과학대학",
   "goal": 4,
   "xp": 110
  },
  {
   "id": "lab",
   "t": [
    "공동실험실습관 두 곳 둘러보기",
    "Visit both shared lab buildings"
   ],
   "kind": "lab",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "food",
   "t": [
    "복지회관과 간식 가게 찾기",
    "Find the Welfare Hall and a snack stand"
   ],
   "kind": "food",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "club",
   "t": [
    "학생회관, 체육관, 공연장 들르기",
    "Drop by the Students' Hall, gym and concert hall"
   ],
   "kind": "club",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "dorm",
   "t": [
    "기숙사와 게스트하우스 세 곳 둘러보기",
    "Tour three dorms"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "qengr",
   "t": [
    "공학 계열 건물 3곳",
    "3 engineering buildings"
   ],
   "rx": "공학|공대|IT|정보|전자|기계|컴퓨터",
   "goal": 3,
   "xp": 75
  }
 ],
 "testBuilding": "학산도서관"
};
document.documentElement.style.setProperty("--c1", "#003b71");
document.documentElement.style.setProperty("--c2", "#00a3e0");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#003d7c",
  "accent": "#ffc72c"
 },
 "mascot": {
  "kind": "lion",
  "body": "#f2c15a",
  "accent": "#ff7a1a",
  "name": [
   "횃불이",
   "Hwaetbuli"
  ],
  "about": [
   "인천대 횃불이는 불꽃 갈기를 가진 새내기 사자예요. 열정이 넘치지만 잠이 많고 노는 걸 좋아해요.",
   "Hwaetbuli is INU's freshman lion with a mane of flames, full of passion but fond of naps and fun."
  ],
  "lines": [
   [
    "하암... 1교시는 너무해요.",
    "Yawn... first period is too early."
   ]
  ],
  "source": "https://www.inu.ac.kr/inu/731/subview.do",
  "emoji": "🦁"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [186, -313], "name": ["인천대학교 정문", "INU Main Gate"], "plate": ["인천대학교", "INCHEON NATIONAL UNIVERSITY"], "about": ["송도캠퍼스 아카데미로 쪽 입구에는 큰 문 대신 양쪽에 파란 미닫이 철문이 있고, 끝에 'INU 인천대학교' 둥근 교표 판이 달려 있어요.", "On the Academy-ro side of Songdo campus there is no big frame, just blue sliding steel gates on both sides ending in a round INU emblem panel."], "w": 14, "parts": [{"t": "box", "s": [7, 1.6, 0.15], "p": [11, 0.8, 0], "c": "#2a5ea8", "m": 1}, {"t": "box", "s": [0.12, 1.6, 0.2], "p": [8, 0.8, 0], "c": "#1d4a8a", "m": 1, "rep": [6, 1.2, 0, 0]}, {"t": "cyl", "s": [1.1, 1.1, 0.3, 24], "p": [7, 1.6, 0], "c": "#ffffff", "r": [90, 0, 0], "m": 1}, {"t": "plate", "s": [1.7, 0.55], "p": [7, 1.6, 0.17], "text": ["INU 인천대학교", "INU"], "bg": "#ffffff", "fg": "#1d4f9c", "m": 1}, {"t": "ball", "s": [1.4, 1], "p": [0, 0.84, 4], "c": "#3d6b3f", "k": [1.3, 0.7, 1]}, {"t": "ball", "s": [1.2, 1], "p": [0, 0.72, 8], "c": "#3d6b3f", "k": [1.3, 0.7, 1]}]},
 {"id": "tower", "kind": "clocktower", "at": [288, -104], "name": ["전망타워", "Observation Tower"], "about": ["송도 바다와 도심이 한눈에 보이는 전망타워.", "The observation tower with views of the Songdo waterfront and skyline."], "faces": false, "h": 26, "r": 3, "cap": "flat", "color": "#cfd8e3"},
 {"id": "mascot", "kind": "animal", "at": [215, -235]}
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ loop: "east", name: ["교내 순환 셔틀", "Campus loop shuttle"], stops: [
    ["nat", "자연과학대학", "College of Natural Sciences", "자연과학대학", null, 3.5],
    ["lib", "학산도서관", "Haksan Library", "학산도서관", null, 3.5],
    ["it", "정보기술대학", "College of IT", "정보기술대학", null, 3.5],
    ["eng", "공과대학", "College of Engineering", "공과대학", null, 3.5],
    ["urban", "도시과학대학", "College of Urban Science", "도시과학대학", null, 3.5],
    ["bio", "바이오컴플렉스", "Bio Complex", "바이오컴플렉스", null, 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["짜장면", "Jajangmyeon", "🍜", 1.16, 120], ["쫄면", "Chewy spicy noodles", "🌶️", 1.18, 100]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 2009년 송도로 옮겨 한꺼번에 지은 새 캠퍼스(재질 서술 자료는 적어 추정). 붉은 벽돌 옛 건물이 없고 흰색, 회색 판넬과 유리 건물이라 벽돌을 빼고 화강석과 유리 위주로 둠 로드뷰(2026-12-04): 공과대학 B동은 분홍 기 도는 화강석판 6층 동과 통유리 날개, 송도 신캠퍼스답게 새 건물.
window.SCHOOL.facades = { mix: {stone:.45, glass:.35, ribbon:.15, brick:.05}, names: [["대학본부", "stone"], ["학산도서관", "glass"], ["컨벤션센터|스포츠센터|바이오컴플렉스|정보기술대학", "glass"], ["기숙사|게스트하우스", "dorm"], ["공중보행로", "glass"]], tint: {stone:"#e6d6cc"} };
