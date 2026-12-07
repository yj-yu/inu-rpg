# 콘텐츠 출처

`content/facts.json`은 공개 자료로 확인한 사실만 쓴다. 역할별 장면은 지어낸 이야기다. 실존 인물 이름은 쓰지 않는다.

| 내용 | 출처 |
| --- | --- |
| 위치, 1979 개교(인천공과대학), 1994 시립, 2009 송도 이전, 2013 국립대학법인 | 위키백과 「Incheon National University」, 학교 영문 연혁 https://inu.ac.kr/inuengl/14109/subview |
| 건물 이름과 번호(1~41호관), 학산지, 해안전망공원(낙조광장), 길 | OpenStreetMap(관계 19249532 인천대학교 송도캠퍼스), © OpenStreetMap contributors (ODbL) |
| 영어 건물 이름 | OSM name:en, 없거나 틀린 것은 tools/site.json overrides 에서 고침 |
| 1979년 12월 인천대학 개명, 1988년 종합대학교, 2007년 4월 송도 착공, 2009년 7월 준공, 2010년 인천전문대학 통합, 2015년 제물포 학부 종료와 송도 집결, 학산도서관 | 한국어 위키백과 「인천대학교」 https://ko.wikipedia.org/wiki/인천대학교 , 영어 위키백과 https://en.wikipedia.org/wiki/Incheon_National_University |
| 마스코트 횃불이(Hwaetbuli), 슬로건 INspiring U | 학교 공식 영문 누리집 https://inu.ac.kr/inuengl/14139/subview , https://inu.ac.kr/inuengl/14137/subview |
| 인천대입구역 2009년 6월 1일 개통, 학교로 이어지는 출구 | 영어 위키백과 https://en.wikipedia.org/wiki/Incheon_National_University_station |

## 학교 상식 더한 출처 (2026-12-03, 두 번째)

| 내용 | 출처 |
| --- | --- |
| 휘장(횃불, Veritas와 Libertas 방패, 월계수), 상징 색 파랑과 주황, 단과대학 11개 | 학교 안내 책자 2023 https://german.inu.ac.kr/sites/inu/files/2023_prospectus_new.pdf |
| 2026년 대동제(5월 6~8일, 송도캠퍼스), 게임 속 이달의 행사 | https://www.inu.ac.kr/bbs/ui/642/423478/artclView |

## 이야기 길(tales.json)
- 이야기 길과 명물 찾기(campus-tales.js)는 위 facts.json 출처(건물 번호 1~41호관, 1979 개교와 이름 변화, 2007~2009 송도 공사, 2010 통합, 2015 송도 집결, 휘장, 상징 색, 인천대입구역, 학산지, 해안전망공원)와 lore.json 소재를 다시 엮었다.
- 대학본부 앞 횃불이 인형 챌린지 영상, 파란 학잠, 평지와 오션뷰를 학교 장점으로 꼽음: 경인일보 https://www.kyeongin.com/article/1763884

## 송도, 모두의 도시 (2026-12-04)
- 도시공학의 도시계획, 공간정보, 스마트도시 교육 소재와 28호관: 인천대 도시공학과 공식 소개(2026-07-21 수정) https://edukorean.inu.ac.kr/inu/816/subview.do
- 장소 이름은 기존 송도캠퍼스 OSM 건물 데이터와 대조했다. 안내도, 학생, 방문객, 앱 설계는 모두 게임 창작이며 실제 시설 조사, 접근성 평가 또는 학교 공식 서비스가 아니다.

## 다듬기 출처 (2026-12-04)

| 내용 | 출처 |
| --- | --- |
| 송도캠퍼스 넓이 458,504㎡, 새 건물 25개 동, 2009년 이전(개교 30주년), 2013년 5대 특성화 분야 | 대학저널 https://www.dhnews.co.kr/news/view/179512236565084 (2026-12-04 확인) |

`content/lore.json`에 새로 더한 near, talk 대사는 지어낸 분위기 문장이다. 확인된 사실은 facts.json에만 넣었다.

## 송도 물류 해커톤과 기숙사 높이 보정 (2026-12-07)
- 인천대학교 2027학년도 정시모집요강의 기숙사 안내: https://inu.ac.kr/bbs/inu/2767/394469/download (PDF 41쪽). 제1기숙사 9/9/13층, 제2기숙사 12/15층, 제3기숙사 12층으로 안내한다.
- 생활원 기숙사 생활 안내: https://www.inu.ac.kr/bbs/dorm/1520/365049/download (PDF 3쪽), 제2기숙사 A/B동 12/15층과 제3기숙사 A/B동 12층 호실 표를 대조. 한편 공식 시설현황 https://slog.inu.ac.kr/inu/644/subview.do 는 제3기숙사 간이 휴게실 2~14층으로 안내해 상충한다.
- 기존 OSM 다각형 하나에 각 기숙사 여러 동을 표현하고 있어 제2·3기숙사 11층을 확인 가능한 보수적 12층으로 보정했다(46.8m는 생성기 층고 공식에 따른 추정, 실측 아님). 제2기숙사 15층 날개 및 제3기숙사 상층은 동별 윤곽·자료 재확인 후 분리 모델링한다. 제1기숙사는 동별 층수 차이 때문에 현 상태 유지. OSM way 895812320, 1394978434, 기존 관계 19249532(ODbL), 원본 재조회 실패. 도로·고도·윤곽 그대로. 사진/텍스처 추가 없음. PDF 화면 확인 실패, 공개 텍스트 표만 확인.
- 2026-06-05 공지된 물류SCM AI해커톤(6월 27일 12호관 발표 예정): https://edukorean.inu.ac.kr/slog/3842/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGc2xvZyUyRjE4MzMlMkY0MjUxNzclMkZhcnRjbFZpZXcuZG8lM0Y%3D
- 2026-10-16 제2회 물류AI해커톤 참가 안내(11월 13일 예정): https://slog.inu.ac.kr/slog/3842/subview.do?enc=Zm5jdDF8QEB8JTJGYmJzJTJGc2xvZyUyRjE4MzMlMkY0MzE4ODIlMkZhcnRjbFZpZXcuZG8lM0Y%3D
- 위키백과 국립대학법인 및 송도캠퍼스, 물류대학원 확인: https://ko.wikipedia.org/wiki/인천대학교 . 나무위키 원문은 접근 실패. 역할과 NPC 대사는 창작, 실제 행사 장소·참여·결과 또는 실제 배송 최적화 프로그램을 재현한 것은 아니다. 기존 역할 엔진의 E 방문 진행, XP와 후속 장 재사용.
