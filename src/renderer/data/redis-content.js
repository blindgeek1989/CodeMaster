'use strict';

const redisModule = {
  id: 'redis',
  title: 'Redis & Caching',
  description: 'Redis is an in-memory data store used in almost every serious backend application. It sits between your Node.js server and your PostgreSQL database, serving frequently requested data in under a millisecond instead of tens or hundreds of milliseconds. This module covers Redis\'s core data structures, the cache-aside pattern, session storage, pub/sub messaging, and production configuration — building a caching layer on top of the Secure Notes API.',
  objectives: [
    'Explain what Redis is, how it differs from a relational database, and when to use it',
    'Connect a Node.js application to Redis using the ioredis library',
    'Store, retrieve, and expire keys using Redis strings with TTL',
    'Implement the cache-aside pattern to reduce PostgreSQL query load',
    'Invalidate cached data correctly when the underlying records change',
    'Store and retrieve structured data in Redis hashes',
    'Use Redis to implement a sliding-window rate limiter without an external package',
    'Publish and subscribe to messages across processes using Redis pub/sub',
  ],
  goals: [
    'Connect to a local Redis instance and confirm the connection with a PING command',
    'Set a key with a 60-second TTL and confirm it disappears after expiry',
    'Cache the result of a slow PostgreSQL query and serve subsequent requests from Redis',
    'Invalidate the cache for a specific user\'s notes when they create or delete a note',
    'Store a user session as a Redis hash and read individual fields back without fetching the whole object',
    'Implement a sliding-window rate limiter using Redis INCR and EXPIRE',
    'Publish a message on a channel and receive it in a subscriber process',
    'Set a Redis connection string from DATABASE_URL style environment variable and handle connection errors gracefully',
  ],
  project: {
    name: 'Cached Secure Notes API',
    description: 'Add a Redis caching layer to the Secure Notes API, reducing database queries for reads and enabling fast session lookups.',
  },
  lessons: [
    // ─────────────────────────────────────────────────────────────────
    // LESSON 1 — WHAT IS REDIS?
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'redis-1',
      title: 'Lesson 1: What Is Redis?',
      content: `Redis stands for Remote Dictionary Server. It is an in-memory key-value store: data lives in RAM rather than on disk, which is why reads and writes happen in under a millisecond. It is also optionally persistent — Redis can snapshot data to disk so it survives restarts.

REDIS VS POSTGRESQL
  PostgreSQL:
    - Data stored on disk
    - Relationships, joins, complex queries
    - Full ACID transactions
    - Reads typically 5–50ms per query on a small server
    - Authoritative source of truth for all data

  Redis:
    - Data stored in RAM
    - Simple key-value, no joins
    - No multi-table transactions (but atomic single-key operations)
    - Reads typically 0.1–1ms
    - Cache, temporary state, fast counters

They are not competitors — they complement each other. PostgreSQL holds the data; Redis holds frequently needed copies of it, pre-computed results, and ephemeral state.

WHAT REDIS IS USED FOR
  Caching          — store the result of an expensive database query so the next request gets it instantly
  Session storage  — store user session data (instead of a cookie or JWT containing all the data)
  Rate limiting    — count requests per IP per time window without hitting the database
  Queues           — push background jobs into a list and process them in order
  Pub/Sub          — broadcast messages from one server process to others in real time
  Leaderboards     — sorted sets make ranked lists trivial to maintain and query
  Distributed locks — coordinate actions across multiple server instances

KEYS AND VALUES
Redis stores data as key-value pairs. The key is always a string. The value can be one of several data types:
  String   — a plain string or binary blob (also used for numbers)
  List     — an ordered list of strings (like a JavaScript array)
  Set      — an unordered collection of unique strings
  Hash     — a collection of field-value pairs (like a JavaScript object)
  Sorted Set — a set where each member has a numeric score, ordered by score
  Stream   — an append-only log of entries (for event sourcing / message queues)

KEY NAMING CONVENTIONS
Redis keys are plain strings — there is no concept of tables or namespaces. Use a colon-separated naming convention to group related keys:
  user:42:profile       — profile data for user 42
  user:42:notes         — notes list for user 42
  session:abc123        — a session token
  rate:192.168.1.1      — rate limit counter for an IP address

This convention is not enforced by Redis — it is just a readable pattern used by the community.

TTL — TIME TO LIVE
Every Redis key can have an expiry time. When the time is up, Redis deletes the key automatically. This is fundamental to caching: you do not have to remember to delete old data; it expires on its own.

  SET session:abc123 "user data here" EX 3600   -- expires in 3600 seconds (1 hour)
  TTL session:abc123                             -- returns seconds remaining
  PERSIST session:abc123                         -- removes the expiry (key lives forever)

Choosing the right TTL is one of the most important decisions when caching. Too short and you get cache misses constantly (back to hitting the database); too long and clients get stale data.

REDIS IS SINGLE-THREADED
Redis processes commands one at a time on a single thread. This is why it can guarantee atomicity for individual commands without locks: no two commands can interleave. For multi-command operations you can use transactions (MULTI/EXEC) or Lua scripts to keep them atomic.

INSTALLING REDIS LOCALLY
Windows (via WSL2 — Windows Subsystem for Linux):
  wsl --install          (run once if WSL is not installed)
  sudo apt update && sudo apt install redis-server
  sudo service redis-server start
  redis-cli ping         -- should respond: PONG

Mac (via Homebrew):
  brew install redis
  brew services start redis
  redis-cli ping

Verify with the CLI:
  redis-cli
  127.0.0.1:6379> SET hello world
  OK
  127.0.0.1:6379> GET hello
  "world"
  127.0.0.1:6379> DEL hello
  (integer) 1
  127.0.0.1:6379> EXIT

The default Redis port is 6379.`,
      quiz: [
        {
          question: 'Why are Redis reads significantly faster than PostgreSQL reads?',
          options: [
            'Redis uses a more efficient query language than SQL',
            'Redis stores data in RAM rather than on disk, eliminating disk I/O entirely',
            'Redis compresses all data before storing it, reducing the amount that needs to be transferred',
            'Redis avoids network overhead by running in the same process as Node.js',
          ],
          answer: 1,
        },
        {
          question: 'What is a TTL in Redis?',
          options: [
            'A transaction token that prevents two clients from writing the same key simultaneously',
            'An expiry time after which Redis automatically deletes the key',
            'A type tag that labels what data structure a key uses',
            'A throughput limit controlling how many reads per second a key allows',
          ],
          answer: 1,
        },
        {
          question: 'You have user profile data stored in PostgreSQL. What is the right role for Redis in serving that data?',
          options: [
            'Replace PostgreSQL — store all user data in Redis permanently',
            'Store a cached copy of frequently read profile data with a TTL; serve from Redis on hits and fall back to PostgreSQL on misses',
            'Store only the user ID in Redis and always fetch the full profile from PostgreSQL',
            'Use Redis for writes and PostgreSQL for reads to distribute the load',
          ],
          answer: 1,
        },
        {
          question: 'What does the colon-separated key naming convention like "user:42:notes" accomplish?',
          options: [
            'It creates a namespace that Redis enforces, preventing key collisions between services',
            'It is a readable grouping convention — Redis treats it as a plain string with no special semantics',
            'The colons tell Redis to store the key in a hash rather than a string',
            'It enables Redis to automatically expire the key when user 42 is deleted',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 1,
        projectStepLabel: 'Explore Redis with the CLI',
        prompt: 'Open redis-cli and complete these tasks: set a key "greeting" with value "hello redis" and a TTL of 30 seconds, check the remaining TTL, get the value, wait for it to expire (or manually delete it), then try getting it again. Record each command and its output in comments.',
        starterCode: `// redis-cli-exploration.js — record your commands and their output

// Command 1: set "greeting" to "hello redis" with 30-second TTL
// Command:
// Output:

// Command 2: check how many seconds remain on the TTL
// Command:
// Output:

// Command 3: get the value
// Command:
// Output:

// Command 4: delete the key manually (or wait 30 seconds)
// Command:
// Output:

// Command 5: try to get the key after it expires
// Command:
// Output (what does Redis return for a missing key?):`,
        solution: `// redis-cli-exploration.js

// Command 1: set "greeting" to "hello redis" with 30-second TTL
// Command: SET greeting "hello redis" EX 30
// Output:  OK

// Command 2: check how many seconds remain on the TTL
// Command: TTL greeting
// Output:  (integer) 28   (or similar — decreasing by 1 each second)

// Command 3: get the value
// Command: GET greeting
// Output:  "hello redis"

// Command 4: delete the key manually
// Command: DEL greeting
// Output:  (integer) 1   (1 = one key was deleted)

// Command 5: try to get the key after it is gone
// Command: GET greeting
// Output:  (nil)   -- Redis returns nil (null) for missing keys, not an error`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 2 — CONNECTING NODE.JS TO REDIS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'redis-2',
      title: 'Lesson 2: Connecting Node.js to Redis',
      content: `Two major Node.js Redis clients exist: node-redis (the official client) and ioredis. This module uses ioredis because it has better built-in support for clusters, Lua scripts, and auto-reconnection — features that matter in production.

INSTALLING IOREDIS
  npm install ioredis

CREATING A CLIENT
  // redis.js
  require('dotenv').config();
  const Redis = require('ioredis');

  const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

  redis.on('connect', () => console.log('Redis connected'));
  redis.on('error',   (err) => console.error('Redis error:', err.message));

  module.exports = redis;

REDIS_URL FORMAT
Redis connection URLs follow this pattern:
  redis://localhost:6379          -- local, no password
  redis://:password@localhost:6379 -- local with password
  rediss://user:password@host:6380 -- TLS (rediss:// with an s)

Cloud Redis providers (Upstash, Redis Cloud, Railway) provide a REDIS_URL in this format. Set it in .env:
  REDIS_URL=redis://default:yourpassword@your-redis-host.com:6379

THE SHARED MODULE PATTERN
Like db.js for PostgreSQL, create one redis.js module and import it everywhere. ioredis manages a single connection internally — requiring the module multiple times returns the same client.

BASIC OPERATIONS FROM NODE.JS
All ioredis methods return Promises and work with async/await:

  const redis = require('./redis');

  // Set a string
  await redis.set('hello', 'world');

  // Set with TTL (seconds)
  await redis.set('session:abc', 'data', 'EX', 3600);
  // or the shorthand:
  await redis.setex('session:abc', 3600, 'data');

  // Get a value (returns null if key does not exist)
  const value = await redis.get('hello');         // 'world'
  const miss   = await redis.get('nonexistent');  // null

  // Delete a key
  await redis.del('hello');

  // Check if a key exists (returns 1 or 0)
  const exists = await redis.exists('hello');     // 0 after deletion

  // Check TTL (returns -1 if no expiry, -2 if key does not exist)
  const ttl = await redis.ttl('session:abc');     // e.g. 3598

SERIALISING OBJECTS
Redis strings can only hold string values. To store a JavaScript object, serialise it to JSON:

  const user = { id: 42, email: 'alice@example.com' };

  // Store
  await redis.set('user:42', JSON.stringify(user), 'EX', 300);

  // Retrieve
  const raw = await redis.get('user:42');
  const retrieved = raw ? JSON.parse(raw) : null;

Always guard JSON.parse with a null check — redis.get() returns null on a cache miss, and JSON.parse(null) throws.

HANDLING CONNECTION ERRORS GRACEFULLY
A Redis outage should degrade the application gracefully (fall back to the database), not crash it. ioredis will retry the connection automatically and emit error events, but it will not throw on individual commands if the connection was once established — it queues them until reconnected.

For a cache layer you generally want to treat Redis errors as misses rather than fatal errors:

  async function cacheGet(key) {
    try {
      return await redis.get(key);
    } catch {
      return null;   // treat Redis failure as a cache miss
    }
  }

  async function cacheSet(key, value, ttlSeconds) {
    try {
      await redis.set(key, value, 'EX', ttlSeconds);
    } catch {
      // log but do not propagate — caching is best-effort
      console.error('Redis set failed for key:', key);
    }
  }

TESTING THE CONNECTION
  // testRedis.js
  require('dotenv').config();
  const redis = require('./redis');

  async function test() {
    const pong = await redis.ping();
    console.log('PING response:', pong);  // PONG
    await redis.set('test', 'it works', 'EX', 10);
    const val = await redis.get('test');
    console.log('Stored and retrieved:', val);  // it works
    redis.disconnect();
  }

  test().catch(console.error);`,
      quiz: [
        {
          question: 'What does redis.get() return when the key does not exist in Redis?',
          options: [
            'An empty string ""',
            'undefined',
            'null',
            'It throws a KeyNotFoundError',
          ],
          answer: 2,
        },
        {
          question: 'Why should you guard JSON.parse with a null check before calling it on a Redis value?',
          options: [
            'JSON.parse runs faster when given a non-null value',
            'redis.get() returns null on a cache miss, and JSON.parse(null) throws a SyntaxError',
            'Redis sometimes returns the string "null" instead of the JSON object',
            'JSON.parse does not support the data types Redis stores',
          ],
          answer: 1,
        },
        {
          question: 'You cache data in Redis and Redis goes down temporarily. What should your cache helper do when redis.get() throws?',
          options: [
            'Throw the error so the route handler returns 500 — data integrity requires Redis to be available',
            'Return null and let the route handler fall back to PostgreSQL, treating Redis failure as a cache miss',
            'Retry the Redis connection five times before falling back',
            'Switch to storing data in process.env as a temporary in-memory backup',
          ],
          answer: 1,
        },
        {
          question: 'What is the purpose of the shared redis.js module pattern (one instance, imported everywhere)?',
          options: [
            'ioredis requires a singleton to function correctly',
            'It ensures only one connection (or connection pool) exists for the whole app, rather than opening a new connection in every file that needs Redis',
            'It prevents two route handlers from reading the same key simultaneously',
            'It allows the Redis URL to be changed at runtime without restarting the server',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 2,
        projectStepLabel: 'Create redis.js and test the connection',
        prompt: 'Create redis.js that exports an ioredis client configured from REDIS_URL with a localhost fallback. Add connect and error event handlers. Write a testRedis.js that pings Redis, stores a key with a 10-second TTL, retrieves it, confirms it, then disconnects cleanly.',
        starterCode: `// redis.js
require('dotenv').config();
const Redis = require('ioredis');

// Create a Redis client using REDIS_URL env var, fallback to localhost
// Add 'connect' event handler that logs "Redis connected"
// Add 'error' event handler that logs the error message

module.exports = redis;

// ─────────────────────────────────────
// testRedis.js
require('dotenv').config();
const redis = require('./redis');

async function test() {
  // 1. Send PING and log the response
  // 2. Set key 'test:connection' to 'working' with 10-second TTL
  // 3. GET the key and log it
  // 4. Disconnect
}

test().catch(console.error);`,
        solution: `// redis.js
require('dotenv').config();
const Redis = require('ioredis');

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

redis.on('connect', () => console.log('Redis connected'));
redis.on('error',   (err) => console.error('Redis error:', err.message));

module.exports = redis;

// ─────────────────────────────────────
// testRedis.js
require('dotenv').config();
const redis = require('./redis');

async function test() {
  const pong = await redis.ping();
  console.log('PING response:', pong);           // PONG

  await redis.set('test:connection', 'working', 'EX', 10);
  const val = await redis.get('test:connection');
  console.log('Stored and retrieved:', val);     // working

  redis.disconnect();
}

test().catch(console.error);`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 3 — CORE DATA STRUCTURES
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'redis-3',
      title: 'Lesson 3: Core Data Structures',
      content: `Redis is not just a key-value string store. Its built-in data structures let you model many common patterns directly in Redis without deserialising to JavaScript, making operations faster and more atomic.

STRINGS — THE UNIVERSAL TYPE
Strings are the most flexible Redis type. They store plain text, JSON, integers, or binary data. Everything else in this lesson is a specialisation for cases where strings are not the best fit.

Atomic increment — useful for counters that multiple processes update:
  await redis.incr('counter:pageviews');     // 1, 2, 3...
  await redis.incrby('counter:pageviews', 5);
  await redis.decr('counter:pageviews');
  const count = await redis.get('counter:pageviews');  // returns a string: "7"

HASHES — STRUCTURED OBJECTS
A Redis hash stores a set of field-value pairs under one key. It is conceptually like a JavaScript object stored directly in Redis — you can get or set individual fields without fetching the whole object.

  // Store individual fields
  await redis.hset('user:42', 'email', 'alice@example.com', 'name', 'Alice');
  // or as an object (ioredis accepts a plain object)
  await redis.hset('user:42', { email: 'alice@example.com', name: 'Alice', role: 'user' });

  // Get one field
  const email = await redis.hget('user:42', 'email');   // 'alice@example.com'

  // Get all fields as an object
  const user = await redis.hgetall('user:42');
  // { email: 'alice@example.com', name: 'Alice', role: 'user' }

  // Update one field without touching the others
  await redis.hset('user:42', 'name', 'Alice Smith');

  // Delete a field
  await redis.hdel('user:42', 'role');

  // Set TTL on the whole hash key (not individual fields)
  await redis.expire('user:42', 300);

Hashes are ideal for session data and user profile caches — you can read one field (e.g. the user's role for an authorisation check) without deserialising a whole JSON blob.

LISTS — ORDERED SEQUENCES
Lists are ordered collections of strings. Redis lists are doubly-linked, so push and pop from either end are O(1).

  // Push to the right end (tail)
  await redis.rpush('queue:emails', 'job1', 'job2', 'job3');

  // Pop from the left end (head) — FIFO queue pattern
  const job = await redis.lpop('queue:emails');  // 'job1'

  // Inspect the list without removing
  const items = await redis.lrange('queue:emails', 0, -1);  // all items

  // List length
  const len = await redis.llen('queue:emails');

Lists are used for work queues, activity feeds, and history (keep the last N items with LTRIM).

SETS — UNIQUE COLLECTIONS
Sets store unique strings. Adding a value that already exists is a no-op.

  await redis.sadd('tags:note:5', 'work', 'urgent', 'followup');
  await redis.sadd('tags:note:5', 'work');  // no-op — 'work' already in set

  const tags = await redis.smembers('tags:note:5');   // ['work', 'urgent', 'followup']
  const isMember = await redis.sismember('tags:note:5', 'urgent');  // 1 (true)
  await redis.srem('tags:note:5', 'followup');

Sets also support intersection, union, and difference — useful for "users who have both tag A and tag B".

SORTED SETS — RANKED DATA
Sorted sets are like sets, but each member has an associated numeric score. Members are ordered by score, and you can query ranges efficiently.

  // Add members with scores (score, member)
  await redis.zadd('leaderboard', 1500, 'alice', 1200, 'bob', 1800, 'carol');

  // Get the top 3 (highest scores first)
  const top3 = await redis.zrevrange('leaderboard', 0, 2, 'WITHSCORES');
  // ['carol', '1800', 'alice', '1500', 'bob', '1200']

  // Get a member's rank (0-indexed, lowest score = rank 0)
  const rank = await redis.zrank('leaderboard', 'alice');  // 1

  // Increment a score
  await redis.zincrby('leaderboard', 50, 'bob');  // bob now has 1250

Sorted sets power leaderboards, rate limiters (timestamp-based sliding windows), and priority queues.

CHOOSING THE RIGHT DATA STRUCTURE
  Storing a whole object  → String (JSON.stringify) or Hash
  Incrementing a counter  → String (INCR)
  First-in first-out queue → List (RPUSH + LPOP)
  Unique membership check  → Set
  Ranked list / leaderboard → Sorted Set
  Session with many fields  → Hash (read one field without loading everything)`,
      quiz: [
        {
          question: 'You need to update a user\'s display name in a cached user object without touching any other fields. Which Redis data structure makes this possible without fetching and re-storing the whole object?',
          options: [
            'String — overwrite the JSON blob with the updated object',
            'Hash — use HSET to update just the "name" field, leaving all others untouched',
            'List — append the new name and use LINDEX to read the latest value',
            'Sorted Set — store each field as a separate member scored by its last-updated timestamp',
          ],
          answer: 1,
        },
        {
          question: 'What does redis.incr("counter") do if the key does not yet exist?',
          options: [
            'It throws a KeyNotFoundError',
            'It returns null without creating the key',
            'It creates the key with an initial value of 0 and then increments it to 1',
            'It requires the key to be pre-created with SET counter 0 before INCR works',
          ],
          answer: 2,
        },
        {
          question: 'You are building a "users who have visited this page" feature and need to count unique visitors. Which data structure prevents double-counting the same user?',
          options: [
            'String — increment a counter with INCR for each visit',
            'List — push each user ID on every visit and count the list length',
            'Set — SADD each user ID; sets reject duplicates automatically',
            'Hash — store each user ID as a field; HSET is idempotent',
          ],
          answer: 2,
        },
        {
          question: 'You need to build a FIFO work queue where producers add jobs and workers consume them one at a time. Which operations implement this pattern?',
          options: [
            'SADD to add, SPOP to remove — sets provide natural FIFO ordering',
            'ZADD to add with a timestamp score, ZPOPMIN to remove — sorted sets process by insertion order',
            'RPUSH to add to the tail, LPOP to remove from the head — lists maintain insertion order',
            'SET to store each job under a unique key, SCAN to find the oldest key',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 3,
        projectStepLabel: 'Store and read a user session as a Hash',
        prompt: 'Write three functions in cache/session.js: setSession(sessionId, userId, email, ttlSeconds) that stores userId and email as a Redis hash with an expiry, getSession(sessionId) that returns the full hash as an object or null, and deleteSession(sessionId) that removes the key. Use hset, hgetall, expire, and del.',
        starterCode: `// cache/session.js
const redis = require('../redis');

// Store a session as a Hash with an expiry
async function setSession(sessionId, userId, email, ttlSeconds) {
  const key = 'session:' + sessionId;
  // hset the userId and email fields
  // then set the TTL with expire()
}

// Retrieve a full session object, or null if not found
async function getSession(sessionId) {
  const key = 'session:' + sessionId;
  // hgetall returns {} for a missing key — treat that as null
}

// Remove a session on logout
async function deleteSession(sessionId) {
  // del the key
}

module.exports = { setSession, getSession, deleteSession };`,
        solution: `// cache/session.js
const redis = require('../redis');

async function setSession(sessionId, userId, email, ttlSeconds) {
  const key = 'session:' + sessionId;
  await redis.hset(key, { userId: String(userId), email });
  await redis.expire(key, ttlSeconds);
}

async function getSession(sessionId) {
  const key  = 'session:' + sessionId;
  const data = await redis.hgetall(key);
  // hgetall returns {} for a missing key — check for empty object
  return data && Object.keys(data).length > 0 ? data : null;
}

async function deleteSession(sessionId) {
  await redis.del('session:' + sessionId);
}

module.exports = { setSession, getSession, deleteSession };`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 4 — THE CACHE-ASIDE PATTERN
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'redis-4',
      title: 'Lesson 4: The Cache-Aside Pattern',
      content: `The cache-aside pattern (also called lazy loading) is the most common caching strategy. The application code — not Redis — is responsible for loading data into the cache. It has three steps, and understanding all three is what separates correct caching from the kind that causes bugs.

THE THREE STEPS
  1. Check the cache.
     Ask Redis for the key. If it is there (a cache hit), return it immediately.
     The PostgreSQL database is not touched.

  2. On a miss, query the database.
     If Redis returns null (a cache miss), run the normal database query.

  3. Store in the cache before returning.
     After fetching from the database, write the result to Redis with a TTL.
     The next request will get a hit.

IN CODE
  async function getNotesByOwner(ownerId) {
    const cacheKey = 'notes:user:' + ownerId;

    // Step 1 — check the cache
    const cached = await redis.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);    // hit: return immediately
    }

    // Step 2 — cache miss: query the database
    const { rows } = await pool.query(
      'SELECT id, text, created_at, updated_at FROM notes WHERE owner_id = $1 ORDER BY created_at DESC',
      [ownerId]
    );

    // Step 3 — store in cache with a 5-minute TTL
    await redis.set(cacheKey, JSON.stringify(rows), 'EX', 300);

    return rows;
  }

CHOOSING A TTL
The right TTL depends on how often the data changes and how much staleness you can tolerate.

  User profile (rarely changes)         → 10 minutes to 1 hour
  List of notes (changes on each write) → 1 to 5 minutes, or invalidate on write
  Authentication tokens (security-critical) → match the token expiry exactly
  Leaderboard scores (approximate OK)   → 30 seconds to 2 minutes
  Real-time data (stock prices, etc.)   → 1 to 10 seconds

Do not cache data that must always be fresh — login checks, payment state, permission lookups.

CACHE INVALIDATION
Stale cached data is the main risk of caching. The cache-aside pattern addresses this with explicit invalidation: whenever you write to the database, also delete the relevant cache keys so the next read fetches fresh data.

  async function createNote(ownerId, text) {
    // Write to the database first
    const { rows } = await pool.query(
      'INSERT INTO notes (owner_id, text) VALUES ($1, $2) RETURNING id, text, created_at',
      [ownerId, text]
    );

    // Invalidate the cached list for this user
    await redis.del('notes:user:' + ownerId);

    return rows[0];
  }

  async function deleteNote(id, ownerId) {
    const { rowCount } = await pool.query(
      'DELETE FROM notes WHERE id = $1 AND owner_id = $2',
      [id, ownerId]
    );

    // Invalidate whether or not the delete found a row
    if (rowCount > 0) {
      await redis.del('notes:user:' + ownerId);
    }

    return rowCount;
  }

The rule is: write-through or delete the cache on every write. Never update the cache on a write — it is easier and safer to delete it and let the next read repopulate it.

WHY DELETION IS SAFER THAN UPDATE
If you update the cache on a write, you must keep two code paths (the database write and the cache update) in sync. If they drift, the cache has stale data indefinitely. Deleting the cache key on every write guarantees the cache always reflects the database — the worst case is one extra database read.

WRAPPING REDIS ERRORS
Cache operations must not break the application if Redis is unavailable. Wrap every cache call in a try/catch:

  async function getNotesByOwner(ownerId) {
    const cacheKey = 'notes:user:' + ownerId;

    try {
      const cached = await redis.get(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch {
      // Redis is unavailable — continue to database
    }

    const { rows } = await pool.query(
      'SELECT id, text, created_at, updated_at FROM notes WHERE owner_id = $1 ORDER BY created_at DESC',
      [ownerId]
    );

    try {
      await redis.set(cacheKey, JSON.stringify(rows), 'EX', 300);
    } catch {
      // Best-effort: failed to cache, but data is still returned
    }

    return rows;
  }

WHAT CACHE-ASIDE DOES NOT SOLVE
  Race condition (cache stampede):
    If 100 requests arrive simultaneously on a cold cache, all 100 get a miss and all 100 hit the database before any of them writes the result back. For high-traffic routes, use a lock or a background refresh job to prevent this.

  Cross-process invalidation:
    If you run multiple Node.js processes (via PM2 cluster or multiple server instances), each process can delete cache keys — that is fine. But if one process has cached data and another invalidates it, the first process does not know the cache changed until it checks again on the next request. This is the correct behaviour.`,
      quiz: [
        {
          question: 'What happens during a cache miss in the cache-aside pattern?',
          options: [
            'Redis automatically fetches the data from PostgreSQL and caches it',
            'The application returns an error and asks the client to retry',
            'The application queries PostgreSQL, writes the result to Redis, then returns the result',
            'The application returns stale data from the previous successful cache hit',
          ],
          answer: 2,
        },
        {
          question: 'Why is deleting the cache key on a write safer than updating it with the new value?',
          options: [
            'Deletion is faster than writing to Redis',
            'Deletion guarantees the cache stays in sync with the database — the worst case is one extra database read on the next request, whereas an incorrect update leaves stale data indefinitely',
            'Redis does not support updating an existing key — only SET creates new keys',
            'Updating the cache requires a database transaction which ioredis does not support',
          ],
          answer: 1,
        },
        {
          question: 'You are caching a user\'s note list. Which event requires you to invalidate that cache?',
          options: [
            'Only when the user creates a note — reads and deletes do not change the list',
            'Never — the TTL ensures staleness is bounded',
            'Any write operation that changes the list: create, update, or delete a note',
            'Only when the user logs out — cache invalidation is per-session',
          ],
          answer: 2,
        },
        {
          question: 'What is a cache stampede?',
          options: [
            'When a cache key is updated too frequently, causing Redis to run out of memory',
            'When many concurrent requests all miss the cache simultaneously and all hit the database before any of them writes the result back',
            'When a single oversized value causes the Redis server to slow down all other operations',
            'When a TTL expires at the same moment a write is in progress, causing the write to be lost',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 4,
        projectStepLabel: 'Add cache-aside to the notes data module',
        prompt: 'Update db/notes.js to cache getNotesByOwner results under the key "notes:user:<ownerId>" with a 5-minute TTL. Invalidate that key in createNote, updateNote, and deleteNote. Wrap all Redis calls in try/catch so a Redis outage never breaks the route.',
        starterCode: `// db/notes.js (cache-aside edition)
const pool  = require('../db');
const redis = require('../redis');

const TTL = 300;  // 5 minutes

async function getNotesByOwner(ownerId) {
  const key = 'notes:user:' + ownerId;

  // 1. Try to get from Redis
  // 2. On hit: parse and return
  // 3. On miss: query PostgreSQL
  // 4. Store result in Redis with TTL
  // 5. Return result
  // Wrap Redis calls in try/catch
}

async function createNote(ownerId, text) {
  const { rows } = await pool.query(
    'INSERT INTO notes (owner_id, text) VALUES ($1, $2) RETURNING id, owner_id, text, created_at',
    [ownerId, text]
  );
  // Invalidate the cache for this user
  return rows[0];
}

async function updateNote(id, ownerId, newText) {
  const { rows } = await pool.query(
    'UPDATE notes SET text = $1, updated_at = NOW() WHERE id = $2 AND owner_id = $3 RETURNING id, text, updated_at',
    [newText, id, ownerId]
  );
  // Invalidate the cache for this user
  return rows[0] || null;
}

async function deleteNote(id, ownerId) {
  const { rowCount } = await pool.query(
    'DELETE FROM notes WHERE id = $1 AND owner_id = $2',
    [id, ownerId]
  );
  // Invalidate the cache if a row was deleted
  return rowCount;
}

module.exports = { getNotesByOwner, createNote, updateNote, deleteNote };`,
        solution: `// db/notes.js (cache-aside edition)
const pool  = require('../db');
const redis = require('../redis');

const TTL = 300;

async function getNotesByOwner(ownerId) {
  const key = 'notes:user:' + ownerId;

  try {
    const cached = await redis.get(key);
    if (cached) return JSON.parse(cached);
  } catch { /* Redis unavailable — continue to DB */ }

  const { rows } = await pool.query(
    'SELECT id, text, created_at, updated_at FROM notes WHERE owner_id = $1 ORDER BY created_at DESC',
    [ownerId]
  );

  try {
    await redis.set(key, JSON.stringify(rows), 'EX', TTL);
  } catch { /* Best-effort cache write */ }

  return rows;
}

async function createNote(ownerId, text) {
  const { rows } = await pool.query(
    'INSERT INTO notes (owner_id, text) VALUES ($1, $2) RETURNING id, owner_id, text, created_at',
    [ownerId, text]
  );
  try { await redis.del('notes:user:' + ownerId); } catch {}
  return rows[0];
}

async function updateNote(id, ownerId, newText) {
  const { rows } = await pool.query(
    'UPDATE notes SET text = $1, updated_at = NOW() WHERE id = $2 AND owner_id = $3 RETURNING id, text, updated_at',
    [newText, id, ownerId]
  );
  try { await redis.del('notes:user:' + ownerId); } catch {}
  return rows[0] || null;
}

async function deleteNote(id, ownerId) {
  const { rowCount } = await pool.query(
    'DELETE FROM notes WHERE id = $1 AND owner_id = $2',
    [id, ownerId]
  );
  if (rowCount > 0) {
    try { await redis.del('notes:user:' + ownerId); } catch {}
  }
  return rowCount;
}

module.exports = { getNotesByOwner, createNote, updateNote, deleteNote };`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 5 — RATE LIMITING WITH REDIS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'redis-5',
      title: 'Lesson 5: Rate Limiting with Redis',
      content: `The Authentication module used express-rate-limit for rate limiting. That package stores counts in process memory, which means limits reset if the server restarts and do not share state across multiple server instances. A Redis-backed rate limiter persists across restarts and works identically whether you have one server or twenty.

THE FIXED WINDOW ALGORITHM
The simplest approach: increment a counter per IP per time window. If the counter exceeds the limit, reject the request.

  async function fixedWindowRateLimit(ip, limit, windowSeconds) {
    const key = 'ratelimit:' + ip;

    const count = await redis.incr(key);

    if (count === 1) {
      // First request in this window — set the expiry
      await redis.expire(key, windowSeconds);
    }

    return count <= limit;  // true = allowed, false = blocked
  }

  // Express middleware
  async function rateLimitMiddleware(req, res, next) {
    const allowed = await fixedWindowRateLimit(req.ip, 10, 60);  // 10 req/min
    if (!allowed) {
      return res.status(429).json({ error: 'Too many requests' });
    }
    next();
  }

The fixed window has a known weakness: a client can make 10 requests at the end of one window and 10 more at the start of the next — 20 requests in 2 seconds while technically staying within the limit.

THE SLIDING WINDOW ALGORITHM
A sliding window counts requests in the last N seconds, not in a fixed block. It uses a sorted set where each member is a unique request ID and the score is the request timestamp.

  async function slidingWindowRateLimit(ip, limit, windowMs) {
    const now     = Date.now();
    const windowStart = now - windowMs;
    const key     = 'ratelimit:sw:' + ip;

    // Remove requests older than the window
    await redis.zremrangebyscore(key, '-inf', windowStart);

    // Count how many requests remain in the window
    const count = await redis.zcard(key);

    if (count >= limit) {
      return false;  // blocked
    }

    // Add this request with the current timestamp as score
    await redis.zadd(key, now, now + ':' + Math.random());

    // Expire the key a little after the window to clean up
    await redis.pexpire(key, windowMs + 1000);

    return true;  // allowed
  }

The sliding window is more accurate but uses more Redis memory — each request is stored as a member of the sorted set.

ATOMIC RATE LIMITING WITH PIPELINES
Making multiple Redis commands non-atomic creates a race condition: two requests can read the same counter before either increments it. Use a pipeline to send commands in sequence:

  async function atomicRateLimit(ip, limit, windowSeconds) {
    const key = 'ratelimit:' + ip;
    const pipeline = redis.pipeline();
    pipeline.incr(key);
    pipeline.expire(key, windowSeconds);
    const results = await pipeline.exec();
    const count = results[0][1];   // [error, value] from INCR
    return count <= limit;
  }

RATE LIMITER MIDDLEWARE USING REDIS
  // middleware/rateLimit.js
  const redis = require('../redis');

  function createRateLimiter({ limit = 10, windowSeconds = 60, keyPrefix = 'rl' } = {}) {
    return async function rateLimiter(req, res, next) {
      const key = keyPrefix + ':' + req.ip;
      try {
        const pipeline = redis.pipeline();
        pipeline.incr(key);
        pipeline.expire(key, windowSeconds);
        const [[, count]] = await pipeline.exec();

        res.setHeader('X-RateLimit-Limit',     limit);
        res.setHeader('X-RateLimit-Remaining', Math.max(0, limit - count));

        if (count > limit) {
          return res.status(429).json({ error: 'Too many requests, please try again later' });
        }
        next();
      } catch {
        // Redis unavailable — fail open (allow the request)
        next();
      }
    };
  }

  module.exports = createRateLimiter;

Usage in server.js:
  const createRateLimiter = require('./middleware/rateLimit');

  const authLimiter = createRateLimiter({ limit: 10, windowSeconds: 900, keyPrefix: 'rl:auth' });
  app.use('/auth', authLimiter, authRouter);

FAIL OPEN VS FAIL CLOSED
When Redis is unavailable, the rate limiter catch block above calls next() — this is "fail open": when the limiter cannot function, requests are allowed through. This keeps the app available during Redis outages.

Fail closed (blocking requests when Redis is down) protects against attacks during outages but also breaks legitimate users. For a login endpoint you might choose fail closed; for a general API endpoint, fail open is usually the right call.

The X-RateLimit headers inform API clients how many requests they have left, allowing them to back off before hitting the limit.`,
      quiz: [
        {
          question: 'Why does a Redis-backed rate limiter work better than express-rate-limit\'s default in-memory store when running multiple server instances?',
          options: [
            'Redis rate limiters are faster because they use hardware acceleration',
            'In-memory counts are per-process — each server instance has its own counter, so a client can hit the limit on each instance separately; Redis shares one counter across all instances',
            'express-rate-limit does not support custom time windows',
            'Redis automatically blocks requests at the network layer before they reach Node.js',
          ],
          answer: 1,
        },
        {
          question: 'What is the weakness of the fixed window rate limiting algorithm?',
          options: [
            'It cannot track limits per IP — only per user ID',
            'A client can make double the allowed requests by sending requests at the boundary between two windows',
            'It requires a Lua script and cannot be implemented with simple INCR and EXPIRE',
            'Fixed windows cannot support limits greater than 255 requests',
          ],
          answer: 1,
        },
        {
          question: 'What do the X-RateLimit-Limit and X-RateLimit-Remaining response headers tell a client?',
          options: [
            'The maximum request size and the remaining bytes allowed in the current minute',
            'The rate limit ceiling and how many more requests the client can make before being throttled',
            'The Redis key name and its current TTL',
            'The server\'s maximum throughput and current CPU usage',
          ],
          answer: 1,
        },
        {
          question: 'Your rate limiter\'s Redis connection drops. Should the middleware fail open (allow requests) or fail closed (block requests)?',
          options: [
            'Always fail closed — security must never be compromised even during outages',
            'Always fail open — availability is always more important than rate limiting',
            'It depends on the endpoint — a login endpoint might warrant fail closed while a general read API warrants fail open',
            'The correct answer is to retry the Redis connection three times before making the decision',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 5,
        projectStepLabel: 'Build the Redis rate limiter middleware',
        prompt: 'Create middleware/rateLimit.js that exports a createRateLimiter(options) factory function. Options: limit (default 10), windowSeconds (default 60), keyPrefix (default "rl"). It should use a Redis pipeline to INCR and EXPIRE atomically, set X-RateLimit-Limit and X-RateLimit-Remaining headers, return 429 when exceeded, and fail open when Redis is unavailable.',
        starterCode: `// middleware/rateLimit.js
const redis = require('../redis');

function createRateLimiter({ limit = 10, windowSeconds = 60, keyPrefix = 'rl' } = {}) {
  return async function rateLimiter(req, res, next) {
    const key = keyPrefix + ':' + req.ip;
    try {
      // 1. Build a pipeline with INCR and EXPIRE
      // 2. Execute the pipeline
      // 3. Extract the count from the INCR result
      // 4. Set X-RateLimit-Limit and X-RateLimit-Remaining headers
      // 5. If count > limit, return 429
      // 6. Otherwise call next()
    } catch {
      // Fail open — Redis unavailable
      next();
    }
  };
}

module.exports = createRateLimiter;`,
        solution: `// middleware/rateLimit.js
const redis = require('../redis');

function createRateLimiter({ limit = 10, windowSeconds = 60, keyPrefix = 'rl' } = {}) {
  return async function rateLimiter(req, res, next) {
    const key = keyPrefix + ':' + req.ip;
    try {
      const pipeline = redis.pipeline();
      pipeline.incr(key);
      pipeline.expire(key, windowSeconds);
      const results = await pipeline.exec();
      const count   = results[0][1];

      res.setHeader('X-RateLimit-Limit',     limit);
      res.setHeader('X-RateLimit-Remaining', Math.max(0, limit - count));

      if (count > limit) {
        return res.status(429).json({ error: 'Too many requests, please try again later' });
      }
      next();
    } catch {
      next();
    }
  };
}

module.exports = createRateLimiter;`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 6 — PUB/SUB AND REAL-TIME PATTERNS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'redis-6',
      title: 'Lesson 6: Pub/Sub and Real-Time Patterns',
      content: `Redis Pub/Sub lets one process publish messages to a channel and any number of subscriber processes receive them instantly. It is not a durable message queue — messages are fire-and-forget and lost if no subscribers are listening — but it is perfect for broadcasting events across server instances.

WHEN PUB/SUB IS USEFUL
  Invalidating caches across multiple server instances:
    When one PM2 worker deletes a cache key, the other workers still have the old cached value. Publishing an invalidation event tells all workers to delete their local copies.

  Broadcasting real-time events to WebSocket clients:
    A note created on server instance A needs to reach WebSocket clients connected to instance B.
    The creating instance publishes the event; all instances subscribe and forward to their connected clients.

  Loose coupling between services:
    Service A publishes "user.registered"; services B, C, and D subscribe and react without A needing to know they exist.

THE SUBSCRIBER CONNECTION CONSTRAINT
A Redis connection in subscribe mode can only subscribe and receive messages — it cannot send regular commands. This means you need two separate connections: one for subscribing and one for all other commands.

ioredis makes this easy:

  // redis.js — the regular client (already created)
  const redis = require('./redis');

  // Create a dedicated subscriber client
  const subscriber = redis.duplicate();  // same config, fresh connection

THE BASIC PATTERN

PUBLISHER (any part of the app that emits events):
  // After creating or deleting a note
  async function publishNoteChanged(ownerId) {
    await redis.publish('notes:changed', String(ownerId));
  }

SUBSCRIBER (runs in a separate process or at startup):
  const subscriber = redis.duplicate();

  subscriber.subscribe('notes:changed', (err) => {
    if (err) console.error('Subscribe error:', err.message);
    else     console.log('Subscribed to notes:changed');
  });

  subscriber.on('message', (channel, message) => {
    if (channel === 'notes:changed') {
      const ownerId = message;
      // Invalidate this user's cached notes list
      redis.del('notes:user:' + ownerId).catch(console.error);
    }
  });

PATTERN SUBSCRIPTIONS
Instead of subscribing to a fixed channel name, you can subscribe to a pattern using psubscribe:

  subscriber.psubscribe('notes:*');

  subscriber.on('pmessage', (pattern, channel, message) => {
    console.log(pattern, channel, message);
    // pattern: 'notes:*'
    // channel: 'notes:changed' (the actual channel)
    // message: '42'
  });

This catches notes:changed, notes:deleted, and any other channel that starts with notes:.

WIRING PUB/SUB INTO THE APP
Add the subscriber setup to a startup file so it runs when the server starts:

  // pubsub.js — run once at startup
  const redis      = require('./redis');
  const subscriber = redis.duplicate();

  subscriber.subscribe('notes:changed').catch(console.error);

  subscriber.on('message', (channel, ownerId) => {
    redis.del('notes:user:' + ownerId).catch(console.error);
  });

  module.exports = subscriber;  // export so server.js can reference it

Then in server.js:
  require('./pubsub');   // starts the subscriber at boot

And in db/notes.js, publish after every write:
  await redis.publish('notes:changed', String(ownerId));

Now all server instances invalidate their caches whenever any instance writes a note — no process can serve stale data.

WHAT PUB/SUB DOES NOT DO
  No persistence — messages sent when no subscriber is listening are lost forever
  No delivery guarantee — a subscriber that is briefly disconnected misses messages
  No acknowledgement — publishers do not know if anyone received the message

For guaranteed delivery (jobs that must not be dropped), use a Redis List as a queue or switch to a proper message broker like RabbitMQ or Kafka. For the cache invalidation use case in this module, lost messages are acceptable — the worst outcome is a cache entry that stays valid for up to its TTL duration.`,
      quiz: [
        {
          question: 'Why do you need a separate subscriber Redis connection rather than reusing the main client?',
          options: [
            'ioredis limits the number of subscriptions per connection to one',
            'A connection in subscribe mode can only receive messages and cannot send regular Redis commands, so a separate connection is needed for other operations',
            'Subscriptions have higher latency and would slow down regular commands if they shared a connection',
            'Redis pub/sub requires a dedicated port separate from the standard 6379',
          ],
          answer: 1,
        },
        {
          question: 'You have three PM2 worker processes running the same Express app. Worker 1 deletes a cached note list. Workers 2 and 3 still have the old value cached. How does pub/sub help?',
          options: [
            'Redis automatically syncs cache state across all workers when pub/sub is enabled',
            'Worker 1 publishes an invalidation event; workers 2 and 3 subscribe to it and delete their own copies of the cache key',
            'PM2 cluster mode prevents workers from having separate caches',
            'Pub/sub is not useful here — a TTL is the only solution for multi-process cache invalidation',
          ],
          answer: 1,
        },
        {
          question: 'A message is published to a Redis channel but no subscribers are currently connected. What happens to the message?',
          options: [
            'Redis stores the message until a subscriber connects, then delivers it',
            'The message is lost — Redis pub/sub has no persistence or delivery guarantee',
            'Redis returns an error to the publisher indicating zero recipients',
            'The message is stored in the channel\'s history for up to 24 hours',
          ],
          answer: 1,
        },
        {
          question: 'Which use case is NOT appropriate for Redis pub/sub?',
          options: [
            'Broadcasting a "user came online" event to other connected users',
            'Invalidating cached data across multiple server instances',
            'Processing payment transactions that must never be lost',
            'Notifying workers that new configuration has been loaded',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 6,
        projectStepLabel: 'Add pub/sub cache invalidation',
        prompt: 'Create pubsub.js that duplicates the Redis client, subscribes to the "notes:changed" channel, and on receiving a message deletes the "notes:user:<ownerId>" cache key. Update db/notes.js to publish to "notes:changed" after every createNote, updateNote, and deleteNote. Require pubsub.js from server.js so the subscriber starts at boot.',
        starterCode: `// pubsub.js
const redis = require('./redis');

// 1. Create a subscriber by duplicating the redis client
// 2. Subscribe to the 'notes:changed' channel
// 3. On 'message' event: delete the 'notes:user:<message>' cache key
// 4. Export the subscriber

module.exports = subscriber;

// ─────────────────────────────────────
// In db/notes.js, add after each write:
// await redis.publish('notes:changed', String(ownerId));
// (wrap in try/catch — publishing is best-effort)

// ─────────────────────────────────────
// In server.js, add near the top:
// require('./pubsub');`,
        solution: `// pubsub.js
const redis      = require('./redis');
const subscriber = redis.duplicate();

subscriber.subscribe('notes:changed', (err) => {
  if (err) console.error('Subscribe error:', err.message);
});

subscriber.on('message', (channel, ownerId) => {
  redis.del('notes:user:' + ownerId).catch(console.error);
});

module.exports = subscriber;

// ─────────────────────────────────────
// db/notes.js — publish after each write (shown for createNote):
async function createNote(ownerId, text) {
  const { rows } = await pool.query(
    'INSERT INTO notes (owner_id, text) VALUES ($1, $2) RETURNING id, owner_id, text, created_at',
    [ownerId, text]
  );
  try { await redis.publish('notes:changed', String(ownerId)); } catch {}
  return rows[0];
}

// ─────────────────────────────────────
// server.js — add near the top:
require('./pubsub');`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 7 — PRODUCTION CONCERNS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'redis-7',
      title: 'Lesson 7: Production Concerns',
      content: `A Redis instance running on localhost is fine for development. A production Redis deployment needs to survive restarts, run with authentication and TLS, and be sized correctly so it does not run out of memory.

HOSTED REDIS OPTIONS
Running your own Redis server on a VPS is possible but requires maintenance. Use a managed service for production:

  Upstash (upstash.com):
    - Free tier: 10,000 commands/day, 256 MB
    - Serverless pricing: pay per command
    - Works well with Railway and Render apps
    - Provides a REDIS_URL you paste into environment variables

  Redis Cloud (redis.io/try-free):
    - Free tier: 30 MB, one database
    - Regional deployments (choose a region close to your app server)

  Railway Redis:
    - Add a Redis service to an existing Railway project
    - REDIS_URL is set automatically, like DATABASE_URL for PostgreSQL

  Render Redis:
    - Paid only (no free tier), but integrates cleanly with Render web services

SETTING REDIS_URL IN YOUR APP
Regardless of provider, the connection string goes in .env:
  REDIS_URL=rediss://default:yourpassword@your-redis.upstash.io:6380

The rediss:// scheme (with double s) means TLS. All cloud Redis providers require TLS. ioredis supports it automatically when the URL scheme is rediss://.

For providers that do not use a URL format (they give separate host/port/password fields), construct the URL manually or use the ioredis constructor options:
  const redis = new Redis({
    host:     process.env.REDIS_HOST,
    port:     parseInt(process.env.REDIS_PORT, 10),
    password: process.env.REDIS_PASSWORD,
    tls:      process.env.NODE_ENV === 'production' ? {} : undefined,
  });

EVICTION POLICIES
Redis is an in-memory store. When it fills up, it must decide what to do. Configure an eviction policy in redis.conf or the hosting dashboard:

  noeviction        — refuse new writes when full (safest for persistent data, bad for a cache)
  allkeys-lru       — evict the least recently used key from all keys (best for a pure cache)
  volatile-lru      — evict the LRU key from keys that have a TTL set
  allkeys-random    — evict a random key
  volatile-ttl      — evict the key with the shortest remaining TTL first

For a cache-only Redis instance, allkeys-lru is the right choice. It automatically evicts the least-used data when memory fills, keeping the most active data warm.

Set a maximum memory limit to prevent Redis from consuming all available RAM:
  maxmemory 128mb
  maxmemory-policy allkeys-lru

On managed services, set maxmemory in the dashboard under configuration.

PERSISTENCE — AOF AND RDB
By default, Redis writes snapshots to disk (RDB). For a pure cache this is unnecessary — if Redis restarts, the cache simply warms up again from the database. Disable persistence to reduce disk I/O on a cache-only instance:
  save ""
  appendonly no

For session storage or any data that must survive restarts, enable AOF (Append-Only File):
  appendonly yes
  appendfsync everysec

AOF writes every command to a log file. On restart, Redis replays the log to restore state. everysec flushes the log once per second — a good balance between durability and performance.

GRACEFUL SHUTDOWN WITH REDIS
Add Redis to your shutdown handler alongside the PostgreSQL pool:

  process.on('SIGINT', async () => {
    redis.disconnect();
    await pool.end();
    process.exit(0);
  });

  process.on('SIGTERM', async () => {
    redis.disconnect();
    await pool.end();
    process.exit(0);
  });

MONITORING REDIS HEALTH
Add Redis to the /health endpoint:

  app.get('/health', async (req, res) => {
    const checks = { database: 'unknown', redis: 'unknown' };
    try {
      await pool.query('SELECT 1');
      checks.database = 'connected';
    } catch { checks.database = 'unreachable'; }

    try {
      await redis.ping();
      checks.redis = 'connected';
    } catch { checks.redis = 'unreachable'; }

    const allOk  = Object.values(checks).every(v => v === 'connected');
    const status = allOk ? 200 : 503;
    res.status(status).json({ status: allOk ? 'ok' : 'degraded', ...checks });
  });

PRODUCTION CHECKLIST
  [ ] REDIS_URL set in environment variables (not hardcoded)
  [ ] TLS enabled (rediss:// scheme or tls: {} option)
  [ ] maxmemory and eviction policy configured in the dashboard
  [ ] Persistence disabled for cache-only Redis (or AOF enabled for session storage)
  [ ] redis.on('error') handler prevents unhandled rejections from crashing the process
  [ ] Redis added to the /health endpoint
  [ ] Redis disconnected gracefully in SIGINT/SIGTERM handlers
  [ ] REDIS_URL added to .gitignore (it is in .env — confirm .env is ignored)`,
      quiz: [
        {
          question: 'Which Redis eviction policy is best for a pure caching use case where data can always be reloaded from the database?',
          options: [
            'noeviction — never delete data automatically; refuse writes when full',
            'volatile-ttl — only evict keys that have a TTL, keeping permanent keys safe',
            'allkeys-lru — evict the least recently used key from all keys when memory fills',
            'allkeys-random — evict random keys so all data has an equal chance of surviving',
          ],
          answer: 2,
        },
        {
          question: 'What does the rediss:// URL scheme (double s) indicate?',
          options: [
            'A Redis Sentinel cluster with multiple replica nodes',
            'A TLS-encrypted Redis connection — required by most cloud Redis providers',
            'A Redis connection that supports server-side scripting (Lua)',
            'A secondary read replica used for read-heavy workloads',
          ],
          answer: 1,
        },
        {
          question: 'You are storing user sessions in Redis and need them to survive a Redis restart. Which persistence mode should you enable?',
          options: [
            'RDB snapshots with save "" to disable all persistence',
            'AOF (Append-Only File) with appendonly yes so every write is logged and replayed on restart',
            'No persistence is needed — sessions should be re-created on restart to force users to log in again',
            'Enable both RDB and AOF — the combination doubles durability',
          ],
          answer: 1,
        },
        {
          question: 'What should the /health endpoint return if PostgreSQL is reachable but Redis is not?',
          options: [
            '200 OK with { status: "ok" } — Redis is optional so a failure is not an error',
            '503 Service Unavailable with { status: "degraded", redis: "unreachable" } — a partial outage should be surfaced',
            '500 Internal Server Error — any unhealthy dependency triggers a 500',
            '204 No Content — health checks should not return a body',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 7,
        projectStepLabel: 'Update /health and add graceful Redis shutdown',
        prompt: 'Update the /health endpoint in server.js to check both PostgreSQL and Redis: return 200 { status: "ok", database: "connected", redis: "connected" } when both are healthy, or 503 { status: "degraded", ... } if either is unreachable. Add redis.disconnect() to the SIGINT and SIGTERM handlers alongside pool.end().',
        starterCode: `// server.js — update /health and shutdown handlers
const pool  = require('./db');
const redis = require('./redis');

// Updated /health route
app.get('/health', async (req, res) => {
  const checks = { database: 'unknown', redis: 'unknown' };

  // 1. Try pool.query('SELECT 1') → set checks.database
  // 2. Try redis.ping() → set checks.redis
  // 3. If both are 'connected', return 200 { status: 'ok', ...checks }
  // 4. Otherwise return 503 { status: 'degraded', ...checks }
});

// Updated shutdown handlers
// Add redis.disconnect() alongside pool.end() in both SIGINT and SIGTERM`,
        solution: `// server.js — updated /health and shutdown handlers
const pool  = require('./db');
const redis = require('./redis');

app.get('/health', async (req, res) => {
  const checks = { database: 'unknown', redis: 'unknown' };

  try { await pool.query('SELECT 1'); checks.database = 'connected'; }
  catch { checks.database = 'unreachable'; }

  try { await redis.ping(); checks.redis = 'connected'; }
  catch { checks.redis = 'unreachable'; }

  const allOk = Object.values(checks).every(v => v === 'connected');
  res.status(allOk ? 200 : 503).json({ status: allOk ? 'ok' : 'degraded', ...checks });
});

process.on('SIGINT', async () => {
  redis.disconnect();
  await pool.end();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  redis.disconnect();
  await pool.end();
  process.exit(0);
});`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 8 — PUTTING IT ALL TOGETHER
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'redis-8',
      title: 'Lesson 8: Putting It All Together',
      content: `The previous lessons built each piece of the Redis layer independently. This lesson assembles them into the complete Cached Secure Notes API and reviews the design decisions behind the whole system.

COMPLETE FILE STRUCTURE
  secure-notes-api/
  ├── .env                   DATABASE_URL, JWT_SECRET, REFRESH_SECRET, REDIS_URL
  ├── .gitignore             node_modules, .env
  ├── package.json
  ├── server.js              express app — health, shutdown, routes
  ├── auth.js                /auth/register, /auth/login, /auth/refresh
  ├── notes.js               /api/notes CRUD routes
  ├── db.js                  PostgreSQL pool + startup check + shutdown
  ├── redis.js               ioredis client + event handlers + shutdown
  ├── pubsub.js              Redis pub/sub subscriber for cache invalidation
  ├── db/
  │   ├── users.js           findByEmail, findById, createUser, deleteUser
  │   └── notes.js           CRUD + cache-aside + publish on write
  ├── cache/
  │   └── session.js         setSession, getSession, deleteSession (Hash)
  ├── middleware/
  │   ├── authenticate.js    JWT verification
  │   └── rateLimit.js       Redis-backed rate limiter factory
  └── migrations/
      ├── 001_create_users.sql
      └── 002_create_notes.sql

WHAT EACH LAYER DOES
  PostgreSQL  — permanent storage; source of truth for all data
  Redis       — fast layer in front of PostgreSQL:
                  strings/hashes for cache (notes lists, user profiles)
                  sorted sets / INCR for rate limiting
                  pub/sub for cross-process cache invalidation

  Express middleware stack (in order):
    1. helmet()           — security headers
    2. cors()             — CORS policy
    3. express.json()     — body parsing
    4. /health            — health check (before rate limiter)
    5. authLimiter        — Redis rate limiter on /auth
    6. /auth routes       — register, login, refresh
    7. /api/notes routes  — CRUD (behind authenticate middleware)
    8. error handler      — final catch-all

THE REQUEST LIFECYCLE FOR GET /api/notes
  1. Request arrives with Authorization: Bearer <token>
  2. authenticate middleware: jwt.verify → req.user.id = 42
  3. Route handler calls db.getNotesByOwner(42)
  4. getNotesByOwner checks Redis: GET notes:user:42
     - Hit: parse JSON, return in <1ms
     - Miss: query PostgreSQL, store in Redis, return
  5. Response sent with the notes array

THE REQUEST LIFECYCLE FOR POST /api/notes
  1. authenticate middleware sets req.user.id = 42
  2. Route handler calls db.createNote(42, text)
  3. createNote: INSERT into PostgreSQL
  4. createNote: redis.publish('notes:changed', '42')
  5. pubsub.js subscriber receives the message on all server processes
  6. All processes: redis.del('notes:user:42')
  7. Next GET /api/notes for user 42 is a cache miss → fresh data from PostgreSQL

WHAT YOU HAVE ADDED TO THE SECURE NOTES API
  GET /api/notes            Served from Redis cache on repeat reads (~0.5ms vs ~15ms)
  POST/PUT/DELETE /api/notes Writes to PostgreSQL, invalidates cache via pub/sub
  /auth routes              Rate limited by Redis counter (persists across restarts and processes)
  /health                   Reports both PostgreSQL and Redis connection status
  Graceful shutdown         Both database pool and Redis connection close cleanly

WHEN NOT TO ADD REDIS
Redis adds operational complexity — another service to provision, monitor, and secure. Do not add it speculatively. Add it when you have a measured performance problem:
  - A database query that runs more than 20 times per second
  - A rate limiter that must work across multiple server instances
  - Session data that is too large to put in a JWT
  - A real-time event broadcast problem

Profile first with logging (pino can log query times), then add Redis where the data shows it will help.`,
      quiz: [
        {
          question: 'A GET /api/notes request arrives for a user whose notes are cached. What is the complete path the request takes?',
          options: [
            'authenticate middleware → route handler → PostgreSQL → Redis → response',
            'authenticate middleware → route handler → Redis (hit) → response — PostgreSQL is never touched',
            'Redis rate limiter → authenticate middleware → PostgreSQL → Redis → response',
            'authenticate middleware → PostgreSQL → Redis cache check → response',
          ],
          answer: 1,
        },
        {
          question: 'After a POST /api/notes creates a new note, how does user 42\'s note list get invalidated on all three PM2 worker processes?',
          options: [
            'The route handler calls redis.del() on all three workers simultaneously using a cluster broadcast',
            'The TTL expires and all workers fetch fresh data on the next request',
            'createNote publishes to "notes:changed"; the pubsub.js subscriber running on every worker receives the message and deletes the cache key',
            'PostgreSQL triggers a notification that ioredis intercepts and converts to a cache delete',
          ],
          answer: 2,
        },
        {
          question: 'Which of these scenarios would NOT be a good reason to add Redis to a new project?',
          options: [
            'A single database query that runs 50 times per second and always returns the same result',
            'A rate limiter that must share state across five server instances',
            'A project that currently has 10 users and no measured performance issues',
            'Session data that is 20KB per user — too large to put in a JWT without slowing every request',
          ],
          answer: 2,
        },
        {
          question: 'The /health endpoint returns { "status": "degraded", "database": "connected", "redis": "unreachable" }. What does this tell you?',
          options: [
            'The app is completely down — no requests can be served',
            'PostgreSQL is working and the app can serve requests, but Redis is unavailable — caching and Redis rate limiting are degraded',
            'All requests are being served from the database with no caching — performance is normal',
            'The app will shut itself down automatically until Redis is restored',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 8,
        projectStepLabel: 'Review and complete the full Cached Secure Notes API',
        prompt: 'Trace through the complete request lifecycle for these two scenarios in comments: (1) the first GET /api/notes for user 42 after a server restart — describe each step from the request arriving to the response leaving, naming which layer handles it; (2) a POST /api/notes followed immediately by a GET /api/notes — explain what the cache state is at each point.',
        starterCode: `// lifecycle-trace.js — trace the request flow

// SCENARIO 1: First GET /api/notes for user 42 after a server restart
// Step 1: request arrives → which middleware runs first?
// Step 2: authenticate middleware → what does it do?
// Step 3: route handler → what function is called?
// Step 4: getNotesByOwner(42) → what does Redis return? (why?)
// Step 5: what happens next because of the Redis result?
// Step 6: what does db/notes.js do with the PostgreSQL result before returning?
// Step 7: response leaves → what is in notes:user:42 in Redis now?

// SCENARIO 2: POST /api/notes followed by GET /api/notes for user 42
// After the GET in scenario 1, notes:user:42 is cached.
// Step 1: POST /api/notes arrives → authenticate → createNote(42, 'new note')
// Step 2: createNote writes to PostgreSQL — what happens to the Redis cache?
// Step 3: pub/sub event fires — what do all server processes do?
// Step 4: GET /api/notes arrives immediately after
// Step 5: getNotesByOwner(42) → what does Redis return now? (why?)
// Step 6: where does the data come from, and what state is Redis in after?`,
        solution: `// lifecycle-trace.js

// SCENARIO 1: First GET /api/notes for user 42 after a server restart

// Step 1: request arrives → Redis rate limiter runs first (not on /api routes — only /auth)
//         helmet, cors, express.json have already processed the request

// Step 2: authenticate middleware reads the Authorization header,
//         verifies the JWT, and sets req.user = { id: 42 }

// Step 3: route handler calls db.getNotesByOwner(42)

// Step 4: getNotesByOwner tries redis.get('notes:user:42')
//         Redis returns null — the server just restarted so nothing is cached (cache miss)

// Step 5: because of the cache miss, getNotesByOwner queries PostgreSQL:
//         SELECT ... FROM notes WHERE owner_id = 42 ORDER BY created_at DESC

// Step 6: db/notes.js stores the result: redis.set('notes:user:42', JSON.stringify(rows), 'EX', 300)

// Step 7: response leaves with the notes array
//         Redis now has notes:user:42 cached with a 5-minute TTL

// ─────────────────────────────────────
// SCENARIO 2: POST /api/notes followed by GET /api/notes

// After scenario 1, notes:user:42 IS cached in Redis.

// Step 1: POST /api/notes arrives — authenticate sets req.user.id = 42
//         route handler calls createNote(42, 'new note')

// Step 2: createNote INSERTs into PostgreSQL, then publishes to 'notes:changed' channel
//         pubsub.js subscriber receives '42' and calls redis.del('notes:user:42')
//         The cache for user 42 is now GONE

// Step 3: all server processes (via pub/sub) have deleted notes:user:42

// Step 4: GET /api/notes arrives immediately after
//         authenticate sets req.user.id = 42
//         route handler calls getNotesByOwner(42)

// Step 5: redis.get('notes:user:42') returns null — the key was just deleted (cache miss)

// Step 6: getNotesByOwner queries PostgreSQL, gets the UPDATED list including the new note,
//         stores it in Redis again with a fresh 5-minute TTL, and returns fresh data
//         The client gets the accurate, up-to-date list`,
      },
    },
  ],
};

window.redisModule = redisModule;
