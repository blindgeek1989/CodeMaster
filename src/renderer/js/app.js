'use strict';

// ===== Module data =====
const MODULES = {
  git:                  window.gitModule,
  github:               window.githubModule,
  typescript:           window.typescriptModule,
  'async-js':           window.asyncJsModule,
  react:                window.reactModule,
  nextjs:               window.nextjsModule,
  nodejs:               window.nodejsModule,
  auth:                 window.authModule,
  postgresql:           window.postgresqlModule,
  deployment:           window.deploymentModule,
  redis:                window.redisModule,
  websockets:           window.websocketsModule,
  graphql:              window.graphqlModule,
  docker:               window.dockerModule,
  linux:                window.linuxModule,
  tailwind:             window.tailwindModule,
  mongodb:              window.mongodbModule,
  dsa:                  window.dsaModule,
  'state-management':   window.stateManagementModule,
  playwright:           window.playwrightModule,
  jest:                 window.jestModule,
  regex:                window.regexModule,
  'prompt-engineering': window.promptEngineeringModule,
  think:                window.thinkProgrammerModule,
  'prog-langs':         window.progLangsModule,
  html:                 window.htmlModule,
  css:                  window.cssModule,
  javascript:           window.jsModule,
  python:               window.pythonModule,
  sql:                  window.sqlModule,
  powershell:           window.powershellModule,
  aria:                 window.ariaModule,
  'scrum-intro':        window.scrumIntroModule,
  'scrum-master':       window.scrumMasterModule,
  'scrum-ai':           window.scrumMasterAIModule,
  'scrum-exam':         window.scrumExamPrepModule,
  go:                   window.goModule,
  csharp:               window.csharpModule,
  rust:                 window.rustModule,
  bash:                 window.bashModule,
  php:                  window.phpModule,
  fastapi:              window.fastapiModule,
  django:               window.djangoModule,
  pandas:               window.pandasModule,
  'machine-learning':   window.machineLearningModule,
  vue:                  window.vueModule,
  svelte:               window.svelteModule,
  pwa:                  window.pwaModule,
  kubernetes:           window.kubernetesModule,
  'github-actions':     window.githubActionsModule,
  terraform:            window.terraformModule,
  'accessible-ui':      window.accessibleUiModule,
  'a11y-testing':       window.a11yTestingModule,
  'llm-integration':    window.llmIntegrationModule,
  'system-design':      window.systemDesignModule,
  'tech-writing':       window.techWritingModule,
  freelancing:          window.freelancingModule,
};

// ===== Module metadata (icon, label, optional prereqs, category) =====
const MODULE_DEFS = [
  { id: 'think',                icon: '🧠', label: 'Think Like a Programmer', note: 'Start here',  category: 'beginner' },
  { id: 'prog-langs',           icon: '🌐', label: 'Programming Language Fundamentals',              category: 'beginner' },
  { id: 'html',                 icon: '📄', label: 'HTML',                                          category: 'beginner' },
  { id: 'css',                  icon: '🎨', label: 'CSS',                    prereqs: ['html'],      category: 'beginner' },
  { id: 'javascript',           icon: '⚡', label: 'JavaScript',             prereqs: ['html', 'css'], category: 'intermediate' },
  { id: 'python',               icon: '🐍', label: 'Python',                                        category: 'beginner' },
  { id: 'sql',                  icon: '🗄️', label: 'SQL',                                           category: 'beginner' },
  { id: 'powershell',           icon: '💻', label: 'PowerShell',                                    category: 'beginner' },
  { id: 'aria',                 icon: '♿', label: 'ARIA',                   prereqs: ['html'],      category: 'intermediate' },
  { id: 'git',                  icon: '🌿', label: 'Git & Version Control',                         category: 'beginner' },
  { id: 'github',               icon: '🐙', label: 'GitHub',                prereqs: ['git'],       category: 'intermediate' },
  { id: 'typescript',           icon: '🔷', label: 'TypeScript',            prereqs: ['javascript'], category: 'advanced' },
  { id: 'async-js',             icon: '⏳', label: 'Async JavaScript',      prereqs: ['javascript'], category: 'intermediate' },
  { id: 'react',                icon: '⚛️', label: 'React',                prereqs: ['javascript', 'async-js'], category: 'advanced' },
  { id: 'nextjs',               icon: '▲',  label: 'Next.js',               prereqs: ['react'],     category: 'advanced' },
  { id: 'nodejs',               icon: '🟢', label: 'Node.js & Express',     prereqs: ['javascript'], category: 'intermediate' },
  { id: 'auth',                 icon: '🔐', label: 'Authentication & Security', prereqs: ['nodejs', 'sql'], category: 'advanced' },
  { id: 'postgresql',           icon: '🐘', label: 'PostgreSQL & Real Databases', prereqs: ['nodejs', 'sql', 'auth'], category: 'advanced' },
  { id: 'deployment',           icon: '🚀', label: 'Deployment',                  prereqs: ['nodejs', 'auth', 'postgresql', 'git', 'github'], category: 'advanced' },
  { id: 'redis',                icon: '🔴', label: 'Redis & Caching',              prereqs: ['nodejs', 'postgresql'], category: 'advanced' },
  { id: 'websockets',           icon: '🔌', label: 'WebSockets & Real-Time Apps',  prereqs: ['nodejs', 'async-js', 'redis'], category: 'advanced' },
  { id: 'graphql',              icon: '◈',  label: 'GraphQL',                       prereqs: ['nodejs', 'postgresql', 'auth'], category: 'advanced' },
  { id: 'docker',               icon: '🐳', label: 'Docker & Containers',           prereqs: ['nodejs', 'deployment', 'git'], category: 'advanced' },
  { id: 'linux',                icon: '🐧', label: 'Linux & the Command Line',      prereqs: [],                               category: 'intermediate' },
  { id: 'tailwind',             icon: '💨', label: 'Tailwind CSS',                  prereqs: ['css', 'html'],                  category: 'intermediate' },
  { id: 'mongodb',              icon: '🍃', label: 'MongoDB',                        prereqs: ['nodejs'],                       category: 'advanced' },
  { id: 'dsa',                  icon: '📐', label: 'Data Structures & Algorithms',   prereqs: ['javascript'],                   category: 'advanced' },
  { id: 'state-management',     icon: '🗃️', label: 'State Management with React',   prereqs: ['react', 'async-js'],            category: 'advanced' },
  { id: 'playwright',           icon: '🎭', label: 'Testing with Playwright',        prereqs: ['javascript', 'nodejs'],         category: 'advanced' },
  { id: 'jest',                 icon: '🧪', label: 'Testing with Jest',     prereqs: ['javascript'], category: 'intermediate' },
  { id: 'regex',                icon: '🔍', label: 'Regular Expressions',   prereqs: ['javascript'], category: 'intermediate' },
  { id: 'prompt-engineering',   icon: '✨', label: 'Prompt Engineering',                            category: 'beginner' },
  { id: 'scrum-intro',          icon: '🔄', label: 'Intro to Scrum',                               category: 'beginner' },
  { id: 'scrum-master',         icon: '🏉', label: 'Scrum Master',          prereqs: ['scrum-intro'], category: 'intermediate' },
  { id: 'scrum-ai',             icon: '🤖', label: 'Scrum Master with AI',  prereqs: ['scrum-master'], category: 'advanced' },
  { id: 'scrum-exam',           icon: '📝', label: 'Scrum Exam Prep',       prereqs: ['scrum-master'], category: 'advanced' },
  { id: 'go',               icon: '🐹', label: 'Go (Golang)',                  prereqs: [],                                  category: 'intermediate' },
  { id: 'csharp',           icon: '🟦', label: 'C# (.NET)',                    prereqs: [],                                  category: 'intermediate' },
  { id: 'rust',             icon: '🦀', label: 'Rust',                         prereqs: ['javascript'],                      category: 'advanced' },
  { id: 'bash',             icon: '🐚', label: 'Bash Scripting',               prereqs: ['linux'],                           category: 'intermediate' },
  { id: 'php',              icon: '🐘', label: 'PHP',                          prereqs: ['html'],                            category: 'intermediate' },
  { id: 'fastapi',          icon: '🏃', label: 'FastAPI',                      prereqs: ['python'],                          category: 'intermediate' },
  { id: 'django',           icon: '🎸', label: 'Django',                       prereqs: ['python', 'sql'],                   category: 'intermediate' },
  { id: 'pandas',           icon: '🐼', label: 'Pandas & NumPy',               prereqs: ['python'],                          category: 'intermediate' },
  { id: 'machine-learning', icon: '📊', label: 'Machine Learning with Python', prereqs: ['python', 'pandas'],                category: 'advanced' },
  { id: 'vue',              icon: '💚', label: 'Vue.js',                        prereqs: ['javascript'],                      category: 'intermediate' },
  { id: 'svelte',           icon: '🔥', label: 'Svelte',                        prereqs: ['javascript'],                      category: 'intermediate' },
  { id: 'pwa',              icon: '📱', label: 'Progressive Web Apps',          prereqs: ['javascript', 'html'],              category: 'intermediate' },
  { id: 'kubernetes',       icon: '☸️', label: 'Kubernetes',                    prereqs: ['docker'],                          category: 'advanced' },
  { id: 'github-actions',   icon: '⚙️', label: 'GitHub Actions',                prereqs: ['git', 'github'],                   category: 'intermediate' },
  { id: 'terraform',        icon: '🧱', label: 'Terraform',                     prereqs: ['deployment', 'linux'],             category: 'advanced' },
  { id: 'accessible-ui',    icon: '🎯', label: 'Accessible UI Components',      prereqs: ['html', 'aria'],                    category: 'intermediate' },
  { id: 'a11y-testing',     icon: '🔬', label: 'Web Accessibility Testing',     prereqs: ['html', 'aria'],                    category: 'intermediate' },
  { id: 'llm-integration',  icon: '🧠', label: 'LLM & AI Integration',          prereqs: ['javascript', 'async-js'],          category: 'advanced' },
  { id: 'system-design',    icon: '🏗️', label: 'System Design',                 prereqs: ['nodejs', 'postgresql', 'redis'],   category: 'advanced' },
  { id: 'tech-writing',     icon: '✍️', label: 'Technical Writing',              prereqs: [],                                  category: 'beginner' },
  { id: 'freelancing',      icon: '💼', label: 'Freelancing as a Developer',     prereqs: [],                                  category: 'beginner' },
];

// ===== Learning goals =====
const LEARNING_GOALS = [
  {
    id: 'personal-website',
    icon: '🌐',
    label: 'Personal Website / Portfolio',
    description: 'Build a site to showcase who you are and what you do.',
    modules: ['html', 'css', 'javascript', 'git', 'github'],
    milestones: [
      { afterModule: 'html',       title: 'Your First Page',     prompt: 'Build an HTML page with your name, a short bio, and a list of your skills or hobbies.' },
      { afterModule: 'css',        title: 'Make It Look Good',   prompt: 'Add a colour scheme, choose fonts, and lay out your page so it looks polished.' },
      { afterModule: 'javascript', title: 'Add Interactivity',   prompt: 'Add a dark mode toggle, an image gallery, or a contact form with client-side validation.' },
      { afterModule: 'github',     title: 'Go Live',             prompt: 'Push your project to GitHub and enable GitHub Pages so it has a real, shareable URL.' },
    ],
  },
  {
    id: 'interactive-web-app',
    icon: '⚡',
    label: 'Interactive Web App',
    description: 'Build a dynamic app that fetches data and responds to users in real time.',
    modules: ['html', 'css', 'javascript', 'async-js', 'git', 'github'],
    milestones: [
      { afterModule: 'javascript', title: 'Build the UI',        prompt: 'Create a to-do list or note-taking app with add, edit, and delete functionality using vanilla JS.' },
      { afterModule: 'async-js',   title: 'Fetch Real Data',     prompt: 'Replace any mock data with a live public API — weather, quotes, GitHub repos, or similar.' },
      { afterModule: 'github',     title: 'Ship It',             prompt: 'Deploy your app to GitHub Pages or Netlify and share the live link.' },
    ],
  },
  {
    id: 'automation',
    icon: '🤖',
    label: 'Automate Tasks & Scripts',
    description: 'Write scripts that save time on repetitive tasks.',
    modules: ['think', 'python', 'powershell', 'git'],
    milestones: [
      { afterModule: 'python',     title: 'Your First Script',   prompt: 'Write a Python script that renames files in a folder, generates a report from a CSV, or scrapes a web page.' },
      { afterModule: 'powershell', title: 'Windows Automation',  prompt: 'Write a PowerShell script that automates a task you do manually every day.' },
      { afterModule: 'git',        title: 'Back It Up',          prompt: 'Version-control your scripts in a Git repository with a good README.' },
    ],
  },
  {
    id: 'backend-api',
    icon: '🟢',
    label: 'Backend / Server-Side App',
    description: 'Build an API or server that powers web and mobile clients.',
    modules: ['javascript', 'async-js', 'nodejs', 'sql', 'auth', 'postgresql', 'git', 'github', 'deployment', 'redis', 'websockets', 'linux', 'playwright'],
    milestones: [
      { afterModule: 'nodejs',     title: 'Your First API',      prompt: 'Build an Express API with at least two routes that return JSON data.' },
      { afterModule: 'sql',        title: 'Add a Database',      prompt: 'Connect your API to a SQLite database and persist data across restarts.' },
      { afterModule: 'auth',       title: 'Lock It Down',        prompt: 'Add JWT-based registration and login to your API. Protect your data routes so only authenticated users can access their own records.' },
      { afterModule: 'postgresql', title: 'Make It Persistent',  prompt: 'Replace in-memory storage with a PostgreSQL database. Write migration files for your tables, update your data-access layer to use parameterized queries, and confirm data survives a server restart.' },
      { afterModule: 'deployment',  title: 'Deploy It',           prompt: 'Push your project to GitHub, deploy to Railway or Render with DATABASE_URL and secrets set in the dashboard, run migrations as a release command, and confirm GET /health returns { "status": "ok" } on the live URL. Set up a GitHub Actions workflow so tests run on every push.' },
      { afterModule: 'redis',       title: 'Make It Fast',        prompt: 'Add Redis caching to your deployed API. Cache the most frequently read endpoint with a 5-minute TTL, invalidate the cache on every write, add a Redis-backed rate limiter to your /auth routes, and confirm GET /health reports both database and redis as connected.' },
      { afterModule: 'websockets',  title: 'Make It Live',        prompt: 'Add Socket.io to your API. Authenticate connections with the same JWT, broadcast note changes to all of a user\'s open tabs, show a live online-user count, and install the Redis adapter so events work across multiple server processes.' },
      { afterModule: 'linux',       title: 'Own Your Server',     prompt: 'SSH into your production VPS (or provision a free Oracle Cloud instance). Create a non-root deploy user, enable firewall rules (allow 22, 80, 443 only), write a systemd service for your API, and add a cron job that backs up /var/app daily.' },
      { afterModule: 'playwright',  title: 'Ship with Confidence',prompt: 'Write a Playwright E2E test suite with at least 5 tests covering registration, login, create/edit/delete a note, and an accessibility scan of each page. Add the suite to your GitHub Actions workflow so it runs on every pull request.' },
    ],
  },
  {
    id: 'data-analysis',
    icon: '📊',
    label: 'Data Analysis & Databases',
    description: 'Query, analyse, and visualise data using Python and SQL.',
    modules: ['think', 'python', 'sql', 'git'],
    milestones: [
      { afterModule: 'python',     title: 'Analyse a Dataset',   prompt: 'Load a CSV file, clean it, and calculate summary statistics using Python.' },
      { afterModule: 'sql',        title: 'Query Real Data',     prompt: 'Write SQL queries that answer 5 interesting questions about a dataset of your choice.' },
      { afterModule: 'git',        title: 'Share Your Work',     prompt: 'Publish your analysis scripts or notebook to GitHub with a README explaining your findings.' },
    ],
  },
  {
    id: 'career-tech',
    icon: '💼',
    label: 'Break Into Tech',
    description: 'Build a solid foundation for a career in web development.',
    modules: ['think', 'html', 'css', 'javascript', 'git', 'github', 'aria'],
    milestones: [
      { afterModule: 'javascript', title: 'Portfolio Project',   prompt: 'Build a 3-page portfolio site using HTML, CSS, and vanilla JS with at least one interactive feature.' },
      { afterModule: 'aria',       title: 'Accessible Portfolio',prompt: 'Audit your portfolio with a screen reader and fix any accessibility issues you find.' },
      { afterModule: 'github',     title: 'Professional Presence', prompt: 'Push all your projects to GitHub with good READMEs and pin the best ones to your profile.' },
    ],
  },
];

// ===== Diagnostic quiz questions =====
const DIAGNOSTIC_QUESTIONS = [
  {
    area: 'programming',
    question: 'What is a function in programming?',
    options: ['A type of variable that stores numbers', 'A reusable block of code that performs a specific task', 'A rule for how text looks on screen', 'A connection to an external server'],
    answer: 1,
  },
  {
    area: 'programming',
    question: 'What does a loop do?',
    options: ['Stops execution of the program', 'Repeats a block of code while a condition is true', 'Defines a new variable', 'Connects two files together'],
    answer: 1,
  },
  {
    area: 'html',
    question: 'Which HTML element defines the most important heading on a page?',
    options: ['<div>', '<header>', '<h1>', '<title>'],
    answer: 2,
  },
  {
    area: 'html',
    question: 'What does the alt attribute on an <img> element do?',
    options: ['Sets the image file path', 'Sets the tooltip shown on hover', 'Describes the image for screen readers and when the image cannot load', 'Controls the image size'],
    answer: 2,
  },
  {
    area: 'css',
    question: 'Which CSS property changes the text colour?',
    options: ['font-color', 'text-color', 'foreground', 'color'],
    answer: 3,
  },
  {
    area: 'css',
    question: 'What does display: flex do to a container?',
    options: ['Hides the element', 'Makes children stack into a flexible row or column layout', 'Makes the element fill the full viewport', 'Applies a grid layout'],
    answer: 1,
  },
  {
    area: 'javascript',
    question: 'What does const mean in JavaScript?',
    options: ['The variable can be changed freely', 'The variable is only available inside loops', 'The variable cannot be reassigned after declaration', 'The variable is a constant number type'],
    answer: 2,
  },
  {
    area: 'javascript',
    question: 'What does document.getElementById(\'btn\') return?',
    options: ['All elements with id="btn"', 'A new element with that id', 'The first element in the document with id="btn"', 'The text content of #btn'],
    answer: 2,
  },
  {
    area: 'git',
    question: 'What does git commit do?',
    options: ['Uploads your code to GitHub', 'Downloads the latest changes from a remote', 'Saves a snapshot of your staged changes to the local repository', 'Creates a new branch'],
    answer: 2,
  },
  {
    area: 'web',
    question: 'What is the difference between HTML and CSS?',
    options: ['They are the same technology with different names', 'HTML structures and describes content; CSS controls its visual presentation', 'CSS structures content; HTML styles it', 'HTML is for server code; CSS runs in the browser'],
    answer: 1,
  },
];

