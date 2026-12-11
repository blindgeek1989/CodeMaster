'use strict';

const authModule = {
  id: 'auth',
  title: 'Authentication & Security',
  description: 'Authentication is what turns a demo API into a real application. This module covers every layer of a production auth system: hashing passwords with bcrypt, issuing JSON Web Tokens, writing protected-route middleware, and hardening your server against common attacks. By the end you will have a complete register-login-protect flow you can drop into any project.',
  objectives: [
    'Explain the difference between authentication and authorization',
    'Hash and verify passwords securely using bcrypt',
    'Create and verify JSON Web Tokens (JWTs) with the jsonwebtoken library',
    'Build a registration and login API that returns a JWT on success',
    'Write Express middleware that validates a JWT and rejects unauthenticated requests',
    'Store secrets safely in environment variables and never commit them to source control',
    'Apply security headers, CORS policy, and rate limiting to an Express server',
    'Describe the refresh-token pattern and explain why it improves security',
  ],
  goals: [
    'Hash a password with bcrypt and verify it against the stored hash',
    'Sign a JWT with a secret and an expiry time',
    'Decode and verify a JWT and extract its payload',
    'Build a /auth/register route that stores a hashed password',
    'Build a /auth/login route that returns a JWT on valid credentials',
    'Write an authenticate middleware that rejects requests missing or forging a token',
    'Protect at least one route so it returns 401 when called without a valid token',
    'Load a JWT secret from process.env instead of hardcoding it',
  ],
  project: {
    name: 'Secure Notes API',
    description: 'Extend the Notes API from Node.js & Express with full JWT-based authentication so only logged-in users can read or write their own notes.',
  },
  lessons: [
    // ─────────────────────────────────────────────────────────────────
    // LESSON 1 — AUTHENTICATION VS AUTHORIZATION
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'auth-1',
      title: 'Lesson 1: Authentication and Authorization',
      content: `Before writing a single line of code it is worth being precise about two words that are often used interchangeably but mean very different things.

AUTHENTICATION — WHO ARE YOU?
Authentication is the process of verifying identity. When a user submits a username and password, the server checks whether those credentials belong to a real account. If they do, the user is authenticated.

Think of it like a lock on a door. Authentication is showing the key.

AUTHORIZATION — WHAT CAN YOU DO?
Authorization is the process of deciding what an authenticated user is allowed to do. A logged-in user might be allowed to read their own notes but not someone else's. An admin might be allowed to delete any account.

Think of it like the rooms in a building. Even after you get through the front door, some rooms require a different key.

In code, authentication comes first. Authorization comes after. You cannot authorize an anonymous request — you first need to know who is asking.

THE AUTHENTICATION FLOW
A typical username/password auth system works like this:

  1. User submits email and password via a form or API client
  2. Server looks up the account by email
  3. Server checks the submitted password against the stored (hashed) password
  4. If they match, the server issues a credential — a session ID or a token — and returns it
  5. The client stores that credential and sends it with every future request
  6. The server validates the credential on each request to know who is asking

TWO MAIN APPROACHES
Session-based authentication:
  - After login, the server creates a session record in memory or a database
  - The server sends the client a session ID (usually in a cookie)
  - On each request the server looks up the session ID to find the user
  - The server must store session state — this is called stateful auth
  - Works well for traditional server-rendered web apps

Token-based authentication (JWT):
  - After login, the server creates a signed token containing the user ID and returns it
  - The client stores the token (usually in memory or localStorage)
  - On each request the client sends the token in the Authorization header
  - The server verifies the token's signature — no database lookup needed
  - The server stores nothing — this is called stateless auth
  - Works well for REST APIs and apps with multiple server instances

This module focuses on JWT-based auth because it is the most common approach for the kind of REST APIs you built in Node.js & Express.

WHY DOES AUTH MATTER?
Without authentication:
  - Any person or bot can read all data on your server
  - Any request can create, modify, or delete records
  - There is no concept of ownership — notes belong to no one

With authentication:
  - Only registered users can access the API
  - Users can only see and modify their own data
  - You have an audit trail of who did what

COMMON ATTACK VECTORS (BRIEF OVERVIEW)
  Brute force     — repeatedly guessing passwords; mitigated by rate limiting
  Credential stuffing — trying leaked passwords from other sites; mitigated by bcrypt cost + rate limiting
  Token theft     — stealing a JWT from localStorage via XSS; mitigated by short expiry + httpOnly cookies
  MITM            — intercepting traffic; mitigated by HTTPS
  SQL injection via auth form — mitigated by parameterized queries (covered in SQL module)

You will address most of these by the end of this module.`,
      quiz: [
        {
          question: 'What is the difference between authentication and authorization?',
          options: [
            'Authentication checks what a user can do; authorization checks who they are',
            'Authentication verifies who a user is; authorization decides what they are allowed to do',
            'They mean the same thing — both are about logging in',
            'Authentication applies to APIs; authorization applies to web apps',
          ],
          answer: 1,
        },
        {
          question: 'Which of these describes stateless authentication?',
          options: [
            'The server stores a session record in a database for every logged-in user',
            'The client stores a signed token; the server verifies the signature on each request without looking anything up',
            'The user must log in again on every page load',
            'The server keeps an in-memory list of valid session IDs',
          ],
          answer: 1,
        },
        {
          question: 'In which order do authentication and authorization happen?',
          options: [
            'Authorization always happens first to decide if the request is worth authenticating',
            'They happen simultaneously in the same middleware function',
            'Authentication happens first (who are you?), then authorization (what can you do?)',
            'The order depends on the framework you are using',
          ],
          answer: 2,
        },
        {
          question: 'Which attack does rate limiting primarily help defend against?',
          options: [
            'SQL injection',
            'Cross-site scripting (XSS)',
            'Brute force and credential stuffing — repeatedly trying passwords',
            'Man-in-the-middle interception of traffic',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 1,
        projectStepLabel: 'Map out the auth flow',
        prompt: 'Write out the full request-response cycle for a login attempt in plain comments. Describe what the client sends, what the server checks, what happens on success, and what happens on failure. No working code is needed yet — just the design.',
        starterCode: `// auth-flow.js — design before you build
//
// Step 1: What does the client send to POST /auth/login?
//   Request body: ...
//
// Step 2: What does the server look up?
//   ...
//
// Step 3: What does the server check?
//   ...
//
// Step 4: What does the server return on SUCCESS?
//   Status: ...
//   Body: ...
//
// Step 5: What does the server return on FAILURE (wrong password)?
//   Status: ...
//   Body: ...
//
// Step 6: What does the client do with the success response?
//   ...`,
        solution: `// auth-flow.js — design before you build
//
// Step 1: What does the client send to POST /auth/login?
//   Request body: { email: 'user@example.com', password: 'secret123' }
//
// Step 2: What does the server look up?
//   Find the user record where email = 'user@example.com'
//
// Step 3: What does the server check?
//   Compare the submitted password against the stored hashed password using bcrypt.compare()
//
// Step 4: What does the server return on SUCCESS?
//   Status: 200 OK
//   Body: { token: '<signed JWT containing the user ID>' }
//
// Step 5: What does the server return on FAILURE (wrong password)?
//   Status: 401 Unauthorized
//   Body: { error: 'Invalid credentials' }
//   (Use the same message for wrong email AND wrong password — never reveal which one failed)
//
// Step 6: What does the client do with the success response?
//   Store the token (in memory, localStorage, or a secure cookie)
//   Include it in the Authorization header of every future request:
//   Authorization: Bearer <token>`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 2 — PASSWORD HASHING WITH BCRYPT
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'auth-2',
      title: 'Lesson 2: Password Hashing with bcrypt',
      content: `Never store a password in plain text. This is not a recommendation — it is an absolute rule. When a database is breached (and they are breached), plain-text passwords expose every user immediately. The fix is hashing.

WHAT IS HASHING?
A hash function takes an input of any length and produces a fixed-length output. The same input always produces the same output, but the process cannot be reversed — you cannot go from the hash back to the original password.

  password123  →  hash()  →  $2b$10$rJ7...long string...
  password123  →  hash()  →  $2b$10$rJ7...same long string

If an attacker steals the database, they get hashes — useless without being able to reverse them.

WHY NOT USE SHA-256 OR MD5?
SHA-256 and MD5 are cryptographic hash functions designed to be fast — they can process billions of inputs per second on modern hardware. That speed is a liability for passwords: an attacker with a stolen database can try every word in the dictionary plus millions of variations in seconds.

bcrypt is intentionally slow. It is a password hashing algorithm designed so that each hash takes a configurable amount of time to compute. Fast for one login; prohibitively slow for brute-forcing millions of guesses.

SALTS
Even with bcrypt, identical passwords would produce identical hashes — allowing an attacker to build a rainbow table (a precomputed list of hash → password mappings). bcrypt automatically generates a random salt for each password, mixing it into the hash. The salt is stored in the hash string itself.

  alice uses "password123"  →  $2b$10$SALT1...hash...
  bob   uses "password123"  →  $2b$10$SALT2...different hash...

Same password, different hashes. Rainbow tables are defeated.

THE COST FACTOR (ROUNDS)
bcrypt takes a cost factor — usually called rounds or saltRounds — that controls how many iterations it runs. Each increment doubles the computation time.

  10 rounds  →  ~100ms per hash  (recommended default)
  12 rounds  →  ~400ms per hash
  14 rounds  →  ~1.6s per hash

A value of 10 is the standard default. It makes login feel instant to users but makes brute-forcing millions of passwords take years.

INSTALLING BCRYPT
  npm install bcryptjs

(bcryptjs is a pure-JavaScript implementation — no native build step required, works everywhere. The original bcrypt package requires build tools and can be tricky on Windows.)

HASHING A PASSWORD
  const bcrypt = require('bcryptjs');

  async function hashPassword(plainText) {
    const saltRounds = 10;
    const hash = await bcrypt.hash(plainText, saltRounds);
    return hash;
  }

  // Example
  const hashed = await hashPassword('hunter2');
  console.log(hashed);
  // $2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy

Store this hash string in your database. Never store the original 'hunter2'.

VERIFYING A PASSWORD
When a user logs in, you compare the submitted password against the stored hash:

  const bcrypt = require('bcryptjs');

  async function verifyPassword(plainText, storedHash) {
    const match = await bcrypt.compare(plainText, storedHash);
    return match;  // true or false
  }

  const isValid = await verifyPassword('hunter2', storedHash);
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

bcrypt.compare() extracts the salt from storedHash, rehashes plainText with that salt, and compares. You never need to handle the salt yourself.

THE TIMING ATTACK DEFENCE
When a login fails, always return the same response time whether the email does not exist or the password is wrong. If you return instantly for "user not found" but take 100ms for "wrong password" (because bcrypt.compare ran), an attacker can tell which case they hit and enumerate valid emails.

Pattern: always call bcrypt.compare() even when the user is not found, using a dummy hash:

  const DUMMY_HASH = '$2b$10$invalidhashfortimingprotectiononly0000000000000000000';

  const user = await findUserByEmail(email);
  const hashToCompare = user ? user.passwordHash : DUMMY_HASH;
  const match = await bcrypt.compare(password, hashToCompare);

  if (!user || !match) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }`,
      quiz: [
        {
          question: 'Why is bcrypt preferred over SHA-256 for storing passwords?',
          options: [
            'bcrypt produces longer hashes, making them harder to store',
            'bcrypt is intentionally slow, making brute-force attacks against stolen hashes impractical',
            'bcrypt is faster than SHA-256, so logins complete more quickly',
            'SHA-256 cannot handle special characters in passwords',
          ],
          answer: 1,
        },
        {
          question: 'What is the purpose of a salt in password hashing?',
          options: [
            'It makes the hash longer so it takes more space to store',
            'It speeds up the hashing process for legitimate users',
            'It is a random value mixed into each hash so identical passwords produce different hashes, defeating rainbow tables',
            'It encrypts the hash so only the server can read it',
          ],
          answer: 2,
        },
        {
          question: 'What does bcrypt.compare(plainText, storedHash) return?',
          options: [
            'The original plain-text password extracted from the hash',
            'A new hash of plainText',
            'A boolean — true if plainText matches the password that was hashed to produce storedHash',
            'The salt that was used when the hash was created',
          ],
          answer: 2,
        },
        {
          question: 'What is a timing attack in the context of a login endpoint?',
          options: [
            'An attack that sends thousands of requests simultaneously to overload the server',
            'An attack that exploits differences in response time to infer whether an email exists in the database',
            'An attack that sets the system clock back to reuse expired tokens',
            'An attack that waits for a JWT to expire before replaying it',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 2,
        projectStepLabel: 'Hash and verify a password',
        prompt: 'Write two async functions: hashPassword(plainText) that returns a bcrypt hash, and checkPassword(plainText, hash) that returns true or false. Then demonstrate them by hashing "mySecret99" and verifying both the correct and an incorrect password against the hash.',
        starterCode: `// password-utils.js
const bcrypt = require('bcryptjs');

async function hashPassword(plainText) {
  // Hash plainText with 10 salt rounds and return the hash string
}

async function checkPassword(plainText, hash) {
  // Return true if plainText matches hash, false otherwise
}

// Demonstration
async function main() {
  const hash = await hashPassword('mySecret99');
  console.log('Hash:', hash);

  const correct = await checkPassword('mySecret99', hash);
  console.log('Correct password matches:', correct);  // true

  const wrong = await checkPassword('wrongPassword', hash);
  console.log('Wrong password matches:', wrong);        // false
}

main();`,
        solution: `// password-utils.js
const bcrypt = require('bcryptjs');

async function hashPassword(plainText) {
  return bcrypt.hash(plainText, 10);
}

async function checkPassword(plainText, hash) {
  return bcrypt.compare(plainText, hash);
}

async function main() {
  const hash = await hashPassword('mySecret99');
  console.log('Hash:', hash);

  const correct = await checkPassword('mySecret99', hash);
  console.log('Correct password matches:', correct);  // true

  const wrong = await checkPassword('wrongPassword', hash);
  console.log('Wrong password matches:', wrong);        // false
}

main();`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 3 — JSON WEB TOKENS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'auth-3',
      title: 'Lesson 3: JSON Web Tokens (JWT)',
      content: `A JSON Web Token is a compact, self-contained credential. After a user logs in, the server creates a JWT, signs it, and returns it to the client. The client includes that token in every subsequent request. The server verifies the token's signature to confirm it is genuine — without looking anything up in a database.

THE THREE PARTS OF A JWT
A JWT is a string of three base64url-encoded sections separated by dots:

  header.payload.signature

HEADER
The header declares the token type and the signing algorithm:
  {
    "alg": "HS256",
    "typ": "JWT"
  }

HS256 means HMAC-SHA256 — a symmetric signing algorithm (the same secret is used to sign and verify).

PAYLOAD
The payload contains claims — key-value pairs about the user and the token itself:
  {
    "sub": "user-123",
    "email": "alice@example.com",
    "iat": 1700000000,
    "exp": 1700003600
  }

  sub   (subject)   — the user ID
  iat   (issued at) — Unix timestamp when the token was created
  exp   (expiry)    — Unix timestamp when the token expires

You can add any fields you need. Keep the payload small — it is base64-encoded, not encrypted, so anyone can decode it. Never put a password or other secret in a JWT payload.

SIGNATURE
The signature is calculated from the encoded header + payload + a secret key:
  HMACSHA256(base64(header) + '.' + base64(payload), SECRET_KEY)

This is what prevents tampering. If an attacker changes the payload (to give themselves admin rights, say), the signature will not match and the server will reject the token.

INSTALLING JSONWEBTOKEN
  npm install jsonwebtoken

SIGNING A TOKEN
  const jwt = require('jsonwebtoken');

  function issueToken(userId) {
    const payload = { sub: userId };
    const secret  = process.env.JWT_SECRET;
    const options = { expiresIn: '1h' };
    return jwt.sign(payload, secret, options);
  }

  const token = issueToken('user-123');
  // Returns something like: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyLTEyMyIsImlhdCI6...

expiresIn accepts:
  '1h'   — one hour
  '15m'  — fifteen minutes
  '7d'   — seven days
  3600   — 3600 seconds (number = seconds)

VERIFYING A TOKEN
  function verifyToken(token) {
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      return payload;  // { sub: 'user-123', iat: ..., exp: ... }
    } catch (err) {
      return null;  // invalid or expired
    }
  }

jwt.verify() throws if the token is forged, tampered with, or expired. Catching the error and returning null lets you treat all failures the same way.

Possible errors:
  JsonWebTokenError  — bad signature, malformed token
  TokenExpiredError  — token has passed its exp time
  NotBeforeError     — token used before its nbf (not before) time

DECODING WITHOUT VERIFYING
Sometimes you need to inspect a token's payload without verifying (e.g., to read the user ID before fetching the secret). Use jwt.decode():
  const payload = jwt.decode(token);  // no signature check — do NOT trust the result for auth

This is for debugging or reading non-sensitive claims only. Always verify before trusting.

THE JWT_SECRET
The secret is what makes signatures trustworthy. Anyone with the secret can create valid tokens. It must:
  - Be long and random (at least 32 random characters)
  - Live only in environment variables — never hardcoded, never committed to git
  - Be rotated if compromised

Generate a good secret:
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

Store it in a .env file (and add .env to .gitignore):
  JWT_SECRET=a3f9d2b1...your64charstring...

Load it with dotenv:
  npm install dotenv
  require('dotenv').config();   // at the top of your entry file
  const secret = process.env.JWT_SECRET;

WHERE CLIENTS STORE TOKENS
  localStorage  — easy, but vulnerable to XSS attacks (injected script can read it)
  httpOnly cookie — cannot be read by JavaScript, safer against XSS, but needs CSRF protection
  In-memory (variable) — safest against XSS, but lost on page refresh

For this module's API exercises the client will be a tool like curl or an API client, so storage is not a concern. In a real web app, prefer httpOnly cookies for sensitive applications.`,
      quiz: [
        {
          question: 'Which part of a JWT prevents an attacker from modifying the payload?',
          options: [
            'The base64 encoding, which scrambles the content',
            'The header, which declares the algorithm',
            'The signature, calculated from the header, payload, and a secret — tampering breaks the signature',
            'The expiry claim (exp), which makes old tokens invalid',
          ],
          answer: 2,
        },
        {
          question: 'The payload of a JWT is base64url-encoded. What does this mean for sensitive data?',
          options: [
            'Sensitive data is safe in the payload because base64 is an encryption scheme',
            'Anyone can decode the payload — never put passwords or secrets in a JWT payload',
            'Only the server can decode the payload because it has the secret key',
            'Base64 encoding compresses the payload so it must stay under 256 bytes',
          ],
          answer: 1,
        },
        {
          question: 'What does jwt.verify() do when the token has expired?',
          options: [
            'It returns the payload with an extra "expired: true" field',
            'It returns null',
            'It throws a TokenExpiredError',
            'It automatically issues a new token with a fresh expiry',
          ],
          answer: 2,
        },
        {
          question: 'Why should a JWT secret be stored in an environment variable rather than hardcoded in the source file?',
          options: [
            'Environment variables load faster than string literals',
            'Hardcoded secrets are committed to source control, exposing them to anyone who can read the repository',
            'jwt.sign() only accepts secrets from process.env, not string literals',
            'Environment variables are automatically rotated by the OS every 24 hours',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 3,
        projectStepLabel: 'Sign and verify a JWT',
        prompt: 'Write two functions: issueToken(userId) that signs a JWT containing the user ID with a 1-hour expiry, and authenticate(token) that verifies it and returns the user ID, or null if invalid. Test both with a valid token and a tampered one.',
        starterCode: `// jwt-utils.js
// npm install jsonwebtoken dotenv
require('dotenv').config();
const jwt = require('jsonwebtoken');

// WARNING: never deploy without JWT_SECRET set in .env — this fallback is for
// local offline testing only. Any code using 'dev-secret-change-me' can have
// its tokens forged by anyone who knows that string.
const SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

function issueToken(userId) {
  // Sign a token with { sub: userId } and expiresIn: '1h'
}

function authenticate(token) {
  // Verify the token and return the sub claim (userId), or null on failure
}

// Test
const token = issueToken('user-42');
console.log('Token:', token);

const userId = authenticate(token);
console.log('Verified user ID:', userId);  // 'user-42'

const badToken = token.slice(0, -5) + 'XXXXX';  // tampered
const result  = authenticate(badToken);
console.log('Tampered token result:', result);    // null`,
        solution: `// jwt-utils.js
require('dotenv').config();
const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

function issueToken(userId) {
  return jwt.sign({ sub: userId }, SECRET, { expiresIn: '1h' });
}

function authenticate(token) {
  try {
    const payload = jwt.verify(token, SECRET);
    return payload.sub;
  } catch {
    return null;
  }
}

const token = issueToken('user-42');
console.log('Token:', token);

const userId = authenticate(token);
console.log('Verified user ID:', userId);  // 'user-42'

const badToken = token.slice(0, -5) + 'XXXXX';
const result  = authenticate(badToken);
console.log('Tampered token result:', result);    // null`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 4 — REGISTRATION AND LOGIN ROUTES
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'auth-4',
      title: 'Lesson 4: Registration and Login Routes',
      content: `With bcrypt and JWT in place, you can build the two routes that every auth system needs: a registration endpoint that creates accounts and a login endpoint that authenticates users and issues tokens.

PROJECT SETUP
  npm install express bcryptjs jsonwebtoken dotenv
  touch .env
  # Add to .env:  JWT_SECRET=<your64charstring>

USER STORAGE
For this module we will store users in a plain JavaScript array (in-memory). The same logic applies when swapping in a real database — only the findUser and saveUser calls change.

  // users.js — in-memory user store
  const users = [];

  function findByEmail(email) {
    return users.find(u => u.email === email.toLowerCase()) || null;
  }

  function createUser(email, passwordHash) {
    const user = { id: Date.now().toString(), email: email.toLowerCase(), passwordHash };
    users.push(user);
    return user;
  }

  module.exports = { findByEmail, createUser };

THE REGISTRATION ROUTE
POST /auth/register
  - Validate that email and password are present
  - Check the email is not already registered
  - Hash the password
  - Save the user
  - Return 201 Created with the new user ID (never return the hash)

  const express  = require('express');
  const bcrypt   = require('bcryptjs');
  const { findByEmail, createUser } = require('./users');

  const router = express.Router();

  router.post('/register', async (req, res, next) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'email and password are required' });
      }
      if (password.length < 8) {
        return res.status(400).json({ error: 'password must be at least 8 characters' });
      }
      if (findByEmail(email)) {
        return res.status(409).json({ error: 'email already registered' });
      }

      const hash = await bcrypt.hash(password, 10);
      const user = createUser(email, hash);

      res.status(201).json({ id: user.id, email: user.email });
    } catch (err) { next(err); }
  });

Status codes to use:
  400 Bad Request   — missing or invalid input
  409 Conflict      — email already taken
  201 Created       — account created successfully

THE LOGIN ROUTE
POST /auth/login
  - Look up the user by email
  - Run bcrypt.compare() — always, even if the user does not exist (timing protection)
  - If either check fails, return 401 with a generic message
  - On success, sign and return a JWT

  const jwt = require('jsonwebtoken');
  const DUMMY = '$2b$10$invalidhashfortimingprotectiononly0000000000000000000';

  router.post('/login', async (req, res, next) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'email and password are required' });
      }

      const user        = findByEmail(email);
      const hashToCheck = user ? user.passwordHash : DUMMY;
      const match       = await bcrypt.compare(password, hashToCheck);

      if (!user || !match) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
      res.json({ token });
    } catch (err) { next(err); }
  });

WIRING IT ALL UP
  // server.js
  require('dotenv').config();
  const express = require('express');
  const authRouter = require('./auth');

  const app = express();
  app.use(express.json());
  app.use('/auth', authRouter);

  app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message });
  });

  app.listen(3000, () => console.log('Auth server on port 3000'));

TESTING WITH CURL
Register:
  curl -X POST http://localhost:3000/auth/register \
    -H "Content-Type: application/json" \
    -d '{"email":"alice@example.com","password":"hunter2!!"}'

Login:
  curl -X POST http://localhost:3000/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"alice@example.com","password":"hunter2!!"}'

A successful login response looks like:
  { "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxNzAw..." }

WHAT NOT TO DO
  - Never return the passwordHash in any response
  - Never return 404 when an email is not found — use 401 with 'Invalid credentials'
    (telling attackers which emails exist is called user enumeration)
  - Never store the plain-text password at any point`,
      quiz: [
        {
          question: 'Why should a failed login return 401 with "Invalid credentials" rather than "Email not found"?',
          options: [
            'The 401 status code is required for all login failures regardless of reason',
            'Revealing which field failed tells attackers which email addresses are registered — this is called user enumeration',
            '"Email not found" is not a valid HTTP error message',
            'Specific messages cause the browser to show a password manager prompt',
          ],
          answer: 1,
        },
        {
          question: 'Why is bcrypt.compare() called even when the user is not found in the database?',
          options: [
            'bcrypt.compare() needs to be warmed up before it can hash a new password',
            'To prevent timing attacks — returning instantly for unknown emails would reveal which emails are registered',
            'The database might return a cached user that is not in the current result set',
            'It is called to generate the error message in the 401 response',
          ],
          answer: 1,
        },
        {
          question: 'What HTTP status code is appropriate when a user tries to register with an email that is already in use?',
          options: [
            '400 Bad Request — the input was invalid',
            '401 Unauthorized — the user is not allowed to register',
            '409 Conflict — the resource (this email) already exists',
            '422 Unprocessable Entity — the email format is wrong',
          ],
          answer: 2,
        },
        {
          question: 'Which of these fields should NEVER be included in a registration or login response?',
          options: [
            'The user ID',
            'The user email',
            'The JWT token (on login)',
            'The passwordHash',
          ],
          answer: 3,
        },
      ],
      exercise: {
        projectStep: 4,
        projectStepLabel: 'Build the register and login routes',
        prompt: 'Create auth.js exporting an Express router with POST /register and POST /login. Register should validate input, reject duplicate emails, hash the password, and return 201 with { id, email }. Login should return a signed JWT on valid credentials or 401 on failure.',
        starterCode: `// auth.js
const express = require('express');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');

const router = express.Router();

// In-memory user store
const users = [];
const DUMMY  = '$2b$10$invalidhashfortimingprotectiononly0000000000000000000';

// POST /auth/register
router.post('/register', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    // 1. Validate email and password are present
    // 2. Reject if password < 8 characters
    // 3. Reject with 409 if email already registered
    // 4. Hash the password
    // 5. Save user to the array
    // 6. Return 201 with { id, email }
  } catch (err) { next(err); }
});

// POST /auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    // 1. Validate email and password are present
    // 2. Look up user (always call bcrypt.compare even if not found)
    // 3. Return 401 if user not found or password wrong
    // 4. Sign a JWT with sub = user.id, expiresIn '1h'
    // 5. Return { token }
  } catch (err) { next(err); }
});

module.exports = router;`,
        solution: `// auth.js
const express = require('express');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');

const router = express.Router();
const users  = [];
const DUMMY  = '$2b$10$invalidhashfortimingprotectiononly0000000000000000000';

router.post('/register', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)      return res.status(400).json({ error: 'email and password are required' });
    if (password.length < 8)      return res.status(400).json({ error: 'password must be at least 8 characters' });
    if (users.find(u => u.email === email.toLowerCase())) {
      return res.status(409).json({ error: 'email already registered' });
    }
    const hash = await bcrypt.hash(password, 10);
    const user = { id: Date.now().toString(), email: email.toLowerCase(), passwordHash: hash };
    users.push(user);
    res.status(201).json({ id: user.id, email: user.email });
  } catch (err) { next(err); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email and password are required' });
    const user        = users.find(u => u.email === email.toLowerCase()) || null;
    const hashToCheck = user ? user.passwordHash : DUMMY;
    const match       = await bcrypt.compare(password, hashToCheck);
    if (!user || !match) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (err) { next(err); }
});

module.exports = router;`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 5 — PROTECTED ROUTES WITH MIDDLEWARE
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'auth-5',
      title: 'Lesson 5: Protected Routes with Middleware',
      content: `A login endpoint is useless if the rest of your API is still open to anyone. The bridge between issuing a token and protecting resources is middleware.

THE BEARER TOKEN CONVENTION
Clients include their JWT in every request using the Authorization header:

  Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOi...

Bearer <token> is the standard format. Your middleware extracts the token after the word "Bearer".

WRITING THE AUTHENTICATE MIDDLEWARE

  // middleware/authenticate.js
  const jwt = require('jsonwebtoken');

  function authenticate(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.slice(7);  // remove 'Bearer '

    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = { id: payload.sub };   // attach user to the request
      next();
    } catch {
      res.status(401).json({ error: 'Invalid or expired token' });
    }
  }

  module.exports = authenticate;

The key steps are:
  1. Read the Authorization header
  2. Check it starts with 'Bearer '
  3. Extract the token
  4. Verify with jwt.verify() — throws on failure
  5. Attach the payload to req.user
  6. Call next() to pass control to the route handler

USING THE MIDDLEWARE ON A SINGLE ROUTE
Pass authenticate as an argument before the route handler:

  const authenticate = require('./middleware/authenticate');

  app.get('/api/profile', authenticate, (req, res) => {
    res.json({ id: req.user.id, message: 'You are authenticated' });
  });

PROTECTING MULTIPLE ROUTES AT ONCE
Apply authenticate to an entire router:

  const router = express.Router();
  router.use(authenticate);     // every route below this requires a valid token

  router.get('/notes', (req, res) => { ... });
  router.post('/notes', (req, res) => { ... });
  router.delete('/notes/:id', (req, res) => { ... });

PROTECTING ROUTES GLOBALLY (WITH EXCEPTIONS)
Sometimes most of your app is protected and only a few endpoints are public. Apply authenticate to the whole app and mount public routes before it:

  // Public routes (no token needed)
  app.use('/auth', authRouter);

  // Everything below requires a token
  app.use(authenticate);
  app.use('/api', apiRouter);

USING REQ.USER IN A ROUTE HANDLER
Once authenticate runs, req.user.id is the authenticated user's ID. Use it to scope data to the right user:

  router.get('/notes', (req, res) => {
    const myNotes = notes.filter(n => n.ownerId === req.user.id);
    res.json(myNotes);
  });

  router.post('/notes', (req, res) => {
    const note = { id: Date.now().toString(), ownerId: req.user.id, text: req.body.text };
    notes.push(note);
    res.status(201).json(note);
  });

TESTING WITH CURL
  # 1. Login to get a token
  TOKEN=$(curl -s -X POST http://localhost:3000/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"alice@example.com","password":"hunter2!!"}' | node -e "process.stdin.resume();let d='';process.stdin.on('data',c=>d+=c);process.stdin.on('end',()=>console.log(JSON.parse(d).token))")

  # 2. Access a protected route with the token
  curl http://localhost:3000/api/notes \
    -H "Authorization: Bearer $TOKEN"

  # 3. Try without a token — expect 401
  curl http://localhost:3000/api/notes

THE 401 vs 403 DISTINCTION
  401 Unauthorized — the request has no valid credentials (no token, bad token, expired)
    → prompt the client to log in
  403 Forbidden    — credentials are valid but the user lacks permission for this action
    → the user is logged in but trying to access something they cannot

  Example:
    Alice is logged in (her token is valid — not 401)
    She tries to delete Bob's note (she is not allowed — this is 403)

Always return 401 for missing/invalid tokens and 403 for authorization failures on valid tokens.`,
      quiz: [
        {
          question: 'How should a client include a JWT in an API request?',
          options: [
            'In the request body under the key "token"',
            'In the URL as a query parameter: ?token=<jwt>',
            'In the Authorization header with the Bearer scheme: "Bearer <jwt>"',
            'In a cookie named "jwt"',
          ],
          answer: 2,
        },
        {
          question: 'What does the authenticate middleware store on req.user?',
          options: [
            'The full user object fetched from the database',
            'The raw JWT string so route handlers can re-verify it',
            'The verified payload data (such as the user ID) extracted from the token',
            'A boolean confirming the user is authenticated',
          ],
          answer: 2,
        },
        {
          question: 'A logged-in user sends a valid JWT but tries to delete another user\'s resource. What status code should the server return?',
          options: [
            '401 Unauthorized — the token is not valid for this operation',
            '403 Forbidden — the token is valid but the user does not have permission for this specific action',
            '404 Not Found — hide the resource from unauthorized users entirely',
            '400 Bad Request — the user ID in the token does not match the resource owner',
          ],
          answer: 1,
        },
        {
          question: 'What happens if you call next() at the end of the authenticate middleware?',
          options: [
            'The server sends a 200 OK response immediately',
            'Control passes to the next middleware or route handler in the chain',
            'The JWT is automatically refreshed with a new expiry time',
            'The request is logged to the database',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 5,
        projectStepLabel: 'Write the authenticate middleware and protect the notes routes',
        prompt: 'Create middleware/authenticate.js that extracts and verifies the Bearer token from the Authorization header, attaches { id } to req.user, or returns 401. Then create notes.js, a router with GET /notes and POST /notes that is fully protected — all notes are scoped to the authenticated user.',
        starterCode: `// middleware/authenticate.js
const jwt = require('jsonwebtoken');

function authenticate(req, res, next) {
  // 1. Read req.headers['authorization']
  // 2. Check it exists and starts with 'Bearer '
  // 3. Extract the token (slice off 'Bearer ')
  // 4. jwt.verify — attach req.user = { id: payload.sub } and call next()
  // 5. On error return 401
}

module.exports = authenticate;

// ─────────────────────────────────────
// notes.js
const express      = require('express');
const authenticate = require('./middleware/authenticate');

const router = express.Router();
router.use(authenticate);  // protect all routes below

const notes = [];  // shared in-memory store

// GET /api/notes — return only the caller's notes
router.get('/', (req, res) => {
  // filter notes by req.user.id
});

// POST /api/notes — create a note owned by the caller
router.post('/', (req, res) => {
  // create note with ownerId = req.user.id
});

module.exports = router;`,
        solution: `// middleware/authenticate.js
const jwt = require('jsonwebtoken');

function authenticate(req, res, next) {
  const header = req.headers['authorization'];
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }
  const token = header.slice(7);
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: payload.sub };
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

module.exports = authenticate;

// ─────────────────────────────────────
// notes.js
const express      = require('express');
const authenticate = require('./middleware/authenticate');

const router = express.Router();
router.use(authenticate);

const notes = [];

router.get('/', (req, res) => {
  const myNotes = notes.filter(n => n.ownerId === req.user.id);
  res.json(myNotes);
});

router.post('/', (req, res) => {
  if (!req.body.text) return res.status(400).json({ error: 'text is required' });
  const note = { id: Date.now().toString(), ownerId: req.user.id, text: req.body.text };
  notes.push(note);
  res.status(201).json(note);
});

module.exports = router;`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 6 — SECURITY HARDENING
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'auth-6',
      title: 'Lesson 6: Security Hardening',
      content: `A working auth system is a foundation. Hardening it means closing the gaps that a motivated attacker will probe once they find the system. Most of these measures are one- or two-line changes with npm packages.

ENVIRONMENT VARIABLES — PROTECT YOUR SECRETS
Hard-coding secrets is the fastest way to compromise a system. The pattern:
  1. Store secrets in a .env file: JWT_SECRET=abc123, DB_PASSWORD=xyz
  2. Add .env to .gitignore immediately — before the first commit
  3. Load with dotenv at app start: require('dotenv').config()
  4. Access via process.env: process.env.JWT_SECRET
  5. In production, set env vars in your hosting platform's dashboard

For deployment, never copy the .env file to the server. Set each variable individually in Railway, Render, Heroku, or your CI/CD pipeline.

What goes in environment variables:
  - JWT secrets
  - Database passwords and connection strings
  - API keys for third-party services
  - Any value that changes between development and production

CORS — CROSS-ORIGIN RESOURCE SHARING
Browsers block JavaScript on one origin (domain + port) from making requests to a different origin. CORS headers tell the browser which origins are allowed.

Without CORS config your API will silently fail when called from a frontend on a different port or domain.

  npm install cors

  const cors = require('cors');

  app.use(cors({
    origin: 'http://localhost:5173',  // your frontend URL
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }));

For a public API (open to all origins):
  app.use(cors());  // allows *

For production, always specify allowed origins — never use wildcard * in an API that handles authenticated requests with cookies.

RATE LIMITING — SLOW DOWN BRUTE FORCE ATTACKS
Without rate limiting, an attacker can try thousands of password guesses per second against your login endpoint. Rate limiting caps how many requests a single IP can make in a time window.

  npm install express-rate-limit

  const rateLimit = require('express-rate-limit');

  const loginLimiter = rateLimit({
    windowMs:  15 * 60 * 1000,  // 15-minute window
    max:       10,               // max 10 attempts per window per IP
    message:   { error: 'Too many login attempts, please try again later' },
  });

  app.post('/auth/login', loginLimiter, authRouter);

Apply a tighter limit to login and register than to general API endpoints. A registered user reading data 500 times in 15 minutes is unusual but possible; 10 login attempts per 15 minutes is generous for a human and very tight for a bot.

HELMET — SECURITY HTTP HEADERS
Helmet sets a collection of HTTP response headers that defend against common browser-based attacks.

  npm install helmet

  const helmet = require('helmet');
  app.use(helmet());

Headers helmet sets (selected):
  Content-Security-Policy    — restricts what resources the page can load (limits XSS damage)
  X-Frame-Options            — prevents clickjacking by blocking iframes
  X-Content-Type-Options     — prevents MIME-type sniffing
  Strict-Transport-Security  — forces HTTPS after first visit
  Referrer-Policy            — controls what URL is sent in the Referer header

One line of helmet() replaces many manual header settings.

INPUT VALIDATION
Never trust data from req.body. At minimum, check that expected fields exist and are the right type. For more thorough validation use a library.

  npm install express-validator

  const { body, validationResult } = require('express-validator');

  router.post('/register',
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 }),
    async (req, res, next) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      // ... rest of registration logic
    }
  );

HTTPS IN PRODUCTION
All the security above is undermined if traffic is sent in plain text. HTTPS encrypts the connection so interceptors cannot read the JWT or password.

  - In development: HTTP is fine — traffic does not leave your machine
  - On Railway, Render, Heroku, Vercel: HTTPS is provided automatically — no config needed
  - On a raw VPS: use nginx as a reverse proxy with Let's Encrypt (Certbot) for free TLS certificates

RECOMMENDED HARDENING CHECKLIST
  [ ] .env file created, JWT_SECRET set, .env in .gitignore
  [ ] dotenv loaded at app start before any code reads process.env
  [ ] helmet() applied as first middleware
  [ ] cors() applied with explicit origin list (not wildcard for authenticated APIs)
  [ ] Rate limiter on /auth/login and /auth/register (10 req / 15 min)
  [ ] Input validation on all routes that accept a request body
  [ ] No secrets in source code — search your repo: grep -r "secret\|password\|key" --include="*.js"
  [ ] HTTPS in production`,
      quiz: [
        {
          question: 'What should you do immediately after creating a .env file?',
          options: [
            'Commit it to git so your teammates have the same secrets',
            'Add .env to .gitignore so it is never committed to source control',
            'Encrypt it with gpg before storing it on disk',
            'Upload it to an S3 bucket for backup',
          ],
          answer: 1,
        },
        {
          question: 'What problem does rate limiting on the login endpoint solve?',
          options: [
            'It prevents the JWT secret from being exposed in logs',
            'It stops brute-force and credential-stuffing attacks by capping the number of attempts per IP per time window',
            'It prevents two users from logging in with the same email address simultaneously',
            'It ensures the bcrypt hash is computed with enough rounds',
          ],
          answer: 1,
        },
        {
          question: 'What does CORS configuration do?',
          options: [
            'It encrypts the response body when it crosses domain boundaries',
            'It tells the browser which origins are allowed to make requests to your API, preventing unauthorized cross-origin calls',
            'It redirects HTTP traffic to HTTPS',
            'It validates that the JWT was issued by the correct server',
          ],
          answer: 1,
        },
        {
          question: 'Which package sets security-related HTTP headers including Content-Security-Policy and X-Frame-Options in one line?',
          options: [
            'cors',
            'express-rate-limit',
            'helmet',
            'dotenv',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 6,
        projectStepLabel: 'Harden the server',
        prompt: 'Update server.js to apply helmet, CORS (allow http://localhost:5173), a rate limiter of 10 requests per 15 minutes on the /auth routes, and input validation on the register route. Confirm all secrets are loaded from process.env via dotenv.',
        starterCode: `// server.js
require('dotenv').config();
const express   = require('express');
const helmet    = require('helmet');
const cors      = require('cors');
const rateLimit = require('express-rate-limit');
const authRouter = require('./auth');
const notesRouter = require('./notes');

const app = express();

// 1. Apply helmet as the first middleware
// 2. Apply cors — allow only http://localhost:5173
// 3. JSON body parsing
// 4. Create a rate limiter: 10 requests per 15 minutes
// 5. Mount authRouter at /auth WITH the rate limiter
// 6. Mount notesRouter at /api/notes (no rate limit — authenticate middleware already protects it)

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

app.listen(3000, () => console.log('Secure server on port 3000'));`,
        solution: `// server.js
require('dotenv').config();
const express    = require('express');
const helmet     = require('helmet');
const cors       = require('cors');
const rateLimit  = require('express-rate-limit');
const authRouter  = require('./auth');
const notesRouter = require('./notes');

const app = express();

app.use(helmet());
app.use(cors({ origin: 'http://localhost:5173', allowedHeaders: ['Content-Type', 'Authorization'] }));
app.use(express.json());

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Too many requests, please try again later' },
});

app.use('/auth', authLimiter, authRouter);
app.use('/api/notes', notesRouter);

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

app.listen(3000, () => console.log('Secure server on port 3000'));`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 7 — THE COMPLETE AUTH SYSTEM
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'auth-7',
      title: 'Lesson 7: The Complete Auth System',
      content: `The previous six lessons built each piece of the auth puzzle. This lesson assembles them into a complete, production-ready system and introduces the refresh-token pattern that keeps sessions alive securely.

THE FULL FLOW REVIEW
  1. POST /auth/register  — validate → hash password → store user → 201
  2. POST /auth/login     — find user → bcrypt.compare → sign JWT → 200 { token }
  3. Authenticated request → Authorization: Bearer <token> → authenticate middleware → req.user set → route handler runs
  4. Protected route — uses req.user.id to scope data to the caller

THE REFRESH TOKEN PATTERN
Access tokens (the JWTs you have been issuing) are intentionally short-lived — 15 minutes to 1 hour. This limits the damage if a token is stolen: it expires before an attacker can do much.

But short-lived tokens create a poor user experience: the user is logged out every hour. The refresh token pattern solves this.

HOW IT WORKS
On login, the server issues two tokens:
  - access token  — short-lived (15 min), used for API calls
  - refresh token — long-lived (7 days), used only to get a new access token

  POST /auth/login →
    { accessToken: 'eyJ... (15m)', refreshToken: 'eyJ... (7d)' }

The client stores the refresh token in an httpOnly cookie (safe from JS) and the access token in memory.

When the access token expires:
  POST /auth/refresh  with the refresh token →
    { accessToken: 'eyJ... (new 15m)' }

The server verifies the refresh token (a valid JWT signed with its own secret), then issues a fresh access token. The user never notices the rotation.

ON LOGOUT
Tokens are stateless — you cannot truly "invalidate" a JWT before it expires. Options:
  Option A — Short expiry + no server-side state
    Accept the risk that an access token is valid for up to 15 minutes after logout.
    Fine for most applications.
  Option B — Token blocklist
    Maintain a small in-memory or Redis set of revoked token IDs (the jti claim).
    On each request, check whether the token ID is in the blocklist.
    Expire blocklist entries when the token would have expired anyway.
  Option C — Server-issued refresh token rotation
    When a refresh token is used, invalidate it and issue a new one.
    If a stolen refresh token is replayed, the server detects the reuse and invalidates the entire family.

For the project, implement Option A (short expiry) and add a client-side /logout that simply discards the access token.

COMPLETE FILE STRUCTURE

  secure-notes-api/
  ├── .env                    JWT_SECRET, REFRESH_SECRET
  ├── .gitignore              node_modules, .env
  ├── package.json
  ├── server.js               express app, middleware, mount routes
  ├── auth.js                 /auth/register, /auth/login, /auth/refresh
  ├── notes.js                /api/notes CRUD (protected)
  ├── users.js                in-memory user store (or database layer)
  └── middleware/
      └── authenticate.js     JWT verification middleware

ADDING THE REFRESH ROUTE

  // auth.js (additions)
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

  // Update /auth/login to issue both tokens:
  const accessToken  = jwt.sign({ sub: user.id }, process.env.JWT_SECRET,  { expiresIn: '15m' });
  const refreshToken = jwt.sign({ sub: user.id }, process.env.REFRESH_SECRET, { expiresIn: '7d' });
  res.json({ accessToken, refreshToken });

Add to .env:
  JWT_SECRET=<32-char random hex>
  REFRESH_SECRET=<different 32-char random hex>

The two tokens use different secrets so a leaked access token cannot be used to forge a refresh token.

REAL-WORLD CONSIDERATIONS
Storing passwords:
  Add a unique index on the email column in your database to prevent duplicate registrations at the data layer, not just the application layer.

Token storage on the client:
  - API test tools (curl, Postman): paste the token manually
  - React/Vue app: store access token in state; refresh token in an httpOnly cookie
  - Never store access tokens in localStorage if the app renders untrusted HTML

Rotating secrets:
  When you rotate JWT_SECRET all existing tokens become invalid immediately — all users are logged out. Coordinate this with a maintenance window or implement token versioning.

Logging:
  Log failed authentication attempts (email, IP, timestamp) — this gives you an audit trail and helps detect attacks. Never log the password or the token value.

Database-backed users:
  Swap the in-memory users array for a SQL or NoSQL query. The auth logic (bcrypt, JWT) stays identical — only findByEmail and createUser change.

YOU HAVE BUILT:
  [ ] User registration with hashed passwords
  [ ] Login with timing-safe password comparison and JWT issuance
  [ ] Protected routes that scope data to the authenticated user
  [ ] A hardened server with helmet, CORS, rate limiting, and env-var secrets
  [ ] A refresh-token pattern for long-lived sessions`,
      quiz: [
        {
          question: 'Why should access tokens have a short expiry (15 minutes) rather than a long one (30 days)?',
          options: [
            'Short tokens take less space in the Authorization header',
            'JWT libraries require expiry values under 24 hours',
            'If a token is stolen, a short expiry limits how long an attacker can use it before it becomes invalid',
            'Short expiry forces bcrypt to re-hash the password more often, keeping it secure',
          ],
          answer: 2,
        },
        {
          question: 'What is the purpose of the refresh token?',
          options: [
            'To re-verify the user password every hour without asking them to log in again',
            'To allow the client to obtain a new short-lived access token without the user re-entering their credentials',
            'To encrypt the access token before storing it in localStorage',
            'To replace the JWT_SECRET after each login so the same token cannot be reused',
          ],
          answer: 1,
        },
        {
          question: 'Why should the refresh token be signed with a different secret than the access token?',
          options: [
            'The refresh token library requires a separate secret for each token type',
            'Signing with different secrets means a leaked access token cannot be used to forge a refresh token',
            'Different secrets allow the tokens to have different expiry formats',
            'Using one secret for both tokens would cause them to have identical signatures',
          ],
          answer: 1,
        },
        {
          question: 'Which of these is the safest place for a web app to store a refresh token?',
          options: [
            'localStorage — easily accessible to JavaScript',
            'A JavaScript variable in memory — lost on page refresh',
            'An httpOnly cookie — cannot be read by JavaScript, so XSS attacks cannot steal it',
            'A query parameter in the URL — survives page refreshes via browser history',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 7,
        projectStepLabel: 'Add refresh tokens and complete the Secure Notes API',
        prompt: 'Update auth.js so POST /auth/login returns both accessToken (15m) and refreshToken (7d) signed with separate secrets. Add POST /auth/refresh that verifies the refresh token and returns a new access token. Test the full flow: register → login → access a note → let the token expire → use refresh to get a new one.',
        starterCode: `// auth.js (complete version with refresh tokens)
const express = require('express');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');

const router = express.Router();
const users  = [];
const DUMMY  = '$2b$10$invalidhashfortimingprotectiononly0000000000000000000';

// POST /auth/register (unchanged from lesson 4)
router.post('/register', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)    return res.status(400).json({ error: 'email and password are required' });
    if (password.length < 8)    return res.status(400).json({ error: 'password must be at least 8 characters' });
    if (users.find(u => u.email === email.toLowerCase())) {
      return res.status(409).json({ error: 'email already registered' });
    }
    const hash = await bcrypt.hash(password, 10);
    const user = { id: Date.now().toString(), email: email.toLowerCase(), passwordHash: hash };
    users.push(user);
    res.status(201).json({ id: user.id, email: user.email });
  } catch (err) { next(err); }
});

// POST /auth/login — update to return BOTH accessToken and refreshToken
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email and password are required' });
    const user        = users.find(u => u.email === email.toLowerCase()) || null;
    const hashToCheck = user ? user.passwordHash : DUMMY;
    const match       = await bcrypt.compare(password, hashToCheck);
    if (!user || !match) return res.status(401).json({ error: 'Invalid credentials' });

    // Sign accessToken (15m) with JWT_SECRET
    // Sign refreshToken (7d) with REFRESH_SECRET
    // Return { accessToken, refreshToken }
  } catch (err) { next(err); }
});

// POST /auth/refresh — verify refresh token, return new access token
router.post('/refresh', (req, res) => {
  const { refreshToken } = req.body;
  // 1. Return 401 if no refreshToken
  // 2. jwt.verify with REFRESH_SECRET
  // 3. Sign a new accessToken (15m) with JWT_SECRET
  // 4. Return { accessToken }
  // 5. Catch errors and return 401
});

module.exports = router;`,
        solution: `// auth.js (complete version with refresh tokens)
const express = require('express');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');

const router = express.Router();
const users  = [];
const DUMMY  = '$2b$10$invalidhashfortimingprotectiononly0000000000000000000';

router.post('/register', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)    return res.status(400).json({ error: 'email and password are required' });
    if (password.length < 8)    return res.status(400).json({ error: 'password must be at least 8 characters' });
    if (users.find(u => u.email === email.toLowerCase())) {
      return res.status(409).json({ error: 'email already registered' });
    }
    const hash = await bcrypt.hash(password, 10);
    const user = { id: Date.now().toString(), email: email.toLowerCase(), passwordHash: hash };
    users.push(user);
    res.status(201).json({ id: user.id, email: user.email });
  } catch (err) { next(err); }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email and password are required' });
    const user        = users.find(u => u.email === email.toLowerCase()) || null;
    const hashToCheck = user ? user.passwordHash : DUMMY;
    const match       = await bcrypt.compare(password, hashToCheck);
    if (!user || !match) return res.status(401).json({ error: 'Invalid credentials' });
    const accessToken  = jwt.sign({ sub: user.id }, process.env.JWT_SECRET,     { expiresIn: '15m' });
    const refreshToken = jwt.sign({ sub: user.id }, process.env.REFRESH_SECRET, { expiresIn: '7d' });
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
  ],
};

window.authModule = authModule;
