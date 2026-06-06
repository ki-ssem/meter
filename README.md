# 거리 측정 웹앱

OpenStreetMap Nominatim API를 사용해 출발지와 도착지를 조회하고, 두 지점 사이의 총 거리를 계산하는 간단한 웹앱입니다.

## 사용 방법

1. `index.html`을 브라우저에서 열거나 Netlify에 배포하세요.
2. 출발지와 도착지에 실제 장소 이름을 입력합니다.
3. `거리 측정` 버튼을 누르면 총 거리가 계산되어 표시됩니다.
4. `지도에서 보기` 링크를 클릭하면 OpenStreetMap 방향 페이지가 열립니다.

## Netlify 배포

1. Netlify에 로그인합니다.
2. 새 사이트를 추가하고 이 리포지토리를 연결합니다.
3. 빌드 명령은 비워두고 폴더는 `.`로 설정합니다.
4. 배포를 클릭합니다.

## 파일

- `index.html`: 앱 UI
- `style.css`: 스타일
- `script.js`: Nominatim 조회 및 거리 계산 로직
- `netlify.toml`: Netlify 정적 사이트 설정
