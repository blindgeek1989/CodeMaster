'use strict';

const systemDesignModule = {
  id: 'system-design',
  title: 'System Design',
  description: 'System design is the process of defining the architecture of a software system to meet functional and non-functional requirements. It is a critical skill for senior engineers and technical interviews. This module covers scalability, reliability, databases, caching, and distributed systems thinking.',
  objectives: [
    'Distinguish functional from non-functional requirements and estimate system scale',
    'Apply the CAP theorem and BASE vs ACID trade-offs to real design decisions',
    'Compare vertical and horizontal scaling strategies and choose the right load-balancing approach',
    'Design a database tier with read replicas, sharding, and polyglot persistence',
    'Implement caching at multiple layers using cache-aside, write-through, and CDN patterns',
    'Decouple services with message queues and understand at-least-once vs exactly-once delivery',
    'Walk through the design of common systems — URL shortener, rate limiter, notification system',
    'Structure observability with the three pillars: metrics, logs, and traces',
  ],
  goals: [
    'Draw a high-level architecture diagram for a web application handling 10,000 requests per second',
    'Calculate rough storage and bandwidth requirements given a user base and data model',
    'Explain when to use a read replica versus a cache for reducing database load',
    'Describe the difference between consistent hashing and range-based sharding',
    'Implement a cache-aside lookup in JavaScript with TTL-based expiry',
    'Explain the fan-out-on-write vs fan-out-on-read trade-off for a social media newsfeed',
    'List the three pillars of observability and give one tool example for each',
    'Design a rate limiter using the token bucket algorithm',
  ],
  lessons: [
    {
      id: 'system-design-1',
      title: 'Lesson 1: What Is System Design?',
      content: `System design is the discipline of planning how the components of a software system fit together so the system can handle real-world usage reliably and efficiently. Unlike writing a function, system design operates at the level of services, databases, networks, and the interactions between them.

FUNCTIONAL VS NON-FUNCTIONAL REQUIREMENTS

Functional requirements describe what a system does — the features.
  Examples: users can post messages, search for content, follow other users.

Non-functional requirements describe how well the system does it — the qualities.
  Latency        — how fast does each request respond? (p50, p99 targets)
  Throughput     — how many requests per second can the system handle?
  Availability   — what percentage of the time is the system up? (99.9% = 8.7 hours/year down)
  Consistency    — do all users see the same data at the same time?
  Durability     — if a server crashes, is data permanently lost?
  Scalability    — can the system grow as usage increases?

BACK-OF-THE-ENVELOPE ESTIMATION

Before designing anything, estimate the scale.
  Daily active users: 10 million
  Average requests per user per day: 20
  Total requests per day: 10M x 20 = 200 million
  Requests per second (peak): 200M / 86,400 ≈ 2,300 req/s (multiply by 3 for peak = ~7,000 req/s)
  Average message size: 1 KB
  Storage per day: 200M x 1KB = 200 GB/day
  Bandwidth: 7,000 req/s x 1KB = 7 MB/s

THE DESIGN INTERVIEW FRAMEWORK

A common structure for system design interviews and real design sessions:
  1. Clarify requirements (ask questions: who are the users? what is the scale? read-heavy or write-heavy?)
  2. Estimate scale (back-of-envelope math)
  3. High-level design (draw the boxes: clients, load balancer, API servers, DB, cache)
  4. Deep dive into the components that matter most
  5. Discuss trade-offs and failure modes

CAP THEOREM

In a distributed system you can guarantee at most two of:
  C — Consistency: every read sees the most recent write
  A — Availability: every request gets a response (even if not the latest data)
  P — Partition tolerance: the system continues operating despite network failures between nodes

Since network partitions are unavoidable in distributed systems, you are always choosing between CP and AP.
  CP systems (sacrifice availability): HBase, Zookeeper — used when stale data is unacceptable (financial transactions)
  AP systems (sacrifice consistency): Cassandra, DynamoDB — used when availability matters more (social feeds, DNS)

BASE VS ACID

ACID (traditional relational databases):
  Atomicity — a transaction either fully succeeds or fully rolls back
  Consistency — data always moves from one valid state to another
  Isolation — concurrent transactions don't interfere
  Durability — committed data survives crashes

BASE (many NoSQL databases):
  Basically Available — the system stays available even during failures
  Soft state — state may change without input (data propagates asynchronously)
  Eventually consistent — all replicas will eventually agree, but not immediately`,
      quiz: [
        {
          question: 'Which type of requirement is "the API must respond in under 200 milliseconds for 99% of requests"?',
          options: ['Functional requirement', 'Non-functional requirement', 'Business requirement', 'Security requirement'],
          answer: 1,
        },
        {
          question: 'The CAP theorem says a distributed system can guarantee at most two of Consistency, Availability, and what third property?',
          options: ['Performance', 'Persistence', 'Partition tolerance', 'Parallelism'],
          answer: 2,
        },
        {
          question: 'A financial transaction system that must never show stale balances would choose which CAP trade-off?',
          options: ['AP — availability over consistency', 'CP — consistency over availability', 'CA — consistency and availability, ignoring partitions', 'BASE — eventual consistency only'],
          answer: 1,
        },
        {
          question: 'You have 5 million daily active users each making 10 requests per day. What is the rough requests-per-second at steady state?',
          options: ['About 58', '500', '5,000', '50,000'],
          answer: 0,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript function called estimateRPS that takes dailyActiveUsers and requestsPerUserPerDay and returns the peak requests per second. Use a peak multiplier of 3 (peak is 3x the average). Round down to the nearest integer.',
        starterCode: `function estimateRPS(dailyActiveUsers, requestsPerUserPerDay) {
  // Calculate average requests per second (there are 86400 seconds in a day)
  // Multiply by 3 for peak traffic
  // Return Math.floor of the result
}`,
        solution: `function estimateRPS(dailyActiveUsers, requestsPerUserPerDay) {
  const totalRequests = dailyActiveUsers * requestsPerUserPerDay;
  const avgRPS = totalRequests / 86400;
  return Math.floor(avgRPS * 3);
}`,
      },
    },
    {
      id: 'system-design-2',
      title: 'Lesson 2: Scalability',
      content: `Scalability is the ability of a system to handle increased load by adding resources. When your system grows, you have two fundamental choices: make the existing machine bigger, or add more machines.

VERTICAL SCALING (SCALE UP)

Adding more CPU, RAM, or disk to a single server.
  Pros: simple — no code changes, no distributed system complexity
  Cons: expensive at the high end, there is an absolute hardware ceiling, single point of failure
  When to use: early in a product's life, for databases that are hard to distribute

HORIZONTAL SCALING (SCALE OUT)

Adding more servers to distribute the load.
  Pros: theoretically unlimited, cheap commodity hardware, redundancy built in
  Cons: requires load balancing, stateless design, distributed system complexity
  When to use: for stateless API servers, any tier that needs to handle web-scale traffic

LOAD BALANCING

A load balancer distributes incoming requests across multiple server instances.

  Round-robin         — requests cycle through servers in order: 1, 2, 3, 1, 2, 3 ...
  Least connections   — route to the server with the fewest active connections
  IP hash             — the client's IP determines which server they always hit (session affinity)
  Consistent hashing  — servers are placed on a ring; requests route to the nearest server clockwise

Layer 4 load balancers work at the TCP level. Layer 7 load balancers understand HTTP and can route based on URL path, headers, or cookies.

STATELESS VS STATEFUL SERVICES

Stateless services store no session data between requests — every request is self-contained.
  Benefits: any server can handle any request, easy to scale horizontally
  How to achieve it: move session data to a shared store (Redis, database, JWT in the client)

Stateful services remember information between requests.
  Problem: if a client is routed to a different server, it loses its session
  Session affinity (sticky sessions) pins a client to one server — but this breaks if the server dies

ACTIVE-PASSIVE VS ACTIVE-ACTIVE REPLICATION

Active-passive: one primary server handles all traffic; a standby takes over if the primary fails
  Good for: databases, simple failover setups
  Drawback: the passive server sits idle, wasting resources

Active-active: multiple servers all handle traffic simultaneously
  Good for: stateless API servers, read-heavy workloads
  Requires: load balancer, shared state layer, conflict resolution for writes

AUTO-SCALING

Modern cloud platforms (AWS Auto Scaling, GCP, Azure) can add or remove servers automatically based on:
  CPU utilisation — add a server when average CPU exceeds 70%
  Request count   — add a server when RPS exceeds a threshold
  Queue depth     — for async workers, scale when the queue grows too long`,
      quiz: [
        {
          question: 'What is the main advantage of horizontal scaling over vertical scaling?',
          options: [
            'It requires no code changes',
            'It has no theoretical upper limit and provides redundancy',
            'It is always cheaper than vertical scaling',
            'It eliminates the need for a load balancer',
          ],
          answer: 1,
        },
        {
          question: 'Which load-balancing algorithm always routes a specific client to the same server?',
          options: ['Round-robin', 'Least connections', 'IP hash (sticky sessions)', 'Random'],
          answer: 2,
        },
        {
          question: 'A stateless API server means every request contains all the information needed to process it. What is the main benefit?',
          options: [
            'The server can store more data',
            'Any instance can handle any request, making horizontal scaling easy',
            'Requests are automatically encrypted',
            'The server never needs to restart',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript class called RoundRobinBalancer that takes an array of server addresses in its constructor. It should have a method called getServer() that returns the next server in round-robin order, cycling back to the first server after the last one.',
        starterCode: `class RoundRobinBalancer {
  constructor(servers) {
    // store the servers array and initialise an index counter
  }

  getServer() {
    // return the current server and advance the index
    // wrap around when you reach the end of the array
  }
}`,
        solution: `class RoundRobinBalancer {
  constructor(servers) {
    this.servers = servers;
    this.index = 0;
  }

  getServer() {
    const server = this.servers[this.index];
    this.index = (this.index + 1) % this.servers.length;
    return server;
  }
}`,
      },
    },
    {
      id: 'system-design-3',
      title: 'Lesson 3: Databases at Scale',
      content: `A single database server becomes a bottleneck as your system grows. The standard progression is: single server → read replicas → sharding → multi-region.

READ REPLICAS

The primary database handles all writes. One or more replica databases receive a copy of every write (replication lag is usually milliseconds). Reads can be distributed across replicas.

  When to use: read-heavy workloads where slightly stale reads are acceptable
  Trade-off: replication lag means replicas may be a few milliseconds behind the primary
  Example: show a user their own profile from the primary (must be fresh), but show search results from a replica (a few milliseconds of lag is fine)

DATABASE SHARDING (HORIZONTAL PARTITIONING)

Sharding splits data across multiple database instances, each holding a subset of rows.

  Range sharding: users A–M on shard 1, N–Z on shard 2
    Pro: easy range queries
    Con: uneven distribution (more users with names starting with common letters)

  Hash sharding: shard = hash(user_id) % number_of_shards
    Pro: even distribution
    Con: range queries must hit all shards; resharding when you add servers is expensive

  Consistent hashing: servers on a ring, keys map to the nearest server clockwise
    Pro: adding a new server only moves a fraction of keys, not all of them
    Con: more complex to implement

HOTSPOTS

A hotspot is when one shard receives disproportionately more traffic than others.
  Example: a celebrity's user_id always maps to the same shard. Every follower interaction hits that shard.
  Solution: prefix the key with a random number (celebrity_123_0 through celebrity_123_9) to spread the load.

SQL VS NOSQL DECISION

Choose SQL (relational) when:
  — your data has complex relationships that benefit from JOINs
  — you need ACID transactions (financial, medical records)
  — your schema is well-defined and stable

Choose NoSQL when:
  — you need to scale writes horizontally
  — your schema is flexible or varies per record
  — you need to store documents, graphs, or time-series data
  — you can tolerate eventual consistency

POLYGLOT PERSISTENCE

Using more than one type of database in the same system, each for the job it does best.
  Example in a social media app:
    PostgreSQL  — user accounts, relationships, billing (relational, ACID)
    Redis       — sessions, rate limiting counters (key-value, in-memory)
    Elasticsearch — search index (inverted index, full-text)
    Cassandra   — activity feed, write-heavy time-series (wide-column, AP)
    S3          — images and video (object storage)`,
      quiz: [
        {
          question: 'What problem do read replicas solve?',
          options: [
            'They allow the database to handle more write operations',
            'They distribute read traffic across multiple servers, reducing load on the primary',
            'They eliminate replication lag entirely',
            'They allow you to run ACID transactions across multiple databases',
          ],
          answer: 1,
        },
        {
          question: 'You are sharding a table by user_id using hash(user_id) % 4. You need to add a 5th shard. What is the main problem?',
          options: [
            'Hash functions cannot handle more than 4 inputs',
            'The modulus changes, so almost all existing keys map to different shards and must be moved',
            'Read replicas stop working during resharding',
            'SQL databases do not support adding new shards',
          ],
          answer: 1,
        },
        {
          question: 'Which database type is best suited for storing a social media activity feed that must handle millions of writes per second?',
          options: [
            'PostgreSQL with ACID transactions',
            'A wide-column NoSQL database like Cassandra',
            'SQLite',
            'A graph database like Neo4j',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript function called getShard that takes a userId (string) and shardCount (number). It should compute a simple numeric hash of the userId (sum of char codes modulo shardCount) and return the shard number (0-based index). This simulates how hash-based sharding routes a user to a specific database shard.',
        starterCode: `function getShard(userId, shardCount) {
  // Sum the char codes of every character in userId
  // Return the sum modulo shardCount
}`,
        solution: `function getShard(userId, shardCount) {
  let hash = 0;
  for (let i = 0; i < userId.length; i++) {
    hash += userId.charCodeAt(i);
  }
  return hash % shardCount;
}`,
      },
    },
    {
      id: 'system-design-4',
      title: 'Lesson 4: Caching',
      content: `Caching stores a copy of data closer to where it is needed — in memory rather than on disk, in the application tier rather than the database — so repeated requests for the same data are served without the full cost of re-computation or re-fetching.

WHY CACHE?

  Reduce latency   — a Redis lookup takes microseconds; a database query takes milliseconds
  Reduce DB load   — 90% cache hit rate means 10x fewer database queries
  Handle traffic spikes — absorb sudden bursts without overwhelming the database

CACHE STRATEGIES

Cache-aside (lazy loading):
  1. Application checks the cache for the key
  2. If found (cache hit), return the value
  3. If not found (cache miss), query the database
  4. Store the result in the cache with a TTL
  5. Return the result
  Best for: read-heavy workloads where not all data is needed

Write-through:
  On every write, the application writes to the cache and the database simultaneously
  Benefit: cache is always up to date
  Drawback: write latency increases; cache fills with data that may never be read again

Write-behind (write-back):
  Application writes to the cache first; the cache asynchronously flushes to the database later
  Benefit: very fast writes
  Drawback: risk of data loss if the cache crashes before flushing

TTL — TIME TO LIVE

Every cached item should have an expiry time. After TTL elapses, the item is evicted and the next request will fetch fresh data from the database.
  Short TTL (seconds to minutes): for rapidly changing data (stock prices, news feeds)
  Long TTL (hours to days): for mostly static data (user profiles, product descriptions)

CACHE EVICTION POLICIES

When the cache is full and a new item must be stored:
  LRU (Least Recently Used)   — evict the item that was accessed least recently (most common)
  LFU (Least Frequently Used) — evict the item accessed the fewest times
  FIFO (First In First Out)   — evict the oldest item regardless of access pattern

CACHE STAMPEDE (THUNDERING HERD)

When a popular cache key expires, thousands of requests simultaneously miss the cache and all hit the database.
  Solution 1: mutex lock — only one request rebuilds the cache; others wait
  Solution 2: probabilistic early expiration — randomly refresh keys before they expire

CDN — CONTENT DELIVERY NETWORK

A CDN is a geographically distributed cache for static assets (images, JS, CSS, video).
  Requests are routed to the nearest edge node rather than the origin server.
  Examples: Cloudflare, AWS CloudFront, Fastly
  When to use: for any user-facing asset that does not change per user`,
      quiz: [
        {
          question: 'In the cache-aside pattern, what happens on a cache miss?',
          options: [
            'The request returns an error',
            'The application queries the database, stores the result in the cache, then returns it',
            'The cache automatically queries the database',
            'The application writes to both the cache and database at the same time',
          ],
          answer: 1,
        },
        {
          question: 'Which cache eviction policy removes the item that has not been accessed for the longest time?',
          options: ['FIFO', 'LFU', 'LRU', 'TTL'],
          answer: 2,
        },
        {
          question: 'A cache stampede occurs when many requests simultaneously miss the cache on the same key. What is one way to prevent it?',
          options: [
            'Increase the TTL to infinity so the key never expires',
            'Use a mutex lock so only one request rebuilds the cache while others wait',
            'Disable caching for popular keys',
            'Route all traffic through a single server',
          ],
          answer: 1,
        },
        {
          question: 'Which caching strategy gives the fastest write performance but risks data loss on a crash?',
          options: ['Cache-aside', 'Write-through', 'Write-behind (write-back)', 'Read-through'],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Implement a cacheAside function in JavaScript. It takes three arguments: key (string), ttlMs (number of milliseconds), and fetchFromDb (an async function that returns data). Use a plain object called cache as your in-memory store. Each entry should store { value, expiresAt }. If the key is in cache and not expired, return it. Otherwise call fetchFromDb(), store the result, and return it.',
        starterCode: `const cache = {};

async function cacheAside(key, ttlMs, fetchFromDb) {
  // 1. Check if cache[key] exists and is not expired (Date.now() < expiresAt)
  // 2. If hit, return cache[key].value
  // 3. If miss, call await fetchFromDb()
  // 4. Store { value, expiresAt: Date.now() + ttlMs } in cache[key]
  // 5. Return the value
}`,
        solution: `const cache = {};

async function cacheAside(key, ttlMs, fetchFromDb) {
  if (cache[key] && Date.now() < cache[key].expiresAt) {
    return cache[key].value;
  }
  const value = await fetchFromDb();
  cache[key] = { value, expiresAt: Date.now() + ttlMs };
  return value;
}`,
      },
    },
    {
      id: 'system-design-5',
      title: 'Lesson 5: Message Queues and Async Processing',
      content: `Not every task needs to complete before the user gets a response. Message queues let you decouple work, absorb traffic spikes, and process tasks asynchronously in the background.

SYNCHRONOUS VS ASYNCHRONOUS COMMUNICATION

Synchronous: the caller waits for the result before continuing
  Example: HTTP request — the browser waits for the server response
  Problem: if the downstream service is slow or down, the caller is blocked

Asynchronous: the caller sends a message and continues without waiting
  Example: placing an order triggers an email — you don't wait for the email to arrive
  Benefit: faster responses, resilience to downstream failures, decoupled services

MESSAGE QUEUES

A message queue is a buffer that accepts messages from producers and delivers them to consumers.
  Producer  — sends a message to the queue (the service that generates the work)
  Consumer  — reads messages from the queue and processes them (the service doing the work)
  Queue     — the buffer in between; persists messages until consumed

Common systems:
  RabbitMQ   — AMQP protocol, flexible routing, good for task queues
  Apache Kafka — distributed log, high throughput, ordered within a partition, replay-able
  AWS SQS    — managed, simple, at-least-once delivery
  AWS SNS    — pub/sub, fan-out to multiple queues or HTTP endpoints

USE CASES

  Email and notifications  — user triggers an action, email is queued and sent in the background
  Background jobs          — image resizing, PDF generation, report building
  Order processing         — decouple inventory, payment, and fulfilment services
  Log aggregation          — services push logs to Kafka; consumers process and store them
  Rate limiting            — smooth out bursty traffic before it hits the database

FAN-OUT PATTERN

One message triggers processing by multiple independent consumers.
  Example: a new post on a social network fans out to:
    — notification service (notify followers)
    — search indexing service (make the post searchable)
    — analytics service (record the event)
  Each consumer reads from its own copy of the message.

DELIVERY GUARANTEES

  At-most-once  — message is delivered once or not at all (may be lost)
  At-least-once — message is delivered one or more times (may be duplicated; consumer must be idempotent)
  Exactly-once  — message is delivered exactly once (hardest to achieve; Kafka transactions support it)

DEAD LETTER QUEUES (DLQ)

If a consumer fails to process a message after N retries, the message is moved to a dead letter queue.
  Purpose: prevents a bad message from blocking the queue forever
  Action: operations team can inspect and replay or discard dead-lettered messages

ORDERING

  SQS standard queue: no ordering guarantee
  SQS FIFO queue: strict ordering, but lower throughput
  Kafka: ordered within a partition; multiple partitions in parallel`,
      quiz: [
        {
          question: 'What is the main benefit of using a message queue between a web server and an email-sending service?',
          options: [
            'Emails are sent faster',
            'The web server can respond immediately without waiting for the email to be sent',
            'The email service no longer needs a network connection',
            'Messages are automatically encrypted',
          ],
          answer: 1,
        },
        {
          question: 'At-least-once delivery means a message may be delivered more than once. What must a consumer implement to handle this safely?',
          options: ['A dead letter queue', 'Idempotency — processing the same message twice produces the same result', 'Exactly-once semantics in the queue', 'A FIFO ordering guarantee'],
          answer: 1,
        },
        {
          question: 'The fan-out pattern sends one message to multiple consumers. Which AWS service is designed for fan-out delivery?',
          options: ['SQS FIFO', 'SNS (Simple Notification Service)', 'RDS', 'Elastic Load Balancer'],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a simple JavaScript EventBus class that implements the fan-out pattern. It should have: subscribe(eventType, handler) to register a handler function, unsubscribe(eventType, handler) to remove it, and publish(eventType, data) to call all handlers registered for that event type with the data.',
        starterCode: `class EventBus {
  constructor() {
    // Store handlers in a Map: eventType -> Set of handler functions
  }

  subscribe(eventType, handler) {
    // Add handler to the set for eventType
  }

  unsubscribe(eventType, handler) {
    // Remove handler from the set for eventType
  }

  publish(eventType, data) {
    // Call every handler registered for eventType, passing data
  }
}`,
        solution: `class EventBus {
  constructor() {
    this.handlers = new Map();
  }

  subscribe(eventType, handler) {
    if (!this.handlers.has(eventType)) {
      this.handlers.set(eventType, new Set());
    }
    this.handlers.get(eventType).add(handler);
  }

  unsubscribe(eventType, handler) {
    if (this.handlers.has(eventType)) {
      this.handlers.get(eventType).delete(handler);
    }
  }

  publish(eventType, data) {
    if (this.handlers.has(eventType)) {
      this.handlers.get(eventType).forEach(handler => handler(data));
    }
  }
}`,
      },
    },
    {
      id: 'system-design-6',
      title: 'Lesson 6: Designing Real Systems',
      content: `The best way to internalise system design principles is to apply them to concrete problems. Here we walk through the design of four classic systems and introduce observability as a first-class concern.

URL SHORTENER

Requirements: given a long URL, generate a short code (e.g. sho.rt/abc123). Redirect users to the original URL. Handle millions of redirects per second.

Components:
  API servers (stateless, horizontally scalable)
  ID generator: Snowflake IDs or a counter — produces a unique integer, encoded as base62 (a-z, A-Z, 0-9)
  Key-value store: Redis or Cassandra — shortCode → longUrl (read-optimised, tiny values)
  Redirect cache: CDN or in-memory at the API servers (the most popular links cache-hit almost always)

Redirect flow:
  1. User requests sho.rt/abc123
  2. API server checks local LRU cache
  3. Cache miss → lookup in Redis
  4. Return 301 (permanent) or 302 (temporary) redirect

RATE LIMITER

Requirements: allow at most N requests per user per time window. Return 429 Too Many Requests if exceeded.

Algorithms:
  Token bucket: each user has a bucket that fills at rate R tokens per second, capped at capacity C. Each request consumes one token. If the bucket is empty, the request is rejected.
  Sliding window log: store every request timestamp in a Redis sorted set. Count entries within the last window. If count >= limit, reject.

Implementation in Redis:
  Token bucket: INCR key → compare to limit → set expiry on key
  Sliding window: ZADD key timestamp → ZREMRANGEBYSCORE key 0 (now - window) → ZCARD key

NOTIFICATION SYSTEM

Requirements: notify users of events (likes, messages, mentions) via push, email, SMS.

Components:
  Event producers: API servers push events to a message queue (Kafka)
  Notification service: reads from queue, decides which channels to use per user preference
  Third-party services: APNs (iOS push), FCM (Android push), SendGrid (email), Twilio (SMS)
  User preference store: maps user_id → { push: true, email: false, sms: false }

Fan-out strategies:
  Fan-out on write: when a post is created, pre-compute and push notifications to all followers
    Pro: fast reads, Con: expensive for celebrities with millions of followers
  Fan-out on read: notifications are assembled at read time
    Pro: cheap writes, Con: slow reads for users with many followers
  Hybrid: fan-out on write for ordinary users, fan-out on read for celebrities

THE THREE PILLARS OF OBSERVABILITY

A system you cannot observe is a system you cannot operate. The three pillars are:

  Metrics — numeric measurements over time
    What: request rate, error rate, latency (p50/p99), CPU, memory, queue depth
    Tools: Prometheus, Grafana, Datadog, AWS CloudWatch

  Logs — structured records of discrete events
    What: request details, errors, audit trails, debug output
    Tools: ELK Stack (Elasticsearch + Logstash + Kibana), Loki, Datadog Logs
    Best practice: structured logs (JSON), include request_id for correlation

  Traces — the path of a single request through multiple services
    What: which services handled this request, how long each step took, where it failed
    Tools: Jaeger, Zipkin, AWS X-Ray, Datadog APM
    Key concept: distributed tracing with a trace_id passed in every request header

DESIGNING FOR FAILURE

Every component will eventually fail. Design with this assumption.
  Health checks  — load balancer removes unhealthy instances automatically
  Circuit breaker — if downstream service fails repeatedly, stop sending requests and return a fallback
  Retry with exponential backoff — retry failed requests, but wait longer each time (1s, 2s, 4s, 8s)
  Graceful degradation — if the recommendations service is down, show a static list instead of crashing`,
      quiz: [
        {
          question: 'A URL shortener uses base62 encoding (a-z, A-Z, 0-9) for a 6-character code. How many unique short codes is this?',
          options: ['216 (6 × 36)', '62^6 = approximately 56 billion', '36^6 = approximately 2 billion', '6^62'],
          answer: 1,
        },
        {
          question: 'The token bucket rate-limiting algorithm allows bursting above the steady-state rate because:',
          options: [
            'It resets the counter at the start of every fixed window',
            'Unused tokens accumulate in the bucket up to a maximum capacity',
            'It stores every request timestamp and removes old ones',
            'It applies different limits to different users',
          ],
          answer: 1,
        },
        {
          question: 'Which observability pillar lets you trace the journey of a single user request across five microservices?',
          options: ['Metrics', 'Logs', 'Traces', 'Health checks'],
          answer: 2,
        },
        {
          question: 'The circuit breaker pattern is used to:',
          options: [
            'Encrypt traffic between services',
            'Stop sending requests to a failing downstream service and return a fallback instead',
            'Route traffic between data centres',
            'Automatically scale up servers when load increases',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript class called TokenBucketLimiter. The constructor takes rate (tokens added per second) and capacity (maximum tokens). Implement a method consume() that returns true if a request is allowed (and reduces tokens by 1) or false if the bucket is empty. Tokens should be replenished based on elapsed time since the last call. Use Date.now() to track time.',
        starterCode: `class TokenBucketLimiter {
  constructor(rate, capacity) {
    // rate: tokens per second
    // capacity: maximum tokens in bucket
    // Start with a full bucket
    // Record the last refill timestamp
  }

  consume() {
    // Calculate how many tokens to add based on elapsed time
    // Cap tokens at capacity
    // If tokens >= 1, subtract 1 and return true
    // Otherwise return false
  }
}`,
        solution: `class TokenBucketLimiter {
  constructor(rate, capacity) {
    this.rate = rate;
    this.capacity = capacity;
    this.tokens = capacity;
    this.lastRefill = Date.now();
  }

  consume() {
    const now = Date.now();
    const elapsed = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.rate);
    this.lastRefill = now;
    if (this.tokens >= 1) {
      this.tokens -= 1;
      return true;
    }
    return false;
  }
}`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = systemDesignModule;
if (typeof window !== 'undefined') window.systemDesignModule = systemDesignModule;
