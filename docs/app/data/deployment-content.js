'use strict';

const deploymentModule = {
  id: 'deployment',
  title: 'Deployment',
  description: 'Deployment is the step that turns a project running on your laptop into a real application anyone with a browser can reach. This module walks through every stage: preparing your app for a production environment, deploying to Railway and Render, managing a server process with PM2, containerising with Docker, automating deployments with GitHub Actions, and monitoring a live application after it ships.',
  objectives: [
    'Explain the differences between a development environment and a production environment',
    'Prepare a Node.js application for production by configuring PORT, NODE_ENV, and a start script',
    'Deploy a Node.js and PostgreSQL application to Railway by connecting a GitHub repository',
    'Deploy the same application to Render as an alternative platform',
    'Use PM2 to keep a Node.js process running on a Linux VPS and restart it after crashes',
    'Write a Dockerfile and a docker-compose.yml that run the app and a PostgreSQL database together',
    'Set up a GitHub Actions workflow that runs tests on every push and deploys on merge to main',
    'Add a health-check endpoint and read platform logs to verify a deployment succeeded',
  ],
  goals: [
    'Set PORT and NODE_ENV from environment variables and confirm the app starts on the correct port',
    'Push the Secure Notes API to GitHub and deploy it to Railway with a connected PostgreSQL database',
    'Set DATABASE_URL, JWT_SECRET, and REFRESH_SECRET as environment variables in the hosting dashboard',
    'Run database migrations as a release command before the new server version starts',
    'Write a Dockerfile that builds and runs the app in a container',
    'Start the app with PM2, view its logs, and confirm it restarts after a simulated crash',
    'Create a GitHub Actions workflow that runs npm test on every push to any branch',
    'Add a GET /health route that returns 200 with database status and confirm it responds after deploy',
  ],
  project: {
    name: 'Live Secure Notes API',
    description: 'Deploy the Secure Notes API — built across the Node.js, Authentication, and PostgreSQL modules — to a public URL on Railway.',
  },
  lessons: [
    // ─────────────────────────────────────────────────────────────────
    // LESSON 1 — WHAT IS DEPLOYMENT?
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'deploy-1',
      title: 'Lesson 1: What Is Deployment?',
      content: `Deployment is the act of moving an application from your local machine to a server that is always on and reachable over the internet. Until you deploy, only you can use the app.

DEVELOPMENT VS PRODUCTION
Your laptop and a production server are very different environments, and your code has to handle both.

  Development environment (your laptop):
    NODE_ENV=development
    PORT=3000
    DATABASE_URL=postgresql://postgres:password@localhost:5432/securenotes
    Server restarts manually with Ctrl+C and npm start
    Errors show full stack traces in the terminal
    Secrets in a local .env file you never commit

  Production environment (a cloud server):
    NODE_ENV=production
    PORT assigned by the platform (might be 8080, 443, or anything else)
    DATABASE_URL provided by the hosted database service
    Server managed by a process manager or the platform itself
    Errors should be logged but not exposed to clients
    Secrets in the platform's environment variable dashboard — never in code

The same application binary runs in both environments. Environment variables are what change the behaviour.

WHAT HAPPENS WHEN YOU DEPLOY
  1. Your code is uploaded to a remote server (via Git, a container registry, or FTP)
  2. The server installs production dependencies: npm install --omit=dev
  3. Any build steps run (TypeScript compilation, bundling)
  4. Database migrations run to bring the schema up to date
  5. The Node.js process starts and listens on a port
  6. The platform routes incoming internet traffic to that port
  7. Your app is live

TYPES OF DEPLOYMENT TARGETS
  Platform as a Service (PaaS) — Railway, Render, Heroku, Fly.io
    You push code; the platform handles everything else.
    No server administration. Scales automatically.
    Best for most web applications.

  Virtual Private Server (VPS) — DigitalOcean Droplet, Linode, Hetzner
    You rent a Linux machine and manage it yourself.
    More control, lower cost at scale, but more work.
    You install Node.js, run PM2, configure nginx, manage SSL.

  Containers — Docker, Docker Compose, Kubernetes
    Package the app and its dependencies into a portable container image.
    Runs consistently everywhere: your laptop, a VPS, AWS, Google Cloud.
    The standard for larger teams and microservices.

This module covers all three. Start with PaaS (Railway) — it is the fastest path from code to live URL — then explore VPS and containers once the fundamentals are solid.

THE DEPLOYMENT CHECKLIST MINDSET
Before every deploy, ask:
  Is NODE_ENV set to production?
  Does the app read PORT from process.env?
  Are all secrets in environment variables and not in source code?
  Does npm start run the correct entry file?
  Have migrations been run against the production database?
  Do the tests pass?

This module builds each of these habits explicitly.`,
      quiz: [
        {
          question: 'What is the main difference between a development environment and a production environment?',
          options: [
            'Production runs a different version of Node.js than development',
            'Development runs on your laptop with local secrets and manual restarts; production runs on an always-on server with secrets from a dashboard and automatic process management',
            'Production uses a different programming language to improve performance',
            'Development can only run one request at a time while production handles concurrency',
          ],
          answer: 1,
        },
        {
          question: 'Why does a production server use npm install --omit=dev rather than npm install?',
          options: [
            'Production servers do not have enough disk space for all packages',
            'Development dependencies like test runners and linters are not needed to run the app and would waste space and slow the install',
            'npm install fails on Linux without the --omit=dev flag',
            'Production packages are compiled differently from development packages',
          ],
          answer: 1,
        },
        {
          question: 'What makes a Platform as a Service (PaaS) like Railway different from a VPS?',
          options: [
            'PaaS only supports Python and Ruby; VPS supports Node.js',
            'PaaS handles server administration, scaling, and routing automatically; VPS gives you a raw Linux machine you manage yourself',
            'PaaS deploys from a zip file; VPS deploys from a Git repository',
            'PaaS requires Docker; VPS does not',
          ],
          answer: 1,
        },
        {
          question: 'Which step in the deployment sequence must happen before the new server version starts accepting traffic?',
          options: [
            'Installing a process manager like PM2',
            'Running database migrations to bring the schema up to date',
            'Setting NODE_ENV to production',
            'Generating a new JWT_SECRET for the production environment',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 1,
        projectStepLabel: 'Audit the app for production readiness',
        prompt: 'Open server.js from the Secure Notes API and answer these questions in comments: Does it read PORT from process.env? Does it read NODE_ENV anywhere? Is there a "start" script in package.json that runs the correct file? List anything that needs changing before the first deploy.',
        starterCode: `// production-audit.js — answer each question with a comment

// 1. Does server.js read PORT from process.env?
//    If yes, show the line. If no, write what it should be.

// 2. Does any file hardcode a port number like 3000 instead of reading process.env.PORT?
//    If yes, name the file and line.

// 3. What is the "start" script in package.json?
//    Is it correct, or does it run the wrong file?

// 4. Are all secrets (JWT_SECRET, REFRESH_SECRET, DATABASE_URL)
//    read from process.env with no fallback values?
//    List any that have hardcoded fallbacks.

// 5. Is NODE_ENV used anywhere to change behaviour (SSL config, error detail)?
//    If not, note that it should be.`,
        solution: `// production-audit.js

// 1. Does server.js read PORT from process.env?
//    YES — the final line from Lesson 8 of the PostgreSQL module:
//    const PORT = process.env.PORT || 3000;
//    app.listen(PORT, () => console.log('Server on port', PORT));
//    Good — the platform can override 3000 by setting the PORT env var.

// 2. Does any file hardcode a port number?
//    No. The only port reference reads from process.env with a sensible local default.

// 3. What is the "start" script in package.json?
//    "start": "node server.js"
//    Correct — this is what Railway and Render call to start the app.

// 4. Are all secrets read from process.env with no fallback values?
//    JWT_SECRET — no fallback in auth.js (good)
//    REFRESH_SECRET — no fallback in auth.js (good)
//    DATABASE_URL — no fallback in db.js (good)
//    The Lesson 3 jwt-utils.js exercise had a 'dev-secret-change-me' fallback
//    but that was a learning scaffold, not part of the production server files.

// 5. Is NODE_ENV used to change behaviour?
//    YES — db.js uses it to enable SSL:
//    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
//    Set NODE_ENV=production in the hosting dashboard.`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 2 — PREPARING FOR PRODUCTION
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'deploy-2',
      title: 'Lesson 2: Preparing Your App for Production',
      content: `Before pushing to a hosting platform, make a checklist pass through every file in the project. Small gaps — a hardcoded port, a missing start script, a secret fallback — become hard-to-diagnose bugs once the app is live.

PORT FROM process.env
Most PaaS platforms assign a port dynamically and expect your app to listen on it. They set a PORT environment variable. If your app ignores it and hardcodes 3000, the platform's traffic router cannot reach your process.

Correct pattern (already in server.js from the PostgreSQL module):
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log('Server listening on port', PORT));

The || 3000 fallback is only for local development. In production, PORT is always set.

NODE_ENV
The NODE_ENV variable signals which environment the app is running in. Set it to production in your hosting dashboard. The app uses it in two places already:
  - db.js: enables SSL when NODE_ENV === 'production'
  - Express: automatically caches views, removes the X-Powered-By header, and improves error handling in production mode

Do not set NODE_ENV in .env — it should only be set in the actual deployment environment. Local development leaves it unset (or set to 'development').

PRODUCTION npm SCRIPTS
The "start" script in package.json is what every hosting platform calls to run your app. Confirm it points to the right entry file:
  "scripts": {
    "start":   "node server.js",
    "migrate": "node migrate.js",
    "test":    "jest"
  }

Railway and Render also look for a "build" script if there is a compilation step. For a plain JavaScript project there is nothing to compile, so "build" can be omitted.

REMOVING DEV-ONLY PATTERNS
Search your codebase for things that must not exist in production:

  grep -r "console.log" --include="*.js" src/
  Decide which are debug logs (remove or guard with NODE_ENV check) and which are
  legitimate startup messages (keep).

  grep -r "TODO\|FIXME\|HACK" --include="*.js" src/
  Resolve or document these before the first deploy.

  grep -r "|| 'dev-secret\||| 'changeme\||| 'password'" --include="*.js" src/
  Every match is a secret that falls back to a known value — fix them all.

PRODUCTION ERROR HANDLING
In development, full stack traces in error responses help you debug quickly. In production they leak internal implementation details to potential attackers.

Update the Express error handler to hide details outside development:

  app.use((err, req, res, next) => {
    const status  = err.status || 500;
    const message = process.env.NODE_ENV === 'production'
      ? 'Something went wrong'
      : err.message;
    res.status(status).json({ error: message });
  });

Always log the full error on the server side regardless of environment:
  app.use((err, req, res, next) => {
    console.error({ status: err.status, message: err.message, stack: err.stack });
    const message = process.env.NODE_ENV === 'production' ? 'Something went wrong' : err.message;
    res.status(err.status || 500).json({ error: message });
  });

LOCKING DEPENDENCY VERSIONS
The package-lock.json file records the exact version of every package installed. Commit it to git. Hosting platforms use it to reproduce the exact dependency tree you tested with.

  git add package-lock.json
  git commit -m "lock dependency versions for production"

If package-lock.json is in .gitignore, remove it from there.

THE PRODUCTION .gitignore
Make sure these are in .gitignore:
  node_modules/
  .env
  *.log
  .DS_Store        (macOS metadata)

And make sure these are NOT in .gitignore (they must be committed):
  package-lock.json
  migrations/
  migrate.js
  server.js

THE HEALTH ENDPOINT
Add a GET /health route before you deploy. Hosting platforms use it to verify the app is running, and you will use it to confirm a deploy succeeded:

  app.get('/health', async (req, res) => {
    try {
      await pool.query('SELECT 1');
      res.json({ status: 'ok', database: 'connected' });
    } catch {
      res.status(503).json({ status: 'error', database: 'unreachable' });
    }
  });

Mount this before the rate limiter so health checks are never throttled:
  app.get('/health', healthHandler);
  app.use('/auth', authLimiter, authRouter);`,
      quiz: [
        {
          question: 'Why must an Express app read its port from process.env.PORT rather than hardcoding 3000?',
          options: [
            'Port 3000 is reserved for databases and cannot be used by web servers',
            'PaaS platforms assign a dynamic port and set it in the PORT environment variable — ignoring it means the platform cannot route traffic to the app',
            'Hardcoded ports cause npm install to fail on the deployment server',
            'Express only allows process.env.PORT in production mode',
          ],
          answer: 1,
        },
        {
          question: 'What should the production error handler return to the client when NODE_ENV is "production"?',
          options: [
            'The full stack trace so developers can debug remotely',
            'Nothing — production errors should always return 200 to avoid revealing the failure',
            'A generic message like "Something went wrong" that reveals no internal details',
            'The error code and database query that caused the failure',
          ],
          answer: 2,
        },
        {
          question: 'Why should package-lock.json be committed to version control?',
          options: [
            'Without it, npm install will refuse to run on the server',
            'It records the exact dependency versions so the hosting platform reproduces the same environment you tested locally',
            'Hosting platforms charge less when package-lock.json is present',
            'It prevents other developers from updating packages without permission',
          ],
          answer: 1,
        },
        {
          question: 'What is the purpose of a GET /health endpoint?',
          options: [
            'It resets the database connection when called by the platform',
            'It lets hosting platforms and you verify the app is running and the database is reachable after a deploy',
            'It triggers a fresh npm install on the production server',
            'It is required by the GDPR to allow users to check service status',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 2,
        projectStepLabel: 'Add the health endpoint and harden the error handler',
        prompt: 'Update server.js with two changes: (1) add GET /health before the rate limiter — it should query SELECT 1 and return { status: "ok", database: "connected" } or 503 if the database is unreachable; (2) update the error handler to return "Something went wrong" to clients in production but log the full error server-side in both environments.',
        starterCode: `// server.js additions
require('dotenv').config();
const express    = require('express');
const helmet     = require('helmet');
const cors       = require('cors');
const rateLimit  = require('express-rate-limit');
const pool       = require('./db');
const authRouter  = require('./auth');
const notesRouter = require('./notes');

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173', allowedHeaders: ['Content-Type', 'Authorization'] }));
app.use(express.json());

// TODO 1: Add GET /health here (before the rate limiter)
// - Try pool.query('SELECT 1')
// - Return 200 { status: 'ok', database: 'connected' } on success
// - Return 503 { status: 'error', database: 'unreachable' } on failure

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: { error: 'Too many requests' } });
app.use('/auth', authLimiter, authRouter);
app.use('/api/notes', notesRouter);

// TODO 2: Update this error handler
// - Always log the full error (status, message, stack) with console.error
// - In production: respond with { error: 'Something went wrong' }
// - In development: respond with { error: err.message }
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server on port', PORT));`,
        solution: `// server.js additions
require('dotenv').config();
const express    = require('express');
const helmet     = require('helmet');
const cors       = require('cors');
const rateLimit  = require('express-rate-limit');
const pool       = require('./db');
const authRouter  = require('./auth');
const notesRouter = require('./notes');

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173', allowedHeaders: ['Content-Type', 'Authorization'] }));
app.use(express.json());

app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch {
    res.status(503).json({ status: 'error', database: 'unreachable' });
  }
});

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: { error: 'Too many requests' } });
app.use('/auth', authLimiter, authRouter);
app.use('/api/notes', notesRouter);

app.use((err, req, res, next) => {
  console.error({ status: err.status, message: err.message, stack: err.stack });
  const message = process.env.NODE_ENV === 'production' ? 'Something went wrong' : err.message;
  res.status(err.status || 500).json({ error: message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server on port', PORT));`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 3 — DEPLOYING TO RAILWAY
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'deploy-3',
      title: 'Lesson 3: Deploying to Railway',
      content: `Railway is the fastest path from a Git repository to a live URL. It detects that you have a Node.js app, provisions a PostgreSQL database, connects the two, and handles SSL and routing automatically. The entire process takes under ten minutes if the app is production-ready.

STEP 1 — PUSH THE APP TO GITHUB
Your project must be in a GitHub repository before Railway can deploy it.

If it is not already:
  git init
  git add .
  git commit -m "Initial commit — Secure Notes API"

Create a new repository on GitHub (do not initialise it with a README — your local repo already has files), then push:
  git remote add origin https://github.com/your-username/secure-notes-api.git
  git branch -M main
  git push -u origin main

STEP 2 — CREATE A RAILWAY ACCOUNT
Navigate to railway.app and sign up with your GitHub account. The GitHub connection is what lets Railway watch your repository for new commits.

STEP 3 — CREATE A NEW PROJECT
From the Railway dashboard:
  - Press "New Project"
  - Choose "Deploy from GitHub repo"
  - Authorise Railway to access your repositories
  - Select secure-notes-api (or whatever you named it)

Railway detects package.json and schedules a build. The first deploy will fail — that is expected because the environment variables are not set yet.

STEP 4 — ADD A POSTGRESQL DATABASE
In the same Railway project:
  - Press "New" (the + button)
  - Choose "Database" then "Add PostgreSQL"

Railway provisions a PostgreSQL instance and sets DATABASE_URL in the shared project environment automatically. Your app can now read process.env.DATABASE_URL and reach the database.

STEP 5 — SET ENVIRONMENT VARIABLES
Navigate to your app service (not the database), then press "Variables". Add:
  NODE_ENV=production
  JWT_SECRET=<your 64-char random hex>
  REFRESH_SECRET=<your different 64-char random hex>
  CORS_ORIGIN=https://your-frontend-url.com

Generate secrets if you have not already:
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

Run that twice to get two different values. Never reuse JWT_SECRET as REFRESH_SECRET.

DATABASE_URL is already set by Railway — do not add it manually.

STEP 6 — ADD THE MIGRATION RELEASE COMMAND
Before Railway starts the new version of your app, it can run a release command. This is the right place to run migrations.

Navigate to your app service → Settings → Deploy → Release Command. Set it to:
  node migrate.js

Railway will now run migrations before every deploy. Because migrations use CREATE TABLE IF NOT EXISTS, re-running them on an existing database is safe.

STEP 7 — VERIFY THE DEPLOY
Once the deployment finishes, Railway shows a generated URL like:
  https://secure-notes-api-production.up.railway.app

Navigate to that URL with /health appended:
  https://secure-notes-api-production.up.railway.app/health

You should see:
  { "status": "ok", "database": "connected" }

If you see { "status": "error" }, the DATABASE_URL is wrong or migrations did not run. Check the deployment logs in the Railway dashboard.

STEP 8 — TEST THE LIVE API
  # Register (replace the URL with yours)
  curl -X POST https://your-app.up.railway.app/auth/register \
    -H "Content-Type: application/json" \
    -d '{"email":"alice@example.com","password":"hunter2!!"}'

  # Login
  curl -X POST https://your-app.up.railway.app/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"alice@example.com","password":"hunter2!!"}'

Restart the server (redeploy) and confirm data persists — that proves PostgreSQL is wired up correctly.

HOW RAILWAY DEPLOYS ON EVERY PUSH
Once set up, Railway watches the main branch. Every git push origin main triggers:
  1. Build: npm install --omit=dev
  2. Release: node migrate.js
  3. Deploy: npm start (the "start" script in package.json)

You can disable auto-deploy and trigger deploys manually from the dashboard if you prefer.

RAILWAY'S FREE TIER
Railway's free tier gives $5 of credit per month — enough for a small app and database in development. You will not be charged unless you add a payment method and exceed the credit. The database and app together typically use $2-3 of credit per month on the free tier.`,
      quiz: [
        {
          question: 'Why does the first Railway deployment fail before you set environment variables?',
          options: [
            'Railway needs the app to run once first to detect which variables are needed',
            'The app crashes on startup because JWT_SECRET, REFRESH_SECRET, and NODE_ENV are undefined',
            'Railway always fails on the first deploy and requires a manual trigger to retry',
            'The GitHub repository needs to be public before Railway can read it',
          ],
          answer: 1,
        },
        {
          question: 'Why is "node migrate.js" set as the release command rather than the start command?',
          options: [
            'Railway does not support running Node.js directly in the start command',
            'Migrations must run before the new server version starts, so they belong in the release phase that runs first',
            'The start command is reserved for npm start and cannot run custom scripts',
            'migrate.js requires a separate database connection that cannot share with the main app process',
          ],
          answer: 1,
        },
        {
          question: 'What should you see at GET /health after a successful Railway deployment?',
          options: [
            'The Railway dashboard — /health redirects to the platform UI',
            '{ "status": "ok", "database": "connected" } — confirming the app started and can reach the database',
            'A 404 error — /health only works in development',
            'The package.json contents — Railway uses /health to report app metadata',
          ],
          answer: 1,
        },
        {
          question: 'You push a commit to main and Railway redeploys. In what order do the three phases run?',
          options: [
            'Deploy (npm start) → Release (node migrate.js) → Build (npm install)',
            'Release (node migrate.js) → Build (npm install) → Deploy (npm start)',
            'Build (npm install) → Deploy (npm start) → Release (node migrate.js)',
            'Build (npm install) → Release (node migrate.js) → Deploy (npm start)',
          ],
          answer: 3,
        },
      ],
      exercise: {
        projectStep: 3,
        projectStepLabel: 'Deploy to Railway',
        prompt: 'Push the Secure Notes API to a GitHub repository if it is not there already. Create a Railway project, connect the repo, add a PostgreSQL database, set NODE_ENV, JWT_SECRET, and REFRESH_SECRET in the Variables tab, set "node migrate.js" as the release command, and confirm GET /health returns { "status": "ok", "database": "connected" } on the live URL.',
        starterCode: `# railway-deploy-checklist.sh
# Work through each step and uncomment the line when done.

# 1. Push code to GitHub
# git push origin main

# 2. Create Railway project and connect repo
# (done in Railway dashboard — no terminal command)

# 3. Add PostgreSQL database in Railway dashboard
# (done in Railway dashboard — DATABASE_URL is set automatically)

# 4. Set environment variables in Railway Variables tab:
# NODE_ENV=production
# JWT_SECRET=<run: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))">
# REFRESH_SECRET=<run again for a different value>

# 5. Set release command to: node migrate.js
# (done in Railway Settings → Deploy → Release Command)

# 6. Verify health endpoint (replace URL with your Railway URL)
# curl https://your-app.up.railway.app/health

# 7. Register and login to confirm the full flow works
# curl -X POST https://your-app.up.railway.app/auth/register \
#   -H "Content-Type: application/json" \
#   -d '{"email":"test@example.com","password":"testpass99"}'`,
        solution: `# railway-deploy-checklist.sh — completed

# 1. Code is on GitHub
git push origin main
# Output: Branch 'main' set up to track remote branch 'main' from 'origin'.

# 2. Railway project created and repo connected — done in dashboard

# 3. PostgreSQL added — DATABASE_URL set automatically by Railway

# 4. Environment variables set in Railway Variables tab:
#    NODE_ENV=production
#    JWT_SECRET=3a9f1c... (64 chars)
#    REFRESH_SECRET=b7e2d4... (different 64 chars)

# 5. Release command set to: node migrate.js

# 6. Health check passes:
curl https://secure-notes-api-production.up.railway.app/health
# { "status": "ok", "database": "connected" }

# 7. Full flow works:
curl -X POST https://secure-notes-api-production.up.railway.app/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"testpass99"}'
# { "id": "1", "email": "test@example.com" }`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 4 — DEPLOYING TO RENDER
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'deploy-4',
      title: 'Lesson 4: Deploying to Render',
      content: `Render is a popular Railway alternative with a generous free tier and a slightly different workflow. Where Railway provisions everything in one project, Render separates the web service and the database into two distinct resources that you link by copying a connection string.

RENDER VS RAILWAY AT A GLANCE
  Railway:
    - Single project contains both app and database
    - DATABASE_URL set automatically when you add a database
    - Release command for pre-deploy scripts
    - $5/month free credit

  Render:
    - Web service and database are separate resources
    - You copy the database's External Database URL and paste it as DATABASE_URL
    - Pre-deploy command for migrations (equivalent to Railway's release command)
    - PostgreSQL free tier: 1 database, expires after 90 days (then $7/month)
    - Web service free tier: spins down after 15 minutes of inactivity (cold starts)

THE RENDER FREE TIER COLD START PROBLEM
On Render's free tier, web services spin down after 15 minutes of no traffic. The next request wakes them up, but that takes 30-60 seconds. The /health endpoint exists partly to work around this — many teams set up an uptime monitor that pings /health every 10 minutes to prevent spin-down.

For a learning project this is acceptable. For a production app, upgrade to a paid instance ($7/month) to avoid cold starts.

STEP 1 — CREATE A POSTGRESQL DATABASE
On render.com:
  - Navigate to the dashboard and press "New" then "PostgreSQL"
  - Give it a name (e.g. securenotes-db)
  - Choose the free region closest to you
  - Press "Create Database"

After creation, navigate to the database's details page and copy the External Database URL. It looks like:
  postgresql://user:password@dpg-abc123.oregon-postgres.render.com/securenotes

STEP 2 — CREATE A WEB SERVICE
  - Press "New" then "Web Service"
  - Connect your GitHub repository
  - Choose the same region as the database
  - Set the runtime to Node
  - Set the Build Command to: npm install --omit=dev
  - Set the Start Command to: node server.js

STEP 3 — SET ENVIRONMENT VARIABLES
In the web service's Environment tab, add:
  DATABASE_URL=<paste the External Database URL from step 1>
  NODE_ENV=production
  JWT_SECRET=<64-char random hex>
  REFRESH_SECRET=<different 64-char random hex>

STEP 4 — SET THE PRE-DEPLOY COMMAND
In the web service settings, find "Pre-Deploy Command" and set it to:
  node migrate.js

This runs migrations before each new version starts serving traffic.

STEP 5 — DEPLOY AND VERIFY
Press "Deploy". Render builds the app, runs migrations, and starts the server. Navigate to the generated URL (something like https://secure-notes-api.onrender.com) and check /health.

If the first deploy is slow, that is normal — Render is building the Docker image for the first time. Subsequent deploys are faster.

CONFIRMING SSL
Render automatically provides SSL for all web services. The URL you get (https://...) is already secure. No SSL configuration is needed in your app — Render's load balancer handles TLS termination before traffic reaches your Node.js process.

This means your Node.js app only ever sees plain HTTP internally (from the load balancer to your process). Do not add SSL/TLS handling inside the app itself on Render.

ENVIRONMENT-SPECIFIC CORS ORIGIN
Update your CORS config to accept both development and production origins:

  const allowedOrigins = process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',')
    : ['http://localhost:5173'];

  app.use(cors({
    origin: allowedOrigins,
    allowedHeaders: ['Content-Type', 'Authorization'],
  }));

Set CORS_ORIGIN in the Render dashboard:
  CORS_ORIGIN=https://your-frontend.onrender.com

If you have multiple allowed origins, separate them with commas. The split(',') above handles that.

CHOOSING BETWEEN RAILWAY AND RENDER
  Use Railway if:
    - You want the simplest setup (automatic DATABASE_URL linking)
    - You prefer credit-based pricing with no surprise bills
    - You want auto-deploy on push without extra configuration

  Use Render if:
    - You want separate control of the web service and database lifecycle
    - You are deploying multiple services that share one database
    - You prefer the Render dashboard UI

Both platforms are production-grade and support custom domains, SSL, and horizontal scaling. The skills are identical — the differences are in the dashboard workflow, not the code.`,
      quiz: [
        {
          question: 'Why does Render require you to manually copy the database URL as an environment variable, while Railway sets it automatically?',
          options: [
            'Render uses a different connection string format that Node.js cannot parse automatically',
            'Render keeps the web service and database as separate resources that you link explicitly by copying the External Database URL',
            'Automatic database linking is a paid feature on Render',
            'Render generates a new DATABASE_URL on every deploy, so it cannot be set in advance',
          ],
          answer: 1,
        },
        {
          question: 'What causes a "cold start" on Render\'s free web service tier?',
          options: [
            'The server restarts every time a new commit is pushed to GitHub',
            'The service spins down after 15 minutes of inactivity and takes 30-60 seconds to wake up on the next request',
            'Render limits free services to one request per minute, causing queuing delays',
            'Cold starts happen because Render compiles Node.js to machine code on the first request',
          ],
          answer: 1,
        },
        {
          question: 'On Render, your Node.js app only sees plain HTTP internally even though the site has an https:// URL. Why?',
          options: [
            'Render\'s free tier does not support TLS inside the container',
            'Render\'s load balancer handles TLS termination before traffic reaches the app process, so the app sees decrypted HTTP',
            'Node.js cannot handle TLS directly and requires a reverse proxy',
            'The https:// URL is a vanity URL — the actual traffic uses ws:// internally',
          ],
          answer: 1,
        },
        {
          question: 'You want to allow two frontend origins in CORS: the production URL and a staging URL. How should CORS_ORIGIN be set?',
          options: [
            'Set two separate environment variables: CORS_ORIGIN_1 and CORS_ORIGIN_2',
            'Set CORS_ORIGIN to a comma-separated string and split it in code: process.env.CORS_ORIGIN.split(",")',
            'Set CORS_ORIGIN to * to allow all origins when multiple are needed',
            'CORS does not support multiple origins — only one can be set per deployment',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 4,
        projectStepLabel: 'Update CORS to support multiple origins',
        prompt: 'Update the CORS configuration in server.js so it reads CORS_ORIGIN from process.env, splits on commas if multiple origins are provided, and falls back to ["http://localhost:5173"] if the variable is not set. Test that a single value and a comma-separated value both work.',
        starterCode: `// server.js — updated CORS config
require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const app = express();

// Replace the single-origin cors() call with one that:
// 1. Reads CORS_ORIGIN from process.env
// 2. Splits on ',' if multiple origins are provided
// 3. Falls back to ['http://localhost:5173'] if the variable is not set

app.use(cors({ /* ... */ }));

// Test: what does allowedOrigins contain when...
// CORS_ORIGIN is unset?
// CORS_ORIGIN=https://myapp.com?
// CORS_ORIGIN=https://myapp.com,https://staging.myapp.com?`,
        solution: `// server.js — updated CORS config
require('dotenv').config();
const express = require('express');
const cors    = require('cors');

const app = express();

const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',')
  : ['http://localhost:5173'];

app.use(cors({
  origin: allowedOrigins,
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// When CORS_ORIGIN is unset:
//   allowedOrigins = ['http://localhost:5173']

// When CORS_ORIGIN=https://myapp.com:
//   allowedOrigins = ['https://myapp.com']

// When CORS_ORIGIN=https://myapp.com,https://staging.myapp.com:
//   allowedOrigins = ['https://myapp.com', 'https://staging.myapp.com']`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 5 — PROCESS MANAGERS WITH PM2
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'deploy-5',
      title: 'Lesson 5: Process Managers with PM2',
      content: `PaaS platforms like Railway and Render manage your Node.js process for you. But if you deploy to a raw Linux virtual private server (VPS), you are responsible for keeping the process alive. That is what PM2 does.

WHAT PM2 SOLVES
If you start your app with node server.js on a VPS and then close the terminal, the process dies. If the app crashes, it stays down until you log back in and restart it manually.

PM2 is a process manager that:
  - Keeps the app running in the background (daemon mode)
  - Automatically restarts the app if it crashes
  - Restarts the app when the server reboots (startup script)
  - Provides log management and a live dashboard
  - Handles zero-downtime restarts for deploying updates

INSTALLING PM2
PM2 is a global tool — install it once per server:
  npm install -g pm2

Verify:
  pm2 --version

STARTING THE APP WITH PM2
  pm2 start server.js --name secure-notes

  --name        — a human-readable name for the process
  server.js     — the entry file (same as npm start runs)

PM2 immediately hands the process off to its daemon and returns control to the terminal. The app is now running in the background.

ESSENTIAL PM2 COMMANDS
  pm2 list                  — show all managed processes and their status
  pm2 logs secure-notes     — stream live logs (Ctrl+C to stop watching)
  pm2 logs secure-notes --lines 50  — show the last 50 log lines
  pm2 restart secure-notes  — restart the process (brief downtime)
  pm2 reload secure-notes   — zero-downtime restart (for clustered apps)
  pm2 stop secure-notes     — stop the process (does not remove it from the list)
  pm2 delete secure-notes   — stop and remove from the list
  pm2 monit                 — interactive dashboard showing CPU and memory

RESTARTING AFTER A SERVER REBOOT
PM2's process list lives in memory — it is lost when the server reboots. The startup script writes PM2 to the system's service manager so it restores all processes automatically on boot:

  pm2 startup
  # PM2 prints a command for you to copy and run as root — copy and run it
  sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u ubuntu --hp /home/ubuntu

Then save the current process list:
  pm2 save

After this, PM2 starts automatically on reboot and restores your app.

THE ECOSYSTEM FILE
For more than one app, or to pass environment variables and cluster settings, use an ecosystem.config.js file:

  // ecosystem.config.js
  module.exports = {
    apps: [
      {
        name:         'secure-notes',
        script:       'server.js',
        instances:    'max',       // one process per CPU core
        exec_mode:    'cluster',   // Node.js cluster mode
        env: {
          NODE_ENV:   'development',
          PORT:       3000,
        },
        env_production: {
          NODE_ENV:   'production',
          PORT:       8080,
        },
      },
    ],
  };

Start with the production environment:
  pm2 start ecosystem.config.js --env production

Cluster mode runs one Node.js process per CPU core. PM2 load-balances requests across them, using all available CPU capacity. Zero-downtime restarts reload one worker at a time.

DEPLOYING UPDATES WITH PM2
When you push a new version of the app to the VPS:
  git pull origin main
  npm install --omit=dev
  node migrate.js
  pm2 reload secure-notes

pm2 reload (not restart) performs a rolling restart — in cluster mode it restarts one worker at a time so there is no gap in service.

ENVIRONMENT VARIABLES WITH PM2
Do not use a .env file on a VPS. Instead, set variables directly in the ecosystem file (for non-secret config) or export them in the system environment:

  export JWT_SECRET=your64charsecret
  export REFRESH_SECRET=yourdifferent64charsecret
  export DATABASE_URL=postgresql://...
  pm2 start ecosystem.config.js --env production

For persistence across reboots, add the exports to /etc/environment or the user's ~/.bashrc.`,
      quiz: [
        {
          question: 'What happens to a Node.js process started with "node server.js" if the terminal session is closed on a VPS?',
          options: [
            'It continues running because Node.js detaches from the terminal automatically',
            'It is paused and resumes the next time someone logs in',
            'It terminates because the process is attached to the terminal session',
            'It moves to background mode and PM2 takes over automatically',
          ],
          answer: 2,
        },
        {
          question: 'What is the difference between "pm2 restart" and "pm2 reload"?',
          options: [
            'restart is for crashes; reload is for planned shutdowns',
            'restart causes brief downtime by killing and restarting all workers at once; reload does a rolling restart one worker at a time with no downtime',
            'reload also runs npm install; restart does not',
            'There is no functional difference — they are aliases',
          ],
          answer: 1,
        },
        {
          question: 'What must you run after "pm2 startup" to make sure your apps survive a server reboot?',
          options: [
            'pm2 save — this writes the current process list to disk so PM2 can restore it after rebooting',
            'pm2 freeze — this locks the process list so it cannot be changed',
            'pm2 persist — this enables the automatic restart feature',
            'Nothing — pm2 startup handles everything automatically',
          ],
          answer: 0,
        },
        {
          question: 'What does setting "instances: max" and "exec_mode: cluster" in an ecosystem file do?',
          options: [
            'It runs the app in a Docker container with the maximum available memory',
            'It starts one Node.js process per CPU core and load-balances requests across them, using all available CPU capacity',
            'It enables auto-scaling to add more servers when CPU usage is high',
            'It limits the app to one instance to prevent race conditions in the database',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 5,
        projectStepLabel: 'Write an ecosystem.config.js for the Secure Notes API',
        prompt: 'Create ecosystem.config.js for the Secure Notes API. Configure it to run server.js, name the process "secure-notes", use cluster mode with max instances, and define two environments: development (NODE_ENV=development, PORT=3000) and production (NODE_ENV=production, PORT=8080). Include the pm2 commands to start, view logs, and reload in comments.',
        starterCode: `// ecosystem.config.js
module.exports = {
  apps: [
    {
      // name: 'secure-notes'
      // script: entry file
      // instances: use all CPU cores
      // exec_mode: 'cluster'
      // env: development settings
      // env_production: production settings
    },
  ],
};

// Commands to run this:
// Start in production:  pm2 start ecosystem.config.js --env production
// View logs:            pm2 logs secure-notes
// Reload (no downtime): pm2 reload secure-notes
// Save process list:    pm2 save`,
        solution: `// ecosystem.config.js
module.exports = {
  apps: [
    {
      name:      'secure-notes',
      script:    'server.js',
      instances: 'max',
      exec_mode: 'cluster',
      env: {
        NODE_ENV: 'development',
        PORT:     3000,
      },
      env_production: {
        NODE_ENV: 'production',
        PORT:     8080,
      },
    },
  ],
};

// Start in production:  pm2 start ecosystem.config.js --env production
// View logs:            pm2 logs secure-notes
// Reload (no downtime): pm2 reload secure-notes
// Save process list:    pm2 save`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 6 — DOCKER BASICS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'deploy-6',
      title: 'Lesson 6: Docker Basics',
      content: `Docker packages an application and everything it needs — the runtime, libraries, and configuration — into a single portable unit called a container. A container runs identically on your laptop, a VPS, or any cloud provider. "It works on my machine" stops being a valid excuse once everything is in a container.

WHAT DOCKER SOLVES
Without Docker:
  - You install Node.js v20 locally; the VPS runs v18 — subtle bugs appear
  - Your teammate's PostgreSQL version differs from production — query behaviour differs
  - Deploying means running npm install on the server and hoping all system dependencies are there

With Docker:
  - The container includes the exact Node.js version, all packages, and the app
  - The container is built once and runs anywhere Docker is installed
  - The database version is pinned in docker-compose.yml

KEY CONCEPTS
  Image — a snapshot of everything needed to run the app: OS base, Node.js, app files, packages
  Container — a running instance of an image (like a process from an executable)
  Dockerfile — the script that describes how to build an image
  docker-compose — a tool for running multiple containers together (app + database)
  Registry — a place to store images (Docker Hub, GitHub Container Registry, Railway's internal registry)

THE DOCKERFILE
A Dockerfile lives in the project root and describes how to build the image:

  # Dockerfile
  FROM node:20-alpine

  WORKDIR /app

  COPY package*.json ./
  RUN npm install --omit=dev

  COPY . .

  EXPOSE 3000

  CMD ["node", "server.js"]

Line by line:
  FROM node:20-alpine     — start from the official Node 20 image based on Alpine Linux (small footprint)
  WORKDIR /app            — all subsequent commands run in /app inside the container
  COPY package*.json ./   — copy package.json and package-lock.json first (before the app code)
  RUN npm install --omit=dev — install dependencies (this layer is cached if packages did not change)
  COPY . .                — copy the rest of the app code
  EXPOSE 3000             — document that the app listens on 3000 (does not publish the port)
  CMD ["node","server.js"]— the command to start the app

THE .dockerignore FILE
Exclude files that should not go into the image — same idea as .gitignore:

  node_modules
  .env
  .git
  *.log
  npm-debug.log

Without .dockerignore, Docker copies your local node_modules into the image, overwriting the ones npm install just built correctly for the container's OS.

BUILDING AND RUNNING THE IMAGE
  # Build the image (run from the project root where Dockerfile lives)
  docker build -t secure-notes .

  # Run the container
  docker run \
    -p 3000:3000 \
    -e NODE_ENV=development \
    -e JWT_SECRET=devsecret \
    -e REFRESH_SECRET=devrefreshsecret \
    -e DATABASE_URL=postgresql://postgres:password@host.docker.internal:5432/securenotes \
    secure-notes

  -p 3000:3000           — map host port 3000 to container port 3000
  -e KEY=VALUE           — set environment variables inside the container
  host.docker.internal   — the hostname that resolves to your laptop from inside a container

DOCKER COMPOSE FOR LOCAL DEVELOPMENT
Running the app and a PostgreSQL database together is where docker-compose shines. Create docker-compose.yml in the project root:

  # docker-compose.yml
  services:

    db:
      image: postgres:16-alpine
      environment:
        POSTGRES_USER:     postgres
        POSTGRES_PASSWORD: password
        POSTGRES_DB:       securenotes
      ports:
        - "5432:5432"
      volumes:
        - pgdata:/var/lib/postgresql/data

    app:
      build: .
      ports:
        - "3000:3000"
      environment:
        NODE_ENV:         development
        DATABASE_URL:     postgresql://postgres:password@db:5432/securenotes
        JWT_SECRET:       devsecret
        REFRESH_SECRET:   devrefreshsecret
      depends_on:
        - db

  volumes:
    pgdata:

The db hostname in DATABASE_URL matches the service name in docker-compose.yml. Docker's internal network resolves it.

DOCKER COMPOSE COMMANDS
  docker compose up          — start all services (Ctrl+C to stop)
  docker compose up -d       — start in detached (background) mode
  docker compose down        — stop and remove containers (data persists in the volume)
  docker compose down -v     — also delete the volume (erases database data)
  docker compose logs app    — view app container logs
  docker compose exec app sh — open a shell inside the running app container

RUN MIGRATIONS WITH DOCKER COMPOSE
Add a one-off migration step before the app starts:

  docker compose run --rm app node migrate.js

--rm removes the temporary container once the command finishes.

WHAT DOCKER IS NOT NEEDED FOR
For the Railway and Render deployments from lessons 3 and 4, Docker is optional — both platforms can build a container from a Dockerfile automatically, but you do not have to use one. The PaaS platforms handle containerisation behind the scenes. Docker is most valuable when deploying to a VPS or when you need a consistent local dev environment across a team.`,
      quiz: [
        {
          question: 'Why should you copy package*.json and run npm install BEFORE copying the rest of the app code in a Dockerfile?',
          options: [
            'npm install must run before any JavaScript files are present in the working directory',
            'Docker caches each layer — if only app code changed and packages did not, the cached npm install layer is reused, making rebuilds faster',
            'The COPY command cannot copy JavaScript files and JSON files in the same instruction',
            'Running npm install after copying all files causes a permissions error on Linux',
          ],
          answer: 1,
        },
        {
          question: 'What does the -p 3000:3000 flag do in docker run?',
          options: [
            'It tells Docker to allocate 3000 MB of memory to the container',
            'It maps port 3000 on your host machine to port 3000 inside the container so you can reach the app at localhost:3000',
            'It opens port 3000 in the container\'s firewall',
            'It sets the number of parallel requests the container will accept',
          ],
          answer: 1,
        },
        {
          question: 'In docker-compose.yml, the app service sets DATABASE_URL with hostname "db". How does the app container resolve that hostname?',
          options: [
            '"db" is a reserved alias that always resolves to localhost inside Docker',
            'Docker Compose creates an internal network where each service is reachable by its service name',
            'You must add "db" to the app container\'s /etc/hosts file manually',
            '"db" resolves because the database container\'s POSTGRES_DB is set to the same value',
          ],
          answer: 1,
        },
        {
          question: 'What is the purpose of the volumes section in docker-compose.yml?',
          options: [
            'It limits how much disk space each container can use',
            'It mounts a persistent volume for the database so data survives stopping and restarting the containers',
            'It shares the app source code between the host and the container for live reloading',
            'It backs up the database to S3 automatically',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 6,
        projectStepLabel: 'Write the Dockerfile and docker-compose.yml',
        prompt: 'Create a Dockerfile that builds the Secure Notes API using node:20-alpine, installs only production dependencies, and starts with node server.js. Create a .dockerignore that excludes node_modules, .env, and .git. Create docker-compose.yml that starts both the app and a postgres:16-alpine database, with DATABASE_URL wired from the app to the db service.',
        starterCode: `# Dockerfile
# 1. Start from node:20-alpine
# 2. Set working directory to /app
# 3. Copy package files, run npm install --omit=dev
# 4. Copy the rest of the app
# 5. EXPOSE 3000
# 6. CMD to start server.js


# ─────────────────────────────────────
# .dockerignore
# Exclude: node_modules, .env, .git, *.log


# ─────────────────────────────────────
# docker-compose.yml
# Services:
#   db: postgres:16-alpine with POSTGRES_USER, PASSWORD, DB and a named volume
#   app: build from current directory, PORT 3000, DATABASE_URL pointing to db service
#        depends_on: db`,
        solution: `# Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]


# ─────────────────────────────────────
# .dockerignore
node_modules
.env
.git
*.log


# ─────────────────────────────────────
# docker-compose.yml
services:

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER:     postgres
      POSTGRES_PASSWORD: password
      POSTGRES_DB:       securenotes
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      NODE_ENV:         development
      DATABASE_URL:     postgresql://postgres:password@db:5432/securenotes
      JWT_SECRET:       devsecret
      REFRESH_SECRET:   devrefreshsecret
    depends_on:
      - db

volumes:
  pgdata:`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 7 — GITHUB ACTIONS CI/CD
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'deploy-7',
      title: 'Lesson 7: GitHub Actions CI/CD',
      content: `Continuous Integration (CI) means running your tests automatically on every code change so bugs are caught before they reach production. Continuous Deployment (CD) means automatically deploying to production when tests pass on the main branch.

Together they create a safety net: broken code is blocked from deploying and working code ships without manual steps.

GITHUB ACTIONS OVERVIEW
GitHub Actions runs workflows defined in YAML files in the .github/workflows/ directory of your repository. Workflows are triggered by events — a push, a pull request, a schedule.

A workflow contains one or more jobs. Each job runs on a virtual machine (called a runner) and contains a sequence of steps.

THE CI WORKFLOW — TEST ON EVERY PUSH
Create .github/workflows/ci.yml:

  name: CI

  on:
    push:
      branches: ["**"]          # run on every branch
    pull_request:
      branches: [main]           # also run on pull requests targeting main

  jobs:
    test:
      runs-on: ubuntu-latest

      steps:
        - name: Check out code
          uses: actions/checkout@v4

        - name: Set up Node.js
          uses: actions/setup-node@v4
          with:
            node-version: "20"
            cache: "npm"          # cache node_modules between runs

        - name: Install dependencies
          run: npm ci             # ci is stricter than install — uses exact lock file

        - name: Run tests
          run: npm test

This workflow:
  1. Triggers on any push to any branch and on pull requests to main
  2. Checks out the code on a fresh Ubuntu machine
  3. Installs Node.js 20 with npm cache enabled (faster subsequent runs)
  4. Runs npm ci (the CI-safe version of npm install — fails if lock file is out of sync)
  5. Runs npm test

If any step fails, GitHub marks the commit with a red X and blocks the pull request from merging (if you have branch protection rules set).

npm ci VS npm install
  npm install — installs packages, can update package-lock.json
  npm ci      — installs exactly what is in package-lock.json, fails if they disagree
               — always deletes node_modules before installing
               — faster on CI because it skips the dependency resolution step

Always use npm ci in CI/CD pipelines.

ADDING A TEST DATABASE
Your tests may need a real database. GitHub Actions can run a PostgreSQL service container alongside your test job:

  jobs:
    test:
      runs-on: ubuntu-latest

      services:
        postgres:
          image: postgres:16-alpine
          env:
            POSTGRES_USER:     postgres
            POSTGRES_PASSWORD: testpassword
            POSTGRES_DB:       securenotes_test
          ports:
            - 5432:5432
          options: >-
            --health-cmd pg_isready
            --health-interval 10s
            --health-timeout 5s
            --health-retries 5

      env:
        DATABASE_URL: postgresql://postgres:testpassword@localhost:5432/securenotes_test
        JWT_SECRET:   test-secret-ci-only
        REFRESH_SECRET: test-refresh-secret-ci-only
        NODE_ENV:     test

      steps:
        - uses: actions/checkout@v4
        - uses: actions/setup-node@v4
          with: { node-version: "20", cache: "npm" }
        - run: npm ci
        - run: node migrate.js    # run migrations against the test database
        - run: npm test

The health check options ensure GitHub Actions waits for PostgreSQL to be ready before running tests.

THE CD WORKFLOW — DEPLOY ON MERGE TO MAIN
Railway and Render both support auto-deploy on push — if you connected your GitHub repo in lessons 3 and 4, they already deploy automatically. The CI workflow above is enough to gate those deploys with tests.

For more control — or when deploying to a VPS with PM2 — add an explicit deploy step:

  name: CI/CD

  on:
    push:
      branches: [main]

  jobs:
    deploy:
      runs-on: ubuntu-latest
      needs: test            # only deploy if tests pass
      if: github.ref == 'refs/heads/main'

      steps:
        - uses: actions/checkout@v4

        - name: Deploy to Railway
          run: npx @railway/cli up --service secure-notes
          env:
            RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}

GITHUB SECRETS
Deployment credentials (API tokens, passwords) must not be in the workflow file — they would be visible in the repository. Store them in GitHub Secrets:
  - Navigate to your repository → Settings → Secrets and variables → Actions
  - Press "New repository secret"
  - Name: RAILWAY_TOKEN (or RENDER_API_KEY, etc.)
  - Value: the token from Railway's account settings

Reference secrets in workflows with ${{ secrets.SECRET_NAME }}.

BRANCH PROTECTION RULES
To enforce that tests must pass before merging, enable branch protection:
  - Navigate to repository → Settings → Branches → Add rule
  - Branch name pattern: main
  - Enable "Require status checks to pass before merging"
  - Select the "test" job from your CI workflow

Now no pull request can be merged to main unless the CI workflow passes.`,
      quiz: [
        {
          question: 'What is the difference between npm install and npm ci?',
          options: [
            'npm ci is an alias for npm install --clean and behaves identically',
            'npm ci installs exactly what is in package-lock.json and fails if the lock file is out of sync, making it safer for CI environments',
            'npm ci skips installing devDependencies automatically',
            'npm install is for local development; npm ci only works in Docker containers',
          ],
          answer: 1,
        },
        {
          question: 'What does "needs: test" do in a GitHub Actions CD job?',
          options: [
            'It runs the test job and the deploy job in parallel to save time',
            'It makes the deploy job wait for the test job to finish and only run if the test job succeeded',
            'It imports the test results from the test job into the deploy job\'s environment',
            'It is a documentation comment — "needs" has no functional effect in GitHub Actions',
          ],
          answer: 1,
        },
        {
          question: 'Why should a Railway API token be stored in GitHub Secrets rather than directly in the workflow YAML file?',
          options: [
            'GitHub Actions cannot read values from YAML files directly',
            'Workflow YAML files are committed to the repository and visible to anyone with read access — secrets must not be in source control',
            'Railway tokens are too long to fit in a YAML value field',
            'Secrets stored in YAML expire after 24 hours; GitHub Secrets do not',
          ],
          answer: 1,
        },
        {
          question: 'What do branch protection rules enforce when combined with a CI workflow?',
          options: [
            'They prevent anyone except the repository owner from pushing to main',
            'They require CI status checks to pass before a pull request can be merged, blocking broken code from reaching main',
            'They automatically revert commits to main that cause test failures',
            'They encrypt the main branch so only authorised runners can read it',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 7,
        projectStepLabel: 'Write a CI workflow with a test database',
        prompt: 'Create .github/workflows/ci.yml. It should trigger on push to any branch and on pull requests to main. The test job should run on ubuntu-latest, start a postgres:16-alpine service container on port 5432, set DATABASE_URL and JWT_SECRET as env vars, install dependencies with npm ci, run migrations, then run npm test.',
        starterCode: `# .github/workflows/ci.yml
name: CI

on:
  # Trigger on push to any branch
  # Trigger on pull requests targeting main

jobs:
  test:
    runs-on: ubuntu-latest

    services:
      # postgres service container
      # image: postgres:16-alpine
      # env: POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB
      # ports: 5432:5432
      # health check options

    env:
      # DATABASE_URL pointing to the service container
      # JWT_SECRET (a test-only value is fine here)
      # REFRESH_SECRET
      # NODE_ENV: test

    steps:
      # 1. Check out code
      # 2. Set up Node.js 20 with npm cache
      # 3. npm ci
      # 4. Run migrations
      # 5. npm test`,
        solution: `# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: ["**"]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest

    services:
      postgres:
        image: postgres:16-alpine
        env:
          POSTGRES_USER:     postgres
          POSTGRES_PASSWORD: testpassword
          POSTGRES_DB:       securenotes_test
        ports:
          - 5432:5432
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5

    env:
      DATABASE_URL:    postgresql://postgres:testpassword@localhost:5432/securenotes_test
      JWT_SECRET:      test-secret-ci-only
      REFRESH_SECRET:  test-refresh-secret-ci-only
      NODE_ENV:        test

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "npm"

      - run: npm ci

      - run: node migrate.js

      - run: npm test`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 8 — MONITORING AND LOGS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'deploy-8',
      title: 'Lesson 8: Monitoring and Logs',
      content: `Deploying is not the finish line — it is the starting line for keeping an application healthy. Knowing how to read logs, interpret health signals, and respond to failures is what separates a deployed app from a production app.

WHAT TO CHECK IMMEDIATELY AFTER A DEPLOY
  1. Navigate to GET /health — confirm { "status": "ok", "database": "connected" }
  2. Run a test registration and login against the live URL
  3. Check the platform logs for startup errors (port conflicts, missing env vars, failed migrations)
  4. Verify the database has the correct tables: connect with psql and run \\dt

If any of these fail, roll back immediately (see below).

READING LOGS
Every console.log, console.error, and unhandled rejection in your Node.js code appears in the platform logs.

Railway:
  Navigate to your service → Deployments → select the latest deploy → Logs tab
  Or press the "Logs" button in the top navigation of the service view

Render:
  Navigate to your web service → Logs tab
  Logs stream in real time

PM2 (VPS):
  pm2 logs secure-notes          — stream live logs
  pm2 logs secure-notes --lines 200  — last 200 lines
  ~/.pm2/logs/secure-notes-out.log   — stdout log file
  ~/.pm2/logs/secure-notes-error.log — stderr log file

What to look for in logs:
  Startup messages    — "Database connected", "Server on port 8080"
  Crash messages      — uncaught exceptions, unhandled promise rejections
  Auth failures       — 401 errors from unexpected sources (possible attack)
  Slow queries        — requests taking 5+ seconds (database issue or missing index)
  Rate limit hits     — many 429 responses from one IP (possible attack or misbehaving client)

STRUCTURED LOGGING
Plain console.log('User logged in') is hard to search when you have thousands of log lines. Structured logging writes JSON so logs can be queried and filtered:

  console.log(JSON.stringify({
    event:   'user.login',
    userId:  user.id,
    email:   user.email,
    ip:      req.ip,
    time:    new Date().toISOString(),
  }));

Log libraries like pino or winston do this automatically:
  npm install pino

  const pino = require('pino');
  const logger = pino();

  logger.info({ userId: user.id, event: 'login' }, 'User logged in');
  // Output: {"level":30,"time":1700000000000,"userId":1,"event":"login","msg":"User logged in"}

UPTIME MONITORING
An uptime monitor pings your /health endpoint every few minutes and alerts you if it fails. Free options:
  - UptimeRobot (uptimerobot.com) — monitors up to 50 URLs free, 5-minute check interval
  - Better Uptime (betteruptime.com) — 10 monitors free, 3-minute check interval

Configure the monitor to call GET /health and expect a 200 response. Set an alert to email or SMS you if it returns anything else.

A secondary benefit on Render's free tier: the regular health checks prevent the service from spinning down.

ROLLBACK STRATEGIES

Railway:
  Navigate to Deployments → find the previous successful deploy → press "Redeploy"
  Railway keeps every deploy available for rollback with one press.

Render:
  Navigate to your web service → Deploys → select the previous deploy → "Rollback to this deploy"

PM2 on VPS:
  git log --oneline        — find the last working commit hash
  git checkout <hash>      — switch to it
  npm install --omit=dev
  node migrate.js
  pm2 reload secure-notes

The database: be careful with rollbacks after a schema migration. If the new code added a column, rolling back the code while leaving the new column in place is usually safe. If the migration dropped a column, the old code will fail because the column is gone. Always write additive migrations (add columns, add tables) rather than destructive ones (drop columns) so rollbacks remain safe.

PERFORMANCE MONITORING
Watch these metrics in the platform dashboard or with pm2 monit:
  Response time     — P95 (95th percentile) under 300ms is healthy for a small API
  Error rate        — above 1% errors is a signal to investigate
  Memory usage      — a gradual increase over hours or days suggests a memory leak
  CPU usage         — consistent 90%+ means the app needs to scale or a query is unoptimised

WHAT YOU HAVE SHIPPED
Across the Node.js, Authentication, PostgreSQL, and Deployment modules you have built and deployed a full-stack API:
  - Express server with structured routing and security headers
  - JWT-based authentication with bcrypt, protected routes, and refresh tokens
  - PostgreSQL database with schema migrations and parameterized queries
  - Security hardening: helmet, CORS, rate limiting, environment secrets
  - Health endpoint and production error handling
  - Deployed to Railway (or Render) with automated migrations on deploy
  - GitHub Actions CI/CD running tests on every push
  - Monitoring via uptime checks and log reading

This is the complete backend foundation used in real production applications.`,
      quiz: [
        {
          question: 'What is the first thing you should check immediately after a successful deployment?',
          options: [
            'The package.json version number to confirm the right code was deployed',
            'GET /health to confirm the app started and can reach the database',
            'The git log on the server to verify the latest commit was deployed',
            'The npm audit output to check for new dependency vulnerabilities',
          ],
          answer: 1,
        },
        {
          question: 'What advantage does structured (JSON) logging have over plain console.log strings?',
          options: [
            'JSON logs are compressed automatically, reducing storage costs',
            'JSON logs can be queried and filtered by field — finding all logs for a specific user ID or event type is fast and accurate',
            'JSON logs are written to a separate file from error logs, making them easier to tail',
            'JSON is the only log format that Railway and Render can display',
          ],
          answer: 1,
        },
        {
          question: 'You deployed a migration that added a new column, then discovered a bug and need to roll back the code. Is it safe to roll back?',
          options: [
            'No — rolling back any code after a migration always corrupts the database',
            'Yes — adding a column is an additive change; the old code will simply ignore the new column, so rolling back the app code is safe',
            'Only if you first run a reverse migration to remove the column',
            'Only on Railway — Render does not support rollbacks after migrations',
          ],
          answer: 1,
        },
        {
          question: 'What does a gradual increase in memory usage over several hours indicate?',
          options: [
            'The app is receiving more traffic than usual and needs horizontal scaling',
            'A potential memory leak — objects are being created but never released, causing memory to grow until the process crashes',
            'The PostgreSQL connection pool is growing to accommodate more simultaneous users',
            'npm packages are loading lazily and consuming memory as more routes are accessed',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 8,
        projectStepLabel: 'Add structured logging and set up uptime monitoring',
        prompt: 'Install pino and add structured logging to auth.js: log a successful login event with { event: "user.login", userId, ip: req.ip } and a failed login attempt with { event: "user.login.failed", email, ip: req.ip }. Then describe (in comments) the steps to set up a free UptimeRobot monitor for the /health endpoint.',
        starterCode: `// auth.js — add structured logging to the login route
const pino   = require('pino');
const logger = pino();

// In the login route, after successful authentication:
// logger.info({ ... }, 'User logged in')

// After a failed authentication attempt:
// logger.warn({ ... }, 'Failed login attempt')

// ─────────────────────────────────────
// uptime-monitor-setup.md (write as comments)
// Steps to set up UptimeRobot for GET /health:

// 1.
// 2.
// 3.
// 4.
// 5.`,
        solution: `// auth.js — structured logging added to login route
const pino   = require('pino');
const logger = pino();

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email and password are required' });

    const user        = await usersDb.findByEmail(email);
    const hashToCheck = user ? user.password_hash : DUMMY;
    const match       = await bcrypt.compare(password, hashToCheck);

    if (!user || !match) {
      logger.warn({ event: 'user.login.failed', email, ip: req.ip }, 'Failed login attempt');
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    logger.info({ event: 'user.login', userId: user.id, ip: req.ip }, 'User logged in');

    const accessToken  = jwt.sign({ sub: user.id }, process.env.JWT_SECRET,     { expiresIn: '15m' });
    const refreshToken = jwt.sign({ sub: user.id }, process.env.REFRESH_SECRET, { expiresIn: '7d'  });
    res.json({ accessToken, refreshToken });
  } catch (err) { next(err); }
});

// ─────────────────────────────────────
// Steps to set up UptimeRobot for GET /health:

// 1. Navigate to uptimerobot.com and create a free account.
// 2. Press "Add New Monitor".
// 3. Set Monitor Type to "HTTPS".
// 4. Set the URL to https://your-app.up.railway.app/health
// 5. Set the Monitoring Interval to 5 minutes.
// 6. Under Alert Contacts, add your email address.
// 7. Press "Create Monitor".
// UptimeRobot will now ping /health every 5 minutes and email you if it returns anything other than 200.`,
      },
    },
  ],
};

window.deploymentModule = deploymentModule;
