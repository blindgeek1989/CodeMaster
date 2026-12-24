# Changelog

All notable changes to CodeMaster are documented here.
When you publish a GitHub Release, paste the relevant section into the release notes
so users see "What's new" in the update notification.

## [2.1.0] - 2026-12-23

### Added
- **21 new modules** — curriculum grows from 36 to 57 modules across all levels:
  - **Additional languages**: Go (Golang), C# (.NET), Rust, Bash Scripting, PHP
  - **Python ecosystem**: FastAPI, Django, Pandas & NumPy, Machine Learning with Python
  - **Frontend frameworks**: Vue.js, Svelte, Progressive Web Apps (PWA)
  - **Infrastructure & DevOps**: Kubernetes, GitHub Actions, Terraform
  - **Accessibility**: Accessible UI Components, Web Accessibility Testing
  - **AI & advanced topics**: LLM & AI Integration, System Design
  - **Career skills**: Technical Writing, Freelancing as a Developer
- Each new module contains 6 lessons with quiz questions and coding exercises
- All modules are searchable and appear in the module sidebar

## [2.0.2] - 2026-12-23

### Fixed
- **Exercise feedback silent for screen readers** — success messages, "Running your code…", and runtime-not-found errors were never announced. `markStepPassed` now calls `announce()` on every code path and extracts the verdict line from multi-line output so users hear the result immediately (e.g. "✓ Correct!" rather than a wall of output text first).
- **Wrong-answer guidance announced out of order** — the detailed guidance text was set on the output element while it still had `display:none`, which causes JAWS and NVDA to suppress the `aria-live` update entirely. The fix removes `aria-live` from the output div (which was unreliable) and routes all announcements through the assertive live region via explicit `announce()` calls. The order of operations is also corrected: the element is made visible before its text content is set.

## [2.0.1] - 2026-12-23

### Fixed
- **Code editor focus trap** — Tab no longer strands screen reader users inside the exercise editor. Pressing Escape now moves focus to the first action button and announces "Exited code editor". A visible keyboard shortcut hint (`Tab = indent  •  Escape = exit editor`) is shown beneath each editor and linked via `aria-describedby` so JAWS and NVDA read it aloud when the editor receives focus.

### Improved
- **Exercise guidance** — wrong-code feedback is now structured into three plain-language sections: "What to fix", "Why it matters", and "How to add it". A knowledge base of ~60 tokens (HTML tags, attributes, CSS properties, JS methods) provides specific, actionable guidance instead of a bare list of missing names.
  - Attempt 1: explains the first missing element in full (name, accessibility reason, exact syntax to write).
  - Attempt 2: repeats the how-to and suggests Show Solution.
  - Attempt 3+: directs the user to Show Solution without locking them out.
- **Error guidance for executable modules** (Python, SQL, PowerShell) now detects specific error types — `IndentationError`, `IndexError`, `AttributeError`, `ZeroDivisionError`, SQL `no such table/column` — each with a plain-English explanation and a concrete fix.
- Exercise steps now support an optional `hints: [...]` array. When provided, those hints are shown in order and take priority over token analysis.

## [2.0.0] - 2026-12-11

