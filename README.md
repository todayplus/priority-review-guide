# 우선심사 신청 길라잡이 웹앱 (2026.11.1 기준)

지식재산처 발행 「누구나 따라하는 우선심사 신청 길라잡이」(2026. 11. 1. 기준) 내용을 담은
반응형 PWA 웹앱입니다. GitHub Pages에 그대로 올려 사용할 수 있습니다.

## GitHub Pages 배포 방법

1. GitHub에 새 저장소(Repository)를 만듭니다. (예: `priority-review-guide`)
2. 이 폴더의 **모든 파일과 폴더 구조 그대로**를 업로드합니다.
   - 웹에서 올리기: 저장소 → **Add file → Upload files** → `index.html`, `manifest.json`,
     `sw.js`, `README.md`, `icons/` 폴더 전체를 드래그 → **Commit changes**
   - 또는 명령어:
     ```bash
     git init
     git add .
     git commit -m "우선심사 신청 길라잡이 웹앱 최초 배포"
     git branch -M main
     git remote add origin https://github.com/<아이디>/<저장소명>.git
     git push -u origin main
     ```
3. 저장소 → **Settings → Pages** → *Build and deployment* →
   **Source: Deploy from a branch**, **Branch: main / (root)** 선택 → **Save**
4. 1~2분 후 `https://<아이디>.github.io/<저장소명>/` 로 접속합니다.
   - 첫 접속 후 "앱 설치" 버튼(또는 모바일 브라우저 메뉴 → *홈 화면에 추가 / 앱 설치*)으로
     홈 화면에 앱처럼 추가할 수 있습니다.
   - 서비스 워커가 첫 방문 이후 **오프라인에서도 동작**합니다.
   - GitHub Pages는 HTTPS를 기본 제공하므로 PWA 설치·오프라인 기능이 정상 동작합니다.

## 파일 구성

| 파일 | 설명 |
|------|------|
| `index.html` | 앱 본체 (콘텐츠·스타일·스크립트 전부 포함) |
| `manifest.json` | PWA 설치 정보 (아이콘·이름·시작 URL) |
| `sw.js` | 서비스 워커 (오프라인 캐시) |
| `icons/` | 앱 아이콘 (192 / 512 / 마스커블 / 파비콘) |
| `chrome-extension/` | 크롬·웨일 확장 프로그램 소스 (아래 '브라우저 확장 프로그램' 참고) |
| `tools/build-extension.py` | 확장 프로그램 zip 3종 만들기 |

## 주요 기능

- 반응형 레이아웃 (데스크톱 사이드바 / 모바일 하단 탭·드로어)
- 테마 3종 (흰색·아이보리·검은색) + 글자 크기 조절 — 선택 저장
- 전체 검색, FAQ 91건 카테고리 필터·아코디언
- 신청 전 체크리스트 (체크 상태 저장)
- 심사 착수 기한 계산기
- PWA: 홈 화면 설치, 오프라인 사용, iOS 홈 화면 추가 안내
- 이 앱 공유(Web Share API), 인쇄/PDF 저장

## 브라우저 확장 프로그램 (크롬·웨일, 2026-12-01)

배포된 사이트(`https://todayplus.github.io/priority-review-guide/`)를 브라우저 옆에 띄우는 확장 프로그램(Manifest V3).
내용을 확장 안에 담지 않고 배포 사이트를 그대로 보여 주므로, 사이트를 고치면 확장에도 바로 반영된다.

