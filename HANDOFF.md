# HANDOFF: 인천대 RPG

인천대학교(Incheon National University) 송도캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(1순위 추천)으로 만들었다. 지거국 9곳(kyungpook-rpg 등)과 같은 공용 엔진을 그대로 복사했다.

## 지금 상태 (2026-12-03)
- 공개 주소: https://yj-yu.github.io/inu-rpg/ (main push → `.github/workflows/pages.yml` 배포)
- **지도**: 송도캠퍼스 OSM 관계 19249532(`tools/site.json` campus_relation), 원점 126.6326E 37.3750N, bbox 126.6235~126.6420, 37.3680~37.3825. 건물 154(캠퍼스 안 49). 송도는 매립지라 고도 타일이 전부 0m(평지).
  - 건물 번호: OSM 이름 끝 "(07)" 같은 번호를 `ref_rx`, `ref_fmt`("{}호관")로 떼어 `d`에 둔다(build_campus.py에 새로 넣은 선택 설정, 없으면 KAIST식). 영어 화면은 "Bldg 7".
  - 이름, 영어 손질은 site.json `overrides`(정보대 → 정보기술대학 등).
- `school.js`: start [205,-288](정문 안쪽 광장), yaw -0.12(1호관 쪽), 인천대 퀘스트(정문 앞 세 동, 14호관 세 날개, 남쪽 공대 라인 등), testBuilding 학산도서관.
- `content/roles.json`: 명소 정문, 학산지, 대운동장(stadium), 정문 잔디밭(grassland), 낙조광장(해안전망공원). 역할 네 개의 길은 실제 건물 이름.
- `content/facts.json`: 1979 개교, 1994 시립, 2009 송도 이전, 2013 국립대학법인, 건물 번호, 바닷가. 출처 `docs/CONTENT.md`.
- **GTA식 놀이는 KAIST RPG 판**(시립대 UOS-rpg 59a6cd9 이식본을 그대로 복사): player.js(사람 모델, 점프), combat.js, vehicles.js, wanted.js, shuttle-job.js, campus-olev-model.js, fleet-*.js, ui.js, ui.css. 경북대 공용 gta.js는 뺐다.
  - 학교 이름은 `window.SCHOOL`에서 읽게 바꿨다(셔틀 이름, 버스 글씨, 노선도 제목, 저장 키). 다른 학교로 옮길 때도 이 파일들은 그대로 쓰고 아래 두 파일만 새로 만든다.
  - `inu-gta.js`: 지도 고리(K.roadAt, K.walkHeightAt, 물 없음), 셔틀 정류장(건물 이름), 멀티 서버가 없을 때 K.net 빈 함수.
  - `inu-traffic.js`: 차 고리(`python3 tools/traffic_loops.py residential,unclassified,service,tertiary,secondary`로 찾음). `types`에 tertiary, secondary를 넣어 vehicles.js가 큰길도 차도로 쓰게 했다(송도는 캠퍼스 둘레가 큰길). 보행자 자리 `CampusPeople`.
- 검사: `node tests/run.js tests/boot.js /tmp/out`, `node tests/run.js tests/gta.js /tmp/out`(차 타기, 운전).

## 다음 할 일
- 층수: OSM에 층 정보가 거의 없어 기본값(4~6층)이다. 공개 자료로 확인되면 site.json overrides에 fl을 넣는다.
- 정문 조형물, 1호관 같은 랜드마크 모델(시립대 landmarks.js처럼), 학식(food.js), 함께 걷기(net.js + server/)는 아직 없다.
- 학교 특색 놀이: 송도 신도시 스카이라인, 바닷가 노을.

## 상징물과 로딩 화면
- `mascot.js`: `SCHOOL.mascot`(kind, name, about, 색, cast)을 읽어 상징물을 낮은 폴리곤 도형으로 만들어 캠퍼스에 풀어 놓는다(캐릭터마다 InstancedMesh 하나). 다가가면 인사하고 처음 만날 때 경험치, 모두 만나면 보너스.
- `loading.js`: 학교 색(`SCHOOL.colors`), 이름, 상징물 3D 미리 보기, `content/facts.json` 상식과 꿀팁. API `window.KaistLoading`.
- 학교별 값은 `school.js` 끝의 `school-mascot` 블록. kind 목록은 mascot.js 머리말. 공식 마스코트가 없는 학교는 이름에 "(게임 창작)"을 붙인다.

## 생활 기능

