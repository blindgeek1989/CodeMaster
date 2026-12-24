'use strict';

const a11yTestingModule = {
  id: 'a11y-testing',
  title: 'Web Accessibility Testing',
  description: 'Accessibility testing is the practice of verifying that your application works for users with disabilities. No automated tool catches everything — a comprehensive audit combines automated scanning, keyboard testing, screen reader testing, and manual code review. This module teaches all four.',
  objectives: [
    'Explain the difference between automated and manual accessibility testing and when each is needed',
    'Use browser DevTools to inspect the accessibility tree and computed accessible names',
    'Run axe-core scans in the browser and in Playwright tests',
    'Execute a keyboard-only walkthrough and identify focus traps and broken tab order',
    'Test with NVDA and JAWS to verify screen reader announcements',
    'Map WCAG 2.1 success criteria to concrete code checks',
    'Integrate accessibility tests into a CI/CD pipeline',
  ],
  goals: [
    'Open the Chrome Accessibility panel and find the accessible name and role of every interactive element on a page',
    'Run axe.run() in the browser console and interpret the impact levels in the results',
    'Write a Playwright test that uses @axe-core/playwright to fail on critical violations',
    'Tab through an entire page without touching the mouse and document every focus-order issue',
    'Use NVDA to navigate a page by headings and by landmarks and confirm the structure makes sense',
    'Build a one-page WCAG 2.1 AA conformance checklist for a web form',
    'Configure a GitHub Actions workflow that runs axe-playwright on every pull request',
  ],
  lessons: [
    {
      id: 'a11y-testing-1',
      title: 'Lesson 1: The Accessibility Testing Landscape',
      content: `Accessibility testing verifies that your web application can be used by people with visual, motor, auditory, and cognitive disabilities. It is both a legal requirement in many countries and an ethical responsibility for anyone who builds software that the public uses.

WHY ACCESSIBILITY TESTING MATTERS
  Legal risk — The ADA (Americans with Disabilities Act) and Section 508 have been used in thousands of lawsuits against companies with inaccessible websites. The EU Web Accessibility Directive and EN 301 549 impose similar obligations in Europe. Settlements routinely include six-figure remediation costs.
  Ethical — Roughly 1 in 7 people worldwide lives with some form of disability. Inaccessible software excludes them from services that everyone else takes for granted.
  SEO and performance — Accessible HTML tends to be well-structured, semantically meaningful HTML, which search engines reward. Accessible images have alt text, which is indexed.
  Wider audience — Good accessibility also benefits people using mobile devices, slow connections, voice control, and keyboard-only navigation.

AUTOMATED VS MANUAL TESTING
  Automated tools like axe-core, Lighthouse, and WAVE can scan a page and flag known violations. They are fast and consistent. However, they catch only 30 to 40 percent of real accessibility issues. The rest require human judgment.

  Manual testing includes:
    — Keyboard-only navigation (Tab, Shift+Tab, Arrow keys, Enter, Space, Escape)
    — Screen reader walkthroughs with NVDA, JAWS, or VoiceOver
    — Zoom testing at 200% and 400%
    — High-contrast mode inspection
    — Cognitive review of plain language, error messages, and instructions

WCAG 2.1 CONFORMANCE LEVELS
  WCAG (Web Content Accessibility Guidelines) defines three conformance levels:
    A    — Minimum. Failure means the page is unusable for some users.
    AA   — Required by most laws and policies. This is the target for all public-facing work.
    AAA — Highest level. Not required for entire sites; apply where feasible.

  Most organisations target WCAG 2.1 AA. When people say "our site is accessible", they usually mean Level AA.

AUDIT VS TEST
  An accessibility audit is a one-time professional review that produces a report of issues. An accessibility test is a repeatable, automated check that runs on every code change and blocks deployment if it fails. Both are valuable — audits find deep structural problems; tests prevent regressions.`,
      quiz: [
        {
          question: 'Approximately what percentage of accessibility issues can automated tools like axe-core reliably detect?',
          options: ['About 90 percent', 'About 60 percent', 'About 30 to 40 percent', 'Nearly 100 percent'],
          answer: 2,
        },
        {
          question: 'Which WCAG 2.1 conformance level is required by most accessibility laws and policies for public-facing websites?',
          options: ['Level A', 'Level AA', 'Level AAA', 'Level WCAG'],
          answer: 1,
        },
        {
          question: 'Which of the following is an example of manual accessibility testing that automated tools cannot perform?',
          options: [
            'Checking whether an image has an alt attribute',
            'Detecting a missing form label',
            'Verifying that a screen reader announces a live chat message correctly',
            'Finding duplicate id attributes on a page',
          ],
          answer: 2,
        },
        {
          question: 'What is the primary difference between an accessibility audit and an accessibility test?',
          options: [
            'An audit uses axe-core; a test uses WAVE',
            'An audit is a one-time review; a test is repeatable and automated, running on every code change',
            'An audit tests keyboard navigation only; a test tests screen readers only',
            'They are the same thing with different names',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write an HTML comment block that describes the three WCAG 2.1 conformance levels and what each one means in plain English.',
        starterCode: `<!-- WCAG 2.1 Conformance Levels -->
<!--
  Level A:
  Level AA:
  Level AAA:
-->`,
        solution: `<!-- WCAG 2.1 Conformance Levels -->
<!--
  Level A: The minimum level. Failure at this level means the page is
  completely unusable for some users with disabilities.

  Level AA: The standard required by most laws and company policies.
  It addresses the most common and impactful barriers. This is the
  target for all public-facing web work.

  Level AAA: The highest level. Not required for entire sites, but
  individual criteria should be applied wherever feasible to improve
  the experience further.
-->`,
      },
    },
    {
      id: 'a11y-testing-2',
      title: 'Lesson 2: Browser DevTools and the Accessibility Tree',
      content: `Every modern browser builds an accessibility tree alongside the DOM. The accessibility tree is a simplified representation of the page that screen readers, voice control software, and other assistive technology consume. It exposes each element's accessible name, role, state, and properties.

OPENING THE ACCESSIBILITY PANEL
  Chrome — DevTools (F12) > Elements tab > select an element > Accessibility sub-panel on the right, or DevTools > More Tools > Accessibility
  Firefox — DevTools (F12) > Accessibility tab (enable it the first time you open it)
  Edge — same as Chrome

WHAT YOU SEE IN THE PANEL
  Accessible name  — the label that assistive technology announces for the element (e.g. "Search" for a search input). This is computed from aria-label, aria-labelledby, the associated <label>, or the element's text content, in that order.
  Role             — the semantic meaning (e.g. button, link, textbox, heading, navigation, region).
  State/Properties — aria-expanded, aria-checked, aria-disabled, aria-required, etc.

FINDING MISSING LABELS
  An input without an accessible name will appear in the panel with the name column blank or showing only the placeholder text (which does not count as an accessible name). Screen readers will announce only the input type, leaving users with no idea what to type.

  To fix: add an associated <label> or add aria-label / aria-labelledby to the input.

INSPECTING FOCUS ORDER
  Open DevTools > Elements. Click the first interactive element. Press Tab repeatedly in the browser while watching the highlighted element in DevTools. The order of focus moves should match the visual reading order of the page.

FORCING ELEMENT STATES
  In Chrome DevTools, right-click an element in the Elements panel and choose "Force State" to simulate :focus, :hover, :active, or :focus-visible. This lets you check that your CSS focus styles are visible without having to navigate with the keyboard every time.

LIGHTHOUSE ACCESSIBILITY AUDIT
  Chrome DevTools includes Lighthouse, a tool that runs automated accessibility checks (powered by axe-core) alongside performance, SEO, and best-practices checks.
  Steps:
    1. Open DevTools
    2. Click the Lighthouse tab
    3. Check "Accessibility" and uncheck the others
    4. Click "Analyze page load"
    5. Review the score (0–100) and the list of flagged issues with documentation links

  A Lighthouse score of 100 does not mean the page is fully accessible — it means no automated violations were found. Manual testing is still required.`,
      quiz: [
        {
          question: 'In the browser accessibility tree, what does "accessible name" refer to?',
          options: [
            'The HTML id attribute of the element',
            'The class name applied to the element',
            'The label that assistive technology announces for the element',
            'The file name of the page the element appears on',
          ],
          answer: 2,
        },
        {
          question: 'A form input shows no accessible name in the Chrome Accessibility panel. What is the most likely cause?',
          options: [
            'The input has a placeholder attribute instead of an associated label',
            'The input has an id attribute',
            'The form is wrapped in a fieldset',
            'The input uses type="text"',
          ],
          answer: 0,
        },
        {
          question: 'What does a Lighthouse accessibility score of 100 mean?',
          options: [
            'The page is fully accessible and requires no further testing',
            'No automated violations were detected, but manual testing is still required',
            'The page conforms to WCAG 2.1 AAA',
            'All users with disabilities can use the page without barriers',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write an HTML snippet containing a form with one labeled text input (for email) and one unlabeled text input (for a search query that is missing its label). Then fix the missing label.',
        starterCode: `<!-- Email input — correctly labeled -->
<label for="email">Email address</label>
<input type="email" id="email" name="email" />

<!-- Search input — MISSING its label. Fix this: -->
<input type="text" id="search" name="q" placeholder="Search…" />`,
        solution: `<!-- Email input — correctly labeled -->
<label for="email">Email address</label>
<input type="email" id="email" name="email" />

<!-- Search input — fixed with an associated label -->
<label for="search">Search</label>
<input type="text" id="search" name="q" placeholder="Search…" />`,
      },
    },
    {
      id: 'a11y-testing-3',
      title: 'Lesson 3: Automated Testing with axe-core',
      content: `axe-core is the most widely used open-source accessibility testing engine. It powers Lighthouse, the axe browser extension, and integrations in Cypress, Playwright, Jest, and more. You can also run it directly in the browser console.

RUNNING AXE IN THE BROWSER CONSOLE
  1. Install the axe DevTools browser extension, or inject axe-core via a bookmarklet.
  2. Open the browser console.
  3. Run: axe.run().then(results => console.log(results))
  4. The results object contains two arrays: violations and passes.

UNDERSTANDING THE RESULTS
  Each item in violations has:
    id          — the rule that failed (e.g. "image-alt", "label", "color-contrast")
    impact      — critical | serious | moderate | minor
    tags        — WCAG criteria the rule maps to (e.g. ["wcag2a", "wcag412"])
    helpUrl     — a link to the full rule documentation on dequeuniversity.com
    nodes       — the DOM elements that failed, with failure summaries

  Focus on critical and serious violations first. These represent barriers that make features completely unusable or very difficult to use for people with disabilities.

AXE-CORE WITH PLAYWRIGHT
  Install: npm install --save-dev @axe-core/playwright

  In a Playwright test file:
    import { checkA11y, injectAxe } from '@axe-core/playwright';

    test('homepage has no critical violations', async ({ page }) => {
      await page.goto('/');
      await injectAxe(page);
      await checkA11y(page, null, {
        axeOptions: {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] },
        },
        includedImpacts: ['critical', 'serious'],
      });
    });

  checkA11y throws an error (failing the test) if any violations matching the filter are found.

FALSE POSITIVES AND FALSE NEGATIVES
  False positive — axe flags something as a violation that is actually fine. Example: a decorative icon font that axe thinks is text with low contrast. Fix: add aria-hidden="true" to decorative elements.
  False negative — axe does not flag something that is actually a problem. Example: a custom dropdown that is built with divs, responds to mouse clicks, but has no keyboard support and no ARIA. axe cannot detect this because there is no DOM attribute to check — only user testing reveals it.

INTEGRATING INTO CI
  Add axe-playwright tests to your existing Playwright suite. Run them in GitHub Actions on every pull request. Configure the workflow to block merging if tests fail. This creates a ratchet: once a violation is fixed, it cannot be reintroduced.`,
      quiz: [
        {
          question: 'In an axe-core results object, which impact level indicates the most severe accessibility barrier?',
          options: ['minor', 'moderate', 'serious', 'critical'],
          answer: 3,
        },
        {
          question: 'You run axe-core on a page and it returns zero violations. What can you safely conclude?',
          options: [
            'The page is fully accessible for all users with disabilities',
            'The page conforms to WCAG 2.1 AAA',
            'No automated violations were detected, but manual keyboard and screen reader testing is still needed',
            'The page is ready to ship without further accessibility review',
          ],
          answer: 2,
        },
        {
          question: 'What is a false negative in automated accessibility testing?',
          options: [
            'axe flags a violation that is not actually a problem',
            'axe does not flag an accessibility problem that actually exists',
            'axe crashes during the scan and returns no results',
            'The test passes when the page is visually broken',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a Playwright test that navigates to "/", injects axe-core, and calls checkA11y configured to only fail on critical or serious WCAG 2.1 AA violations.',
        starterCode: `import { test } from '@playwright/test';
import { checkA11y, injectAxe } from '@axe-core/playwright';

test('homepage has no critical or serious accessibility violations', async ({ page }) => {
  // 1. Navigate to the homepage
  // 2. Inject axe-core into the page
  // 3. Run checkA11y, filtering for wcag2a and wcag2aa tags,
  //    only failing on critical and serious impact levels
});`,
        solution: `import { test } from '@playwright/test';
import { checkA11y, injectAxe } from '@axe-core/playwright';

test('homepage has no critical or serious accessibility violations', async ({ page }) => {
  await page.goto('/');
  await injectAxe(page);
  await checkA11y(page, null, {
    axeOptions: {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] },
    },
    includedImpacts: ['critical', 'serious'],
  });
});`,
      },
    },
    {
      id: 'a11y-testing-4',
      title: 'Lesson 4: Keyboard Testing',
      content: `Keyboard accessibility means every feature of your application can be operated using only a keyboard. This is essential for users with motor disabilities, power users, and anyone who prefers not to use a mouse.

THE KEYBOARD TESTING CHECKLIST
  Work through this checklist on every page and feature:

  Tab order
    — Can you reach every interactive element by pressing Tab?
    — Does the focus move in a logical order that matches the visual reading order of the page?
    — Are there any elements that receive focus but are not visible (hidden focus)?

  Shift+Tab
    — Does pressing Shift+Tab move focus backwards through the same sequence?

  Activation
    — Does pressing Enter activate links and buttons?
    — Does pressing Space activate buttons and checkboxes?
    — Do both Enter and Space work for elements with role="button"?

  Composite widgets
    — Do arrow keys move within menus, listboxes, tab lists, and radio groups?
    — Can you exit composite widgets with Escape?

  Modals and dialogs
    — When a dialog opens, does focus move into it?
    — Is focus trapped inside the dialog so Tab does not escape to the page behind?
    — Does pressing Escape close the dialog and return focus to the trigger button?

TESTING WITH SCREEN READERS
  JAWS has two operating modes:
    Browse mode — arrow keys read content, the screen reader intercepts keys
    Forms mode  — keystrokes are passed to the page; the user is "inside" a form or widget
  JAWS enters forms mode automatically when focus reaches an input or a widget. It exits forms mode when the user presses Escape or navigates away with the arrow keys.

  NVDA has a similar pair of modes:
    Browse mode  — NVDA's default; arrow keys read content
    Focus mode   — same as JAWS forms mode; activated by pressing Insert+Space or automatically when focus enters an input

FOCUS VISIBILITY (WCAG 2.4.7)
  Every element that receives keyboard focus must have a visible focus indicator. The default browser outline is acceptable, but many designers remove it with outline: none without providing a replacement. This is a WCAG 2.4.7 violation.

  Test: tab through the entire page. At every step, you must be able to see clearly which element has focus. If you ever lose track of where focus is, that is a focus visibility failure.

COMMON KEYBOARD TRAPS
  — A modal that opens but traps focus so tightly that Tab never leaves it even after it closes
  — A code editor or rich-text widget that captures Tab for indentation with no way to exit
  — A date picker that opens but cannot be dismissed with Escape
  — An autocomplete dropdown that does not close when Escape is pressed
  — Third-party embedded content (chat widgets, video players) that swallow all keyboard events`,
      quiz: [
        {
          question: 'You tab through a page and find that focus disappears after a certain element. What problem does this describe?',
          options: [
            'A missing aria-label on a button',
            'A hidden focus indicator — focus moved to a non-visible or off-screen element',
            'A broken aria-live region',
            'An incorrect ARIA role on a heading',
          ],
          answer: 1,
        },
        {
          question: 'Which WCAG 2.1 success criterion requires that every keyboard-focused element has a visible focus indicator?',
          options: ['1.4.3 Contrast (Minimum)', '2.1.1 Keyboard', '2.4.3 Focus Order', '2.4.7 Focus Visible'],
          answer: 3,
        },
        {
          question: 'In JAWS, what happens when keyboard focus reaches a form input?',
          options: [
            'JAWS reads the entire page from the top',
            'JAWS exits and the user must restart the screen reader',
            'JAWS automatically switches from browse mode to forms mode so keystrokes are passed to the page',
            'JAWS announces "forms mode off" and blocks all keypresses',
          ],
          answer: 2,
        },
        {
          question: 'What is the correct keyboard behavior for a modal dialog when it opens?',
          options: [
            'Focus should stay on the button that opened the dialog',
            'Focus should move to the first focusable element inside the dialog, and Tab should not escape to the page behind it',
            'Focus should move to the top of the page',
            'No special focus management is required; the user will find the dialog by tabbing',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript function called trapFocus that keeps keyboard focus inside a given dialog element. It should intercept Tab and Shift+Tab keypresses and cycle focus among the dialog\'s focusable children.',
        starterCode: `function trapFocus(dialogEl) {
  const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
  // Get all focusable elements inside the dialog
  // On keydown:
  //   If Tab is pressed and focus is on the last focusable element, move focus to the first
  //   If Shift+Tab is pressed and focus is on the first focusable element, move focus to the last
}`,
        solution: `function trapFocus(dialogEl) {
  const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
  const focusable = Array.from(dialogEl.querySelectorAll(focusableSelectors));
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  dialogEl.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}`,
      },
    },
    {
      id: 'a11y-testing-5',
      title: 'Lesson 5: Screen Reader Testing',
      content: `Automated tools and keyboard testing catch many barriers, but only a screen reader walkthrough reveals how the experience actually sounds. Screen readers interpret the accessibility tree and convert it to speech or braille. Testing with a real screen reader uncovers broken announcements, missing context, and confusing reading order that no tool can detect automatically.

SCREEN READER AND BROWSER PAIRINGS
  Use these official pairings for the most representative results:
    NVDA + Chrome   — most common combination for Windows web testing (NVDA is free)
    JAWS + Chrome   — widely used in enterprise and government; most used screen reader overall
    JAWS + Edge     — also common in enterprise environments
    VoiceOver + Safari — macOS and iOS; use for Apple platform testing
    TalkBack + Chrome  — Android; test on a real device or emulator

  Mixing pairings (e.g. JAWS + Firefox) can produce unexpected results and is not recommended for primary testing.

NVDA NAVIGATION SHORTCUTS
  H                 — jump to next heading
  Shift+H           — jump to previous heading
  D                 — jump to next landmark region
  F                 — jump to next form field
  B                 — jump to next button
  K                 — jump to next link
  L                 — jump to next list
  Insert+F7         — open the Elements List (links, headings, landmarks)
  Insert+Space      — toggle between browse mode and focus mode
  Ctrl              — stop speech
  Insert+Down       — start reading from cursor

JAWS NAVIGATION SHORTCUTS
  H / Shift+H       — next / previous heading
  R                 — next region (landmark)
  F                 — next form field
  B                 — next button
  Insert+F7         — links list
  Insert+F6         — headings list
  Insert+F5         — form fields list
  F5 / F6 / F7      — previous / current / next edit field in forms mode
  Enter             — activate a link or button
  Escape            — exit forms mode

WHAT TO TEST
  Heading structure — navigate by heading (H key). Do the headings tell a logical story? Is h1 the main topic, h2 the section, h3 the subsection? Is any heading level skipped (h1 to h3 without h2)?
  Landmark regions — navigate by landmark (D key). Is there a main region? Is there a navigation landmark? Is the skip-to-main link present and functional?
  Form labels — tab into each input. Does the screen reader announce the label before the input type? Does it announce required status (via aria-required or required attribute)?
  Dynamic content — when content changes (search results, error messages, notifications), does the screen reader announce the change? Dynamic content requires aria-live regions or explicit focus management to be announced.
  Button names — does each button have a meaningful name? "X" and ">" are not meaningful names. Use aria-label or visually hidden text to provide context.
  Image alternatives — does the screen reader announce the alt text, or does it announce the filename? Decorative images should have alt="" so they are skipped.

THE ANNOUNCE PATTERN
  For single-page apps and Electron apps, a common pattern is to maintain a visually hidden aria-live="assertive" element and set its textContent whenever a dynamic change requires announcement. This ensures the update is spoken regardless of where focus is.`,
      quiz: [
        {
          question: 'Which screen reader and browser pairing is recommended for primary web accessibility testing on Windows?',
          options: ['JAWS + Firefox', 'NVDA + Internet Explorer', 'NVDA + Chrome', 'VoiceOver + Chrome'],
          answer: 2,
        },
        {
          question: 'In NVDA\'s browse mode, which key jumps to the next heading on the page?',
          options: ['H', 'D', 'F', 'Insert+H'],
          answer: 0,
        },
        {
          question: 'A user completes a login form and the page shows an error message, but their screen reader announces nothing. What is the most likely cause?',
          options: [
            'The error message has incorrect colour contrast',
            'The error message does not use an aria-live region, so the screen reader never notices the content change',
            'The user has browse mode disabled',
            'The error message font size is too small',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write the HTML for a live region announcer element and a JavaScript announce() function that sets its textContent to trigger screen reader speech.',
        starterCode: `<!-- Add the announcer element to the page -->

<!-- announcer element here -->

<script>
// Write the announce function
function announce(message) {
  // set the announcer's text content
}
</script>`,
        solution: `<!-- Add the announcer element to the page -->
<div
  id="announcer"
  role="status"
  aria-live="assertive"
  aria-atomic="true"
  style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;"
></div>

<script>
function announce(message) {
  const announcer = document.getElementById('announcer');
  announcer.textContent = '';
  requestAnimationFrame(() => {
    announcer.textContent = message;
  });
}
</script>`,
      },
    },
    {
      id: 'a11y-testing-6',
      title: 'Lesson 6: WCAG 2.1 Conformance Checklist',
      content: `WCAG 2.1 is organised around four principles: Perceivable, Operable, Understandable, and Robust — sometimes abbreviated as POUR. Each principle contains guidelines, and each guideline contains success criteria numbered like 1.4.3 (principle 1, guideline 4, criterion 3). Level A criteria are the most critical; Level AA adds important requirements that most organisations must meet.

PERCEIVABLE — Information must be presentable to users in ways they can perceive.
  1.1.1 Non-text content (A)
    — All images must have alt text that describes the content.
    — Decorative images must have alt="" so screen readers skip them.
    — Icons used as buttons must have an accessible name via aria-label or visually hidden text.
  1.3.1 Info and relationships (A)
    — Use semantic HTML. Headings must be actual h1–h6 elements, not styled divs.
    — Table headers must use <th> with scope, not styled <td>.
  1.4.1 Use of colour (A)
    — Colour must not be the only way to convey information (e.g. a red border to indicate error must also include an error icon or text).
  1.4.3 Contrast (Minimum) (AA)
    — Normal text: contrast ratio of at least 4.5:1 against its background.
    — Large text (18px bold or 24px regular): at least 3:1.
    — Use the WebAIM Contrast Checker or Chrome DevTools colour picker to verify.
  1.4.4 Resize text (AA)
    — Text must remain readable and functional when the browser zoom is set to 200%.
    — Avoid fixed pixel heights on containers that hold text.

OPERABLE — Users must be able to operate the interface.
  2.1.1 Keyboard (A)
    — Every feature must be operable with a keyboard alone, with no specific timing required.
  2.1.2 No keyboard trap (A)
    — If keyboard focus can enter a component, the user must be able to exit it using standard keys (Tab, Escape).
  2.4.1 Bypass blocks (A)
    — Provide a mechanism to skip repeated navigation blocks (e.g. a "Skip to main content" link, or proper landmark regions).
  2.4.3 Focus order (A)
    — The focus order must follow a sequence that preserves meaning and operability.
  2.4.7 Focus visible (AA)
    — Any keyboard-operable element must have a visible focus indicator.

UNDERSTANDABLE — Users must be able to understand the information and interface.
  3.3.1 Error identification (A)
    — If an input error is detected, the item in error is identified and the error is described in text.
  3.3.2 Labels or instructions (A)
    — Inputs that require specific formats (dates, phone numbers) must include instructions.

ROBUST — Content must be interpreted by a wide variety of user agents.
  4.1.2 Name, role, value (A)
    — All UI components must have accessible names and roles that assistive technology can read.
    — Custom widgets must use ARIA to expose their role, state, and name.
  4.1.3 Status messages (AA)
    — Success, error, or status messages that appear without focus moving to them must be announced via aria-live regions.

QUICK CONFORMANCE REVIEW PROCESS
  1. Run axe-core or Lighthouse to find automated violations.
  2. Tab through the entire page without a mouse. Check focus order and visibility.
  3. Test with NVDA and Chrome: headings, landmarks, form labels, dynamic content.
  4. Test at 200% browser zoom.
  5. Check all images for meaningful alt text.
  6. Check colour contrast on all text.`,
      quiz: [
        {
          question: 'Under WCAG 2.1 criterion 1.4.3, what is the minimum contrast ratio required for normal body text?',
          options: ['3:1', '4.5:1', '7:1', '2:1'],
          answer: 1,
        },
        {
          question: 'A button on a page has no text and no aria-label. Which WCAG success criterion does this violate?',
          options: ['1.4.3 Contrast (Minimum)', '2.1.1 Keyboard', '4.1.2 Name, Role, Value', '3.3.1 Error Identification'],
          answer: 2,
        },
        {
          question: 'Which WCAG 2.1 AA criterion requires that success or error messages shown without moving focus must be announced by screen readers?',
          options: ['3.3.1 Error Identification', '4.1.3 Status Messages', '1.3.1 Info and Relationships', '2.4.3 Focus Order'],
          answer: 1,
        },
        {
          question: 'Which of the following is a violation of WCAG 1.4.1 (Use of Colour)?',
          options: [
            'A required field is marked with a red asterisk and the label "Required"',
            'An error field is highlighted red with no text explanation of the error',
            'A link is underlined and blue',
            'A chart uses different patterns in addition to different colours to distinguish data series',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript comment block that lists the five most commonly failed WCAG 2.1 AA criteria in web applications, with one sentence explaining what to check for each.',
        starterCode: `// WCAG 2.1 AA — Top 5 Most Commonly Failed Criteria
//
// 1.
// 2.
// 3.
// 4.
// 5.`,
        solution: `// WCAG 2.1 AA — Top 5 Most Commonly Failed Criteria
//
// 1. 1.4.3 Contrast (Minimum) — Verify all text has at least 4.5:1 contrast ratio
//    against its background; large text (18px+ or 14px bold) needs at least 3:1.
//
// 2. 4.1.2 Name, Role, Value — Every interactive element (button, input, link,
//    custom widget) must have an accessible name readable by assistive technology.
//
// 3. 2.4.7 Focus Visible — Every keyboard-focused element must show a visible
//    focus indicator; never use outline:none without a custom :focus-visible style.
//
// 4. 1.1.1 Non-text Content — All images must have descriptive alt text; purely
//    decorative images need alt="" so screen readers skip them.
//
// 5. 4.1.3 Status Messages — Success confirmations, error alerts, and notifications
//    that appear without moving focus must use aria-live regions so screen readers
//    announce them automatically.`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = a11yTestingModule;
if (typeof window !== 'undefined') window.a11yTestingModule = a11yTestingModule;
