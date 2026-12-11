'use strict';

const tailwindModule = {
  id: 'tailwind',
  title: 'Tailwind CSS',
  description: 'Tailwind CSS is a utility-first framework where you style elements by composing small, single-purpose classes directly in your HTML. Instead of writing custom CSS rules, you combine classes like flex, p-4, text-lg, and bg-blue-500. This approach eliminates unused CSS, makes styles colocated with markup, and scales well across large projects. This module teaches Tailwind from the ground up: installation, layout, typography, responsive design, dark mode, and production optimization.',
  objectives: [
    'Explain what utility-first CSS means and how it differs from traditional CSS and BEM',
    'Install and configure Tailwind CSS using the CLI or as a PostCSS plugin',
    'Build responsive layouts using Tailwind\'s flexbox, grid, spacing, and sizing utilities',
    'Apply typography, color, border, and shadow utilities to create polished UI components',
    'Use responsive breakpoints (sm, md, lg, xl) to adapt layouts across screen sizes',
    'Implement dark mode using the class strategy and Tailwind\'s dark: variant',
    'Extract reusable component styles with @apply and the components layer',
    'Optimize for production by purging unused classes with the content configuration',
  ],
  goals: [
    'Build a navigation bar that collapses into a mobile menu below the sm breakpoint',
    'Create a card component with a hover shadow and focus-visible outline using only Tailwind classes',
    'Build a responsive two-column form layout that stacks on mobile',
    'Toggle dark mode by adding a dark class to the html element',
    'Create a custom color palette in tailwind.config.js',
    'Use @apply to extract a btn class that can be reused without repeating utilities',
    'Run the Tailwind build CLI and confirm unused classes are removed from the output',
    'Add a focus-visible ring to every interactive element without writing custom CSS',
  ],
  project: {
    name: 'Notes App UI',
    description: 'Build the front end for the Secure Notes App using Tailwind CSS: a login form, a notes list, and a create/edit note form — all responsive, keyboard accessible, and dark-mode ready.',
  },
  lessons: [
    {
      id: 'tailwind-1',
      title: 'Lesson 1: Utility-First CSS',
      content: `Traditional CSS separates concerns: HTML for structure, CSS for style. You write classes like .card in CSS and style them centrally. Tailwind takes the opposite approach — style everything inline using utility classes, keeping styles and structure together.

WHAT IS UTILITY-FIRST?
  <!-- Traditional CSS approach -->
  <div class="card">...</div>

  /* Then in your CSS file: */
  .card {
    padding: 1rem;
    border-radius: 0.5rem;
    background: white;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }

  <!-- Tailwind utility approach -->
  <div class="p-4 rounded-lg bg-white shadow-md">...</div>

THE ARGUMENT FOR UTILITY-FIRST
  Naming is hard. With .card, what does changing the padding break? With utilities, the styles are right there.
  Unused CSS: traditional stylesheets grow forever; Tailwind only ships classes you actually use.
  Consistency: Tailwind's scale (p-4 = 1rem, p-8 = 2rem) enforces consistent spacing.
  Co-location: styles live with the markup they style — no context switching.

COMMON CONCERNS (AND ANSWERS)
  "The HTML looks messy."
    — True, but only until you extract components. See @apply and component files.

  "What about separation of concerns?"
    — Utility classes ARE the concern. They describe presentation, not behavior.
    — Component frameworks (React, Vue) already colocate HTML and logic anyway.

  "How do I reuse styles?"
    — Extract a component: a React/Vue/HTML partial with the utility classes on it.
    — Or use @apply in a CSS file: .btn { @apply px-4 py-2 rounded bg-blue-600 text-white; }

TAILWIND VS OTHER APPROACHES
  Bootstrap:   pre-built components, opinionated look, hard to customize
  BEM CSS:     structured naming, but CSS still grows; naming is still hard
  CSS Modules: scoped CSS files per component; popular in React
  Tailwind:    pure utilities; works with any framework or no framework

THE JIT ENGINE
Modern Tailwind uses a JIT (just-in-time) compiler. It scans your HTML/JS files, generates only the classes that appear, and builds in milliseconds. No purging step needed in development — the output is already minimal.`,
      quiz: [
        {
          question: 'Which of these is the main advantage of Tailwind\'s JIT engine over the previous PurgeCSS approach?',
          options: [
            'JIT generates components automatically; PurgeCSS only removed unused ones',
            'JIT builds only the classes that appear in your files, so both development and production builds are small without a separate purge step',
            'JIT supports CSS variables; the old PurgeCSS approach did not',
            'JIT is faster at runtime because it uses a service worker to cache styles',
          ],
          answer: 1,
        },
        {
          question: 'You want to give a div 2rem of padding on all sides. In Tailwind\'s default spacing scale (1 unit = 0.25rem), which class is correct?',
          options: ['p-2', 'p-4', 'p-8', 'p-16'],
          answer: 2,
        },
        {
          question: 'What is the main practical reason to use @apply?',
          options: [
            'It makes the HTML more accessible by removing presentational classes',
            'It extracts a group of utility classes into a reusable CSS class so you do not have to repeat the same long string of utilities in multiple places',
            'It enables Tailwind to generate utility classes dynamically at runtime',
            'It is required to use Tailwind with CSS custom properties (variables)',
          ],
          answer: 1,
        },
        {
          question: 'A colleague says "Tailwind violates separation of concerns." What is the strongest counter-argument?',
          options: [
            'Separation of concerns means separating files, and Tailwind utilities live in HTML files just like traditional attributes',
            'Utility classes describe only presentation, not behavior or structure — the concern being separated is already a presentational one; and component-based frameworks already colocate HTML, JS, and styles anyway',
            'Tailwind supports CSS modules which enforce file-level separation automatically',
            'Modern browsers do not need separation of concerns because they parse HTML and CSS simultaneously',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 1,
        projectStepLabel: 'Compare traditional CSS vs Tailwind',
        prompt: 'Create two versions of a simple card: one using a traditional .card CSS class in a <style> block, and one using only Tailwind utility classes. The card should have: padding of 1rem, a rounded corner, a white background, and a soft box shadow. Place both cards on the same HTML page and visually compare them.',
        starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Card Comparison</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    /* Traditional CSS version */
    .card-traditional {
      /* add styles here */
    }
  </style>
</head>
<body class="p-8 bg-gray-100">
  <!-- Traditional CSS card -->
  <div class="card-traditional">
    <h2>Traditional CSS</h2>
    <p>Styled with a .card-traditional class in a style block.</p>
  </div>

  <!-- Tailwind utility card -->
  <!-- Add Tailwind classes here: p-4 rounded-lg bg-white shadow-md -->
  <div>
    <h2>Tailwind Utilities</h2>
    <p>Styled with Tailwind utility classes.</p>
  </div>
</body>
</html>`,
        solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Card Comparison</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    .card-traditional {
      padding: 1rem;
      border-radius: 0.5rem;
      background-color: white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      margin-bottom: 1rem;
    }
  </style>
</head>
<body class="p-8 bg-gray-100 space-y-4">
  <div class="card-traditional">
    <h2 class="font-bold text-lg">Traditional CSS</h2>
    <p>Styled with a .card-traditional class in a style block.</p>
  </div>

  <div class="p-4 rounded-lg bg-white shadow-md">
    <h2 class="font-bold text-lg">Tailwind Utilities</h2>
    <p>Styled with Tailwind utility classes.</p>
  </div>
</body>
</html>`,
      },
    },
    {
      id: 'tailwind-2',
      title: 'Lesson 2: Installation and Configuration',
      content: `Tailwind can be used via CDN for prototyping, but for real projects you install it as a build tool so the output is minimal and you get the full configuration API.

CDN (PROTOTYPING ONLY)
  <script src="https://cdn.tailwindcss.com"></script>
  Ships all classes — large, not for production.

INSTALLING WITH THE TAILWIND CLI
  npm install -D tailwindcss
  npx tailwindcss init           # creates tailwind.config.js

  # Input CSS (src/input.css):
  @tailwind base;
  @tailwind components;
  @tailwind utilities;

  # Build command:
  npx tailwindcss -i src/input.css -o dist/output.css --watch

INSTALLING WITH POSTCSS (VITE, WEBPACK, PARCEL)
  npm install -D tailwindcss postcss autoprefixer
  npx tailwindcss init -p        # creates tailwind.config.js AND postcss.config.js

TAILWIND.CONFIG.JS — THE KEY FILE
  /** @type {import('tailwindcss').Config} */
  module.exports = {
    content: [
      './src/**/*.{html,js,ts,jsx,tsx}',  // scan these files for class names
    ],
    theme: {
      extend: {
        colors: {
          brand: {
            50:  '#eff6ff',
            500: '#3b82f6',
            900: '#1e3a5f',
          },
        },
        fontFamily: {
          sans: ['Inter', 'sans-serif'],
        },
        spacing: {
          '18': '4.5rem',
          '72': '18rem',
        },
      },
    },
    plugins: [],
  };

CONTENT CONFIGURATION
Tailwind scans the files listed in content to find class names. It then generates CSS for ONLY those classes. If you add a file type or directory and forget to add it to content, those classes won't appear in production.

  content: ['./src/**/*.{html,js,jsx,ts,tsx,vue,svelte}']

DARK MODE CONFIGURATION
  module.exports = {
    darkMode: 'class',  // toggle dark mode by adding class="dark" to <html>
    // or 'media' to follow the OS setting
  };

PLUGINS
  npm install @tailwindcss/forms @tailwindcss/typography

  plugins: [
    require('@tailwindcss/forms'),       // styled form inputs
    require('@tailwindcss/typography'),  // .prose class for rich text
  ]

POSTCSS.CONFIG.JS (when using the PostCSS path)
  module.exports = {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  };`,
      quiz: [
        {
          question: 'You add new Tailwind classes to a template file but they do not appear in the production build. What is the most likely cause?',
          options: [
            'The classes you used are not in Tailwind\'s default palette',
            'The file is not listed in the content array in tailwind.config.js, so Tailwind never scanned it for class names',
            'You need to run npx tailwindcss purge before building for production',
            'Tailwind only scans files with a .html extension by default',
          ],
          answer: 1,
        },
        {
          question: 'What does the extend key in tailwind.config.js do?',
          options: [
            'It replaces Tailwind\'s default theme entirely with your own values',
            'It adds to Tailwind\'s default theme without removing the existing values — your additions merge with the defaults',
            'It enables experimental features that are not yet stable',
            'It tells Tailwind to extend the content scan to include node_modules',
          ],
          answer: 1,
        },
        {
          question: 'You set darkMode: "class" in the config. How do you activate dark mode?',
          options: [
            'Add data-theme="dark" to the body element',
            'Add a dark class to the html element',
            'Set prefers-color-scheme: dark in a CSS media query',
            'Call Tailwind.setDarkMode(true) from JavaScript',
          ],
          answer: 1,
        },
        {
          question: 'What is the difference between using the CDN version and installing Tailwind as a build tool?',
          options: [
            'The CDN version does not support responsive or hover variants',
            'The CDN version ships all possible Tailwind classes (~10 MB unminified); the build tool generates only the classes you use (~5-20 KB in production)',
            'The build tool version requires you to eject the configuration before making changes',
            'CDN Tailwind supports dark mode; the build tool version does not by default',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 2,
        projectStepLabel: 'Set up a Tailwind project',
        prompt: 'Create a new project folder with npm init -y. Install tailwindcss. Run npx tailwindcss init to create tailwind.config.js. Set the content to scan all .html files in the project root. Create src/input.css with the three @tailwind directives. Add a build script to package.json that runs the Tailwind CLI. Build a minimal index.html with one element styled with Tailwind utilities and confirm the class appears in the built CSS.',
        starterCode: `# Project setup commands:
# 1. npm init -y
# 2. npm install -D tailwindcss
# 3. npx tailwindcss init

# tailwind.config.js — fill in the content array:
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [],  // add pattern here
  theme: { extend: {} },
  plugins: [],
};

# src/input.css — add the three directives:

# index.html — create a div with p-4 bg-blue-500 text-white rounded:

# package.json build script:
# "build:css": "..."`,
        solution: `# Commands:
# npm init -y && npm install -D tailwindcss && npx tailwindcss init

# tailwind.config.js:
module.exports = {
  content: ['./*.html'],
  theme: { extend: {} },
  plugins: [],
};

# src/input.css:
@tailwind base;
@tailwind components;
@tailwind utilities;

# index.html:
# <link rel="stylesheet" href="dist/output.css" />
# <div class="p-4 bg-blue-500 text-white rounded">Hello Tailwind</div>

# package.json:
# "build:css": "tailwindcss -i src/input.css -o dist/output.css"
# "dev:css": "tailwindcss -i src/input.css -o dist/output.css --watch"`,
      },
    },
    {
      id: 'tailwind-3',
      title: 'Lesson 3: Layout — Flexbox, Grid, Spacing, Sizing',
      content: `Tailwind exposes every CSS layout property as a utility class. Once you know the naming patterns, you can build any layout without touching a CSS file.

FLEXBOX
  flex            — display: flex
  inline-flex     — display: inline-flex
  flex-row        — flex-direction: row (default)
  flex-col        — flex-direction: column
  flex-wrap       — flex-wrap: wrap
  flex-nowrap     — flex-wrap: nowrap
  items-start     — align-items: flex-start
  items-center    — align-items: center
  items-end       — align-items: flex-end
  justify-start   — justify-content: flex-start
  justify-center  — justify-content: center
  justify-end     — justify-content: flex-end
  justify-between — justify-content: space-between
  gap-4           — gap: 1rem
  flex-1          — flex: 1 1 0% (take all available space)
  flex-none       — flex: none (do not grow or shrink)
  shrink-0        — flex-shrink: 0 (do not shrink)

GRID
  grid            — display: grid
  grid-cols-3     — grid-template-columns: repeat(3, minmax(0, 1fr))
  grid-cols-12    — 12-column grid
  col-span-2      — grid-column: span 2 / span 2
  col-span-full   — span all columns
  gap-6           — gap: 1.5rem between cells
  grid-flow-col   — grid-auto-flow: column

SPACING — PADDING AND MARGIN
  Tailwind uses a numeric scale where 1 unit = 0.25rem (4px at 16px root font size).
  p-4   → padding: 1rem      (all sides)
  px-4  → padding-left + padding-right: 1rem
  py-2  → padding-top + padding-bottom: 0.5rem
  pt-6  → padding-top: 1.5rem
  m-4   → margin: 1rem
  mx-auto → margin-left + margin-right: auto (center a block)
  -mt-2 → margin-top: -0.5rem (negative margin)
  space-x-4 → adds margin-left: 1rem to all children except the first (gap alternative)

SIZING
  w-full   → width: 100%
  w-screen → width: 100vw
  w-64     → width: 16rem (64 × 0.25rem)
  w-1/2    → width: 50%
  w-auto   → width: auto
  max-w-sm    → max-width: 24rem
  max-w-xl    → max-width: 36rem
  max-w-screen-lg → max-width: 1024px
  h-screen → height: 100vh
  min-h-screen → min-height: 100vh
  h-auto   → height: auto

DISPLAY AND POSITIONING
  block        — display: block
  inline-block — display: inline-block
  hidden       — display: none
  relative     — position: relative
  absolute     — position: absolute
  fixed        — position: fixed
  sticky       — position: sticky
  top-0, right-0, bottom-0, left-0 — inset positioning
  inset-0      — top+right+bottom+left: 0 (overlay full parent)
  z-10, z-50   — z-index

CONTAINER
  container + mx-auto — a centered content wrapper that respects breakpoints:
  <div class="container mx-auto px-4"> ... </div>`,
      quiz: [
        {
          question: 'You want a flex container where children are arranged in a column, centered horizontally, with a gap of 1rem between them. Which classes are correct?',
          options: [
            'flex flex-row items-center gap-4',
            'flex flex-col items-center gap-4',
            'flex flex-col justify-center gap-4',
            'flex-col items-center space-y-4',
          ],
          answer: 1,
        },
        {
          question: 'What does mx-auto do to a block-level element?',
          options: [
            'It sets max-width: auto, allowing the element to grow to any size',
            'It sets left and right margins to auto, centering the element horizontally within its parent',
            'It enables CSS Grid auto-placement on the element',
            'It applies the maximum width from the tailwind.config.js container settings',
          ],
          answer: 1,
        },
        {
          question: 'You need a 3-column responsive grid with 1.5rem gaps. Which classes do you put on the container?',
          options: [
            'grid grid-3 gap-6',
            'grid grid-cols-3 gap-6',
            'flex flex-wrap cols-3 gap-6',
            'display-grid columns-3 gap-6',
          ],
          answer: 1,
        },
        {
          question: 'What does shrink-0 do in a flex container?',
          options: [
            'It sets the element\'s flex-grow to 0, preventing it from expanding',
            'It sets the element\'s flex-shrink to 0, preventing it from shrinking below its natural size even when the container is too small',
            'It collapses the element to zero width when the viewport is small',
            'It removes the element from the flex flow entirely',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 3,
        projectStepLabel: 'Build the Notes App layout',
        prompt: 'Build the shell layout for the Notes App: a fixed header with the app name on the left and a user menu on the right, a sidebar on the left for the notes list, and a main content area that takes the remaining width. Use Tailwind flexbox and grid utilities. Make the sidebar take a fixed width (w-64) and the main area take the remaining space (flex-1).',
        starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <link rel="stylesheet" href="dist/output.css" />
</head>
<body class="h-screen flex flex-col bg-gray-50">

  <!-- Header: app name left, user menu right -->
  <header class="">
    <span>Notes App</span>
    <button>Account</button>
  </header>

  <!-- Body: sidebar + main -->
  <div class="">
    <!-- Sidebar: fixed width, full height, scrollable -->
    <aside class="">
      <h2>My Notes</h2>
    </aside>

    <!-- Main content area: takes remaining width -->
    <main class="">
      <h1>Select a note</h1>
    </main>
  </div>

</body>
</html>`,
        solution: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <link rel="stylesheet" href="dist/output.css" />
</head>
<body class="h-screen flex flex-col bg-gray-50">

  <header class="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200 shrink-0">
    <span class="font-bold text-xl">Notes App</span>
    <button class="text-sm text-gray-600 hover:text-gray-900">Account</button>
  </header>

  <div class="flex flex-1 overflow-hidden">
    <aside class="w-64 shrink-0 bg-white border-r border-gray-200 overflow-y-auto p-4">
      <h2 class="font-semibold text-gray-700 mb-3">My Notes</h2>
    </aside>

    <main class="flex-1 overflow-y-auto p-8" id="main-content" tabindex="-1">
      <h1 class="text-2xl font-bold text-gray-800">Select a note</h1>
    </main>
  </div>

</body>
</html>`,
      },
    },
    {
      id: 'tailwind-4',
      title: 'Lesson 4: Typography, Color, and Visual Style',
      content: `Tailwind ships a comprehensive design system for text, color, borders, shadows, and opacity. These utilities let you build polished UIs without ever opening a CSS file.

TYPOGRAPHY
  text-sm       — font-size: 0.875rem
  text-base     — font-size: 1rem (default)
  text-lg       — font-size: 1.125rem
  text-xl       — font-size: 1.25rem
  text-2xl ... text-9xl — larger sizes
  font-thin     — font-weight: 100
  font-normal   — font-weight: 400
  font-medium   — font-weight: 500
  font-semibold — font-weight: 600
  font-bold     — font-weight: 700
  italic        — font-style: italic
  not-italic    — font-style: normal
  leading-none  — line-height: 1
  leading-tight — line-height: 1.25
  leading-normal — line-height: 1.5
  leading-relaxed — line-height: 1.625
  tracking-tight — letter-spacing: -0.025em
  tracking-wide  — letter-spacing: 0.025em
  text-left / text-center / text-right / text-justify
  uppercase / lowercase / capitalize / normal-case
  truncate      — text-overflow: ellipsis + overflow: hidden + white-space: nowrap
  line-clamp-3  — clamp to 3 lines with ellipsis (@tailwindcss/line-clamp or native CSS)

COLORS
Tailwind's default palette has 22 color families (slate, gray, red, orange, yellow, green, blue, indigo, purple, pink, etc.), each with 11 shades (50, 100, 200...900, 950).

  text-gray-700   — gray text
  text-blue-600   — blue text
  bg-white        — white background
  bg-gray-50      — very light gray background
  bg-indigo-600   — indigo background
  border-gray-200 — light gray border
  ring-blue-500   — focus ring color

BORDERS AND ROUNDED CORNERS
  border           — border-width: 1px
  border-2         — border-width: 2px
  border-t         — border-top only
  border-gray-300  — border color
  rounded          — border-radius: 0.25rem
  rounded-md       — border-radius: 0.375rem
  rounded-lg       — border-radius: 0.5rem
  rounded-xl       — border-radius: 0.75rem
  rounded-full     — border-radius: 9999px (circles, pills)
  divide-y         — border-top on all children except first (table-like)

SHADOWS
  shadow-sm   — subtle shadow
  shadow      — default shadow
  shadow-md   — medium shadow
  shadow-lg   — large shadow
  shadow-xl   — extra large
  shadow-none — remove shadow
  shadow-inner — inset shadow

OPACITY AND BACKGROUND
  opacity-50     — opacity: 0.5
  bg-blue-500/50 — background color with 50% opacity (slash modifier)
  text-black/75  — text color with 75% opacity

RING — FOCUS INDICATORS
Rings are essential for keyboard accessibility. They appear as an outline around focused elements.
  ring             — 3px ring (default color transparent → use ring-blue-500)
  ring-2           — 2px ring
  ring-blue-500    — blue ring color
  ring-offset-2   — gap between element and ring
  focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 — standard accessible focus style

ALWAYS add visible focus styles to interactive elements. Tailwind includes focus:ring utilities specifically for this purpose.`,
      quiz: [
        {
          question: 'Which Tailwind class produces a 2px blue focus ring with a 2px offset?',
          options: [
            'outline-2 outline-blue-500',
            'focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
            'focus:border-2 focus:border-blue-500',
            'ring ring-2 ring-blue-500 ring-offset-2',
          ],
          answer: 1,
        },
        {
          question: 'What does the class bg-indigo-600/80 do?',
          options: [
            'It applies an indigo background at 80% brightness',
            'It applies the indigo-600 background color at 80% opacity using the slash notation',
            'It applies a gradient from indigo-600 to 80% gray',
            'It is invalid — opacity modifiers only work with text, not background colors',
          ],
          answer: 1,
        },
        {
          question: 'You have a paragraph that must not wrap and should show ellipsis if it overflows. Which class does this in one utility?',
          options: ['overflow-hidden', 'whitespace-nowrap', 'text-ellipsis', 'truncate'],
          answer: 3,
        },
        {
          question: 'What does the divide-y utility add to a container\'s direct children?',
          options: [
            'It adds vertical padding between all children',
            'It adds a top border to all children except the first, creating a dividing line between rows',
            'It splits the container into two equal vertical halves',
            'It applies grid-row: divide styling to create subgrid rows',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 4,
        projectStepLabel: 'Style the note card and form',
        prompt: 'Create a note card component: a white div with a shadow-sm, rounded-lg, padding, and a hover:shadow-md transition. Inside: a truncated title in font-semibold, a 2-line body preview using text-gray-500 and text-sm, and a timestamp in text-xs text-gray-400. Add focus-visible:ring-2 focus-visible:ring-blue-500 to make the card keyboard-accessible (add tabindex="0" to the div).',
        starterCode: `<div
  class=""
  tabindex="0"
  role="button"
  aria-label="Open note: Meeting notes"
>
  <!-- Title: truncated, semibold -->
  <h3 class="">Meeting notes from Monday</h3>

  <!-- Body preview: 2 lines, gray, small -->
  <p class="">We discussed the Q4 roadmap and agreed on three priorities...</p>

  <!-- Timestamp: extra small, lighter gray -->
  <time class="">2 hours ago</time>
</div>`,
        solution: `<div
  class="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer
         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
  tabindex="0"
  role="button"
  aria-label="Open note: Meeting notes"
>
  <h3 class="font-semibold text-gray-800 truncate">Meeting notes from Monday</h3>
  <p class="text-sm text-gray-500 mt-1 line-clamp-2">
    We discussed the Q4 roadmap and agreed on three priorities...
  </p>
  <time class="text-xs text-gray-400 mt-2 block">2 hours ago</time>
</div>`,
      },
    },
    {
      id: 'tailwind-5',
      title: 'Lesson 5: Responsive Design',
      content: `Tailwind is mobile-first. Every utility applies at all screen sizes by default. Responsive prefixes (sm:, md:, lg:, xl:, 2xl:) apply a utility only when the viewport is at least that wide.

DEFAULT BREAKPOINTS
  sm   640px and up
  md   768px and up
  lg   1024px and up
  xl   1280px and up
  2xl  1536px and up

MOBILE-FIRST PATTERN
  <div class="text-sm md:text-base lg:text-lg">
  → Small text on mobile, base on tablet, large on desktop.

  <div class="flex-col md:flex-row">
  → Stack vertically on mobile, row on tablet and up.

  <div class="hidden md:block">
  → Hidden on mobile, visible on tablet and up.

  <div class="block md:hidden">
  → Visible on mobile, hidden on tablet and up. (hamburger menus, etc.)

COMMON RESPONSIVE PATTERNS
  Stacked → side-by-side:
  <div class="flex flex-col md:flex-row gap-4">

  Single column → multi-column grid:
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

  Full-width → contained:
  <div class="w-full md:max-w-2xl md:mx-auto">

  Navigation collapse (hamburger pattern):
  <nav class="hidden md:flex gap-6">...</nav>
  <button class="block md:hidden">Menu</button>

CONTAINER BREAKPOINTS
  The container class adds responsive max-widths:
  sm: 640px, md: 768px, lg: 1024px, xl: 1280px.
  Always pair with mx-auto px-4:

  <div class="container mx-auto px-4"> ... </div>

CUSTOMIZING BREAKPOINTS
  In tailwind.config.js:
  theme: {
    screens: {
      'xs': '480px',   // new breakpoint
      'sm': '640px',
      // rest remain from defaults
    },
  }

TESTING RESPONSIVE LAYOUTS
  Open the browser DevTools and toggle the device toolbar.
  Resize the viewport across all breakpoints and confirm each change happens at the right size.
  For screen reader users: also test at high zoom levels (200%, 400%) — text reflow at zoom is as important as responsive breakpoints.`,
      quiz: [
        {
          question: 'You have grid-cols-1 md:grid-cols-2 lg:grid-cols-3 on a container. How many columns appear on a 900px viewport?',
          options: ['1 (mobile default)', '2 (md breakpoint, 768px+)', '3 (lg breakpoint, 1024px+)', 'The number depends on the number of children, not the breakpoint'],
          answer: 1,
        },
        {
          question: 'You want to show a hamburger menu icon only on mobile and hide it on md and above. Which classes are correct?',
          options: [
            'hidden sm:block',
            'block md:hidden',
            'visible md:invisible',
            'md:display-none',
          ],
          answer: 1,
        },
        {
          question: 'What does the class flex-col md:flex-row mean for a flex container?',
          options: [
            'Children are always arranged in a row, except on medium screens where they stack',
            'Children stack in a column on screens narrower than 768px and arrange in a row on screens 768px and wider',
            'The flex direction alternates between column and row at each md breakpoint crossing',
            'It applies flex-direction: column in dark mode and row in light mode',
          ],
          answer: 1,
        },
        {
          question: 'Why is Tailwind described as "mobile-first"?',
          options: [
            'You must write mobile styles before desktop styles or the build will fail',
            'Utility classes without a prefix apply to all screen sizes; prefixed classes (md:, lg:) only override when the viewport is at least that wide — so the base style targets mobile',
            'Tailwind uses a mobile browser user-agent to determine which styles to generate',
            'It refers to the fact that Tailwind ships a separate mobile-optimized CSS bundle',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 5,
        projectStepLabel: 'Make the Notes App layout responsive',
        prompt: 'Update the Notes App layout from Lesson 3 to be responsive: on mobile (< md), hide the sidebar and show only the main content area, with a "Show notes list" button at the top. On md and above, show the sidebar and main content side by side. Use grid-cols-1 md:grid-cols-[16rem_1fr] or the flex approach with hidden md:block on the sidebar.',
        starterCode: `<!-- Responsive Notes App layout -->
<body class="h-screen flex flex-col bg-gray-50">

  <header class="flex items-center justify-between px-6 py-3 bg-white border-b shrink-0">
    <span class="font-bold text-xl">Notes App</span>
    <!-- Show this button only on mobile -->
    <button class="">Show Notes</button>
    <button class="text-sm text-gray-600">Account</button>
  </header>

  <div class="">
    <!-- Sidebar: hidden on mobile, visible md+ -->
    <aside class="">
      <h2>My Notes</h2>
    </aside>

    <main class="">
      <h1>Select a note</h1>
    </main>
  </div>

</body>`,
        solution: `<body class="h-screen flex flex-col bg-gray-50">

  <header class="flex items-center justify-between px-6 py-3 bg-white border-b border-gray-200 shrink-0">
    <span class="font-bold text-xl">Notes App</span>
    <button class="block md:hidden text-sm text-indigo-600">Show Notes</button>
    <button class="text-sm text-gray-600">Account</button>
  </header>

  <div class="flex flex-1 overflow-hidden">
    <aside class="hidden md:block w-64 shrink-0 bg-white border-r border-gray-200 overflow-y-auto p-4">
      <h2 class="font-semibold text-gray-700 mb-3">My Notes</h2>
    </aside>

    <main class="flex-1 overflow-y-auto p-8" id="main-content" tabindex="-1">
      <h1 class="text-2xl font-bold text-gray-800">Select a note</h1>
    </main>
  </div>

</body>`,
      },
    },
    {
      id: 'tailwind-6',
      title: 'Lesson 6: Dark Mode',
      content: `Tailwind's dark mode support lets you apply different styles when the user has requested a dark color scheme, either via their OS setting or a toggle button on the page.

TWO DARK MODE STRATEGIES
  'media' — follows the OS prefers-color-scheme media query automatically
  'class' — dark mode activates when a dark class is on a parent element (usually <html>)

CONFIGURE IN TAILWIND.CONFIG.JS
  module.exports = {
    darkMode: 'class',  // or 'media'
    // ...
  };

USING THE DARK: VARIANT
  <body class="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
  <div class="bg-white dark:bg-gray-800 shadow dark:shadow-gray-900">
  <button class="text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">

TOGGLING DARK MODE WITH JAVASCRIPT
  // Toggle the dark class on <html>
  document.documentElement.classList.toggle('dark');

  // Check current mode
  const isDark = document.documentElement.classList.contains('dark');

  // Persist preference
  localStorage.setItem('theme', isDark ? 'dark' : 'light');

  // Restore preference on page load (put this in a <script> in <head> before body renders)
  if (localStorage.theme === 'dark' ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  }

ACCESSIBLE DARK MODE TOGGLE BUTTON
  <button
    id="theme-toggle"
    aria-label="Toggle dark mode"
    aria-pressed="false"
    class="p-2 rounded-md text-gray-600 dark:text-gray-300
           hover:bg-gray-100 dark:hover:bg-gray-700
           focus-visible:ring-2 focus-visible:ring-blue-500"
  >
    <span class="dark:hidden">🌙 Dark</span>
    <span class="hidden dark:inline">☀️ Light</span>
  </button>

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    document.getElementById('theme-toggle').setAttribute('aria-pressed', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

DESIGN TIPS FOR DARK MODE
  - Use gray-900/gray-800 for page backgrounds (not pure black)
  - Use gray-700/gray-600 for card backgrounds (lighter than page)
  - Use gray-100/gray-200 for text on dark backgrounds (not pure white)
  - Reduce shadow intensity in dark mode — dark:shadow-black
  - Test with a screen reader to confirm the toggle's aria-pressed state changes`,
      quiz: [
        {
          question: 'You set darkMode: "class". You add dark:bg-gray-900 to the body element. When does the dark background apply?',
          options: [
            'When the user\'s OS is set to dark mode',
            'When a parent element (typically <html>) has the class "dark"',
            'When the user clicks any button with an aria-pressed="true" attribute',
            'When prefers-color-scheme: dark is detected in a CSS media query',
          ],
          answer: 1,
        },
        {
          question: 'What should you persist in localStorage when implementing a dark mode toggle?',
          options: [
            'The entire Tailwind configuration so it can be reloaded',
            'The user\'s theme preference ("dark" or "light") so it is restored on the next page load',
            'The list of dark: variant classes applied to avoid recomputing them',
            'The user\'s OS prefers-color-scheme setting at the time they toggled',
          ],
          answer: 1,
        },
        {
          question: 'You have a toggle button for dark mode. What ARIA attribute should update when the user clicks it?',
          options: [
            'aria-label (update it to describe the new state)',
            'aria-pressed (true when dark mode is on, false when off)',
            'aria-expanded (true when the dark class is on the html element)',
            'aria-checked (Tailwind toggles are checkboxes semantically)',
          ],
          answer: 1,
        },
        {
          question: 'Why is it recommended to put the dark mode restoration script in <head> before the body?',
          options: [
            'Scripts in <head> run with higher CPU priority',
            'Running it before the body renders prevents a flash of the wrong color scheme (FOCS) where the page briefly shows the wrong theme',
            'Scripts in <head> can access localStorage; scripts at the bottom of body cannot',
            'Tailwind requires the dark class to be set before it compiles the CSS',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 6,
        projectStepLabel: 'Add dark mode to the Notes App',
        prompt: 'Add dark mode support to the Notes App layout. Use darkMode: "class" in tailwind.config.js. Add dark: variants to: the body background, header background, sidebar background, card backgrounds, and primary text colors. Create an accessible toggle button in the header that adds/removes the dark class on <html>, updates aria-pressed, and persists the preference in localStorage. Restore the preference on page load.',
        starterCode: `<!-- tailwind.config.js: add darkMode: 'class' -->

<!-- In the <head>, restore saved preference: -->
<script>
  // Add code to restore dark mode preference before body renders
</script>

<!-- Header toggle button -->
<button
  id="theme-toggle"
  aria-label=""
  aria-pressed=""
  class=""
>
  <span class="">Dark</span>
  <span class="">Light</span>
</button>

<!-- JavaScript toggle handler -->
<script>
  document.getElementById('theme-toggle').addEventListener('click', () => {
    // toggle dark class, update aria-pressed, save to localStorage
  });
</script>`,
        solution: `<!-- tailwind.config.js: darkMode: 'class' -->

<script>
  if (localStorage.theme === 'dark' ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  }
</script>

<button
  id="theme-toggle"
  aria-label="Toggle dark mode"
  aria-pressed="false"
  class="p-2 rounded-md text-gray-600 dark:text-gray-300
         hover:bg-gray-100 dark:hover:bg-gray-700
         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
>
  <span class="dark:hidden">🌙 Dark</span>
  <span class="hidden dark:inline">☀️ Light</span>
</button>

<script>
  const toggle = document.getElementById('theme-toggle');
  toggle.setAttribute('aria-pressed',
    document.documentElement.classList.contains('dark'));

  toggle.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    toggle.setAttribute('aria-pressed', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
</script>`,
      },
    },
    {
      id: 'tailwind-7',
      title: 'Lesson 7: Components, Forms, and Accessibility',
      content: `Building reusable UI components and accessible forms is where Tailwind's conventions pay off. This lesson covers extracting component styles with @apply, styling forms, and enforcing keyboard accessibility.

EXTRACTING COMPONENTS WITH @APPLY
  When the same group of utilities appears repeatedly, extract it:

  /* src/input.css — in the @layer components block */
  @layer components {
    .btn {
      @apply inline-flex items-center px-4 py-2 rounded-md font-medium
             focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
             transition-colors;
    }
    .btn-primary {
      @apply bg-indigo-600 text-white hover:bg-indigo-700
             focus-visible:ring-indigo-500;
    }
    .btn-secondary {
      @apply bg-white text-gray-700 border border-gray-300
             hover:bg-gray-50 focus-visible:ring-indigo-500;
    }
    .input {
      @apply w-full rounded-md border-gray-300 shadow-sm
             focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm;
    }
  }

  Then in HTML:
  <button class="btn btn-primary">Save Note</button>
  <button class="btn btn-secondary">Cancel</button>
  <input class="input" type="text" />

FORMS — WITH @TAILWINDCSS/FORMS PLUGIN
The plugin normalizes form element styles across browsers and makes them easy to style.

  npm install @tailwindcss/forms
  plugins: [require('@tailwindcss/forms')]

  <!-- Styled form field -->
  <div class="space-y-1">
    <label for="title" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
      Note title
    </label>
    <input
      id="title"
      type="text"
      class="block w-full rounded-md border-gray-300
             focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
      aria-describedby="title-hint"
    />
    <p id="title-hint" class="text-xs text-gray-500">Give your note a short, descriptive title.</p>
  </div>

ACCESSIBILITY CHECKLIST FOR TAILWIND UIS
  1. Focus rings: add focus-visible:ring-2 focus-visible:ring-blue-500 to every interactive element
  2. Color contrast: use Tailwind's default palette — gray-700+ on white passes WCAG AA; avoid gray-400 on white for body text
  3. Forms: always pair inputs with <label for="..."> and use aria-describedby for hints and errors
  4. Error states: use ring-red-500 and aria-invalid="true" for invalid inputs; add an aria-live error message
  5. Skip links: add a visually hidden skip link at the top of each page
  6. Motion: respect prefers-reduced-motion — add motion-reduce:transition-none or motion-reduce:animate-none

SKIP LINK PATTERN
  @layer components {
    .skip-link {
      @apply absolute -top-full left-2 z-50
             bg-white px-4 py-2 rounded-b-md border border-gray-300
             focus:top-2 transition-all;
    }
  }

  <a href="#main" class="skip-link">Skip to main content</a>

ERROR STATE PATTERN
  <input
    id="email"
    type="email"
    class="input aria-[invalid]:border-red-500 aria-[invalid]:ring-red-500"
    aria-invalid="true"
    aria-describedby="email-error"
  />
  <p id="email-error" role="alert" class="text-sm text-red-600 mt-1">
    Please enter a valid email address.
  </p>`,
      quiz: [
        {
          question: 'What is the purpose of @layer components in Tailwind?',
          options: [
            'It makes the enclosed classes available globally without being purged by JIT',
            'It ensures that @apply styles are injected between base and utilities in the cascade, preventing specificity conflicts with utility classes used alongside the component',
            'It enables the use of CSS variables inside @apply expressions',
            'It is required to use the @tailwindcss/forms plugin',
          ],
          answer: 1,
        },
        {
          question: 'Which Tailwind utility should you add to every interactive element for keyboard accessibility?',
          options: [
            'outline-none (removes default outlines and you add your own ring)',
            'focus-visible:ring-2 focus-visible:ring-blue-500 (shows a ring only for keyboard navigation, not mouse clicks)',
            'focus:opacity-100 (makes the element fully visible when focused)',
            'tab-index (Tailwind has a utility for this)',
          ],
          answer: 1,
        },
        {
          question: 'You have a form field with an error. Which combination is correct for accessibility?',
          options: [
            'Add a red border and class="text-red-600" to the error message',
            'Set aria-invalid="true" on the input, add aria-describedby pointing to the error element, and use role="alert" on the error message so screen readers announce it',
            'Use a red placeholder text in the input to describe the error',
            'Remove the label and replace it with a red asterisk',
          ],
          answer: 1,
        },
        {
          question: 'What does motion-reduce:transition-none do?',
          options: [
            'It removes all transitions from the element permanently',
            'It disables transitions only when the user has set prefers-reduced-motion: reduce in their OS — respecting the accessibility preference',
            'It prevents the transition from running more than once per page load',
            'It limits transitions to 0.1s duration instead of removing them',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 7,
        projectStepLabel: 'Build the accessible note editor form',
        prompt: 'Create the note editor form for the Notes App. It should have: a Title field (text input, required, with label and aria-describedby hint), a Content field (textarea, rows=10), a Tags field (text input, with a hint "Separate tags with commas"), Save and Cancel buttons using the btn/btn-primary/btn-secondary component classes. Add proper error state handling for the title field (aria-invalid, aria-describedby error message, red ring). Include a skip link.',
        starterCode: `<!-- Note editor form with accessible fields -->
<form id="note-form" novalidate class="space-y-6">

  <!-- Skip link -->

  <!-- Title field with error state -->
  <div class="space-y-1">
    <label for="note-title" class="">Note Title</label>
    <input
      id="note-title"
      type="text"
      class=""
      aria-required="true"
      aria-describedby=""
    />
    <p id="note-title-hint" class="">Keep the title short and descriptive.</p>
    <p id="note-title-error" role="alert" class="" hidden>Title is required.</p>
  </div>

  <!-- Content field -->

  <!-- Tags field -->

  <!-- Action buttons -->
  <div class="flex gap-3">
    <button type="submit" class="">Save Note</button>
    <button type="button" class="">Cancel</button>
  </div>

</form>`,
        solution: `<a href="#note-form" class="skip-link">Skip to form</a>

<form id="note-form" novalidate class="space-y-6 max-w-2xl">
  <div class="space-y-1">
    <label for="note-title" class="block text-sm font-medium text-gray-700 dark:text-gray-300">
      Note Title <span aria-hidden="true" class="text-red-500">*</span>
    </label>
    <input
      id="note-title"
      type="text"
      class="block w-full rounded-md border-gray-300 shadow-sm
             focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
      aria-required="true"
      aria-describedby="note-title-hint note-title-error"
    />
    <p id="note-title-hint" class="text-xs text-gray-500">Keep the title short and descriptive.</p>
    <p id="note-title-error" role="alert" class="text-sm text-red-600" hidden>Title is required.</p>
  </div>

  <div class="space-y-1">
    <label for="note-content" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Content</label>
    <textarea
      id="note-content"
      rows="10"
      class="block w-full rounded-md border-gray-300 shadow-sm
             focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
    ></textarea>
  </div>

  <div class="space-y-1">
    <label for="note-tags" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Tags</label>
    <input
      id="note-tags"
      type="text"
      class="block w-full rounded-md border-gray-300 shadow-sm
             focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
      aria-describedby="note-tags-hint"
    />
    <p id="note-tags-hint" class="text-xs text-gray-500">Separate tags with commas.</p>
  </div>

  <div class="flex gap-3">
    <button type="submit" class="btn btn-primary">Save Note</button>
    <button type="button" class="btn btn-secondary">Cancel</button>
  </div>
</form>`,
      },
    },
    {
      id: 'tailwind-8',
      title: 'Lesson 8: Production Build, Custom Theme, and Plugins',
      content: `When shipping a Tailwind project, you need a minimal CSS bundle, a consistent design system, and potentially third-party plugins. This lesson covers production optimization, theming, and extending Tailwind with plugins.

PRODUCTION CSS SIZE
In development, the CSS includes all utilities (~10KB minified with JIT, up from ~3MB before JIT). In production, the final bundle includes only the classes that appear in your content files — typically 5–20KB.

PRODUCTION BUILD
  # Build and minify
  npx tailwindcss -i src/input.css -o dist/output.css --minify

  # In package.json:
  "build": "tailwindcss -i src/input.css -o dist/output.css --minify",
  "dev":   "tailwindcss -i src/input.css -o dist/output.css --watch"

  # With PostCSS (adds autoprefixer):
  # run through your bundler's build pipeline

CUSTOM THEME — COLORS, FONTS, SPACING
  module.exports = {
    theme: {
      extend: {
        colors: {
          brand: {
            50:  '#f0f4ff',
            100: '#dbe4ff',
            500: '#4c6ef5',
            700: '#3b5bdb',
            900: '#1e3a8a',
          },
          danger: '#dc2626',
        },
        fontFamily: {
          sans:  ['Inter', 'ui-sans-serif', 'system-ui'],
          mono:  ['JetBrains Mono', 'ui-monospace', 'monospace'],
        },
        borderRadius: {
          'xl': '0.75rem',
          '2xl': '1rem',
          '3xl': '1.5rem',
        },
        keyframes: {
          'fade-in': {
            '0%':   { opacity: '0', transform: 'translateY(-4px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          },
        },
        animation: {
          'fade-in': 'fade-in 150ms ease-out',
        },
      },
    },
  };

  Usage:
  <div class="text-brand-500">
  <div class="font-mono">
  <div class="animate-fade-in">

USEFUL OFFICIAL PLUGINS
  @tailwindcss/forms      — normalize form element styles
  @tailwindcss/typography — .prose class for rich HTML content (blog posts, markdown output)
  @tailwindcss/aspect-ratio — aspect-ratio utilities (now mostly native CSS)

  npm install -D @tailwindcss/forms @tailwindcss/typography

  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],

  // Typography usage:
  <article class="prose lg:prose-xl dark:prose-invert">
    <!-- HTML content from markdown, with all headings, links, blockquotes styled -->
  </article>

WRITING A CUSTOM PLUGIN
  const plugin = require('tailwindcss/plugin');

  module.exports = {
    plugins: [
      plugin(({ addComponents, theme }) => {
        addComponents({
          '.card': {
            padding: theme('spacing.4'),
            borderRadius: theme('borderRadius.lg'),
            backgroundColor: 'white',
            boxShadow: theme('boxShadow.md'),
          },
        });
      }),
    ],
  };

CONTENT SAFETY — DYNAMIC CLASS NAMES
Tailwind scans for class names as text strings. Dynamic class names do NOT work:

  // BAD — Tailwind cannot detect this at build time
  const color = isDanger ? 'red' : 'green';
  <div class={\`text-\${color}-600\`}>

  // GOOD — use the full class name in a lookup
  const cls = isDanger ? 'text-red-600' : 'text-green-600';
  <div class={cls}>

  // Or use a safelist in tailwind.config.js:
  safelist: ['text-red-600', 'text-green-600']`,
      quiz: [
        {
          question: 'You have a dynamic class: `bg-${color}-500` where color is a variable. Why does this fail in production?',
          options: [
            'Template literals are not valid in HTML class attributes',
            'Tailwind scans source files as text; it cannot evaluate JavaScript at build time, so the full class string never appears in the scan and the class is purged from the output',
            'Background color utilities require a static hex value, not a Tailwind color name',
            'Dynamic classes work in development but are blocked in production for security reasons',
          ],
          answer: 1,
        },
        {
          question: 'What does the @tailwindcss/typography plugin\'s .prose class provide?',
          options: [
            'Utility classes for controlling font-weight and letter-spacing',
            'A set of carefully tuned typographic styles for rich HTML content — headings, links, blockquotes, lists, code blocks — typically used for rendering markdown',
            'A prose animation that fades in paragraphs as they scroll into view',
            'RTL (right-to-left) typography support for Arabic and Hebrew',
          ],
          answer: 1,
        },
        {
          question: 'You add a custom color brand: { 500: "#4c6ef5" } under theme.extend.colors. How do you use it?',
          options: [
            'You must add it to the safelist first, then use bg-[#4c6ef5]',
            'Use it like any built-in color: bg-brand-500, text-brand-500, border-brand-500',
            'You must register it as a CSS variable before Tailwind can reference it',
            'Custom colors only work inside @apply expressions, not inline class attributes',
          ],
          answer: 1,
        },
        {
          question: 'What flag do you add to the tailwindcss CLI command to produce a minified production build?',
          options: ['--prod', '--optimize', '--minify', '--compress'],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 8,
        projectStepLabel: 'Add a custom theme and build for production',
        prompt: 'Extend tailwind.config.js to add: a brand color family (at minimum 500 and 700 shades), a custom monospace font for code blocks, and a fade-in animation (opacity 0→1, 150ms). Install @tailwindcss/typography and @tailwindcss/forms. Apply .prose to a sample markdown section in your HTML. Run the production build with --minify and check the output file size.',
        starterCode: `// tailwind.config.js — extend the theme
module.exports = {
  darkMode: 'class',
  content: ['./*.html', './src/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        brand: {
          // add your custom shades here
        },
      },
      fontFamily: {
        mono: [/* add font names */],
      },
      keyframes: {
        // define fade-in
      },
      animation: {
        // reference the keyframe
      },
    },
  },
  plugins: [
    // add forms and typography plugins
  ],
};`,
        solution: `// tailwind.config.js
module.exports = {
  darkMode: 'class',
  content: ['./*.html', './src/**/*.{html,js}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          700: '#1d4ed8',
          900: '#1e3a5f',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        'fade-in': {
          '0%':   { opacity: '0', transform: 'translateY(-4px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 150ms ease-out',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};

// Build:
// npx tailwindcss -i src/input.css -o dist/output.css --minify

// Usage in HTML:
// <article class="prose lg:prose-xl dark:prose-invert animate-fade-in">...</article>`,
      },
    },
  ],
};

window.tailwindModule = tailwindModule;
