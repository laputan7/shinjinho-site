# shinjinho-site

shinjinho.com 소개 사이트. 빌드 없이 정적 HTML, CSS, JS로 구성되어 있고 GitHub Pages로 배포합니다.

- `index.html`: 디자인 A. 접속하면 A와 B 중 하나를 무작위로 보여 주는 분기 스크립트가 맨 위에 있습니다 (앱 소개 문구는 여기서 수정)
- `b/`: 디자인 B (`b/index.html`, `b/style.css`, Black Han Sans 폰트). 앱 소개 문구는 A와 B 양쪽에서 같이 고쳐야 합니다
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

## 두 디자인 보여 주기

- 처음 방문하면 A와 B가 반반 확률로 정해지고, 같은 브라우저에서는 계속 같은 디자인이 나옵니다(`localStorage`의 `sj-design`).
- 주소 뒤에 `?v=a` 또는 `?v=b`를 붙이면 그 디자인으로 고정됩니다. 예: `https://shinjinho.com/?v=b`
- 한쪽만 쓰고 싶으면 `index.html` 맨 위 `<script>` 블록을 지우면 A만, `b/`의 내용을 루트로 옮기면 B만 남습니다.
- 어느 쪽이 더 많이 보였는지는 이 코드만으로는 알 수 없습니다. 집계가 필요하면 방문 분석 도구를 따로 붙여야 합니다.