// ===== Languages that support real code execution =====
const EXECUTABLE_LANGUAGES = new Set(['python', 'sql', 'powershell']);

// ===== Active category filter for welcome screen =====
let activeCategory = 'all';

// ===== State =====
let state = {
  activeModuleId: null,
  currentLessonIndex: -1,   // -1 = module intro screen
  completedLessons: {},      // { moduleId: Set<number> }
  activeGoal: null,          // goalId or null
};

// ===== DOM refs =====
const mainContent  = document.getElementById('main-content');
const announcer    = document.getElementById('sr-announcer');
const searchInput  = document.getElementById('lesson-search');
const searchResults = document.getElementById('search-results');
const searchStatus  = document.getElementById('search-status');
const bookmarksPanel       = document.getElementById('bookmarks-panel');
const bookmarksToggleBtn   = document.getElementById('bookmarks-toggle-btn');
const bookmarksList        = document.getElementById('bookmarks-list');
const homeBtn              = document.getElementById('home-btn');

// ===== Announce to screen reader =====
function announce(message) {
  announcer.textContent = '';
  setTimeout(() => { announcer.textContent = message; }, 150);
}

function focusMainHeading() {
  const h = mainContent.querySelector('h1, h2');
  if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: false }); }
}

// ===== SEARCH ===== --------------------------------------------------------

function buildSearchIndex() {
  const index = [];
  Object.entries(MODULES).forEach(([moduleId, mod]) => {
    if (!mod) return;
    mod.lessons.forEach((lesson, i) => {
      index.push({
        moduleId,
        navId: moduleId,
        lessonIndex: i,
        moduleName: mod.title,
        lessonTitle: lesson.title,
        searchText: (lesson.title + ' ' + (lesson.content || '')).toLowerCase(),
      });
    });
  });
  return index;
}

const searchIndex = buildSearchIndex();

function getExcerpt(lesson, query) {
  const content = lesson.content || '';
  const lower = content.toLowerCase();
  const pos = lower.indexOf(query.toLowerCase());
  if (pos === -1) return content.slice(0, 100);
  const start = Math.max(0, pos - 40);
  const end = Math.min(content.length, pos + 80);
  return (start > 0 ? '…' : '') + content.slice(start, end).trim() + (end < content.length ? '…' : '');
}

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim();
  if (q.length < 2) {
    searchResults.hidden = true;
    searchResults.innerHTML = '';
    searchStatus.textContent = '';
    return;
  }
  const lower = q.toLowerCase();
  const hits = searchIndex.filter(e => e.searchText.includes(lower)).slice(0, 12);

  searchResults.innerHTML = '';
  if (hits.length === 0) {
    const li = document.createElement('li');
    li.className = 'search-result-item';
    li.textContent = 'No results found.';
    li.style.padding = '0.6rem 0.85rem';
    li.style.color = 'var(--text-muted)';
    li.style.fontSize = '0.85rem';
    searchResults.appendChild(li);
  } else {
    const mod = Object.values(MODULES).find(m => m && m.lessons);
    hits.forEach(hit => {
      const li = document.createElement('li');
      li.className = 'search-result-item';
      li.setAttribute('role', 'option');

      const btn = document.createElement('button');
      btn.className = 'search-result-btn';

      const moduleSpan = document.createElement('span');
      moduleSpan.className = 'search-result-module';
      moduleSpan.textContent = hit.moduleName;

      const titleSpan = document.createElement('span');
      titleSpan.className = 'search-result-title';
      titleSpan.textContent = hit.lessonTitle;

      const srcMod = MODULES[hit.moduleId];
      const excerpt = srcMod ? getExcerpt(srcMod.lessons[hit.lessonIndex], q) : '';
      const excerptSpan = document.createElement('span');
      excerptSpan.className = 'search-result-excerpt';
      excerptSpan.textContent = excerpt;

      btn.appendChild(moduleSpan);
      btn.appendChild(titleSpan);
      btn.appendChild(excerptSpan);

      btn.setAttribute('aria-label', `${hit.lessonTitle} in ${hit.moduleName}`);

      btn.addEventListener('click', () => {
        searchResults.hidden = true;
        searchInput.value = '';
        searchStatus.textContent = '';
        showLesson(hit.moduleId, hit.lessonIndex);
      });

      li.appendChild(btn);
      searchResults.appendChild(li);
    });
  }
  searchResults.hidden = false;
  const count = hits.length;
  searchStatus.textContent = count === 0 ? 'No results.' : `${count} result${count !== 1 ? 's' : ''} for "${q}"`;
});

// Close search results when focus leaves the search area
searchInput.addEventListener('blur', () => {
  setTimeout(() => {
    if (!searchResults.contains(document.activeElement)) {
      searchResults.hidden = true;
    }
  }, 150);
});

// ===== BOOKMARKS ===== ------------------------------------------------------

const BOOKMARKS_KEY = 'codemaster-bookmarks';

function loadBookmarks() {
  try { return JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '[]'); }
  catch { return []; }
}

function saveBookmarks(arr) {
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(arr));
}

function isBookmarked(moduleId, lessonIndex) {
  return loadBookmarks().some(b => b.moduleId === moduleId && b.lessonIndex === lessonIndex);
}

function toggleBookmark(moduleId, lessonIndex) {
  const bookmarks = loadBookmarks();
  const idx = bookmarks.findIndex(b => b.moduleId === moduleId && b.lessonIndex === lessonIndex);
  if (idx !== -1) {
    bookmarks.splice(idx, 1);
    saveBookmarks(bookmarks);
    return false;
  }
  const mod = MODULES[moduleId];
  if (!mod) return false;
  const lesson = mod.lessons[lessonIndex];
  if (!lesson) return false;
  bookmarks.push({ moduleId, lessonIndex, moduleTitle: mod.title, lessonTitle: lesson.title });
  saveBookmarks(bookmarks);
  return true;
}

function renderBookmarksSidebar() {
  const bookmarks = loadBookmarks();
  bookmarksList.innerHTML = '';
  if (bookmarks.length === 0) {
    bookmarksPanel.hidden = true;
    bookmarksToggleBtn.setAttribute('aria-expanded', 'false');
    return;
  }
  bookmarks.forEach(({ moduleId, lessonIndex, lessonTitle }) => {
    const li = document.createElement('li');
    li.className = 'bookmark-item';

    const navBtn = document.createElement('button');
    navBtn.className = 'bookmark-nav-btn';
    navBtn.textContent = lessonTitle;
    navBtn.setAttribute('aria-label', `Go to bookmarked lesson: ${lessonTitle}`);
    navBtn.addEventListener('click', () => showLesson(moduleId, lessonIndex));

    const removeBtn = document.createElement('button');
    removeBtn.className = 'bookmark-remove-btn';
    removeBtn.textContent = '×';
    removeBtn.setAttribute('aria-label', `Remove bookmark: ${lessonTitle}`);
    removeBtn.addEventListener('click', () => {
      toggleBookmark(moduleId, lessonIndex);
      renderBookmarksSidebar();
      announce(`Bookmark removed: ${lessonTitle}`);
    });

    li.appendChild(navBtn);
    li.appendChild(removeBtn);
    bookmarksList.appendChild(li);
  });
}

// ===== QUIZ HISTORY ===== ---------------------------------------------------

const QUIZ_HISTORY_KEY = 'codemaster-quiz-history';

function getQuizHistory(moduleId, lessonIndex) {
  try {
    const all = JSON.parse(localStorage.getItem(QUIZ_HISTORY_KEY) || '{}');
    return all[`${moduleId}:${lessonIndex}`] || { attempts: 0, best: null, last: null };
  } catch { return { attempts: 0, best: null, last: null }; }
}

function recordQuizResult(moduleId, lessonIndex, score, total) {
  try {
    const all = JSON.parse(localStorage.getItem(QUIZ_HISTORY_KEY) || '{}');
    const key = `${moduleId}:${lessonIndex}`;
    const prev = all[key] || { attempts: 0, best: null, last: null };
    const pct = Math.round((score / total) * 100);
    all[key] = {
      attempts: prev.attempts + 1,
      best: prev.best === null ? pct : Math.max(prev.best, pct),
      last: pct,
    };
    localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(all));
  } catch { /* storage unavailable */ }
}

function buildQuizHistoryWidget(moduleId, lessonIndex) {
  const hist = getQuizHistory(moduleId, lessonIndex);
  if (hist.attempts === 0) return null;

  const section = document.createElement('div');
  section.className = 'quiz-history-section';
  section.setAttribute('aria-label', 'Quiz history');

  const title = document.createElement('div');
  title.className = 'quiz-history-title';
  title.textContent = 'Your quiz history';
  section.appendChild(title);

  const stats = document.createElement('div');
  stats.className = 'quiz-history-stats';

  const addStat = (label, value, passing) => {
    const wrap = document.createElement('div');
    wrap.className = 'quiz-history-stat';
    const lbl = document.createElement('span');
    lbl.className = 'quiz-history-stat-label';
    lbl.textContent = label;
    const val = document.createElement('span');
    val.className = 'quiz-history-stat-value' + (passing === true ? ' passing' : passing === false ? ' failing' : '');
    val.textContent = value;
    wrap.appendChild(lbl);
    wrap.appendChild(val);
    stats.appendChild(wrap);
  };

  addStat('Attempts', hist.attempts);
  addStat('Best score', hist.best + '%', hist.best >= 80);
  addStat('Last score', hist.last + '%', hist.last >= 80);

  section.appendChild(stats);
  return section;
}

// ===== TIMED EXAM MODE ===== ------------------------------------------------

const EXAM_MODULE_IDS = new Set(['scrum-exam']);
const EXAM_DURATION_SECONDS = 60 * 60; // 60 minutes
const EXAM_PASS_THRESHOLD = 0.85;

function isExamLesson(moduleId, lessonIndex) {
  if (!EXAM_MODULE_IDS.has(moduleId)) return false;
  const mod = MODULES[moduleId];
  if (!mod) return false;
  const lesson = mod.lessons[lessonIndex];
  return lesson && lesson.quiz && lesson.quiz.length >= 20;
}

function showTimedExam(moduleId, lessonIndex) {
  const mod = MODULES[moduleId];
  const lesson = mod.lessons[lessonIndex];
  const questions = lesson.quiz;

  mainContent.innerHTML = '';
  announce('Timed exam started. 60 minutes remaining.');

  // Timer bar
  const timerBar = document.createElement('div');
  timerBar.className = 'exam-timer-bar';
  timerBar.setAttribute('role', 'timer');
  timerBar.setAttribute('aria-label', 'Exam timer');

  const timerLabel = document.createElement('span');
  timerLabel.className = 'exam-timer-label';
  timerLabel.textContent = 'Time remaining';

  const timerDisplay = document.createElement('span');
  timerDisplay.className = 'exam-timer-display';
  timerDisplay.setAttribute('aria-live', 'off');
  timerDisplay.id = 'exam-timer-display';

  const progressText = document.createElement('span');
  progressText.className = 'exam-progress-text';
  progressText.textContent = `${questions.length} questions`;

  timerBar.appendChild(timerLabel);
  timerBar.appendChild(timerDisplay);
  timerBar.appendChild(progressText);
  mainContent.appendChild(timerBar);

  // Questions wrap
  const wrap = document.createElement('div');
  wrap.className = 'exam-mode-wrap';

  const h1 = document.createElement('h1');
  h1.className = 'module-title';
  h1.textContent = lesson.title;
  h1.setAttribute('tabindex', '-1');
  wrap.appendChild(h1);

  // Build question blocks — store selected answers
  const answers = new Array(questions.length).fill(null);
  const radioGroups = [];

  questions.forEach((q, qi) => {
    const block = document.createElement('div');
    block.className = 'exam-question-block';
    block.id = `exam-q-${qi}`;

    const num = document.createElement('div');
    num.className = 'exam-question-num';
    num.textContent = `Question ${qi + 1} of ${questions.length}`;

    const text = document.createElement('p');
    text.className = 'exam-question-text';
    text.textContent = q.question;

    const optList = document.createElement('ul');
    optList.className = 'exam-options';
    optList.setAttribute('role', 'group');
    optList.setAttribute('aria-labelledby', `exam-q-label-${qi}`);
    text.id = `exam-q-label-${qi}`;

    const groupRadios = [];
    q.options.forEach((opt, oi) => {
      const li = document.createElement('li');
      const label = document.createElement('label');
      label.className = 'exam-option-label';

      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = `exam-q-${qi}`;
      radio.value = opt;
      radio.addEventListener('change', () => { answers[qi] = opt; });

      label.appendChild(radio);
      label.appendChild(document.createTextNode(opt));
      li.appendChild(label);
      optList.appendChild(li);
      groupRadios.push(radio);
    });

    radioGroups.push(groupRadios);
    block.appendChild(num);
    block.appendChild(text);
    block.appendChild(optList);
    wrap.appendChild(block);
  });

  // Submit button
  const submitWrap = document.createElement('div');
  submitWrap.className = 'exam-submit-wrap';
  const submitBtn = document.createElement('button');
  submitBtn.className = 'btn-start';
  submitBtn.textContent = 'Submit Exam';
  submitBtn.addEventListener('click', () => finishExam(moduleId, lessonIndex, questions, answers, secondsLeft));
  submitWrap.appendChild(submitBtn);
  wrap.appendChild(submitWrap);
  mainContent.appendChild(wrap);

  // Focus heading
  h1.focus();

  // Timer
  let secondsLeft = EXAM_DURATION_SECONDS;
  const announcedAt = new Set();

  const formatTime = s => {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  };

  timerDisplay.textContent = formatTime(secondsLeft);

  const timerInterval = setInterval(() => {
    secondsLeft--;
    timerDisplay.textContent = formatTime(secondsLeft);

    if (secondsLeft <= 300 && !announcedAt.has(300)) {
      announcedAt.add(300); announce('5 minutes remaining on the exam.');
      timerDisplay.classList.add('warning');
    }
    if (secondsLeft <= 60 && !announcedAt.has(60)) {
      announcedAt.add(60); announce('1 minute remaining on the exam.');
      timerDisplay.classList.remove('warning');
      timerDisplay.classList.add('critical');
    }
    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      announce('Time is up. Submitting exam.');
      finishExam(moduleId, lessonIndex, questions, answers, 0);
    }
  }, 1000);

  // Store interval ref so finishExam can clear it
  mainContent.dataset.examInterval = timerInterval;
}

function finishExam(moduleId, lessonIndex, questions, answers, secondsLeft) {
  const interval = mainContent.dataset.examInterval;
  if (interval) clearInterval(parseInt(interval, 10));

  let correct = 0;
  questions.forEach((q, i) => { if (answers[i] === q.answer) correct++; });
  const total = questions.length;
  const pct = Math.round((correct / total) * 100);
  const passed = correct / total >= EXAM_PASS_THRESHOLD;

  recordQuizResult(moduleId, lessonIndex, correct, total);

  mainContent.innerHTML = '';

  const results = document.createElement('div');
  results.className = 'exam-results';

  const h1 = document.createElement('h1');
  h1.className = 'module-title';
  h1.setAttribute('tabindex', '-1');
  h1.textContent = passed ? 'Exam Passed!' : 'Keep Practising';
  results.appendChild(h1);

  const score = document.createElement('div');
  score.className = `exam-results-score ${passed ? 'pass' : 'fail'}`;
  score.textContent = `${pct}%`;
  results.appendChild(score);

  const verdict = document.createElement('p');
  verdict.className = 'exam-results-verdict';
  verdict.textContent = `${correct} of ${total} correct`;
  results.appendChild(verdict);

  const detail = document.createElement('p');
  detail.className = 'exam-results-detail';
  detail.textContent = passed
    ? 'You met the PSM I passing threshold of 85%. Well done!'
    : `The PSM I passing threshold is 85% (${Math.ceil(total * EXAM_PASS_THRESHOLD)} correct). Review the lessons and try again.`;
  results.appendChild(detail);

  // Breakdown
  const breakdown = document.createElement('div');
  breakdown.className = 'exam-results-breakdown';
  const breakTitle = document.createElement('div');
  breakTitle.className = 'exam-results-breakdown-title';
  breakTitle.textContent = 'Question breakdown';
  breakdown.appendChild(breakTitle);

  questions.forEach((q, i) => {
    const wasCorrect = answers[i] === q.answer;
    const row = document.createElement('div');
    row.className = 'exam-result-item';

    const icon = document.createElement('span');
    icon.className = 'exam-result-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = wasCorrect ? '✓' : '✗';

    const qText = document.createElement('span');
    qText.className = 'exam-result-question';
    qText.textContent = `Q${i + 1}: ${q.question.slice(0, 80)}${q.question.length > 80 ? '…' : ''}`;

    const ans = document.createElement('span');
    ans.className = 'exam-result-answer';
    ans.textContent = wasCorrect ? 'Correct' : `Your: ${answers[i] || 'No answer'} | Correct: ${q.answer}`;

    row.appendChild(icon);
    row.appendChild(qText);
    row.appendChild(ans);
    breakdown.appendChild(row);
  });
  results.appendChild(breakdown);

  // Actions
  const actionsDiv = document.createElement('div');
  actionsDiv.style.display = 'flex';
  actionsDiv.style.gap = '1rem';
  actionsDiv.style.justifyContent = 'center';

  const retryBtn = document.createElement('button');
  retryBtn.className = 'btn-start';
  retryBtn.textContent = 'Retake Exam';
  retryBtn.addEventListener('click', () => showTimedExam(moduleId, lessonIndex));

  const moduleBtn = document.createElement('button');
  moduleBtn.className = 'btn-primary';
  moduleBtn.textContent = 'Back to Module';
  moduleBtn.addEventListener('click', () => loadModule(moduleId));

  actionsDiv.appendChild(retryBtn);
  actionsDiv.appendChild(moduleBtn);
  results.appendChild(actionsDiv);

  mainContent.appendChild(results);
  h1.focus();
  announce(`Exam complete. You scored ${pct}%. ${passed ? 'You passed!' : 'You did not pass this time.'}`);
}

