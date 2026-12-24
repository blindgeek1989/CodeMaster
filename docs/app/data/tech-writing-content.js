'use strict';

const techWritingModule = {
  id: 'tech-writing',
  title: 'Technical Writing for Developers',
  description: 'Technical writing is the ability to explain complex technical concepts clearly and accurately. As a developer, you write documentation, READMEs, API references, architecture decisions, and tutorials. Good writing makes your code more usable, your teams more effective, and your career more visible.',
  objectives: [
    'Distinguish the four documentation modes in the Diataxis framework and choose the right one',
    'Write a clear, complete README that helps new users get started in under five minutes',
    'Document an API endpoint with parameters, examples, error codes, and authentication notes',
    'Write an Architecture Decision Record that captures context, decision, and consequences',
    'Structure a developer tutorial that is reproducible and learner-friendly',
    'Build a docs-as-code workflow using Markdown, a static site generator, and CI',
    'Apply plain-language principles: clarity, accuracy, completeness, and conciseness',
    'Automate doc generation from code using JSDoc and Typedoc',
  ],
  goals: [
    'Write a README that someone could follow to install and run a project without asking you a question',
    'Document a REST endpoint completely enough that a developer never needs to look at the source code',
    'Write an ADR that explains why you chose PostgreSQL over MongoDB for a specific project',
    'Structure a tutorial so the reader has working code at the end of every section',
    'Set up Docusaurus or MkDocs with at least one automated check in CI',
    'Add JSDoc comments to five functions and generate HTML docs from them',
    'Identify the three most common README anti-patterns and fix them in a real project',
    'Write a how-to guide that solves one specific task in under 500 words',
  ],
  lessons: [
    {
      id: 'tech-writing-1',
      title: 'Lesson 1: What Is Technical Writing?',
      content: `Technical writing is the craft of explaining technical subjects clearly and accurately to a specific audience. For developers, this means documentation — the written material that helps other humans understand, install, use, and contribute to software.

DOCUMENTATION IS A PRODUCT

Poor documentation is a product bug. When a user cannot figure out how to use your API, it is not their fault — it is a documentation failure. Great documentation reduces support load, speeds up onboarding, and signals that the project is maintained.

THE DIATAXIS FRAMEWORK

Diataxis (from the Greek for "arrangement") divides documentation into four distinct modes, each serving a different user need:

  Tutorials       — learning-oriented. The user is a beginner; the goal is a successful first experience.
                    "Build your first REST API with Node.js and Express."
                    Key rule: the tutorial must work. Test it. Every step must be reproducible.

  How-to guides   — task-oriented. The user knows what they want to do; they need the steps.
                    "How to add JWT authentication to an existing Express app."
                    Key rule: be specific. No background theory — just the steps.

  Reference       — information-oriented. The user is looking up a specific fact.
                    "POST /users — Request body, response schema, error codes."
                    Key rule: be complete and accurate. Organised for scanning, not reading.

  Explanations    — understanding-oriented. The user wants to understand why.
                    "Why does React re-render components and how can you control it?"
                    Key rule: give context and trade-offs. No step-by-step — this is about understanding.

The mistake most developers make is writing one giant document that tries to be all four at once and ends up being none of them well.

THE AUDIENCE MATTERS

Before writing, ask: who is reading this?
  Beginner users     — no assumed knowledge, explain every term the first time
  Experienced users  — skip basics, link to reference rather than repeat it
  Internal teams     — can assume shared context, focus on the why and the trade-offs
  External developers — treat your docs like a product; first impressions matter

PLAIN LANGUAGE PRINCIPLES

  Clarity       — use the simplest word that is accurate. "Use" not "utilise".
  Accuracy      — test every code example. Broken examples destroy trust.
  Completeness  — include what the reader needs, not everything you know.
  Conciseness   — every sentence earns its place. Remove filler.

DOCS-AS-CODE

Treating documentation like source code:
  — Write in Markdown and store in the same repository as the code
  — Review docs changes in pull requests alongside code changes
  — Run automated checks in CI (broken links, spell check, accessibility of the site)
  — Publish automatically on merge to main`,
      quiz: [
        {
          question: 'According to the Diataxis framework, which documentation mode is task-oriented and assumes the reader already knows what they want to accomplish?',
          options: ['Tutorial', 'How-to guide', 'Reference', 'Explanation'],
          answer: 1,
        },
        {
          question: 'A new developer tries to follow your tutorial and cannot get the code to run. Whose responsibility is this?',
          options: [
            'The developer — they should read more carefully',
            'The tutorial author — tutorials must be reproducible and tested',
            'The operating system — environment differences are unavoidable',
            'The dependencies — library versions change frequently',
          ],
          answer: 1,
        },
        {
          question: 'What does "docs-as-code" mean?',
          options: [
            'Auto-generating all documentation from code comments',
            'Treating documentation like source code: stored in Git, reviewed in PRs, built in CI',
            'Writing documentation only for internal developer use',
            'Using code to validate that the documentation is correct',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript object called documentationPlan for a hypothetical project (e.g., a task management API). The object should have four keys — tutorial, howTo, reference, and explanation — each containing a string that describes one specific document of that type you would write for the project. Keep each string to one sentence.',
        starterCode: `const documentationPlan = {
  tutorial: '',    // A learning-oriented doc for beginners
  howTo: '',       // A task-oriented doc for a specific goal
  reference: '',   // An information-oriented doc for looking things up
  explanation: '', // An understanding-oriented doc explaining a concept
};`,
        solution: `const documentationPlan = {
  tutorial: 'Build your first task with the API: create an account, add a project, and complete a task from scratch.',
  howTo: 'How to filter tasks by due date using the GET /tasks?before= query parameter.',
  reference: 'POST /tasks — request body schema, required fields, response format, and error codes.',
  explanation: 'Why tasks use optimistic locking and what to do when you receive a 409 Conflict response.',
};`,
      },
    },
    {
      id: 'tech-writing-2',
      title: 'Lesson 2: Writing Great READMEs',
      content: `The README is the front door of your project. It is the first thing a developer reads, and in the first thirty seconds they decide whether this project is worth their time.

ESSENTIAL README SECTIONS

A complete README for a software project typically contains:

  1. Title and badges
     The project name, a one-line description, and status badges (build passing, version, license).
     Badges come from services like shields.io — they communicate health at a glance.

  2. Description
     Two to four sentences: what the project does, who it is for, and what makes it notable.
     Do not start with "This is a..." — start with the value: "Task API manages tasks and projects with..."

  3. Quick start / Installation
     The minimum commands needed to get from zero to running.
     Keep it short. Link to a longer setup guide if needed.
     Every command must be tested and work on a clean machine.

  4. Usage examples
     Show the most common use cases with real, runnable code.
     For a CLI: show actual terminal commands and their output.
     For an API: show a complete request and response.

  5. Configuration
     List environment variables, config file format, required secrets.
     A table with Name / Required / Default / Description works well.

  6. Contributing
     Link to CONTRIBUTING.md. Briefly: how to report a bug, how to submit a PR.

  7. License
     State the license clearly. Link to the LICENSE file.

WHAT GOES IN CONTRIBUTING.MD VS README

README: everything a user needs to use the project.
CONTRIBUTING.md: everything a contributor needs to submit code.
  — How to run tests
  — Code style guide and linting setup
  — How to submit a pull request
  — Commit message conventions
  — How to propose a new feature

COMMON README ANTI-PATTERNS

  Wall of text          — no headings, no code blocks, impossible to scan
  Missing quick start   — the reader has to read the whole file to find out how to run it
  Outdated examples     — code that no longer works because no one tested it
  Jargon without context — assumes everyone knows what "RBAC" or "idempotent" means
  No license            — developers cannot legally use the project without it
  Installation but no explanation — tells you what to run but not why

SCREENSHOTS AND GIFS

A screenshot of the app running is worth a thousand words for a visual interface.
For CLIs: an animated GIF showing a command and its output (use asciinema or Terminalizer).
Keep screenshots up to date — an outdated screenshot erodes trust in the whole README.`,
      quiz: [
        {
          question: 'What is the most important thing the Quick Start section of a README must do?',
          options: [
            'List every feature of the project',
            'Give the minimum commands needed to run the project, and they must actually work',
            'Explain the architecture in detail',
            'Include every configuration option',
          ],
          answer: 1,
        },
        {
          question: 'Which of these is a README anti-pattern?',
          options: [
            'Including a screenshot of the app',
            'Starting with the project value proposition',
            'Providing a table of environment variables',
            'Describing features that were removed two versions ago',
          ],
          answer: 3,
        },
        {
          question: 'You want to tell contributors how to run the test suite and submit a pull request. Where should this go?',
          options: ['The main README', 'A separate CONTRIBUTING.md file', 'The package.json description field', 'A GitHub wiki page'],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a README outline as a JavaScript multi-line string called readmeTemplate. Use plain text section headings (like "# Project Name" and "## Quick Start") and placeholder comments for each section. Include exactly these five sections: title/description, installation, usage, configuration (with an env vars table), and license.',
        starterCode: `const readmeTemplate = \`
# Project Name
// one-line description here

## Installation
// prerequisite and install commands here

## Usage
// example request or command here

## Configuration
// env vars table: Name | Required | Default | Description

## License
// license type and link here
\`;`,
        solution: `const readmeTemplate = \`
# Task API
A lightweight REST API for managing projects and tasks, built with Node.js and Express.

## Installation
Requires Node.js 18 or higher.

npm install
cp .env.example .env
npm start

## Usage
Create a new task:

curl -X POST http://localhost:3000/tasks \\
  -H "Authorization: Bearer <token>" \\
  -H "Content-Type: application/json" \\
  -d '{"title": "Write tests", "projectId": "abc123"}'

## Configuration
| Name         | Required | Default    | Description                       |
|--------------|----------|------------|-----------------------------------|
| PORT         | No       | 3000       | Port the server listens on        |
| DATABASE_URL | Yes      | —          | PostgreSQL connection string      |
| JWT_SECRET   | Yes      | —          | Secret used to sign JWT tokens    |
| NODE_ENV     | No       | development| Set to production for live server |

## License
MIT License — see LICENSE for details.
\`;`,
      },
    },
    {
      id: 'tech-writing-3',
      title: 'Lesson 3: API Documentation',
      content: `API documentation is reference documentation for developers who want to integrate with your service. It answers one question: "How do I make this API do what I want?"

WHAT EVERY ENDPOINT NEEDS

For each endpoint, document:

  Method and path         POST /users
  Description             Creates a new user account.
  Authentication          Requires a Bearer token in the Authorization header.
  Request parameters      Path params, query params, request body — name, type, required/optional, description
  Request body example    A real, working JSON example
  Response schema         Fields returned, their types
  Response example        A real JSON response
  Status codes            200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 429 Too Many Requests, 500 Internal Server Error
  Error response schema   { "error": { "code": "EMAIL_TAKEN", "message": "That email is already registered." } }
  Rate limits             If applicable: 100 requests per minute per user

OPENAPI / SWAGGER SPECIFICATION

OpenAPI is a standard YAML or JSON format for describing REST APIs. Tools can read it to:
  — Generate interactive API documentation (Swagger UI, Redoc)
  — Generate client SDKs in any language
  — Validate requests and responses automatically

A minimal OpenAPI path definition:
  /users:
    post:
      summary: Create a user
      requestBody:
        content:
          application/json:
            schema:
              type: object
              required: [email, password]
              properties:
                email:
                  type: string
                  format: email
                password:
                  type: string
                  minLength: 8
      responses:
        '201':
          description: User created

WRITING FROM THE USER'S PERSPECTIVE

The reader of API docs is a developer who does not know your internals. Write as if they just landed on your docs page for the first time.
  — Use real examples, not abstract placeholders
  — Show the actual request and the actual response, not "some JSON"
  — List every status code you actually return, including errors
  — Explain authentication once at the top, then link back to it

VERSIONING DOCS ALONGSIDE CODE

API changes must be reflected in the docs immediately — not "once we get around to it."
  — Keep docs in the same repository as the code
  — Update docs in the same pull request as the code change
  — Use deprecation notices before removing endpoints: "Deprecated: will be removed in v3"
  — Version your API in the URL (/v1/users) or in a header (Accept: application/vnd.myapp.v2+json)

TOOLING

  Swagger UI        — renders OpenAPI specs as interactive documentation
  Redoc             — renders OpenAPI specs with a clean, three-panel layout
  Docusaurus        — static site generator with built-in Markdown and MDX support
  ReadTheDocs       — hosts Sphinx-generated docs automatically from GitHub`,
      quiz: [
        {
          question: 'What is the purpose of the OpenAPI specification?',
          options: [
            'To encrypt API traffic between client and server',
            'To provide a standard machine-readable description of a REST API for tooling and documentation',
            'To define the database schema for an API',
            'To replace HTTP with a more efficient protocol',
          ],
          answer: 1,
        },
        {
          question: 'You change an API endpoint from returning { "name": "Alice" } to { "fullName": "Alice" }. What should you do with the docs?',
          options: [
            'Update the docs in a separate PR after the code ships',
            'Update the docs in the same PR as the code change, with a deprecation notice for the old field',
            'Create a new doc page and leave the old one untouched',
            'Only update the docs when users start complaining',
          ],
          answer: 1,
        },
        {
          question: 'Which of these is the most useful thing to include in an API error response?',
          options: [
            'The server stack trace',
            'A human-readable message AND a machine-readable error code',
            'Only the HTTP status code',
            'The name of the developer who wrote the endpoint',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript object called endpointDoc that documents a hypothetical POST /notes endpoint. Include these keys: method, path, description, authentication, requestBody (an object with fields and their types), responseCodes (an object mapping status code strings to descriptions), and example (an object with request and response keys containing example JSON strings).',
        starterCode: `const endpointDoc = {
  method: '',
  path: '',
  description: '',
  authentication: '',
  requestBody: {
    // field: { type, required, description }
  },
  responseCodes: {
    // '201': 'Note created successfully'
  },
  example: {
    request: '',
    response: '',
  },
};`,
        solution: `const endpointDoc = {
  method: 'POST',
  path: '/notes',
  description: 'Creates a new note for the authenticated user.',
  authentication: 'Bearer token required in the Authorization header.',
  requestBody: {
    title: { type: 'string', required: true, description: 'Title of the note, 1–200 characters.' },
    content: { type: 'string', required: false, description: 'Body text of the note.' },
    tags: { type: 'array of strings', required: false, description: 'Up to 10 tag labels.' },
  },
  responseCodes: {
    '201': 'Note created successfully. Returns the created note object.',
    '400': 'Validation error — title missing or too long.',
    '401': 'Missing or invalid Bearer token.',
    '429': 'Rate limit exceeded — maximum 60 notes per minute.',
  },
  example: {
    request: '{ "title": "Meeting notes", "content": "Discussed Q1 goals.", "tags": ["work", "meetings"] }',
    response: '{ "id": "note_abc123", "title": "Meeting notes", "content": "Discussed Q1 goals.", "tags": ["work","meetings"], "createdAt": "2026-12-23T10:00:00Z" }',
  },
};`,
      },
    },
    {
      id: 'tech-writing-4',
      title: 'Lesson 4: Architecture Decision Records',
      content: `An Architecture Decision Record (ADR) is a short document that captures a significant architectural decision — the context that led to it, the decision itself, and the consequences. ADRs are written at the moment of decision and stored permanently in the codebase.

WHY WRITE ADRS?

Six months from now, a new team member asks: "Why are we using PostgreSQL? Could we have used MongoDB?"

Without an ADR, the answer is: "I think someone thought it was better? Or maybe that's just what we always use? I don't know, ask someone who was here at the start."

With an ADR, the answer is: "Read docs/adr/0003-use-postgresql.md — it explains the trade-offs we considered and why we chose PostgreSQL for this workload."

ADRs:
  — Record the why, not just the what (the code already says what)
  — Help new team members understand the system without asking questions
  — Prevent relitigating the same decision repeatedly
  — Provide accountability: if a decision turns out to be wrong, you can see what assumptions were made

THE NYGARD ADR TEMPLATE

The simplest and most widely-used format, by Michael Nygard:

  Title: Short noun phrase describing the decision
  Status: Proposed / Accepted / Deprecated / Superseded by ADR-0012
  Context: What is the situation that caused this decision to be needed? What constraints exist?
  Decision: What is the change we are making? State it actively: "We will use PostgreSQL."
  Consequences: What becomes easier? What becomes harder? What are we accepting as a trade-off?

WHEN TO WRITE AN ADR

Write an ADR when:
  — You are choosing a technology or library (database, queue, auth framework)
  — You are defining a system boundary or API contract
  — You are adopting a new architectural pattern (event sourcing, CQRS, hexagonal architecture)
  — You are reversing or superseding a previous decision
  — You are accepting a known limitation (e.g. "we know this will not scale past 1 million users")

Do not write ADRs for:
  — Routine code style choices (use a linter instead)
  — Implementation details that can be changed easily
  — Features (use tickets/issues for those)

WHERE TO STORE ADRS

  docs/adr/0001-use-postgresql.md
  docs/adr/0002-use-jwt-for-auth.md
  docs/adr/0003-use-redis-for-sessions.md

Number them sequentially. Never delete or modify an accepted ADR — if the decision changes, write a new ADR with status "Supersedes ADR-0003".

The MADR (Markdown Architectural Decision Records) template adds more sections — options considered, pros and cons — for decisions where the trade-off analysis is more complex.`,
      quiz: [
        {
          question: 'What is the main purpose of an Architecture Decision Record?',
          options: [
            'To serve as step-by-step instructions for implementing a feature',
            'To capture the context, decision, and consequences of a significant architectural choice',
            'To list all the bugs found during code review',
            'To replace the system architecture diagram',
          ],
          answer: 1,
        },
        {
          question: 'An ADR has status "Superseded by ADR-0012". What does this mean?',
          options: [
            'The ADR was rejected and should be deleted',
            'A later decision replaced this one — both ADRs remain, but ADR-0012 is now current',
            'The decision was never implemented',
            'This ADR overrides all previous decisions',
          ],
          answer: 1,
        },
        {
          question: 'Which of these is the most appropriate subject for an ADR?',
          options: [
            'Choosing whether to use two spaces or four spaces for indentation',
            'Deciding to use PostgreSQL instead of MongoDB for the primary data store',
            'Naming a function getUserById or fetchUserById',
            'Deciding which colour to use for the submit button',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write an ADR as a JavaScript template literal string called adrPostgresql. It should follow the Nygard format with five sections: Title, Status, Context, Decision, and Consequences. The subject is the decision to use PostgreSQL over MongoDB for a note-taking application.',
        starterCode: `const adrPostgresql = \`
# ADR-0003: [Title here]

## Status
[Status here]

## Context
[Context here]

## Decision
[Decision here]

## Consequences
[Consequences here]
\`;`,
        solution: `const adrPostgresql = \`
# ADR-0003: Use PostgreSQL as the primary database

## Status
Accepted

## Context
We are building a note-taking API that stores notes, tags, users, and sharing relationships. Notes have structured relationships — a note belongs to a user, can have many tags, and can be shared with other users. We need ACID transactions so that creating a note and assigning its tags never leaves the database in a partial state. The team has existing expertise in SQL. We considered MongoDB for its flexible document model, but our data schema is well-defined and unlikely to change frequently.

## Decision
We will use PostgreSQL as the primary relational database for all application data. We will use the node-postgres (pg) library for queries and store migrations in a /migrations directory using plain SQL files.

## Consequences
Easier: relational queries across notes, tags, and users are straightforward; ACID transactions prevent partial writes; full-text search is available via tsvector and GIN indexes; the schema enforces data integrity.
Harder: horizontal write scaling requires sharding or Citus, which adds complexity we do not need at this stage; flexible or polymorphic document storage is more verbose than in MongoDB.
Accepted trade-off: we accept the write-scaling limitation because our initial target is under 100,000 users, and PostgreSQL can handle this workload on a single server with read replicas.
\`;`,
      },
    },
    {
      id: 'tech-writing-5',
      title: 'Lesson 5: Writing Tutorials and How-To Guides',
      content: `Tutorials and how-to guides are the most visible forms of developer documentation — they are what users find when they search for "how do I..." or "getting started with...". Getting them right requires a different mindset from writing code.

TUTORIAL VS HOW-TO GUIDE

These are different documents serving different needs. Mixing them produces something that does neither well.

  Tutorial — "Build your first REST API with Node.js and Express"
    — Audience: someone who has never done this before
    — Goal: a successful first experience that builds confidence
    — The reader follows steps without understanding every detail
    — The tutorial author decides what is built; the learner just follows along
    — Must work. Every single step, every command, every snippet.

  How-to guide — "How to add rate limiting to an Express app"
    — Audience: someone who already knows Express and wants to solve a specific problem
    — Goal: accomplish a task
    — The reader may adapt the steps to their own situation
    — Skips background — no explanation of what Express is
    — Must be specific and actionable

WRITING THE TUTORIAL: RULES

  1. The reader must have working, runnable code at the end of every significant step.
     Never leave the reader with broken code for more than a few lines.

  2. Test the tutorial on a clean machine or a fresh environment.
     "It works on my machine" is not enough. Run it in a Docker container or VM.

  3. State prerequisites explicitly at the top.
     "You need Node.js 18 or later and a terminal. No prior API experience needed."

  4. Explain what is about to happen before the code, then explain why afterward.
     "Now we will add the route handler. This tells Express what to do when a GET request comes in..."

  5. Use numbered steps, not paragraphs.
     Numbered lists are easier to follow and easier to resume if the reader pauses.

  6. Keep the narrative focused. No history lessons.
     "Express was created in 2010 by TJ Holowaychuk" — the reader does not care right now.

WRITING THE HOW-TO GUIDE: RULES

  1. State the goal in the title: "How to X" or "Adding X to your project"
  2. Skip the background — link to it instead
  3. Use numbered steps for the procedure
  4. Keep each step to one action: "Run npm install express-rate-limit"
  5. Add a "verify it works" step at the end
  6. Add a "troubleshooting" section for the two most common errors

SCANNABLE STRUCTURE

Developers scan before they read. Structure your document for scanners:
  — Short, numbered steps
  — Code blocks for every command and code snippet
  — Bold for key terms on first use
  — Warning/note callouts for important caveats
  — A table of contents for documents over 500 words

COMMON MISTAKES

  Assuming knowledge  — "obviously you need to configure your environment first"
  Skipping steps      — "and so now you have the database set up" (but you never showed how)
  Too much theory     — explaining concepts at length before the reader has any context
  Stale code          — examples that worked with an older version but no longer work
  No working endpoint — the tutorial ends without the user ever seeing their code run`,
      quiz: [
        {
          question: 'What is the defining characteristic of a tutorial, as opposed to a how-to guide?',
          options: [
            'A tutorial is longer',
            'A tutorial is learning-oriented — the goal is a successful first experience, not a specific task',
            'A tutorial assumes more knowledge from the reader',
            'A tutorial is only for beginners under 18',
          ],
          answer: 1,
        },
        {
          question: 'You finish writing a tutorial. What is the most important step before publishing it?',
          options: [
            'Add more diagrams',
            'Have a manager approve the content',
            'Run every step on a clean machine to confirm it works end to end',
            'Translate it into another language',
          ],
          answer: 2,
        },
        {
          question: 'A developer already knows Express and wants to add WebSocket support. Which type of documentation should they look for?',
          options: ['A tutorial — they need to start from scratch', 'A how-to guide — they know the goal and need the steps', 'An explanation — they want to understand WebSockets deeply', 'An API reference — they need to look up specific methods'],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript object called tutorialOutline that plans a tutorial called "Build your first Express REST API". It should have a title key (string), prerequisites (array of strings), steps (array of objects, each with a stepTitle and a goal string explaining what the reader will have working at the end of that step), and verifyStep (a string describing how to confirm the tutorial worked). Include at least five steps.',
        starterCode: `const tutorialOutline = {
  title: '',
  prerequisites: [],
  steps: [
    // { stepTitle: '', goal: '' }
  ],
  verifyStep: '',
};`,
        solution: `const tutorialOutline = {
  title: 'Build your first Express REST API',
  prerequisites: [
    'Node.js 18 or later installed',
    'A terminal and a text editor',
    'Basic JavaScript knowledge (variables, functions, arrays)',
  ],
  steps: [
    { stepTitle: '1. Create the project', goal: 'You have a package.json and a src/index.js file.' },
    { stepTitle: '2. Install Express and start a server', goal: 'Running node src/index.js starts a server and you see "Listening on port 3000" in the terminal.' },
    { stepTitle: '3. Add your first route', goal: 'GET http://localhost:3000/notes returns a JSON array.' },
    { stepTitle: '4. Add a POST route', goal: 'POST to /notes with a JSON body creates a new note and returns it with a 201 status.' },
    { stepTitle: '5. Add error handling', goal: 'Sending a request with a missing title returns a clear 400 error message.' },
    { stepTitle: '6. Test with curl or Thunder Client', goal: 'You can create and retrieve notes using an HTTP client and confirm the data persists for the life of the server process.' },
  ],
  verifyStep: 'Run the server, create three notes with POST /notes, then GET /notes and confirm all three appear in the response array.',
};`,
      },
    },
    {
      id: 'tech-writing-6',
      title: 'Lesson 6: Docs-as-Code Workflow',
      content: `Docs-as-code means applying software development practices — version control, review, automated testing, CI/CD — to documentation. The result: docs that stay accurate, ship alongside features, and are maintained by the whole team.

MARKDOWN FUNDAMENTALS

Most developer documentation is written in Markdown. Key syntax:
  # Heading 1    ## Heading 2    ### Heading 3
  **bold**        *italic*         \`inline code\`
  - Unordered list item
  1. Numbered list item
  [link text](url)
  ![alt text](image.png)
  \`\`\`javascript  ... \`\`\`  — fenced code block with syntax highlighting

Extended Markdown features used in doc tools:
  Frontmatter — YAML block at the top of a file: title, description, sidebar position
  Admonitions — styled callout blocks: note, warning, tip, danger
  Tables      — | Column 1 | Column 2 |
  Mermaid     — write diagrams as text (flowcharts, sequence diagrams, ER diagrams)

STATIC SITE GENERATORS

Converts Markdown files into a documentation website.

  Docusaurus (Meta, JavaScript)
    — React-based, versioned docs, blog, search, MDX (Markdown + JSX components)
    — Good for: open source libraries, developer-facing products

  MkDocs (Python)
    — Simple config (mkdocs.yml), Material theme, good search
    — Good for: internal docs, Python projects

  Nextra (Vercel, Next.js)
    — Tight Next.js integration, automatic sidebar from filesystem

AUTOMATING DOC GENERATION FROM CODE

JSDoc: add structured comments to JavaScript functions; TypeDoc converts them to HTML docs.

  /**
   * Returns the user with the given ID from the database.
   * @param {string} userId - The UUID of the user.
   * @returns {Promise<User>} The user object, or null if not found.
   * @throws {Error} If the database connection fails.
   */
  async function getUserById(userId) { ... }

Run: npx typedoc --entryPoints src/index.ts --out docs/api

Python equivalent: Sphinx with autodoc, or pdoc for simpler projects.

CI CHECKS FOR DOCS

Add these to your CI pipeline alongside your code tests:
  Broken link check   — markdownlint-cli, lychee, or Alex
  Spell check         — cspell, Vale
  Build check         — Docusaurus build must succeed on every PR
  Accessibility check — pa11y-ci on the generated HTML
  Code sample tests   — if your docs contain runnable code snippets, run them

REPOSITORY STRUCTURE

  docs/
    adr/            — Architecture Decision Records
    api/            — auto-generated API reference (do not edit by hand)
    guides/         — how-to guides
    tutorials/      — step-by-step tutorials
    reference/      — manually-written reference pages
    index.md        — documentation home page

KEEPING DOCS CURRENT

The hardest problem in documentation is not writing it — it is keeping it accurate.
  — Make updating docs part of the definition of "done" for every feature
  — Add a docs label in your issue tracker
  — Run broken-link checks in CI so stale links fail the build
  — Schedule quarterly documentation reviews for large reference sections
  — Remove content you cannot keep up to date — wrong docs are worse than no docs`,
      quiz: [
        {
          question: 'What is a Mermaid diagram in documentation?',
          options: [
            'An image file you must create in a design tool and embed',
            'A way to write flowcharts, sequence diagrams, and other diagrams as plain text that renders automatically',
            'A JavaScript library for animating documentation pages',
            'A type of accessibility test for documentation',
          ],
          answer: 1,
        },
        {
          question: 'You add JSDoc comments to your functions and run TypeDoc. What do you get?',
          options: [
            'Unit tests for your functions',
            'A generated HTML API reference documentation website',
            'Type definitions in a .d.ts file',
            'A coverage report showing undocumented functions',
          ],
          answer: 1,
        },
        {
          question: 'Which CI check catches a link in your README that points to a deleted page?',
          options: ['Spell check', 'A broken link checker', 'A linter for code style', 'A bundle size check'],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript function called add with a complete JSDoc comment block. The function takes two numbers (a and b) and returns their sum. The JSDoc must include: a one-line description, @param tags for both parameters with types and descriptions, and a @returns tag with the type and description.',
        starterCode: `/**
 * [description here]
 * @param [type] [name] - [description]
 * @param [type] [name] - [description]
 * @returns [type] [description]
 */
function add(a, b) {
  // return a + b
}`,
        solution: `/**
 * Adds two numbers together and returns their sum.
 * @param {number} a - The first number to add.
 * @param {number} b - The second number to add.
 * @returns {number} The sum of a and b.
 */
function add(a, b) {
  return a + b;
}`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = techWritingModule;
if (typeof window !== 'undefined') window.techWritingModule = techWritingModule;
