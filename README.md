# 나의 포트폴리오 웹사이트

순수 HTML, CSS, JavaScript만으로 제작한 반응형 자기소개 웹사이트입니다.

## 배포 주소
- 사이트 URL: https://seouloc-art.github.io/my-portfolio/

## 주요 기능
- 모바일·태블릿·데스크톱 반응형 레이아웃
- 다크 모드 전환 및 새로고침 후에도 테마 유지 (`localStorage`)
- 모바일 햄버거 메뉴 및 부드러운 스크롤 이동
- 스크롤 위치에 따른 상단 메뉴 스타일 변경(60px) 및 맨 위로 가기 버튼(300px)
- 스크롤 등장 애니메이션 (`Intersection Observer`, threshold 0.2)
- Contact 문의 폼 실시간 유효성 검사
- GitHub API 연동을 통한 저장소 목록 자동 렌더링 (로딩/성공/에러/빈 상태 처리)

## 사용 기술
- HTML5 (시맨틱 마크업)
- CSS3 (CSS 변수, Flexbox, Grid, 모바일 퍼스트 미디어 쿼리)
- JavaScript (ES6+, Fetch API, DOM 조작)