// ===== Build sidebar =====
function buildSidebar() {
  const defs = MODULE_DEFS;

  moduleNav.innerHTML = '';
  defs.forEach(({ id, icon, label }) => {
    const li = document.createElement('li');
    li.className = 'module-nav-item';
    li.id = `nav-item-${id}`;

    const btn = document.createElement('button');
    btn.className = 'module-nav-btn';
    btn.dataset.module = id;
    btn.setAttribute('aria-expanded', 'false');

    const iconSpan = document.createElement('span');
    iconSpan.className = 'module-icon';
    iconSpan.setAttribute('aria-hidden', 'true');
    iconSpan.textContent = icon;
    btn.appendChild(iconSpan);
    btn.appendChild(document.createTextNode(label));

    btn.addEventListener('click', () => {
      loadModule(id);
    });

    // Collapse lesson list when focus leaves the entire nav item (Tab or Shift+Tab)
    li.addEventListener('focusout', (e) => {
      if (!li.contains(e.relatedTarget)) {
        const ul = li.querySelector('.module-lessons');
        if (ul) ul.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    const lessonUl = buildLessonList(id);
    li.appendChild(btn);
    li.appendChild(lessonUl);
    moduleNav.appendChild(li);
  });
}

function buildLessonList(moduleNavId) {
  const ul = document.createElement('ul');
  ul.className = 'module-lessons';
  ul.id = `lessons-${moduleNavId}`;

  const mod = MODULES[moduleNavId];
  if (!mod) return ul;

  mod.lessons.forEach((lesson, i) => {
    const li  = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = 'lesson-nav-btn';
    btn.textContent = lesson.title;
    btn.dataset.lessonIndex = i;
    btn.dataset.moduleId    = moduleNavId;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      showLesson(moduleNavId, i);
    });
    li.appendChild(btn);
    ul.appendChild(li);
  });

  return ul;
}

function openLessonList(li, btn, moduleId) {
  document.querySelectorAll('.module-lessons.open').forEach(el => el.classList.remove('open'));
  document.querySelectorAll('.module-nav-btn[aria-expanded="true"]').forEach(el => el.setAttribute('aria-expanded', 'false'));
  const ul = li.querySelector('.module-lessons');
  if (ul) { ul.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
}

function updateSidebarActive(moduleId, lessonIndex) {
  document.querySelectorAll('.module-nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.module === moduleId);
  });

  document.querySelectorAll('.lesson-nav-btn').forEach(btn => {
    const match = btn.dataset.moduleId === moduleId &&
                  parseInt(btn.dataset.lessonIndex) === lessonIndex;
    btn.classList.toggle('active', match);
  });
}

// ===== Load module → show intro =====
function loadModule(moduleId) {
  state.activeModuleId    = moduleId;
  state.currentLessonIndex = -1;
  if (!state.completedLessons[moduleId]) state.completedLessons[moduleId] = new Set();

  const mod = MODULES[moduleId];
  if (!mod) return;

  document.querySelectorAll('.module-nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.module === moduleId);
  });
  document.querySelectorAll('.lesson-nav-btn').forEach(btn => btn.classList.remove('active'));

  mainContent.innerHTML = '';

  // Badge
  const badge = document.createElement('span');
  badge.className = 'module-badge';
  badge.textContent = mod.title;

  // Title
  const h1 = document.createElement('h1');
  h1.className = 'module-title';
  h1.id = 'module-title';
  h1.textContent = mod.title;

  // Description
  const desc = document.createElement('p');
  desc.className = 'module-description';
  desc.textContent = mod.description;

  const header = document.createElement('header');
  header.className = 'module-header';
  header.appendChild(badge);
  header.appendChild(h1);
  header.appendChild(desc);
  mainContent.appendChild(header);

  // Goal path context banner
  if (state.activeGoal) {
    const goal = LEARNING_GOALS.find(g => g.id === state.activeGoal);
    if (goal) {
      const stepIdx = goal.modules.indexOf(moduleId);
      if (stepIdx !== -1) {
        const ctxBanner = document.createElement('div');
        ctxBanner.className = 'goal-context-banner';
        ctxBanner.setAttribute('role', 'note');
        const ctxText = document.createElement('span');
        ctxText.textContent = `${goal.icon} ${goal.label} — Step ${stepIdx + 1} of ${goal.modules.length}`;
        const pathLink = document.createElement('button');
        pathLink.className = 'link-btn';
        pathLink.textContent = 'View full path';
        pathLink.addEventListener('click', () => showGoalPath(state.activeGoal));
        ctxBanner.appendChild(ctxText);
        ctxBanner.appendChild(pathLink);
        mainContent.appendChild(ctxBanner);
      }
    }
  }

  // Prerequisites notice
  const def = MODULE_DEFS.find(d => d.id === moduleId);
  if (def && def.prereqs && def.prereqs.length > 0) {
    const prereqDiv = document.createElement('div');
    prereqDiv.className = 'prereq-notice';
    prereqDiv.setAttribute('role', 'note');
    const label = document.createElement('span');
    label.textContent = 'Recommended first: ';
    prereqDiv.appendChild(label);
    def.prereqs.forEach((prereqId, i) => {
      const prereqDef = MODULE_DEFS.find(d => d.id === prereqId);
      if (!prereqDef) return;
      if (i > 0) prereqDiv.appendChild(document.createTextNode(' and '));
      const btn = document.createElement('button');
      btn.className = 'prereq-link';
      btn.textContent = prereqDef.label;
      btn.addEventListener('click', () => loadModule(prereqId));
      prereqDiv.appendChild(btn);
    });
    mainContent.appendChild(prereqDiv);
  }

  // Objectives & Goals
  const og = document.createElement('div');
  og.className = 'objectives-goals';
  og.appendChild(buildInfoCard('Learning Objectives', mod.objectives, 'objectives'));
  og.appendChild(buildInfoCard('Goals', mod.goals, 'goals'));
  mainContent.appendChild(og);

  // Lesson list overview
  const overviewSection = document.createElement('section');
  overviewSection.setAttribute('aria-label', 'Lessons in this module');
  overviewSection.className = 'lesson-overview';

  const overviewTitle = document.createElement('h2');
  overviewTitle.className = 'section-label';
  const completedCount = state.completedLessons[moduleId] ? state.completedLessons[moduleId].size : 0;
  overviewTitle.textContent = completedCount > 0
    ? `${mod.lessons.length} Lessons — ${completedCount} of ${mod.lessons.length} complete`
    : `${mod.lessons.length} Lessons`;
  overviewSection.appendChild(overviewTitle);

  const lessonList = document.createElement('ol');
  lessonList.className = 'lesson-overview-list';

  mod.lessons.forEach((lesson, i) => {
    const li   = document.createElement('li');
    const btn  = document.createElement('button');
    btn.className = 'lesson-overview-btn';
    btn.textContent = lesson.title;
    const done = state.completedLessons[moduleId] && state.completedLessons[moduleId].has(i);
    if (done) {
      btn.classList.add('completed');
      btn.setAttribute('aria-label', `${lesson.title} — completed`);
    }
    btn.addEventListener('click', () => showLesson(moduleId, i));
    li.appendChild(btn);
    lessonList.appendChild(li);
  });

  overviewSection.appendChild(lessonList);
  mainContent.appendChild(overviewSection);

  // Milestone prompt (if this module has one in the active goal)
  if (state.activeGoal) {
    const goal = LEARNING_GOALS.find(g => g.id === state.activeGoal);
    if (goal) {
      const milestone = goal.milestones.find(m => m.afterModule === moduleId);
      if (milestone) {
        const ms = document.createElement('div');
        ms.className = 'module-milestone';
        ms.setAttribute('role', 'note');
        ms.setAttribute('aria-label', 'Project milestone for this module');

        const msHeader = document.createElement('div');
        msHeader.className = 'module-milestone-header';

        const msFlag = document.createElement('span');
        msFlag.setAttribute('aria-hidden', 'true');
        msFlag.textContent = '🏁';

        const msBadge = document.createElement('span');
        msBadge.className = 'milestone-badge';
        msBadge.textContent = 'Project milestone';

        msHeader.appendChild(msFlag);
        msHeader.appendChild(msBadge);

        const msTitle = document.createElement('h2');
        msTitle.className = 'module-milestone-title';
        msTitle.textContent = milestone.title;

        const msPrompt = document.createElement('p');
        msPrompt.textContent = milestone.prompt;

        ms.appendChild(msHeader);
        ms.appendChild(msTitle);
        ms.appendChild(msPrompt);
        mainContent.appendChild(ms);
      }
    }
  }

  // Start button
  const startWrap = document.createElement('div');
  startWrap.className = 'start-wrap';
  const startBtn = document.createElement('button');
  startBtn.className = 'btn-start';
  startBtn.textContent = 'Start Learning';
  startBtn.addEventListener('click', () => showLesson(moduleId, 0));
  startWrap.appendChild(startBtn);
  mainContent.appendChild(startWrap);

  announce(`${mod.title} — ${mod.lessons.length} lessons. Press Start Learning to begin.`);
  focusMainHeading();
}

function buildInfoCard(label, items, id) {
  const card = document.createElement('section');
  card.className = 'card';
  card.setAttribute('aria-labelledby', `${id}-heading`);

  const h2 = document.createElement('h2');
  h2.className = 'card-title';
  h2.id = `${id}-heading`;
  h2.textContent = label;

  const ul = document.createElement('ul');
  items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    ul.appendChild(li);
  });

  card.appendChild(h2);
  card.appendChild(ul);
  return card;
}

// ===== Lesson content renderer =====
function isContentHeading(text) {
  return text.length > 0 && /[A-Z]/.test(text) && !/[a-z]/.test(text);
}

const isUnorderedItem = (line) => /^\s*[-*]\s+\S/.test(line);
const isOrderedItem   = (line) => /^\s*\d+[.)]\s+\S/.test(line);
const getItemText     = (line) => line.replace(/^\s*(?:[-*]|\d+[.)]) /, '').trim();

function parseAndRenderText(text, container) {
  const lines = text.split('\n');
  let pendingLines  = [];
  let currentList     = null;
  let currentListType = null;

  const flushParagraph = () => {
    const joined = pendingLines.join('\n').trimEnd();
    if (joined.trim()) {
      const p = document.createElement('p');
      p.className = 'lesson-para';
      p.textContent = joined;
      container.appendChild(p);
    }
    pendingLines = [];
  };

  const flushList = () => {
    if (currentList) {
      container.appendChild(currentList);
      currentList     = null;
      currentListType = null;
    }
  };

  const appendListItem = (tag, line) => {
    flushParagraph();
    if (currentListType !== tag) {
      flushList();
      currentList = document.createElement(tag);
      currentList.className = 'lesson-list';
      currentListType = tag;
    }
    const li = document.createElement('li');
    li.textContent = getItemText(line);
    currentList.appendChild(li);
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (!trimmed) {
      flushParagraph();
      // empty lines break paragraphs but do NOT break lists — a numbered list
      // with blank lines between multi-line items must stay one <ol>
    } else if (isUnorderedItem(line)) {
      appendListItem('ul', line);
    } else if (isOrderedItem(line)) {
      appendListItem('ol', line);
    } else if (currentList && /^ {3}/.test(line)) {
      // indented continuation — append to the last <li>
      const lastLi = currentList.lastElementChild;
      if (lastLi) lastLi.textContent += ' ' + trimmed;
    } else if (isContentHeading(trimmed)) {
      flushParagraph();
      flushList();
      const h = document.createElement('h2');
      h.className = 'lesson-section-heading';
      h.textContent = trimmed;
      container.appendChild(h);
    } else {
      flushList();
      pendingLines.push(line.trim());
    }
  }

  flushParagraph();
  flushList();
}