### Added
- **Linux & the Command Line** (8 lessons) — filesystem navigation, permissions, processes and systemd services, package management with apt, networking tools, SSH and key-based auth, text processing with grep/sed/awk, and shell scripting with cron jobs. Project: set up a production VPS from scratch.
- **Tailwind CSS** (8 lessons) — utility-first philosophy, installation and config, flexbox/grid/spacing layout, typography/color/visual style, responsive breakpoints, dark mode with class strategy, accessible components and forms with @apply, and production build optimization. Project: Notes App UI with full dark mode and accessibility.
- **MongoDB** (8 lessons) — SQL vs NoSQL decision guide, connecting with Mongoose, schemas and models with validation, full CRUD operations, querying with filters/sort/pagination/projection, relationships via embedding and populate(), indexes and performance analysis with explain(), and MongoDB Atlas deployment. Project: Notes API — MongoDB Edition.
- **Data Structures & Algorithms** (8 lessons) — Big O notation and complexity analysis, arrays and strings, objects/Maps/Sets with frequency counters, stacks and queues, linked lists and binary trees, sorting algorithms (bubble, insertion, merge, quicksort), problem-solving patterns (sliding window, two-pointer, fast/slow pointers), and dynamic programming with memoization. Project: Interview Prep Toolkit.
- **State Management with React** (8 lessons) — the state problem and when to use each tool, Context API and useReducer, Zustand for client state with persist middleware, TanStack Query (React Query) for server state, mutations and cache invalidation, optimistic updates with rollback, React.memo/useMemo/useCallback for performance, and React DevTools Profiler. Project: Notes App with full state architecture.
- **Testing with Playwright** (8 lessons) — E2E testing overview and the testing pyramid, installation and first test, locators (getByRole, getByLabel, getByText), user flow tests with global auth setup and storage state, network interception and API testing with the request fixture, accessibility testing with @axe-core/playwright, configuration/reporters/traces/debugging, and GitHub Actions CI/CD integration. Project: Notes App E2E Test Suite.
- **Two new learning goal milestones** in the Backend / Server-Side App path: "Own Your Server" (after Linux) and "Ship with Confidence" (after Playwright).
- Curriculum now contains **36 modules** (up from 29), covering the full modern web developer path from beginner HTML to advanced Redis, WebSockets, GraphQL, Docker, MongoDB, Tailwind, DSA, state management, and E2E testing.

## [1.9.5] - 2026-12-04

### Added
- **Knowledge Check quiz** — 10 questions across programming fundamentals, HTML, CSS, JavaScript, Git, and web concepts. Shows one question at a time with a progress bar. Results display strong and weak areas then recommend the best module to start with, with options to jump straight there, set a goal instead, or browse freely.
- **Goal-first learning paths** — 6 curated goals (Personal Website / Portfolio, Interactive Web App, Automate Tasks & Scripts, Backend / Server-Side App, Data Analysis & Databases, Break Into Tech). Each maps modules into an ordered sequence with real project milestones between steps. The chosen goal persists across sessions.
- **Active-goal banner on the welcome screen** — when a goal is set, the two path cards are replaced by a progress banner showing the goal name, modules complete, and Resume / Change goal buttons.
- **Goal context in module view** — opening a module that is on the active path shows a "Step X of Y in [Goal]" banner and displays the project milestone for that module so learners always know what they are building toward.

## [1.9.4] - 2026-12-04

### Changed
- Replaced skip-to-main link with proper ARIA landmark navigation — the header toolbar is now a `<nav aria-label="Application">` landmark, giving screen readers (NVDA, JAWS, Narrator) four navigable regions: banner, navigation, search, and main. This follows the Windows desktop app accessibility standard; skip links are a web-only workaround that is redundant when landmarks are properly structured.

## [1.5.0] - 2026-07-31

### Fixed
- Welcome screen module cards now use a proper `<ul>/<li>/<button>` structure — NVDA (and other screen readers) now announce them as buttons with their name and lesson count instead of "clickable"
- "What's new" link in the update banner now opens a proper modal dialog with focus trapped inside, Escape to close, and focus returned to the trigger button on close
- Update error message is now user-friendly ("Unable to check for updates. Please check your internet connection…") instead of exposing the raw internal error text; the message is also shown visually in the banner

## [1.4.0] - 2026-07-31

### Added
- SQL Fundamentals module — 10 lessons with real in-memory SQLite execution (via sql.js):
  What is SQL, SELECT, WHERE, Sorting/LIMIT, INSERT, UPDATE, DELETE, Aggregates/GROUP BY, JOINs, Putting It All Together
- PowerShell module — 8 lessons with real execution:
  What is the Command Line, Navigating, Files & Folders, Searching/Filtering, Variables/Pipelines, Conditionals/Loops, Functions/Scripts, Dev Tools
- Glossary panel — 68 searchable terms across all modules, filterable by term/definition/module
- Progress persistence — completed lessons now saved to localStorage and restored on next launch
- Font size controls — A− / A+ buttons in sidebar, saves preference, range 14–24px
- Ctrl+Enter keyboard shortcut to run code in any executable exercise editor
- Skip to exercise link — appears above lesson content, jumps directly to the coding exercise

## [1.3.0] - 2026-07-31

