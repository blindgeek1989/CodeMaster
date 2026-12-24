'use strict';

const accessibleUiModule = {
  id: 'accessible-ui',
  title: 'Building Accessible UI Components',
  description: 'Accessibility is not just about screen readers — it is about building interfaces that work for everyone: keyboard users, motor-impaired users, users with cognitive disabilities, and users of assistive technology. This module teaches you to build real, production-quality accessible UI components from scratch.',
  objectives: [
    'Build accessible forms with correct label associations and error messaging',
    'Implement modal dialogs with focus trapping and keyboard management',
    'Structure navigation with skip links and ARIA landmark regions',
    'Create accessible data tables with proper headers and scope attributes',
    'Build ARIA tabs, accordions, and disclosure widgets following APG patterns',
    'Use aria-live regions correctly for status messages and dynamic updates',
    'Write keyboard-operable components that work with JAWS, NVDA, and VoiceOver',
    'Apply WCAG 2.1 AA success criteria to real UI components',
  ],
  goals: [
    'Write a form field with a label, error message, and aria-describedby correctly linked',
    'Implement a focus trap that cycles Tab/Shift+Tab within a modal dialog',
    'Add a skip link that moves focus to main content on activation',
    'Build a data table with th elements that have the correct scope attribute',
    'Implement the ARIA tabs pattern with keyboard arrow key navigation',
    'Write an accordion with aria-expanded toggling correctly',
    'Set up an aria-live region that announces dynamic content to screen readers',
    'Test a component with NVDA or JAWS and fix every issue found',
  ],
  lessons: [
    {
      id: 'accessible-ui-1',
      title: 'Lesson 1: Accessible Forms',
      content: `Forms are where most web accessibility failures happen. Missing labels, unclear errors, and poor keyboard support make forms nearly unusable for screen reader and keyboard users. This lesson covers every pattern you need to build forms that work for everyone.

LABEL ASSOCIATION

Every form input must have an associated label. The most reliable method is the for/id pair:

  <label for="email">Email address</label>
  <input type="email" id="email" name="email" autocomplete="email" />

The label for attribute must exactly match the input id. This creates an accessible name and also makes the label a click target — clicking the label focuses the input.

ARIA ALTERNATIVES

When a visible label is not possible (icon buttons, search fields in toolbars):

  aria-label          — provides an accessible name directly
  aria-labelledby     — points to another element's text as the name

  <input type="search" aria-label="Search the site" />
  <input type="text" id="city" aria-labelledby="city-heading city-hint" />

REQUIRED FIELDS

  <input type="email" id="email" required aria-required="true" />

The required attribute triggers native browser validation. aria-required="true" communicates the requirement to assistive technology without depending on browser validation UI.

ERROR MESSAGES

Do not rely on color alone. Screen readers do not perceive color. Error messages must be:
  1. Text — a visible, descriptive sentence
  2. Programmatically associated — via aria-describedby or aria-errormessage
  3. Announced — either live region or focus movement

  <label for="email">Email address</label>
  <input
    type="email"
    id="email"
    aria-required="true"
    aria-invalid="true"
    aria-describedby="email-error"
  />
  <p id="email-error" role="alert">
    Enter a valid email address in the format name@example.com
  </p>

aria-invalid="true" tells the screen reader the field has an error. aria-describedby links the input to its error message so the screen reader reads it after the field name and type.

GROUPING RELATED INPUTS

Use fieldset and legend to group related controls (checkboxes, radio buttons):

  <fieldset>
    <legend>Notification preferences</legend>
    <label><input type="checkbox" name="notify_email" /> Email</label>
    <label><input type="checkbox" name="notify_sms" /> SMS</label>
  </fieldset>

AUTOCOMPLETE

The autocomplete attribute helps users (especially those with cognitive disabilities) fill in forms faster:

  <input type="text"  id="name"    autocomplete="name" />
  <input type="email" id="email"   autocomplete="email" />
  <input type="tel"   id="phone"   autocomplete="tel" />
  <input type="text"  id="address" autocomplete="street-address" />
  <input type="text"  id="city"    autocomplete="address-level2" />

INPUT TYPES

Using the correct input type provides better keyboard experience on mobile and appropriate autocomplete behavior:

  type="email"    — email keyboard on mobile, validates format
  type="tel"      — numeric keyboard on mobile
  type="number"   — numeric keyboard, increment/decrement arrows
  type="date"     — date picker widget
  type="password" — masked input, password manager support`,
      quiz: [
        {
          question: 'You have an input with id="username" and want to link it to its label. Which attribute on the label element is correct?',
          options: [
            '<label id="username">',
            '<label for="username">',
            '<label aria-controls="username">',
            '<label links="username">',
          ],
          answer: 1,
        },
        {
          question: 'A form field has an error. The error message element has id="name-error". Which attributes do you add to the input to communicate the error state to screen readers?',
          options: [
            'role="error" and error-message="name-error"',
            'aria-invalid="true" and aria-describedby="name-error"',
            'aria-error="true" and aria-errormessage="name-error"',
            'data-invalid="true" and aria-controls="name-error"',
          ],
          answer: 1,
        },
        {
          question: 'Why should error messages not rely on color alone (such as turning input borders red)?',
          options: [
            'Red borders are not visible in forced-colors mode and color-blind users cannot distinguish them, so the error state must also be communicated in text',
            'CSS color cannot be changed after the page loads',
            'Screen readers override all CSS colors to black and white',
            'Red is reserved by browsers for browser-level validation messages',
          ],
          answer: 0,
        },
        {
          question: 'Which HTML element and attribute should you use to group a set of radio buttons and give them a shared name?',
          options: [
            'A <div> with aria-group and an aria-label',
            'A <section> with an aria-labelledby pointing to a heading',
            'A <fieldset> element with a <legend> child',
            'A <ul> list with role="radiogroup"',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write an accessible form field for an email address. Include: a <label> with for="email", an <input> with type="email", id="email", aria-required="true", aria-invalid="true", and aria-describedby="email-error". Below the input, add a <p> with id="email-error" and role="alert" containing the error text "Enter a valid email address."',
        starterCode: `<!-- Accessible email form field with error message -->
<!-- 1. Label linked with for="email" -->
<!-- 2. Input: type="email", id="email", aria-required, aria-invalid, aria-describedby -->
<!-- 3. Error paragraph: id="email-error", role="alert" -->
`,
        solution: `<label for="email">Email address</label>
<input
  type="email"
  id="email"
  name="email"
  autocomplete="email"
  aria-required="true"
  aria-invalid="true"
  aria-describedby="email-error"
/>
<p id="email-error" role="alert">
  Enter a valid email address.
</p>`,
      },
    },
    {
      id: 'accessible-ui-2',
      title: 'Lesson 2: Modal Dialogs',
      content: `Modal dialogs are one of the most complex UI patterns to get right for accessibility. When a modal opens, keyboard focus must move into it, stay trapped inside it, and return to the trigger when it closes.

THE PROBLEM WITH INACCESSIBLE MODALS

A common implementation: a div that appears on screen with an overlay. Sighted mouse users can click it and close it. But for keyboard and screen reader users:
  - Focus remains on the button that opened it — behind the overlay
  - Tab continues to reach elements in the hidden page
  - Screen readers may not announce the dialog at all
  - There is no way to close it without a mouse

ACCESSIBLE DIALOG HTML

  <div
    role="dialog"
    aria-modal="true"
    aria-labelledby="dialog-title"
    id="confirm-dialog"
    tabindex="-1"
  >
    <h2 id="dialog-title">Confirm deletion</h2>
    <p>Are you sure you want to delete this note? This cannot be undone.</p>
    <button id="dialog-cancel">Cancel</button>
    <button id="dialog-confirm">Delete</button>
  </div>

ATTRIBUTE EXPLANATIONS

  role="dialog"       — identifies the element as a dialog to assistive technology
  aria-modal="true"   — tells screen readers that content outside the dialog is inert
  aria-labelledby     — points to the dialog's heading so the screen reader announces "Confirm deletion, dialog" when focus enters
  tabindex="-1"       — makes the dialog div programmatically focusable so you can call .focus() on it

FOCUS MANAGEMENT ON OPEN

When the dialog opens:
  1. Store a reference to the element that triggered it (document.activeElement)
  2. Move focus into the dialog — either to the first focusable element or the dialog element itself

  function openDialog(dialog, trigger) {
    dialog.removeAttribute('hidden');
    lastFocus = trigger;
    const firstFocusable = dialog.querySelector('button, [href], input, [tabindex]:not([tabindex="-1"])');
    if (firstFocusable) firstFocusable.focus();
    else dialog.focus();
  }

FOCUS TRAP

While the dialog is open, Tab and Shift+Tab must cycle only through elements inside the dialog:

  function trapFocus(dialog, e) {
    const focusable = Array.from(dialog.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )).filter(el => !el.disabled);
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    if (e.key === 'Escape') {
      closeDialog();
    }
  }

  dialog.addEventListener('keydown', e => trapFocus(dialog, e));

CLOSING THE DIALOG

When the dialog closes, return focus to the element that opened it:

  function closeDialog(dialog) {
    dialog.setAttribute('hidden', '');
    if (lastFocus) lastFocus.focus();
  }

THE INERT ATTRIBUTE

The HTML inert attribute makes all content inside an element unfocusable and invisible to assistive technology. Use it to block the page content when a dialog is open:

  document.querySelector('main').inert = true;
  // ... open dialog
  // when closing:
  document.querySelector('main').inert = false;

This is simpler than aria-hidden on every element outside the dialog.`,
      quiz: [
        {
          question: 'Why do you need to add tabindex="-1" to the dialog div element?',
          options: [
            'It makes the dialog appear above other content visually',
            'It prevents the dialog from receiving any keyboard input',
            'It allows the dialog element itself to receive focus via JavaScript .focus() even though div elements are not natively focusable',
            'It is required by the browser to apply role="dialog" correctly',
          ],
          answer: 2,
        },
        {
          question: 'What should happen to focus when a modal dialog closes?',
          options: [
            'Focus should move to the top of the page (the skip link or body)',
            'Focus should return to the element that triggered the dialog',
            'Focus should remain inside the now-hidden dialog',
            'Focus should move to the first h1 on the page',
          ],
          answer: 1,
        },
        {
          question: 'What does aria-modal="true" tell screen readers?',
          options: [
            'That the dialog cannot be dismissed and must be completed',
            'That the content outside the dialog is effectively inert and should be hidden from the screen reader virtual buffer',
            'That the dialog is a modal-style window (decorative, no special behavior)',
            'That Tab key behavior inside the dialog will be handled by the browser automatically',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write the HTML structure of an accessible modal dialog. Include: a div with role="dialog", aria-modal="true", aria-labelledby="modal-title", and tabindex="-1". Inside, add an h2 with id="modal-title" and the text "Confirm action". Add two buttons: one with id="modal-cancel" and text "Cancel", one with id="modal-confirm" and text "Confirm".',
        starterCode: `<!-- Accessible modal dialog structure -->
<!-- div: role="dialog", aria-modal="true", aria-labelledby="modal-title", tabindex="-1" -->
<!--   h2: id="modal-title", text "Confirm action" -->
<!--   button: id="modal-cancel", text "Cancel" -->
<!--   button: id="modal-confirm", text "Confirm" -->
`,
        solution: `<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
  tabindex="-1"
  id="modal-dialog"
>
  <h2 id="modal-title">Confirm action</h2>
  <p>Are you sure you want to continue?</p>
  <button id="modal-cancel">Cancel</button>
  <button id="modal-confirm">Confirm</button>
</div>`,
      },
    },
    {
      id: 'accessible-ui-3',
      title: 'Lesson 3: Navigation Patterns',
      content: `Navigation patterns help all users — especially screen reader and keyboard users — move through a page efficiently. This lesson covers skip links, ARIA landmark regions, breadcrumbs, and pagination.

SKIP LINKS

A skip link lets keyboard users bypass repetitive navigation and jump straight to main content. Without it, users must Tab through every nav item on every page load.

  <a class="skip-link" href="#main-content">Skip to main content</a>

  <style>
    .skip-link {
      position: absolute;
      left: -9999px;
      top: 0;
      background: #005fcc;
      color: #fff;
      padding: 0.5rem 1rem;
      border-radius: 0 0 0.25rem 0;
      font-weight: bold;
      z-index: 100;
    }
    .skip-link:focus {
      left: 0;
    }
  </style>

The link is visually hidden until it receives focus. The target element needs an id:

  <main id="main-content">

If the target is not natively focusable (like main), add tabindex="-1" so .focus() works when the link is activated.

ARIA LANDMARK REGIONS

Landmarks are structural regions of a page that screen reader users navigate directly using hotkeys (R in NVDA/JAWS, R in VoiceOver). The HTML5 sectioning elements create implicit landmarks; you can also use role attributes.

  HTML element     → Implicit landmark role
  <header>         → banner (only when a direct child of body)
  <nav>            → navigation
  <main>           → main
  <aside>          → complementary
  <footer>         → contentinfo (only when a direct child of body)
  <section>        → region (only when it has an accessible name)
  <form>           → form (only when it has an accessible name)

When you have multiple landmarks of the same type, label each one:

  <nav aria-label="Main navigation">...</nav>
  <nav aria-label="Breadcrumb">...</nav>
  <nav aria-label="Pagination">...</nav>

BREADCRUMBS

  <nav aria-label="Breadcrumb">
    <ol>
      <li><a href="/">Home</a></li>
      <li><a href="/docs">Documentation</a></li>
      <li><span aria-current="page">Getting Started</span></li>
    </ol>
  </nav>

aria-current="page" marks the current page in the breadcrumb trail. Screen readers announce it as "current".

PAGINATION

  <nav aria-label="Pagination">
    <a href="/page/1" aria-label="Previous page">&#8592;</a>
    <a href="/page/2" aria-label="Page 2">2</a>
    <a href="/page/3" aria-label="Page 3" aria-current="page">3</a>
    <a href="/page/4" aria-label="Page 4">4</a>
    <a href="/page/5" aria-label="Next page">&#8594;</a>
  </nav>

Arrow icons alone have no accessible name. Use aria-label to provide one.

ACCESSIBLE NAME STRATEGY

Prefer visible labels (aria-labelledby) over hidden labels (aria-label). If the label text is on-screen, point to it:

  <section aria-labelledby="news-heading">
    <h2 id="news-heading">Latest News</h2>
    ...
  </section>

If there is no visible text, use aria-label:

  <nav aria-label="Social media links">...</nav>`,
      quiz: [
        {
          question: 'Why is a skip link visually hidden by default (using left: -9999px) instead of display: none?',
          options: [
            'display: none would make the link unreachable by keyboard, defeating its purpose',
            'left: -9999px is required by the WCAG specification',
            'display: none would slow down page rendering',
            'Screen readers cannot find elements with display: none even when they receive focus',
          ],
          answer: 0,
        },
        {
          question: 'You have two <nav> elements on the page — one for main navigation and one for breadcrumbs. What must you add to distinguish them for screen reader users?',
          options: [
            'Give each nav a different id attribute',
            'Use role="navigation" on one and role="breadcrumb" on the other',
            'Add an aria-label to each nav with a unique descriptive name',
            'Wrap each nav in a <section> with an aria-labelledby',
          ],
          answer: 2,
        },
        {
          question: 'Which attribute marks the current page in a breadcrumb or pagination list?',
          options: [
            'aria-selected="true"',
            'aria-active="page"',
            'aria-current="page"',
            'aria-pressed="true"',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a skip link that links to "#main" and is visually hidden until focused. Use a class "skip-link" on the anchor. The link text should be "Skip to main content". Then write a nav element with aria-label="Breadcrumb" containing an ordered list with three items: a link to "/" with text "Home", a link to "/products" with text "Products", and a span with aria-current="page" and text "Wireless Headphones".',
        starterCode: `<!-- Skip link (class="skip-link", href="#main") -->


<!-- nav aria-label="Breadcrumb" with ol > li items -->
<!-- Home (/) | Products (/products) | Wireless Headphones (current) -->
`,
        solution: `<a class="skip-link" href="#main">Skip to main content</a>

<nav aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li><a href="/products">Products</a></li>
    <li><span aria-current="page">Wireless Headphones</span></li>
  </ol>
</nav>`,
      },
    },
    {
      id: 'accessible-ui-4',
      title: 'Lesson 4: Accessible Data Tables',
      content: `Tables present relational data with rows and columns. Without the right HTML structure, screen readers cannot tell users which column or row a cell belongs to. This lesson shows you exactly how to mark up tables that are genuinely usable with assistive technology.

WHEN TO USE TABLES

Use tables only for genuinely tabular data — data with clear row and column relationships. Do NOT use tables for:
  - Page layout (use CSS grid or flexbox instead)
  - Pricing cards (use divs with ARIA labels)
  - Navigation menus

THE CAPTION ELEMENT

Every table should have a caption that names it. The caption is the first child of the table and acts as the accessible name:

  <table>
    <caption>Monthly server costs by environment</caption>
    ...
  </table>

Do not use the deprecated summary attribute. Captions are preferred.

TH ELEMENTS AND SCOPE

The th element marks a header cell. The scope attribute tells the browser and screen reader whether the header applies to a column (scope="col") or a row (scope="row"):

  <thead>
    <tr>
      <th scope="col">Environment</th>
      <th scope="col">Instance type</th>
      <th scope="col">Monthly cost</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Production</th>
      <td>t3.medium</td>
      <td>$30.00</td>
    </tr>
    <tr>
      <th scope="row">Staging</th>
      <td>t3.small</td>
      <td>$15.00</td>
    </tr>
  </tbody>

Using scope="row" on the first cell in a data row allows screen readers to announce the row header as users move across the row.

THEAD, TBODY, AND TFOOT

Always use these structural elements. They help screen readers and also allow CSS styling of the table head and body separately:

  <table>
    <caption>...</caption>
    <thead>...</thead>
    <tbody>...</tbody>
    <tfoot>
      <tr>
        <th scope="row">Total</th>
        <td></td>
        <td>$45.00</td>
      </tr>
    </tfoot>
  </table>

SORTABLE COLUMNS

When columns can be sorted, use aria-sort on the th element:

  aria-sort="ascending"   — currently sorted ascending
  aria-sort="descending"  — currently sorted descending
  aria-sort="none"        — sortable but not currently sorted

  <th scope="col" aria-sort="ascending">
    <button>Name <span aria-hidden="true">▲</span></button>
  </th>

The sort button needs an accessible name. The arrow icon should be aria-hidden since the aria-sort attribute already communicates the sort direction.

COMPLEX TABLES

For tables where cells span multiple columns or rows, use headers and id attributes to create explicit associations:

  <th id="h-prod" scope="col">Production</th>
  <th id="h-staging" scope="col">Staging</th>
  <td headers="h-prod h-staging">Shared value</td>

RESPONSIVE TABLES

Wrapping tables in a scrollable container preserves accessibility while enabling horizontal scrolling on small screens:

  <div role="region" aria-labelledby="table-caption-id" tabindex="0" style="overflow-x: auto;">
    <table>
      <caption id="table-caption-id">...</caption>
      ...
    </table>
  </div>

Adding tabindex="0" to the scroll container allows keyboard users to scroll it with arrow keys.`,
      quiz: [
        {
          question: 'You have a table where the first column contains row labels (like "Production", "Staging", "Dev"). What markup is correct for those cells?',
          options: [
            '<td class="row-header">Production</td>',
            '<th scope="row">Production</th>',
            '<td role="rowheader">Production</td>',
            '<th scope="col">Production</th>',
          ],
          answer: 1,
        },
        {
          question: 'What element should you use to give a table an accessible name that screen readers announce when entering the table?',
          options: [
            'An aria-label attribute on the <table> element',
            'An <h2> element placed directly before the table',
            'A <caption> element as the first child of the table',
            'A <div> with role="table-title" placed above the table',
          ],
          answer: 2,
        },
        {
          question: 'A table column is currently sorted ascending. What aria attribute and value communicates this to screen reader users?',
          options: [
            'aria-pressed="true" on the column header',
            'aria-selected="ascending" on the th element',
            'aria-sort="ascending" on the th element',
            'data-sort="asc" on the table element',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write an accessible HTML table for server costs. Include: a caption saying "Server costs by environment". A thead with a tr containing three th elements with scope="col": "Environment", "Instance Type", and "Monthly Cost". A tbody with one row: a th with scope="row" saying "Production", followed by two td elements: "t3.medium" and "$30.00".',
        starterCode: `<!-- Accessible data table with caption and scoped headers -->
<!-- caption: "Server costs by environment" -->
<!-- thead > tr > th scope="col" x3 -->
<!-- tbody > tr > th scope="row" + td x2 -->
`,
        solution: `<table>
  <caption>Server costs by environment</caption>
  <thead>
    <tr>
      <th scope="col">Environment</th>
      <th scope="col">Instance Type</th>
      <th scope="col">Monthly Cost</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Production</th>
      <td>t3.medium</td>
      <td>$30.00</td>
    </tr>
  </tbody>
</table>`,
      },
    },
    {
      id: 'accessible-ui-5',
      title: 'Lesson 5: Tabs, Accordions, and Disclosure Widgets',
      content: `Tabs and accordions are common UI patterns, but they are frequently built in ways that break keyboard navigation and confuse screen readers. This lesson shows you the correct ARIA patterns from the ARIA Authoring Practices Guide (APG).

THE ARIA TABS PATTERN

Tabs require three ARIA roles working together:
  - role="tablist" on the container of tab buttons
  - role="tab" on each tab button
  - role="tabpanel" on each panel

  <div class="tabs">
    <div role="tablist" aria-label="Server options">
      <button role="tab" id="tab-1" aria-controls="panel-1" aria-selected="true">Overview</button>
      <button role="tab" id="tab-2" aria-controls="panel-2" aria-selected="false" tabindex="-1">Settings</button>
      <button role="tab" id="tab-3" aria-controls="panel-3" aria-selected="false" tabindex="-1">Logs</button>
    </div>

    <div role="tabpanel" id="panel-1" aria-labelledby="tab-1">
      <h3>Overview</h3>
      <p>Server is running. 3 instances active.</p>
    </div>
    <div role="tabpanel" id="panel-2" aria-labelledby="tab-2" hidden>...</div>
    <div role="tabpanel" id="panel-3" aria-labelledby="tab-3" hidden>...</div>
  </div>

TABS KEYBOARD BEHAVIOR

The tabs pattern uses a "roving tabindex" approach: only the active tab has tabindex="0"; all others have tabindex="-1". Arrow keys move between tabs:

  - Tab — moves into and out of the tablist (not between tabs)
  - ArrowLeft / ArrowRight — move between tabs and activate the focused one
  - Home — move to first tab
  - End — move to last tab
  - Enter / Space — if using the "manual activation" variant, activates the tab

THE DISCLOSURE (ACCORDION) PATTERN

An accordion is a list of disclosures. Each disclosure has a button that shows/hides a panel.

  <div class="accordion">
    <h3>
      <button
        aria-expanded="false"
        aria-controls="panel-billing"
        id="btn-billing"
      >
        Billing
      </button>
    </h3>
    <div id="panel-billing" role="region" aria-labelledby="btn-billing" hidden>
      <p>Your billing information is managed in your account settings.</p>
    </div>
  </div>

When the button is activated:
  1. Toggle aria-expanded between "true" and "false"
  2. Remove or add the hidden attribute on the panel

The button does not need role="button" because it already is a <button>. Never use a div as the button.

WHEN TO USE TABS VS ACCORDION

Tabs:
  - Multiple panels, only one visible at a time
  - Panels are peers (all equally accessible content)
  - Best for switching between views of the same type of content
  - Examples: code/preview tabs, settings sections

Accordion:
  - Compress a long page into collapsible sections
  - Multiple sections can be open simultaneously (or single-open)
  - Best for FAQ pages, settings pages, navigation trees
  - Examples: FAQ, mobile navigation, filter panels

COMMON MISTAKES TO AVOID

  - Using divs with click handlers instead of buttons (not keyboard operable)
  - Forgetting tabindex="-1" on non-active tabs (causes wrong tab order)
  - Using display:none on tab panels instead of hidden attribute (fine for display:none in this case, as long as the panel is not a live region)
  - Not linking the panel back to its button with aria-labelledby
  - Making arrow keys the only way to reach a tab (Tab key must still work to enter/exit the tablist)`,
      quiz: [
        {
          question: 'In the ARIA tabs pattern, how should keyboard users navigate between individual tabs?',
          options: [
            'The Tab key moves between tabs; Enter activates the focused tab',
            'Arrow keys move between tabs; Tab moves into and out of the tablist entirely',
            'Each tab is a separate Tab stop; Enter and Space both open and close the panel',
            'Only mouse clicks work for tab switching; keyboard users use Tab to reach the first tab only',
          ],
          answer: 1,
        },
        {
          question: 'You are building an accordion. The button opens a panel. What aria attribute on the button communicates whether the panel is open or closed?',
          options: [
            'aria-pressed="true" / aria-pressed="false"',
            'aria-open="true" / aria-open="false"',
            'aria-expanded="true" / aria-expanded="false"',
            'aria-checked="true" / aria-checked="false"',
          ],
          answer: 2,
        },
        {
          question: 'Non-active tabs in a tablist have tabindex="-1". Why is this correct?',
          options: [
            'It makes those tabs completely invisible to screen readers',
            'It prevents any keyboard input from reaching those tab panels',
            'It removes non-active tabs from the Tab key order so only one tab stop exists in the tablist; Arrow keys then move between them',
            'The browser requires tabindex="-1" on role="tab" elements to apply ARIA correctly',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write the HTML for a two-tab interface. Create a div with role="tablist" and aria-label="Content options". Inside, add two buttons with role="tab": the first with id="tab-code", aria-controls="panel-code", aria-selected="true", and text "Code"; the second with id="tab-preview", aria-controls="panel-preview", aria-selected="false", tabindex="-1", and text "Preview". Below the tablist, add two divs with role="tabpanel": the first with id="panel-code" and aria-labelledby="tab-code"; the second with id="panel-preview", aria-labelledby="tab-preview", and the hidden attribute.',
        starterCode: `<!-- Two-tab interface: Code and Preview -->
<!-- div role="tablist" aria-label="Content options" -->
<!--   button role="tab" - Code tab (selected, no tabindex) -->
<!--   button role="tab" - Preview tab (not selected, tabindex="-1") -->
<!-- div role="tabpanel" - Code panel -->
<!-- div role="tabpanel" - Preview panel (hidden) -->
`,
        solution: `<div role="tablist" aria-label="Content options">
  <button role="tab" id="tab-code" aria-controls="panel-code" aria-selected="true">Code</button>
  <button role="tab" id="tab-preview" aria-controls="panel-preview" aria-selected="false" tabindex="-1">Preview</button>
</div>

<div role="tabpanel" id="panel-code" aria-labelledby="tab-code">
  <pre><code>const greeting = "Hello, world!";</code></pre>
</div>
<div role="tabpanel" id="panel-preview" aria-labelledby="tab-preview" hidden>
  <p>Hello, world!</p>
</div>`,
      },
    },
    {
      id: 'accessible-ui-6',
      title: 'Lesson 6: Status Messages and Live Regions',
      content: `When content changes dynamically — a form submits, a file uploads, an error appears — sighted users see the change immediately. Screen reader users hear nothing unless you use ARIA live regions or proper focus management. This lesson teaches you to close that gap.

THE PROBLEM

Dynamic updates that screen readers miss without live regions:
  - "3 results found" after a search
  - "File uploaded successfully"
  - "1 item added to cart"
  - "Connection lost — retrying..."
  - Validation errors that appear without a page reload

ARIA-LIVE

The aria-live attribute turns any element into a live region. When its text changes, the screen reader announces the new content:

  <div aria-live="polite" id="status">
    <!-- Messages appear here -->
  </div>

  document.getElementById('status').textContent = '3 results found.';

VALUES:
  aria-live="polite"    — announces after the user finishes their current action (most common choice)
  aria-live="assertive" — interrupts immediately (for genuine emergencies — use sparingly)
  off                   — default; no announcements

ROLE="STATUS" AND ROLE="ALERT"

These are shorthand for common patterns:

  <div role="status">...</div>   — equivalent to aria-live="polite" aria-atomic="true"
  <div role="alert">...</div>    — equivalent to aria-live="assertive" aria-atomic="true"

Use role="alert" for error messages that require immediate attention. Use role="status" for confirmations and progress messages.

ARIA-ATOMIC

aria-atomic="true" means the entire region is announced together when any part changes (not just the changed portion). This is almost always what you want for status messages.

THE DISPLAY:NONE PROBLEM

JAWS and NVDA suppress live region announcements from elements that are not in the accessibility tree. If you hide a live region with display:none and then show it and add content, the announcement may be lost.

WRONG (announcement may be dropped):
  <div id="status" aria-live="polite" style="display:none"></div>
  status.style.display = 'block';    // show it
  status.textContent = 'Saved!';     // then set content — JAWS may miss this

RIGHT (element is always in the tree):
  <div id="status" aria-live="polite" class="sr-only"></div>
  status.textContent = 'Saved!';     // just set content — it is always visible to AT

Right order: make the element visible FIRST, then set the text content.

THE VISUALLY HIDDEN ANNOUNCER PATTERN

A common pattern is a persistent, visually hidden element for all announcements:

  <div
    id="announcer"
    aria-live="assertive"
    aria-atomic="true"
    class="sr-only"
  ></div>

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  function announce(message) {
    const el = document.getElementById('announcer');
    el.textContent = '';
    setTimeout(() => { el.textContent = message; }, 50);
  }

The brief timeout and clearing trick forces screen readers to notice the change even when the message is the same as the last one.

FOCUS MANAGEMENT VS LIVE REGIONS

Use FOCUS MANAGEMENT when:
  - A new view loads (move focus to the h1)
  - A dialog opens or closes
  - An error appears next to a form field (move focus to the error or the field)

Use LIVE REGIONS when:
  - Status updates happen in a background area
  - Announcing something without disturbing the user's current focus
  - Toasts and notifications

SPINNER AND LOADING STATES

  <button id="submit-btn" aria-busy="true" disabled>
    <span class="spinner" aria-hidden="true"></span>
    Saving...
  </button>

  <div role="status">Saving your changes, please wait.</div>`,
      quiz: [
        {
          question: 'You have a search box. When results load, you want to announce "5 results found" without moving focus. Which approach is correct?',
          options: [
            'Move focus to the first search result so the screen reader reads it aloud',
            'Set the textContent of a persistent aria-live="polite" element to "5 results found"',
            'Add role="alert" to the search input so the value is re-announced on every change',
            'Show a tooltip with the result count — screen readers read all visible text automatically',
          ],
          answer: 1,
        },
        {
          question: 'You set a live region to display:none, then show it and add content. What may happen in JAWS and NVDA?',
          options: [
            'The announcement is delayed by 500ms',
            'The announcement is repeated twice',
            'The announcement may be dropped because the element was not in the accessibility tree when the content changed',
            'The announcement plays at double the normal speaking rate',
          ],
          answer: 2,
        },
        {
          question: 'What is the difference between aria-live="polite" and aria-live="assertive"?',
          options: [
            'Polite only works in Chrome; assertive works in all browsers',
            'Polite waits until the user is idle before announcing; assertive interrupts the screen reader immediately',
            'Polite announces in a quiet tone; assertive announces at full volume',
            'Polite is for error messages; assertive is for success messages',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a visually hidden ARIA live region for screen reader announcements. Create a div with id="announcer", aria-live="assertive", aria-atomic="true", and class="sr-only". Then write the sr-only CSS class (position:absolute, width:1px, height:1px, overflow:hidden, clip:rect(0,0,0,0), white-space:nowrap, border:0).',
        starterCode: `<!-- Visually hidden ARIA live region -->
<!-- div: id="announcer", aria-live="assertive", aria-atomic="true", class="sr-only" -->


<!-- CSS: .sr-only class that hides visually but keeps in accessibility tree -->
<style>
  /* .sr-only styles here */
</style>
`,
        solution: `<div
  id="announcer"
  aria-live="assertive"
  aria-atomic="true"
  class="sr-only"
></div>

<style>
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
</style>`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = accessibleUiModule;
if (typeof window !== 'undefined') window.accessibleUiModule = accessibleUiModule;
