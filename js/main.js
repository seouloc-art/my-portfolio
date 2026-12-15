// ==========================================
// 1. 설정값 및 화면 요소(DOM) 찾아오기
// ==========================================
const GITHUB_USERNAME = 'seouloc-art';

const header = document.querySelector('#header');
const navLinks = document.querySelector('#nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const hamburgerBtn = document.querySelector('#hamburger-btn');
const themeToggleBtn = document.querySelector('#theme-toggle');
const scrollTopBtn = document.querySelector('#scroll-top-btn');
const sections = document.querySelectorAll('.section');

const projectsContainer = document.querySelector('#projects-container');

const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const messageError = document.querySelector('#message-error');
const formSuccess = document.querySelector('#form-success');

// ==========================================
// 2. 다크 모드 토글 & 새로고침 유지 (localStorage)
// ==========================================
// [보너스 4] 시스템 다크 모드 감지 아래 두 줄!
// ==========================================
// 중앙 상태 관리 (STATE)
// 앱 전체의 핵심 상태(테마, 저장소 목록, 선택 언어)를 한 객체로 모아
// 상태 추적·디버깅을 쉽게 하고 추후 React 상태 구조로 확장하기 편하게 관리합니다.
// ==========================================
const isSystemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const STATE = {
  theme: localStorage.getItem('theme') || (isSystemDark ? 'dark' : 'light'),
  allRepos: [],
  selectedLang: '전체',
};

const applyTheme = (theme) => {
  const isDark = theme === 'dark';
  // 속성(data-theme)과 클래스 토글(classList.toggle)을 함께 동기화
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.classList.toggle('dark', isDark);
  themeToggleBtn.textContent = isDark ? '☀️' : '🌙';
};

applyTheme(STATE.theme);

// HTML 인라인 onclick 대신 addEventListener를 사용하여
// 구조(HTML)와 동작(JS)을 분리(유지보수)하고 다중 이벤트 등록·중복 제어를 안전하게 처리합니다.
themeToggleBtn.addEventListener('click', () => {
  STATE.theme = STATE.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', STATE.theme);
  applyTheme(STATE.theme);
});

// ==========================================
// 3. 햄버거 메뉴 토글 & 부드러운 스크롤
// ==========================================
hamburgerBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

navItems.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
    // 모바일에서 메뉴를 누르면 메뉴 창 자동으로 닫기
    navLinks.classList.remove('active');
  });
});

