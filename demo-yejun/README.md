# demo-yejun/ — with예준 (PLAVE 예준 테마 · 토익스피킹 IH 목표)

친구에게 보여주기 위해 만든 **예준 테마** 버전입니다. 같은 저장소의 앞선 테마 버전과 같은 화면 구조를 쓰되, 학습 내용을 **영어 · 토익스피킹(IH 목표)** 으로 새로 채우고 블루 테마로 입힌 사본이며, 이 폴더 하나로 독립 동작합니다(2026-11-29).

- 주소: https://lokid8191-svg.github.io/nihongo-study/demo-yejun/
- PWA: 이 폴더 전용 `manifest.json`(`with예준`, 시작·범위 `./`, standalone, theme `#2563EB` · background `#FFFFFF`)을 씁니다. 루트 앱의 manifest·서비스 워커는 등록하지 않습니다. 아이콘을 새로 올리면 `manifest.json`의 `icons`와 `index.html`의 `?v=` 값을 함께 올려 주세요(지금은 아이콘 `?v=2`).
- 저장 키는 `demo-yejun-*`로 완전히 분리했습니다: `demo-yejun-english-v1`(상태), `demo-yejun-bag-v1`(예준 대사 셔플백), `demo-yejun-wo-bag-v1`(운동 셔플백), `demo-yejun-fridge_seed_version`, `demo-yejun-diet_seed_version`, `demo-yejun-weight_seed_version`, `demo-yejun-sync_bundle_imported_at`. 개인 학습 기록은 0건에서 시작합니다.
- 데이터: 이 폴더의 `english-curriculum.json`(단어 360 · 스피킹 패턴 48 · 실전 문제 96) · `seed-weight.json` · `demo-diet.json` · `demo-fridge.json`을 읽습니다(루트의 개인 기록 파일은 참조하지 않습니다).
  - 로드맵은 **IM1~2 → IM3 → IH** 3단계(단계마다 8일 · 하루 단어 15개 · 패턴 2개 · 실전 문제 10개)입니다.
  - 체중: `seed-weight.json`은 빈 템플릿(version 4 · 기록 0건)입니다. 키·시작 체중·목표 체중은 앱의 **목표 수정** 시트에서 직접 정하고, 정하기 전에는 '—'로 표시됩니다.
  - 식단: `demo-diet.json`은 빈 템플릿(version 2 · 기록 0건)이고 **섭취 목표**는 앱 기본값(1,250 kcal)을 씁니다.
  - 냉장고: `demo-fridge.json`은 빈 목록(version 2 · 0개)이고, 재료는 냉장고 탭에서 직접 넣습니다.
  - 세 파일 모두 `seedDisabled: true` 빈 템플릿이라, 새로 여는 기기는 샘플 기록 없이 0건에서 시작합니다.
- 기능: 홈·루틴·공부·복습·냉장고 5탭, 상단 날짜 이동 바, 운동 추천 32개 셔플백, 당류(g) 표기, 체중·섭취 목표 직접 수정, 식단 탭 맨 아래 `지금 냉장고로 뭐 먹지?` 맞춤 메뉴.
- 공부 탭: 오늘의 학습 · 발음(연음·강세 규칙 + Part 1~5 템플릿 + 연음 퀴즈) · 단어 · 표현(패턴 / 실전 표현 / 실전 퀴즈).
- 스터디 메이트: **예준**(PLAVE) · 상황별 대사 13개 풀 **117문장**(짧은 영어 문장 + 한국어 뜻). 셔플백이라 한 바퀴를 다 보기 전에는 같은 대사가 다시 나오지 않습니다.
- 이미지: `assets/yejun-1~21.jpg` — 예준 사진 21장(2026-11-29 세온 님 제공, 중복 제외 확인). 스터디 메이트 카드가 열 때마다(시작 위치는 무작위)·`다른 한마디`를 누를 때마다 다음 사진으로 바뀌며, 21장을 한 바퀴 돌기 전에는 같은 사진이 다시 나오지 않습니다.
- 아이콘·로고: 세온 님이 보낸 캐릭터 일러스트를 정사각 크롭·리사이즈해 `assets/icon-192.png`(192) · `assets/icon-512.png`(512) · `assets/apple-touch-icon.png`(180) · 헤더 로고 `assets/logo-yejun.png`로 씁니다. 사진·아이콘을 바꾸면 `index.html`의 `?v=` 값을 올려 주세요.
- 색: 블루(`#2563EB` / `#1D4ED8` / `#EFF6FF`, 보더 `#BFDBFE`, 배경 `#F3F4F6`). 정답 표시·섭취목표 3색 게이지(정상 초록·부족 주황·초과 빨강)·체중 감량 그래프의 의미색은 초록/빨강 그대로 남겼습니다.
- 음성: `en-US` 영어 음성으로 재생하고 남성 음성을 우선 선택합니다(없으면 기본 en-US 음성, pitch 0.9).

관리: `demo-yejun/index.html`을 직접 수정합니다(다시 만들지 않습니다).
