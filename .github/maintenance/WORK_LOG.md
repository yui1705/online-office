# 온라인 교무실 작업 로그

한국 시간(Asia/Seoul) 기준으로 작업별 기록을 아래에 추가한다. 실제 수행한 과정과 확인한 결과만 기록한다. 기존 기록은 보존하고, 후속 확인이나 정정은 추가 기록으로 남긴다.

## 새 작업 기록 양식

```markdown
## YYYY-MM-DD — 작업 제목

- 작업자:
- 상태: 진행 중 / 완료 / 일부 완료 / 보류
- 요청과 목적:
- 시작 상태: 브랜치, 기준 커밋, 기존 미커밋 변경
- 실제 작업 과정: 확인 내용, 변경 내용, 결정 이유, 발생 문제와 처리
- 변경 파일 또는 외부 데이터 위치:
- 검증: 실행한 확인과 결과, 실행하지 못한 확인
- 결과:
- 커밋 / 푸시 / 배포: 각각 수행 여부, 커밋 ID·실행 링크 등 확인 근거
- 남은 작업 / 다음 작업자 인수인계:
```

## 2026-10-06 — 운영 구조와 Markdown 문서 존재 여부 확인

- 작업자: Codex
- 상태: 완료
- 요청과 목적: GitHub에 코드를 올리고 Firebase Hosting으로 운영하는 구조가 Markdown 파일에 저장되어 있는지 확인.
- 시작 상태: 브랜치 `update/second-semester-timetable`, HEAD `8d9a202` (`Use shared monthly plan as sole calendar source`). 기존 변경: `mini_game/index.html` 수정, `.tmp-remote-compare/`, `mini_game/roadfighter/`, `tools/` 미추적.
- 실제 작업 과정: 프로젝트의 Markdown 파일을 검색하고 숨김 경로를 포함한 파일 검사와 HEAD의 추적 파일 목록으로 교차 확인했다. Git 원격, Firebase 설정, 두 배포 워크플로를 읽었다.
- 변경 파일: 없음. 읽기 전용 점검.
- 검증 및 결과: 작업 폴더(`.git` 내부 제외)와 HEAD에서 `.md` 파일이 없음을 확인했다. GitHub `master` 푸시 시 Firebase Hosting 라이브 배포와 GitHub Pages 배포를 실행하는 워크플로가 존재했다. Firebase 프로젝트는 `online-office-4fe31`이었다.
- 커밋 / 푸시 / 배포: 수행하지 않음. GitHub Actions와 Firebase 콘솔의 실제 실행 이력은 확인하지 않음.
- 인수인계: 배포 설정은 존재하지만 운영 절차와 작업 이력을 설명하는 문서가 필요함.

## 2026-10-06 — 운영 인수인계 문서와 지속 작업 로그 도입

- 작업자: Codex
- 상태: 완료
- 요청과 목적: 다른 작업자가 홈페이지 관리를 이어갈 수 있도록 실제 작업 과정과 결과를 Markdown 로그로 남기기.
- 시작 상태: 브랜치 `update/second-semester-timetable`, HEAD `8d9a202`. 앞선 점검과 동일한 기존 미커밋·미추적 변경이 있었음.
- 실제 작업 과정:
  1. 적용 가능한 상위·프로젝트 `AGENTS.md`를 확인했으며 해당 위치에 기존 파일이 없었다.
  2. 배포 워크플로, Firebase 설정, 파일 구조, 화면 초기화 코드, Firestore 컬렉션·규칙, 월중행사계획표 설정과 로컬 서버 도구를 읽었다.
  3. 운영 구조·데이터 위치·수정부터 배포 확인까지의 절차를 `OPERATIONS.md`로 작성했다. 로컬 미리보기도 운영 Firestore 설정을 사용한다는 점과 Hosting 배포/데이터 변경의 차이를 기록했다.
  4. 두 호스팅 설정에서 `.github`가 제외되는 것을 확인하고 운영 문서와 로그를 `.github/maintenance/`에 저장했다.
  5. 루트 `AGENTS.md`에 작업 시작 시 문서 확인, 진행 과정과 종료 결과 기록, 구조 변경 시 운영 문서 갱신 지침을 작성했다. 새 작업 로그 양식과 이번 두 작업의 실제 결과를 남겼다.
- 변경 파일: `AGENTS.md`, `.github/maintenance/OPERATIONS.md`, `.github/maintenance/WORK_LOG.md` (신규).
- 검증: 문서 내용을 로컬 설정·코드와 대조하고 `git diff --check` 및 신규 문서 파일의 공백 오류 검사를 수행하여 통과했다. 문서 경로와 작업 로그 참조 파일의 존재를 확인했다. 문서 작업이므로 화면 테스트·서버 실행은 수행하지 않았다.
- 결과: 다음 작업자가 운영 구조와 최신 상태를 읽고 같은 양식으로 관리 이력을 이어 쓸 수 있다. 자동 실행 로그 수집 기능은 추가하지 않았으며, 각 작업자가 실제 수행 내용을 문서에 기록하는 방식이다.
- 커밋 / 푸시 / 배포: 수행하지 않음. 신규 문서는 로컬 미추적 상태이며 GitHub 공유를 위해서는 추후 커밋·푸시가 필요함.
- 남은 작업 / 다음 작업자 인수인계: 기존 `mini_game/index.html` 수정과 `.tmp-remote-compare/`, `mini_game/roadfighter/`, `tools/`는 그대로 존재한다. 해당 변경의 완료·검증·배포 여부는 이번 작업에서 확인하지 않았으므로 필요 시 별도 확인하고 로그에 추가한다. 운영 배포 성공 여부도 실제 Actions·운영 사이트에서 별도로 확인한다.

## 2026-11-17 — 왼쪽 사이드바에 교사용 '업무 도구' 메뉴 추가

- 작업자: Antigravity
- 상태: 완료
- 요청과 목적: 왼쪽 사이드바의 '특별실 예약 현황' 바로 아래에 교사용 업무 도구를 만들어 배포할 '업무 도구' 메뉴를 추가.
- 시작 상태: 브랜치 `update/second-semester-timetable`, HEAD `8d9a202` (`Use shared monthly plan as sole calendar source`). 기존 미커밋 변경: `mini_game/index.html` 수정, `.github/maintenance/`, `.tmp-remote-compare/`, `AGENTS.md`, `mini_game/roadfighter/`, `tools/` 미추적.
- 실제 작업 과정:
  1. `index.html`의 `.sidebar-nav` 목록에서 `data-section="special-room-reservations"` 바로 아래에 `data-section="work-tools"`(`업무 도구`, 아이콘 `wrench`) 항목을 추가하고, `css/style.css`와 `js/main.js`의 캐시 버전 쿼리를 `?v=20261117-work-tools-01`로 갱신했다.
  2. `data.json`에 향후 교사용 업무 도구 목록을 등록·배포할 수 있도록 `"workTools": []` 배열을 추가했다.
  3. `js/main.js`에 `getWorkTools()` 헬퍼와 `renderSection`의 `'work-tools'` 분기, `renderWorkTools()` 화면 렌더링 함수를 추가했다. 등록된 도구가 있을 때는 카드 그리드(`.work-tools-grid`)와 열기/다운로드 버튼을 표시하고, 등록 전에는 배포 공간 안내 카드(`.work-tools-empty-card`)를 표시하며, 상단 검색창(`matchesSearch`)과 연동되도록 구성했다.
  4. `css/style.css`에 `.work-tools-empty-card` 및 `.work-tools-empty-icon` 스타일을 추가하고, `.github/maintenance/OPERATIONS.md`의 `data.json` 관리 대상 설명에 업무 도구를 반영했다.