function buildContentTable(block) {
  const wrapper = document.createElement('div');
  wrapper.className = 'content-table-wrapper';

  const table = document.createElement('table');
  table.className = 'content-table';

  if (block.caption) {
    const caption = document.createElement('caption');
    caption.textContent = block.caption;
    table.appendChild(caption);
  }

  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  block.headers.forEach(headerText => {
    const th = document.createElement('th');
    th.setAttribute('scope', 'col');
    th.textContent = headerText;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  block.rows.forEach(rowData => {
    const tr = document.createElement('tr');
    rowData.forEach(cellText => {
      const td = document.createElement('td');
      td.textContent = cellText;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);

  wrapper.appendChild(table);
  return wrapper;
}

function renderLessonContent(lesson, container) {
  if (lesson.contentBlocks) {
    lesson.contentBlocks.forEach(block => {
      if (block.type === 'text') {
        parseAndRenderText(block.value, container);
      } else if (block.type === 'table') {
        container.appendChild(buildContentTable(block));
      } else if (block.type === 'code') {
        container.appendChild(buildCodeBlock(block));
      }
    });
  } else {
    parseAndRenderText(lesson.content, container);
  }
}

function buildCodeBlock(block) {
  const wrapper = document.createElement('div');
  wrapper.className = 'code-block-wrapper';
  wrapper.setAttribute('role', 'region');
  const langName = block.lang || 'code';
  wrapper.setAttribute('aria-label', `Code example: ${langName}`);

  const header = document.createElement('div');
  header.className = 'code-block-header';

  const langLabel = document.createElement('span');
  langLabel.className = 'code-lang-label';
  langLabel.setAttribute('aria-hidden', 'true');
  langLabel.textContent = langName;
  header.appendChild(langLabel);

  if (block.caption) {
    const caption = document.createElement('span');
    caption.className = 'code-block-caption';
    caption.textContent = block.caption;
    header.appendChild(caption);
  }

  const copyBtn = document.createElement('button');
  copyBtn.className = 'code-copy-btn';
  copyBtn.textContent = 'Copy';
  copyBtn.setAttribute('aria-label', 'Copy code to clipboard');
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(block.value).then(() => {
      copyBtn.textContent = 'Copied';
      announce('Code copied to clipboard.');
      setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
    });
  });
  header.appendChild(copyBtn);

  const pre = document.createElement('pre');
  pre.className = 'code-block';
  if (block.lang) pre.setAttribute('lang', block.lang);

  const code = document.createElement('code');
  code.textContent = block.value;
  pre.appendChild(code);

  wrapper.appendChild(header);
  wrapper.appendChild(pre);
  return wrapper;
}

// ===== Show a single lesson =====
function showLesson(moduleId, lessonIndex) {
  // Route exam lessons to timed exam UI
  if (isExamLesson(moduleId, lessonIndex)) {
    state.activeModuleId     = moduleId;
    state.currentLessonIndex = lessonIndex;
    updateSidebarActive(moduleId, lessonIndex);
    showTimedExam(moduleId, lessonIndex);
    return;
  }

  state.activeModuleId     = moduleId;
  state.currentLessonIndex = lessonIndex;
  saveLastPosition(moduleId, lessonIndex);

  const mod   = MODULES[moduleId];
  const lesson = mod.lessons[lessonIndex];
  const total  = mod.lessons.length;
  if (!mod || !lesson) return;

  if (!state.completedLessons[moduleId]) state.completedLessons[moduleId] = new Set();

  updateSidebarActive(moduleId, lessonIndex);
  mainContent.innerHTML = '';

  // ── Top bar: module + lesson counter ──
  const topBar = document.createElement('div');
  topBar.className = 'lesson-top-bar';

  const moduleCrumb = document.createElement('span');
  moduleCrumb.className = 'lesson-crumb';
  const crumbBtn = document.createElement('button');
  crumbBtn.className = 'crumb-btn';
  crumbBtn.textContent = mod.title;
  crumbBtn.setAttribute('aria-label', `Back to ${mod.title} overview`);
  crumbBtn.addEventListener('click', () => loadModule(moduleId));
  moduleCrumb.appendChild(crumbBtn);

  const lessonCounter = document.createElement('span');
  lessonCounter.className = 'lesson-counter';
  lessonCounter.setAttribute('aria-label', `Lesson ${lessonIndex + 1} of ${total}`);
  lessonCounter.textContent = `Lesson ${lessonIndex + 1} of ${total}`;

  // ── Bookmark button ──
  const bookmarkBtn = document.createElement('button');
  bookmarkBtn.className = 'lesson-bookmark-btn';
  const bookmarked = isBookmarked(moduleId, lessonIndex);
  bookmarkBtn.setAttribute('aria-pressed', String(bookmarked));
  bookmarkBtn.setAttribute('aria-label', bookmarked ? `Remove bookmark for ${lesson.title}` : `Bookmark ${lesson.title}`);
  bookmarkBtn.textContent = bookmarked ? '★' : '☆';
  bookmarkBtn.addEventListener('click', () => {
    const nowBookmarked = toggleBookmark(moduleId, lessonIndex);
    bookmarkBtn.setAttribute('aria-pressed', String(nowBookmarked));
    bookmarkBtn.setAttribute('aria-label', nowBookmarked ? `Remove bookmark for ${lesson.title}` : `Bookmark ${lesson.title}`);
    bookmarkBtn.textContent = nowBookmarked ? '★' : '☆';
    renderBookmarksSidebar();
    announce(nowBookmarked ? `Bookmarked: ${lesson.title}` : `Bookmark removed: ${lesson.title}`);
  });

  // ── Copy lesson text button ──
  const copyBtn = document.createElement('button');
  copyBtn.className = 'lesson-copy-btn';
  copyBtn.textContent = 'Copy lesson';
  copyBtn.setAttribute('aria-label', 'Copy lesson content to clipboard');
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(lesson.content || '').then(() => {
      copyBtn.textContent = 'Copied!';
      announce('Lesson content copied to clipboard.');
      setTimeout(() => { copyBtn.textContent = 'Copy lesson'; }, 2000);
    }).catch(() => {
      announce('Copy failed. Please select and copy the text manually.');
    });
  });

  topBar.appendChild(moduleCrumb);
  topBar.appendChild(lessonCounter);
  topBar.appendChild(copyBtn);
  topBar.appendChild(bookmarkBtn);
  mainContent.appendChild(topBar);

  // ── Progress bar ──
  const progressWrap = document.createElement('div');
  progressWrap.className = 'progress-bar-wrap';
  const progressFill = document.createElement('div');
  progressFill.className = 'progress-bar-fill';
  progressFill.setAttribute('role', 'progressbar');
  progressFill.setAttribute('aria-label', `${mod.title} progress`);
  progressFill.setAttribute('aria-valuemin', '0');
  progressFill.setAttribute('aria-valuemax', '100');
  const pct = Math.round((state.completedLessons[moduleId].size / total) * 100);
  progressFill.setAttribute('aria-valuenow', pct);
  progressFill.style.width = `${pct}%`;
  progressWrap.appendChild(progressFill);
  mainContent.appendChild(progressWrap);

  // ── Lesson header ──
  const lessonHeader = document.createElement('div');
  lessonHeader.className = 'lesson-header';

  const numBadge = document.createElement('span');
  numBadge.className = 'lesson-number';
  numBadge.setAttribute('aria-hidden', 'true');
  numBadge.textContent = lessonIndex + 1;

  const lessonTitle = document.createElement('h1');
  lessonTitle.className = 'lesson-title';
  lessonTitle.id = 'lesson-title';
  lessonTitle.textContent = lesson.title;

  lessonHeader.appendChild(numBadge);
  lessonHeader.appendChild(lessonTitle);
  mainContent.appendChild(lessonHeader);

  // ── Skip to exercise link ──
  if (lesson.exercise) {
    const skipExercise = document.createElement('a');
    skipExercise.className = 'skip-link skip-to-exercise';
    skipExercise.href = '#exercise-section';
    skipExercise.textContent = 'Skip to exercise';
    mainContent.appendChild(skipExercise);
  }

  // ── Lesson content ──
  const contentBox = document.createElement('div');
  contentBox.className = 'lesson-content';
  contentBox.setAttribute('tabindex', '0');
  contentBox.setAttribute('aria-label', `${lesson.title} — lesson content`);
  renderLessonContent(lesson, contentBox);
  mainContent.appendChild(contentBox);

  // ── Quiz ──
  if (lesson.quiz && lesson.quiz.length) {
    mainContent.appendChild(buildQuiz(lesson, progressFill, total, moduleId, lessonIndex));
    const histWidget = buildQuizHistoryWidget(moduleId, lessonIndex);
    if (histWidget) mainContent.appendChild(histWidget);
  }

  // ── Exercise ──
  if (lesson.exercise) {
    mainContent.appendChild(buildExercise(lesson.exercise, lesson.title, moduleId));
  }

  // ── Navigation ──
  mainContent.appendChild(buildNavigation(moduleId, lessonIndex, total));

  announce(`Lesson ${lessonIndex + 1} of ${total}: ${lesson.title}`);
  focusMainHeading();
}

function buildNavigation(moduleId, lessonIndex, total) {
  const nav = document.createElement('nav');
  nav.className = 'lesson-nav';
  nav.setAttribute('aria-label', 'Lesson navigation');

  const prevWrap = document.createElement('div');
  prevWrap.className = 'lesson-nav-prev';

  const nextWrap = document.createElement('div');
  nextWrap.className = 'lesson-nav-next';

  if (lessonIndex > 0) {
    const prevBtn = document.createElement('button');
    prevBtn.className = 'btn-lesson-nav btn-prev';
    prevBtn.textContent = '← Previous Lesson';
    prevBtn.addEventListener('click', () => showLesson(moduleId, lessonIndex - 1));
    prevWrap.appendChild(prevBtn);
  } else {
    const overviewBtn = document.createElement('button');
    overviewBtn.className = 'btn-lesson-nav btn-overview';
    overviewBtn.textContent = '← Module Overview';
    overviewBtn.addEventListener('click', () => loadModule(moduleId));
    prevWrap.appendChild(overviewBtn);
  }

  if (lessonIndex < total - 1) {
    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn-lesson-nav btn-next';
    nextBtn.textContent = 'Next Lesson →';
    nextBtn.addEventListener('click', () => {
      markComplete(moduleId, lessonIndex);
      showLesson(moduleId, lessonIndex + 1);
    });
    nextWrap.appendChild(nextBtn);
  } else {
    const finishBtn = document.createElement('button');
    finishBtn.className = 'btn-lesson-nav btn-finish';
    finishBtn.textContent = 'Complete Module ✓';
    finishBtn.addEventListener('click', () => {
      markComplete(moduleId, lessonIndex);
      showModuleComplete(moduleId);
    });
    nextWrap.appendChild(finishBtn);
  }

  nav.appendChild(prevWrap);
  nav.appendChild(nextWrap);
  return nav;
}

function markComplete(moduleId, lessonIndex) {
  if (!state.completedLessons[moduleId]) state.completedLessons[moduleId] = new Set();
  state.completedLessons[moduleId].add(lessonIndex);
  saveProgress();
}

// ===== Progress persistence =====
function saveProgress() {
  const toSave = {};
  for (const [id, set] of Object.entries(state.completedLessons)) {
    toSave[id] = [...set];
  }
  try { localStorage.setItem('codemaster-progress', JSON.stringify(toSave)); } catch (_) {}
}

function loadProgress() {
  try {
    const raw = localStorage.getItem('codemaster-progress');
    if (!raw) return;
    const parsed = JSON.parse(raw);
    for (const [id, indices] of Object.entries(parsed)) {
      if (Array.isArray(indices)) state.completedLessons[id] = new Set(indices);
    }
  } catch (_) {}
}

// ===== Active goal persistence =====
function loadActiveGoal() {
  try {
    const id = localStorage.getItem('codemaster-active-goal');
    if (id && LEARNING_GOALS.find(g => g.id === id)) state.activeGoal = id;
  } catch (_) {}
}

function saveActiveGoal(goalId) {
  state.activeGoal = goalId || null;
  try { localStorage.setItem('codemaster-active-goal', goalId || ''); } catch (_) {}
}

// ===== Last position — resume dialog =====
function saveLastPosition(moduleId, lessonIndex) {
  try {
    const mod = MODULES[moduleId];
    if (!mod) return;
    localStorage.setItem('codemaster-last-position', JSON.stringify({
      moduleId,
      lessonIndex,
      moduleTitle: mod.title,
      lessonTitle: mod.lessons[lessonIndex] ? mod.lessons[lessonIndex].title : '',
    }));
  } catch (_) {}
}

function showResumeDialog(moduleId, lessonIndex, moduleTitle, lessonTitle) {
  const overlay = document.createElement('div');
  overlay.className = 'dialog-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'resume-dialog-title');

  const box = document.createElement('div');
  box.className = 'dialog-box';

  const h2 = document.createElement('h2');
  h2.id = 'resume-dialog-title';
  h2.textContent = 'Welcome back!';

  const p = document.createElement('p');
  p.textContent = `You were last on "${lessonTitle}" in ${moduleTitle}. Would you like to resume?`;

  const actions = document.createElement('div');
  actions.className = 'dialog-actions';

  const resumeBtn = document.createElement('button');
  resumeBtn.className = 'btn-primary';
  resumeBtn.textContent = 'Resume';

  const freshBtn = document.createElement('button');
  freshBtn.className = 'btn-secondary';
  freshBtn.textContent = 'Start Fresh';

  const dismiss = () => { document.body.removeChild(overlay); };

  resumeBtn.addEventListener('click', () => { dismiss(); showLesson(moduleId, lessonIndex); });
  freshBtn.addEventListener('click', () => {
    dismiss();
    try { localStorage.removeItem('codemaster-last-position'); } catch (_) {}
    announce('Home screen.');
  });

  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { dismiss(); announce('Resume cancelled.'); return; }
    if (e.key === 'Tab') {
      const focusable = Array.from(box.querySelectorAll('button'));
      const first = focusable[0];
      const last  = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    }
  });

  actions.appendChild(resumeBtn);
  actions.appendChild(freshBtn);
  box.appendChild(h2);
  box.appendChild(p);
  box.appendChild(actions);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  resumeBtn.focus();
  announce(`Welcome back! You were on "${lessonTitle}" in ${moduleTitle}. Press Resume to continue or Start Fresh for the home screen.`);
}

function checkAndShowResumeDialog() {
  showWelcome();
  try {
    const raw = localStorage.getItem('codemaster-last-position');
    if (!raw) return;
    const { moduleId, lessonIndex, moduleTitle, lessonTitle } = JSON.parse(raw);
    const mod = MODULES[moduleId];
    if (!mod || !mod.lessons[lessonIndex]) return;
    showResumeDialog(moduleId, lessonIndex, moduleTitle || mod.title, lessonTitle || mod.lessons[lessonIndex].title);
  } catch (_) {}
}

// ===== Font size =====
const FONT_MIN = 14, FONT_MAX = 24, FONT_STEP = 2;
let currentFontSize = 16;

function applyFontSize(size) {
  currentFontSize = Math.max(FONT_MIN, Math.min(FONT_MAX, size));
  document.documentElement.style.setProperty('--base-font-size', currentFontSize + 'px');
  const display = document.getElementById('font-size-display');
  if (display) display.textContent = currentFontSize + 'px';
  try { localStorage.setItem('codemaster-font-size', currentFontSize); } catch (_) {}
}

function initFontSize() {
  const saved = parseInt(localStorage.getItem('codemaster-font-size') || '16');
  applyFontSize(isNaN(saved) ? 16 : saved);

  document.getElementById('font-increase').addEventListener('click', () => {
    applyFontSize(currentFontSize + FONT_STEP);
    announce(`Text size: ${currentFontSize}px`);
  });
  document.getElementById('font-decrease').addEventListener('click', () => {
    applyFontSize(currentFontSize - FONT_STEP);
    announce(`Text size: ${currentFontSize}px`);
  });
}

// ===== Glossary =====
function showGlossary() {
  mainContent.innerHTML = '';
  state.activeModuleId = null;
  state.currentLessonIndex = -1;

  const terms = window.glossaryData || [];

  const section = document.createElement('section');
  section.setAttribute('aria-labelledby', 'glossary-heading');

  const h1 = document.createElement('h1');
  h1.id = 'glossary-heading';
  h1.textContent = 'Glossary';
  section.appendChild(h1);

  const intro = document.createElement('p');
  intro.textContent = `${terms.length} terms across all modules. Use the search box to filter.`;
  section.appendChild(intro);

  const searchWrap = document.createElement('div');
  searchWrap.className = 'glossary-search-wrap';

  const searchLabel = document.createElement('label');
  searchLabel.setAttribute('for', 'glossary-search');
  searchLabel.textContent = 'Search terms:';
  searchWrap.appendChild(searchLabel);

  const searchInput = document.createElement('input');
  searchInput.type = 'search';
  searchInput.id = 'glossary-search';
  searchInput.className = 'glossary-search';
  searchInput.setAttribute('aria-controls', 'glossary-list');
  searchInput.setAttribute('aria-label', 'Search glossary terms');
  searchInput.placeholder = 'Type to filter…';
  searchWrap.appendChild(searchInput);

  const resultCount = document.createElement('p');
  resultCount.id = 'glossary-result-count';
  resultCount.className = 'glossary-result-count';
  resultCount.setAttribute('aria-live', 'polite');
  resultCount.setAttribute('aria-atomic', 'true');
  searchWrap.appendChild(resultCount);

  section.appendChild(searchWrap);

  const list = document.createElement('dl');
  list.id = 'glossary-list';
  list.className = 'glossary-list';

  function renderTerms(filter) {
    list.innerHTML = '';
    const q = filter.toLowerCase().trim();
    const visible = terms.filter(t =>
      !q || t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q) || t.module.toLowerCase().includes(q)
    );

    resultCount.textContent = q
      ? `${visible.length} result${visible.length !== 1 ? 's' : ''} for "${filter}"`
      : `${visible.length} terms`;

    visible.forEach(t => {
      const dt = document.createElement('dt');
      dt.className = 'glossary-term';

      const termSpan = document.createElement('span');
      termSpan.textContent = t.term;
      dt.appendChild(termSpan);

      const badge = document.createElement('span');
      badge.className = 'glossary-module-badge';
      badge.textContent = t.module;
      dt.appendChild(badge);

      const dd = document.createElement('dd');
      dd.className = 'glossary-def';
      dd.textContent = t.definition;

      if (t.example) {
        const pre = document.createElement('pre');
        pre.className = 'glossary-example';
        pre.textContent = t.example;
        dd.appendChild(pre);
      }

      list.appendChild(dt);
      list.appendChild(dd);
    });
  }

  searchInput.addEventListener('input', () => renderTerms(searchInput.value));
  renderTerms('');

  section.appendChild(list);
  mainContent.appendChild(section);
  h1.setAttribute('tabindex', '-1');
  h1.focus();
  announce(`Glossary opened. ${terms.length} terms available. Use the search box to filter.`);
}

// ===== Module complete screen =====
function showModuleComplete(moduleId) {
  const mod   = MODULES[moduleId];
  const total = mod.lessons.length;

  mainContent.innerHTML = '';

  const screen = document.createElement('section');
  screen.className = 'complete-screen';
  screen.setAttribute('aria-labelledby', 'complete-heading');

  const icon = document.createElement('span');
  icon.className = 'complete-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = '✓';

  const h1 = document.createElement('h1');
  h1.id = 'complete-heading';
  h1.className = 'complete-title';
  h1.textContent = 'Module Complete!';

  const msg = document.createElement('p');
  msg.className = 'complete-msg';
  msg.textContent = `You finished all ${total} lessons in ${mod.title}. Great work.`;

  const actions = document.createElement('div');
  actions.className = 'complete-actions';

  const reviewBtn = document.createElement('button');
  reviewBtn.className = 'btn-primary';
  reviewBtn.textContent = 'Review this module';
  reviewBtn.addEventListener('click', () => loadModule(moduleId));

  const nextModuleId = getNextModuleId(moduleId);
  if (nextModuleId) {
    const nextMod = MODULES[nextModuleId];
    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn-start';
    nextBtn.textContent = `Start ${nextMod.title} →`;
    nextBtn.addEventListener('click', () => {
      loadModule(nextModuleId);
    });
    actions.appendChild(nextBtn);
  }

  actions.appendChild(reviewBtn);
  screen.appendChild(icon);
  screen.appendChild(h1);
  screen.appendChild(msg);
  screen.appendChild(actions);
  mainContent.appendChild(screen);

  announce(`Module complete! You finished all ${total} lessons in ${mod.title}.`);
  focusMainHeading();
}

function getNextModuleId(currentId) {
  const order = ['think', 'html', 'css', 'javascript', 'python', 'sql', 'powershell'];
  const idx   = order.indexOf(currentId);
  if (idx === -1 || idx === order.length - 1) return null;
  return order[idx + 1];
}

