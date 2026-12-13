# The Crown — Archive (static site)

빌드 과정이 없는 정적 사이트입니다. `index.html`을 브라우저로 열면 바로 보입니다.

## 수정하는 곳: `data/archive.js`

- **챕터 이름 / 카드 순서 / 시대 라벨**: `chapters[]`
- **카드별 스포티파이 링크**: 각 카드의 `spotify[].url` (`// TODO` 표시된 것은 검색 페이지 임시 링크)
- **스포티파이 코드 클릭 영역**: `spotify[].area` = 원본 1080×1350 이미지 기준 `[left, top, right, bottom]` 픽셀
- **마지막 20번째 섹션**: `finale.spotifyEmbed`(일반 `open.spotify.com/playlist/...` 링크를 넣으면 자동으로 임베드로 변환), `finale.buttons`의 Spotify / YouTube / Apple Music

## 다국어 (EN / SV / JA / KO): `data/i18n/`

- 언어별 파일: `en.js`(UI 기본 문구), `sv.js`, `ja.js`, `ko.js`
- 헤더의 `EN | SV | JA | KO`로 전환하며, 선택한 언어는 브라우저(`localStorage`)에 저장됩니다. 기본값은 EN입니다.
- 각 파일 구성
  - `ui`: 버튼·내비게이션 등 인터페이스 문구 (`{platform}`, `{n}` 같은 자리표시자는 그대로 두기)
  - `site`, `chapters`, `finale`: 페이지 문구, 챕터 이름
  - `cards.<카드 id>`: `era`, `title`, `note`(카드 아래 번역 노트, 문단 배열), `links`(스포티파이 링크 라벨)
- 카드 id(`s1c01` …)는 `data/archive.js`의 각 카드 `id`와 같습니다.
- 항목을 지우거나 비워 두면 영어로 표시되고, `note`가 없으면 그 카드의 번역 노트 영역은 숨겨집니다.
- 언어를 빼려면 `index.html`에서 해당 `<script src="data/i18n/xx.js">` 줄을 지우면 됩니다.
- 밴드명·앨범명·곡명·인명·지명과 링크 URL, 임베드 플레이어는 번역하지 않습니다.

카드 이미지를 교체할 때는 `cards/` 폴더에 넣고 `file` 값을 바꾸면 됩니다.

## Vercel 배포

1. 이 폴더를 GitHub 저장소로 올리고 Vercel에서 Import → Framework Preset: **Other**, Build Command 비움, Output Directory 비움.
2. 또는 CLI: 이 폴더에서 `npx vercel` → `npx vercel --prod`

루트의 원본 PNG는 `.vercelignore`로 배포에서 제외됩니다(사이트는 `cards/` 사본을 사용).