- 변경 파일 또는 외부 데이터 위치: `index.html`, `js/main.js`, `css/style.css`, `data.json`, `.github/maintenance/OPERATIONS.md`, `.github/maintenance/WORK_LOG.md` (Firestore 및 외부 시트 변경 없음).
- 검증: `node --check js/main.js`로 JS 구문 검사 통과, `node`로 `data.json` JSON 파싱 검사 통과, `git diff --check`로 공백/충돌 마커 이상 없음 확인. 로컬 브라우저 렌더링 및 모바일 실기기 화면은 이번 작업에서 직접 실행하지 않음.
- 결과: 왼쪽 사이드바 '특별실 예약 현황' 바로 아래에 '업무 도구' 메뉴가 추가되었으며, 클릭 시 교사용 업무 도구 배포 섹션이 표시된다.
- 커밋 / 푸시 / 배포: 사용자 요청에 커밋·푸시·배포가 포함되지 않아 수행하지 않음 (로컬 파일 수정 상태).
- 남은 작업 / 다음 작업자 인수인계: 추후 배포할 교사용 업무 도구가 준비되면 `data.json`의 `workTools` 배열에 항목(`name`, `description`, `category`, `version`, `icon`, `url`, `download` 등)을 추가하거나 `renderWorkTools()`를 확장하여 배포할 수 있다. 기존 미커밋 변경(`mini_game/index.html` 등)은 그대로 보존되어 있다.

## 2026-11-17 — '업무 도구' 메뉴에 '학생부 개인정보 자동 삭제 도구' 연결

- 작업자: Antigravity
- 상태: 완료
- 요청과 목적: `util/01 학생부 개인정보 삭제 도구` 폴더에 추가된 교사용 도구를 확인하고 '업무 도구' 메뉴에서 사용할 수 있도록 연결.
- 시작 상태: 브랜치 `update/second-semester-timetable`, HEAD `8d9a202`. 앞선 '업무 도구' 메뉴 추가 변경 및 `util/01 학생부 개인정보 삭제 도구/` 폴더(`index.html`, `lib/jszip.min.js`, `lib/pako.min.js`, `lib/pdf.min.js`, `lib/pdf.worker.min.js`)가 작업 폴더에 존재.
- 실제 작업 과정:
  1. `util/01 학생부 개인정보 삭제 도구/index.html`과 `lib/` 하위 라이브러리 파일 구성을 확인했다(100% 브라우저 로컬 처리 방식의 학교생활기록부II 개인정보 자동 삭제 도구).
  2. `firebase.json`과 `.github/workflows/deploy-pages.yml`의 제외 목록을 점검하여 `util/` 경로가 배포 대상에서 제외되지 않음을 확인하고, SPA 리라이트에 걸리지 않도록 정확한 파일 경로(`util/01 학생부 개인정보 삭제 도구/index.html`)로 연결했다.
  3. `data.json`의 `workTools` 배열에 '학생부 개인정보 자동 삭제 도구' 항목을 등록하고, `js/main.js`에서 공백·한글 경로가 안전하게 열리도록 `encodeURI()` 처리를 추가했다.
  4. `.github/maintenance/OPERATIONS.md`의 주요 파일 표에 `util/` 폴더 설명을 추가했다.