`python3 tools/build-extension.py` → `dist/`에 zip 3개가 생긴다.
홈페이지(https://todayplus.github.io/)에서 내려받는 zip은 `python3 tools/build-extension.py downloads`로 만들어 `downloads/`에 커밋한다(`dist/`는 git에서 제외됨). 빌드하면 버전 이름 zip과 함께 버전 번호 없는 고정 이름 zip(`priority-review-guide-chrome-extension.zip` 등)도 생기고, 홈페이지는 고정 이름으로 연결되어 버전을 올려도 링크가 끊기지 않는다.

| 패키지 | 여는 곳 | 비고 |
|---|---|---|
| `priority-review-guide-chrome-extension` | 크롬·엣지 툴바 아이콘 → 사이드 패널 | `side_panel` + `sidePanel` 권한 |
| `priority-review-guide-whale-extension` (권장) | 웨일 주소창 옆 확장앱 목록 아이콘 → 팝업(780×580) | |
| `priority-review-guide-whale-sidebar-extension` | 웨일 사이드바 아이콘 → 사이드바 | 툴바 아이콘·단축키 없음 |

웨일은 `sidebar_action`과 툴바 버튼(`action`)을 한 확장에 함께 쓸 수 없어(“Only one of 'browser_action', 'page_action', and 'app' can be specified”)
웨일용을 툴바형·사이드바형으로 나눴다. 웨일 패키지 두 개를 함께 설치하면 오른쪽 클릭 메뉴·주소창 키워드가 겹치므로 하나만 설치한다.

- 열기: 툴바 아이콘 또는 **Alt+Shift+P**
- 웹페이지에서 글자를 선택하고 마우스 오른쪽 → **우선심사 길라잡이에서 "…" 검색** → 패널(팝업)을 열고 문서 검색
- 주소창에 **`prg` + 스페이스 + 검색어**(예: `prg 대비표`) → 사이트를 탭으로 열고 검색
- 검색어는 `chrome-extension/bridge.js`(이 사이트 주소에서만 실행되는 콘텐츠 스크립트)가 `?q=` 또는 패널 메시지로 받아
  사이트의 검색 버튼(`#searchBtn`)으로 검색 창을 열고 `#searchInput`에 넣는다 — 사이트 코드는 건드리지 않는다.
  사이트의 검색 창 구조(`#searchBtn`·`#searchWrap`·`#searchInput`)를 바꾸면 `bridge.js`도 함께 고친다.
- 권한: `sidePanel`(크롬용만), `contextMenus`, `storage`(검색어를 패널로 넘기는 임시 저장), 이 사이트 주소에서의 콘텐츠 스크립트

**설치(개인 PC)** — zip을 풀고, 크롬은 `chrome://extensions`, 웨일은 `whale://extensions`에서 **개발자 모드**를 켠 뒤
**압축해제된 확장 프로그램을 로드합니다**(웨일: 압축해제된 확장 앱 설치) → 푼 폴더 선택. 푼 폴더는 지우지 않는다.

**고칠 때** — `chrome-extension/`을 고친 뒤 `manifest.json`의 `version`을 올리고 zip을 다시 만든다.
사이트 주소가 바뀌면 `background.js`·`panel.js`의 `SITE`와 `manifest.json`의 `content_scripts.matches`를 함께 바꾼다.

참고: `sw.js`는 같은 도메인(todayplus.github.io)의 다른 웹앱 캐시를 지우지 않도록 `prg-guide-` 접두어 캐시만 정리한다.

## 안내

본 웹앱은 지식재산처 발행 자료(참고용 길라잡이)를 재구성한 것으로,
자세한 사항은 우선심사 고시와 관련 공고(www.moip.go.kr)를 확인하시기 바랍니다.

## 고시·공고 변경 알림 (GitHub Actions) 사용법

앱은 방문 시 `version.json`을 읽어 헤더에 버전 배지를 표시하고, 이전 방문 때와
버전이 바뀌었으면 홈 화면에 "새 버전 안내" 배너를 띄웁니다.

`version.json`은 저장소의 `.github/workflows/update-version.yml`이 자동 갱신합니다.

1. 저장소 **Settings → Actions → General → Workflow permissions**에서
   *"Read and write permissions"*를 허용해 두세요 (기본값이 허용인 경우 그대로 사용).
2. 워크플로우는 **매주 월요일**(한국시간 12시)에 지식재산처 고시공고 목록 페이지를
   가져와 정규화 해시를 비교하고, 내용이 바뀌었으면 `version.json`의
   확인일·안내 문구를 갱신해 자동 커밋합니다 → GitHub Pages가 재배포됩니다.
3. 페이지 주소가 바뀌면 워크플로우 안의 `MOIP_URL` 값을 수정하세요.
   Actions 탭의 *"고시·공고 변경 확인"*에서 **Run workflow**로 수동 실행할 수도 있습니다.
4. 실제 내용 반영(판본 번호 올리기)은 사람이 확인합니다: 고시공고 원문을 읽고
   `version.json`의 `version`(예: `2026.11.1` → `2027.1.1`)과 본문을 업데이트하면
   방문자에게 갱신 배너가 표시됩니다.

> 참고: 지식재산처 누리집은 RSS를 제공하지 않아(2026. 11. 기준 확인) 목록 페이지
> 해시 비교 방식을 사용합니다. 페이지 구조가 바뀌면 감지가 조용히 실패할 수 있으니
> 가끔 Actions 실행 기록을 확인하세요.