// ===== Quiz builder =====
function buildQuiz(lesson, progressFill, total, moduleId, lessonIndex) {
  const section = document.createElement('div');
  section.className = 'quiz-section';
  section.setAttribute('role', 'group');
  section.setAttribute('aria-label', `Knowledge check for ${lesson.title}`);

  const h2 = document.createElement('h2');
  h2.className = 'quiz-title';
  h2.textContent = 'Knowledge Check';
  section.appendChild(h2);

  const quizTotal = lesson.quiz.length;
  // Track which questions have been checked and whether they were correct
  const questionResults = new Array(quizTotal).fill(null); // null | true | false

  lesson.quiz.forEach((q, qi) => {
    // Normalise answer: string answer → find matching option index
    const answerIsString = typeof q.answer === 'string';
    const correctIndex = answerIsString
      ? q.options.indexOf(q.answer)
      : q.answer;
    const correctText = q.options[correctIndex] ?? q.answer;

    const qDiv    = document.createElement('div');
    qDiv.className = 'quiz-question';

    const fieldset = document.createElement('fieldset');
    fieldset.style.cssText = 'border:none;padding:0;margin:0';

    const legend = document.createElement('legend');
    legend.className = 'question-text';
    legend.textContent = `${qi + 1}. ${q.question}`;
    fieldset.appendChild(legend);

    const optList = document.createElement('ul');
    optList.className = 'options-list';
    optList.setAttribute('role', 'list');

    const name = `q-${lesson.id}-${qi}`;

    q.options.forEach((opt, oi) => {
      const li    = document.createElement('li');
      const lbl   = document.createElement('label');
      lbl.className = 'option-label';

      const radio = document.createElement('input');
      radio.type  = 'radio';
      radio.name  = name;
      radio.value = oi;
      radio.id    = `${name}-opt-${oi}`;
      lbl.setAttribute('for', radio.id);
      lbl.appendChild(radio);
      lbl.appendChild(document.createTextNode(opt));
      li.appendChild(lbl);
      optList.appendChild(li);
    });

    fieldset.appendChild(optList);

    const checkBtn = document.createElement('button');
    checkBtn.className = 'check-btn';
    checkBtn.textContent = 'Check answer';

    const feedback = document.createElement('div');
    feedback.className = 'quiz-feedback';
    feedback.setAttribute('aria-hidden', 'true');

    checkBtn.addEventListener('click', () => {
      const selected = fieldset.querySelector(`input[name="${name}"]:checked`);
      if (!selected) {
        feedback.textContent = 'Please select an answer before checking.';
        feedback.className = 'quiz-feedback show incorrect';
        announce('Please select an answer before checking.');
        return;
      }
      const selectedIndex = parseInt(selected.value);
      const isCorrect = selectedIndex === correctIndex;

      // Only record first attempt for quiz history
      if (questionResults[qi] === null) {
        questionResults[qi] = isCorrect;
        const answered = questionResults.filter(r => r !== null).length;
        if (answered === quizTotal) {
          const correctCount = questionResults.filter(Boolean).length;
          recordQuizResult(moduleId, lessonIndex, correctCount, quizTotal);
        }
      }

      fieldset.querySelectorAll('.option-label').forEach((lbl, i) => {
        lbl.classList.remove('correct', 'incorrect');
        if (i === correctIndex) lbl.classList.add('correct');
        else if (i === selectedIndex && !isCorrect) lbl.classList.add('incorrect');
      });
      if (isCorrect) {
        feedback.textContent = 'Correct! Well done.';
        feedback.className = 'quiz-feedback show correct';
        announce('Correct! Well done.');
        markComplete(moduleId, lessonIndex);
        const pct = Math.round((state.completedLessons[moduleId].size / total) * 100);
        progressFill.style.width = `${pct}%`;
        progressFill.setAttribute('aria-valuenow', pct);
      } else {
        feedback.textContent = `Not quite. The correct answer is: ${correctText}`;
        feedback.className = 'quiz-feedback show incorrect';
        announce(`Not quite. The correct answer is: ${correctText}`);
      }
    });

    fieldset.appendChild(checkBtn);
    fieldset.appendChild(feedback);
    qDiv.appendChild(fieldset);
    section.appendChild(qDiv);
  });

  return section;
}