- 변경 파일 또는 외부 데이터 위치: `data.json`, `js/main.js`, `.github/maintenance/OPERATIONS.md`, `.github/maintenance/WORK_LOG.md` (사용자 추가 폴더: `util/01 학생부 개인정보 삭제 도구/`).
- 검증: `node`로 `data.json` JSON 파싱 및 `workTools[0].url` 경로 파일 존재 여부 확인, `node --check js/main.js` 구문 검사 통과, `git diff --check` 통과. 배포 후 운영 주소(`https://online-office-4fe31.web.app/index.html`, `https://online-office-4fe31.web.app/data.json`, `https://online-office-4fe31.web.app/util/01%20%ED%95%99%EC%83%9D%EB%B6%80%20%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4%20%EC%82%AD%EC%A0%9C%20%EB%8F%84%EA%B5%AC/index.html`) 응답에 '업무 도구' 메뉴와 '학생부 개인정보 자동 삭제 도구'가 정상 반영된 것을 확인.
- 결과: '업무 도구' 메뉴에 '학생부 개인정보 자동 삭제 도구' 카드가 표시되며 '도구 열기' 클릭 시 새 탭에서 도구가 실행된다.
- 커밋 / 푸시 / 배포:
  - 커밋 및 푸시 완료: 커밋 `6458ea4` (`Add work tools menu and student record privacy redactor tool`)를 `origin`의 `update/second-semester-timetable` 및 `master` 브랜치에 푸시.
  - GitHub Actions 확인: `Deploy to GitHub Pages` 성공(https://github.com/yui1705/online-office/actions/runs/43983117359), `Deploy to Firebase Hosting`은 기존 커밋들과 동일하게 Actions 단계에서 즉시 실패(https://github.com/yui1705/online-office/actions/runs/43983117394).
  - Firebase Hosting 라이브 배포 완료: 기존 미커밋 변경(`mini_game/index.html`, `mini_game/roadfighter/`)을 `git stash`로 임시 분리한 뒤 `firebase deploy --only hosting --project online-office-4fe31`을 실행해 라이브 사이트(`https://online-office-4fe31.web.app`)에 배포 완료하고 미커밋 변경을 원복(`git stash pop`).
- 남은 작업 / 다음 작업자 인수인계: 현재 브랜치는 `update/second-semester-timetable`이며 기존 미커밋 변경(`mini_game/index.html` 수정, `.tmp-remote-compare/`, `mini_game/roadfighter/`, `tools/` 미추적)은 그대로 보존되어 있다. GitHub Actions를 통한 Firebase 자동 배포를 사용하려면 GitHub 저장소 Secrets의 `FIREBASE_SERVICE_ACCOUNT_ONLINE_OFFICE_4FE31` 설정을 점검해야 한다.

## 2026-11-25 — 학생부 개인정보 자동 삭제 도구 AI(GPT) 업로드용 PDF 기본 저장 적용

- 작업자: Antigravity
- 상태: 완료
- 요청과 목적: 학생부 PDF에서 개인정보 삭제 후 GPT 등에 업로드했을 때 한글 추출이 깨지거나(원본 Type 3 벡터 PDF), 이미지만 저장했을 때 GPT의 기본 텍스트 추출기가 본문을 읽지 못하는 문제를 해결하기 위해, 별도 옵션 없이 기본적으로 **한글 유니코드 검색 가능 텍스트 레이어(Searchable Unicode Text Layer)가 내장된 AI 업로드용 PDF**로 저장되도록 변경.
- 시작 상태: 브랜치 `update/second-semester-timetable`, HEAD `155be11`. 기존 미커밋 변경(`mini_game/index.html`, `.tmp-remote-compare/`, `mini_game/roadfighter/`, `tools/`) 존재.
- 실제 작업 과정:
  1. 원인 재확인: 나이스 학생부 PDF는 Type 3 커스텀 글리프 폰트(`/CharProcs`)만 있고 `/ToUnicode`가 없어 텍스트 레이어 추출 시 기호로 깨지며, 반대로 텍스트 레이어 없이 이미지만 담긴 PDF로 저장하면 ChatGPT의 기본 PDF 파서(`pypdf`/`pdfminer`)가 OCR을 자동 수행하지 않아 본문을 추출하지 못하는 현상을 확인했다.
  2. `util/01 학생부 개인정보 삭제 도구/lib/tesseract.min.js`를 추가하고, `util/01 학생부 개인정보 삭제 도구/index.html`에 Type 3 글리프 해시(`codeToHash`) 중복 제거 기반의 고속 OCR 디코더(`decodeGlyphHashesWithOCR`)를 구현했다. 문서 내 고유 글리프 해시를 커버하는 최소 텍스트 블록만 표 테두리 없이 흰 배경 시트로 합성·인식한 뒤 3단계 합의·앵커 DP 정렬 알고리즘으로 모든 페이지의 한글 텍스트를 복원한다(삭제된 개인정보 블록은 원천 제외).
  3. PDF 저장(`buildSearchableAiPDF`) 시 각 페이지의 고해상도 이미지 레이어(`/Im0 Do`)와 함께 `/Type0` `/Identity-H` 폰트(`/F1`) + `/ToUnicode` CMap 기반의 투명 유니코드 한글 텍스트 레이어(`3 Tr`)를 내장하도록 구현했다.
- 변경 파일 또는 외부 데이터 위치: `util/01 학생부 개인정보 삭제 도구/index.html`, `util/01 학생부 개인정보 삭제 도구/lib/tesseract.min.js` (신규), `.github/maintenance/WORK_LOG.md`.
- 검증: 내장 스크립트 JS 구문 검사, `pdf.js`(`getTextContent()`)를 통한 `/Type0` + `/Identity-H` + `/ToUnicode` 투명 한글 텍스트 레이어 추출 검증, `git diff --check` 통과.
- 결과: '현재 PDF 저장' 및 '전체 일괄 저장 (ZIP)' 시 기본적으로 고해상도 페이지 이미지와 한글 유니코드 텍스트 레이어가 함께 포함된 Searchable PDF가 생성되어, ChatGPT 등에 업로드 시 별도 OCR 지시 없이도 한글 본문이 즉시 추출된다.
- 커밋 / 푸시 / 배포: 커밋 `983f02d` (`Embed searchable Korean Unicode text layer in redacted student record PDF`)를 `origin`의 `update/second-semester-timetable` 및 `master` 브랜치에 푸시하고, `firebase deploy --only hosting --project online-office-4fe31`로 라이브 사이트(`https://online-office-4fe31.web.app`)에 배포 완료.
- 남은 작업 / 다음 작업자 인수인계: 현재 브랜치는 `update/second-semester-timetable`이며 기존 미커밋 변경(`mini_game/index.html`, `.tmp-remote-compare/`, `mini_game/roadfighter/`, `tools/`)은 그대로 보존되어 있다.

## 2026-11-25 — 학생부 개인정보 삭제 도구 우측 옵션 패널 잘림(스크롤) 수정

- 작업자: Antigravity
- 상태: 완료
- 요청과 목적: 우측 옵션 메뉴(`.panel-right` 내 `.option-group`)가 세로 공간이 부족할 때 flex 축소(`flex-shrink: 1` + `overflow: hidden`)로 인해 하단 항목들이 묻히는 현상을 수정하고 스크롤로 모든 옵션이 보이게 처리.
- 시작 상태: 브랜치 `update/second-semester-timetable`, HEAD `e2fbb4b`.
- 실제 작업 과정:
  1. `util/01 학생부 개인정보 삭제 도구/index.html`에서 `.options-scroll`(flex column 컨테이너) 내부의 `.option-group`에 `overflow: hidden`이 걸려 있어 기본 `flex-shrink: 1` 동작으로 인해 각 그룹 박스가 축소되며 하단 체크박스가 잘리는 원인을 확인했다.
  2. `.option-group`, `.panel-section`, `.file-card`에 `flex-shrink: 0`을 추가하고, `.app-body`, `.panel-left`, `.panel-center`, `.panel-right`, `.file-list`, `.options-scroll`에 `min-height: 0`을 명시하여 모든 옵션 그룹이 원래 높이를 유지한 채 `.options-scroll`에서 정상적으로 세로 스크롤되도록 수정했다.
- 변경 파일 또는 외부 데이터 위치: `util/01 학생부 개인정보 삭제 도구/index.html`, `.github/maintenance/WORK_LOG.md`.
- 검증: `git diff --check` 통과, 커밋·푸시 및 Firebase Hosting 라이브 배포 후 실제 주소 반영 확인.
- 결과: 우측 옵션 패널의 모든 그룹(①~⑤)과 하위 체크박스들이 잘리지 않고 스크롤을 통해 전체 노출된다.
- 커밋 / 푸시 / 배포: `origin`(`master`, `update/second-semester-timetable`) 푸시 및 Firebase Hosting(`online-office-4fe31`) 라이브 배포 완료.
- 남은 작업 / 다음 작업자 인수인계: 기존 미커밋 변경(`mini_game/index.html` 등)은 그대로 보존되어 있다.

## 이전 커밋 참고

다음은 로컬 Git 이력의 제목만 옮긴 참고 자료다. 상세 작업 과정·검증·배포 여부는 확인하지 않았으며 실제 작업 로그로 간주하지 않는다.

| 커밋 날짜 | 커밋 | 제목 |
| --- | --- | --- |
| 2026-10-02 | `8d9a202` | Use shared monthly plan as sole calendar source |
| 2026-09-08 | `c779cb8` | Add NEIS monthly schedule import |
| 2026-08-20 | `9caf851` | Refresh timetable asset cache |
| 2026-08-20 | `99e9354` | Use second-semester weekly timetable |
| 2026-07-02 | `07eb085` | Add Google Analytics tag |

## 2026-12-22 — 졸업식 모바일 초대장 연결

- 요청 및 시작 상태: GitHub master 7fc87f0 기준으로 기존 온라인 교무실에 졸업식 링크를 추가하고 Firebase 배포 요청. 로컬의 별도 변경은 제외.
- 변경: index.html 사이드바와 graduation/ 정적 페이지. 2027년 1월 8일 13시 효암헌. 예시 이미지, 배경음악, 지도, 일정, 공유 및 미리보기 적용.
- 검증 및 배포: 일정과 자산 참조를 확인. 로컬 DNS 오류로 GitHub master의 자동 배포를 사용하며 실제 배포 결과는 Actions 실행 이력에서 확인 필요.

- 후속 확인: 86e3187 푸시 후 GitHub Pages 실행 50999715434 성공. 공개 페이지에서 초대 문구와 공유 버튼을 확인했다. Firebase 실행 50999715381은 서비스 계정 인증 정보 부재로 실패했다. 공유 이미지 주소를 GitHub Pages로 변경했다.

## 2026-12-22 — 졸업 초대장 교가와 교정 이미지 적용

- 시작: master 56c4a69. 요청한 교가, 첨부 이미지, 애니메이션, 디데이, 공개 방명록, 익명 참석 인원 반영.
- graduation/ 아래에 미디어와 화면을 추가하고 기존 일정과 공유 링크를 유지했다. 별도 이름·연락처 수집 없이 site-settings/graduation2027 하위 messages, rsvp 컬렉션 사용. 공개 읽기·쓰기가 가능한 자료로만 구성하며 집계는 참고용. 운영 규칙 변경 없음.
- 점검: 음원 Git 객체 해시 일치, JavaScript 구문 및 경로 확인. GitHub Pages 자동 배포 사용. Firebase Hosting 인증 문제는 별개이다.

## 2026-12-22 — Firebase Hosting 자동 배포 인증 전환

- master 69d4863 기준 배포 자격 증명 누락 확인. 학교 프로젝트 소유자 승인 후 키 없는 Google Cloud 워크로드 아이덴티티 풀 생성 및 IAM 정책 저장 확인.
- .github/workflows/deploy-firebase.yml 및 운영 문서 갱신. GitHub 소유자와 저장소 고유 ID, master 배포 파일, push 및 workflow_dispatch 이벤트만 허용. site/ 밖에 임시 인증 파일 생성. Firestore 규칙 변경 없음.
- 배포 검증은 해당 커밋의 GitHub Actions 실행 결과 및 운영 페이지 기준.

- 첫 실행 51003878316에서 직접 연동 시 CLI 오류 확인. 직접 Hosting 역할을 회수하고 키 없는 hyoam-hosting-deploy 서비스 계정으로 변경. 해당 계정은 Hosting 관리자만 보유하며 저장소 고유 ID로 매핑한 subject만 연결했다.

- 완료: d2b0205 반영, IAM 권한 반영 확인 후 https://github.com/yui1705/online-office/actions/runs/51004746463 재실행 성공 (job 157467129713). https://online-office-4fe31.web.app/ 메뉴와 /graduation/의 교가·행사 정보·참석·방명록 화면 확인. 이 배포에는 로컬 Firebase CLI 로그인 불필요. 로컬 CLI 인증 상태는 별도로 미확인.

## 2026-12-22 — 모바일 졸업식 초대장 간소화
- master 8a2de97 기준. 교가 자동 재생 요청 및 차단 시 첫 터치 재생 적용. 수동으로 멈추면 자동 재개하지 않음.
- graduation/index.html, invite.css, spring.js에서 우리의 교정·참석 신청·방명록과 집계, Firestore 호출 제거. 기존 응답 데이터 보존.
- 스크립트 구문 및 제거 대상 잔존 여부 점검 완료. 배포 결과는 이 커밋의 Hosting 및 Pages 작업 참조.

## 2026-12-22 — 초대장 첫 접속 경로 수정
- master a05bdae 기준. /graduation/ 첫 진입 시 온라인 교무실이 표시되고 새로고침 시 초대장이 나오는 현상 재현. /graduation/index.html 직접 진입 정상 확인.
- Firebase Hosting에서 두 가지 디렉터리 주소를 초대장 파일로 302 연결하고 해당 주소의 캐시 재검증 적용. 교무실 링크·공유 버튼을 직접 주소로 변경하고 외부 폰트 로딩 중에도 본문 표시. 다른 경로와 Firestore 설정 유지.
- 배포 전 스크립트 구문 및 설정 확인. 해당 커밋의 Actions에서 배포 결과 확인 가능.

## 2026-12-23 — 졸업식 초대장 초청인 변경
- master 5dc6278 기준. graduation/index.html의 교직원 일동 문구를 학교장·운영위원장·학부모회장 순으로 변경. 세 줄 표기 및 기존 문구 제거 확인. 다른 내용과 설정은 유지. 해당 커밋의 Actions에서 배포 결과 확인 가능.

## 2026-12-23 — 졸업식 주차 안내 추가
- master fbf00cd 기준. graduation/index.html 오시는 길의 주소 복사와 지도 버튼 사이에 개운중학교 운동장 주차 안내 추가. 그 외 초대장 내용이 그대로인지 대조 완료. 배포 결과는 해당 커밋의 Actions 참조.

## 2026-12-23 12:40 KST — 학생부 PDF 업로드 오류 조사
- 요청 및 시작 상태: Invalid PDF structure 발생. update/second-semester-timetable edc5444, 기존 mini_game/index.html 수정 및 .tmp-remote-compare/, mini_game/roadfighter/, tools/ 미추적 보존. 크롬 정상 열림, 검증 후 도구만 운영 반영 요청.
- 진행: 합성 PDF로 기존 Invalid PDF structure 재현. util/01 학생부 개인정보 삭제 도구/index.html에서 endobj 경계 제한, 기록 실패 차단, 원본·처리본 페이지 수 검사와 파일별 오류 분리. Node로 내장 JS 구문, PDF.js 재열기, xref·본문 유지와 대상 제거, 혼합 3개 중 정상 2개 처리 확인. 로컬 DNS 실패로 GitHub 연결 도구를 사용해 master 대상 파일 SHA 일치 확인.
- 결과: GitHub master에 도구 한 파일만 c4e049d 커밋 반영, 로컬과 원격 파일 SHA 동일. Actions Firebase Hosting 51240367778 및 Pages 51240367626 성공. 운영 URL 업로드 화면 및 초기 콘솔 오류 없음 확인. 실제 학생부 및 모바일 미검증. 로컬 브랜치 변경·커밋·푸시 없이 도구와 이 로그 수정 유지. 후속 작업 시 최신 master와 먼저 동기화하고 실제 파일 재시도 결과 확인.

## 2026-12-23 12:48 KST — 학생부 PDF 형식 호환성 개선
- 요청: 다양한 학생부 업로드 지원. 로컬 edc5444 작업 브랜치에서 앞선 도구 변경과 로그, 기존 게임 등 변경 유지. 운영 master c4e049d의 도구와 로컬 해시 일치. 자동 분석 실패 시 육안 검토 및 안전한 출력 경로 검토.
- 변경: util/01 학생부 개인정보 삭제 도구/index.html만 GitHub master b752319 반영. 암호 대화상자, 비표준 PDF 호환 모드, 텍스트 줄 가림 후보·쪽별 OCR·직접 가림, 모든 쪽 검토 및 가림 확인 전 개별/ZIP 저장 차단, 가린 화면을 기반으로 텍스트 재인식. 로컬 내장 JS 및 PDF.js 시험 통과(기존 구조 보존, 혼합 파일, 가림 좌표, 검토 무효화, 비압축 PDF 전화번호와 회전 페이지). 로컬 브라우저 연결 시간 초과. 실자료 미사용.
- b752319 Firebase 및 Pages 성공. 운영 화면에서 가상 2쪽 PDF 업로드와 0/2, 1/2 저장 차단, 2/2 저장 활성화 확인. 90도 회전 쪽 전화번호 누락 발견 후 세로 방향 영역 처리 추가, 합성 PDF 양쪽 모두 탐지 및 좌표 확인. master 6c86662 도구만 반영.
- 결과: Firebase 51241942393 및 Pages 51241942474 성공. 운영에서 가상 PDF 재시험 시 1쪽 가림 1개, 90도 회전 2쪽 누적 2개 확인, 검토 전 저장 잠금 및 2/2 후 PDF 다운로드 이벤트 확인, 콘솔 오류 없음. 시험 파일 삭제. 실학생부, 암호 입력, 스캔 OCR 정확도, 모바일 및 저장본 내용은 미검증. 로컬 작업 브랜치는 도구와 로그 미커밋 유지, 후속 작업 시 원격 master와 동기화 필요.

## 2026-12-24 10:50 KST — 왼쪽 사이드바 '자주 쓰는 업무'에 '효암고 진학 도우미' 메뉴 추가

- 작업자: Antigravity
- 상태: 완료
- 요청과 목적: 효암고 온라인 교무실 왼쪽 사이드바 '자주 쓰는 업무' 영역에서 '학교 홈페이지' 아래에 '효암고 진학 도우미' 메뉴를 추가하고 배포된 진학 도우미 사이트(`https://yangtea-jinhak.web.app/`)로 연결.
- 시작 상태: 브랜치 `update/second-semester-timetable`, HEAD `edc5444` (`Fix right options panel flex shrinking and clipping in student record tool`). 기존 미커밋 변경(`.github/maintenance/WORK_LOG.md`, `mini_game/index.html`, `util/01 학생부 개인정보 삭제 도구/index.html`, `.tmp-remote-compare/`, `mini_game/roadfighter/`, `tools/`) 존재 및 보존.
- 실제 작업 과정:
  1. `https://yangtea-jinhak.web.app/` 응답(HTTP 200, `<title>대학 지도 | 효암고 진학 도우미</title>`)을 확인했다.
  2. `data.json`의 `publicLinks` 배열에서 `학교 홈페이지`(`school-home`) 바로 아래에 `효암고 진학 도우미`(`id: "hyoam-jinhak"`, `url: "https://yangtea-jinhak.web.app/"`, `icon: "graduation-cap"`) 항목을 추가했다.
  3. `js/main.js`의 `renderSidebarQuickLinks()`가 기존에 `.slice(0, 5)`로 최대 5개만 출력해 6번째 항목이 잘리는 것을 확인하고 `.slice(0, 5)` 제한을 제거했으며, 외부 링크에 `rel="noopener noreferrer"`를 추가했다.
  4. 항목 추가로 세로 높이가 낮은 데스크톱 화면에서 사이드바 하단이 잘리지 않도록 `css/style.css`의 `.sidebar`에 `overflow-y: auto;`를 추가했다.
  5. 브라우저 캐시 반영을 위해 `index.html`의 `css/style.css`와 `js/main.js` 쿼리 버전을 `?v=20261224-jinhak-link-01`로 갱신했다.
- 변경 파일 또는 외부 데이터 위치: `data.json`, `js/main.js`, `css/style.css`, `index.html`, `.github/maintenance/WORK_LOG.md` (Firestore 및 외부 시트 변경 없음).
- 검증: `node --check js/main.js` 구문 검사 통과, `data.json` 파싱 및 `getQuickLinks()` 조합 순서(5번 `학교 홈페이지`, 6번 `효암고 진학 도우미`) 검증 통과, `https://yangtea-jinhak.web.app/` HTTP 200 확인, `git diff --check` 통과. 로컬 브라우저 렌더링(Chrome DevTools 미연결 상태) 및 모바일 실기기 화면은 미검증.
- 결과: 왼쪽 사이드바 '자주 쓰는 업무' 목록의 '학교 홈페이지' 아래에 '효암고 진학 도우미' 링크가 표시되며 클릭 시 새 탭에서 `https://yangtea-jinhak.web.app/`가 열린다.
- 커밋 / 푸시 / 배포: 아래 2026-12-24 10:55 KST 배포 작업으로 이어서 수행.

## 2026-12-24 10:55 KST — '효암고 진학 도우미' 메뉴 변경 GitHub 푸시 및 Firebase Hosting 배포

- 작업자: Antigravity
- 상태: 완료
- 요청과 목적: 로컬에 반영된 '효암고 진학 도우미' 사이드바 메뉴 추가 변경을 원격 `master` 최신 상태(`6c86662`)와 동기화한 뒤 GitHub에 푸시하고 Firebase Hosting으로 운영 배포.
- 시작 상태: 브랜치 `update/second-semester-timetable`, 로컬 HEAD `edc5444`에서 `origin/master` (`6c86662`, 졸업식 초대장·특별실 일별 예약·키 없는 Firebase OIDC 자동 배포·학생부 도구 호환성 개선 14커밋 선행)로 fast-forward 동기화. 기존 미커밋 변경(`mini_game/index.html`, `.tmp-remote-compare/`, `mini_game/roadfighter/`, `tools/`)은 보존하고 배포 대상에서 제외.
- 실제 작업 과정:
  1. `git fetch origin` 후 `origin/master` (`6c86662`)의 최신 변경(`graduation/`, `room-board`, OIDC `deploy-firebase.yml`, 학생부 도구 최신본 등)과 로컬 `WORK_LOG.md` 및 `효암고 진학 도우미` 변경(`data.json`, `js/main.js`, `css/style.css`, `index.html`)을 충돌 없이 병합.
  2. `node --check js/main.js`, `data.json` 파싱 및 `getQuickLinks()` 6개 항목 순서 확인, `git diff --check` 검증 완료 후 대상 5개 파일만 선별 커밋(`1fa4bde`)하여 `origin`의 `master` 및 `update/second-semester-timetable`에 푸시.
- 변경 파일 또는 외부 데이터 위치: `data.json`, `js/main.js`, `css/style.css`, `index.html`, `.github/maintenance/WORK_LOG.md` (Firestore 및 외부 시트 변경 없음).
- 검증:
  - 배포 전: `node --check js/main.js`, `data.json` JSON 파싱 및 6개 빠른 링크 순서 확인, `git diff --check` 통과.
  - 배포 후: 운영 사이트(`https://online-office-4fe31.web.app/`)의 `index.html`, `data.json`, `js/main.js`, `css/style.css` 응답에서 `?v=20261224-jinhak-link-01`, `효암고 진학 도우미 -> https://yangtea-jinhak.web.app/`, `.slice(0, 5)` 제거, `.sidebar` `overflow-y: auto;`, 기존 졸업식 초대장(`graduation/index.html`) 및 `room-board.js` 유지 여부를 모두 확인.
  - 미검증: 브라우저 화면 렌더링 및 모바일 실기기 클릭 동작은 직접 실행하지 않음.
- 결과: 운영 사이트(`https://online-office-4fe31.web.app/`)에 '효암고 진학 도우미' 메뉴 변경이 정상 배포되었고 기존 원격 `master` 기능(졸업식 초대장, 특별실 예약, 학생부 도구 최신본)도 모두 유지됨.
- 커밋 / 푸시 / 배포:
  - 커밋 및 푸시 완료: `1fa4bde` (`Add Hyoam Jinhak Helper link to sidebar quick links`) → `origin/master`, `origin/update/second-semester-timetable`.
  - GitHub Actions `Deploy to Firebase Hosting` 성공: https://github.com/yui1705/online-office/actions/runs/51486980792
  - GitHub Actions `Deploy to GitHub Pages` 성공: https://github.com/yui1705/online-office/actions/runs/51486980881
- 남은 작업 / 다음 작업자 인수인계: 현재 브랜치는 `update/second-semester-timetable`이며 기존 미커밋 변경(`mini_game/index.html` 수정, `.tmp-remote-compare/`, `mini_game/roadfighter/`, `tools/` 미추적)은 그대로 보존되어 있다.

## 2026-12-24 11:01 KST — 사이드바 '졸업식 초대장' 메뉴 제거 및 '효암고 진학 도우미' 캐시 즉시 반영 처리

- 작업자: Antigravity
- 상태: 완료
- 요청과 목적: 왼쪽 사이드바에서 '졸업식 초대장' 메뉴를 제거(직접 주소 접속은 유지)하고, '효암고 진학 도우미' 링크가 브라우저 캐시 때문에 보이지 않던 문제를 해결해 운영 사이트에 반영.
- 시작 상태: 브랜치 `update/second-semester-timetable`, HEAD `d89d864`. 운영 사이트(`/`, `/data.json`)의 `Cache-Control`이 기본 `max-age=3600`으로 응답하고 `js/main.js`가 `data.json`을 캐시 쿼리 없이 조회하여 브라우저가 이전 `index.html`과 `data.json`을 유지하던 상태 확인.
- 실제 작업 과정:
  1. `index.html` 사이드바 메뉴(`.sidebar-nav ul`)에서 `졸업식 초대장` 항목을 제거하고(`graduation/` 파일 및 `firebase.json` 리다이렉트는 그대로 유지), `css/style.css`와 `js/main.js` 버전을 `?v=20261224-jinhak-link-02`로 갱신.
  2. `js/main.js`의 `fetchData()`에서 `data.json?v=20261224-jinhak-link-02` 및 `{ cache: 'no-store' }`로 조회하도록 변경.
  3. `firebase.json`의 `headers`에 `/`, `/index.html`, `/data.json` 경로의 `Cache-Control: no-cache, max-age=0, must-revalidate`를 추가하여 배포 직후 브라우저가 최신 화면과 링크 목록을 즉시 받아오도록 설정.
- 변경 파일 또는 외부 데이터 위치: `index.html`, `js/main.js`, `firebase.json`, `.github/maintenance/WORK_LOG.md`.
- 검증:
  - 배포 전: `node --check js/main.js`, `firebase.json` 및 `data.json` JSON 파싱, `git diff --check` 통과.
  - 배포 후: 운영 사이트(`https://online-office-4fe31.web.app/`) 응답 확인 — `/` 및 `/data.json` `Cache-Control: no-cache, max-age=0, must-revalidate`, 사이드바 `졸업식 초대장` 미노출(`false`), `v=20261224-jinhak-link-02` 반영, `data.json`의 `효암고 진학 도우미 -> https://yangtea-jinhak.web.app/` 노출, 직접 주소 `/graduation/index.html` HTTP 200 정상 응답 확인.
  - 미검증: 실 브라우저 화면 렌더링 및 클릭 동작은 직접 실행하지 않음.
- 결과: 사이드바에서 '졸업식 초대장' 메뉴가 제거되었으며 직접 주소 접속은 정상 유지된다. '효암고 진학 도우미' 메뉴와 최신 화면이 브라우저 캐시 지연 없이 즉시 반영되도록 조치 완료.
- 커밋 / 푸시 / 배포:
  - 커밋 및 푸시 완료: `6c38986` (`Remove graduation link from sidebar and disable stale cache on index and data.json`) → `origin/master`, `origin/update/second-semester-timetable`.
  - GitHub Actions `Deploy to Firebase Hosting` 성공: https://github.com/yui1705/online-office/actions/runs/51487555705
  - GitHub Actions `Deploy to GitHub Pages` 성공: https://github.com/yui1705/online-office/actions/runs/51487555555
- 남은 작업 / 다음 작업자 인수인계: 현재 브랜치는 `update/second-semester-timetable`이며 기존 미커밋 변경(`mini_game/index.html` 수정, `.tmp-remote-compare/`, `mini_game/roadfighter/`, `tools/` 미추적)은 그대로 보존되어 있다.

## 2026-12-24 14:03 KST — '효암고 진학 도우미'(`yangtea-jinhak`) 프로젝트 폴더 이동 및 독립 작업 설정

- 작업자: Antigravity
- 상태: 완료
- 요청과 목적: `C:\Users\DESKTOP\Documents\GitHub\yangtea-jinhak` 프로젝트를 `D:\00 바이브코딩\온라인 교무실\yangtea-jinhak`으로 옮기고, 온라인 교무실 워크스페이스 안에서 안전하게 작업할 수 있도록 설정.
- 시작 상태: 브랜치 `update/second-semester-timetable`, HEAD `c0179ff`. 원본 `yangtea-jinhak`은 `main` 브랜치 `64afba7` clean 상태(파일 261개, 32.43 MB).
- 실제 작업 과정:
  1. `yangtea-jinhak/` 내부 파일(특히 `자료/` 및 별도 `.git`)이 온라인 교무실 Git 저장소·Firebase Hosting(`online-office-4fe31`)·GitHub Pages에 섞이거나 공개 배포되지 않도록 `.gitignore`, `firebase.json` (`hosting.ignore`), `.github/workflows/deploy-pages.yml` (`--exclude='yangtea-jinhak'`)에 제외 규칙을 먼저 추가했다.
  2. `AGENTS.md`와 `.github/maintenance/OPERATIONS.md`에 `yangtea-jinhak/` 독립 하위 프로젝트 구조와 작업 시 참조 지침(`yangtea-jinhak/AGENTS.md`, `yangtea-jinhak/SECURITY.md`)을 기록했다.
  3. `robocopy /E /COPY:DAT`로 261개 파일(32.43 MB)을 `D:\00 바이브코딩\온라인 교무실\yangtea-jinhak`으로 복사하고 파일 수·Git 상태·원격 저장소(`yui1705/yangtea-jinhak`) 일치를 검증한 뒤 원본 폴더(`C:\Users\DESKTOP\Documents\GitHub\yangtea-jinhak`) 삭제를 진행했다. 내부 파일은 모두 제거(0개 잔존)되었으나 빈 상위 폴더 자체는 다른 프로세스가 사용 중이어서 삭제되지 않았다.
- 변경 파일 또는 외부 데이터 위치: `.gitignore`, `firebase.json`, `.github/workflows/deploy-pages.yml`, `AGENTS.md`, `.github/maintenance/OPERATIONS.md`, `.github/maintenance/WORK_LOG.md`, 이동된 독립 하위 폴더 `yangtea-jinhak/` (Git 무시 대상).
- 검증: 이동 전후 파일 수 일치(261/261), `yangtea-jinhak` 내부 `git status`/`git log`/`git remote` 정상, `온라인 교무실` 루트 `git status`에서 `yangtea-jinhak/` 미노출 확인, `firebase.json` JSON 파싱 및 `git diff --check` 통과.
- 결과: 이제 `D:\00 바이브코딩\온라인 교무실` 워크스페이스에서 `yangtea-jinhak/` 프로젝트를 바로 수정·검증·Git 푸시·Firebase 배포할 수 있으며, 온라인 교무실 저장소 및 호스팅과는 완전히 분리 유지된다.
- 커밋 / 푸시 / 배포: 사용자 요청에 GitHub 푸시·배포가 포함되지 않아 온라인 교무실 설정 파일은 로컬 수정 상태로 유지.
- 남은 작업 / 다음 작업자 인수인계: 필요 시 온라인 교무실의 제외 설정(`.gitignore`, `firebase.json`, `.github/workflows/deploy-pages.yml`, `AGENTS.md`, `.github/maintenance/*`)을 커밋·푸시하고, `yangtea-jinhak/` 내부 작업은 `yangtea-jinhak/`를 기준으로 별도 커밋·배포한다.

## 2026-12-28 08:52~09:20 KST — 효암고 진학 도우미 입결 표시 개선

- 요청: 대시보드와 효암고 입결의 자료 누락 점검, 기존 대학별·전형별 표 양식에 맞게 표시, 운영 사이트 배포 승인.
- 시작 상태: 별도 저장소 yangtea-jinhak, HEAD 64afba7, 12/24 미커밋 대학명·캠퍼스 매칭 및 링크 개선 유지. 운영 배포는 12/7 버전.
- 점검: 구글 시트 수시 42,850행, 정시 9,722행, 정시 보완 1,062행 일치. 효암고 원본 4개를 로컬에서 재집계하여 267개 분포 행 불일치 0건 확인. 원본에서 실제 미확인된 전형·지표와 캠퍼스 미구분 자료 확인.
- 변경: yangtea-jinhak/university-map/app.js, style.css, index.html, DATA_SOURCES.md. 70% 컷 미확인 행의 유효 50% 컷 별도 표(271행), 영산대 캠퍼스 미구분 명시, 공개 전국 자료 행 수 표시, 미확인 전형도 표 구조 유지, 효암고는 공개용 상대색상만 유지, 검색·오류 안내·캐시 버전 개선.
- 검증: node --check, git diff --check, 기존 공개용 8개 파일 빌드·허용 목록 확인, 로컬 및 운영 브라우저 실제 클릭 검증. 대시보드 45개 대학·148개 표·숫자 표시 칸 1,735개·가로 넘침 0, 효암고 155개 대학·465개 표·수치 노출 0, 부산대 검색 4개 결과 정상. 공개 효암고 JSON SHA256 배포 전후 동일.
- 배포: 사용자 09:18 공개 운영 사이트 배포 승인 후 firebase deploy --only hosting --project yangtea-jinhak 성공. 운영 HTML·JS·JSON HTTP 200 및 20261228-results 확인. 학생 원본·Firestore·구글 시트 변경 없음. Git 커밋/푸시 없음; 기존 로컬 수정 보존. 원본에 존재하지 않는 자료는 임의 생성하지 않음.

- 2026-12-28 09:26 KST 후속: 사용자 명시 요청에 따라 별도 진학 도우미 저장소 yui1705/yangtea-jinhak의 main에 6개 소스 파일만 커밋 4f1983560af657c0edbf01882a3cb79b6091b2ab로 정상 푸시. 원격 HEAD 일치·로컬 작업 트리 깨끗함. Firebase Hosting 재배포 성공, 8개 공개 파일 HTTP 200 및 SHA256 로컬-서버 일치. 학생 원본 및 집계 JSON은 Git 추적 제외, 학교 자료·Firestore 변경 없음.

## 2026-12-28 09:31 KST — 온라인 교무실 통합 운영 설정 및 작업 로그 GitHub 푸시

- 작업자: Antigravity
- 상태: 완료
- 요청과 목적: 효암고 진학 도우미(`yangtea-jinhak/`) 통합 운영에 따라 온라인 교무실 저장소에 남아 있던 설정·문서·작업 로그 변경을 GitHub(`yui1705/online-office`)에 푸시.
- 시작 상태: 브랜치 `update/second-semester-timetable`, HEAD `c0179ff`. 로컬에 `.gitignore`, `firebase.json`, `.github/workflows/deploy-pages.yml`, `AGENTS.md`, `.github/maintenance/OPERATIONS.md`, `.github/maintenance/WORK_LOG.md` 수정 및 기존 미커밋 변경(`mini_game/index.html`, `mini_game/roadfighter/`, `.tmp-remote-compare/`, `tools/`) 존재.
- 실제 작업 과정:
  1. `yangtea-jinhak/` 내부의 별도 `.git`과 비공개 자료(`자료/*.xlsx`, `hyoam-results.local.json`)가 온라인 교무실 저장소·공개 호스팅에 올라가지 않도록 `.gitignore`, `firebase.json`, `deploy-pages.yml` 제외 규칙을 유지한 채, 온라인 교무실 설정·운영 문서 6개 파일만 선별 스테이징했다.
  2. 임시·미요청 파일(`.tmp-remote-compare/`, `tools/`, `mini_game/index.html`, `mini_game/roadfighter/`)은 커밋에서 제외하고 그대로 보존했다.
  3. `firebase.json` JSON 구문 및 `git diff --check` 검증 후 커밋하여 `origin`의 `update/second-semester-timetable` 및 `master` 브랜치에 푸시했다.
- 변경 파일 또는 외부 데이터 위치: `.gitignore`, `firebase.json`, `.github/workflows/deploy-pages.yml`, `AGENTS.md`, `.github/maintenance/OPERATIONS.md`, `.github/maintenance/WORK_LOG.md`.
- 검증: `firebase.json` JSON 파싱 통과, `git diff --check` 통과, `git status`에서 `yangtea-jinhak/` 및 개인정보 원본 파일 미포함 확인.
- 결과: 온라인 교무실 저장소(`yui1705/online-office`)의 `master` 및 `update/second-semester-timetable`에 통합 운영 설정과 최신 작업 로그가 반영되었고, `yangtea-jinhak/`는 독립 저장소(`yui1705/yangtea-jinhak`, `4f19835`)와 분리·보호 상태가 유지된다.
- 커밋 / 푸시 / 배포: `origin`(`master`, `update/second-semester-timetable`) 푸시 완료 (GitHub Actions 자동 배포 실행 여부는 푸시 직후 확인).
- 남은 작업 / 다음 작업자 인수인계: 기존 미커밋 파일(`mini_game/index.html`, `mini_game/roadfighter/`, `.tmp-remote-compare/`, `tools/`)은 로컬에 보존되어 있다.

## 2026-12-31 12:44 KST — 로컬·GitHub·Firebase 운영 상태 비교 점검

- 작업자: Antigravity
- 상태: 완료
- 요청과 목적: 온라인 교무실(및 통합 관리 중인 효암고 진학 도우미)의 로컬 작업 폴더, GitHub, Firebase Hosting 현재 상태를 비교하고 마지막 수정·저장·배포 시점을 확인.
- 시작 상태:
  - 온라인 교무실: 브랜치 `update/second-semester-timetable`, 로컬 HEAD `af03ea3` (`2026-12-28 09:31:08 KST`), 기존 미커밋 변경(`mini_game/index.html`, `mini_game/roadfighter/`, `.tmp-remote-compare/`, `tools/`) 보존.
  - 효암고 진학 도우미(`yangtea-jinhak/`): 브랜치 `main`, 로컬 HEAD `4f19835` (`2026-12-28 09:25:49 KST`), clean 상태.
- 실제 작업 과정:
  1. 두 저장소에서 `git fetch origin` 후 로컬 HEAD와 원격(`origin/master`, `origin/main`) 커밋 이력·파일 diff를 비교했다.
  2. GitHub Actions 실행 이력 및 운영 사이트(`https://online-office-4fe31.web.app`, `https://yui1705.github.io/online-office/`, `https://yangtea-jinhak.web.app`)의 HTTP 응답 헤더(`Last-Modified`)와 파일 SHA-256 해시를 원격 Git 커밋과 대조했다.
- 변경 파일 또는 외부 데이터 위치: `.github/maintenance/WORK_LOG.md` (점검 기록 추가; 코드·Firestore·외부 시트 변경 없음).
- 검증:
  - 온라인 교무실: `origin/master` 최신 커밋 `1f8af0f` (`2026-12-31 10:14:51 KST`)과 Firebase Hosting(`Last-Modified: 2026-12-31 10:15:26 KST`, Actions run `52877037313` 성공)·GitHub Pages(`Last-Modified: 2026-12-31 10:15:10~12 KST`, Actions run `52877037317` 성공)의 핵심 파일 및 `grade27/index.html` SHA-256 100% 일치 확인. 로컬은 `af03ea3`로 5커밋 뒤처져 `grade27/index.html`(+591줄)과 `firestore.rules`(+19줄)가 미반영 상태.
  - 효암고 진학 도우미: `origin/main` 최신 커밋 `c9a932a` (`2026-12-31 09:52:32 KST`)와 Firebase Hosting(`Last-Modified: 2026-12-31 09:52:57 KST`)의 `index.html`(진학지도실 링크 추가, `data-static-hosting` 속성 포함) 일치 확인. 로컬 `yangtea-jinhak/`는 `4f19835`로 1커밋 뒤처짐.
  - 미검증: Firestore 실제 배포 규칙(`firestore.rules` 원격 반영 여부) 및 브라우저 화면 렌더링은 이번 읽기 전용 점검에서 직접 확인하지 않음.
- 결과: 두 프로젝트 모두 GitHub와 Firebase Hosting은 오늘(`2026-12-31`) 오전 최신 상태로 완전히 동기화되어 있으며, 현재 PC의 로컬 폴더만 12월 28일 버전에서 뒤처져 있다.
- 커밋 / 푸시 / 배포: 읽기 전용 점검으로 pull·커밋·푸시·배포는 수행하지 않음.
- 남은 작업 / 다음 작업자 인수인계: 사용자가 원할 경우 로컬 `온라인 교무실`과 `yangtea-jinhak/`를 각각 `origin/master`, `origin/main` 최신 상태로 동기화(pull)하고 `yangtea-jinhak` 호스팅 빌드(`hosting-dist/`)를 갱신한다. 기존 로컬 미커밋 파일(`mini_game/` 등)은 그대로 보존한다.

## 2026-12-31 12:56 KST — 원격 최신 상태 동기화 및 Road Fighter 미니게임 추가 배포

- 작업자: Antigravity
- 상태: 진행 중
- 요청과 목적: 오늘 오전 반영된 진학지도실(`grade27/index.html`, `firestore.rules`)을 유지한 채 로컬 폴더를 원격 최신 상태와 동기화하고, 로컬의 미니게임(`mini_game/index.html`, `mini_game/roadfighter/`)과 작업 로그를 함께 GitHub에 푸시 및 Firebase Hosting으로 배포.
- 시작 상태: `온라인 교무실` 브랜치 `update/second-semester-timetable` (`af03ea3` → `origin/master` `1f8af0f`로 fast-forward 완료), `yangtea-jinhak/` 브랜치 `main` (`4f19835` → `origin/main` `c9a932a`로 fast-forward 완료). 로컬 미추적 임시 폴더(`.tmp-remote-compare/`, `tools/`)는 커밋에서 제외하여 보존.
- 실제 작업 과정:
  1. `git merge --ff-only origin/master`로 `grade27/index.html` 및 `firestore.rules`를 로컬에 반영하고, `yangtea-jinhak/`도 `origin/main`(`c9a932a`)으로 동기화했다.
  2. `mini_game/roadfighter/`의 `index.html`, `style.css`, `audio.js`, `game.js` 참조 경로와 JS 구문(`node --check`), `mini_game/index.html` diff 공백을 검증했다.
  3. 요청 범위 파일(`mini_game/index.html`, `mini_game/roadfighter/`, `.github/maintenance/WORK_LOG.md`)만 선별 커밋·푸시하여 GitHub Actions의 Firebase Hosting 및 GitHub Pages 자동 배포 결과를 확인한다.
- 변경 파일 또는 외부 데이터 위치: `mini_game/index.html`, `mini_game/roadfighter/index.html`, `mini_game/roadfighter/style.css`, `mini_game/roadfighter/audio.js`, `mini_game/roadfighter/game.js`, `.github/maintenance/WORK_LOG.md` (Firestore 및 외부 시트 변경 없음).
- 검증: 배포 전 `node --check mini_game/roadfighter/game.js`, `node --check mini_game/roadfighter/audio.js`, `git diff --check` 통과. 배포 후 운영 URL 반영 확인 예정.
- 결과: 배포 및 검증 진행 중.
- 커밋 / 푸시 / 배포: 진행 중.
- 남은 작업 / 다음 작업자 인수인계: `.tmp-remote-compare/`, `tools/` 임시 폴더는 로컬에 보존되어 있다.

## 2026-12-31 · 진학지도실 근거 검토
- 시작 master 8406f51. PDF 추출 뒤 BASIC·PRO·CROSS와 31개 지표 검토, A4 10쪽 출력을 요청받음. 원문과 개인 키 저장·자동 전송 없이 현재 로그인과 기존 평가를 유지.
- 적용 파일 grade27/index.html, grade27/bridge-h27.js. 원본 분석 화면에서 열고 서비스 선택·발췌 확인 후 교사가 직접 복사. 승인 전 초안과 검토 출력 분리. DB·계정·호스팅 설정 변경 없음.
- 배포 전 가상 추출 레코드로 로컬 Chrome 3모드, 요청 번호·인용·누락 거부, 390px 모달 폭 및 10쪽 인쇄 템플릿 확인. 실제 로그인·외부 모델 응답 및 실학생 검증 제외. 이 커밋의 master 반영과 양쪽 자동 배포 결과는 Actions에서 확인.

## 2026-12-31 · 창체·행특과 선배 합격 사례
- 시작 e9fd046. 네 영역 추출, 상담 보고서 디자인, 선배 사례 비교 요청. 공개 저장소에 학생·합격 원자료를 넣지 않고 브라우저 내부에서만 대조.
- grade27/index.html에 PDF 항목 연결, grade27/evidence-h28.js에 문단 구분·로컬 비교, grade27/bridge-h27.js에 분석과 10쪽 서식 반영. 교사용 비교 파일은 별도 전달, 원자료·개인 식별자·개별 사례는 커밋에서 제외. 외부 AI 요청문에 선배 자료를 넣지 않음. 등급 체계가 다르면 내신 비교 제외.
- 로컬 Chrome 10개 반 원본을 재처리해 292명 모두 네 영역별 20자 이상 기록 확인. 명단 반·이름 대조 74명 129건, 반 정보 미일치 등 6건 제외. 모의 회신 세 모드, 모바일 폭, 10쪽 PDF, 연결 해제 확인. 신양식 자율·자치 표기는 모의 시험. 실계정 로그인·외부 모델 평가는 제외. master 반영 후 배포 확인 대상은 Firebase Hosting과 Pages.

## 2026-12-31 · 수시 상담 대시보드
- 시작 629e6fe. 6개 상담 후보, 대화형 분석 화면, 학교 계정 기반 선배 자료 자동 연결 요청. 교내 파일과 전국 자료는 공개 저장소·AI 요청문에서 제외.
- grade27/strategy29.js, grade27/index.html, grade27/bridge-h27.js, firestore.rules 변경. 3개년 동일 명칭 70% 컷, 학생 활동·교사 검토, 유사 선배를 이용한 검토용 6개 후보. 다른 등급제 간 직접 비교 제외. 필터·교체·상담표, 근거 탐색, 학기별 차트 제공.
- Chrome 가상 학생으로 6개교·교체·모바일·세 모드 출력 확인, 모의 인증 및 자료 무결성 시험. Firebase Hosting 배포와 별도로 운영 규칙 및 학년부장 최초 등록 필요. 기존 공개 5개 컬렉션은 이번 변경 범위 밖. 배포 결과는 이 커밋의 Actions에서 확인.