| 파일 | 학교마다? | 내용 |
| --- | --- | --- |
| `campus-audio.js`, `campus-food.js`, `campus-critters.js`, `campus-daily.js`, `campus-photo.js`, `campus-lamps.js` | 같음 | 생활 기능. 파일 없는 Web Audio 소리(🔊), 식당 카드의 학식 버프(K.speedMul, 체력 회복, 하루 세 끼), 고양이와 비둘기(InstancedMesh, E로 쓰다듬기), 오늘의 도전 3개(🎯, K.clock.day마다), 사진(P, 사진첩 Shift+P, 📷), 큰길 가로등(InstancedMesh 2개, 밤에 발광). ui.js가 카드를 열 때 `K.emit("card", {B, res, row})`를 내서 카드에 단추를 단다. 저장 키는 `SCHOOL.id + ".food"` 처럼 학교별. 테스트 `tests/featurestest.js`, 다른 저장소에는 `gen/add_features.py` |
| `campus-talk.js`, `campus-encounters.js` | 같음 | 걷는 사람(K.combat.pedestrians)에게 E로 말 걸기, 가끔 심부름 부탁(K.errand: 목적지 빛기둥, 남은 거리와 시간). 돌발 사건(K.encounters.spawn: 잃어버린 지갑, 버스킹, 소나기)이 몇 분마다, 자동 테스트에서는 꺼짐. 걷는 사람이 붙을 건물은 school-routes.js가 `window.CampusPeople`로 정한다(학교 파일에 있으면 그것). 테스트 `tests/talktest.js` |
| `campus-travel.js` | 같음 | 캠퍼스 여권과 여행. 허브(yj-yu/univ-rpg)의 passport.js(localStorage `univ.passport.v1`, 같은 출처라 모든 게임이 공유)를 불러 쓰고, 못 불러오면 같은 형식의 대체판. 시작 때 stamp(SCHOOL.id), 학교 XP를 Passport.xp로. 🧭 창은 허브 games.json의 캠퍼스를 가나다 순으로 보여 주고 Passport.travel로 이동(멀티 방에 있으면 ?room=&autojoin=1). ?from=으로 오면 환영과 첫 방문 30 XP. 멀티 이름과 여권 이름을 서로 채운다. SCHOOL.id는 games.json id와 같아야 한다. 테스트 `tests/traveltest.js` |
| `campus-chat.js`, `server/chat.js` | 같음 | 쉬운 온라인과 전체 채팅. 시작 2.5초 뒤 이 학교 광장 방(plaza)에 여권 이름으로 자동 접속(localStorage `univ.online`=off면 안 함, 자동 테스트에서도 안 함). 같은 서버 `/ws?chat=1`(Cloudflare ChatHub DO 하나, 로컬은 index.js)로 모든 캠퍼스 한 채널, 최근 80개 기록, 200자, 1.5초에 한 번. 탭: 전체, 우리 학교, 우리 방. T 키, 💬. 테스트 `node tests/chattest.js`, `node --test server/chat.test.js` |

- `campus-clock.js`: 게임 시계(K.clock: hour, day, night, setTime)와 아침 저녁 하늘빛. 키 `SCHOOL.id + ".worldclock.v1"`. HUD에 시각과 빠르기 단추. 오늘의 도전, 가로등이 이 시계를 읽는다.

## 휴대폰 성능과 살아 있는 사람(2026-12-03)
- `campus-perf.js`: 휴대폰이나 `?gfx=low`면 도는 차를 220m 안에서만 그린다(`K.trafficRange`, vehicles.js `displayTraffic`가 읽음). 차와 사람 수는 줄이지 않는다. 멀티플레이(campus-session.js)가 번호로 맞추므로 모든 기기에서 같아야 한다. 걷는 사람은 InstancedMesh라 그리기 호출이 거의 늘지 않는다. 노는 동안 3초마다 rAF로 fps를 재서 목표(휴대폰 30, 그 밖 45)보다 낮으면 해상도, 그림자, 차 범위 순으로 한 단계씩 내리고 넉넉하면 되돌린다. `?perf=off` 끄기, `?perf=full` 휴대폰도 처음 범위 그대로, 자동 테스트에서는 런타임 조절을 쉰다(`?perf=auto`로 강제). `K.perf.calls()`로 그리기 호출 수.
- `campus-mind.js`: 관악 RPG `npc-mind.js`를 학교 공용으로 줄여 옮긴 것. 걷는 사람(번호와 SCHOOL.id로 이름, 말투, 취미, 고민 고정)이 호감 4단계, 기분, 기억, 대화 기록을 갖는다. 날마다 학교 건물 이름으로 소문 3개(+레벨 5 이상이면 플레이어 소문). 카드 단추: 요즘 어때요, 들은 소문, 직접 말하기, ⚙️ AI 대화 설정. campus-talk.js의 `K.emit("talk", {offer, person})`에 붙는다(부탁 카드는 그대로).
- Claude 대화는 선택: 플레이어가 자기 API 키를 넣는다(localStorage `campus.claudeKey`, 같은 github.io라 다른 학교 판과 공유, 관악판 `gwanak.claudeKey`도 읽음). SDK `vendor/anthropic-sdk.js`(관악판과 같은 번들)는 키가 있을 때 처음 말할 때만 받는다. 기본 모델 claude-opus-5-5, effort low, JSON 스키마 출력, Opus는 `fallbacks:"default"`. 키가 없거나 실패하면 미리 쓴 대답. 저장소 어디에도 키를 넣지 않는다.
- 테스트 `tests/mindtest.js`.

## 캠퍼스 랜드마크
- `campus-landmarks.js` + `SCHOOL.landmarks`: 정문, 시계탑, 석탑, 조형물 등 대표 랜드마크를 실제 OSM 자리에. 자세한 것은 `docs/LANDMARKS.md`.