// ===== Exercise guidance helpers =====
function extractSignificantTokens(code) {
  const tokens = new Set();
  for (const m of code.matchAll(/<\/?(\w[\w-]*)/g))
    tokens.add(`tag:${m[1].toLowerCase()}`);
  for (const m of code.matchAll(/\b([\w-][\w-]*)=/g))
    tokens.add(`attr:${m[1].toLowerCase()}`);
  for (const m of code.matchAll(/\b([\w-]+)\s*:\s*\S/g)) {
    const prop = m[1].toLowerCase();
    if (prop.length > 2 && !prop.startsWith('http'))
      tokens.add(`prop:${prop}`);
  }
  for (const m of code.matchAll(/\.([\w$]+)\s*\(/g))
    tokens.add(`method:${m[1]}`);
  return tokens;
}

function findMissingElements(userCode, solution, starterCode) {
  const solutionTokens = extractSignificantTokens(solution);
  const userTokens = extractSignificantTokens(userCode);
  const starterTokens = extractSignificantTokens(starterCode || '');
  // Returns raw tokens like 'tag:img', 'attr:alt' — prefix is kept for knowledge lookup
  return [...solutionTokens].filter(t => !starterTokens.has(t) && !userTokens.has(t));
}

// Knowledge base: token key → { desc, why, how }
const TOKEN_KNOWLEDGE = {
  'tag:html':     { desc: 'an <html> element',     why: 'wraps the entire HTML document and must be the root element', how: 'Start your document with <html lang="en"> and end it with </html>' },
  'tag:head':     { desc: 'a <head> element',      why: 'holds metadata like the page title and character set',        how: 'Add <head></head> inside <html>, before <body>' },
  'tag:body':     { desc: 'a <body> element',      why: 'contains all visible page content',                           how: 'Add <body></body> inside <html>, after </head>' },
  'tag:title':    { desc: 'a <title> element',     why: 'sets the name shown in the browser tab and announced by screen readers on page load', how: 'Add <title>Your Page Title</title> inside <head>' },
  'tag:h1':       { desc: 'an <h1> heading',       why: 'screen readers use headings for navigation — h1 marks the main topic of the page', how: 'Add <h1>Your heading text</h1> inside <body>' },
  'tag:h2':       { desc: 'an <h2> heading',       why: 'marks a section heading one level below h1',                  how: 'Add <h2>Section title</h2> for each major section' },
  'tag:p':        { desc: 'a <p> paragraph',       why: 'wraps a block of regular text in a semantic container',       how: 'Surround your text with <p>your text here</p>' },
  'tag:a':        { desc: 'an <a> link',           why: 'creates a navigable hyperlink — give it descriptive text so screen reader users know where it goes', how: 'Write <a href="https://example.com">meaningful link text</a>' },
  'tag:img':      { desc: 'an <img> element',      why: 'embeds an image — it also needs an alt attribute so screen readers can describe it', how: 'Write <img src="image.jpg" alt="describe the image here" />' },
  'tag:ul':       { desc: 'a <ul> element',        why: 'creates an unordered (bulleted) list',                        how: 'Wrap your items: <ul><li>item one</li><li>item two</li></ul>' },
  'tag:ol':       { desc: 'an <ol> element',       why: 'creates an ordered (numbered) list',                          how: 'Wrap your items: <ol><li>first</li><li>second</li></ol>' },
  'tag:li':       { desc: 'a <li> list item',      why: 'every item inside a ul or ol must be an li element',          how: 'Add <li>item text</li> for each item inside your ul or ol' },
  'tag:form':     { desc: 'a <form> element',      why: 'groups form controls together and handles submission',         how: 'Wrap your inputs: <form action="/submit" method="post"></form>' },
  'tag:input':    { desc: 'an <input> element',    why: 'creates a text box, checkbox, radio button, or other form field', how: 'Write <input type="text" id="field-name" />' },
  'tag:label':    { desc: 'a <label> element',     why: 'every input must have a label — without one, screen readers cannot tell users what the field is for', how: 'Add <label for="inputId">Label text</label> and set the for value to match the input\'s id' },
  'tag:button':   { desc: 'a <button> element',    why: 'creates a keyboard-operable button — always use <button> rather than a styled div or span', how: 'Write <button type="button">Button text</button>' },
  'tag:textarea': { desc: 'a <textarea> element',  why: 'creates a multi-line text input field',                       how: 'Write <textarea id="field-id" rows="4"></textarea>' },
  'tag:select':   { desc: 'a <select> element',    why: 'creates a dropdown list of options',                          how: 'Write <select id="field-id"><option value="a">Option A</option></select>' },
  'tag:nav':      { desc: 'a <nav> element',       why: 'marks navigation links as a landmark — screen readers can jump directly to it', how: 'Wrap your navigation links: <nav aria-label="Main navigation">...</nav>' },
  'tag:main':     { desc: 'a <main> element',      why: 'marks the main content area as a landmark — screen readers can skip repetitive headers and go straight to it', how: 'Wrap your primary content: <main>...</main>' },
  'tag:header':   { desc: 'a <header> element',    why: 'marks the page or section header as a landmark',               how: 'Wrap your site header content: <header>...</header>' },
  'tag:footer':   { desc: 'a <footer> element',    why: 'marks the page or section footer as a landmark',               how: 'Wrap your footer content near the bottom of body: <footer>...</footer>' },
  'tag:section':  { desc: 'a <section> element',   why: 'groups related content — always give it a heading or aria-label so screen readers can identify it', how: 'Wrap related content: <section><h2>Section title</h2>...</section>' },
  'tag:table':    { desc: 'a <table> element',      why: 'marks tabular data',                                          how: 'Structure it: <table><thead><tr><th>Col</th></tr></thead><tbody><tr><td>data</td></tr></tbody></table>' },
  'tag:thead':    { desc: 'a <thead> element',      why: 'groups header rows in a table so screen readers can identify column names', how: 'Add <thead><tr><th scope="col">Column name</th></tr></thead> inside your <table>' },
  'tag:th':       { desc: 'a <th> table header',   why: 'marks a header cell — add scope="col" or scope="row" so screen readers associate it with the right cells', how: 'Replace <td> with <th scope="col"> for column headers' },
  'attr:alt':     { desc: 'an alt attribute on img', why: 'without alt, screen readers announce the file name instead of a description — the most common accessibility mistake on the web', how: 'Add alt="a clear description" inside <img>. For decorative images, use alt="" (empty string)' },
  'attr:href':    { desc: 'an href attribute',      why: 'without href, the <a> tag is not a link and cannot be activated by keyboard or screen reader', how: 'Add href="https://example.com" or href="#section-id" inside your opening <a> tag' },
  'attr:src':     { desc: 'a src attribute',        why: 'tells the browser where to find the image file',              how: 'Add src="path/to/image.jpg" inside your <img> tag' },
  'attr:for':     { desc: 'a for attribute on label', why: 'links the label to its input — without it, screen readers cannot associate the label with the field', how: 'Add for="inputId" on the <label> and id="inputId" on the matching <input>' },
  'attr:id':      { desc: 'an id attribute',        why: 'gives the element a unique identifier — required for labels, skip links, and aria attributes', how: 'Add id="unique-name" to the element. Every id must be unique across the whole page' },
  'attr:type':    { desc: 'a type attribute on input', why: 'tells the browser and screen reader what kind of field it is — missing type defaults to text, which may be wrong', how: 'Add type="text", type="email", type="password", type="checkbox", or type="submit"' },
  'attr:lang':    { desc: 'a lang attribute on html', why: 'tells the screen reader which language to use for pronunciation — without it, speech may sound garbled', how: 'Add lang="en" to your opening <html> tag' },
  'attr:charset': { desc: 'a charset meta tag',     why: 'tells the browser the character encoding — without it, special characters may display as garbled symbols', how: 'Add <meta charset="UTF-8"> as the very first element inside <head>' },
  'attr:scope':   { desc: 'a scope attribute on th', why: 'tells screen readers which cells the header cell describes',  how: 'Add scope="col" on column headers or scope="row" on row headers' },
  'prop:color':          { desc: 'the color property',           why: 'sets the text color',                                   how: 'Write color: #333; or color: red; inside your CSS rule' },
  'prop:background-color': { desc: 'the background-color property', why: 'sets the background color',                         how: 'Write background-color: #ffffff; (white) or background-color: #000; (black)' },
  'prop:background':     { desc: 'the background property',      why: 'sets the background color or image',                    how: 'Write background: #fff; for colour or background: url("image.jpg") for an image' },
  'prop:font-size':      { desc: 'the font-size property',       why: 'controls text size — use rem so users who have increased their browser base font size are respected', how: 'Write font-size: 1rem; (1rem equals the user\'s base font size, usually 16px)' },
  'prop:font-family':    { desc: 'the font-family property',     why: 'sets the typeface — always include a generic fallback in case the first font is unavailable', how: 'Write font-family: "Georgia", serif; or font-family: Arial, sans-serif;' },
  'prop:font-weight':    { desc: 'the font-weight property',     why: 'controls bold and normal weight',                       how: 'Write font-weight: bold; or use a numeric value like font-weight: 700;' },
  'prop:margin':         { desc: 'the margin property',          why: 'adds space outside the element\'s border',              how: 'Write margin: 1rem; for all four sides, or margin: top right bottom left;' },
  'prop:padding':        { desc: 'the padding property',         why: 'adds space inside the element\'s border',               how: 'Write padding: 1rem; for all four sides, or padding: top right bottom left;' },
  'prop:display':        { desc: 'the display property',         why: 'controls how the element participates in layout',       how: 'Write display: flex; for flexbox, display: grid; for grid, display: none; to hide it' },
  'prop:flex-direction': { desc: 'the flex-direction property',  why: 'sets whether flex children flow as a row or column',    how: 'Write flex-direction: row; (default, horizontal) or flex-direction: column; (vertical)' },
  'prop:gap':            { desc: 'the gap property',             why: 'adds equal spacing between flex or grid children without using margins', how: 'Write gap: 1rem; inside a display:flex or display:grid container' },
  'prop:width':          { desc: 'the width property',           why: 'sets the element\'s width',                             how: 'Write width: 100%; for full width or width: 300px; for a fixed size' },
  'prop:border':         { desc: 'the border property',          why: 'draws a visible border around the element',             how: 'Write border: 1px solid #ccc; (thickness, style, colour)' },
  'prop:border-radius':  { desc: 'the border-radius property',   why: 'rounds the element\'s corners',                        how: 'Write border-radius: 8px; for slightly rounded or border-radius: 50%; for a circle' },
  'prop:position':       { desc: 'the position property',        why: 'takes the element out of normal document flow',         how: 'Write position: relative; on the parent and position: absolute; on the child to position it relative to the parent' },
  'prop:text-align':     { desc: 'the text-align property',      why: 'aligns inline content horizontally inside the element', how: 'Write text-align: center; or text-align: left;' },
  'prop:line-height':    { desc: 'the line-height property',     why: 'WCAG recommends at least 1.5 for body text — it improves readability for everyone', how: 'Write line-height: 1.5;' },
  'prop:max-width':      { desc: 'the max-width property',       why: 'long lines are hard to read — 60–80 characters is the recommended maximum', how: 'Write max-width: 65ch; (ch = width of the "0" character) or max-width: 800px;' },
  'prop:grid-template-columns': { desc: 'the grid-template-columns property', why: 'defines the number and size of grid columns', how: 'Write grid-template-columns: 1fr 1fr; for two equal columns, or repeat(3, 1fr) for three' },
  'method:getElementById':   { desc: 'getElementById()',          why: 'finds a single element by its id — the fastest selector for unique elements', how: 'Write const el = document.getElementById("your-id");' },
  'method:querySelector':    { desc: 'querySelector()',           why: 'finds the first element matching any CSS selector',    how: 'Write const el = document.querySelector(".class-name") or ("#id") or ("tagname")' },
  'method:querySelectorAll': { desc: 'querySelectorAll()',        why: 'returns ALL elements matching a selector as a NodeList', how: 'Write const items = document.querySelectorAll("li"); then loop with items.forEach(item => { ... })' },
  'method:addEventListener': { desc: 'addEventListener()',        why: 'runs your function when an event fires (click, keydown, submit…)', how: 'Write element.addEventListener("click", function(event) { /* your code */ });' },
  'method:textContent':      { desc: 'the textContent property',  why: 'safely reads or sets an element\'s text — unlike innerHTML it cannot inject scripts', how: 'Write element.textContent = "new text"; to set, or const t = element.textContent; to read' },
  'method:createElement':    { desc: 'createElement()',           why: 'builds a new element in memory before adding it to the page', how: 'Write const p = document.createElement("p"); p.textContent = "text"; parent.appendChild(p);' },
  'method:appendChild':      { desc: 'appendChild()',             why: 'inserts a child element at the end of a parent element in the DOM', how: 'Write parent.appendChild(newChild); after creating and configuring the child element' },
  'method:classList':        { desc: 'classList',                 why: 'adds, removes, or toggles CSS classes without replacing all classes at once', how: 'Use element.classList.add("active") or classList.remove("active") or classList.toggle("open")' },
  'method:preventDefault':   { desc: 'preventDefault()',          why: 'stops the browser\'s default action — for example preventing a form reload on submit', how: 'Call event.preventDefault(); at the start of your event handler function' },
  'method:push':             { desc: 'push()',                    why: 'adds items to the end of an array in place',          how: 'Write myArray.push(newItem); — the array is modified directly, no need to reassign' },
  'method:forEach':          { desc: 'forEach()',                 why: 'runs a callback once per array item — cleaner than a for loop when you do not need the index', how: 'Write array.forEach(item => { console.log(item); });' },
  'method:map':              { desc: 'map()',                     why: 'transforms every item and returns a new array — the original is unchanged', how: 'Write const doubled = numbers.map(n => n * 2);' },
  'method:filter':           { desc: 'filter()',                  why: 'returns a new array containing only items that pass your test', how: 'Write const adults = people.filter(p => p.age >= 18);' },
  'method:fetch':            { desc: 'fetch()',                   why: 'makes an HTTP request to an API',                     how: 'Write const response = await fetch("https://api.example.com"); const data = await response.json();' },
};

function buildDetailedGuidance(missing, attemptCount, hints) {
  // Exercise-provided hints take priority over token analysis
  if (hints && hints.length > 0) {
    const idx = Math.min(attemptCount - 1, hints.length - 1);
    const text = hints[idx];
    return { short: text.length > 120 ? text.slice(0, 120) + '…' : text, detail: `Hint ${idx + 1} of ${hints.length}: ${text}` };
  }

  if (missing.length === 0)
    return { short: 'Your code includes all the key elements. Well done!', detail: 'Your code includes all the key elements. Well done!' };

  if (attemptCount >= 3)
    return {
      short: 'Press "Show solution" to study the approach, then reset and try it yourself.',
      detail: 'Press "Show solution" to study a working example.\nRead through it carefully, then press Reset and write it from memory.\nSeeing the solution is not cheating — it is part of learning.',
    };

  const first = missing[0];
  const info = TOKEN_KNOWLEDGE[first];
  const otherNames = missing.slice(1, 4).map(t => TOKEN_KNOWLEDGE[t]?.desc || t.replace(/^[^:]+:/, '')).join(', ');

  if (attemptCount === 1) {
    if (info) {
      const detail = [
        `What to fix: Your code is missing ${info.desc}.`,
        `Why it matters: ${info.why}`,
        `How to add it: ${info.how}`,
        otherNames ? `Also check for: ${otherNames}.` : '',
      ].filter(Boolean).join('\n\n');
      return { short: `Missing ${info.desc}. ${info.why}`, detail };
    }
    const names = missing.slice(0, 3).map(t => t.replace(/^[^:]+:/, '')).join(', ');
    return {
      short: `Your code is missing: ${names}. Review the instructions and try again.`,
      detail: `What to fix: Your code is missing these elements: ${names}.\n\nReview the exercise instructions and the lesson content above for guidance on how to write them.`,
    };
  }

  // attemptCount === 2
  if (info) {
    return {
      short: `Still missing ${info.desc}. ${info.how}`,
      detail: `Still missing ${info.desc}.\n\nReminder — how to add it:\n${info.how}\n\nIf you are still stuck, press "Show solution" to see a working example, then press Reset to try again.`,
    };
  }
  const names = missing.slice(0, 3).map(t => t.replace(/^[^:]+:/, '')).join(', ');
  return {
    short: `Still missing: ${names}. Consider "Show solution" for a hint.`,
    detail: `Still missing: ${names}.\n\nConsider pressing "Show solution" to study the correct approach, then press Reset and write it yourself.`,
  };
}

function buildOutputHint(actual, expected, attemptCount) {
  if (attemptCount === 1) {
    const aLines = actual.trim().split('\n');
    const eLines = expected.trim().split('\n');
    if (aLines.length !== eLines.length)
      return {
        short: `Your output has ${aLines.length} line(s), but ${eLines.length} are expected. Check for extra or missing output.`,
        detail: `What to fix: Your output has ${aLines.length} line(s), but the exercise expects ${eLines.length}.\n\nCheck for extra print statements you did not intend, or missing ones.\n\nYour output:\n${actual}\n\nExpected:\n${expected}`,
      };
    for (let i = 0; i < eLines.length; i++) {
      if ((aLines[i] || '').trim() !== eLines[i].trim())
        return {
          short: `Line ${i + 1} does not match. Expected: "${eLines[i].trim()}"`,
          detail: `What to fix: Line ${i + 1} does not match.\n\nYours:    ${(aLines[i] || '').trim() || '(empty)'}\nExpected: ${eLines[i].trim()}\n\nCheck the value, spelling, and format of that line.`,
        };
    }
    return {
      short: "The output does not match. Double-check your logic.",
      detail: `The output does not match the expected result.\n\nYour output:\n${actual}\n\nExpected:\n${expected}\n\nWork through your logic step by step.`,
    };
  }
  if (attemptCount === 2)
    return {
      short: 'Still not matching. Re-read the instructions carefully.',
      detail: 'Still not matching. Re-read the instructions carefully and compare your output to the expected output.\n\nIf you are stuck, press "Show solution" to study the approach.',
    };
  return {
    short: 'Press "Show solution" to study the approach, then reset and try yourself.',
    detail: 'Press "Show solution" to study a working example.\nRead through it, then press Reset and try to write it from memory.',
  };
}

function buildErrorGuidance(errorText, attemptCount) {
  if (attemptCount === 1) {
    if (/IndentationError/i.test(errorText))
      return {
        short: 'Indentation error. Python uses spaces to define blocks — every line in a block must line up.',
        detail: 'What to fix: IndentationError — Python uses indentation (spaces) to define code blocks.\n\nRules:\n- Use 4 spaces for each level of indentation\n- Never mix tabs and spaces\n- All lines in the same block must have exactly the same indentation\n\nCheck the line number in the error message and look at the lines before it.',
      };
    if (/SyntaxError/i.test(errorText))
      return {
        short: 'Syntax error. Check for missing brackets, quotes, colons, or semicolons near the line mentioned.',
        detail: 'What to fix: SyntaxError — the interpreter cannot parse your code due to a punctuation mistake.\n\nCommon causes:\n- Missing closing bracket, parenthesis, or brace: ), ], }\n- Missing closing quote: " or \'\n- Missing colon after if, else, for, while, def, or class (Python)\n- Missing semicolon (JavaScript)\n\nThe line number in the error message shows where the problem starts.',
      };
    if (/TypeError/i.test(errorText))
      return {
        short: 'Type error. Check you are using the right data type or that variables are defined before use.',
        detail: 'What to fix: TypeError — an operation was used on the wrong type of value.\n\nCommon causes:\n- Calling something that is not a function\n- Using a string where a number is expected (or the reverse)\n- Accessing a property on undefined or null\n\nCheck the line number and think about the type of each variable involved.',
      };
    if (/NameError|ReferenceError/i.test(errorText))
      return {
        short: 'A variable or function is not defined. Check the spelling and declare it before use.',
        detail: 'What to fix: NameError / ReferenceError — the code uses a name that does not exist.\n\nCommon causes:\n- Typo in the variable or function name\n- Using a variable before it is declared\n- Forgetting to import a module\n\nCompare the name in the error message with the name in your declaration — they must be identical.',
      };
    if (/IndexError/i.test(errorText))
      return {
        short: 'Index out of range. You are accessing a position that does not exist in the list.',
        detail: 'What to fix: IndexError — you accessed an index that is out of range.\n\nRemember: Python lists are zero-indexed. A list with 3 items has valid indices 0, 1, and 2 — not 1, 2, 3.\n\nCheck that your index is always less than len(your_list) before you access it.',
      };
    if (/AttributeError/i.test(errorText))
      return {
        short: 'Attribute error. That object does not have that property or method.',
        detail: 'What to fix: AttributeError — you used a property or method that the object does not have.\n\nCommon causes:\n- Typo in the method name\n- Calling a list method on a string, or vice versa\n- The variable is None when you expected an object\n\nCheck the object type and the exact method name.',
      };
    if (/ZeroDivisionError/i.test(errorText))
      return {
        short: 'Division by zero. Make sure your divisor can never be zero.',
        detail: 'What to fix: ZeroDivisionError — your code divided a number by zero.\n\nFix: check the denominator before dividing:\n  if denominator != 0:\n      result = numerator / denominator',
      };
    if (/syntax error/i.test(errorText))
      return {
        short: 'SQL syntax error. Check your keywords, commas, and quotation marks.',
        detail: 'What to fix: SQL syntax error near the position shown.\n\nCommon causes:\n- Keyword misspelled (SELECT, FROM, WHERE, INSERT, etc.)\n- Missing comma between column names\n- String values not wrapped in single quotes\n- Missing semicolon at the end of the statement\n- Unmatched parenthesis',
      };
    if (/no such table/i.test(errorText))
      return {
        short: 'Table not found. Check the table name matches exactly.',
        detail: 'What to fix: The table does not exist.\n\nCheck:\n- The table name is spelled exactly as it appears in the CREATE TABLE statement\n- If your exercise creates the table first, make sure that statement is included\n- Table names are case-sensitive in SQLite',
      };
    if (/no such column/i.test(errorText))
      return {
        short: 'Column not found. Check the column name matches the table definition.',
        detail: 'What to fix: The column name does not exist in the table.\n\nCheck:\n- The column is spelled exactly as it appears in the CREATE TABLE or schema\n- You are querying the correct table',
      };
    return {
      short: 'Read the error message — the type and line number tell you where to look.',
      detail: `Error output:\n${errorText}\n\nRead the error message carefully. It tells you the error type (the first word) and the line number. Start at that line and check the syntax carefully.`,
    };
  }
  if (attemptCount === 2)
    return {
      short: 'Still an error. Comment out parts of your code to isolate where it breaks.',
      detail: 'Still an error. Debugging tip: comment out parts of your code with # (Python) or // (JavaScript) until it runs, then uncomment sections one at a time to find the problem.\n\nIf still stuck, press "Show solution" to compare.',
    };
  return {
    short: 'Press "Show solution" to compare your code, then reset and try again.',
    detail: 'Press "Show solution" to compare your code with a working version. Study the differences, then press Reset and try to write it from memory.',
  };
}

// ===== Exercise builder =====
function buildExercise(exercise, lessonTitle, moduleId) {
  // Normalise: old format {prompt, starterCode, solution} → stepped format
  const steps = exercise.steps || [
    { instruction: exercise.prompt, starterCode: exercise.starterCode, solution: exercise.solution },
  ];

  const isExecutable = EXECUTABLE_LANGUAGES.has(moduleId);
  const schema = exercise.schema || null;

  const section = document.createElement('div');
  section.className = 'exercise-section';
  section.id = 'exercise-section';

  const h2 = document.createElement('h2');
  h2.className = 'exercise-title';
  h2.textContent = 'Coding Exercise';
  section.appendChild(h2);

  // Project context banner
  const mod = MODULES[moduleId];
  if (mod && mod.project && exercise.projectStep) {
    const projectBanner = document.createElement('div');
    projectBanner.className = 'project-context';
    projectBanner.setAttribute('role', 'note');
    projectBanner.setAttribute('aria-label',
      `Project: ${mod.project.name}, step ${exercise.projectStep}`);

    const projectLbl = document.createElement('span');
    projectLbl.className = 'project-label';
    projectLbl.textContent = `Project: ${mod.project.name}`;

    const stepLbl = document.createElement('span');
    stepLbl.className = 'project-step-label';
    stepLbl.textContent = exercise.projectStepLabel
      ? `Step ${exercise.projectStep} — ${exercise.projectStepLabel}`
      : `Step ${exercise.projectStep}`;

    projectBanner.appendChild(projectLbl);
    projectBanner.appendChild(stepLbl);
    section.appendChild(projectBanner);
  }

  // Step counter header
  const stepHeader = document.createElement('div');
  stepHeader.className = 'step-header';
  stepHeader.setAttribute('aria-live', 'polite');
  section.appendChild(stepHeader);

  // Instruction paragraph
  const instructionEl = document.createElement('p');
  instructionEl.className = 'exercise-prompt';
  section.appendChild(instructionEl);

  const edId = `editor-${lessonTitle.replace(/\W+/g, '-')}`;
  const tipId = `${edId}-tip`;

  const lbl = document.createElement('label');
  lbl.setAttribute('for', edId);
  lbl.className = 'sr-only-label';
  section.appendChild(lbl);

  // Visible keyboard shortcut tip — also linked via aria-describedby so screen readers
  // announce it when the editor receives focus. This tells users how to exit the editor
  // without getting stuck on Tab-indentation.
  const editorTip = document.createElement('p');
  editorTip.id = tipId;
  editorTip.className = 'editor-keyboard-tip';
  editorTip.textContent = isExecutable
    ? 'Tab = indent  •  Ctrl+Enter = run  •  Escape = exit editor'
    : 'Tab = indent  •  Escape = exit editor and move to action buttons';
  section.appendChild(editorTip);

  const editor = document.createElement('textarea');
  editor.className = 'code-editor';
  editor.id = edId;
  editor.setAttribute('spellcheck', 'false');
  editor.setAttribute('autocorrect', 'off');
  editor.setAttribute('autocapitalize', 'off');
  editor.setAttribute('aria-describedby', tipId);

  editor.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = editor.selectionStart;
      const end = editor.selectionEnd;
      editor.value = editor.value.substring(0, s) + '  ' + editor.value.substring(end);
      editor.selectionStart = editor.selectionEnd = s + 2;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      runBtn.focus();
      announce('Exited code editor. Focus is now on the ' + runBtn.textContent.replace(/\s+Ctrl\+Enter/, '').trim() + ' button.');
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runBtn.click();
    }
  });

  section.appendChild(editor);

  const actions = document.createElement('div');
  actions.className = 'exercise-actions';

  const runBtn = document.createElement('button');
  runBtn.className = 'btn-primary';
  runBtn.textContent = isExecutable ? 'Run code  Ctrl+Enter' : 'Submit code';

  const solBtn = document.createElement('button');
  solBtn.className = 'btn-secondary';
  solBtn.textContent = 'Show solution';

  const resetBtn = document.createElement('button');
  resetBtn.className = 'btn-secondary';
  resetBtn.textContent = 'Reset';

  actions.appendChild(runBtn);
  actions.appendChild(solBtn);
  actions.appendChild(resetBtn);
  section.appendChild(actions);

  const output = document.createElement('div');
  output.className = 'exercise-output';
  output.setAttribute('role', 'region');
  output.setAttribute('aria-label', 'Exercise output');
  // aria-live is intentionally omitted: the element starts as display:none which
  // suppresses polite live-region updates in JAWS and NVDA. All announcements are
  // made explicitly via announce() so screen readers hear every message reliably.
  section.appendChild(output);

  // Next step / finish button — hidden until step is passed
  const nextBtn = document.createElement('button');
  nextBtn.className = 'btn-primary step-next-btn';
  nextBtn.setAttribute('hidden', '');
  section.appendChild(nextBtn);

  let currentStep = 0;
  let stepPassed = false;
  let solShown = false;
  let attemptCount = 0;

  function renderStep(idx) {
    const step = steps[idx];
    stepPassed = false;
    solShown = false;
    attemptCount = 0;
    nextBtn.setAttribute('hidden', '');
    output.textContent = '';
    output.classList.remove('show', 'success', 'error');

    stepHeader.textContent = `Step ${idx + 1} of ${steps.length}`;
    instructionEl.textContent = step.instruction;
    lbl.textContent = `Code editor for step ${idx + 1}: ${step.instruction}`;
    editor.setAttribute('aria-label', `Code editor, step ${idx + 1}: ${step.instruction}`);
    editor.value = step.starterCode;
    solBtn.textContent = 'Show solution';

    nextBtn.textContent = idx < steps.length - 1 ? 'Next step →' : 'Finish exercise ✓';
    announce(`Step ${idx + 1} of ${steps.length}. ${step.instruction}`);
  }

  function markStepPassed(message, isSuccess) {
    stepPassed = true;
    output.classList.add('show');  // show BEFORE setting content so CSS is ready
    output.textContent = message;
    output.classList.toggle('success', isSuccess);
    output.classList.toggle('error', !isSuccess);
    if (isSuccess) nextBtn.removeAttribute('hidden');
    // Announce to screen readers. For multi-line executable output extract the
    // verdict line so users hear the result first rather than raw output text.
    const lines = message.split('\n').map(l => l.trim()).filter(Boolean);
    const verdict = lines.find(l => /[✓✗]|correct|well done|submitted|looks good|complete/i.test(l)) || lines[0] || message;
    announce(verdict);
  }

  runBtn.addEventListener('click', async () => {
    const step = steps[currentStep];
    const code = editor.value;

    if (isExecutable && window.electronAPI) {
      runBtn.disabled = true;
      runBtn.textContent = 'Running…';
      output.classList.add('show');
      output.classList.remove('success', 'error');
      output.textContent = 'Running your code…';
      announce('Running your code…');

      try {
        const result = await window.electronAPI.runCode(code, moduleId, schema);
        runBtn.disabled = false;
        runBtn.textContent = 'Run code  Ctrl+Enter';

        if (result.success) {
          const out = result.output || '(No output)';
          if (step.expectedOutput !== undefined) {
            const passed = result.output.trim() === step.expectedOutput.trim();
            if (passed) {
              markStepPassed(`Output:\n${result.output}\n\n✓ Correct!`, true);
            } else {
              attemptCount++;
              const guidance = buildOutputHint(result.output, step.expectedOutput, attemptCount);
              output.classList.add('show', 'error');
              output.classList.remove('success');
              output.textContent = guidance.detail;
              announce(guidance.short);
            }
          } else {
            markStepPassed(`Output:\n${out}\n\nLooks good! Check the output matches what you expected.`, true);
          }
        } else {
          attemptCount++;
          const guidance = buildErrorGuidance(result.output, attemptCount);
          output.classList.add('show', 'error');
          output.classList.remove('success');
          output.textContent = guidance.detail;
          announce(guidance.short);
        }
      } catch (err) {
        runBtn.disabled = false;
        runBtn.textContent = 'Run code  Ctrl+Enter';
        const errMsg = 'Could not run code. Check that the required runtime is installed.';
        output.classList.add('show', 'error');
        output.textContent = errMsg;
        announce(errMsg);
      }
    } else {
      const step = steps[currentStep];
      if (step.solution) {
        attemptCount++;
        const missing = findMissingElements(code, step.solution, step.starterCode || '');
        if (missing.length === 0) {
          markStepPassed('Your code includes all the key elements. Well done!', true);
        } else {
          const guidance = buildDetailedGuidance(missing, attemptCount, step.hints);
          output.classList.add('show', 'error');
          output.classList.remove('success');
          output.textContent = guidance.detail;
          announce(guidance.short);
        }
      } else {
        markStepPassed('Code submitted! Compare your work with the solution to check your understanding.', true);
      }
    }
  });

  solBtn.addEventListener('click', () => {
    solShown = !solShown;
    const step = steps[currentStep];
    if (solShown) {
      editor.value = step.solution;
      solBtn.textContent = 'Hide solution';
      output.textContent = 'Solution loaded. Study it, then press Reset to try again.';
      output.classList.add('show');
      output.classList.remove('success', 'error');
      announce('Solution loaded into the code editor.');
    } else {
      editor.value = step.starterCode;
      solBtn.textContent = 'Show solution';
      output.textContent = '';
      output.classList.remove('show', 'success', 'error');
      announce('Editor reset to starter code.');
    }
  });

  resetBtn.addEventListener('click', () => {
    editor.value = steps[currentStep].starterCode;
    solShown = false;
    attemptCount = 0;
    solBtn.textContent = 'Show solution';
    output.textContent = '';
    output.classList.remove('show', 'success', 'error');
    stepPassed = false;
    nextBtn.setAttribute('hidden', '');
    announce('Editor reset to starter code.');
  });

  nextBtn.addEventListener('click', () => {
    if (currentStep < steps.length - 1) {
      currentStep++;
      renderStep(currentStep);
      editor.focus();
    } else {
      output.textContent = 'Exercise complete! Great work.';
      output.classList.add('show', 'success');
      nextBtn.setAttribute('hidden', '');
      announce('Exercise complete!');
    }
  });

  renderStep(0);
  return section;
}