// ==========================================
// 4. 스크롤 이벤트 (네비게이션 배경 + 맨 위로 버튼)
// ==========================================
window.addEventListener('scroll', () => {
  // 60px 이상 내리면 네비게이션 스타일 변경
  if (window.scrollY >= 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // 300px 이상 내리면 맨 위로 버튼 표시
  if (window.scrollY >= 300) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==========================================
// 5. 스크롤 애니메이션 (Intersection Observer)
// ==========================================
sections.forEach((section) => section.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);

sections.forEach((section) => observer.observe(section));

// ==========================================
// 6. Contact 폼 유효성 검사 (input + submit 이벤트)
// ==========================================
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const validateField = (input, errorEl, checkFn, errorMsg) => {
  const value = input.value.trim();
  if (!checkFn(value)) {
    errorEl.textContent = errorMsg;
    return false;
  }
  errorEl.textContent = '';
  return true;
};

// 글자를 입력할 때마다 실시간으로 검사
nameInput.addEventListener('input', () => {
  validateField(nameInput, nameError, (v) => v.length > 0, '이름을 입력해 주세요.');
});

emailInput.addEventListener('input', () => {
  validateField(emailInput, emailError, (v) => isValidEmail(v), '올바른 이메일 형식을 입력해 주세요.');
});

messageInput.addEventListener('input', () => {
  validateField(messageInput, messageError, (v) => v.length > 0, '메시지를 입력해 주세요.');
});

// 보내기 버튼 눌렀을 때 최종 검사
contactForm.addEventListener('submit', (event) => {
  event.preventDefault(); // 페이지 새로고침 막기

  const isNameOk = validateField(nameInput, nameError, (v) => v.length > 0, '이름을 입력해 주세요.');
  const isEmailOk = validateField(emailInput, emailError, (v) => isValidEmail(v), '올바른 이메일 형식을 입력해 주세요.');
  const isMessageOk = validateField(messageInput, messageError, (v) => v.length > 0, '메시지를 입력해 주세요.');

  if (isNameOk && isEmailOk && isMessageOk) {
    formSuccess.textContent = '메시지가 성공적으로 전송되었습니다! 감사합니다.';
    contactForm.reset();
  } else {
    formSuccess.textContent = '';
  }
});

// ==========================================
// 7. GitHub API 연동 + [보너스] 언어별 필터링
// ==========================================
const filtersContainer = document.querySelector('#project-filters');

const renderLoading = () => {
  projectsContainer.innerHTML = `
    <div class="status-box">
      <div class="spinner"></div>
      <p>프로젝트를 불러오는 중...</p>
    </div>
  `;
};

const renderError = (message) => {
  projectsContainer.innerHTML = `
    <div class="status-box">
      <p>${message}</p>
      <button id="retry-btn" class="btn primary" type="button">다시 시도</button>
    </div>
  `;

  const retryBtn = document.querySelector('#retry-btn');
  retryBtn.addEventListener('click', fetchProjects);
};

// 데이터 흐름: API 응답 배열 -> filter(조건 선별) -> map(개별 카드 컴포넌트 HTML 변환) -> DOM 렌더링
const createProjectCard = ({ name, description, html_url, stargazers_count, language }) => `
  <article class="project-card">
    <div>
      <h3><a href="${html_url}" target="_blank" rel="noopener noreferrer">${name}</a></h3>
      <p>${description || '설명이 등록되지 않은 저장소입니다.'}</p>
    </div>
    <div class="project-meta">
      <span>${language || '기타'}</span>
      <span>⭐ ${stargazers_count}</span>
    </div>
  </article>
`;

const renderProjects = (repos) => {
  if (repos.length === 0) {
    projectsContainer.innerHTML = `
      <div class="status-box">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>
    `;
    return;
  }

  // map을 사용해 데이터 배열을 독립된 카드 컴포넌트 마크업으로 1:1 변환
  projectsContainer.innerHTML = repos.map(createProjectCard).join('');
};

const renderFilterButtons = (repos) => {
  const languages = ['전체', ...new Set(repos.map(({ language }) => language || '기타'))];

  filtersContainer.innerHTML = languages
    .map((lang) => `
      <button class="filter-btn ${lang === STATE.selectedLang ? 'active' : ''}" data-lang="${lang}" type="button">
        ${lang}
      </button>
    `)
    .join('');
};

// 이벤트 위임(Event Delegation): 동적으로 생성되는 필터 버튼마다 리스너를 중복 등록하지 않고
// 부모 컨테이너(#project-filters)에 한 번만 등록해 메모리와 중복 실행을 제어합니다.
filtersContainer.addEventListener('click', (event) => {
  const btn = event.target.closest('.filter-btn');
  if (!btn) return;

  STATE.selectedLang = btn.dataset.lang;
  renderFilterButtons(STATE.allRepos);

  // filter로 선택된 언어에 해당하는 프로젝트만 추출
  const filteredRepos = STATE.selectedLang === '전체'
    ? STATE.allRepos
    : STATE.allRepos.filter(({ language }) => (language || '기타') === STATE.selectedLang);

  renderProjects(filteredRepos);
});

const fetchProjects = async () => {
  renderLoading();

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`
    );

    // HTTP 응답 상태 코드별 에러 메시지 세분화
    if (response.status === 403) {
      throw new Error('GitHub API 요청 한도(403)를 초과했습니다. 잠시 후 다시 시도해 주세요.');
    }
    if (response.status === 404) {
      throw new Error('GitHub 사용자 또는 저장소(404)를 찾을 수 없습니다.');
    }
    if (response.status >= 500) {
      throw new Error('GitHub 서버 오류(5xx)가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    }
    if (!response.ok) {
      throw new Error(`프로젝트를 불러올 수 없습니다. (오류 코드: ${response.status})`);
    }

    const repos = await response.json();
    // filter로 보관(archived)되지 않은 활성 저장소만 중앙 STATE에 저장
    STATE.allRepos = repos.filter(({ archived }) => !archived);

    renderFilterButtons(STATE.allRepos);
    renderProjects(STATE.allRepos);
  } catch (error) {
    renderError(error.message || '네트워크 오류가 발생했습니다. 인터넷 연결을 확인해 주세요.');
  }
};

fetchProjects();

// ==========================================
// [보너스 2] Hero 섹션 타이핑 효과
// ==========================================
const heroDesc = document.querySelector('.hero p');
const typingMessage = '차근차근 배우며 성장하는 개발자 지망생입니다.';
let typingIndex = 0;

const runTypingEffect = () => {
  if (typingIndex === 0) {
    heroDesc.textContent = '';
  }
  if (typingIndex < typingMessage.length) {
    heroDesc.textContent += typingMessage.charAt(typingIndex);
    typingIndex++;
    setTimeout(runTypingEffect, 80); // 숫자(80)가 작을수록 타자 속도가 빨라집니다
  }
};

runTypingEffect();