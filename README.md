# qa-automation-portfolio
Spec to TC to Playwright TS to report QA automation pipeline

## Toolshop 테스트 환경 (Docker)

테스트 대상 Toolshop([testsmith-io/practice-software-testing](https://github.com/testsmith-io/practice-software-testing))은 Docker Hub에 공개된 이미지로 띄운다. Toolshop 소스는 이 저장소에 넣지 않는다.

```bash
scripts/toolshop.sh up sprint5            # 정상 버전 (sprint5-with-bugs: 결함 포함 버전)
set -a; source docker/toolshop/.env.test; set +a   # 실행마다 만든 전용 테스트 계정
BASE_URL=http://localhost:4200 npx playwright test tests/main
scripts/toolshop.sh down
```

- `up`은 컨테이너 기동, DB 시드, 테스트 데이터 추가(`scripts/toolshop-data.mjs`), 전용 계정 생성까지 한다. 계정 비밀번호는 실행마다 새로 만들고 `docker/toolshop/.env.test`(커밋 제외)에만 저장한다.
- MO 공식 결과(Linux WebKit)는 `scripts/test-linux.sh`로 낸다. Playwright 공식 Linux 이미지에서 같은 테스트를 실행한다 (`--project=MO` 등 옵션을 그대로 넘길 수 있음).
- 실행 결과는 `scripts/tc-results.py`로 TC 엑셀에 반영한다: `pip install -r scripts/requirements.txt` 후 `python scripts/tc-results.py --results results.json --target "sprint5-with-bugs, image 2.5"` (공식 결과는 결함 버전 Linux 실행 JSON만).
- CI: `.github/workflows/toolshop-e2e.yml` (수동 실행, main push). 정상 버전과 결함 버전을 matrix로 실행하고 결과 수를 Job Summary에 표로 남긴다.

### 라이선스와 결과물 공개 범위
- Toolshop 라이선스는 사적·내부·비상업 용도의 실행만 허용하고, 공개 사본 호스팅·배포를 금지한다. 이 저장소는 앱을 외부에 열지 않고 테스트 실행 중에만 띄운다.
- 앱 화면이 담긴 HTML 리포트와 trace는 테스트가 실패했을 때만 CI artifact로 올리고, 3일 뒤 삭제한다.