// ===== Goal selector =====
function showGoalSelector() {
  mainContent.innerHTML = '';
  const section = document.createElement('section');
  section.setAttribute('aria-labelledby', 'goals-heading');

  const backBtn = document.createElement('button');
  backBtn.className = 'btn-back';
  backBtn.textContent = '← Back to home';
  backBtn.addEventListener('click', showWelcome);
  section.appendChild(backBtn);

  const h1 = document.createElement('h1');
  h1.id = 'goals-heading';
  h1.textContent = 'What do you want to build?';
  section.appendChild(h1);

  const intro = document.createElement('p');
  intro.textContent = 'Choose a goal and we\'ll map out a learning path with real project milestones built in.';
  section.appendChild(intro);

  const grid = document.createElement('ul');
  grid.className = 'goal-cards';
  grid.setAttribute('role', 'list');

  LEARNING_GOALS.forEach(goal => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.className = 'goal-card';
    if (state.activeGoal === goal.id) btn.classList.add('active');
    btn.setAttribute('aria-pressed', state.activeGoal === goal.id ? 'true' : 'false');

    const iconEl = document.createElement('span');
    iconEl.className = 'goal-card-icon';
    iconEl.setAttribute('aria-hidden', 'true');
    iconEl.textContent = goal.icon;

    const content = document.createElement('span');
    content.className = 'goal-card-content';

    const labelEl = document.createElement('strong');
    labelEl.textContent = goal.label;

    const descEl = document.createElement('span');
    descEl.className = 'goal-card-desc';
    descEl.textContent = goal.description;

    const metaEl = document.createElement('span');
    metaEl.className = 'goal-card-meta';
    metaEl.textContent = goal.modules.map(id => {
      const def = MODULE_DEFS.find(d => d.id === id);
      return def ? def.label : id;
    }).join(' → ');

    content.appendChild(labelEl);
    content.appendChild(descEl);
    content.appendChild(metaEl);
    btn.appendChild(iconEl);
    btn.appendChild(content);
    btn.addEventListener('click', () => showGoalPath(goal.id));
    li.appendChild(btn);
    grid.appendChild(li);
  });

  section.appendChild(grid);
  mainContent.appendChild(section);
  announce('Choose a goal. ' + LEARNING_GOALS.length + ' options available.');
  h1.setAttribute('tabindex', '-1');
  h1.focus();
}

// ===== Goal path =====
function showGoalPath(goalId) {
  const goal = LEARNING_GOALS.find(g => g.id === goalId);
  if (!goal) return;

  mainContent.innerHTML = '';
  const section = document.createElement('section');
  section.setAttribute('aria-labelledby', 'goal-path-heading');

  const backBtn = document.createElement('button');
  backBtn.className = 'btn-back';
  backBtn.textContent = '← All goals';
  backBtn.addEventListener('click', showGoalSelector);
  section.appendChild(backBtn);

  const header = document.createElement('div');
  header.className = 'goal-path-header';

  const iconEl = document.createElement('span');
  iconEl.className = 'goal-path-icon';
  iconEl.setAttribute('aria-hidden', 'true');
  iconEl.textContent = goal.icon;

  const h1 = document.createElement('h1');
  h1.id = 'goal-path-heading';
  h1.textContent = goal.label;

  const descEl = document.createElement('p');
  descEl.textContent = goal.description;

  header.appendChild(iconEl);
  header.appendChild(h1);
  header.appendChild(descEl);
  section.appendChild(header);

  // Path steps
  const pathSection = document.createElement('section');
  pathSection.setAttribute('aria-label', 'Learning path');
  pathSection.className = 'goal-path-steps';

  const pathHeading = document.createElement('h2');
  pathHeading.textContent = 'Your learning path';
  pathSection.appendChild(pathHeading);

  const list = document.createElement('ol');
  list.className = 'goal-path-list';

  goal.modules.forEach((moduleId, i) => {
    const mod = MODULES[moduleId];
    const def = MODULE_DEFS.find(d => d.id === moduleId);
    if (!mod || !def) return;

    const done = state.completedLessons[moduleId] &&
      state.completedLessons[moduleId].size >= mod.lessons.length;

    const li = document.createElement('li');
    li.className = 'goal-path-step' + (done ? ' completed' : '');

    const stepBtn = document.createElement('button');
    stepBtn.className = 'goal-path-module-btn';
    stepBtn.setAttribute('aria-label',
      `${def.label} — ${mod.lessons.length} lessons${done ? ', completed' : ''}. Click to open.`);

    const numEl = document.createElement('span');
    numEl.className = 'goal-step-num';
    numEl.setAttribute('aria-hidden', 'true');
    numEl.textContent = done ? '✓' : String(i + 1);

    const stepIcon = document.createElement('span');
    stepIcon.className = 'goal-step-icon';
    stepIcon.setAttribute('aria-hidden', 'true');
    stepIcon.textContent = def.icon;

    const stepBody = document.createElement('span');
    stepBody.className = 'goal-step-body';

    const stepLabel = document.createElement('span');
    stepLabel.className = 'goal-step-label';
    stepLabel.textContent = def.label;

    const stepMeta = document.createElement('span');
    stepMeta.className = 'goal-step-meta';
    stepMeta.textContent = mod.lessons.length + ' lessons';

    stepBody.appendChild(stepLabel);
    stepBody.appendChild(stepMeta);
    stepBtn.appendChild(numEl);
    stepBtn.appendChild(stepIcon);
    stepBtn.appendChild(stepBody);
    stepBtn.addEventListener('click', () => {
      saveActiveGoal(goalId);
      loadModule(moduleId);
    });
    li.appendChild(stepBtn);

    // Milestone after this module?
    const milestone = goal.milestones.find(m => m.afterModule === moduleId);
    if (milestone) {
      const ms = document.createElement('div');
      ms.className = 'goal-milestone-card';
      ms.setAttribute('role', 'note');

      const msHeader = document.createElement('div');
      msHeader.className = 'goal-milestone-header';

      const msFlag = document.createElement('span');
      msFlag.setAttribute('aria-hidden', 'true');
      msFlag.textContent = '🏁';

      const msBadge = document.createElement('span');
      msBadge.className = 'milestone-badge';
      msBadge.textContent = 'Project milestone';

      msHeader.appendChild(msFlag);
      msHeader.appendChild(msBadge);

      const msTitle = document.createElement('strong');
      msTitle.textContent = milestone.title;

      const msPrompt = document.createElement('p');
      msPrompt.textContent = milestone.prompt;

      ms.appendChild(msHeader);
      ms.appendChild(msTitle);
      ms.appendChild(msPrompt);
      li.appendChild(ms);
    }

    list.appendChild(li);
  });

  pathSection.appendChild(list);
  section.appendChild(pathSection);

  // Actions
  const actions = document.createElement('div');
  actions.className = 'goal-path-actions';

  const firstIncomplete = goal.modules.find(id => {
    const mod = MODULES[id];
    return mod && (!state.completedLessons[id] || state.completedLessons[id].size < mod.lessons.length);
  });
  const isResume = state.activeGoal === goalId && firstIncomplete && firstIncomplete !== goal.modules[0];

  const startBtn = document.createElement('button');
  startBtn.className = 'btn-primary';
  startBtn.textContent = isResume ? 'Resume path' : 'Start this path';
  startBtn.addEventListener('click', () => {
    saveActiveGoal(goalId);
    loadModule(firstIncomplete || goal.modules[0]);
    announce('Starting ' + goal.label + ' path.');
  });
  actions.appendChild(startBtn);

  if (state.activeGoal === goalId) {
    const clearBtn = document.createElement('button');
    clearBtn.className = 'btn-secondary';
    clearBtn.textContent = 'Clear goal';
    clearBtn.addEventListener('click', () => {
      saveActiveGoal(null);
      announce('Goal cleared.');
      showGoalSelector();
    });
    actions.appendChild(clearBtn);
  }

  section.appendChild(actions);
  mainContent.appendChild(section);
  announce(goal.label + '. ' + goal.modules.length + ' modules in this path.');
  h1.setAttribute('tabindex', '-1');
  h1.focus();
}

// ===== Diagnostic quiz =====
function showDiagnosticQuiz() {
  mainContent.innerHTML = '';
  let currentQ = 0;
  const answers = new Array(DIAGNOSTIC_QUESTIONS.length).fill(null);

  const section = document.createElement('section');
  section.setAttribute('aria-labelledby', 'quiz-heading');

  const backBtn = document.createElement('button');
  backBtn.className = 'btn-back';
  backBtn.textContent = '← Back to home';
  backBtn.addEventListener('click', showWelcome);
  section.appendChild(backBtn);

  const h1 = document.createElement('h1');
  h1.id = 'quiz-heading';
  h1.textContent = 'Knowledge Check';
  section.appendChild(h1);

  const intro = document.createElement('p');
  intro.textContent = '10 quick questions to find where you are. There are no wrong answers — just be honest about what you know.';
  section.appendChild(intro);

  // Progress
  const progressWrap = document.createElement('div');
  progressWrap.className = 'quiz-progress';

  const progressBar = document.createElement('div');
  progressBar.className = 'quiz-progress-bar';
  progressBar.setAttribute('role', 'progressbar');
  progressBar.setAttribute('aria-valuemin', '0');
  progressBar.setAttribute('aria-valuemax', String(DIAGNOSTIC_QUESTIONS.length));
  progressBar.setAttribute('aria-valuenow', '1');
  progressBar.setAttribute('aria-label', 'Quiz progress');

  const progressFill = document.createElement('div');
  progressFill.className = 'quiz-progress-fill';
  progressBar.appendChild(progressFill);
  progressWrap.appendChild(progressBar);
  section.appendChild(progressWrap);

  // Question container
  const qWrap = document.createElement('div');
  qWrap.className = 'quiz-question-container';
  section.appendChild(qWrap);

  mainContent.appendChild(section);

  function renderQuestion(index) {
    qWrap.innerHTML = '';
    const q = DIAGNOSTIC_QUESTIONS[index];
    const pct = ((index + 1) / DIAGNOSTIC_QUESTIONS.length) * 100;
    progressFill.style.width = pct + '%';
    progressBar.setAttribute('aria-valuenow', String(index + 1));

    const counter = document.createElement('p');
    counter.className = 'quiz-counter';
    counter.setAttribute('aria-live', 'polite');
    counter.textContent = `Question ${index + 1} of ${DIAGNOSTIC_QUESTIONS.length}`;

    const qText = document.createElement('h2');
    qText.className = 'quiz-question-text';
    qText.textContent = q.question;

    const optList = document.createElement('ul');
    optList.className = 'quiz-options';
    optList.setAttribute('role', 'list');

    q.options.forEach((opt, i) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.className = 'quiz-option-btn';
      if (answers[index] === i) btn.classList.add('selected');
      btn.setAttribute('aria-pressed', answers[index] === i ? 'true' : 'false');
      btn.textContent = opt;
      btn.addEventListener('click', () => {
        answers[index] = i;
        optList.querySelectorAll('.quiz-option-btn').forEach((b, bi) => {
          b.classList.toggle('selected', bi === i);
          b.setAttribute('aria-pressed', bi === i ? 'true' : 'false');
        });
        // Show or update next button
        const existing = qWrap.querySelector('.quiz-nav .btn-primary');
        if (!existing) {
          const nav = qWrap.querySelector('.quiz-nav');
          if (nav) {
            if (index < DIAGNOSTIC_QUESTIONS.length - 1) {
              const nextBtn = document.createElement('button');
              nextBtn.className = 'btn-primary';
              nextBtn.textContent = 'Next →';
              nextBtn.addEventListener('click', () => { currentQ = index + 1; renderQuestion(currentQ); });
              nav.appendChild(nextBtn);
            } else {
              const finishBtn = document.createElement('button');
              finishBtn.className = 'btn-primary';
              finishBtn.textContent = 'See my results';
              finishBtn.addEventListener('click', () => showDiagnosticResults(answers));
              nav.appendChild(finishBtn);
            }
          }
        }
      });
      li.appendChild(btn);
      optList.appendChild(li);
    });

    const nav = document.createElement('div');
    nav.className = 'quiz-nav';

    if (index > 0) {
      const prevBtn = document.createElement('button');
      prevBtn.className = 'btn-secondary';
      prevBtn.textContent = '← Previous';
      prevBtn.addEventListener('click', () => { currentQ = index - 1; renderQuestion(currentQ); });
      nav.appendChild(prevBtn);
    }

    // If already answered, show next/finish immediately
    if (answers[index] !== null) {
      if (index < DIAGNOSTIC_QUESTIONS.length - 1) {
        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn-primary';
        nextBtn.textContent = 'Next →';
        nextBtn.addEventListener('click', () => { currentQ = index + 1; renderQuestion(currentQ); });
        nav.appendChild(nextBtn);
      } else {
        const finishBtn = document.createElement('button');
        finishBtn.className = 'btn-primary';
        finishBtn.textContent = 'See my results';
        finishBtn.addEventListener('click', () => showDiagnosticResults(answers));
        nav.appendChild(finishBtn);
      }
    }

    qWrap.appendChild(counter);
    qWrap.appendChild(qText);
    qWrap.appendChild(optList);
    qWrap.appendChild(nav);

    qText.setAttribute('tabindex', '-1');
    qText.focus();
    announce(`Question ${index + 1} of ${DIAGNOSTIC_QUESTIONS.length}: ${q.question}`);
  }

  renderQuestion(0);
}

function showDiagnosticResults(answers) {
  // Score by area
  const areaCorrect = {}, areaTotal = {};
  DIAGNOSTIC_QUESTIONS.forEach((q, i) => {
    if (!areaTotal[q.area]) { areaTotal[q.area] = 0; areaCorrect[q.area] = 0; }
    areaTotal[q.area]++;
    if (answers[i] === q.answer) areaCorrect[q.area]++;
  });

  const totalScore = DIAGNOSTIC_QUESTIONS.filter((q, i) => answers[i] === q.answer).length;

  // Recommend based on first weak area in learning order
  const areaOrder = ['programming', 'html', 'css', 'javascript', 'git', 'web'];
  const areaLabels = { programming: 'Programming fundamentals', html: 'HTML', css: 'CSS', javascript: 'JavaScript', git: 'Git & version control', web: 'Web concepts' };
  const areaModules = { programming: 'think', html: 'html', css: 'css', javascript: 'javascript', git: 'git', web: 'html' };
  const areaReasons = {
    programming: 'Starting with programming thinking will make every other module click faster.',
    html:        'HTML is the foundation of the web — everything else builds on it.',
    css:         'You know HTML well. CSS is your logical next step.',
    javascript:  'You have the foundations. JavaScript unlocks dynamic behaviour.',
    git:         'You know the web stack well. Git is essential before any real project.',
    web:         'Revisiting core HTML will fill in the gaps before moving on.',
  };

  let recommendedArea = areaOrder.find(a => (areaCorrect[a] || 0) < areaTotal[a]) || 'git';
  const recommendedModuleId = areaModules[recommendedArea];
  const recommendedReason   = areaReasons[recommendedArea];
  const recDef = MODULE_DEFS.find(d => d.id === recommendedModuleId);

  const weakAreas   = areaOrder.filter(a => areaTotal[a] && (areaCorrect[a] || 0) < areaTotal[a]).map(a => areaLabels[a]);
  const strongAreas = areaOrder.filter(a => areaTotal[a] && areaCorrect[a] === areaTotal[a]).map(a => areaLabels[a]);

  mainContent.innerHTML = '';
  const section = document.createElement('section');
  section.setAttribute('aria-labelledby', 'results-heading');

  const h1 = document.createElement('h1');
  h1.id = 'results-heading';
  h1.textContent = 'Your Results';
  section.appendChild(h1);

  // Score badge
  const scoreBadge = document.createElement('div');
  scoreBadge.className = 'quiz-score-badge';
  scoreBadge.setAttribute('aria-label', `You scored ${totalScore} out of ${DIAGNOSTIC_QUESTIONS.length}`);
  const scoreNum = document.createElement('span');
  scoreNum.className = 'quiz-score-num';
  scoreNum.setAttribute('aria-hidden', 'true');
  scoreNum.textContent = `${totalScore}/${DIAGNOSTIC_QUESTIONS.length}`;
  const scoreLabel = document.createElement('span');
  scoreLabel.className = 'quiz-score-label';
  scoreLabel.setAttribute('aria-hidden', 'true');
  scoreLabel.textContent = 'correct';
  scoreBadge.appendChild(scoreNum);
  scoreBadge.appendChild(scoreLabel);
  section.appendChild(scoreBadge);

  // Area breakdown
  const breakdown = document.createElement('div');
  breakdown.className = 'quiz-breakdown';

  if (strongAreas.length) {
    const strongBox = document.createElement('div');
    strongBox.className = 'quiz-area-box quiz-area-strong';
    const sh = document.createElement('h2');
    sh.textContent = 'Strong areas';
    const sl = document.createElement('ul');
    strongAreas.forEach(a => { const li = document.createElement('li'); li.textContent = a; sl.appendChild(li); });
    strongBox.appendChild(sh);
    strongBox.appendChild(sl);
    breakdown.appendChild(strongBox);
  }

  if (weakAreas.length) {
    const weakBox = document.createElement('div');
    weakBox.className = 'quiz-area-box quiz-area-weak';
    const wh = document.createElement('h2');
    wh.textContent = 'Areas to focus on';
    const wl = document.createElement('ul');
    weakAreas.forEach(a => { const li = document.createElement('li'); li.textContent = a; wl.appendChild(li); });
    weakBox.appendChild(wh);
    weakBox.appendChild(wl);
    breakdown.appendChild(weakBox);
  }

  section.appendChild(breakdown);

  // Recommendation
  const rec = document.createElement('div');
  rec.className = 'quiz-recommendation';
  rec.setAttribute('role', 'note');

  const recH = document.createElement('h2');
  recH.textContent = 'Recommended starting point';

  const recModule = document.createElement('p');
  recModule.className = 'quiz-rec-module';
  recModule.textContent = recDef ? `${recDef.icon} ${recDef.label}` : recommendedModuleId;

  const recReason = document.createElement('p');
  recReason.textContent = recommendedReason;

  rec.appendChild(recH);
  rec.appendChild(recModule);
  rec.appendChild(recReason);
  section.appendChild(rec);

  // Actions
  const actions = document.createElement('div');
  actions.className = 'quiz-result-actions';

  const startBtn = document.createElement('button');
  startBtn.className = 'btn-primary';
  startBtn.textContent = `Start with ${recDef ? recDef.label : recommendedModuleId}`;
  startBtn.addEventListener('click', () => loadModule(recommendedModuleId));

  const goalBtn = document.createElement('button');
  goalBtn.className = 'btn-secondary';
  goalBtn.textContent = 'Set a learning goal instead';
  goalBtn.addEventListener('click', showGoalSelector);

  const homeBtn2 = document.createElement('button');
  homeBtn2.className = 'btn-secondary';
  homeBtn2.textContent = 'Browse all modules';
  homeBtn2.addEventListener('click', showWelcome);

  actions.appendChild(startBtn);
  actions.appendChild(goalBtn);
  actions.appendChild(homeBtn2);
  section.appendChild(actions);

  mainContent.appendChild(section);
  announce(`Results: ${totalScore} out of ${DIAGNOSTIC_QUESTIONS.length}. Recommended start: ${recDef ? recDef.label : recommendedModuleId}.`);
  h1.setAttribute('tabindex', '-1');
  h1.focus();
}