### Added
- Python Fundamentals module — 10 lessons from zero assumed knowledge:
  - Lesson 1: What Is Python? (history, uses, accessibility note)
  - Lesson 2: Your First Python Program (print, sep=, end=)
  - Lesson 3: Variables and Data Types (str, int, float, bool, type())
  - Lesson 4: Working with Strings (f-strings, .upper/.strip/.replace, len, indexing)
  - Lesson 5: Lists (create, index, append, for loop)
  - Lesson 6: Making Decisions (if/elif/else, comparison and boolean operators)
  - Lesson 7: Loops (for/range, enumerate, while, break, continue)
  - Lesson 8: Functions (def, parameters, return, default params, docstrings)
  - Lesson 9: Dictionaries (key-value, .get, .items, looping)
  - Lesson 10: Error Handling (try/except/else/finally, raise, common exception types)
- Stepped exercises: all exercises now show "Step X of Y" and require completing each step before advancing
- Python exercises execute real code — output is shown in the editor and verified against expected output where applicable
- Python code execution: main process spawns python via child_process; shows friendly error if Python is not installed

## [1.2.0] - 2026-07-31

### Added
- HTML module expanded from 6 to 10 lessons:
  - Lesson 7: Tables (th, scope, caption, thead/tbody/tfoot)
  - Lesson 8: Audio and Video (controls, track element, captions, transcripts)
  - Lesson 9: Introduction to ARIA (aria-label, aria-labelledby, aria-describedby, aria-hidden, aria-live, role)
  - Lesson 10: Putting It All Together (complete accessible page + checklist)
- CSS module expanded from 5 to 9 lessons:
  - Lesson 6: CSS Grid (grid-template-columns, fr units, grid-column: 1/-1)
  - Lesson 7: Responsive Design and Media Queries (mobile-first, min-width breakpoints, clamp())
  - Lesson 8: CSS Custom Properties / Variables (:root, theming, dark mode)
  - Lesson 9: Transitions and Animations (transition, transform, @keyframes, prefers-reduced-motion)
- CSS for Screen Readers module expanded from 5 to 8 lessons:
  - Lesson 6: Styling Accessible Form States (aria-invalid with CSS, required/error/disabled visuals)
  - Lesson 7: Color and Contrast — The Numbers (WCAG 4.5:1 / 3:1 ratios, common mistakes)
  - Lesson 8: CSS for Interactive Component States (aria-expanded, aria-selected, aria-pressed)
- JavaScript module expanded from 5 to 9 lessons:
  - Lesson 6: Working with Forms (preventDefault, validation, accessible error messages)
  - Lesson 7: Fetch API (fetch(), async/await, try/catch, loading states)
  - Lesson 8: Local Storage (setItem/getItem, JSON.stringify/parse, saving preferences)
  - Lesson 9: Accessible JavaScript Patterns (focus management, focus trapping, aria-live announcements)

## [1.1.0] - 2026-07-31

### Changed
- Redesigned UX: lessons now display one at a time instead of as a long scroll
- Added Previous Lesson / Next Lesson navigation buttons
- Added module intro page with objectives, goals, and lesson list overview
- Added module completion screen with link to the next module
- Sidebar now highlights the currently active lesson
- Rewrote all lesson content from zero assumed knowledge:
  - HTML: expanded to 6 lessons, starting from "what is a website?"
  - CSS: expanded to 5 lessons, starting from "what is CSS?"
  - CSS for Screen Reader Users: 5 lessons starting from the accessibility tree
  - JavaScript: expanded to 5 lessons, starting from "what is programming?"

## [1.0.0] - 2026-07-31

### Added
- Initial release of CodeMaster
- HTML Fundamentals module — 3 lessons with quiz and coding exercises
- CSS Fundamentals module — 3 lessons with quiz and coding exercises
- CSS for Screen Reader Users module — 5 lessons covering display:none vs sr-only, focus indicators, prefers-reduced-motion, forced-colors, and DOM vs visual order
- JavaScript Fundamentals module — 3 lessons including ARIA live regions and focus management
- Screen Reader CSS Mode toggle in sidebar
- Skip link, ARIA landmarks, and sr-only announcer for full screen reader support
- Keyboard-operable code editor with Tab-to-indent
- Jest unit tests and Playwright accessibility tests
- Python accessibility audit tool (audit.py)
- Windows installer and auto-update support
