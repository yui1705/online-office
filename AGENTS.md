# 온라인 교무실 작업 지침

이 프로젝트를 관리하는 작업자는 작업 시작 전에 다음 문서를 읽는다.

- 운영 구조와 작업 절차: [.github/maintenance/OPERATIONS.md](.github/maintenance/OPERATIONS.md)
- 실제 작업 이력과 인수인계: [.github/maintenance/WORK_LOG.md](.github/maintenance/WORK_LOG.md)

## 작업 기록

홈페이지의 코드, 데이터, 설정, 문서를 변경하거나 운영 상태를 점검할 때 `WORK_LOG.md`에 날짜별 기록을 추가한다. 작업 시작 시 요청과 시작 상태를 남기고, 진행 중 주요 결정·문제와 작업 종료 시 결과·검증·미완료 항목을 갱신한다. 기존 이력을 지우거나 추측으로 채우지 않는다.

기록에는 요청, 실제로 수행한 과정, 변경 파일, 검증 결과, 커밋·푸시·배포 여부, 다음 작업자가 이어갈 일을 포함한다. 실행하지 않은 검증이나 확인하지 않은 배포를 성공으로 기록하지 않는다. 시간은 한국 시간(Asia/Seoul)을 사용한다.

기존 미커밋 변경은 작업자 소유로 간주하여 보존하고, 요청 범위에 해당하는 파일만 선별하여 커밋한다. 암호, 토큰, 서비스 계정 JSON, 개인정보 원문은 로그에 저장하지 않는다. GitHub에 푸시하거나 배포할 때는 사용자 요청 범위를 따른다.

운영 구조가 바뀌면 `OPERATIONS.md`도 함께 갱신한다. 홈페이지 화면에서 수정한 Firestore 데이터와 외부 Google Sheets 변경은 Git 커밋에 자동 저장되지 않으므로, 해당 작업을 수행했다면 변경 위치와 결과를 별도로 기록한다.

## 독립 하위 프로젝트 (`yangtea-jinhak/`)

`yangtea-jinhak/` 폴더에는 **효암고 진학 도우미** 프로젝트가 별도 Git 저장소(`yui1705/yangtea-jinhak`) 및 별도 Firebase 프로젝트(`yangtea-jinhak`)로 구성되어 있다.

- 이 폴더는 온라인 교무실의 `.gitignore`, `firebase.json`, `.github/workflows/deploy-pages.yml`에서 제외되어 있으며, 온라인 교무실 저장소나 호스팅에 함께 커밋·배포하지 않는다.
- `yangtea-jinhak/` 내부를 수정·검증·커밋·배포할 때는 [yangtea-jinhak/AGENTS.md](yangtea-jinhak/AGENTS.md)와 [yangtea-jinhak/SECURITY.md](yangtea-jinhak/SECURITY.md)를 먼저 읽고, Git 및 Firebase CLI 명령을 `yangtea-jinhak/` 디렉터리 기준으로 실행한다.
