# shinjinho-site

shinjinho.com 소개 사이트. 빌드 없이 정적 HTML, CSS, JS로 구성되어 있고 GitHub Pages로 배포합니다.

- `index.html`: 페이지 내용 (앱 소개 문구는 여기서 수정)
- `assets/style.css`: 디자인
- `assets/main.js`: Night View 비교 화면 동작
- `assets/fonts*`: Hahmlet 가변 폰트(SIL OFL 1.1), 외부 서버 없이 직접 서비스
- `CNAME`: 커스텀 도메인 (`shinjinho.com`)

## 도메인 설정 (DNS)

루트 도메인 `shinjinho.com`은 GitHub Pages의 A 레코드가 필요합니다.

| 호스트 | 종류 | 값 |
|---|---|---|
| @ | A | 185.199.108.153 |
| @ | A | 185.199.109.153 |
| @ | A | 185.199.110.153 |
| @ | A | 185.199.111.153 |
| www | CNAME | `<GitHub 계정>.github.io` |

저장소 Settings → Pages에서 Source를 `main` 브랜치 `/ (root)`로 두고, Custom domain에 `shinjinho.com`을 입력한 뒤 DNS 확인이 끝나면 Enforce HTTPS를 켭니다.
