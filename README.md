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

## 프로젝트 구조 및 파일 역할

요구사항의 기본 구성(`index.html`, `css/`, `js/`, `images/`)에 맞춰 역할을 분리하고, 실제 파일 경로 체계를 아래와 같이 통일했습니다.

```text
my-portfolio/
├── index.html      # 메인 페이지 (시맨틱 태그 기반 문서 뼈대 및 접근성 속성 구성)
├── css/
│   └── style.css   # 스타일시트 (CSS 변수, 모바일 퍼스트 반응형 레이아웃, 다크 모드 테마)
├── js/
│   └── main.js     # JavaScript 파일 (중앙 상태 관리 STATE, 인터랙션, 폼 검증, GitHub API 연동)
└── images/         # 이미지 파일 (프로필 이미지 등 정적 리소스 보관)
```

- `index.html` (메인 페이지): 시맨틱 태그 기반의 문서 뼈대 및 접근성 속성 구성
- `css/` → `css/style.css` (스타일시트): CSS 변수, 모바일 퍼스트 반응형 레이아웃, 다크 모드 테마 정의
- `js/` → `js/main.js` (JavaScript 파일): 중앙 상태 관리(`STATE`), 인터랙션, 폼 검증, GitHub API 비동기 연동
- `images/` (이미지 파일): 프로필 이미지 등 정적 리소스 보관

## 설계 의도 및 기술적 선택 근거

### 1. HTML 시맨틱 태그와 접근성
단순 `<div>` 남용을 피하고 각 영역의 의미를 명확히 드러내어 검색엔진 최적화(SEO)와 스크린 리더·키보드 탐색 접근성을 높였습니다.
- `<header>`, `<nav>`: 페이지 최상단 랜드마크와 섹션 이동 메뉴를 명시해 보조 기기가 바로 탐색하도록 구성
- `<main>`, `<section>`: 핵심 본문을 `<main>`으로 감싸고 Hero·About·Skills·Projects·Contact를 주제별 `<section>`으로 구획
- `<article>`: GitHub 프로젝트 카드처럼 독립적으로 재사용 가능한 단위 콘텐츠 표현
- `<footer>`: 저작권과 외부 링크를 바닥글 영역으로 명확히 분리
- `<label for-id>`, `alt`, `aria-live="polite"`: 입력 필드 포커스 연결, 이미지 대체 텍스트 제공, 폼 오류 메시지 실시간 음성 안내 지원

### 2. CSS 변수와 재사용 구조
`:root`에서 디자인 토큰을 중앙 관리하고 `[data-theme="dark"]` 및 `:root.dark`에서 값만 재정의해, 개별 요소를 수정하지 않고도 전체 테마가 일괄 전환되도록 설계했습니다.

| CSS 변수 | 역할 | 재사용 예시 |
| :--- | :--- | :--- |
| `--primary-color` | 강조·포인트 색상 | CTA 버튼, 활성 필터 버튼, 링크 호버 |
| `--bg-color` | 페이지 기본 배경색 | `body`, 섹션 기본 배경 |
| `--card-bg` | 카드·입력창 표면 배경색 | 프로젝트 카드, 필터 버튼, 폼 박스 |
| `--text-color` | 본문 기본 글자색 | 제목, 본문 텍스트, 네비게이션 메뉴 |
| `--border-color` | 구분선·테두리 색상 | 카드 외곽선, 입력 필드, 버튼 테두리 |

### 3. Flexbox vs Grid 선택 기준
- **Flexbox (1차원 축 정렬):** 가로 또는 세로 한 축으로 요소를 유연하게 정렬할 때 사용했습니다. (상단 네비게이션 로고·메뉴 양 끝 배치, Hero 버튼 그룹, 필터 버튼 나열)
- **Grid (2차원 격자 배치):** 행과 열을 동시에 제어하고 화면 폭에 따라 열 개수가 자동 계산되어야 하는 `Projects` 카드 목록에 `repeat(auto-fit, minmax(...))` 형태로 적용했습니다.

### 4. 모바일 퍼스트(Mobile-first) 채택 이유와 브레이크포인트
- **적응 우선:** 가장 제약이 큰 모바일 화면에서 핵심 콘텐츠와 탐색 흐름을 먼저 설계한 뒤 큰 화면으로 점진 확장했습니다.
- **성능 최적화:** 모바일 기기가 불필요한 데스크톱 스타일을 먼저 읽고 덮어쓰는 비용을 줄여 렌더링 효율을 높였습니다.
- **진입점 단순화:** `min-width` 단일 방향으로만 규칙을 추가해 미디어 쿼리 충돌과 유지보수 복잡도를 줄였습니다.
- **브레이크포인트 기준:** 기본 모바일(`~767px`) → 태블릿(`@media (min-width: 768px)`) → 데스크톱(`@media (min-width: 1024px)`)

