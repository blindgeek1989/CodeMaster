# Changelog

All notable changes to CodeMaster are documented here.
When you publish a GitHub Release, paste the relevant section into the release notes
so users see "What's new" in the update notification.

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
