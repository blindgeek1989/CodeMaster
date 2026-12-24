'use strict';

const githubActionsModule = {
  id: 'github-actions',
  title: 'GitHub Actions',
  description: 'GitHub Actions is a CI/CD platform built directly into GitHub. You write workflows in YAML that run automatically on events like pushes, pull requests, or schedules. It handles everything from running tests to deploying applications.',
  objectives: [
    'Understand CI/CD concepts and where GitHub Actions fits in the development pipeline',
    'Write workflow YAML files with correct on:, jobs:, and steps: structure',
    'Use environment variables and repository secrets securely',
    'Set up automated build, test, and lint pipelines using community actions',
    'Deploy to cloud platforms and GitHub Pages from a workflow',
    'Use matrix builds to test across multiple environments in parallel',
    'Create reusable workflows and composite actions to avoid duplication',
    'Debug failing workflows with logs, annotations, and the act local runner',
  ],
  goals: [
    'Create a workflow that runs npm test on every push to main',
    'Add a secrets.NPM_TOKEN to a repository and reference it in a workflow step',
    'Cache node_modules so subsequent workflow runs skip the npm install step',
    'Deploy a Next.js app to GitHub Pages automatically on every push to main',
    'Write a matrix workflow that tests against Node.js 18, 20, and 22',
    'Create a reusable workflow and call it from two different repositories',
    'Add a manual approval gate before a production deployment step',
    'View workflow run logs and identify which step caused a failure',
  ],
  lessons: [
    {
      id: 'github-actions-1',
      title: 'Lesson 1: What Is GitHub Actions?',
      content: `GitHub Actions is an automation platform embedded inside GitHub. Every repository gets it for free. You describe automation tasks in YAML files, and GitHub runs them on events you define.

CONTINUOUS INTEGRATION (CI)

CI means automatically building and testing code every time it is pushed. The goal: catch bugs before they reach the main branch. With GitHub Actions, every pull request triggers a test run, and you can see the green checkmark (or red X) before merging.

CONTINUOUS DEPLOYMENT (CD)

CD means automatically deploying code to staging or production after it passes tests. With CD, merging to main can automatically push a new version of your site or API live with no manual steps.

GITHUB ACTIONS CONCEPTS

  Workflow    — the top-level automation file. Lives in .github/workflows/name.yaml.
  Event       — what triggers the workflow: a push, a pull request, a schedule, a manual click.
  Job         — a unit of work. Each job runs on its own fresh runner (virtual machine).
  Step        — a single task inside a job: run a shell command or use a prebuilt action.
  Action      — a reusable step packaged by the community or by GitHub (uses: actions/checkout@v4).
  Runner      — the virtual machine where the job runs.

THE .github/workflows/ DIRECTORY

Create this directory at the root of your repository. Any .yaml file inside it is a workflow. You can have as many workflows as you need:

  .github/workflows/
    ci.yaml           — runs tests on every push
    deploy.yaml       — deploys to production on merge to main
    release.yaml      — creates a GitHub Release on a version tag

GITHUB-HOSTED RUNNERS

GitHub provides free runners for public repositories and 2000 free minutes per month for private repositories.

  ubuntu-latest    — Linux (most common, fastest, cheapest)
  windows-latest   — Windows Server
  macos-latest     — macOS

Each runner starts fresh for every job: a clean OS with common tools pre-installed (Node.js, Python, git, Docker, etc.).

FINDING ACTIONS

The GitHub Marketplace has thousands of prebuilt actions. The most important official ones:

  actions/checkout@v4        — clones your repo into the runner
  actions/setup-node@v4      — installs a specific Node.js version
  actions/setup-python@v5    — installs a specific Python version
  actions/cache@v4           — caches directories between runs
  actions/upload-artifact@v4 — saves files from a run for download`,
      quiz: [
        {
          question: 'What is Continuous Integration (CI)?',
          options: [
            'The process of deploying code to production automatically',
            'Automatically building and testing code every time it is pushed, so bugs are caught before they reach the main branch',
            'A way of combining multiple Git branches into one',
            'A tool for monitoring application performance in production',
          ],
          answer: 1,
        },
        {
          question: 'Where do GitHub Actions workflow files live in a repository?',
          options: [
            'In the root of the repository as github-actions.yaml',
            'In a .workflows/ directory at any depth in the repository',
            'In .github/workflows/ at the root of the repository',
            'In a package.json "workflows" field',
          ],
          answer: 2,
        },
        {
          question: 'What does a GitHub Actions runner do?',
          options: [
            'It routes events from GitHub to the correct workflow file',
            'It is a virtual machine that GitHub provides to execute the steps in a job',
            'It is a background service that watches for new commits',
            'It is the YAML parser that validates workflow syntax',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write the directory path where workflow files must live, then write the name of the official GitHub action that clones your repository into the runner.',
        starterCode: `# Directory where workflow files live:
# .github/

# Action that clones the repo:
uses: actions/`,
        solution: `# Directory where workflow files live:
# .github/workflows/

# Action that clones the repo:
uses: actions/checkout@v4`,
      },
    },
    {
      id: 'github-actions-2',
      title: 'Lesson 2: Workflow Syntax',
      content: `A workflow file is a YAML document with a specific structure. Understanding each top-level key is essential for writing workflows that do what you intend.

TOP-LEVEL STRUCTURE

  name: CI                # Optional display name in the GitHub UI
  on: ...                 # What triggers this workflow
  jobs: ...               # What to do

THE on: KEY — EVENTS

  on: push                                   # any branch
  on:
    push:
      branches: [main, develop]              # only these branches
    pull_request:
      branches: [main]                       # PRs targeting main
  on:
    schedule:
      - cron: "0 9 * * 1"                   # 9 AM every Monday
  on: workflow_dispatch                       # manual trigger from the UI

THE jobs: KEY

Each key inside jobs: is a job ID. Jobs run in parallel by default.

  jobs:
    build:                                   # job ID (you name it)
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4
        - run: npm install
        - run: npm test

JOB DEPENDENCIES (needs:)

  jobs:
    test:
      runs-on: ubuntu-latest
      steps:
        - run: npm test
    deploy:
      needs: test                            # deploy only runs after test succeeds
      runs-on: ubuntu-latest
      steps:
        - run: ./deploy.sh

STEPS

Each step is either a uses: (run a prebuilt action) or run: (run shell commands).

  steps:
    - name: Checkout code
      uses: actions/checkout@v4

    - name: Set up Node.js
      uses: actions/setup-node@v4
      with:
        node-version: "20"

    - name: Install dependencies
      run: npm ci

    - name: Run tests
      run: npm test

    - name: Run multiple commands
      run: |
        echo "Starting build"
        npm run build
        echo "Build complete"

ENVIRONMENT VARIABLES

  env:
    NODE_ENV: production       # workflow-level

  jobs:
    build:
      env:
        LOG_LEVEL: debug       # job-level

      steps:
        - name: Run with custom env
          run: echo $NODE_ENV
          env:
            NODE_ENV: test     # step-level (overrides job and workflow level)

CONDITIONAL STEPS

  - name: Deploy
    if: github.ref == 'refs/heads/main'    # only on main branch
    run: ./deploy.sh

  - name: Notify on failure
    if: failure()                          # only if a previous step failed
    run: ./notify-slack.sh`,
      quiz: [
        {
          question: 'You want a workflow to run on every push to main and on every pull request targeting main. Which on: block is correct?',
          options: [
            'on: [push, pull_request]',
            'on:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]',
            'on:\n  push: main\n  pull_request: main',
            'on:\n  trigger:\n    - push: main\n    - pull_request: main',
          ],
          answer: 1,
        },
        {
          question: 'What does needs: test on a job called "deploy" do?',
          options: [
            'It makes deploy run at the same time as test, sharing the same runner',
            'It makes deploy only run after the test job completes successfully',
            'It makes the test job use the same environment variables as deploy',
            'It imports the test job\'s output files into deploy',
          ],
          answer: 1,
        },
        {
          question: 'What is the difference between uses: and run: in a step?',
          options: [
            'uses: runs shell commands; run: calls a prebuilt action from the marketplace',
            'uses: calls a prebuilt action (like actions/checkout@v4); run: executes a shell command directly',
            'uses: runs the command on the runner; run: runs it in a Docker container',
            'uses: is for Windows runners; run: is for Linux runners',
          ],
          answer: 1,
        },
        {
          question: 'You have a step with if: failure(). When does this step run?',
          options: [
            'Only when the workflow is triggered manually',
            'When all previous steps have succeeded',
            'When one or more previous steps in the job have failed',
            'When the branch is not the default branch',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a complete GitHub Actions workflow file named "ci.yaml" that: triggers on push to main, runs on ubuntu-latest, checks out the code, installs Node.js 20, runs npm ci, and then runs npm test.',
        starterCode: `name: CI

on:
  push:
    branches:

jobs:
  test:
    runs-on:
    steps:
      - uses:
      - uses: actions/setup-node@v4
        with:
          node-version:
      - run:
      - run:`,
        solution: `name: CI

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
      - run: npm ci
      - run: npm test`,
      },
    },
    {
      id: 'github-actions-3',
      title: 'Lesson 3: Environment Variables and Secrets',
      content: `Workflows need access to configuration values and sensitive credentials. GitHub Actions provides environment variables at multiple scopes and a secure Secrets store for sensitive data.

ENVIRONMENT VARIABLES

You can define env: at three levels: workflow, job, or step. Step-level overrides job-level, which overrides workflow-level.

  name: Example
  env:
    APP_ENV: production          # available to every job and step

  jobs:
    build:
      env:
        LOG_LEVEL: debug         # available to every step in this job
      steps:
        - name: Show values
          run: |
            echo "App env: $APP_ENV"
            echo "Log level: $LOG_LEVEL"

SECRETS

Secrets are encrypted values stored in your GitHub repository or organisation settings. They are never shown in logs.

Add secrets: Repository Settings > Secrets and variables > Actions > New repository secret.

  steps:
    - name: Deploy
      run: ./deploy.sh
      env:
        API_KEY: ${{ secrets.MY_API_KEY }}     # inject secret as env var

Secrets are referenced with the ${{ secrets.NAME }} expression syntax.

GITHUB_TOKEN

GitHub automatically provides a GITHUB_TOKEN secret for every workflow run. It has permission to read the repository and create releases, comments, and deployments. You never need to create it.

  - name: Create release
    uses: actions/create-release@v1
    env:
      GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}

CONTEXT OBJECTS

Contexts give you information about the workflow run. The most useful:

  ${{ github.sha }}         — full commit SHA (40 characters)
  ${{ github.ref }}         — branch or tag ref (refs/heads/main)
  ${{ github.actor }}       — user who triggered the run
  ${{ github.repository }}  — owner/repo (e.g. blindgeek1989/CodeMaster)
  ${{ github.event_name }}  — name of the triggering event (push, pull_request, etc.)
  ${{ runner.os }}          — operating system of the runner (Linux, Windows, macOS)

EXPRESSION SYNTAX

Contexts and functions use ${{ ... }}:

  ${{ secrets.MY_SECRET }}
  ${{ env.NODE_ENV }}
  ${{ github.sha }}
  ${{ hashFiles('**/package-lock.json') }}   — hash of a file, used for cache keys

MASKING SECRETS IN LOGS

GitHub automatically masks the values of secrets in logs. You can also mask arbitrary values at runtime:

  echo "::add-mask::$MY_DYNAMIC_VALUE"

After this line, $MY_DYNAMIC_VALUE will appear as *** in any subsequent log output.

ENVIRONMENT-SCOPED SECRETS

For multi-environment setups (staging, production), use GitHub Environments (Settings > Environments). Each environment can have its own secrets and protection rules.`,
      quiz: [
        {
          question: 'You have a secret named DATABASE_URL stored in your repository. How do you reference it inside a step\'s run: command?',
          options: [
            'env:\n  DATABASE_URL: secrets.DATABASE_URL',
            'run: echo ${DATABASE_URL}\nenv:\n  DATABASE_URL: ${{ secrets.DATABASE_URL }}',
            'run: echo $DATABASE_URL\nsecrets:\n  - DATABASE_URL',
            'uses: actions/secret@v1\nwith:\n  key: DATABASE_URL',
          ],
          answer: 1,
        },
        {
          question: 'What is GITHUB_TOKEN and where does it come from?',
          options: [
            'A personal access token you must generate in GitHub settings and add as a secret',
            'An automatically generated short-lived token GitHub provides to every workflow run, with permissions scoped to the repository',
            'The token stored in git config to authenticate pushes from your local machine',
            'A token stored in package.json that npm uses to publish packages',
          ],
          answer: 1,
        },
        {
          question: 'Which context expression gives you the SHA of the commit that triggered the workflow?',
          options: [
            '${{ env.GITHUB_SHA }}',
            '${{ runner.sha }}',
            '${{ github.sha }}',
            '${{ steps.sha.outputs.value }}',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a workflow step named "Deploy to production" that runs the shell command ./scripts/deploy.sh and injects two secrets (DEPLOY_KEY and SERVER_HOST) as environment variables in that step.',
        starterCode: `- name: Deploy to production
  run:
  env:
    DEPLOY_KEY:
    SERVER_HOST:`,
        solution: `- name: Deploy to production
  run: ./scripts/deploy.sh
  env:
    DEPLOY_KEY: ${{ secrets.DEPLOY_KEY }}
    SERVER_HOST: ${{ secrets.SERVER_HOST }}`,
      },
    },
    {
      id: 'github-actions-4',
      title: 'Lesson 4: Building and Testing',
      content: `The most common use of GitHub Actions is running your test suite on every push. Setting this up correctly — with caching, the right Node.js version, and clear failure reporting — makes CI fast and reliable.

A COMPLETE CI WORKFLOW

  name: CI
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

        - uses: actions/setup-node@v4
          with:
            node-version: "20"

        - name: Cache node_modules
          uses: actions/cache@v4
          with:
            path: ~/.npm
            key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
            restore-keys: |
              ${{ runner.os }}-node-

        - name: Install dependencies
          run: npm ci

        - name: Lint
          run: npm run lint

        - name: Run tests
          run: npm test

CACHING DEPENDENCIES

npm ci always downloads all packages fresh. Caching the ~/.npm directory skips the download when package-lock.json has not changed — saving 30-60 seconds per run.

  uses: actions/cache@v4
  with:
    path: ~/.npm
    key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
    restore-keys: |
      ${{ runner.os }}-node-

The key includes a hash of package-lock.json. If the lockfile changes, the cache is invalidated and npm downloads fresh packages. restore-keys provides a fallback partial match.

UPLOADING ARTIFACTS

An artifact is any file produced by a workflow that you want to save for later inspection: test coverage reports, build output, screenshots.

  - name: Upload coverage
    uses: actions/upload-artifact@v4
    if: always()                          # upload even if tests failed
    with:
      name: coverage-report
      path: coverage/
      retention-days: 30

Download artifacts from the workflow run page in GitHub.

TEST REPORTS

For better visibility in pull requests, use a test reporter action that parses JUnit or Jest output and shows test results as PR annotations:

  - name: Test report
    uses: dorny/test-reporter@v1
    if: always()
    with:
      name: Jest Tests
      path: test-results/*.xml
      reporter: jest-junit

RUNNING MULTIPLE COMMANDS IN ONE STEP

  run: |
    npm run lint
    npm run typecheck
    npm test -- --coverage

The | (block scalar) allows multi-line shell scripts.

BUILD STEP

  - name: Build
    run: npm run build

  - name: Upload build output
    uses: actions/upload-artifact@v4
    with:
      name: build
      path: dist/`,
      quiz: [
        {
          question: 'Why is caching node_modules (or ~/.npm) important in a CI workflow?',
          options: [
            'Without caching, npm install uses an older version of packages',
            'Caching skips re-downloading packages when they have not changed, making workflows significantly faster',
            'Caching is required by GitHub Actions for private npm packages',
            'Without caching, npm install runs with elevated permissions that could be a security risk',
          ],
          answer: 1,
        },
        {
          question: 'What determines whether the cache is used or a fresh download happens?',
          options: [
            'The age of the cache — caches older than 7 days are automatically invalidated',
            'The cache key: if the key matches a previously saved cache, it is restored; if not, a new cache is saved after the job',
            'The branch name — caches are only shared between runs on the same branch',
            'Whether the runner OS is the same as when the cache was created',
          ],
          answer: 1,
        },
        {
          question: 'You want to save the contents of the dist/ directory after a build step so you can download it later. Which action do you use?',
          options: [
            'actions/cache@v4 with path: dist/',
            'actions/upload-artifact@v4 with path: dist/',
            'actions/deploy-pages@v4 with artifact: dist/',
            'actions/store@v4 with directory: dist/',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a workflow step that caches the ~/.npm directory. The cache key should include the runner OS and a hash of all package-lock.json files. Include a restore-keys fallback that matches just the runner OS.',
        starterCode: `- name: Cache npm packages
  uses: actions/cache@v4
  with:
    path:
    key: ${{ runner.os }}-node-${{  }}
    restore-keys: |`,
        solution: `- name: Cache npm packages
  uses: actions/cache@v4
  with:
    path: ~/.npm
    key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
    restore-keys: |
      ${{ runner.os }}-node-`,
      },
    },
    {
      id: 'github-actions-5',
      title: 'Lesson 5: Deploying with Actions',
      content: `Once tests pass, GitHub Actions can deploy your application automatically. The right deployment strategy depends on where you are deploying.

GITHUB PAGES

For static sites (Vite, Next.js export, plain HTML):

  name: Deploy to GitHub Pages
  on:
    push:
      branches: [main]
  permissions:
    contents: read
    pages: write
    id-token: write
  jobs:
    build:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4
        - uses: actions/setup-node@v4
          with:
            node-version: "20"
        - run: npm ci && npm run build
        - uses: actions/upload-pages-artifact@v3
          with:
            path: dist/
    deploy:
      needs: build
      runs-on: ubuntu-latest
      environment:
        name: github-pages
        url: ${{ steps.deployment.outputs.page_url }}
      steps:
        - id: deployment
          uses: actions/deploy-pages@v4

Enable GitHub Pages in repository settings (Source: GitHub Actions) before the first run.

DEPLOYING TO A CLOUD SERVER VIA SSH

  - name: Deploy via SSH
    uses: appleboy/ssh-action@v1
    with:
      host: ${{ secrets.SERVER_HOST }}
      username: deploy
      key: ${{ secrets.SSH_PRIVATE_KEY }}
      script: |
        cd /var/app
        git pull
        npm ci --omit=dev
        pm2 reload all

DEPLOYING TO RAILWAY / RENDER

These platforms can connect directly to GitHub and deploy on every push to main — no workflow step needed. Just enable automatic deploys in the platform dashboard.

For Railway with a custom deploy hook:

  - name: Trigger Railway deploy
    run: curl -X POST "${{ secrets.RAILWAY_DEPLOY_HOOK }}"

ENVIRONMENTS AND PROTECTION RULES

A GitHub Environment is a named deployment target (staging, production) with:
  - Its own secrets
  - Required reviewers (a human must approve before the job runs)
  - Wait timers

  jobs:
    deploy-production:
      environment: production      # triggers the protection rules for "production"
      runs-on: ubuntu-latest
      steps:
        - run: ./deploy-prod.sh

When environment: production is set and "production" has required reviewers configured, the workflow pauses and sends an approval request before running that job.

DEPLOYMENT STATUS

GitHub shows deployment status on the repository's Deployments page. Using the environment: key automatically creates a deployment record. You can link to the live URL:

  environment:
    name: production
    url: https://myapp.example.com`,
      quiz: [
        {
          question: 'You have two jobs: "build" that creates dist/ files, and "deploy" that uploads them. How do you ensure "deploy" only runs after "build" finishes?',
          options: [
            'List both jobs under the same step block',
            'Add needs: build to the deploy job',
            'Set runs-on: build on the deploy job',
            'Add after: build to the deploy job',
          ],
          answer: 1,
        },
        {
          question: 'What does adding environment: production to a job do?',
          options: [
            'It sets the NODE_ENV environment variable to "production" for all steps',
            'It links the job to the "production" GitHub Environment, applying any configured protection rules (required reviewers, wait timers) and recording a deployment',
            'It makes the job run on a production-grade runner with more CPU and RAM',
            'It prevents the job from running if the branch is not main',
          ],
          answer: 1,
        },
        {
          question: 'You need a human to approve production deployments before they run. Where do you configure this?',
          options: [
            'Add a step with uses: actions/approve@v1 in the deploy job',
            'Set if: github.actor == "admin" on the deploy job',
            'Configure Required reviewers on the GitHub Environment named "production" in repository settings',
            'Add a manual: true field to the job definition',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a job named "deploy-prod" that depends on a job named "test", uses the GitHub Environment named "production", and runs on ubuntu-latest.',
        starterCode: `jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - run: npm test

  deploy-prod:
    needs:
    runs-on:
    environment:
    steps:
      - run: ./deploy.sh`,
        solution: `jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - run: npm test

  deploy-prod:
    needs: test
    runs-on: ubuntu-latest
    environment: production
    steps:
      - run: ./deploy.sh`,
      },
    },
    {
      id: 'github-actions-6',
      title: 'Lesson 6: Matrix Builds and Reusable Workflows',
      content: `Advanced GitHub Actions features let you test across multiple environments in one workflow run and share workflow logic across repositories.

MATRIX BUILDS

A matrix strategy runs the same job multiple times with different input values. Use it to test your code on multiple Node.js versions, operating systems, or database versions simultaneously.

  jobs:
    test:
      runs-on: ubuntu-latest
      strategy:
        matrix:
          node-version: [18, 20, 22]
      steps:
        - uses: actions/checkout@v4
        - uses: actions/setup-node@v4
          with:
            node-version: ${{ matrix.node-version }}
        - run: npm ci && npm test

This creates three parallel jobs: one for Node.js 18, one for 20, one for 22.

MULTI-DIMENSIONAL MATRIX

  strategy:
    matrix:
      os: [ubuntu-latest, windows-latest]
      node: [18, 20]

Creates four jobs: ubuntu+18, ubuntu+20, windows+18, windows+20.

FAIL-FAST

By default, if one matrix job fails, GitHub cancels the remaining ones. Set fail-fast: false to let all jobs run to completion:

  strategy:
    fail-fast: false
    matrix:
      node-version: [18, 20, 22]

EXCLUDING MATRIX COMBINATIONS

  strategy:
    matrix:
      os: [ubuntu-latest, windows-latest]
      node: [18, 20]
      exclude:
        - os: windows-latest
          node: 18

REUSABLE WORKFLOWS

A reusable workflow is triggered by workflow_call instead of push or pull_request. Other workflows can call it with uses:.

  # .github/workflows/run-tests.yaml
  name: Run Tests
  on:
    workflow_call:
      inputs:
        node-version:
          required: true
          type: string
      secrets:
        NPM_TOKEN:
          required: true
  jobs:
    test:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4
        - uses: actions/setup-node@v4
          with:
            node-version: ${{ inputs.node-version }}
        - run: npm ci && npm test
          env:
            NPM_TOKEN: ${{ secrets.NPM_TOKEN }}

Calling the reusable workflow:

  # .github/workflows/ci.yaml
  jobs:
    run-tests:
      uses: ./.github/workflows/run-tests.yaml
      with:
        node-version: "20"
      secrets:
        NPM_TOKEN: ${{ secrets.NPM_TOKEN }}

COMPOSITE ACTIONS

A composite action packages multiple steps into a single reusable action.yml:

  # .github/actions/setup-and-install/action.yml
  name: Setup and install
  runs:
    using: composite
    steps:
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
      - run: npm ci
        shell: bash

Use it in a workflow:

  - uses: ./.github/actions/setup-and-install`,
      quiz: [
        {
          question: 'You set strategy.matrix.node-version: [18, 20, 22]. How many parallel jobs does this create?',
          options: ['One job that runs sequentially on Node 18, then 20, then 22', 'Three parallel jobs, one for each Node.js version', 'Six jobs (three versions × two runners)', 'One job with a loop over the three versions'],
          answer: 1,
        },
        {
          question: 'What does fail-fast: false do in a matrix strategy?',
          options: [
            'It makes the workflow retry each failing job up to three times',
            'It prevents any job from failing the workflow even if the tests fail',
            'It allows all matrix jobs to complete even if one fails, so you see results for every combination',
            'It disables cancellation of jobs that exceed the time limit',
          ],
          answer: 2,
        },
        {
          question: 'What trigger does a reusable workflow use?',
          options: ['on: reusable', 'on: workflow_call', 'on: workflow_run', 'on: dispatch'],
          answer: 1,
        },
        {
          question: 'You want to call a reusable workflow located at .github/workflows/deploy.yaml in the same repository. What uses: value is correct?',
          options: [
            'uses: ./deploy.yaml',
            'uses: github/workflows/deploy.yaml',
            'uses: ./.github/workflows/deploy.yaml',
            'uses: workflow/deploy.yaml@main',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a matrix job that tests on ubuntu-latest across Node.js versions 18, 20, and 22. Set fail-fast to false. Each run should check out the code, install Node using the matrix version, run npm ci, and then run npm test.',
        starterCode: `jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast:
      matrix:
        node-version:
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version:
      - run: npm ci
      - run: npm test`,
        solution: `jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        node-version: [18, 20, 22]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
      - run: npm ci
      - run: npm test`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = githubActionsModule;
if (typeof window !== 'undefined') window.githubActionsModule = githubActionsModule;
