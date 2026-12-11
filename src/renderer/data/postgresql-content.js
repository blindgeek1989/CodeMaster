'use strict';

const postgresqlModule = {
  id: 'postgresql',
  title: 'PostgreSQL & Real Databases',
  description: 'The in-memory arrays and JSON files from previous modules are fine for learning, but they lose all data when the server restarts. PostgreSQL is a production-grade relational database used by companies of every size. This module teaches you to replace temporary storage with a real database — connecting Node.js to PostgreSQL, writing safe parameterized queries, designing schemas with relationships, and configuring a database for deployment.',
  objectives: [
    'Explain what PostgreSQL offers over in-memory or JSON-file storage',
    'Connect a Node.js application to PostgreSQL using the pg library and a connection pool',
    'Write parameterized queries that prevent SQL injection',
    'Design a schema with tables, data types, constraints, and foreign keys',
    'Execute INSERT, SELECT, UPDATE, and DELETE queries from Node.js route handlers',
    'Query related data across tables using JOIN from within Node.js',
    'Replace the in-memory user and notes stores from the auth module with PostgreSQL tables',
    'Configure a DATABASE_URL environment variable for local development and production deployment',
  ],
  goals: [
    'Install the pg package and create a connection pool using a DATABASE_URL',
    'Run a parameterized SELECT query and return the results as JSON',
    'Run a parameterized INSERT query and return the newly created row',
    'Write a migration SQL file that creates the users and notes tables with correct constraints',
    'Join users and notes in a single query and shape the result for an API response',
    'Update the register and login routes to read from and write to the users table',
    'Update the notes routes to scope reads and writes to the authenticated user via owner_id',
    'Confirm the database connection closes cleanly when the server shuts down',
  ],
  project: {
    name: 'Secure Notes API — PostgreSQL Edition',
    description: 'Upgrade the Secure Notes API from the Authentication module to use PostgreSQL for persistent user and notes storage.',
  },
  lessons: [
    // ─────────────────────────────────────────────────────────────────
    // LESSON 1 — FROM JSON FILES TO POSTGRESQL
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'pg-1',
      title: 'Lesson 1: From JSON Files to PostgreSQL',
      content: `The Node.js module stored notes in a JSON file. The Authentication module stored users in a plain JavaScript array. Both approaches have the same problem: data is either lost when the server restarts (array) or becomes a bottleneck under any real load (JSON file).

WHAT IS WRONG WITH JSON FILES AS A DATABASE?
  - Concurrent writes corrupt data — two requests writing at the same time overwrite each other
  - No querying — to find one record you read the entire file
  - No relationships — linking users to notes requires manual ID matching in JavaScript
  - No transactions — if a write fails halfway, the file is broken
  - No indexes — finding a user by email requires scanning every record

A real database solves all of these.

WHAT POSTGRESQL GIVES YOU
PostgreSQL is a relational database — it stores data in tables of rows and columns, enforces types and constraints, and lets you query across related tables efficiently.

  Persistence       — data survives server restarts (and crashes, if configured correctly)
  Concurrency       — multiple requests can read and write simultaneously without corruption
  Querying          — SQL lets you filter, sort, aggregate, and join in one round trip
  Constraints       — the database enforces rules (NOT NULL, UNIQUE, FOREIGN KEY) so invalid data never enters
  Transactions      — a group of operations either all succeed or all roll back
  Indexes           — fast lookups on any column, even with millions of rows

PostgreSQL is free, open-source, and runs on every major platform.

HOW THE DATA LAYER CHANGES
Before (in-memory):
  const users = [];
  users.find(u => u.email === email)
  users.push(newUser)

After (PostgreSQL):
  const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  const user = rows[0] || null;
  await pool.query('INSERT INTO users (email, password_hash) VALUES ($1, $2)', [email, hash]);

The auth and route logic stays the same. Only the data-access lines change.

INSTALLING POSTGRESQL LOCALLY
Windows (via installer):
  1. Download from postgresql.org/download — choose the Windows installer
  2. Run the installer — accept all defaults, note the password you set for the postgres user
  3. The installer adds psql (the command-line client) and pgAdmin (a GUI tool)

Mac (via Homebrew):
  brew install postgresql@16
  brew services start postgresql@16

Linux (Ubuntu/Debian):
  sudo apt install postgresql postgresql-contrib
  sudo systemctl start postgresql

After installation, verify:
  psql --version
  # Should print: psql (PostgreSQL) 16.x

CREATING A DATABASE FOR THE PROJECT
Open psql (the PostgreSQL command-line tool):
  psql -U postgres

Then run:
  CREATE DATABASE securenotes;
  \\c securenotes     -- connect to it
  \\q               -- quit

You now have an empty database called securenotes ready for tables.

THE CONNECTION STRING
PostgreSQL connections use a URL format called a connection string:

  postgresql://username:password@host:port/database

For local development this looks like:
  postgresql://postgres:yourpassword@localhost:5432/securenotes

Store this in .env:
  DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/securenotes

Never hardcode the connection string in source files — it contains a password.

INSTALLING THE pg PACKAGE
  npm install pg

pg is the official PostgreSQL client for Node.js. It is a low-level driver — it sends SQL to the database and returns the raw results. This is exactly what we want: no magic, full control.

There is no ORM (Object-Relational Mapper) in this module. ORMs can be useful but they hide what SQL is being generated, which makes debugging harder when things go wrong. Understanding the raw pg driver makes you effective with any tool built on top of it.`,
      quiz: [
        {
          question: 'What is the main problem with storing application data in a plain JavaScript array in memory?',
          options: [
            'Arrays cannot hold more than a few hundred items in Node.js',
            'Data is lost every time the server restarts because memory is not persistent',
            'JavaScript arrays are too slow for more than 10 concurrent users',
            'Arrays cannot store objects, only primitive values like strings and numbers',
          ],
          answer: 1,
        },
        {
          question: 'Which of these is a benefit that PostgreSQL provides over a JSON file used as a data store?',
          options: [
            'PostgreSQL files are human-readable in any text editor',
            'PostgreSQL does not require any server process to be running',
            'PostgreSQL handles concurrent writes safely, preventing data corruption',
            'PostgreSQL stores data in the same format as JavaScript objects',
          ],
          answer: 2,
        },
        {
          question: 'What does the DATABASE_URL environment variable contain?',
          options: [
            'The name of the database package to install with npm',
            'A connection string with the username, password, host, port, and database name',
            'The SQL query used to create the initial schema',
            'The URL of the PostgreSQL download page',
          ],
          answer: 1,
        },
        {
          question: 'Why does this module use the raw pg driver instead of an ORM like Sequelize or Prisma?',
          options: [
            'ORMs do not support PostgreSQL',
            'ORMs generate SQL that is not safe from injection attacks',
            'The raw driver provides full control and visibility into what SQL is being sent, making debugging easier',
            'ORMs require TypeScript and cannot be used in vanilla JavaScript projects',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 1,
        projectStepLabel: 'Install pg and test the connection',
        prompt: 'Install the pg package, then write a testConnection.js script that creates a Pool using DATABASE_URL from process.env, runs SELECT NOW() to fetch the current database time, logs the result, and then ends the pool.',
        starterCode: `// testConnection.js
require('dotenv').config();
const { Pool } = require('pg');

// Create a pool using process.env.DATABASE_URL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function testConnection() {
  // Run the query: SELECT NOW() AS current_time
  // Log the current_time value from the first row
  // End the pool so the script exits cleanly
}

testConnection();`,
        solution: `// testConnection.js
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function testConnection() {
  const result = await pool.query('SELECT NOW() AS current_time');
  console.log('Connected! Database time:', result.rows[0].current_time);
  await pool.end();
}

testConnection();`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 2 — CONNECTING NODE.JS TO POSTGRESQL
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'pg-2',
      title: 'Lesson 2: Connecting Node.js to PostgreSQL',
      content: `Connecting to a database properly means more than making a single connection work. In a real server you need to manage connections efficiently so they can be reused across many requests.

CLIENT VS POOL
The pg package gives you two ways to connect:

Client — a single dedicated connection:
  const { Client } = require('pg');
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();
  const result = await client.query('SELECT 1');
  await client.end();

Use Client when you need a single, one-off script (like a migration runner or the test script from lesson 1).

Pool — a managed group of connections:
  const { Pool } = require('pg');
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const result = await pool.query('SELECT 1');

Use Pool for your Express application. Here is why.

WHY A POOL?
Opening a database connection takes time — typically 50–100ms. If your server opens a new connection for every incoming HTTP request, that overhead adds to every response time.

A pool maintains a set of open connections and lends them out to queries. When a query finishes, the connection goes back into the pool rather than being closed. The next query gets it immediately.

Default pool settings in pg:
  max: 10         — keep at most 10 connections open
  idleTimeoutMs: 10000  — close a connection that has been idle for 10 seconds
  connectionTimeoutMs: 0 — wait indefinitely for a free connection (set a value in production)

For a small application the defaults are fine. You can override them:
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  });

THE DB MODULE — ONE POOL, SHARED EVERYWHERE
Create a single db.js module that exports the pool. Import it wherever you need to query:

  // db.js
  require('dotenv').config();
  const { Pool } = require('pg');

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  module.exports = pool;

Then in any route file:
  const pool = require('./db');
  const { rows } = await pool.query('SELECT * FROM notes');

This pattern ensures only one pool exists for the whole application, no matter how many files import db.js (Node.js caches modules after the first require).

RUNNING A QUERY
pool.query() returns a result object with these useful properties:

  result.rows       — array of row objects, e.g. [{ id: 1, email: 'alice@...' }]
  result.rowCount   — number of rows returned (or affected by INSERT/UPDATE/DELETE)
  result.fields     — metadata about each column (name, type OID)

  const result = await pool.query('SELECT id, email FROM users');
  console.log(result.rows);        // [{ id: 1, email: 'alice@example.com' }, ...]
  console.log(result.rowCount);    // 2

Getting a single row:
  const result = await pool.query('SELECT * FROM users WHERE id = $1', [userId]);
  const user = result.rows[0];     // undefined if not found

HANDLING CONNECTION ERRORS
Wrap queries in try/catch and pass errors to Express error middleware:

  router.get('/notes', async (req, res, next) => {
    try {
      const { rows } = await pool.query('SELECT * FROM notes WHERE owner_id = $1', [req.user.id]);
      res.json(rows);
    } catch (err) {
      next(err);  // Express error handler sends 500
    }
  });

For startup — if the database is unreachable, fail fast with a clear message:

  pool.connect()
    .then(client => {
      console.log('Database connected');
      client.release();
    })
    .catch(err => {
      console.error('Database connection failed:', err.message);
      process.exit(1);
    });

GRACEFUL SHUTDOWN
When the server stops (Ctrl+C or a signal from the OS), close the pool so connections are not left dangling:

  process.on('SIGINT', async () => {
    await pool.end();
    console.log('Database pool closed');
    process.exit(0);
  });

  process.on('SIGTERM', async () => {
    await pool.end();
    process.exit(0);
  });

ENVIRONMENT VARIABLE FORMATS
Different PostgreSQL hosting providers use slightly different DATABASE_URL formats:

  Local:    postgresql://postgres:password@localhost:5432/securenotes
  Railway:  postgresql://postgres:random@containers-us-west-99.railway.app:6578/railway
  Render:   postgresql://user:password@dpg-abc123.oregon-postgres.render.com/securenotes
  Supabase: postgresql://postgres:password@db.yourproject.supabase.co:5432/postgres

The pg Pool accepts all of these — no code changes needed between environments. Only the DATABASE_URL value changes.

SSL IN PRODUCTION
Most hosted PostgreSQL services require SSL. Add ssl: { rejectUnauthorized: false } when DATABASE_URL is a production URL:

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  });`,
      quiz: [
        {
          question: 'Why should an Express API use a Pool rather than a new Client for each request?',
          options: [
            'Pool supports more SQL features than Client does',
            'Pool reuses open connections across requests, avoiding the 50-100ms cost of opening a new connection every time',
            'Client connections are not safe for concurrent use, while Pool connections are',
            'Pool automatically retries failed queries, while Client does not',
          ],
          answer: 1,
        },
        {
          question: 'What does result.rows contain after calling pool.query()?',
          options: [
            'A single row object from the database',
            'A raw string of JSON returned by PostgreSQL',
            'An array of row objects, one per matching database record',
            'The number of rows that matched the query',
          ],
          answer: 2,
        },
        {
          question: 'What is the advantage of exporting the pool from a single db.js module instead of creating a new Pool in each file that needs it?',
          options: [
            'Each file gets its own independent set of connections, preventing conflicts',
            'Node.js caches the module so only one pool — and one set of connections — is created for the whole app',
            'db.js automatically configures SSL based on the environment',
            'It prevents the DATABASE_URL from being read more than once',
          ],
          answer: 1,
        },
        {
          question: 'What should your server do if the database is unreachable at startup?',
          options: [
            'Continue starting up and return 500 errors from every route until the database comes back',
            'Retry the connection every second indefinitely until it succeeds',
            'Log a clear error message and exit immediately so the problem is obvious',
            'Fall back to in-memory storage until the database becomes available',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 2,
        projectStepLabel: 'Create the shared db.js module',
        prompt: 'Create db.js that exports a single Pool configured from DATABASE_URL. Add a startup check that connects once to verify the database is reachable (releasing the client immediately after), and log "Database connected" on success or exit with code 1 on failure. Add SIGINT and SIGTERM handlers to close the pool gracefully.',
        starterCode: `// db.js
require('dotenv').config();
const { Pool } = require('pg');

// Create and export a pool using process.env.DATABASE_URL
// Add ssl: { rejectUnauthorized: false } when NODE_ENV === 'production'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // ssl config here
});

// Startup connectivity check:
// pool.connect() → log success + release client, or log error + process.exit(1)

// SIGINT and SIGTERM handlers:
// Close the pool, then exit

module.exports = pool;`,
        solution: `// db.js
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

pool.connect()
  .then(client => {
    console.log('Database connected');
    client.release();
  })
  .catch(err => {
    console.error('Database connection failed:', err.message);
    process.exit(1);
  });

process.on('SIGINT',  async () => { await pool.end(); process.exit(0); });
process.on('SIGTERM', async () => { await pool.end(); process.exit(0); });

module.exports = pool;`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 3 — PARAMETERIZED QUERIES & SQL INJECTION
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'pg-3',
      title: 'Lesson 3: Parameterized Queries and SQL Injection',
      content: `Before writing any real queries, you need to understand the most critical rule in database programming: never build SQL strings by concatenating user input. The attack that results from doing so is called SQL injection, and it has been in the OWASP Top 10 list of critical web vulnerabilities for over two decades.

WHAT IS SQL INJECTION?
Imagine a login query built by string concatenation:

  // DANGEROUS — never do this
  const sql = "SELECT * FROM users WHERE email = '" + email + "' AND password = '" + password + "'";

A normal user sends:
  email:    alice@example.com
  password: hunter2

The SQL becomes:
  SELECT * FROM users WHERE email = 'alice@example.com' AND password = 'hunter2'

That looks fine. But a malicious user sends:
  email:    anything' OR '1'='1
  password: anything

The SQL becomes:
  SELECT * FROM users WHERE email = 'anything' OR '1'='1' AND password = 'anything'

Because '1'='1' is always true, this query returns every user in the database. The attacker is now "logged in" as the first user, often an admin.

A more destructive example:
  email:    '; DROP TABLE users; --

The SQL becomes:
  SELECT * FROM users WHERE email = ''; DROP TABLE users; --' AND password = '...'

Two statements: the first returns nothing, the second deletes the entire users table.

PARAMETERIZED QUERIES — THE SAFE ALTERNATIVE
The pg library's answer is parameterized queries. Instead of building the SQL string yourself, you use $1, $2, $3 as placeholders and pass the actual values in a separate array:

  // SAFE
  const result = await pool.query(
    'SELECT * FROM users WHERE email = $1',
    [email]
  );

The email value is sent to PostgreSQL as a separate piece of data — not part of the SQL text. PostgreSQL treats it as a value, not code. No matter what the user types, it cannot change the structure of the query.

  Attacker sends:  anything' OR '1'='1
  PostgreSQL sees: look for email equal to the literal string "anything' OR '1'='1"
  Result:          0 rows — the attack does nothing

MULTIPLE PARAMETERS
Parameters are numbered starting at $1 and matched positionally to the values array:

  await pool.query(
    'INSERT INTO users (email, password_hash) VALUES ($1, $2)',
    [email, passwordHash]
  );

  await pool.query(
    'UPDATE notes SET text = $1, updated_at = NOW() WHERE id = $2 AND owner_id = $3',
    [newText, noteId, req.user.id]
  );

You can use a parameter more than once in the same query by repeating the same $n.

RETURNING DATA FROM INSERT
PostgreSQL's RETURNING clause lets you get the inserted row back without a second query:

  const result = await pool.query(
    'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, created_at',
    [email, passwordHash]
  );
  const newUser = result.rows[0];
  // { id: 42, email: 'alice@example.com', created_at: 2024-01-01T... }

This is cleaner than inserting and then immediately querying for the new ID.

WHAT PARAMETERIZED QUERIES DO NOT PROTECT AGAINST
Parameterized queries protect values — the data you are inserting or filtering on. They do not protect:
  - Table names and column names (these cannot be parameterized)
  - SQL keywords like ORDER BY direction (ASC/DESC)
  - Dynamic LIMIT and OFFSET values when passed as strings

If you ever need to build dynamic SQL for table or column names, use a strict allowlist:
  const ALLOWED_COLUMNS = ['email', 'created_at'];
  if (!ALLOWED_COLUMNS.includes(sortColumn)) {
    return res.status(400).json({ error: 'Invalid sort column' });
  }
  const sql = 'SELECT * FROM users ORDER BY ' + sortColumn;  // safe because of the allowlist check

NEVER use string concatenation with unsanitized user input.

A COMPLETE SAFE QUERY EXAMPLE
  async function findUserByEmail(email) {
    const result = await pool.query(
      'SELECT id, email, password_hash FROM users WHERE email = $1',
      [email.toLowerCase()]
    );
    return result.rows[0] || null;
  }

  async function createUser(email, passwordHash) {
    const result = await pool.query(
      'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email',
      [email.toLowerCase(), passwordHash]
    );
    return result.rows[0];
  }

These two functions replace the in-memory array operations from the auth module with safe, persistent database calls.`,
      quiz: [
        {
          question: 'What makes SQL injection possible when building queries with string concatenation?',
          options: [
            'String concatenation is slower than parameterized queries and times out',
            'User-supplied input is embedded directly into the SQL text, so it can contain SQL syntax that changes the query structure',
            'String concatenation does not encode special characters like quotes, causing syntax errors',
            'The pg library cannot handle strings longer than 255 characters',
          ],
          answer: 1,
        },
        {
          question: 'In the query pool.query("SELECT * FROM users WHERE id = $1", [userId]), what does $1 represent?',
          options: [
            'A PostgreSQL variable that must be declared with DECLARE before the query',
            'A placeholder that PostgreSQL replaces with the first value from the array, treating it as data not code',
            'A dollar-quoted string literal — a PostgreSQL alternative to single quotes',
            'The first column in the users table',
          ],
          answer: 1,
        },
        {
          question: 'What does the RETURNING clause do in an INSERT statement?',
          options: [
            'It rolls back the insert if a constraint is violated',
            'It returns the inserted row (or specified columns) in the query result, avoiding a second SELECT query',
            'It prevents duplicate rows by checking for existing records before inserting',
            'It logs the insertion to the PostgreSQL audit table',
          ],
          answer: 1,
        },
        {
          question: 'You need to let users sort a list by a column they choose. How should you handle the column name?',
          options: [
            'Pass the column name as a parameterized value: ORDER BY $1',
            'Use pg.escape() to sanitize the column name before concatenating',
            'Validate the column name against a strict allowlist of permitted column names before concatenating it into the SQL',
            'Wrap the column name in double quotes to prevent injection',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 3,
        projectStepLabel: 'Write safe parameterized query functions',
        prompt: 'Create db/users.js with four async functions: findByEmail(email), findById(id), createUser(email, passwordHash), and deleteUser(id). Every query must use parameterized placeholders. createUser should use RETURNING to return the new user without a second query.',
        starterCode: `// db/users.js
const pool = require('../db');

// Find a user by email (case-insensitive). Returns the user object or null.
async function findByEmail(email) {
  // SELECT id, email, password_hash, created_at FROM users WHERE email = $1
  // Return rows[0] or null
}

// Find a user by their numeric ID. Returns the user object or null.
async function findById(id) {
  // SELECT id, email, created_at FROM users WHERE id = $1
  // Return rows[0] or null
}

// Insert a new user and return the newly created row (id and email only).
async function createUser(email, passwordHash) {
  // INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email
  // Return rows[0]
}

// Delete a user by ID. Returns the number of deleted rows.
async function deleteUser(id) {
  // DELETE FROM users WHERE id = $1
  // Return rowCount
}

module.exports = { findByEmail, findById, createUser, deleteUser };`,
        solution: `// db/users.js
const pool = require('../db');

async function findByEmail(email) {
  const { rows } = await pool.query(
    'SELECT id, email, password_hash, created_at FROM users WHERE email = $1',
    [email.toLowerCase()]
  );
  return rows[0] || null;
}

async function findById(id) {
  const { rows } = await pool.query(
    'SELECT id, email, created_at FROM users WHERE id = $1',
    [id]
  );
  return rows[0] || null;
}

async function createUser(email, passwordHash) {
  const { rows } = await pool.query(
    'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email',
    [email.toLowerCase(), passwordHash]
  );
  return rows[0];
}

async function deleteUser(id) {
  const { rowCount } = await pool.query('DELETE FROM users WHERE id = $1', [id]);
  return rowCount;
}

module.exports = { findByEmail, findById, createUser, deleteUser };`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 4 — SCHEMA DESIGN & MIGRATIONS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'pg-4',
      title: 'Lesson 4: Schema Design and Migrations',
      content: `A schema is the structure of your database — the tables, columns, data types, and constraints that define what data you can store and what rules it must follow. Writing a schema carefully upfront saves you from corrupted or inconsistent data later.

DATA TYPES IN POSTGRESQL
PostgreSQL offers a rich set of data types. These are the ones you will use most often:

  INTEGER       — whole numbers, up to ~2 billion
  BIGINT        — whole numbers, up to ~9 quintillion (use for IDs in large tables)
  SERIAL        — auto-incrementing integer (shorthand for a sequence + DEFAULT)
  BIGSERIAL     — auto-incrementing BIGINT
  TEXT          — variable-length string with no length limit
  VARCHAR(n)    — variable-length string with a maximum of n characters
  BOOLEAN       — true or false
  TIMESTAMPTZ   — date and time with timezone (always use this over TIMESTAMP)
  UUID          — universally unique identifier (128-bit) — useful for public-facing IDs
  NUMERIC(p,s)  — exact decimal number (use for money, never FLOAT)
  JSONB         — binary JSON — queryable, indexable JSON column

CHOOSING BETWEEN TEXT AND VARCHAR
TEXT and VARCHAR are stored identically in PostgreSQL. Using VARCHAR(255) does not improve performance; it only adds an enforcement check. Use TEXT unless you have a specific reason to enforce a maximum length.

CONSTRAINTS
Constraints are rules the database enforces on every row. If a constraint is violated, the database rejects the operation with an error.

  PRIMARY KEY    — uniquely identifies each row; every table should have one
  NOT NULL       — the column must have a value; NULL is not allowed
  UNIQUE         — no two rows may have the same value in this column
  DEFAULT        — the value to use when none is provided
  CHECK          — a boolean expression that must be true for every row
  FOREIGN KEY    — the value must match a value in another table's column (enforces relationships)

CREATING THE USERS TABLE
  CREATE TABLE IF NOT EXISTS users (
    id           SERIAL      PRIMARY KEY,
    email        TEXT        NOT NULL UNIQUE,
    password_hash TEXT       NOT NULL,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );

  id          — SERIAL auto-generates 1, 2, 3... without you providing a value
  email       — NOT NULL (every user must have one) + UNIQUE (no duplicates)
  password_hash — NOT NULL (every user must have one)
  created_at  — defaults to the current time when a row is inserted

CREATING THE NOTES TABLE
  CREATE TABLE IF NOT EXISTS notes (
    id         SERIAL      PRIMARY KEY,
    owner_id   INTEGER     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    text       TEXT        NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );

  owner_id — a foreign key: every note must belong to a user that exists in the users table
  ON DELETE CASCADE — when a user is deleted, all their notes are automatically deleted too

WHAT IS A MIGRATION?
A migration is a SQL file (or script) that describes one change to the schema. Instead of editing the database manually, you write a migration file, commit it to git, and run it. This gives you:
  - A history of every schema change
  - A way to reproduce the exact schema on a new machine
  - A way to roll back changes if something goes wrong

MIGRATION FILE NAMING
Name migration files with a numeric prefix so they run in order:
  migrations/
    001_create_users.sql
    002_create_notes.sql
    003_add_updated_at_to_notes.sql

MIGRATION FILE CONTENT — 001_create_users.sql
  -- 001_create_users.sql
  CREATE TABLE IF NOT EXISTS users (
    id            SERIAL      PRIMARY KEY,
    email         TEXT        NOT NULL UNIQUE,
    password_hash TEXT        NOT NULL,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );

MIGRATION FILE CONTENT — 002_create_notes.sql
  -- 002_create_notes.sql
  CREATE TABLE IF NOT EXISTS notes (
    id         SERIAL      PRIMARY KEY,
    owner_id   INTEGER     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    text       TEXT        NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );

RUNNING MIGRATIONS
For this project, write a simple migrate.js script that reads and runs each .sql file in order:

  // migrate.js
  require('dotenv').config();
  const { Client } = require('pg');
  const fs   = require('fs');
  const path = require('path');

  async function migrate() {
    const client = new Client({ connectionString: process.env.DATABASE_URL });
    await client.connect();

    const migrationsDir = path.join(__dirname, 'migrations');
    const files = fs.readdirSync(migrationsDir).sort();

    for (const file of files) {
      if (!file.endsWith('.sql')) continue;
      const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
      console.log('Running', file);
      await client.query(sql);
    }

    await client.end();
    console.log('Migrations complete');
  }

  migrate().catch(err => { console.error(err.message); process.exit(1); });

Run it once before starting the server:
  node migrate.js

Add a script to package.json for convenience:
  "scripts": {
    "migrate": "node migrate.js",
    "start": "node server.js"
  }

Then: npm run migrate

INDEXES FOR COMMON LOOKUPS
Add an index on any column you will frequently search by. Email is queried on every login:

  CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

The UNIQUE constraint on email already creates an implicit index, so this is not needed in our case — but it illustrates the pattern for other columns.`,
      quiz: [
        {
          question: 'What does the SERIAL data type do in a CREATE TABLE statement?',
          options: [
            'It stores the row in a special fast-access area of the database',
            'It creates an auto-incrementing integer sequence and uses it as the default value for that column',
            'It serializes the entire row as JSON and stores it in a single column',
            'It creates a column that stores its values in sorted order automatically',
          ],
          answer: 1,
        },
        {
          question: 'What does ON DELETE CASCADE do on a foreign key?',
          options: [
            'It prevents deletion of the parent row if any child rows reference it',
            'It automatically deletes all child rows when the parent row they reference is deleted',
            'It sets the foreign key column to NULL when the referenced row is deleted',
            'It copies the parent row\'s data into the child rows before deleting the parent',
          ],
          answer: 1,
        },
        {
          question: 'Why should you use TIMESTAMPTZ instead of TIMESTAMP for date and time columns?',
          options: [
            'TIMESTAMPTZ stores fractional seconds while TIMESTAMP only stores whole seconds',
            'TIMESTAMPTZ includes timezone information, so times are unambiguous regardless of where the server or client is located',
            'TIMESTAMPTZ takes less storage space than TIMESTAMP',
            'TIMESTAMP is deprecated in PostgreSQL 16 and will be removed in a future version',
          ],
          answer: 1,
        },
        {
          question: 'What is the main advantage of storing schema changes as numbered migration files in version control?',
          options: [
            'Migration files run faster than typing SQL directly in psql',
            'They create a reproducible history of every schema change that any developer can apply to get the same database state',
            'Migration files are automatically applied by PostgreSQL when the server starts',
            'They prevent two developers from modifying the same table at the same time',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 4,
        projectStepLabel: 'Write the migration files and runner',
        prompt: 'Create migrations/001_create_users.sql with the users table (id SERIAL PK, email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, created_at TIMESTAMPTZ DEFAULT NOW). Create migrations/002_create_notes.sql with the notes table (id SERIAL PK, owner_id INTEGER FK to users ON DELETE CASCADE, text TEXT NOT NULL, created_at and updated_at TIMESTAMPTZ DEFAULT NOW). Then write migrate.js to run them in order.',
        starterCode: `-- migrations/001_create_users.sql
-- Create the users table with:
-- id (auto-incrementing primary key)
-- email (required, must be unique)
-- password_hash (required)
-- created_at (auto-set to current time on insert)


-- ─────────────────────────────────────
-- migrations/002_create_notes.sql
-- Create the notes table with:
-- id (auto-incrementing primary key)
-- owner_id (foreign key to users, cascade delete)
-- text (required)
-- created_at and updated_at (auto-set to now)


// ─────────────────────────────────────
// migrate.js
require('dotenv').config();
const { Client } = require('pg');
const fs   = require('fs');
const path = require('path');

async function migrate() {
  // 1. Create a Client (not Pool — this is a one-off script)
  // 2. Connect
  // 3. Read the migrations directory and sort the files
  // 4. For each .sql file, read its contents and run client.query()
  // 5. End the client
}

migrate().catch(err => { console.error(err.message); process.exit(1); });`,
        solution: `-- migrations/001_create_users.sql
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL      PRIMARY KEY,
  email         TEXT        NOT NULL UNIQUE,
  password_hash TEXT        NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────
-- migrations/002_create_notes.sql
CREATE TABLE IF NOT EXISTS notes (
  id         SERIAL      PRIMARY KEY,
  owner_id   INTEGER     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  text       TEXT        NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

// ─────────────────────────────────────
// migrate.js
require('dotenv').config();
const { Client } = require('pg');
const fs   = require('fs');
const path = require('path');

async function migrate() {
  const client = new Client({ connectionString: process.env.DATABASE_URL });
  await client.connect();

  const dir   = path.join(__dirname, 'migrations');
  const files = fs.readdirSync(dir).sort();

  for (const file of files) {
    if (!file.endsWith('.sql')) continue;
    const sql = fs.readFileSync(path.join(dir, file), 'utf8');
    console.log('Running', file);
    await client.query(sql);
  }

  await client.end();
  console.log('Migrations complete');
}

migrate().catch(err => { console.error(err.message); process.exit(1); });`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 5 — CRUD FROM NODE.JS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'pg-5',
      title: 'Lesson 5: CRUD Operations from Node.js',
      content: `With the schema in place and parameterized queries understood, you can build the full set of create, read, update, and delete operations for the notes table.

THE NOTES DATA MODULE
Collect all note-related database queries into a single module so your route handlers contain only HTTP logic:

  // db/notes.js
  const pool = require('../db');

This separation makes the code easier to read and means you can swap out the database layer later without touching the routes.

CREATE — INSERT A NOTE
  async function createNote(ownerId, text) {
    const { rows } = await pool.query(
      `INSERT INTO notes (owner_id, text)
       VALUES ($1, $2)
       RETURNING id, owner_id, text, created_at`,
      [ownerId, text]
    );
    return rows[0];
  }

Always include RETURNING so you can send the created resource back in the 201 response without a second query.

READ — FIND ALL NOTES FOR A USER
  async function getNotesByOwner(ownerId) {
    const { rows } = await pool.query(
      `SELECT id, text, created_at, updated_at
       FROM   notes
       WHERE  owner_id = $1
       ORDER  BY created_at DESC`,
      [ownerId]
    );
    return rows;
  }

ORDER BY created_at DESC means the most recent note comes first. Without ORDER BY, the order of rows from PostgreSQL is not guaranteed.

READ — FIND ONE NOTE
  async function getNoteById(id, ownerId) {
    const { rows } = await pool.query(
      `SELECT id, text, created_at, updated_at
       FROM   notes
       WHERE  id = $1 AND owner_id = $2`,
      [id, ownerId]
    );
    return rows[0] || null;
  }

Always include AND owner_id = $2. Without it, a user could read any note by guessing IDs — this is called an Insecure Direct Object Reference (IDOR) vulnerability. The auth module's authenticate middleware sets req.user.id; use it in every query that touches user-owned data.

UPDATE — CHANGE A NOTE'S TEXT
  async function updateNote(id, ownerId, newText) {
    const { rows } = await pool.query(
      `UPDATE notes
       SET    text = $1, updated_at = NOW()
       WHERE  id = $2 AND owner_id = $3
       RETURNING id, text, updated_at`,
      [newText, id, ownerId]
    );
    return rows[0] || null;
  }

If rows[0] is undefined, the note either does not exist or belongs to someone else. Return 404 in that case.

DELETE — REMOVE A NOTE
  async function deleteNote(id, ownerId) {
    const { rowCount } = await pool.query(
      'DELETE FROM notes WHERE id = $1 AND owner_id = $2',
      [id, ownerId]
    );
    return rowCount;
  }

rowCount is 1 if a note was deleted, 0 if it was not found (or not owned by this user). Return 404 when rowCount is 0.

WIRING QUERIES INTO ROUTE HANDLERS
  const express = require('express');
  const authenticate = require('./middleware/authenticate');
  const db = require('./db/notes');

  const router = express.Router();
  router.use(authenticate);

  router.get('/', async (req, res, next) => {
    try {
      const notes = await db.getNotesByOwner(req.user.id);
      res.json(notes);
    } catch (err) { next(err); }
  });

  router.post('/', async (req, res, next) => {
    try {
      if (!req.body.text) return res.status(400).json({ error: 'text is required' });
      const note = await db.createNote(req.user.id, req.body.text);
      res.status(201).json(note);
    } catch (err) { next(err); }
  });

  router.put('/:id', async (req, res, next) => {
    try {
      if (!req.body.text) return res.status(400).json({ error: 'text is required' });
      const note = await db.updateNote(req.params.id, req.user.id, req.body.text);
      if (!note) return res.status(404).json({ error: 'Note not found' });
      res.json(note);
    } catch (err) { next(err); }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      const count = await db.deleteNote(req.params.id, req.user.id);
      if (!count) return res.status(404).json({ error: 'Note not found' });
      res.sendStatus(204);
    } catch (err) { next(err); }
  });

  module.exports = router;

HTTP STATUS CODES FOR CRUD
  201 Created    — POST that creates a resource
  200 OK         — GET, PUT that returns a body
  204 No Content — DELETE that succeeds (no body needed)
  404 Not Found  — resource does not exist or is not owned by this user
  400 Bad Request — missing or invalid input

TESTING THE FULL CRUD FLOW
  # Create a note
  curl -X POST http://localhost:3000/api/notes \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"text":"Remember to buy milk"}'

  # List notes
  curl http://localhost:3000/api/notes \
    -H "Authorization: Bearer $TOKEN"

  # Update a note (replace 1 with the actual ID)
  curl -X PUT http://localhost:3000/api/notes/1 \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"text":"Remember to buy oat milk"}'

  # Delete a note
  curl -X DELETE http://localhost:3000/api/notes/1 \
    -H "Authorization: Bearer $TOKEN"`,
      quiz: [
        {
          question: 'Why should a "get note by ID" query include AND owner_id = $2 instead of just WHERE id = $1?',
          options: [
            'PostgreSQL requires both columns to be specified in a WHERE clause for indexed lookups',
            'Without the owner check, a user could access any note by guessing IDs — this is called an Insecure Direct Object Reference vulnerability',
            'The id column alone is not unique across all tables, so owner_id is needed to disambiguate',
            'Adding owner_id to the WHERE clause makes the query run faster by using the foreign key index',
          ],
          answer: 1,
        },
        {
          question: 'What does rowCount represent in the result of a DELETE query?',
          options: [
            'The ID of the deleted row',
            'The number of rows remaining in the table after the deletion',
            'The number of rows that were actually deleted by the query',
            'The index position of the deleted row in the table',
          ],
          answer: 2,
        },
        {
          question: 'What HTTP status code should a successful DELETE request return?',
          options: [
            '200 OK with a "deleted: true" body',
            '202 Accepted — deletion is queued for processing',
            '204 No Content — the operation succeeded but there is no body to return',
            '410 Gone — the resource has been permanently removed',
          ],
          answer: 2,
        },
        {
          question: 'Why should all note-related database queries be collected in a db/notes.js module rather than written directly inside route handlers?',
          options: [
            'Pool connections cannot be used inside Express route handlers',
            'It keeps HTTP logic and data-access logic separate, making each easier to read and change independently',
            'Express route handlers run in a different process from the main app and cannot access the pool',
            'Route handlers have a 100ms timeout, too short for most database queries',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 5,
        projectStepLabel: 'Build db/notes.js with full CRUD',
        prompt: 'Create db/notes.js with four functions: createNote(ownerId, text), getNotesByOwner(ownerId), updateNote(id, ownerId, newText), and deleteNote(id, ownerId). Every query must scope to ownerId. createNote and updateNote should use RETURNING. getNotesByOwner should sort by created_at DESC.',
        starterCode: `// db/notes.js
const pool = require('../db');

async function createNote(ownerId, text) {
  // INSERT into notes, return the new row
}

async function getNotesByOwner(ownerId) {
  // SELECT notes for this owner, ordered newest first
}

async function updateNote(id, ownerId, newText) {
  // UPDATE text and updated_at WHERE id AND owner_id match
  // Return the updated row, or null if not found
}

async function deleteNote(id, ownerId) {
  // DELETE WHERE id AND owner_id match
  // Return rowCount
}

module.exports = { createNote, getNotesByOwner, updateNote, deleteNote };`,
        solution: `// db/notes.js
const pool = require('../db');

async function createNote(ownerId, text) {
  const { rows } = await pool.query(
    'INSERT INTO notes (owner_id, text) VALUES ($1, $2) RETURNING id, owner_id, text, created_at',
    [ownerId, text]
  );
  return rows[0];
}

async function getNotesByOwner(ownerId) {
  const { rows } = await pool.query(
    'SELECT id, text, created_at, updated_at FROM notes WHERE owner_id = $1 ORDER BY created_at DESC',
    [ownerId]
  );
  return rows;
}

async function updateNote(id, ownerId, newText) {
  const { rows } = await pool.query(
    'UPDATE notes SET text = $1, updated_at = NOW() WHERE id = $2 AND owner_id = $3 RETURNING id, text, updated_at',
    [newText, id, ownerId]
  );
  return rows[0] || null;
}

async function deleteNote(id, ownerId) {
  const { rowCount } = await pool.query(
    'DELETE FROM notes WHERE id = $1 AND owner_id = $2',
    [id, ownerId]
  );
  return rowCount;
}

module.exports = { createNote, getNotesByOwner, updateNote, deleteNote };`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 6 — RELATIONSHIPS & JOINS FROM NODE.JS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'pg-6',
      title: 'Lesson 6: Relationships and Joins from Node.js',
      content: `The SQL module introduced JOINs for combining rows from related tables. This lesson shows how to use JOINs inside Node.js route handlers and how to shape the results into the JSON structure your API clients expect.

A QUICK JOIN REFRESHER
An INNER JOIN returns rows where there is a match in both tables:

  SELECT users.email, notes.text, notes.created_at
  FROM   notes
  INNER JOIN users ON notes.owner_id = users.id
  WHERE  notes.id = $1;

This returns the note text and the email of the user who owns it, in a single query.

TABLE ALIASES
For readability, give tables short aliases with AS (or just a space):

  SELECT u.email, n.id, n.text, n.created_at
  FROM   notes  AS n
  JOIN   users  AS u ON n.owner_id = u.id
  WHERE  n.id = $1;

COLUMN NAME CONFLICTS
When two tables have columns with the same name, alias them:

  SELECT
    n.id          AS note_id,
    n.text,
    n.created_at  AS note_created_at,
    u.id          AS user_id,
    u.email
  FROM  notes n
  JOIN  users u ON n.owner_id = u.id
  WHERE n.id = $1;

Without aliases, pg returns both columns named id or created_at, and one overwrites the other.

SHAPING JOINED RESULTS INTO NESTED JSON
A flat SQL result:
  { note_id: 5, text: 'milk', note_created_at: ..., user_id: 1, email: 'alice@...' }

You may want a nested API response:
  { id: 5, text: 'milk', createdAt: '...', owner: { id: 1, email: 'alice@...' } }

Shape the result in JavaScript after the query:
  const { rows } = await pool.query(sql, [noteId]);
  const row = rows[0];
  if (!row) return null;

  return {
    id:        row.note_id,
    text:      row.text,
    createdAt: row.note_created_at,
    owner: {
      id:    row.user_id,
      email: row.email,
    },
  };

AGGREGATED DATA — COUNTING NOTES PER USER
An admin endpoint showing the note count per user is a natural use of GROUP BY:

  SELECT
    u.id,
    u.email,
    COUNT(n.id) AS note_count
  FROM  users u
  LEFT JOIN notes n ON n.owner_id = u.id
  GROUP BY u.id, u.email
  ORDER BY note_count DESC;

LEFT JOIN is used instead of INNER JOIN so users with zero notes still appear (with note_count = 0).

Note: COUNT(n.id) counts non-NULL values of n.id. For users with no notes, n.id is NULL from the LEFT JOIN, so they get 0. COUNT(*) would give 1 for users with no notes because it counts rows, not values.

WHEN TO JOIN VS WHEN TO MAKE TWO QUERIES
JOIN:
  - You need data from both tables in a single response
  - The relationship is 1:1 or many:1 (a note has one owner)
  - Performance matters and you want to minimize round trips

Two separate queries:
  - The relationship is 1:many and you need to fetch a list (a user's 50 notes)
  - The JOIN would create a cartesian product and inflate the result set

Example of a case where two queries is cleaner than a JOIN:
  Fetching a user and their last 5 notes for a dashboard:

  const user  = await getUserById(userId);
  const notes = await getRecentNotesByOwner(userId, 5);
  res.json({ user, notes });

  Versus:
  SELECT u.*, n.*
  FROM users u
  LEFT JOIN notes n ON n.owner_id = u.id
  WHERE u.id = $1
  ORDER BY n.created_at DESC
  LIMIT 5;

Both work. The two-query version is easier to read and cache separately.

PAGINATION WITH LIMIT AND OFFSET
For large result sets, return a page at a time:

  async function getNotesByOwner(ownerId, page = 1, pageSize = 20) {
    const offset = (page - 1) * pageSize;
    const { rows } = await pool.query(
      `SELECT id, text, created_at
       FROM   notes
       WHERE  owner_id = $1
       ORDER  BY created_at DESC
       LIMIT  $2 OFFSET $3`,
      [ownerId, pageSize, offset]
    );
    return rows;
  }

The API can accept ?page=2 from the query string:
  const page = parseInt(req.query.page) || 1;
  const notes = await getNotesByOwner(req.user.id, page);`,
      quiz: [
        {
          question: 'Why should you alias columns when joining tables that share column names (like id or created_at)?',
          options: [
            'PostgreSQL throws an error when two columns share the same name in a JOIN',
            'Without aliases, pg returns both columns with the same name and one value silently overwrites the other in the result object',
            'Column aliases are required for parameterized queries to work correctly in a JOIN',
            'Aliases force PostgreSQL to use an index, making the JOIN faster',
          ],
          answer: 1,
        },
        {
          question: 'You want to count notes per user, including users who have written zero notes. Which JOIN type should you use?',
          options: [
            'INNER JOIN — only return rows that match in both tables',
            'RIGHT JOIN — return all notes even if they have no matching user',
            'LEFT JOIN — return all users, including those with no matching notes (which appear as NULL)',
            'CROSS JOIN — combine every user with every note',
          ],
          answer: 2,
        },
        {
          question: 'What is the advantage of LIMIT and OFFSET for returning large result sets?',
          options: [
            'LIMIT speeds up PostgreSQL by telling it to stop looking after the first matching row',
            'They allow the API to return one page of results at a time, reducing memory use and response size',
            'OFFSET skips rows that the current user is not allowed to see',
            'LIMIT prevents the query from running for more than a fixed number of seconds',
          ],
          answer: 1,
        },
        {
          question: 'You need to return a user object and their 10 most recent notes in one API response. When is two separate queries preferable to a single JOIN?',
          options: [
            'Always — joins are slower than separate queries',
            'When the two pieces of data are cached independently or when the join logic would be complex to read and maintain',
            'When the user has fewer than 100 notes',
            'When you are using an older version of PostgreSQL that does not support LEFT JOIN',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 6,
        projectStepLabel: 'Write a joined query and shape the result',
        prompt: 'Add a getNoteWithOwner(noteId) function to db/notes.js that JOINs notes and users, aliases conflicting column names, and returns a shaped object { id, text, createdAt, updatedAt, owner: { id, email } } — or null if the note does not exist.',
        starterCode: `// Add to db/notes.js
async function getNoteWithOwner(noteId) {
  // JOIN notes and users on owner_id = users.id
  // Alias: n.id AS note_id, n.created_at AS note_created_at, u.id AS user_id
  // WHERE n.id = $1
  // If no row: return null
  // Otherwise shape into: { id, text, createdAt, updatedAt, owner: { id, email } }
}

module.exports = { createNote, getNotesByOwner, updateNote, deleteNote, getNoteWithOwner };`,
        solution: `// Add to db/notes.js
async function getNoteWithOwner(noteId) {
  const { rows } = await pool.query(
    \`SELECT
       n.id          AS note_id,
       n.text,
       n.created_at  AS note_created_at,
       n.updated_at  AS note_updated_at,
       u.id          AS user_id,
       u.email
     FROM  notes n
     JOIN  users u ON n.owner_id = u.id
     WHERE n.id = $1\`,
    [noteId]
  );
  const row = rows[0];
  if (!row) return null;
  return {
    id:        row.note_id,
    text:      row.text,
    createdAt: row.note_created_at,
    updatedAt: row.note_updated_at,
    owner: { id: row.user_id, email: row.email },
  };
}

module.exports = { createNote, getNotesByOwner, updateNote, deleteNote, getNoteWithOwner };`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 7 — INTEGRATING WITH THE AUTH SYSTEM
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'pg-7',
      title: 'Lesson 7: Integrating PostgreSQL with the Auth System',
      content: `The Authentication module's register and login routes stored users in a plain JavaScript array. Replacing that array with the users table is the last step in building a fully persistent API. The auth logic — bcrypt, JWT, middleware — stays identical. Only the data-access layer changes.

THE CHANGE IN THREE LINES
Before:
  const users = [];
  const user  = users.find(u => u.email === email.toLowerCase()) || null;
  users.push({ id: Date.now().toString(), email, passwordHash: hash });

After:
  const usersDb = require('./db/users');
  const user    = await usersDb.findByEmail(email);
  await usersDb.createUser(email, hash);

THE UPDATED REGISTER ROUTE
  const express  = require('express');
  const bcrypt   = require('bcryptjs');
  const usersDb  = require('./db/users');

  const router = express.Router();

  router.post('/register', async (req, res, next) => {
    try {
      const { email, password } = req.body;
      if (!email || !password)   return res.status(400).json({ error: 'email and password are required' });
      if (password.length < 8)   return res.status(400).json({ error: 'password must be at least 8 characters' });

      const existing = await usersDb.findByEmail(email);
      if (existing) return res.status(409).json({ error: 'email already registered' });

      const hash = await bcrypt.hash(password, 10);
      const user = await usersDb.createUser(email, hash);

      res.status(201).json({ id: user.id, email: user.email });
    } catch (err) { next(err); }
  });

The 409 conflict check now queries the database rather than scanning an array. The UNIQUE constraint on the email column provides a second layer of protection — if two simultaneous requests slip through the application check, the database will reject the second insert with a unique violation error.

HANDLING UNIQUE CONSTRAINT VIOLATIONS
When PostgreSQL rejects an insert because of a UNIQUE constraint, it throws an error with code '23505'. Catch it to return a clean 409 instead of a 500:

  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'email already registered' });
    }
    next(err);
  }

THE UPDATED LOGIN ROUTE
  const jwt    = require('jsonwebtoken');
  const DUMMY  = '$2b$10$invalidhashfortimingprotectiononly00000000000000000000';

  router.post('/login', async (req, res, next) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) return res.status(400).json({ error: 'email and password are required' });

      const user        = await usersDb.findByEmail(email);
      const hashToCheck = user ? user.password_hash : DUMMY;
      const match       = await bcrypt.compare(password, hashToCheck);

      if (!user || !match) return res.status(401).json({ error: 'Invalid credentials' });

      const accessToken  = jwt.sign({ sub: user.id }, process.env.JWT_SECRET,     { expiresIn: '15m' });
      const refreshToken = jwt.sign({ sub: user.id }, process.env.REFRESH_SECRET, { expiresIn: '7d'  });
      res.json({ accessToken, refreshToken });
    } catch (err) { next(err); }
  });

One naming difference: the database column is password_hash (snake_case, PostgreSQL convention) while the previous in-memory object used passwordHash (camelCase). Use user.password_hash when reading from the database result.

THE UPDATED AUTHENTICATE MIDDLEWARE
No changes needed — authenticate.js reads from the JWT payload (user.id), not the database. This is the stateless advantage of JWT: the middleware does not query the database on every request.

THE COMPLETE FILE STRUCTURE
  secure-notes-api/
  ├── .env                   DATABASE_URL, JWT_SECRET, REFRESH_SECRET
  ├── .gitignore             node_modules, .env
  ├── package.json
  ├── server.js              express app setup
  ├── auth.js                /auth/register, /auth/login, /auth/refresh
  ├── notes.js               /api/notes CRUD routes
  ├── db.js                  Pool + startup check + graceful shutdown
  ├── db/
  │   ├── users.js           findByEmail, findById, createUser, deleteUser
  │   └── notes.js           createNote, getNotesByOwner, updateNote, deleteNote, getNoteWithOwner
  ├── middleware/
  │   └── authenticate.js    JWT verification
  └── migrations/
      ├── 001_create_users.sql
      └── 002_create_notes.sql

STARTUP ORDER
The correct startup order matters:
  1. npm run migrate      — create tables (safe to re-run because of IF NOT EXISTS)
  2. npm start            — start the Express server

Add both steps to README.md so anyone cloning the project knows how to set it up.

TESTING THE FULL INTEGRATED FLOW
  # 1. Run migrations
  npm run migrate

  # 2. Start the server
  npm start

  # 3. Register
  curl -X POST http://localhost:3000/auth/register \
    -H "Content-Type: application/json" \
    -d '{"email":"alice@example.com","password":"hunter2!!"}'

  # 4. Login and capture the access token
  curl -X POST http://localhost:3000/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"alice@example.com","password":"hunter2!!"}'

  # 5. Create a note (paste the accessToken from step 4)
  curl -X POST http://localhost:3000/api/notes \
    -H "Authorization: Bearer <accessToken>" \
    -H "Content-Type: application/json" \
    -d '{"text":"Stored in a real database!"}'

  # 6. Restart the server and fetch notes again — data persists
  # Ctrl+C to stop, npm start to restart, then:
  curl http://localhost:3000/api/notes \
    -H "Authorization: Bearer <accessToken>"`,
      quiz: [
        {
          question: 'The in-memory users array used passwordHash (camelCase). The database column is password_hash (snake_case). How should you reference it in Node.js after a query?',
          options: [
            'user.passwordHash — pg automatically converts snake_case to camelCase',
            'user["password-hash"] — pg uses hyphens for multi-word column names',
            'user.password_hash — pg returns column names exactly as they appear in the database',
            'user.PasswordHash — pg capitalizes the first letter of each word',
          ],
          answer: 2,
        },
        {
          question: 'What PostgreSQL error code signals a UNIQUE constraint violation?',
          options: [
            '42P01 — the table does not exist',
            '23503 — a foreign key constraint violation',
            '23505 — a unique constraint violation',
            '08006 — a connection failure',
          ],
          answer: 2,
        },
        {
          question: 'Why does the authenticate middleware not need to query the database on every request?',
          options: [
            'It caches user records in memory after the first request',
            'JWTs are stateless — the user ID is in the token payload, verified by signature without a database lookup',
            'PostgreSQL is too slow for the latency requirements of auth middleware',
            'The middleware only runs once at server startup and stores the result',
          ],
          answer: 1,
        },
        {
          question: 'Why is it safe to run npm run migrate repeatedly even after the tables already exist?',
          options: [
            'PostgreSQL silently ignores CREATE TABLE statements once a database has been initialized',
            'The migrations use CREATE TABLE IF NOT EXISTS, which skips creation if the table already exists',
            'The migration runner tracks which files it has run and skips them on subsequent executions',
            'Running migrations twice is not safe — it would duplicate the table data',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 7,
        projectStepLabel: 'Update auth.js to use the PostgreSQL users table',
        prompt: 'Replace the in-memory users array in auth.js with calls to db/users.js. The register route should call usersDb.createUser() and catch error code 23505 for a clean 409 response. The login route should call usersDb.findByEmail() and use user.password_hash. No other logic changes.',
        starterCode: `// auth.js (database edition)
const express  = require('express');
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const usersDb  = require('./db/users');   // <-- new import

const router = express.Router();
const DUMMY  = '$2b$10$invalidhashfortimingprotectiononly00000000000000000000';

router.post('/register', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)   return res.status(400).json({ error: 'email and password are required' });
    if (password.length < 8)   return res.status(400).json({ error: 'password must be at least 8 characters' });

    // Replace the array lookup and push with:
    // 1. usersDb.findByEmail() check → 409 if found
    // 2. bcrypt.hash
    // 3. usersDb.createUser()
    // 4. Catch err.code === '23505' → 409
    // Return 201 with { id, email }

  } catch (err) { next(err); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email and password are required' });

    // Replace the array lookup with usersDb.findByEmail()
    // Use user.password_hash (not user.passwordHash)
    // Keep the timing-safe DUMMY hash pattern
    // Return { accessToken, refreshToken } on success

  } catch (err) { next(err); }
});

router.post('/refresh', (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ error: 'No refresh token' });
  try {
    const payload     = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
    const accessToken = jwt.sign({ sub: payload.sub }, process.env.JWT_SECRET, { expiresIn: '15m' });
    res.json({ accessToken });
  } catch {
    res.status(401).json({ error: 'Invalid or expired refresh token' });
  }
});

module.exports = router;`,
        solution: `// auth.js (database edition)
const express  = require('express');
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const usersDb  = require('./db/users');

const router = express.Router();
const DUMMY  = '$2b$10$invalidhashfortimingprotectiononly00000000000000000000';

router.post('/register', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)   return res.status(400).json({ error: 'email and password are required' });
    if (password.length < 8)   return res.status(400).json({ error: 'password must be at least 8 characters' });
    const existing = await usersDb.findByEmail(email);
    if (existing) return res.status(409).json({ error: 'email already registered' });
    const hash = await bcrypt.hash(password, 10);
    const user = await usersDb.createUser(email, hash);
    res.status(201).json({ id: user.id, email: user.email });
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ error: 'email already registered' });
    next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email and password are required' });
    const user        = await usersDb.findByEmail(email);
    const hashToCheck = user ? user.password_hash : DUMMY;
    const match       = await bcrypt.compare(password, hashToCheck);
    if (!user || !match) return res.status(401).json({ error: 'Invalid credentials' });
    const accessToken  = jwt.sign({ sub: user.id }, process.env.JWT_SECRET,     { expiresIn: '15m' });
    const refreshToken = jwt.sign({ sub: user.id }, process.env.REFRESH_SECRET, { expiresIn: '7d'  });
    res.json({ accessToken, refreshToken });
  } catch (err) { next(err); }
});

router.post('/refresh', (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ error: 'No refresh token' });
  try {
    const payload     = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
    const accessToken = jwt.sign({ sub: payload.sub }, process.env.JWT_SECRET, { expiresIn: '15m' });
    res.json({ accessToken });
  } catch {
    res.status(401).json({ error: 'Invalid or expired refresh token' });
  }
});

module.exports = router;`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 8 — PRODUCTION CONCERNS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'pg-8',
      title: 'Lesson 8: Production Concerns',
      content: `A database that works on your laptop must also work correctly when deployed to a cloud server with many simultaneous users, restart gracefully after crashes, and expose nothing sensitive through its configuration. This lesson covers the operational concerns that separate a demo from a production deployment.

ENVIRONMENT VARIABLES FOR DATABASE CONFIG
Everything that changes between development and production must live in environment variables — never in source files.

Required variables for the Secure Notes API:
  DATABASE_URL=postgresql://user:pass@host:port/dbname
  JWT_SECRET=<64-char random hex>
  REFRESH_SECRET=<different 64-char random hex>
  NODE_ENV=production      (set this in your hosting platform)
  PORT=3000                (some platforms set PORT automatically)

Your server.js should read PORT from the environment:
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log('Server on port', PORT));

CONNECTION POOL SIZING
The default pg pool maximum is 10 connections. Most small PostgreSQL hosting plans allow between 5 and 25 connections. If your pool tries to open more connections than the database allows, new requests will hang until a connection is freed.

For a free or starter database tier (5 max connections):
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 3,   // leave headroom for psql and migration scripts
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  });

Check your hosting plan's connection limit before setting max.

DATABASE_URL ON POPULAR PLATFORMS

Railway:
  - Add a PostgreSQL service to your project
  - Railway automatically sets DATABASE_URL in the environment
  - No manual configuration needed

Render:
  - Create a PostgreSQL database in the dashboard
  - Copy the External Database URL
  - Add it as DATABASE_URL in your web service's environment variables

Supabase:
  - Create a project — a PostgreSQL database is provisioned automatically
  - Find the connection string in Settings → Database
  - Use the URI format (not the individual host/user/password fields)

RUNNING MIGRATIONS ON DEPLOYMENT
Migrations must run before the server starts. Add a release command or a start script that runs migrations first:

  // In package.json:
  "scripts": {
    "migrate":        "node migrate.js",
    "start":          "node server.js",
    "start:with-migrate": "node migrate.js && node server.js"
  }

Railway and Render both let you set a release command that runs before the new version starts serving traffic. Set it to:
  node migrate.js

This way migrations always run before your code tries to use the new schema.

DATABASE BACKUPS
Never delete important data without backups. For a production PostgreSQL instance:
  - Most hosting platforms take automatic daily backups — verify this in your dashboard
  - Export a manual backup before any destructive migration:
      pg_dump $DATABASE_URL > backup_$(date +%Y%m%d).sql

CONNECTION TIMEOUTS AND RETRIES
In production, the database might be temporarily unavailable during deployment or failover. Configure the pool to timeout quickly instead of hanging forever:

  const pool = new Pool({
    connectionString:    process.env.DATABASE_URL,
    max:                 5,
    connectionTimeoutMillis: 3000,  // fail after 3 seconds of waiting for a free connection
    idleTimeoutMillis:   10000,     // close idle connections after 10 seconds
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  });

This prevents slow database responses from tying up all server threads indefinitely.

LOGGING DATABASE ERRORS
In production, log errors with enough context to diagnose them:

  } catch (err) {
    console.error({
      message: err.message,
      code:    err.code,
      query:   err.query,         // which query failed
      detail:  err.detail,        // constraint name, duplicate key value, etc.
    });
    next(err);
  }

Never log the full SQL query if it contains sensitive data. Never log passwords. If you use a logging service (Datadog, Sentry, Logtail), review what fields are captured.

MONITORING POOL HEALTH
The pg Pool emits events you can listen to for monitoring:

  pool.on('connect',    () => console.log('New DB connection opened'));
  pool.on('remove',     () => console.log('DB connection removed from pool'));
  pool.on('error', (err) => console.error('Unexpected DB error:', err.message));

The error event fires when a client in the pool encounters an unexpected error (the database server closed the connection, for example). Without this handler, unhandled errors can crash the Node.js process.

WHAT YOU HAVE BUILT
Across the Node.js, Authentication, and PostgreSQL modules you have constructed a complete backend:
  - Express server with structured routing
  - JWT-based authentication (register, login, refresh, protected routes)
  - PostgreSQL database with schema migrations
  - Safe parameterized queries for all data access
  - Security hardening (helmet, CORS, rate limiting, env vars)
  - Graceful shutdown and pool error handling
  - A file structure that separates routing, auth, data access, and middleware

This is the architecture used in real production APIs. The specifics change — a different database, a different auth library, TypeScript — but the layers and the reasoning behind them stay the same.`,
      quiz: [
        {
          question: 'Your free PostgreSQL hosting plan allows a maximum of 5 connections. What should pool.max be set to?',
          options: [
            '5 — use the full allowance so the pool never waits',
            'A lower value like 3, to leave headroom for psql, migration scripts, and other tools that also need connections',
            '10 — the pg default is safe regardless of the database plan',
            '1 — a single connection prevents all concurrency issues',
          ],
          answer: 1,
        },
        {
          question: 'Why should migrations run before the new server version starts serving traffic?',
          options: [
            'Migrations lock all tables, so the server cannot handle requests while they run',
            'If the new code expects a column that the migration adds, the server will crash with errors until the migration has run',
            'Most hosting platforms require migrations to be in a separate process from the web server',
            'Running migrations after startup causes the pool to run out of connections',
          ],
          answer: 1,
        },
        {
          question: 'What does pool.on("error", handler) protect against?',
          options: [
            'SQL syntax errors in parameterized queries',
            'Unexpected errors from idle pool connections (such as the database closing the connection), which would otherwise crash the Node.js process',
            'Invalid DATABASE_URL format in environment variables',
            'bcrypt errors that occur during password hashing in route handlers',
          ],
          answer: 1,
        },
        {
          question: 'What is connectionTimeoutMillis in a Pool configuration?',
          options: [
            'How long the pool waits for PostgreSQL to respond to a query before giving up',
            'How long an idle connection sits in the pool before being closed',
            'How long the pool waits for a free connection slot before throwing an error',
            'How long between automatic reconnection attempts after a network failure',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 8,
        projectStepLabel: 'Production-ready db.js and server.js',
        prompt: 'Update db.js to set max: 3, connectionTimeoutMillis: 3000, idleTimeoutMillis: 10000, SSL when NODE_ENV is production, and a pool.on("error") handler. Update server.js to read PORT from process.env, run app.listen on that port, and ensure it only requires("./db") once so the startup check runs at boot.',
        starterCode: `// db.js (production-ready)
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Add: max, connectionTimeoutMillis, idleTimeoutMillis, ssl
});

// Startup connectivity check (connect → log → release, or log error + exit 1)

// pool.on('error') handler

// SIGINT and SIGTERM graceful shutdown

module.exports = pool;

// ─────────────────────────────────────
// server.js (production-ready)
require('dotenv').config();
const express     = require('express');
const helmet      = require('helmet');
const cors        = require('cors');
const rateLimit   = require('express-rate-limit');
const authRouter  = require('./auth');
const notesRouter = require('./notes');
require('./db');   // runs startup check on boot

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173', allowedHeaders: ['Content-Type', 'Authorization'] }));
app.use(express.json());

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: { error: 'Too many requests' } });

app.use('/auth', authLimiter, authRouter);
app.use('/api/notes', notesRouter);

app.use((err, req, res, next) => { res.status(500).json({ error: err.message }); });

// Listen on PORT from environment (required for Railway/Render)
`,
        solution: `// db.js (production-ready)
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString:        process.env.DATABASE_URL,
  max:                     3,
  connectionTimeoutMillis: 3000,
  idleTimeoutMillis:       10000,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

pool.connect()
  .then(client => { console.log('Database connected'); client.release(); })
  .catch(err  => { console.error('Database connection failed:', err.message); process.exit(1); });

pool.on('error', err => console.error('Unexpected DB error:', err.message));

process.on('SIGINT',  async () => { await pool.end(); process.exit(0); });
process.on('SIGTERM', async () => { await pool.end(); process.exit(0); });

module.exports = pool;

// ─────────────────────────────────────
// server.js (production-ready)
require('dotenv').config();
const express     = require('express');
const helmet      = require('helmet');
const cors        = require('cors');
const rateLimit   = require('express-rate-limit');
const authRouter  = require('./auth');
const notesRouter = require('./notes');
require('./db');

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173', allowedHeaders: ['Content-Type', 'Authorization'] }));
app.use(express.json());

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: { error: 'Too many requests' } });

app.use('/auth', authLimiter, authRouter);
app.use('/api/notes', notesRouter);

app.use((err, req, res, next) => { res.status(500).json({ error: err.message }); });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server on port', PORT));`,
      },
    },
  ],
};

window.postgresqlModule = postgresqlModule;