### 5. 다크 모드 전환 방식 및 인터랙션 임계값
- **다크 모드:** 초기 접속 시 `localStorage` 저장값을 우선 적용하고, 저장값이 없으면 `prefers-color-scheme` 시스템 설정을 감지합니다. 테마 전환 시 `data-theme` 속성과 루트 클래스 토글(`classList.toggle('dark')`)을 함께 동기화해 CSS 선택자 일관성을 확보했습니다.
- **스크롤 및 옵저버 임계값:**
  - 네비게이션 배경 스타일 변경: 스크롤 `60px` 이상
  - 맨 위로 가기(Scroll-to-Top) 버튼 표시: 스크롤 `300px` 이상
  - 섹션 등장 애니메이션(`Intersection Observer`): `threshold: 0.2` (요소가 화면에 20% 이상 노출될 때 실행)

### 6. 이벤트 핸들러(`addEventListener`) 선택 이유
HTML 인라인 `onclick` 대신 `addEventListener`를 채택했습니다.
- **유지보수성:** HTML(구조)과 JS(동작)를 완전히 분리해 코드 가독성과 수정 효율을 높였습니다.
- **중복 제어:** 덮어쓰기 위험이 있는 `onclick`과 달리 동일 요소에 여러 리스너를 안전하게 관리하고 필요 시 제거·제어할 수 있습니다.
- **이벤트 위임(Event Delegation):** 동적으로 생성되는 프로젝트 언어 필터 버튼마다 리스너를 반복 등록하지 않고, 부모 요소(`#project-filters`)에 단일 핸들러를 위임해 메모리 낭비와 중복 바인딩을 방지했습니다.

### 7. 중앙 `STATE` 객체 설계와 리렌더 제어
테마(`theme`), 저장소 원본(`allRepos`), 선택된 언어(`selectedLang`)를 흩어진 전역 변수 대신 단일 `STATE` 객체로 모았습니다.
- **중앙 상태 추적:** 앱의 현재 상태를 한곳에서 관리해 상태 변화 추적과 디버깅을 쉽게 하고, 추후 React의 `state` 기반 구조로 확장하기 편하게 설계했습니다.
- **리렌더 제어 (부분 업데이트):** 상태가 변경될 때마다 화면 전체를 다시 그리지 않고, 바뀐 상태와 연결된 렌더 함수만 명시적으로 호출해 필요한 DOM 영역만 효율적으로 리렌더링(부분 갱신)합니다.
- **상태 변경 후 렌더 호출 관계:**
  - `STATE.theme` 변경 → `applyTheme(STATE.theme)` 호출 (다크/라이트 테마 스타일과 아이콘만 갱신)
  - `STATE.allRepos` 갱신 → `renderFilterButtons(STATE.allRepos)` 및 `renderProjects(STATE.allRepos)` 호출 (초기 필터 버튼과 전체 카드 렌더링)
  - `STATE.selectedLang` 변경 → `renderFilterButtons(STATE.allRepos)` 및 `renderProjects(filteredRepos)` 호출 (활성 필터 표시와 선택된 언어 카드만 리렌더링)

```text
[사용자 이벤트] (다크모드 클릭 / 필터 클릭 / API 호출 / 폼 입력)
       │
       ▼
[중앙 STATE 변경] (STATE.theme / STATE.selectedLang / STATE.allRepos 갱신)
       │
       ▼
[리렌더 제어 및 DOM 업데이트] (applyTheme / renderFilterButtons / renderProjects 선택 호출)

```

### 8. GitHub API 상태별 처리 및 에러 메시지 예시
`fetch` + `async/await` + `try/catch`로 비동기 상태를 4가지 UI로 분기했습니다.
- **로딩 상태:** 회전 스피너와 `"프로젝트를 불러오는 중..."` 안내 표시
- **성공 상태:** `filter`로 활성 저장소 선별 후 `map`으로 카드 컴포넌트 렌더링
- **빈 상태:** 표시할 저장소가 없을 때 `"표시할 프로젝트가 없습니다."` 안내
- **에러 상태 (재시도 버튼 포함):**
  - `403`: `"GitHub API 요청 한도(403)를 초과했습니다. 잠시 후 다시 시도해 주세요."`
  - `404`: `"GitHub 사용자 또는 저장소(404)를 찾을 수 없습니다."`
  - `5xx`: `"GitHub 서버 오류(5xx)가 발생했습니다. 잠시 후 다시 시도해 주세요."`
  - 네트워크 오류: `"네트워크 오류가 발생했습니다. 인터넷 연결을 확인해 주세요."`

## 스크린샷
<img width="477" height="408" alt="{4A210058-9138-4CDC-819F-0534542A61E3}" src="https://github.com/user-attachments/assets/96bc5846-308c-404a-82fa-25984dd95468" />
<img width="488" height="406" alt="{0B3B0966-1882-4F60-A721-2288C2D28D15}" src="https://github.com/user-attachments/assets/f312dbf1-f36e-4358-b75c-7c49e4db2206" />
<img width="952" height="407" alt="{ABEC717A-A7AC-40A1-A084-12360AD7009B}" src="https://github.com/user-attachments/assets/ee15fb07-4a73-4e82-894a-e2d105a1493a" />


