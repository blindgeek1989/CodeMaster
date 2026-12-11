'use strict';

const playwrightModule = {
  id: 'playwright',
  title: 'Testing with Playwright',
  description: 'Playwright is a modern end-to-end testing framework that lets you automate browsers — Chrome, Firefox, and Safari — from Node.js. Unlike unit tests, end-to-end tests exercise the full stack: the UI, API calls, and database. This module covers setting up Playwright, writing tests for real user flows, testing accessibility with axe-core, and running tests in CI/CD pipelines.',
  objectives: [
    'Explain what end-to-end testing is and how it differs from unit and integration testing',
    'Install and configure Playwright for a web or Electron application',
    'Write tests that navigate pages, fill forms, and click buttons',
    'Find elements using accessible locators: role, label, text, and placeholder',
    'Assert on page content, URLs, and element attributes',
    'Test API requests and responses using Playwright\'s request context',
    'Run automated accessibility audits using @axe-core/playwright',
    'Configure Playwright to run in CI/CD and generate HTML test reports',
  ],
  goals: [
    'Install Playwright and generate a test for a simple page in under 5 minutes',
    'Write a test that completes a login flow and asserts the user ends up on the dashboard',
    'Find an input by its accessible label and a button by its role and name',
    'Assert that an element is visible, has the correct text, and is keyboard-focusable',
    'Mock a failed API call and test that the error message appears',
    'Run an axe accessibility scan and confirm zero critical violations',
    'Run the full test suite headlessly and read the HTML report',
    'Add a Playwright step to a GitHub Actions workflow',
  ],
  project: {
    name: 'Notes App E2E Test Suite',
    description: 'Write an end-to-end test suite for the Notes App: registration, login, create a note, edit it, search for it, delete it, and confirm zero accessibility violations.',
  },
  lessons: [
    {
      id: 'playwright-1',
      title: 'Lesson 1: What Is End-to-End Testing?',
      content: `The testing pyramid has three layers. Each layer has different costs and benefits.

THE TESTING PYRAMID
  Unit tests (bottom):
    Test individual functions or modules in isolation.
    Fast, cheap, easy to write, run in milliseconds.
    Do not catch integration problems.
    Example: test that a password validation function rejects short passwords.

  Integration tests (middle):
    Test multiple modules working together (e.g., route handler + database).
    Slower, more complex setup (database, test server).
    Catch problems at module boundaries.
    Example: test that POST /auth/register creates a user in the database.

  End-to-end tests (top):
    Drive a real browser through real user flows.
    Slowest, most brittle, highest confidence.
    Catch problems invisible to lower layers: broken CSS, focus traps, timing issues, accessibility failures.
    Example: test that a user can register, log in, and create a note.

WHY PLAYWRIGHT?
  Playwright (by Microsoft) replaced Selenium as the leading E2E framework:
  - Cross-browser: Chromium, Firefox, WebKit (Safari engine)
  - Fast: parallel execution, automatic retries
  - Reliable: auto-waiting — Playwright waits for elements to be visible and stable before interacting
  - Modern: async/await API, TypeScript support
  - Powerful: network interception, PDF generation, mobile emulation

THE 70/20/10 RULE
  70% unit tests, 20% integration tests, 10% E2E tests.
  E2E tests are expensive to write and maintain. Use them for critical paths only:
  - Registration and login
  - Core happy path (create/read/update/delete the main entity)
  - Critical business flows (checkout, payment, invitation)
  - Accessibility audit on key pages

PLAYWRIGHT vs CYPRESS
  Both are excellent. Key differences:
  Playwright: multi-browser, runs outside the browser (Node.js), better for multi-tab/frame scenarios
  Cypress: runs inside the browser, great DX, easier debugging, Chromium-only by default
  CodeMaster uses Playwright because it matches the CLAUDE.md test stack and supports Electron.

AUTO-WAITING
  The most common E2E test problem is flakiness — tests that sometimes pass and sometimes fail because they interact with elements before they are ready.
  Playwright solves this with auto-waiting: every action (click, fill, check) automatically waits for the element to be:
  - Visible
  - Stable (not animating)
  - Enabled
  - Attached to the DOM
  You almost never need manual sleep() calls in Playwright.`,
      quiz: [
        {
          question: 'Your unit tests all pass, but users report that clicking "Save" on a form does nothing. What type of test would have caught this?',
          options: [
            'More unit tests with higher coverage',
            'An end-to-end test that clicks the Save button in a real browser and asserts that the note appears in the list — unit tests cannot catch problems with event wiring, CSS visibility, or browser compatibility',
            'An integration test that tests the save route handler directly',
            'A type-checking step with TypeScript that validates the event handler signature',
          ],
          answer: 1,
        },
        {
          question: 'What does Playwright\'s auto-waiting mechanism do?',
          options: [
            'It runs tests in parallel automatically without any configuration',
            'Before interacting with an element, Playwright automatically waits for it to become visible, stable, enabled, and attached to the DOM — eliminating most flakiness caused by timing issues',
            'It waits for all network requests to complete before each test assertion',
            'It retries failed assertions for up to 5 seconds before marking a test as failed',
          ],
          answer: 1,
        },
        {
          question: 'According to the 70/20/10 rule, what percentage of your tests should be end-to-end?',
          options: ['70% — they test the most realistic scenarios', '20% — they balance confidence and speed', '10% — they are expensive to write and slow to run; focus on critical paths only', '100% — if the app works end-to-end, all units work'],
          answer: 2,
        },
        {
          question: 'What is a key advantage of Playwright over Selenium for modern web testing?',
          options: [
            'Playwright supports older browsers like IE11; Selenium does not',
            'Playwright uses an async/await API, runs in Node.js, has built-in auto-waiting, and supports all modern browsers without additional drivers — Selenium requires separate WebDriver binaries per browser',
            'Playwright is free; Selenium requires a commercial licence',
            'Playwright tests run inside the browser process for lower latency',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 1,
        projectStepLabel: 'Identify what to test end-to-end',
        prompt: 'For the Notes App, write a test plan (as comments): list the 5 most important end-to-end test scenarios, in order of priority. For each scenario, write: (1) the user action being tested; (2) what the test should assert; (3) why a unit test alone would not be enough to catch bugs in this flow.',
        starterCode: `// Notes App E2E Test Plan
// =======================

// Scenario 1: User registration
// Action: Fill in email/password, click Register
// Assert: ...
// Why not just unit tests: ...

// Scenario 2: User login
// Action: ...
// Assert: ...
// Why not just unit tests: ...

// Scenario 3: ...
// Scenario 4: ...
// Scenario 5: ...`,
        solution: `// Notes App E2E Test Plan

// Scenario 1: User registration
// Action: Navigate to /register, fill email and password, click Register
// Assert: Redirected to /notes (or dashboard), heading reads "My Notes"
// Why: Unit tests cover bcrypt and DB insert, but not the whole form→save→redirect flow

// Scenario 2: Login
// Action: Fill email/password with valid credentials, click Login
// Assert: Token in localStorage, user email in header, notes list visible
// Why: Tests JWT generation+verification+cookie/header pipeline end-to-end

// Scenario 3: Create a note
// Action: Logged in, fill note title+body, click Save
// Assert: New note appears in the sidebar list
// Why: Tests form wiring + POST /notes + TanStack Query cache update together

// Scenario 4: Search notes
// Action: Type "meeting" in search input
// Assert: Only notes with "meeting" in title are shown
// Why: Tests search input→filter logic→re-render chain in a real browser

// Scenario 5: Accessibility audit
// Action: Run axe on /notes and /register pages
// Assert: Zero critical or serious violations
// Why: Automated accessibility testing cannot be done in unit tests alone`,
      },
    },
    {
      id: 'playwright-2',
      title: 'Lesson 2: Installation and First Test',
      content: `Getting Playwright running takes about 5 minutes. This lesson covers installation, the config file, and writing your first test.

INSTALL
  npm init playwright@latest
  # Creates: playwright.config.js, tests/ directory, .github/workflows/playwright.yml

  # Or add to an existing project:
  npm install -D @playwright/test
  npx playwright install  # download browser binaries (Chromium, Firefox, WebKit)

PLAYWRIGHT.CONFIG.JS
  import { defineConfig, devices } from '@playwright/test';

  export default defineConfig({
    testDir: './tests/e2e',
    fullyParallel: true,         // run test files in parallel
    retries: process.env.CI ? 2 : 0,  // retry on CI, not locally
    timeout: 30_000,             // 30 second test timeout
    reporter: 'html',            // generates an HTML report
    use: {
      baseURL: 'http://localhost:3000',
      trace: 'on-first-retry',   // record a trace on failure
    },
    projects: [
      { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
      // Add Firefox and WebKit for cross-browser:
      // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    ],
    webServer: {
      command: 'npm run dev',      // start the dev server before tests
      url: 'http://localhost:3000',
      reuseExistingServer: !process.env.CI,
    },
  });

YOUR FIRST TEST
  // tests/e2e/notes.spec.js
  import { test, expect } from '@playwright/test';

  test('home page shows the app title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Notes App/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

RUNNING TESTS
  npx playwright test                    — run all tests headlessly
  npx playwright test --headed           — run with browser visible
  npx playwright test notes.spec.js      — run specific file
  npx playwright test --debug            — pause on each step
  npx playwright show-report             — open the last HTML report

THE test() FUNCTION
  test('description', async ({ page }) => {
    // page is a Playwright Page object — your browser tab
    // All interactions are async
  });

FIXTURES
  Playwright provides built-in fixtures:
    page     — a browser tab
    browser  — the browser instance
    context  — a browser context (like a fresh profile — isolated cookies)
    request  — an API request client (no browser needed)

BASIC ASSERTIONS
  await expect(page).toHaveURL('/notes');
  await expect(page).toHaveTitle('Notes App');
  await expect(element).toBeVisible();
  await expect(element).toBeHidden();
  await expect(element).toHaveText('Hello');
  await expect(element).toHaveValue('some value');
  await expect(element).toBeEnabled();
  await expect(element).toBeDisabled();
  await expect(element).toHaveCount(5);  // for a list of elements`,
      quiz: [
        {
          question: 'What does the webServer option in playwright.config.js do?',
          options: [
            'It configures which web server Playwright runs its own test server on',
            'It starts the specified dev server command before running tests, and optionally reuses an already-running server in development — ensuring tests always have an app to test against',
            'It sets the HTTP proxy server for all Playwright network requests',
            'It runs a mock API server that intercepts all fetch calls during tests',
          ],
          answer: 1,
        },
        {
          question: 'What is the difference between a browser context and a page in Playwright?',
          options: [
            'A context is a tab; a page is a window',
            'A context is an isolated browser profile (separate cookies, storage, auth) — like an incognito window; a page is a single tab within a context',
            'A context is used for Chromium; a page is used for Firefox',
            'A context stores test state; a page stores browser state',
          ],
          answer: 1,
        },
        {
          question: 'You run npx playwright test --headed. What is different from the default?',
          options: [
            'Only headings on the page are tested',
            'The browser window is visible during the test run — useful for debugging, but slower than headless mode which runs without a UI',
            'Tests run sequentially instead of in parallel',
            'The HTML report opens automatically after the tests complete',
          ],
          answer: 1,
        },
        {
          question: 'You have retries: 2 set in the config. When does Playwright retry a test?',
          options: [
            'After every assertion failure, regardless of success or failure',
            'When a test fails, Playwright retries it up to 2 more times — retries help distinguish flaky tests (which sometimes pass on retry) from real failures',
            'Only when the test throws an uncaught exception, not an assertion failure',
            'Only when running on CI — retries are disabled in local development',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 2,
        projectStepLabel: 'Install Playwright and write the first test',
        prompt: 'Install Playwright in the Notes App project. Configure playwright.config.js with: testDir: ./tests/e2e, baseURL pointing to the dev server, Chromium project, webServer that starts the dev server. Write a first test that navigates to /, asserts the page title contains "Notes", and asserts that a heading with "Sign In" or "Register" text is visible (since the user is not logged in). Run the test and confirm it passes.',
        starterCode: `// playwright.config.js
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  timeout: 30_000,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});

// tests/e2e/home.spec.js
import { test, expect } from '@playwright/test';

test('home page loads and shows auth prompt', async ({ page }) => {
  await page.goto('/');
  // Assert title contains "Notes"
  // Assert a heading for sign in or register is visible
});`,
        solution: `// playwright.config.js — as shown above

// tests/e2e/home.spec.js
import { test, expect } from '@playwright/test';

test('home page loads and shows auth prompt', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Notes/);
  // The unauthenticated view should show a login/register heading
  await expect(
    page.getByRole('heading', { name: /sign in|register|log in/i })
  ).toBeVisible();
});

// Run: npx playwright test home.spec.js --headed`,
      },
    },
    {
      id: 'playwright-3',
      title: 'Lesson 3: Locators — Finding Elements',
      content: `A locator is a Playwright object that describes how to find an element. Using the right locator makes tests readable, maintainable, and resistant to UI changes.

THE LOCATOR PRIORITY (USE IN THIS ORDER)
  1. getByRole       — by ARIA role and accessible name (most robust, most accessible)
  2. getByLabel      — by form label text (great for inputs)
  3. getByPlaceholder — by placeholder text
  4. getByText       — by visible text content
  5. getByAltText    — by image alt text
  6. getByTitle      — by title attribute
  7. getByTestId     — by data-testid attribute (last resort — coupling tests to implementation)
  8. locator('css')  — CSS selector (avoid when possible)

GETBYROLE — PREFERRED LOCATOR
  page.getByRole('button', { name: 'Save Note' })
  page.getByRole('heading', { level: 1 })
  page.getByRole('textbox', { name: 'Email' })
  page.getByRole('link', { name: 'Sign in' })
  page.getByRole('listitem')
  page.getByRole('dialog')
  page.getByRole('alert')
  page.getByRole('checkbox', { name: 'Remember me' })

  Options:
    name: 'Save Note'   — accessible name (button text, label text, aria-label)
    exact: true         — exact match (default is case-insensitive substring)
    level: 1            — for headings

GETBYLABEL — FOR FORM INPUTS
  page.getByLabel('Email address')   — finds the input whose label text is "Email address"
  page.getByLabel(/password/i)       — regex, case-insensitive

CHAINING LOCATORS
  // Find a button inside a dialog
  const dialog = page.getByRole('dialog', { name: 'Create Note' });
  await dialog.getByRole('button', { name: 'Save' }).click();

ASSERTING ON LOCATORS
  const btn = page.getByRole('button', { name: 'Save Note' });
  await expect(btn).toBeVisible();
  await expect(btn).toBeEnabled();
  await expect(btn).toHaveText('Save Note');
  await expect(btn).toHaveAttribute('aria-disabled', 'false');
  await expect(btn).toBeFocused();

INTERACTING WITH ELEMENTS
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('checkbox', { name: 'Remember me' }).check();
  await page.getByRole('combobox').selectOption('Option A');
  await page.getByLabel('Note content').press('Control+a');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');

PLAYWRIGHT CODEGEN — GENERATE LOCATORS AUTOMATICALLY
  npx playwright codegen http://localhost:3000
  # Opens the browser + an inspector panel
  # Click on elements to see the recommended locator
  # Interact with the app — Playwright records the actions as test code

WHY NOT CSS SELECTORS?
  CSS selectors couple your tests to implementation details:
    page.locator('#btn-save')           — breaks if ID changes
    page.locator('.note-card:nth-child(2)') — breaks if list order changes

  Role + name locators test what users experience:
    page.getByRole('button', { name: 'Save Note' }) — only breaks if the button's purpose changes`,
      quiz: [
        {
          question: 'You need to find the email input field in a login form. Which locator should you prefer?',
          options: [
            'page.locator("#email") — the ID is stable and unique',
            'page.getByLabel("Email") — it finds the input by its accessible label, which is both human-readable and tests that the label association is correctly set',
            'page.locator("input[type=email]") — email inputs are unique by type',
            'page.getByPlaceholder("Enter your email") — placeholders are more stable than labels',
          ],
          answer: 1,
        },
        {
          question: 'What does page.getByRole("button", { name: "Save Note" }) match?',
          options: [
            'Only a <button> element with the exact class "Save Note"',
            'Any element with an ARIA button role and an accessible name of "Save Note" — this includes <button>, <input type="submit">, and elements with role="button" and aria-label="Save Note"',
            'The first button on the page whose innerHTML contains "Save Note"',
            'A button with a data-name="Save Note" attribute',
          ],
          answer: 1,
        },
        {
          question: 'What is the main advantage of using getByRole locators over CSS selectors in tests?',
          options: [
            'getByRole is 10x faster than CSS selectors at finding elements',
            'getByRole tests the accessibility semantics (the element has the right role and name) — if a developer removes the aria-label or changes the semantic element, the test catches it; CSS selectors only check DOM structure',
            'CSS selectors break when minified CSS changes class names; getByRole does not use class names',
            'getByRole works in all browsers; CSS selectors only work in Chromium',
          ],
          answer: 1,
        },
        {
          question: 'You chain: page.getByRole("dialog").getByRole("button", { name: "Delete" }). What does this do?',
          options: [
            'It finds all delete buttons in dialogs across the whole page',
            'It scopes the button search to within the dialog — if there are multiple "Delete" buttons on the page, only the one inside the dialog is targeted',
            'It asserts that the dialog contains exactly one delete button',
            'It is equivalent to page.getByRole("button", { name: "Delete" }) — chaining has no scope effect',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 3,
        projectStepLabel: 'Write locators for the Notes App',
        prompt: 'Open the Notes App in your browser. For each UI element below, write the preferred Playwright locator (getByRole, getByLabel, etc.) and explain why you chose it: (1) the email input on the login form; (2) the "Sign In" submit button; (3) the main heading on the notes list page; (4) a note card in the sidebar list; (5) the delete button inside a note editor. Write a test that locates all 5 elements and asserts each is visible.',
        starterCode: `import { test, expect } from '@playwright/test';

test('all key elements use correct locators', async ({ page }) => {
  // 1. Email input (before login)
  await page.goto('/');
  const emailInput = page./* choose locator */('Email');
  await expect(emailInput).toBeVisible();

  // 2. Sign In button
  const signInBtn = page./* choose locator */;
  await expect(signInBtn).toBeVisible();

  // 3. Main heading after login (you may need to log in first)
  // ...

  // 4. First note card in sidebar
  // ...

  // 5. Delete button inside note editor
  // ...
});`,
        solution: `import { test, expect } from '@playwright/test';

test('all key elements use correct locators', async ({ page }) => {
  await page.goto('/');

  // 1. Email input — by label
  await expect(page.getByLabel('Email')).toBeVisible();

  // 2. Sign In button — by role + name
  await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible();

  // Log in to see the authenticated views
  await page.getByLabel('Email').fill('test@example.com');
  await page.getByLabel('Password').fill('password');
  await page.getByRole('button', { name: 'Sign In' }).click();

  // 3. Main heading
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

  // 4. First note in list (if notes exist)
  await expect(page.getByRole('listitem').first()).toBeVisible();

  // 5. Delete button in editor (open a note first)
  await page.getByRole('listitem').first().click();
  await expect(page.getByRole('button', { name: /delete/i })).toBeVisible();
});`,
      },
    },
    {
      id: 'playwright-4',
      title: 'Lesson 4: Testing User Flows',
      content: `A user flow test simulates a complete, realistic interaction: from landing on the page to achieving a goal. These are the highest-value E2E tests.

STRUCTURING TESTS
  // tests/e2e/auth.spec.js
  import { test, expect } from '@playwright/test';

  test.describe('Authentication', () => {
    test('user can register a new account', async ({ page }) => {
      // ...
    });

    test('user can log in with correct credentials', async ({ page }) => {
      // ...
    });

    test('login shows error with wrong password', async ({ page }) => {
      // ...
    });
  });

REGISTRATION FLOW
  test('user can register', async ({ page }) => {
    await page.goto('/register');
    await page.getByLabel('Email').fill('new@example.com');
    await page.getByLabel('Password').fill('SecurePass123!');
    await page.getByLabel('Confirm password').fill('SecurePass123!');
    await page.getByRole('button', { name: 'Create account' }).click();

    // After successful registration, redirected to notes page
    await expect(page).toHaveURL('/notes');
    await expect(page.getByRole('heading', { level: 1, name: 'My Notes' })).toBeVisible();
  });

LOGIN FLOW
  test('user can log in', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('test@example.com');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign In' }).click();

    await expect(page).toHaveURL('/notes');
    // The header shows the user's email
    await expect(page.getByText('test@example.com')).toBeVisible();
  });

GLOBAL SETUP — LOG IN ONCE, REUSE THE SESSION
  Running the login flow in every test is slow and fragile. Instead, log in once and save the session:

  // tests/e2e/auth.setup.js
  import { test as setup } from '@playwright/test';

  setup('authenticate', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('test@example.com');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForURL('/notes');
    // Save storage state (cookies, localStorage)
    await page.context().storageState({ path: 'tests/.auth/user.json' });
  });

  // playwright.config.js — add an authenticated project
  {
    name: 'authenticated',
    use: { storageState: 'tests/.auth/user.json' },
    dependencies: ['setup'],  // runs auth.setup.js first
  }

NOTES CRUD FLOW
  test('user can create and delete a note', async ({ page }) => {
    // This test runs in the 'authenticated' project — already logged in
    await page.goto('/notes');

    // Create a note
    await page.getByRole('button', { name: 'New note' }).click();
    await page.getByLabel('Note title').fill('My test note');
    await page.getByLabel('Content').fill('This is a test note.');
    await page.getByRole('button', { name: 'Save' }).click();

    // Confirm it appears in the sidebar
    await expect(page.getByRole('listitem', { name: /my test note/i })).toBeVisible();

    // Delete it
    await page.getByRole('listitem', { name: /my test note/i }).click();
    await page.getByRole('button', { name: 'Delete note' }).click();
    // Confirm dialog
    await page.getByRole('button', { name: 'Confirm' }).click();

    // Confirm it is gone
    await expect(page.getByRole('listitem', { name: /my test note/i })).not.toBeVisible();
  });

KEYBOARD NAVIGATION TEST
  test('can complete the login form with keyboard only', async ({ page }) => {
    await page.goto('/login');
    await page.keyboard.press('Tab');  // focus email
    await page.keyboard.type('test@example.com');
    await page.keyboard.press('Tab');  // focus password
    await page.keyboard.type('password123');
    await page.keyboard.press('Tab');  // focus Sign In button
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/notes');
  });`,
      quiz: [
        {
          question: 'Why should you log in once using global setup and save the session, rather than logging in in every test?',
          options: [
            'Each login creates a new database user; shared auth prevents database overflow',
            'Running the login flow in every test is slow (adds seconds per test), puts extra load on the auth server, and means a login bug would cause every test to fail — session reuse isolates auth tests from other tests',
            'Playwright does not support calling page.goto() more than once per test',
            'Session storage cannot be reset between tests unless you use global setup',
          ],
          answer: 1,
        },
        {
          question: 'What does page.context().storageState({ path: ... }) do?',
          options: [
            'It saves a screenshot of the current page to a file',
            'It serializes the browser context\'s cookies and localStorage to a JSON file, which can be loaded in another test to restore the session without re-logging in',
            'It exports all network requests made during the test to a HAR file',
            'It saves the Playwright trace for the current page context',
          ],
          answer: 1,
        },
        {
          question: 'You are testing a delete flow. After clicking Delete and Confirm, you assert the item is not visible. What Playwright assertion is correct?',
          options: [
            'await expect(element).toBeNull()',
            'await expect(element).not.toBeVisible()',
            'await expect(element).toHaveCount(0)',
            'assert(!element)',
          ],
          answer: 1,
        },
        {
          question: 'What does the dependencies: ["setup"] option in a Playwright project do?',
          options: [
            'It loads the npm packages in package.json before running that project\'s tests',
            'It ensures the "setup" project (which does the auth setup) runs first, before the tests in the dependent project start — guaranteeing the auth session file exists',
            'It imports the setup file at the top of every test in the project',
            'It runs the setup and test projects in the same browser process',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 4,
        projectStepLabel: 'Write the full notes CRUD flow test',
        prompt: 'Create auth.setup.js that logs in and saves the storage state to tests/.auth/user.json. Configure playwright.config.js with an "authenticated" project. Write a test suite notes-crud.spec.js with four tests (each depends on the previous step or uses a fresh note): (1) create a note; (2) edit the note\'s title; (3) search for the note; (4) delete the note. Use getByRole and getByLabel locators throughout.',
        starterCode: `// tests/e2e/auth.setup.js
import { test as setup } from '@playwright/test';

setup('authenticate', async ({ page }) => {
  await page.goto('/login');
  // fill email, password, click Sign In
  // wait for URL to be /notes
  // save storage state to 'tests/.auth/user.json'
});

// tests/e2e/notes-crud.spec.js
import { test, expect } from '@playwright/test';

test.describe('Notes CRUD', () => {
  test('create a note', async ({ page }) => {
    await page.goto('/notes');
    // click New note
    // fill title and body
    // click Save
    // assert note appears in list
  });

  test('edit a note title', async ({ page }) => {
    // open the note created above
    // change the title
    // save
    // assert new title in list
  });

  test('search for a note', async ({ page }) => {
    // type the note title in search
    // assert the note appears and others do not
  });

  test('delete a note', async ({ page }) => {
    // open note, click Delete, confirm, assert gone
  });
});`,
        solution: `// auth.setup.js
setup('authenticate', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill(process.env.TEST_EMAIL || 'test@example.com');
  await page.getByLabel('Password').fill(process.env.TEST_PASSWORD || 'password123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.waitForURL('/notes');
  await page.context().storageState({ path: 'tests/.auth/user.json' });
});

// notes-crud.spec.js
const NOTE_TITLE = 'E2E Test Note ' + Date.now();

test('create a note', async ({ page }) => {
  await page.goto('/notes');
  await page.getByRole('button', { name: 'New note' }).click();
  await page.getByLabel('Note title').fill(NOTE_TITLE);
  await page.getByLabel('Content').fill('Created in an E2E test');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('listitem', { name: new RegExp(NOTE_TITLE) })).toBeVisible();
});`,
      },
    },
    {
      id: 'playwright-5',
      title: 'Lesson 5: Network Interception and API Testing',
      content: `Playwright can intercept network requests, mock responses, and test API endpoints directly without a browser. This is essential for testing error states and for fast API validation.

INTERCEPTING REQUESTS
  test('shows error when API returns 500', async ({ page }) => {
    // Intercept the notes API and return an error
    await page.route('**/api/notes', async route => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal Server Error' }),
      });
    });

    await page.goto('/notes');
    // The UI should show an error message
    await expect(page.getByRole('alert')).toHaveText(/failed to load notes/i);
  });

MOCKING SPECIFIC RESPONSES
  test('shows empty state when no notes', async ({ page }) => {
    await page.route('**/api/notes', route => route.fulfill({
      status: 200,
      body: JSON.stringify([]),
    }));

    await page.goto('/notes');
    await expect(page.getByText('No notes yet. Create your first note!')).toBeVisible();
  });

  test('shows loading state', async ({ page }) => {
    // Delay the response to test the loading indicator
    await page.route('**/api/notes', async route => {
      await new Promise(resolve => setTimeout(resolve, 2000));
      await route.fulfill({ status: 200, body: '[]' });
    });

    await page.goto('/notes');
    await expect(page.getByText(/loading/i)).toBeVisible();
    // Loading indicator should be announced to screen readers
    await expect(page.getByRole('status')).toBeVisible();
  });

API TESTING WITHOUT A BROWSER
  Playwright's APIRequestContext lets you test API endpoints directly:

  test('POST /auth/register creates a user', async ({ request }) => {
    const response = await request.post('http://localhost:3000/auth/register', {
      data: {
        email: 'api-test@example.com',
        password: 'TestPass123!',
      },
    });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.user.email).toBe('api-test@example.com');
    expect(body.token).toBeDefined();
    expect(body.user.passwordHash).toBeUndefined();  // should not be in response
  });

  test('GET /notes requires auth', async ({ request }) => {
    const response = await request.get('http://localhost:3000/notes');
    expect(response.status()).toBe(401);
  });

COMBINING API AND BROWSER TESTS
  test.describe('Note creation', () => {
    let token;

    test.beforeAll(async ({ request }) => {
      // Log in via API (faster than browser)
      const res = await request.post('/auth/login', {
        data: { email: 'test@example.com', password: 'password' },
      });
      token = (await res.json()).token;
    });

    test('note appears in UI after API creation', async ({ page, request }) => {
      // Create note via API
      await request.post('/api/notes', {
        data: { title: 'API-created note', body: 'Hello' },
        headers: { Authorization: 'Bearer ' + token },
      });

      // Verify it appears in the UI
      await page.goto('/notes');
      await expect(page.getByText('API-created note')).toBeVisible();
    });
  });`,
      quiz: [
        {
          question: 'You need to test the error state when the notes API fails. Without network interception, how would you test this?',
          options: [
            'You cannot test it — you need a real server to return errors',
            'You would have to intentionally break the backend, which would affect other tests and be hard to restore — interception lets you inject the error scenario without changing any real code',
            'Set the JWT token to an invalid value so the server returns 401 — this tests the same path',
            'Use an environment variable to put the app in an error mode',
          ],
          answer: 1,
        },
        {
          question: 'What does page.route("**/api/notes", handler) do?',
          options: [
            'It creates a new API endpoint at /api/notes for the test',
            'It intercepts all requests matching the URL pattern and passes them to the handler, which can modify, mock, or abort the request',
            'It monitors all requests to /api/notes and logs them without changing the response',
            'It blocks requests to /api/notes and returns an error',
          ],
          answer: 1,
        },
        {
          question: 'What is the advantage of using the { request } fixture for API tests over the { page } fixture?',
          options: [
            'The request fixture supports POST; page does not',
            'API tests with the request fixture are significantly faster — no browser UI to render, no JavaScript to execute — making them ideal for validating API contracts as part of the E2E suite',
            'The request fixture bypasses authentication, making it easier to test protected routes',
            'The request fixture can be used without starting the web server',
          ],
          answer: 1,
        },
        {
          question: 'You test that POST /auth/register does NOT return passwordHash in the response. Why is this test valuable?',
          options: [
            'It validates that the database encryption is working correctly',
            'It is an automated security check — if a developer accidentally adds passwordHash to the response serialization, this test immediately catches the data exposure',
            'Playwright requires all response body fields to be explicitly tested',
            'It ensures the response schema matches the TypeScript type definition',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 5,
        projectStepLabel: 'Mock API responses and test API endpoints',
        prompt: 'Write three tests: (1) Mock GET /api/notes to return 503 and assert the UI shows an error message with role="alert"; (2) Mock GET /api/notes to return an empty array and assert the empty state message is visible; (3) Using the request fixture, test POST /api/notes with a valid token returns 201 with the created note\'s title in the response body.',
        starterCode: `import { test, expect } from '@playwright/test';

test('shows error state when API fails', async ({ page }) => {
  // intercept /api/notes to return 503
  // navigate to /notes
  // assert error message with role="alert" is visible
});

test('shows empty state when no notes', async ({ page }) => {
  // intercept /api/notes to return empty array
  // navigate to /notes
  // assert empty state message is visible
});

test('POST /api/notes creates a note', async ({ request }) => {
  // Log in first to get a token
  const loginRes = await request.post('/auth/login', {
    data: { email: 'test@example.com', password: 'password123' },
  });
  const { token } = await loginRes.json();

  // Create a note
  const createRes = await request.post('/api/notes', {
    data: { title: 'API Test Note', body: 'Hello from API test' },
    headers: { Authorization: \`Bearer \${token}\` },
  });

  // Assert status and response body
});`,
        solution: `test('shows error state when API fails', async ({ page }) => {
  await page.route('**/api/notes', route => route.fulfill({
    status: 503,
    body: JSON.stringify({ error: 'Service unavailable' }),
  }));
  await page.goto('/notes');
  const alert = page.getByRole('alert');
  await expect(alert).toBeVisible();
  await expect(alert).toContainText(/failed|error|unavailable/i);
});

test('shows empty state when no notes', async ({ page }) => {
  await page.route('**/api/notes', route => route.fulfill({
    status: 200,
    body: JSON.stringify([]),
  }));
  await page.goto('/notes');
  await expect(page.getByText(/no notes|create your first/i)).toBeVisible();
});

test('POST /api/notes creates a note', async ({ request }) => {
  const loginRes = await request.post('/auth/login', {
    data: { email: 'test@example.com', password: 'password123' },
  });
  const { token } = await loginRes.json();

  const createRes = await request.post('/api/notes', {
    data: { title: 'API Test Note', body: 'Hello' },
    headers: { Authorization: \`Bearer \${token}\` },
  });

  expect(createRes.status()).toBe(201);
  const note = await createRes.json();
  expect(note.title).toBe('API Test Note');
  expect(note._id).toBeDefined();
});`,
      },
    },
    {
      id: 'playwright-6',
      title: 'Lesson 6: Accessibility Testing with Axe',
      content: `Automated accessibility testing catches a subset of WCAG issues — studies show about 30-40% of issues can be found automatically. Tools like axe-core complement manual testing and prevent regressions.

INSTALL
  npm install -D @axe-core/playwright

BASIC ACCESSIBILITY SCAN
  import { test, expect } from '@playwright/test';
  import AxeBuilder from '@axe-core/playwright';

  test('login page has no accessibility violations', async ({ page }) => {
    await page.goto('/login');

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

UNDERSTANDING VIOLATIONS
  results.violations is an array of:
  {
    id: 'color-contrast',
    impact: 'serious',   // critical, serious, moderate, minor
    description: 'Elements must meet minimum color contrast ratio thresholds',
    nodes: [             // which elements failed
      {
        target: ['#main-heading'],
        html: '<h1 style="color: #ccc">...',
        failureSummary: 'Fix any of the following: Element has insufficient color contrast'
      }
    ]
  }

FILTERING BY IMPACT
  test('no critical violations on notes page', async ({ page }) => {
    await page.goto('/notes');

    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])  // WCAG 2.1 AA rules
      .analyze();

    const critical = violations.filter(v => v.impact === 'critical');
    expect(critical).toEqual([]);
  });

EXCLUDING KNOWN ISSUES (TEMPORARY)
  test('no violations except known third-party issues', async ({ page }) => {
    const { violations } = await new AxeBuilder({ page })
      .exclude('#third-party-widget')    // exclude a component you do not control
      .disableRules(['color-contrast'])  // temporarily disable a rule you are fixing
      .analyze();

    expect(violations).toEqual([]);
  });

  Note: use exclude and disableRules sparingly. Document WHY each exclusion exists.

TESTING DYNAMIC STATES
  test('modal has no accessibility violations when open', async ({ page }) => {
    await page.goto('/notes');
    await page.getByRole('button', { name: 'New note' }).click();
    // Wait for modal to be visible
    await expect(page.getByRole('dialog')).toBeVisible();

    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations).toEqual([]);
  });

CUSTOM HELPER FOR REUSE
  // tests/helpers/a11y.js
  import AxeBuilder from '@axe-core/playwright';

  export async function checkA11y(page, options = {}) {
    const builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']);
    if (options.exclude) builder.exclude(options.exclude);
    const { violations } = await builder.analyze();

    if (violations.length > 0) {
      const formatted = violations.map(v =>
        \`[\${v.impact}] \${v.id}: \${v.description}\\n\` +
        v.nodes.map(n => '  ' + n.target.join(', ')).join('\\n')
      ).join('\\n\\n');
      throw new Error('Accessibility violations:\\n' + formatted);
    }
  }

WHAT AXE CATCHES (AND DOES NOT)
  CATCHES:
  - Missing alt text on images
  - Missing form labels
  - Insufficient color contrast
  - Missing landmark roles
  - Missing document language (lang attribute)
  - Invalid ARIA attributes
  - Interactive elements not keyboard focusable

  DOES NOT CATCH:
  - Logical reading order
  - Meaningful alt text (it checks presence, not quality)
  - Keyboard trap scenarios
  - Focus management after navigation
  - Screen reader announcement quality`,
      quiz: [
        {
          question: 'You run axe on the login page and get a "color-contrast" violation with impact: "serious". What does this mean for users?',
          options: [
            'The page will crash for users with high-contrast mode enabled',
            'Text does not meet WCAG minimum contrast ratio requirements — this is a significant barrier for users with low vision, color blindness, or those using the app in bright sunlight',
            'The color palette is not consistent with the brand guidelines',
            'The page fails the CSS color: contrast() property spec',
          ],
          answer: 1,
        },
        {
          question: 'Why should you test accessibility in a Playwright test rather than just running axe in development?',
          options: [
            'Playwright has a faster version of axe than the browser extension',
            'Playwright tests run in CI on every commit, catching accessibility regressions automatically — the browser extension only runs when a developer manually triggers it',
            'The Playwright version of axe catches more violations than the browser extension',
            'Playwright tests run against all three browsers simultaneously',
          ],
          answer: 1,
        },
        {
          question: 'What is the right way to handle a known accessibility violation in a third-party component you cannot fix immediately?',
          options: [
            'Disable all accessibility testing until the third-party component is updated',
            'Use .exclude("#third-party-element") with a code comment explaining why and tracking the issue — this targets the exclusion precisely without disabling all accessibility checks',
            'Set the impact threshold to "critical" so the violation is ignored',
            'Remove the third-party component from the page during testing',
          ],
          answer: 1,
        },
        {
          question: 'Automated axe testing finds 0 violations. Can you conclude the page is fully accessible?',
          options: [
            'Yes — axe covers all WCAG 2.1 AA guidelines',
            'No — automated tools catch only 30-40% of accessibility issues. Problems like focus management, logical reading order, keyboard traps, and meaningful alt text require manual testing and screen reader verification',
            'Yes, as long as you also test with the wcag21aaa tag',
            'Only if you test with both axe and Lighthouse in the same test run',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 6,
        projectStepLabel: 'Add accessibility tests to the Notes App',
        prompt: 'Install @axe-core/playwright. Create tests/helpers/a11y.js with a checkA11y(page, options) helper function that runs axe with wcag2a and wcag2aa tags and throws a formatted error on violations. Write an accessibility test suite (a11y.spec.js) that checks: (1) the login page, (2) the notes list page (authenticated), (3) the note editor dialog when open, (4) the notes page when the API returns an error. Fix any violations found.',
        starterCode: `// tests/helpers/a11y.js
import AxeBuilder from '@axe-core/playwright';

export async function checkA11y(page, options = {}) {
  const builder = new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa']);

  if (options.exclude) {
    // apply excludes
  }

  const { violations } = await builder.analyze();

  if (violations.length > 0) {
    // format and throw a readable error
  }
}

// tests/e2e/a11y.spec.js
import { test } from '@playwright/test';
import { checkA11y } from '../helpers/a11y';

test('login page — no a11y violations', async ({ page }) => {
  await page.goto('/login');
  await checkA11y(page);
});

test('notes list — no a11y violations', async ({ page }) => {
  // authenticated project, go to /notes
  await checkA11y(page);
});

// Add two more tests for dialog and error state`,
        solution: `// tests/helpers/a11y.js
import AxeBuilder from '@axe-core/playwright';

export async function checkA11y(page, options = {}) {
  let builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']);
  if (options.exclude) builder = builder.exclude(options.exclude);
  const { violations } = await builder.analyze();
  if (violations.length > 0) {
    const msg = violations.map(v =>
      \`[\${v.impact}] \${v.id}: \${v.description}\\n\` +
      v.nodes.map(n => '  ' + n.target.join(', ')).join('\\n')
    ).join('\\n\\n');
    throw new Error('a11y violations:\\n' + msg);
  }
}

// tests/e2e/a11y.spec.js
test('login page', async ({ page }) => {
  await page.goto('/login');
  await checkA11y(page);
});

test('notes list (authenticated)', async ({ page }) => {
  await page.goto('/notes');
  await checkA11y(page);
});

test('note editor dialog', async ({ page }) => {
  await page.goto('/notes');
  await page.getByRole('button', { name: 'New note' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await checkA11y(page);
});

test('error state', async ({ page }) => {
  await page.route('**/api/notes', r => r.fulfill({ status: 503, body: '{"error":"down"}' }));
  await page.goto('/notes');
  await expect(page.getByRole('alert')).toBeVisible();
  await checkA11y(page);
});`,
      },
    },
    {
      id: 'playwright-7',
      title: 'Lesson 7: Configuration, Reporters, and Debugging',
      content: `As your test suite grows, you need reliable configuration, helpful reports, and tools to debug failures.

PARALLEL EXECUTION
  Playwright runs test files in parallel by default. Within a file, tests run sequentially.

  playwright.config.js:
    fullyParallel: true  — also parallelize tests within a file (may cause conflicts if tests share state)
    workers: 4           — number of parallel workers (default: half your CPUs)

  For tests that share state (e.g., modifying the same user account), use test.serial:
    import { test } from '@playwright/test';
    test.describe.configure({ mode: 'serial' });  // run this file's tests sequentially

TIMEOUTS
  Global:  timeout: 30_000 in config (30 seconds per test)
  Per test: test.setTimeout(60_000)
  Expect:  expect.setTimeout(10_000) — assertion timeout before retry

REPORTERS
  Built-in reporters:
    reporter: 'html'   — HTML report with screenshots and traces (best for CI artifacts)
    reporter: 'list'   — simple text output (default in CI)
    reporter: 'dot'    — one dot per test
    reporter: 'line'   — one line per test with pass/fail

  Multiple reporters:
    reporter: [['html'], ['list']]

  HTML report shows:
  - Test pass/fail per file and browser
  - Failure screenshots and videos
  - Network waterfall
  - Trace viewer (step-by-step replay)

TRACES
  use: { trace: 'on-first-retry' }  — record trace when a test fails and is retried

  After a test fails:
    npx playwright show-report      — open HTML report with trace viewer
    npx playwright show-trace trace.zip  — open trace directly

  The trace shows each Playwright action with before/after screenshots, network, console, and DOM snapshots.

SCREENSHOTS ON FAILURE
  use: {
    screenshot: 'only-on-failure',  — save a screenshot when a test fails
    video: 'on-first-retry',        — record video on retry
  }

DEBUGGING
  npx playwright test --debug        — opens Playwright Inspector (step-by-step)
  npx playwright test --headed       — see the browser
  await page.pause()                 — pause the test at this point (--debug mode)
  await page.screenshot({ path: 'debug.png' })  — capture at any point

ENVIRONMENT VARIABLES FOR TEST CONFIG
  // playwright.config.js
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
  },

  # Run against staging:
  BASE_URL=https://staging.notesapp.io npx playwright test

USING FIXTURES FOR REUSABLE SETUP
  import { test as base } from '@playwright/test';

  const test = base.extend({
    loggedInPage: async ({ page }, use) => {
      await page.goto('/login');
      await page.getByLabel('Email').fill('test@example.com');
      await page.getByLabel('Password').fill('password123');
      await page.getByRole('button', { name: 'Sign In' }).click();
      await page.waitForURL('/notes');
      await use(page);
    },
  });

  export { test };

  // In tests:
  test('notes page loads', async ({ loggedInPage: page }) => {
    await expect(page.getByRole('heading')).toBeVisible();
  });`,
      quiz: [
        {
          question: 'What does trace: "on-first-retry" in playwright.config.js produce?',
          options: [
            'It records every test from start to finish, regardless of outcome',
            'It records a detailed trace file (screenshots, network, DOM snapshots, console logs) only when a test fails and is being retried — giving you a replay of the failure without the overhead of recording every test',
            'It enables Playwright\'s tracing mode in the browser, which shows a network timeline in DevTools',
            'It automatically retries the test once and records the second attempt\'s trace',
          ],
          answer: 1,
        },
        {
          question: 'You have a test that creates a note and another that deletes a note. When run in parallel, they interfere with each other. What is the fix?',
          options: [
            'Add await new Promise(r => setTimeout(r, 1000)) between tests',
            'Add test.describe.configure({ mode: "serial" }) to run those tests sequentially, or refactor each test to create its own isolated data',
            'Set workers: 1 in the config to disable all parallelism',
            'Use separate test files — tests in different files always run in separate contexts',
          ],
          answer: 1,
        },
        {
          question: 'What is the most useful debug tool when a test fails in CI and you cannot see the browser?',
          options: [
            'Adding console.log statements to the test and re-running it',
            'The HTML report\'s trace viewer — it shows a step-by-step replay with before/after screenshots, network requests, and DOM snapshots for the failed test, giving you full visibility without re-running',
            'Switching all tests to headed mode and running them on a local machine',
            'Setting retries: 10 to see if the test eventually passes',
          ],
          answer: 1,
        },
        {
          question: 'What does a Playwright custom fixture (like loggedInPage) accomplish?',
          options: [
            'It runs the setup code as a separate test that must pass before the fixture is available',
            'It encapsulates shared setup logic (like logging in) into a reusable fixture — tests that need it declare it as a parameter and get the prepared state without duplicating the setup code',
            'It creates a fixture file that can be imported as a module for use outside Playwright',
            'Fixtures are only for static data like test users — they cannot contain async setup',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 7,
        projectStepLabel: 'Configure reporters and add debugging tools',
        prompt: 'Update playwright.config.js to: (1) use html and list reporters; (2) set screenshot: "only-on-failure"; (3) set trace: "on-first-retry"; (4) read baseURL from BASE_URL env var with a localhost default. Create a custom loggedInPage fixture in tests/fixtures.js. Intentionally break one test (wrong assertion) and run the suite — open the HTML report and examine the trace. Fix the test.',
        starterCode: `// playwright.config.js — update with reporters, screenshots, traces
export default defineConfig({
  testDir: './tests/e2e',
  reporter: [/* html + list */],
  use: {
    baseURL: /* env var or default */,
    screenshot: /* only on failure */,
    trace: /* on first retry */,
  },
  // ...
});

// tests/fixtures.js
import { test as base } from '@playwright/test';

export const test = base.extend({
  loggedInPage: async ({ page }, use) => {
    // navigate to /login
    // fill credentials
    // click Sign In
    // wait for /notes
    // call use(page)
  },
});`,
        solution: `// playwright.config.js
export default defineConfig({
  testDir: './tests/e2e',
  reporter: [['html'], ['list']],
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
});

// tests/fixtures.js
import { test as base } from '@playwright/test';

export const test = base.extend({
  loggedInPage: async ({ page }, use) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill(process.env.TEST_EMAIL || 'test@example.com');
    await page.getByLabel('Password').fill(process.env.TEST_PASSWORD || 'password123');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.waitForURL('/notes');
    await use(page);
  },
});

export { expect } from '@playwright/test';`,
      },
    },
    {
      id: 'playwright-8',
      title: 'Lesson 8: CI/CD Integration',
      content: `Running Playwright tests in CI ensures every pull request is validated before merging. This lesson covers GitHub Actions integration, uploading test reports as artifacts, and best practices for reliable CI runs.

GITHUB ACTIONS WORKFLOW
  # .github/workflows/playwright.yml
  name: Playwright Tests

  on:
    push:
      branches: [main, develop]
    pull_request:
      branches: [main]

  jobs:
    test:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4

        - uses: actions/setup-node@v4
          with:
            node-version: '20'
            cache: 'npm'

        - name: Install dependencies
          run: npm ci

        - name: Install Playwright browsers
          run: npx playwright install --with-deps

        - name: Run Playwright tests
          run: npx playwright test
          env:
            BASE_URL: http://localhost:3000
            TEST_EMAIL: ${{ secrets.TEST_EMAIL }}
            TEST_PASSWORD: ${{ secrets.TEST_PASSWORD }}

        - name: Upload HTML report
          uses: actions/upload-artifact@v4
          if: always()          # upload even if tests fail
          with:
            name: playwright-report
            path: playwright-report/
            retention-days: 7

STARTING THE APP IN CI
  Option 1: Use webServer in playwright.config.js (simplest):
    webServer: {
      command: 'npm run start',
      url: 'http://localhost:3000',
      reuseExistingServer: false,
    }

  Option 2: Use Docker Compose to start the full stack (database + API + app):
    - run: docker compose up -d --wait
    - run: npx playwright test
    - run: docker compose down

ENVIRONMENT SETUP FOR CI
  - Store test credentials in GitHub Actions secrets (Settings → Secrets → Actions)
  - Use a separate test database — never run E2E tests against production
  - Seed the database with test data before the test run

DATABASE SEEDING SCRIPT
  // scripts/seed-test-data.js
  require('dotenv').config({ path: '.env.test' });
  const User = require('./models/User');
  const bcrypt = require('bcrypt');

  async function seed() {
    await User.deleteMany({ email: process.env.TEST_EMAIL });
    const hash = await bcrypt.hash(process.env.TEST_PASSWORD, 10);
    await User.create({ email: process.env.TEST_EMAIL, passwordHash: hash });
    console.log('Test data seeded');
    process.exit(0);
  }
  seed().catch(err => { console.error(err); process.exit(1); });

  # In workflow:
  - run: node scripts/seed-test-data.js

CACHING BROWSER BINARIES
  - name: Cache Playwright browsers
    uses: actions/cache@v4
    with:
      path: ~/.cache/ms-playwright
      key: playwright-${{ hashFiles('package-lock.json') }}

  This prevents downloading browsers on every run (~300 MB per browser).

RUNNING A SUBSET OF TESTS IN CI
  # Run only tests tagged with @smoke for PR checks (faster feedback)
  - run: npx playwright test --grep @smoke

  # Tag tests in code:
  test('@smoke user can log in', async ({ page }) => { ... });

REVIEWING RESULTS
  - Download the playwright-report artifact from GitHub Actions
  - Or use the GitHub Actions summary to see pass/fail counts
  - Failing tests in PR checks block merging (if branch protection is enabled)`,
      quiz: [
        {
          question: 'Why do you use if: always() when uploading the Playwright HTML report artifact?',
          options: [
            'Without it, the upload step only runs on successful branches',
            'Because if tests fail, the GitHub Actions job has a failure status and subsequent steps are skipped by default — if: always() ensures the report is uploaded even when tests fail, so you can review what went wrong',
            'It increases the upload bandwidth allocation for large reports',
            'it: always() is required to bypass artifact retention limits',
          ],
          answer: 1,
        },
        {
          question: 'You run E2E tests in CI against a database. What is a critical safety requirement?',
          options: [
            'The database must be PostgreSQL — MongoDB is not supported in CI environments',
            'Use a dedicated test database that is separate from production — E2E tests create, modify, and delete real data, and running against production could corrupt user data',
            'The database must be seeded with 1000+ records to test pagination',
            'You must use an in-memory SQLite database — persistent databases are too slow for CI',
          ],
          answer: 1,
        },
        {
          question: 'What does npx playwright install --with-deps do in the CI workflow?',
          options: [
            'It installs Playwright and all npm dependencies in one command',
            'It downloads the Playwright browser binaries and their system dependencies (libgcc, libx11, etc.) required by the browsers on Linux CI runners',
            'It installs the Playwright VS Code extension for the CI reporter',
            'It is equivalent to npm ci — it installs the project\'s node_modules',
          ],
          answer: 1,
        },
        {
          question: 'What is the benefit of caching browser binaries in CI?',
          options: [
            'Cached browsers run faster than downloaded ones',
            'Downloading Playwright\'s browser binaries takes ~1-5 minutes per run; caching based on a lock file hash means subsequent runs with unchanged dependencies restore from cache in seconds',
            'Caching prevents browser version mismatches between developers and CI',
            'GitHub Actions requires caching for all binary downloads over 10 MB',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 8,
        projectStepLabel: 'Add Playwright to GitHub Actions',
        prompt: 'Create .github/workflows/playwright.yml that: (1) runs on push to main and on pull_request; (2) installs Node 20, runs npm ci, installs Playwright browsers with --with-deps; (3) seeds the test database using a script; (4) runs the full Playwright test suite with TEST_EMAIL and TEST_PASSWORD from GitHub Secrets; (5) uploads the HTML report as an artifact (always, 7-day retention). Push the workflow and confirm it runs successfully.',
        starterCode: `# .github/workflows/playwright.yml
name: Playwright Tests

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ''   # fill in
          cache: 'npm'

      - name: Install dependencies
        run: # fill in

      - name: Install Playwright browsers
        run: # fill in with --with-deps

      - name: Seed test database
        run: # fill in
        env:
          MONGODB_URI: ${{ secrets.TEST_MONGODB_URI }}
          TEST_EMAIL: ${{ secrets.TEST_EMAIL }}
          TEST_PASSWORD: ${{ secrets.TEST_PASSWORD }}

      - name: Run Playwright tests
        run: npx playwright test
        env:
          TEST_EMAIL: ${{ secrets.TEST_EMAIL }}
          TEST_PASSWORD: ${{ secrets.TEST_PASSWORD }}

      - name: Upload report
        uses: actions/upload-artifact@v4
        if: # fill in
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 7`,
        solution: `# .github/workflows/playwright.yml
name: Playwright Tests

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Cache Playwright browsers
        uses: actions/cache@v4
        with:
          path: ~/.cache/ms-playwright
          key: playwright-\${{ hashFiles('package-lock.json') }}

      - name: Install Playwright browsers
        run: npx playwright install --with-deps

      - name: Seed test database
        run: node scripts/seed-test-data.js
        env:
          MONGODB_URI: \${{ secrets.TEST_MONGODB_URI }}
          TEST_EMAIL: \${{ secrets.TEST_EMAIL }}
          TEST_PASSWORD: \${{ secrets.TEST_PASSWORD }}

      - name: Run Playwright tests
        run: npx playwright test
        env:
          TEST_EMAIL: \${{ secrets.TEST_EMAIL }}
          TEST_PASSWORD: \${{ secrets.TEST_PASSWORD }}

      - name: Upload HTML report
        uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 7`,
      },
    },
  ],
};

window.playwrightModule = playwrightModule;