// ===== Welcome screen =====
function buildModuleCards(welcome) {
  const filtered = activeCategory === 'all'
    ? MODULE_DEFS
    : MODULE_DEFS.filter(d => d.category === activeCategory);

  const statusMsg = activeCategory === 'all'
    ? `Showing all ${filtered.length} modules`
    : `Showing ${filtered.length} ${activeCategory} module${filtered.length !== 1 ? 's' : ''}`;

  const status = document.createElement('p');
  status.className = 'filter-status sr-only';
  status.setAttribute('aria-live', 'polite');
  status.setAttribute('aria-atomic', 'true');
  status.textContent = statusMsg;

  const cards = document.createElement('ul');
  cards.className = 'module-cards';

  filtered.forEach(({ id, icon, label, note, category }) => {
    const mod = MODULES[id];
    if (!mod) return;
    const count = mod.lessons.length;
    const done  = state.completedLessons[id] ? state.completedLessons[id].size : 0;
    const progressText = done > 0 ? ` — ${done}/${count} complete` : '';
    const desc = note ? `${count} lessons — ${note}${progressText}` : `${count} lessons${progressText}`;
    const catLabel = category.charAt(0).toUpperCase() + category.slice(1);

    const li = document.createElement('li');

    const card = document.createElement('button');
    card.className = 'module-start-card';
    card.setAttribute('aria-label', `${label} — ${desc} — ${catLabel}`);

    const iconSpan = document.createElement('span');
    iconSpan.className = 'card-icon';
    iconSpan.setAttribute('aria-hidden', 'true');
    iconSpan.textContent = icon;

    const labelSpan = document.createElement('span');
    labelSpan.className = 'card-label';
    labelSpan.setAttribute('aria-hidden', 'true');
    labelSpan.textContent = label;

    const descSpan = document.createElement('span');
    descSpan.className = 'card-desc';
    descSpan.setAttribute('aria-hidden', 'true');
    descSpan.textContent = desc;

    const badge = document.createElement('span');
    badge.className = `card-category-badge card-category-badge--${category}`;
    badge.setAttribute('aria-hidden', 'true');
    badge.textContent = catLabel;

    card.appendChild(iconSpan);
    card.appendChild(labelSpan);
    card.appendChild(descSpan);
    card.appendChild(badge);
    card.addEventListener('click', () => loadModule(id));
    li.appendChild(card);
    cards.appendChild(li);
  });

  return { cards, status, statusMsg };
}

function showWelcome() {
  mainContent.innerHTML = '';

  const welcome = document.createElement('section');
  welcome.className = 'welcome-screen';
  welcome.setAttribute('aria-labelledby', 'welcome-heading');

  const h1 = document.createElement('h1');
  h1.id = 'welcome-heading';
  h1.textContent = 'CodeMaster';

  const p1 = document.createElement('p');
  p1.textContent = 'A guided coding curriculum for the modern web developer.';

  welcome.appendChild(h1);
  welcome.appendChild(p1);

  // ---- Active goal banner (shown when a goal is set) ----
  if (state.activeGoal) {
    const goal = LEARNING_GOALS.find(g => g.id === state.activeGoal);
    if (goal) {
      const completedCount = goal.modules.filter(id => {
        const mod = MODULES[id];
        return mod && state.completedLessons[id] && state.completedLessons[id].size >= mod.lessons.length;
      }).length;

      const banner = document.createElement('div');
      banner.className = 'active-goal-banner';
      banner.setAttribute('role', 'region');
      banner.setAttribute('aria-label', 'Active learning goal');

      const bannerLeft = document.createElement('div');
      bannerLeft.className = 'active-goal-banner-left';

      const bannerTitle = document.createElement('strong');
      bannerTitle.textContent = `${goal.icon} ${goal.label}`;

      const bannerProgress = document.createElement('span');
      bannerProgress.className = 'active-goal-progress';
      bannerProgress.textContent = `${completedCount} of ${goal.modules.length} modules complete`;

      bannerLeft.appendChild(bannerTitle);
      bannerLeft.appendChild(bannerProgress);

      const bannerActions = document.createElement('div');
      bannerActions.className = 'active-goal-banner-actions';

      const continueBtn = document.createElement('button');
      continueBtn.className = 'btn-primary';
      continueBtn.textContent = completedCount > 0 ? 'Resume path' : 'View path';
      continueBtn.addEventListener('click', () => showGoalPath(state.activeGoal));

      const changeBtn = document.createElement('button');
      changeBtn.className = 'btn-secondary';
      changeBtn.textContent = 'Change goal';
      changeBtn.addEventListener('click', showGoalSelector);

      bannerActions.appendChild(continueBtn);
      bannerActions.appendChild(changeBtn);
      banner.appendChild(bannerLeft);
      banner.appendChild(bannerActions);
      welcome.appendChild(banner);
    }
  } else {
    // ---- Get-started section (shown when no goal is set) ----
    const getStarted = document.createElement('section');
    getStarted.className = 'get-started-section';
    getStarted.setAttribute('aria-labelledby', 'get-started-heading');

    const gsHeading = document.createElement('h2');
    gsHeading.id = 'get-started-heading';
    gsHeading.textContent = 'How would you like to get started?';
    getStarted.appendChild(gsHeading);

    const gsCards = document.createElement('div');
    gsCards.className = 'get-started-cards';

    function makePathCard(icon, title, desc, onClick) {
      const btn = document.createElement('button');
      btn.className = 'get-started-card';
      const iconEl = document.createElement('span');
      iconEl.className = 'get-started-card-icon';
      iconEl.setAttribute('aria-hidden', 'true');
      iconEl.textContent = icon;
      const bodyEl = document.createElement('span');
      bodyEl.className = 'get-started-card-body';
      const titleEl = document.createElement('strong');
      titleEl.textContent = title;
      const descEl = document.createElement('span');
      descEl.textContent = desc;
      bodyEl.appendChild(titleEl);
      bodyEl.appendChild(descEl);
      btn.appendChild(iconEl);
      btn.appendChild(bodyEl);
      btn.addEventListener('click', onClick);
      return btn;
    }

    gsCards.appendChild(makePathCard(
      '🧠', 'Find my starting point',
      'Answer 10 quick questions to see what you already know and get a personalised recommendation.',
      showDiagnosticQuiz
    ));
    gsCards.appendChild(makePathCard(
      '🎯', 'Build something specific',
      'Choose a project goal and get a step-by-step learning path with real project milestones.',
      showGoalSelector
    ));

    getStarted.appendChild(gsCards);
    welcome.appendChild(getStarted);
  }

  // ---- Browse label ----
  const browseLabel = document.createElement('p');
  browseLabel.className = 'browse-label';
  browseLabel.textContent = state.activeGoal ? 'Or browse all modules:' : 'Or jump straight to a module:';
  welcome.appendChild(browseLabel);

  // ---- Category filter bar ----
  const filterGroup = document.createElement('div');
  filterGroup.className = 'category-filters';
  filterGroup.setAttribute('role', 'group');
  filterGroup.setAttribute('aria-label', 'Filter modules by difficulty');

  [
    { value: 'all',          label: 'All' },
    { value: 'beginner',     label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced',     label: 'Advanced' },
  ].forEach(({ value, label }) => {
    const btn = document.createElement('button');
    btn.className = 'category-filter-btn';
    btn.dataset.category = value;
    btn.textContent = label;
    btn.setAttribute('aria-pressed', value === activeCategory ? 'true' : 'false');
    btn.addEventListener('click', () => {
      activeCategory = value;
      filterGroup.querySelectorAll('.category-filter-btn').forEach(b => {
        b.setAttribute('aria-pressed', b.dataset.category === value ? 'true' : 'false');
      });
      const old = welcome.querySelector('.module-cards');
      const oldStatus = welcome.querySelector('.filter-status');
      if (old) old.remove();
      if (oldStatus) oldStatus.remove();
      const { cards, status, statusMsg } = buildModuleCards(welcome);
      welcome.appendChild(status);
      welcome.appendChild(cards);
      announce(statusMsg);
    });
    filterGroup.appendChild(btn);
  });

  // ---- Initial cards ----
  const { cards, status } = buildModuleCards(welcome);

  welcome.appendChild(filterGroup);
  welcome.appendChild(status);
  welcome.appendChild(cards);
  mainContent.appendChild(welcome);
  h1.setAttribute('tabindex', '-1');
  h1.focus();
}

// ===== Auto-updater UI =====
function initUpdater() {
  const modal           = document.getElementById('update-modal');
  const modalHeading    = document.getElementById('update-modal-heading');
  const modalNotes      = document.getElementById('update-modal-notes');
  const progressSection = document.getElementById('update-modal-progress');
  const progressBar     = document.getElementById('update-modal-bar');
  const progressLabel   = document.getElementById('update-modal-progress-label');
  const modalStatus     = document.getElementById('update-modal-status');
  const btnInstall      = document.getElementById('btn-update-install');
  const btnLater        = document.getElementById('btn-update-later');

  if (!window.electronAPI) return;

  // ---- Focus trap ----
  let _trapFocus = null;

  function openUpdateModal() {
    modal.hidden = false;
    btnLater.focus();
    _trapFocus = (e) => {
      if (e.key !== 'Tab') return;
      const focusable = [...modal.querySelectorAll('button:not([hidden])')];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last  = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    };
    modal.addEventListener('keydown', _trapFocus);
  }

  function closeUpdateModal() {
    modal.hidden = true;
    if (_trapFocus) modal.removeEventListener('keydown', _trapFocus);
    _trapFocus = null;
  }

  btnLater.addEventListener('click', closeUpdateModal);

  // ---- Version display ----
  window.electronAPI.getVersion().then(v => {
    const el = document.getElementById('app-version-display');
    if (el) el.textContent = `v${v}`;
  });

  // ---- Updater events ----
  window.electronAPI.onUpdateAvailable((info) => {
    const notes = info.releaseNotes
      ? info.releaseNotes.replace(/<[^>]+>/g, '').trim()
      : 'Improvements and bug fixes.';
    modalHeading.textContent = `What's New in CodeMaster v${info.version}`;
    modalNotes.textContent = notes;
    modalStatus.textContent = 'Downloading update…';
    progressBar.style.setProperty('--progress', '0%');
    progressBar.setAttribute('aria-valuenow', 0);
    progressLabel.textContent = '0%';
    progressSection.hidden = false;
    btnInstall.hidden = true;
    openUpdateModal();
    announce(`Update available: Version ${info.version}. Downloading now.`);
    window.electronAPI.downloadUpdate();
  });

  window.electronAPI.onDownloadProgress((progress) => {
    progressBar.style.setProperty('--progress', `${progress.percent}%`);
    progressBar.setAttribute('aria-valuenow', progress.percent);
    progressLabel.textContent = `${progress.percent}%`;
  });

  window.electronAPI.onUpdateDownloaded((info) => {
    progressSection.hidden = true;
    modalStatus.textContent = 'Update ready. Restart CodeMaster to apply it.';
    btnInstall.hidden = false;
    btnInstall.focus();
    announce(`Version ${info.version} is downloaded and ready to install.`);
  });

  window.electronAPI.onUpdateError(() => {
    if (!modal.hidden) {
      progressSection.hidden = true;
      modalStatus.textContent = 'Download failed. Please check your connection and try again later.';
    }
  });

  btnInstall.addEventListener('click', () => {
    window.electronAPI.installUpdate();
  });
}

// ===== Feedback & Help panels =====
function initFeedbackHelp() {
  const feedbackBtn     = document.getElementById('feedback-btn');
  const feedbackModal   = document.getElementById('feedback-modal');
  const feedbackForm    = document.getElementById('feedback-form');
  const feedbackType    = document.getElementById('feedback-type');
  const feedbackTitle   = document.getElementById('feedback-title');
  const feedbackBody    = document.getElementById('feedback-body');
  const feedbackTitleError = document.getElementById('feedback-title-error');
  const btnCloseFeedback = document.getElementById('btn-close-feedback');

  const helpBtn     = document.getElementById('help-btn');
  const helpModal   = document.getElementById('help-modal');
  const helpEmail   = document.getElementById('help-email-link');
  const helpGithub  = document.getElementById('help-github-link');
  const btnCloseHelp = document.getElementById('btn-close-help');

  const REPO = 'https://github.com/blindgeek1989/CodeMaster';
  const HELP_EMAIL = 'blindgeek1989@gmail.com';

  function openModal(modal, firstFocusable, triggerEl) {
    modal.hidden = false;
    modal._trigger = triggerEl;
    firstFocusable.focus();
    const handler = (e) => {
      if (e.key === 'Escape') { closeModal(modal); return; }
      if (e.key !== 'Tab') return;
      const els = [...modal.querySelectorAll(
        'button:not([disabled]), [href], input, select, textarea, [tabindex="0"]'
      )];
      const first = els[0];
      const last  = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    };
    modal.addEventListener('keydown', handler);
    modal._trapHandler = handler;
    modal._outsideHandler = (e) => { if (e.target === modal) closeModal(modal); };
    modal.addEventListener('click', modal._outsideHandler);
  }

  function closeModal(modal) {
    modal.hidden = true;
    if (modal._trapHandler) { modal.removeEventListener('keydown', modal._trapHandler); modal._trapHandler = null; }
    if (modal._outsideHandler) { modal.removeEventListener('click', modal._outsideHandler); modal._outsideHandler = null; }
    if (modal._trigger) { modal._trigger.focus(); modal._trigger = null; }
  }

  function openExternal(url) {
    if (window.electronAPI && window.electronAPI.openExternal) {
      window.electronAPI.openExternal(url);
    } else {
      window.open(url, '_blank', 'noopener');
    }
  }

  // ---- Feedback ----
  const labelMap = { bug: 'bug', feature: 'enhancement', general: 'feedback' };

  feedbackBtn.addEventListener('click', () => openModal(feedbackModal, feedbackTitle, feedbackBtn));

  btnCloseFeedback.addEventListener('click', () => closeModal(feedbackModal));

  feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = feedbackTitle.value.trim();
    if (!title) {
      feedbackTitle.setAttribute('aria-invalid', 'true');
      feedbackTitleError.textContent = 'Please enter a title.';
      feedbackTitleError.hidden = false;
      feedbackTitle.focus();
      return;
    }
    feedbackTitle.removeAttribute('aria-invalid');
    feedbackTitleError.hidden = true;

    const type   = feedbackType.value;
    const label  = labelMap[type] || 'feedback';
    const body   = feedbackBody.value.trim();
    const url    = `${REPO}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}&labels=${encodeURIComponent(label)}`;
    openExternal(url);
    closeModal(feedbackModal);
    announce('Opening GitHub to create your issue. Thank you for the feedback!');
  });

  feedbackTitle.addEventListener('input', () => {
    if (feedbackTitle.value.trim()) {
      feedbackTitle.removeAttribute('aria-invalid');
      feedbackTitleError.hidden = true;
    }
  });

  // ---- Help ----
  helpEmail.href  = `mailto:${HELP_EMAIL}?subject=CodeMaster%20Help`;
  helpGithub.href = REPO;

  helpEmail.addEventListener('click', (e) => { e.preventDefault(); openExternal(helpEmail.href); });
  helpGithub.addEventListener('click', (e) => { e.preventDefault(); openExternal(helpGithub.href); });

  helpBtn.addEventListener('click', () => openModal(helpModal, btnCloseHelp, helpBtn));

  btnCloseHelp.addEventListener('click', () => closeModal(helpModal));
}

// ===== Init =====
function init() {
  loadProgress();
  loadActiveGoal();
  renderBookmarksSidebar();
  initFontSize();
  checkAndShowResumeDialog();
  initUpdater();
  initFeedbackHelp();

  homeBtn.addEventListener('click', () => {
    showWelcome();
    announce('Home screen');
  });

  bookmarksToggleBtn.addEventListener('click', () => {
    const isOpen = bookmarksPanel.hidden === false;
    if (isOpen) {
      bookmarksPanel.hidden = true;
      bookmarksToggleBtn.setAttribute('aria-expanded', 'false');
    } else {
      renderBookmarksSidebar();
      if (!bookmarksPanel.hidden) {
        bookmarksToggleBtn.setAttribute('aria-expanded', 'true');
        const first = bookmarksList.querySelector('button');
        if (first) first.focus();
      } else {
        announce('No bookmarks saved yet.');
      }
    }
  });

  document.getElementById('glossary-btn').addEventListener('click', () => {
    showGlossary();
  });
}

document.addEventListener('DOMContentLoaded', init);
