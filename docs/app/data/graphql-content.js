'use strict';

const graphqlModule = {
  id: 'graphql',
  title: 'GraphQL',
  description: 'GraphQL is a query language for APIs. Instead of many fixed REST endpoints that return whatever the server decides, GraphQL exposes a single endpoint where clients describe exactly the data they need. The server validates the request against a typed schema and returns precisely that shape — nothing more. This module builds a GraphQL API on top of the existing Secure Notes stack, covering schemas, queries, mutations, authentication via context, the N+1 problem and DataLoader, and real-time subscriptions.',
  objectives: [
    'Explain what GraphQL is, how its type system works, and when to choose it over REST',
    'Define a schema using the Schema Definition Language and serve it with graphql-yoga',
    'Write resolvers that read data from PostgreSQL and return the correct shape',
    'Create mutations that write data and enforce authentication through the GraphQL context',
    'Extract a JWT from the Authorization header in the context function and protect resolvers',
    'Model relationships between types and explain the N+1 query problem',
    'Use DataLoader to batch database queries and eliminate N+1 inefficiency',
    'Add a real-time subscription to push note events to subscribed clients',
  ],
  goals: [
    'Start a graphql-yoga server and navigate to the GraphiQL playground to run your first query',
    'Write a query that returns a list of notes and confirm only the requested fields come back',
    'Write a mutation that creates a note and returns the new note\'s id and text',
    'Reject an unauthenticated mutation with a "Not authenticated" error without touching Express middleware',
    'Trigger the N+1 problem by querying a list of notes with their owner names, then fix it with DataLoader',
    'Subscribe to "noteCreated" events in GraphiQL and confirm that running the createNote mutation triggers the subscription',
    'Confirm that introspection is disabled in production mode',
    'Handle a database error in a resolver and return a user-friendly GraphQL error without exposing the stack trace',
  ],
  project: {
    name: 'Notes API — GraphQL Edition',
    description: 'Rebuild the Secure Notes API\'s data layer as a GraphQL schema: queries for reading notes, mutations for creating and deleting them, and a subscription for live note events.',
  },
  lessons: [
    // ─────────────────────────────────────────────────────────────────
    // LESSON 1 — WHAT IS GRAPHQL?
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'gql-1',
      title: 'Lesson 1: What Is GraphQL?',
      content: `GraphQL was developed at Facebook in 2012 to solve a problem every large REST API eventually hits: the client needs slightly different shapes of data for different views, but the server returns fixed shapes. The result is over-fetching (getting more data than needed), under-fetching (not getting enough — requiring a second request), and a proliferation of bespoke endpoints.

THE REST PROBLEM
  Mobile homepage needs: user name, user avatar, last 3 notes
  GET /user     → returns: id, name, email, avatar, createdAt, settings, ...  (over-fetch)
  GET /notes    → returns all notes                                            (over-fetch)
  GET /notes/:id/preview → new custom endpoint built just for this view       (endpoint explosion)

Over time, REST APIs accumulate endpoints that are tailored to specific views. When the view changes, either the endpoint changes (breaking other consumers) or a new endpoint is added.

WHAT GRAPHQL DOES DIFFERENTLY
GraphQL has a single endpoint — usually POST /graphql. The client sends a query document that describes exactly the shape it needs. The server validates it against the schema and returns exactly that shape.

  query {
    me {
      name
      avatar
      notes(limit: 3) {
        id
        text
      }
    }
  }

Response:
  {
    "data": {
      "me": {
        "name": "Alice",
        "avatar": "https://…",
        "notes": [
          { "id": 1, "text": "first note" },
          { "id": 2, "text": "second note" },
          { "id": 3, "text": "third note" }
        ]
      }
    }
  }

The client gets exactly what it asked for — no more, no less. No endpoint change is needed if the client's view changes; it just updates its query.

THE TYPE SYSTEM
Every GraphQL API is defined by a schema. The schema is written in the Schema Definition Language (SDL) and describes the types that exist and the operations the client can perform:

  type Note {
    id:        ID!
    text:      String!
    createdAt: String!
    owner:     User!
  }

  type User {
    id:    ID!
    email: String!
    notes: [Note!]!
  }

  type Query {
    notes:   [Note!]!
    note(id: ID!): Note
    me:      User!
  }

  type Mutation {
    createNote(text: String!): Note!
    deleteNote(id: ID!):       Boolean!
  }

! means non-nullable — the field will never be null in the response. [Note!]! means a non-null list of non-null Notes.

The type system provides automatic validation. If a client asks for a field that does not exist on a type, GraphQL rejects the query with a helpful error before any resolver runs.

THREE OPERATION TYPES
  Query       — read data (like GET)
  Mutation    — write data (like POST, PUT, DELETE)
  Subscription — real-time push (like WebSocket events)

GRAPHQL VS REST — CHOOSING THE RIGHT TOOL
  Choose REST when:
    - You have a simple CRUD API with predictable, stable data shapes
    - Your clients are third parties (REST is more universally understood)
    - You need HTTP caching at the CDN level (GET requests are cacheable)
    - Your team is small and the overhead of a schema is not worth it

  Choose GraphQL when:
    - Different clients (mobile, web, desktop) need different shapes of the same data
    - Your data model has rich relationships that clients want to traverse
    - You have multiple services and want a single unified API layer
    - You want self-documenting APIs (the schema IS the documentation)

THE GRAPHIQL PLAYGROUND
Every graphql-yoga server ships with GraphiQL — an in-browser IDE for exploring the schema and running queries. Navigate to http://localhost:4000/graphql in a browser and you can:
  - Browse the schema via the Documentation Explorer
  - Write queries with syntax highlighting and autocompletion
  - Run queries and inspect the response
  - Test mutations and subscriptions

The playground is invaluable during development and is what you will use in the exercises throughout this module.`,
      quiz: [
        {
          question: 'What problem does over-fetching cause in REST APIs?',
          options: [
            'The server returns more data than the client needs, wasting bandwidth and making responses slower to parse',
            'The client sends too many requests and exceeds the API rate limit',
            'The server\'s database runs too many queries because each REST endpoint triggers multiple table scans',
            'HTTP caches store stale data because over-fetched responses are too large to cache efficiently',
          ],
          answer: 0,
        },
        {
          question: 'A GraphQL schema has `name: String!` on the User type. What does the ! mean?',
          options: [
            'The field is required in every mutation input that includes User',
            'The field is non-nullable — the server guarantees it will never be null in the response',
            'The field is indexed in the database for fast lookups',
            'The field is deprecated and will be removed in the next schema version',
          ],
          answer: 1,
        },
        {
          question: 'A mobile client and a web client both use the same GraphQL API. The mobile client only needs user name and avatar; the web client also needs the user\'s full settings object. What does each client do?',
          options: [
            'The API team builds two endpoints — one for mobile and one for web — each returning the right shape',
            'Each client writes its own query requesting only the fields it needs; the server returns exactly that shape for each',
            'Both clients use the same query and the mobile client ignores the fields it does not need',
            'The API team must version the schema so mobile and web can diverge',
          ],
          answer: 1,
        },
        {
          question: 'What is the GraphiQL playground?',
          options: [
            'A unit test runner that validates resolvers against the schema automatically',
            'A browser-based IDE served by the GraphQL server that lets you explore the schema, write queries, and inspect responses',
            'A code generator that creates resolver functions from the schema definition',
            'A performance profiler that shows which resolvers are slowest',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 1,
        projectStepLabel: 'Explore a public GraphQL API',
        prompt: 'Navigate to the GitHub GraphQL Explorer (https://docs.github.com/en/graphql/overview/explorer) — it is a GraphiQL playground for GitHub\'s public API. Run three queries: (1) your viewer login and name; (2) your viewer\'s five most recent repositories with name and stargazerCount; (3) a query that asks for a field that does not exist on the type. Record each query and its result in comments.',
        starterCode: `// graphql-exploration.js — record your GitHub GraphiQL experiments

// QUERY 1: your login and name
// Write the query here as a comment:
// Result:

// QUERY 2: your five most recent repositories with name and stargazerCount
// Write the query here as a comment:
// Result:

// QUERY 3: a field that does not exist (e.g. viewer { favoriteColor })
// Write the query here as a comment:
// Result (what error does GraphQL return for an unknown field?):

// OBSERVATION: What is different about GraphQL errors vs a REST 404?`,
        solution: `// graphql-exploration.js

// QUERY 1: viewer login and name
// query {
//   viewer {
//     login
//     name
//   }
// }
// Result: { "data": { "viewer": { "login": "yourhandle", "name": "Your Name" } } }

// QUERY 2: five most recent repositories
// query {
//   viewer {
//     repositories(last: 5) {
//       nodes {
//         name
//         stargazerCount
//       }
//     }
//   }
// }
// Result: { "data": { "viewer": { "repositories": { "nodes": [...] } } } }

// QUERY 3: unknown field
// query {
//   viewer {
//     favoriteColor
//   }
// }
// Result: { "errors": [{ "message": "Field 'favoriteColor' doesn't exist on type 'User'" }] }

// OBSERVATION:
// GraphQL validates the query against the schema BEFORE running any resolver.
// A REST API would return 200 OK with the wrong shape or 404 after trying to fetch data.
// GraphQL returns a structured error at the field level — the rest of the query still runs.`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 2 — SETTING UP A GRAPHQL SERVER
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'gql-2',
      title: 'Lesson 2: Setting Up a GraphQL Server',
      content: `Two popular GraphQL server libraries for Node.js are Apollo Server and graphql-yoga. This module uses graphql-yoga because it is lighter, ships with GraphiQL out of the box, and runs as standard Node.js HTTP middleware that slots into existing Express apps.

INSTALLING GRAPHQL-YOGA
  npm install graphql-yoga graphql

graphql is the core reference implementation; graphql-yoga is the server layer on top of it.

THE SCHEMA AND RESOLVERS PATTERN
Every GraphQL server needs two things:

  1. A type definitions string (the schema in SDL)
  2. A resolvers object (functions that fulfil each field)

The SDL string describes what types exist and what operations are available. The resolvers object implements those operations.

A MINIMAL SERVER
  // schema.js
  const typeDefs = /* GraphQL */ `
    type Query {
      hello: String!
    }
  `;

  const resolvers = {
    Query: {
      hello: () => 'Hello, GraphQL!',
    },
  };

  module.exports = { typeDefs, resolvers };

  // server.js
  const express     = require('express');
  const { createYoga } = require('graphql-yoga');
  const { typeDefs, resolvers } = require('./schema');

  const app   = express();
  const yoga  = createYoga({ typeDefs, resolvers });

  app.use('/graphql', yoga);

  app.listen(4000, () => console.log('GraphQL at http://localhost:4000/graphql'));

Navigate to http://localhost:4000/graphql — GraphiQL loads automatically. Run:
  query { hello }

Response:
  { "data": { "hello": "Hello, GraphQL!" } }

SENDING QUERIES OVER HTTP
GraphQL uses POST with a JSON body. Every query is sent to the same endpoint:

  POST /graphql
  Content-Type: application/json

  { "query": "{ hello }" }

You can also test with curl:
  curl -X POST http://localhost:4000/graphql \
    -H 'Content-Type: application/json' \
    -d '{"query":"{ hello }"}'

THE NOTES SCHEMA (STARTING SHAPE)
  const typeDefs = /* GraphQL */ `
    type Note {
      id:        ID!
      text:      String!
      createdAt: String!
    }

    type Query {
      notes:        [Note!]!
      note(id: ID!): Note
    }

    type Mutation {
      createNote(text: String!): Note!
      deleteNote(id: ID!):       Boolean!
    }
  `;

SPLITTING SCHEMA FILES
For larger APIs, split the schema across files using template literal concatenation or the gql tag merge pattern:

  // schema/note.js
  const noteTypeDefs = /* GraphQL */ `
    type Note { ... }
    extend type Query { notes: [Note!]! }
    extend type Mutation { createNote(text: String!): Note! }
  `;

  // schema/index.js
  const { mergeTypeDefs } = require('@graphql-tools/merge');
  const baseTypeDefs = /* GraphQL */ `
    type Query
    type Mutation
  `;
  const typeDefs = mergeTypeDefs([baseTypeDefs, noteTypeDefs, userTypeDefs]);

For this module the schema lives in a single string — no need to split until it exceeds 100 lines.

COEXISTING WITH REST ROUTES
graphql-yoga mounts at a path, so your existing REST routes continue to work alongside it:

  app.get('/health', (req, res) => res.json({ status: 'ok' }));
  app.use('/auth',   authRouter);     // existing JWT auth
  app.use('/graphql', yoga);           // new GraphQL endpoint

The same Express server now handles both REST and GraphQL.`,
      quiz: [
        {
          question: 'What two things does every GraphQL server require?',
          options: [
            'A database connection and a caching layer',
            'Type definitions (the schema in SDL) and resolvers (functions that implement each field)',
            'An authentication middleware and a rate limiter',
            'An OpenAPI specification and a code generator',
          ],
          answer: 1,
        },
        {
          question: 'You navigate to http://localhost:4000/graphql in a browser after starting a graphql-yoga server. What do you see?',
          options: [
            'A 404 error — GraphQL endpoints only respond to POST requests',
            'The raw JSON schema definition',
            'The GraphiQL playground, an in-browser IDE for exploring the schema and running queries',
            'A blank page — browsers cannot connect to GraphQL servers directly',
          ],
          answer: 2,
        },
        {
          question: 'What HTTP method does a GraphQL client use to send a query?',
          options: [
            'GET — queries are read operations and should be idempotent',
            'PUT — the query replaces the current state of the resource',
            'POST — all operations (queries, mutations, subscriptions) are sent as POST with a JSON body',
            'PATCH — GraphQL patches the in-memory schema on the server with each request',
          ],
          answer: 2,
        },
        {
          question: 'Your server already has REST routes under /api and /auth. You add graphql-yoga at /graphql. What happens to the existing routes?',
          options: [
            'They stop working — graphql-yoga takes over all routing once it is mounted',
            'They continue to work normally — graphql-yoga only intercepts requests to /graphql',
            'They work but only for GET requests — POST requests are intercepted by graphql-yoga',
            'They must be moved inside the GraphQL schema as custom directives',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 2,
        projectStepLabel: 'Set up a graphql-yoga server with the Notes schema',
        prompt: 'Create schema.js with the Notes type definitions (Note type with id, text, createdAt; Query with notes and note(id); Mutation with createNote and deleteNote) and stub resolvers that return hardcoded data. Mount the yoga server at /graphql in server.js and run a query in GraphiQL to confirm it works.',
        starterCode: `// schema.js
const { createYoga } = require('graphql-yoga');

const typeDefs = /* GraphQL */ \`
  type Note {
    id:        ID!
    text:      String!
    createdAt: String!
  }

  type Query {
    notes:         [Note!]!
    note(id: ID!): Note
  }

  type Mutation {
    createNote(text: String!): Note!
    deleteNote(id: ID!):       Boolean!
  }
\`;

const resolvers = {
  Query: {
    notes: () => [
      // return two hardcoded Note objects for now
    ],
    note: (_, { id }) => {
      // return a single hardcoded Note or null
    },
  },
  Mutation: {
    createNote: (_, { text }) => {
      // return a hardcoded new Note with the provided text
    },
    deleteNote: (_, { id }) => true,
  },
};

const yoga = createYoga({ typeDefs, resolvers });
module.exports = yoga;

// ─────────────────────────────────────
// server.js — add this after other routes:
// const yoga = require('./schema');
// app.use('/graphql', yoga);`,
        solution: `// schema.js
const { createYoga } = require('graphql-yoga');

const typeDefs = /* GraphQL */ \`
  type Note {
    id:        ID!
    text:      String!
    createdAt: String!
  }

  type Query {
    notes:         [Note!]!
    note(id: ID!): Note
  }

  type Mutation {
    createNote(text: String!): Note!
    deleteNote(id: ID!):       Boolean!
  }
\`;

const resolvers = {
  Query: {
    notes: () => [
      { id: '1', text: 'First note', createdAt: new Date().toISOString() },
      { id: '2', text: 'Second note', createdAt: new Date().toISOString() },
    ],
    note: (_, { id }) =>
      id === '1' ? { id: '1', text: 'First note', createdAt: new Date().toISOString() } : null,
  },
  Mutation: {
    createNote: (_, { text }) => ({
      id:        String(Date.now()),
      text,
      createdAt: new Date().toISOString(),
    }),
    deleteNote: () => true,
  },
};

const yoga = createYoga({ typeDefs, resolvers });
module.exports = yoga;

// ─────────────────────────────────────
// server.js
const yoga = require('./schema');
app.use('/graphql', yoga);`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 3 — QUERIES AND RESOLVERS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'gql-3',
      title: 'Lesson 3: Queries and Resolvers',
      content: `A resolver is a function that returns the value for a single field. GraphQL calls the resolver for every field in the query. If a resolver is missing for a field, GraphQL looks for a property with that name on the parent object — this is the default resolver behaviour that makes most object fields work without explicit resolvers.

RESOLVER SIGNATURE
Every resolver receives four arguments:

  function myResolver(parent, args, context, info) { }

  parent  — the resolved value of the parent field (for nested fields)
  args    — the arguments passed to this field in the query (e.g. { id: "42" })
  context — shared data for all resolvers in one request (database, user identity, Redis)
  info    — AST metadata about the query (rarely needed)

THE QUERY RESOLVERS
  const resolvers = {
    Query: {
      // No parent for top-level query fields — parent is the root value (usually undefined)
      notes: async (_, __, context) => {
        const { rows } = await context.pool.query(
          'SELECT id, text, created_at FROM notes ORDER BY created_at DESC'
        );
        return rows.map(r => ({ id: r.id, text: r.text, createdAt: r.created_at }));
      },

      note: async (_, { id }, context) => {
        const { rows } = await context.pool.query(
          'SELECT id, text, created_at FROM notes WHERE id = $1',
          [id]
        );
        return rows[0] ? { id: rows[0].id, text: rows[0].text, createdAt: rows[0].created_at } : null;
      },
    },
  };

THE CONTEXT OBJECT
The context is an object shared by all resolvers in one request. It is the right place to put the database pool, the authenticated user, and anything else resolvers need.

Create the context in the yoga configuration:

  const { createYoga } = require('graphql-yoga');
  const pool = require('./db');

  const yoga = createYoga({
    typeDefs,
    resolvers,
    context: () => ({ pool }),   // called once per request
  });

Now every resolver can access context.pool.

FIELD ALIASES AND NESTED QUERIES
The client can rename returned fields with aliases and request nested objects:

  query {
    myNotes: notes {
      noteId: id
      noteText: text
    }
  }

The response uses the alias names: { "myNotes": [{ "noteId": "1", "noteText": "..." }] }

DEFAULT RESOLVERS
GraphQL checks for an explicit resolver; if none is found it reads the property with the same name from the parent object. That means if your resolver returns a Note object with a text property, the text field resolver runs automatically without you writing it:

  Query.notes → returns [{ id: 1, text: 'hello', created_at: '...' }]
  Note.id     → default resolver reads .id   → 1
  Note.text   → default resolver reads .text → 'hello'
  Note.createdAt → default resolver reads .createdAt → undefined ← PROBLEM

The column in PostgreSQL is created_at but the schema field is createdAt. Either rename the column in the query (created_at AS "createdAt") or add an explicit resolver:

  Note: {
    createdAt: (parent) => parent.created_at,
  },

QUERY ARGUMENTS
Add arguments to schema fields with parentheses:

  type Query {
    notes(limit: Int, offset: Int): [Note!]!
  }

  Query: {
    notes: async (_, { limit = 20, offset = 0 }, context) => {
      const { rows } = await context.pool.query(
        'SELECT id, text, created_at FROM notes ORDER BY created_at DESC LIMIT $1 OFFSET $2',
        [limit, offset]
      );
      return rows.map(r => ({ ...r, createdAt: r.created_at }));
    },
  },

GRAPHQL ERRORS
When a resolver throws, GraphQL catches it, adds it to the errors array in the response, and returns null for that field (if nullable). The other fields in the query still resolve:

  {
    "data": { "notes": null },
    "errors": [{ "message": "Database unavailable" }]
  }

This partial success behaviour is one of GraphQL's most useful features — a failure in one field does not break the whole response.`,
      quiz: [
        {
          question: 'What are the four arguments a resolver function receives, in order?',
          options: [
            'req, res, next, info — matching Express middleware parameters',
            'schema, query, variables, context — the components of a GraphQL request',
            'parent, args, context, info — parent is the parent object, args are field arguments, context is shared request data, info is AST metadata',
            'type, field, operation, directives — the structural elements of the schema',
          ],
          answer: 2,
        },
        {
          question: 'Your schema has `createdAt: String!` but your PostgreSQL column is named `created_at`. What happens if you do not write an explicit resolver for createdAt?',
          options: [
            'GraphQL automatically converts snake_case to camelCase for database columns',
            'The default resolver looks for a property called "createdAt" on the parent object, finds nothing (the property is "created_at"), and returns undefined — the field resolves to null, breaking the non-null contract',
            'graphql-yoga maps "created_at" to "createdAt" using its built-in aliasing system',
            'The query fails validation because the schema field name does not match the database column name',
          ],
          answer: 1,
        },
        {
          question: 'What is the purpose of the context object?',
          options: [
            'It stores the parsed AST of the current query so resolvers can inspect it',
            'It is a per-request object shared by all resolvers — the right place to put the database pool, authenticated user, and other shared resources',
            'It caches the results of previous resolver calls to avoid redundant database queries',
            'It records which fields were requested so resolvers can skip unused ones',
          ],
          answer: 1,
        },
        {
          question: 'A resolver for the "notes" field throws a database error. What does GraphQL return?',
          options: [
            'A 500 HTTP response with no data',
            '{ "data": null, "errors": [...] } — the whole response fails because notes is a top-level field',
            '{ "data": { "notes": null }, "errors": [{ "message": "..." }] } — GraphQL catches the error, sets the field to null, and continues resolving other fields',
            'The error is silently swallowed and "notes" resolves to an empty array',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 3,
        projectStepLabel: 'Connect the notes resolvers to PostgreSQL',
        prompt: 'Replace the stub resolvers with real database queries. Update the yoga context to include the PostgreSQL pool. Write the notes resolver (SELECT all notes ordered by created_at DESC) and the note(id) resolver (SELECT by id). Add a Note.createdAt field resolver that maps created_at to camelCase. Test both queries in GraphiQL.',
        starterCode: `// schema.js — connect resolvers to PostgreSQL
const { createYoga } = require('graphql-yoga');
const pool = require('./db');

const typeDefs = /* GraphQL */ \`
  type Note {
    id:        ID!
    text:      String!
    createdAt: String!
  }
  type Query {
    notes:         [Note!]!
    note(id: ID!): Note
  }
  type Mutation {
    createNote(text: String!): Note!
    deleteNote(id: ID!):       Boolean!
  }
\`;

const resolvers = {
  Query: {
    notes: async (_, __, context) => {
      // SELECT id, text, created_at FROM notes ORDER BY created_at DESC
      // return the rows array
    },
    note: async (_, { id }, context) => {
      // SELECT by id, return first row or null
    },
  },
  Note: {
    createdAt: (parent) => { /* map parent.created_at */ },
  },
  Mutation: {
    createNote: (_, { text }) => ({ id: '0', text, createdAt: new Date().toISOString() }),
    deleteNote: () => true,
  },
};

const yoga = createYoga({
  typeDefs,
  resolvers,
  context: () => ({ /* add pool here */ }),
});

module.exports = yoga;`,
        solution: `// schema.js — connected to PostgreSQL
const { createYoga } = require('graphql-yoga');
const pool = require('./db');

const typeDefs = /* GraphQL */ \`
  type Note {
    id:        ID!
    text:      String!
    createdAt: String!
  }
  type Query {
    notes:         [Note!]!
    note(id: ID!): Note
  }
  type Mutation {
    createNote(text: String!): Note!
    deleteNote(id: ID!):       Boolean!
  }
\`;

const resolvers = {
  Query: {
    notes: async (_, __, { pool }) => {
      const { rows } = await pool.query(
        'SELECT id, text, created_at FROM notes ORDER BY created_at DESC'
      );
      return rows;
    },
    note: async (_, { id }, { pool }) => {
      const { rows } = await pool.query(
        'SELECT id, text, created_at FROM notes WHERE id = $1',
        [id]
      );
      return rows[0] || null;
    },
  },
  Note: {
    createdAt: (parent) => parent.created_at,
  },
  Mutation: {
    createNote: (_, { text }) => ({ id: '0', text, createdAt: new Date().toISOString() }),
    deleteNote: () => true,
  },
};

const yoga = createYoga({
  typeDefs,
  resolvers,
  context: () => ({ pool }),
});

module.exports = yoga;`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 4 — MUTATIONS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'gql-4',
      title: 'Lesson 4: Mutations',
      content: `Mutations are GraphQL's write operations. They follow the same resolver pattern as queries — they are just listed under the Mutation type rather than Query. By convention, mutations have side effects (database writes); queries should be side-effect-free.

DEFINING MUTATIONS IN THE SCHEMA
  type Mutation {
    createNote(text: String!):      Note!
    updateNote(id: ID!, text: String!): Note!
    deleteNote(id: ID!):            Boolean!
  }

INPUT TYPES
When a mutation takes many arguments, use an input type to group them:

  input CreateNoteInput {
    text:  String!
    tags:  [String!]
  }

  type Mutation {
    createNote(input: CreateNoteInput!): Note!
  }

Client query:
  mutation {
    createNote(input: { text: "new note", tags: ["work"] }) {
      id
      text
    }
  }

Input types are like object types but only allowed as arguments — they cannot be queried as return types. Using them keeps mutation signatures clean and makes it easy to add optional fields later without breaking existing clients.

MUTATION RESOLVERS
  Mutation: {
    createNote: async (_, { text }, { pool, currentUser }) => {
      if (!currentUser) throw new Error('Not authenticated');

      const { rows } = await pool.query(
        'INSERT INTO notes (owner_id, text) VALUES ($1, $2) RETURNING id, text, created_at',
        [currentUser.id, text]
      );
      return rows[0];
    },

    updateNote: async (_, { id, text }, { pool, currentUser }) => {
      if (!currentUser) throw new Error('Not authenticated');

      const { rows } = await pool.query(
        'UPDATE notes SET text = $1, updated_at = NOW() WHERE id = $2 AND owner_id = $3 RETURNING id, text, created_at',
        [text, id, currentUser.id]
      );
      if (!rows[0]) throw new Error('Note not found or not yours');
      return rows[0];
    },

    deleteNote: async (_, { id }, { pool, currentUser }) => {
      if (!currentUser) throw new Error('Not authenticated');

      const { rowCount } = await pool.query(
        'DELETE FROM notes WHERE id = $1 AND owner_id = $2',
        [id, currentUser.id]
      );
      if (!rowCount) throw new Error('Note not found or not yours');
      return true;
    },
  },

WHAT MUTATIONS RETURN
A mutation can return anything the schema allows. Good practice:
  - Create mutations return the new object (so the client can get the generated ID and timestamps)
  - Update mutations return the updated object (so the client can see what changed)
  - Delete mutations return Boolean! (success) or the deleted object's ID

RUNNING MUTATIONS IN GRAPHIQL
  mutation {
    createNote(text: "my new note") {
      id
      text
      createdAt
    }
  }

The selection set after the mutation name specifies which fields to return from the created object.

MUTATION VARIABLES
Hard-coding values in the mutation string is fine for testing but bad practice in applications. Use variables:

  # In GraphiQL — query panel:
  mutation CreateNote($text: String!) {
    createNote(text: $text) {
      id
      text
    }
  }

  # In GraphiQL — variables panel:
  { "text": "note from variable" }

In application code:
  const response = await fetch('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
    body: JSON.stringify({
      query: \`mutation CreateNote($text: String!) {
        createNote(text: $text) { id text }
      }\`,
      variables: { text: noteText },
    }),
  });

MUTATION ORDERING
Unlike queries (which GraphQL may execute in parallel), multiple mutations in one request execute serially, in document order. This guarantees predictable state when combining mutations:

  mutation {
    first:  createNote(text: "first")  { id }
    second: createNote(text: "second") { id }
  }

first resolves completely before second starts.`,
      quiz: [
        {
          question: 'What is a GraphQL input type?',
          options: [
            'A type alias for String that validates its value is not empty',
            'A type that can only be used as an argument — it groups multiple mutation arguments under one named parameter, keeping mutation signatures clean',
            'A type that the GraphQL runtime generates automatically from mutation resolver function signatures',
            'A type for form fields — it maps directly to HTML input elements',
          ],
          answer: 1,
        },
        {
          question: 'You have two mutations in a single request. How does GraphQL execute them?',
          options: [
            'In parallel, like independent query fields — mutations share the same execution model as queries',
            'Serially, in document order — mutation A resolves completely before mutation B starts',
            'The order is non-deterministic — GraphQL resolves whichever mutation responds to the database faster',
            'Only one mutation per request is allowed — multiple mutations require separate requests',
          ],
          answer: 1,
        },
        {
          question: 'What should a createNote mutation return?',
          options: [
            'Boolean! to indicate success or failure',
            'Nothing — mutations are write-only and clients refetch data with a separate query',
            'The newly created Note object so the client gets the generated ID and timestamps without a second request',
            'An ID! of the created note — returning the full object is wasteful',
          ],
          answer: 2,
        },
        {
          question: 'Why should application code use mutation variables rather than string interpolation?',
          options: [
            'Variables make the query string shorter, reducing network payload size',
            'Variables are type-checked by GraphQL against the schema; inline values are not validated before execution',
            'Variables allow the client to cache the parsed query and reuse it with different data, improving performance',
            'String interpolation in GraphQL queries is a syntax error',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 4,
        projectStepLabel: 'Implement createNote and deleteNote resolvers',
        prompt: 'Replace the stub createNote and deleteNote resolvers with real database writes. createNote should INSERT into the notes table (using context.currentUser.id as owner_id — throw "Not authenticated" if currentUser is null) and return the new row. deleteNote should DELETE WHERE id AND owner_id, throw "Not found" if rowCount is 0, and return true on success. Test both mutations in GraphiQL.',
        starterCode: `// schema.js — Mutation resolvers
Mutation: {
  createNote: async (_, { text }, { pool, currentUser }) => {
    // 1. Throw if currentUser is null: throw new Error('Not authenticated')
    // 2. INSERT INTO notes (owner_id, text) VALUES ($1, $2) RETURNING id, text, created_at
    // 3. Return the first row
  },

  deleteNote: async (_, { id }, { pool, currentUser }) => {
    // 1. Throw if not authenticated
    // 2. DELETE FROM notes WHERE id = $1 AND owner_id = $2
    // 3. If rowCount is 0, throw new Error('Note not found or not yours')
    // 4. Return true
  },
},`,
        solution: `// schema.js — Mutation resolvers
Mutation: {
  createNote: async (_, { text }, { pool, currentUser }) => {
    if (!currentUser) throw new Error('Not authenticated');
    const { rows } = await pool.query(
      'INSERT INTO notes (owner_id, text) VALUES ($1, $2) RETURNING id, text, created_at',
      [currentUser.id, text]
    );
    return rows[0];
  },

  deleteNote: async (_, { id }, { pool, currentUser }) => {
    if (!currentUser) throw new Error('Not authenticated');
    const { rowCount } = await pool.query(
      'DELETE FROM notes WHERE id = $1 AND owner_id = $2',
      [id, currentUser.id]
    );
    if (!rowCount) throw new Error('Note not found or not yours');
    return true;
  },
},`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 5 — AUTHENTICATION WITH CONTEXT
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'gql-5',
      title: 'Lesson 5: Authentication with Context',
      content: `In a REST API you authenticate in middleware. In GraphQL you authenticate in the context function and check in each resolver. This keeps authentication logic in one place while allowing fine-grained per-resolver decisions.

HOW GRAPHQL AUTHENTICATION WORKS
  1. The client sends the JWT in the Authorization header with every request
  2. The context function runs once per request, reads the token, and verifies it
  3. If the token is valid, context.currentUser is set to the decoded user object
  4. Each resolver checks context.currentUser when it needs to enforce authentication
  5. If the check fails, the resolver throws — GraphQL returns the error in the errors array

READING THE TOKEN IN THE CONTEXT FUNCTION
graphql-yoga passes the raw Request object to the context function as the first argument:

  const yoga = createYoga({
    typeDefs,
    resolvers,
    context: async ({ request }) => {
      const pool = require('./db');
      let currentUser = null;

      const authHeader = request.headers.get('authorization');
      if (authHeader?.startsWith('Bearer ')) {
        const token = authHeader.slice(7);
        try {
          const payload = jwt.verify(token, process.env.JWT_SECRET);
          currentUser = { id: payload.sub, email: payload.email };
        } catch {
          // invalid or expired token — currentUser stays null
        }
      }

      return { pool, currentUser };
    },
  });

The context function does not throw on an invalid token — it simply sets currentUser to null. Resolvers that require authentication check the value themselves. Public resolvers (like a "hello" query) ignore it.

PROTECTING RESOLVERS
  Query: {
    // Public — no currentUser check
    publicNotes: async (_, __, { pool }) => { ... },

    // Protected — must be authenticated
    myNotes: async (_, __, { pool, currentUser }) => {
      if (!currentUser) throw new Error('Not authenticated');
      const { rows } = await pool.query(
        'SELECT id, text, created_at FROM notes WHERE owner_id = $1',
        [currentUser.id]
      );
      return rows;
    },
  },

GRAPHQL ERRORS
When a resolver throws, graphql-yoga catches it and adds it to the errors array. By default it includes the full error message. In production, mask internal errors to avoid leaking stack traces:

  import { GraphQLError } from 'graphql';

  // Public, safe error — message is sent to the client
  throw new GraphQLError('Not authenticated', { extensions: { code: 'UNAUTHENTICATED' } });

  // Internal error — mask it in production
  try {
    // database work
  } catch (err) {
    console.error(err);
    throw new GraphQLError('Internal server error');
  }

Using GraphQLError with an extensions.code allows clients to handle different error types programmatically.

SENDING THE TOKEN FROM THE BROWSER CLIENT
  const token = localStorage.getItem('accessToken');

  const response = await fetch('/graphql', {
    method: 'POST',
    headers: {
      'Content-Type':  'application/json',
      'Authorization': 'Bearer ' + token,
    },
    body: JSON.stringify({ query: '{ myNotes { id text } }' }),
  });

Sending the token from GraphiQL:
  In the Headers tab at the bottom of GraphiQL, add:
  { "Authorization": "Bearer your-jwt-here" }

ADDING ME QUERY
A common pattern is a me query that returns the currently authenticated user:

  type User {
    id:    ID!
    email: String!
    notes: [Note!]!
  }

  extend type Query {
    me: User
  }

  Query: {
    me: (_, __, { currentUser }) => {
      return currentUser || null;   // null if not authenticated
    },
  },

The me query returning null is an intentional design — clients can check if me is null to determine whether the user is logged in.`,
      quiz: [
        {
          question: 'The context function receives an invalid JWT and sets currentUser to null instead of throwing. Why is this the correct behaviour?',
          options: [
            'graphql-yoga swallows thrown errors in the context function so throwing has no effect',
            'Throwing in context rejects the entire request including public queries — setting null lets public resolvers work while protected resolvers can still reject unauthenticated users individually',
            'An invalid token might be for a different namespace; setting null allows fallback authentication methods to run',
            'HTTP 401 responses are not valid in GraphQL — all errors must come through the errors array',
          ],
          answer: 1,
        },
        {
          question: 'How does a resolver signal that authentication is required?',
          options: [
            'It returns HTTP 401 by calling res.status(401).json() inside the resolver',
            'It calls next(new Error("Unauthorized")) like Express middleware',
            'It throws an error (such as new GraphQLError("Not authenticated")) — GraphQL catches it and adds it to the errors array',
            'It returns null — the client checks for null to detect unauthorized access',
          ],
          answer: 2,
        },
        {
          question: 'What is the extensions.code field on a GraphQLError used for?',
          options: [
            'It maps the GraphQL error to an HTTP status code for clients that parse the HTTP response',
            'It provides a machine-readable error code (like "UNAUTHENTICATED") that clients can handle programmatically without parsing the error message string',
            'It stores the line and column number where the error occurred in the query document',
            'It is a numeric code required by the GraphQL spec — text messages are stored elsewhere',
          ],
          answer: 1,
        },
        {
          question: 'You add `me: User` to the Query type. The me resolver returns currentUser when authenticated and null when not. The return type is `me: User` (nullable). Why is nullable correct here?',
          options: [
            'User types must always be nullable in GraphQL — non-null object types are not supported',
            'Returning null for an unauthenticated user is intentional — the client checks if me is null to determine login state without requiring an explicit isAuthenticated query',
            'Non-null `me: User!` would cause the whole query to fail if the user is not logged in — nullable allows the error to be isolated',
            'Both answers B and C are correct',
          ],
          answer: 3,
        },
      ],
      exercise: {
        projectStep: 5,
        projectStepLabel: 'Add JWT authentication to the GraphQL context',
        prompt: 'Update the yoga context function to read the Authorization header, verify the JWT with jwt.verify, and set context.currentUser to { id: payload.sub, email: payload.email } on success or null on failure. Add a me query to the schema that returns User (nullable) with id and email fields. Test: run { me { id email } } in GraphiQL with and without the Authorization header.',
        starterCode: `// schema.js — add authentication context
const jwt = require('jsonwebtoken');

const typeDefs = /* GraphQL */ \`
  type User {
    id:    ID!
    email: String!
  }
  type Note {
    id:        ID!
    text:      String!
    createdAt: String!
  }
  type Query {
    me:            User        # nullable — null when not authenticated
    notes:         [Note!]!
    note(id: ID!): Note
  }
  type Mutation {
    createNote(text: String!): Note!
    deleteNote(id: ID!):       Boolean!
  }
\`;

const resolvers = {
  Query: {
    me: (_, __, { currentUser }) => currentUser || null,
    notes: async (_, __, { pool, currentUser }) => {
      // Add auth check: throw if no currentUser
      // SELECT notes WHERE owner_id = currentUser.id
    },
    // ... existing note resolver
  },
  // ... existing resolvers
};

const yoga = createYoga({
  typeDefs,
  resolvers,
  context: async ({ request }) => {
    const pool = require('./db');
    let currentUser = null;

    // 1. Read Authorization header
    // 2. If it starts with 'Bearer ', extract the token
    // 3. Try jwt.verify with process.env.JWT_SECRET
    // 4. Set currentUser = { id: payload.sub, email: payload.email }
    // 5. Catch errors silently — leave currentUser as null

    return { pool, currentUser };
  },
});

module.exports = yoga;`,
        solution: `// schema.js — with authentication context
const jwt = require('jsonwebtoken');
const pool = require('./db');

const typeDefs = /* GraphQL */ \`
  type User {
    id:    ID!
    email: String!
  }
  type Note {
    id:        ID!
    text:      String!
    createdAt: String!
  }
  type Query {
    me:            User
    notes:         [Note!]!
    note(id: ID!): Note
  }
  type Mutation {
    createNote(text: String!): Note!
    deleteNote(id: ID!):       Boolean!
  }
\`;

const resolvers = {
  Query: {
    me: (_, __, { currentUser }) => currentUser || null,
    notes: async (_, __, { pool, currentUser }) => {
      if (!currentUser) throw new Error('Not authenticated');
      const { rows } = await pool.query(
        'SELECT id, text, created_at FROM notes WHERE owner_id = $1 ORDER BY created_at DESC',
        [currentUser.id]
      );
      return rows;
    },
    note: async (_, { id }, { pool, currentUser }) => {
      if (!currentUser) throw new Error('Not authenticated');
      const { rows } = await pool.query(
        'SELECT id, text, created_at FROM notes WHERE id = $1 AND owner_id = $2',
        [id, currentUser.id]
      );
      return rows[0] || null;
    },
  },
  Note: {
    createdAt: (parent) => parent.created_at,
  },
  Mutation: {
    createNote: async (_, { text }, { pool, currentUser }) => {
      if (!currentUser) throw new Error('Not authenticated');
      const { rows } = await pool.query(
        'INSERT INTO notes (owner_id, text) VALUES ($1, $2) RETURNING id, text, created_at',
        [currentUser.id, text]
      );
      return rows[0];
    },
    deleteNote: async (_, { id }, { pool, currentUser }) => {
      if (!currentUser) throw new Error('Not authenticated');
      const { rowCount } = await pool.query(
        'DELETE FROM notes WHERE id = $1 AND owner_id = $2',
        [id, currentUser.id]
      );
      if (!rowCount) throw new Error('Note not found or not yours');
      return true;
    },
  },
};

const yoga = createYoga({
  typeDefs,
  resolvers,
  context: async ({ request }) => {
    let currentUser = null;
    const authHeader = request.headers.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      try {
        const payload = jwt.verify(authHeader.slice(7), process.env.JWT_SECRET);
        currentUser = { id: payload.sub, email: payload.email };
      } catch { /* expired or invalid — stay null */ }
    }
    return { pool, currentUser };
  },
});

module.exports = yoga;`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 6 — RELATIONSHIPS AND THE N+1 PROBLEM
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'gql-6',
      title: 'Lesson 6: Relationships and the N+1 Problem',
      content: `One of GraphQL's most powerful features is traversing relationships between types. One of its most dangerous pitfalls is doing it naively.

MODELLING RELATIONSHIPS IN THE SCHEMA
Add an owner field to Note and a notes field to User:

  type Note {
    id:        ID!
    text:      String!
    createdAt: String!
    owner:     User!
  }

  type User {
    id:    ID!
    email: String!
    notes: [Note!]!
  }

Now a client can query:
  query {
    notes {
      id
      text
      owner {
        email
      }
    }
  }

OBJECT TYPE RESOLVERS
To fulfil the owner field on Note, write a resolver on the Note type:

  Note: {
    createdAt: (parent) => parent.created_at,
    owner: async (parent, _, { pool }) => {
      const { rows } = await pool.query(
        'SELECT id, email FROM users WHERE id = $1',
        [parent.owner_id]
      );
      return rows[0];
    },
  },

This works. But there is a hidden problem.

THE N+1 PROBLEM
If the notes query returns 100 notes, and each note triggers its own owner query:
  - 1 query to fetch all notes
  - 100 queries to fetch each note's owner

That is N+1 queries — one for the initial list and one per item. For 1000 notes that is 1001 queries. The database connection pool will queue requests and response time climbs fast.

DIAGNOSING N+1
Add a counter to the owner resolver to make it visible:

  let ownerLookups = 0;
  Note: {
    owner: async (parent, _, { pool }) => {
      ownerLookups++;
      console.log('owner lookup #' + ownerLookups, 'for note', parent.id);
      // ... query
    },
  },

Watch the server logs as you run the notes query — you will see one log line per note.

THE SOLUTION — DATALOADER
DataLoader is a utility that batches multiple individual lookups into a single query. Instead of running one database query per note, DataLoader accumulates all requested user IDs within a single event loop tick, then runs one query for all of them.

  npm install dataloader

  // dataLoaders.js
  const DataLoader = require('dataloader');

  function createUserLoader(pool) {
    return new DataLoader(async (userIds) => {
      const { rows } = await pool.query(
        'SELECT id, email FROM users WHERE id = ANY($1)',
        [userIds]
      );
      // DataLoader requires the results to be returned in the same order as the keys
      return userIds.map(id => rows.find(r => String(r.id) === String(id)) || null);
    });
  }

  module.exports = { createUserLoader };

WIRING DATALOADER INTO CONTEXT
Create a fresh DataLoader per request (never share across requests — DataLoader caches within a request lifecycle):

  context: async ({ request }) => {
    // ... auth code ...
    const userLoader = createUserLoader(pool);
    return { pool, currentUser, userLoader };
  },

UPDATE THE OWNER RESOLVER
  Note: {
    createdAt: (parent) => parent.created_at,
    owner: (parent, _, { userLoader }) => userLoader.load(String(parent.owner_id)),
  },

userLoader.load(id) returns a Promise. GraphQL awaits it. DataLoader batches all load() calls that happen within the same tick, runs one SELECT … WHERE id = ANY($1) query, and resolves every Promise at once.

What was 101 queries for 100 notes is now 2: one for the notes, one for all unique users.

DATALOADER CACHING
DataLoader also caches within a request. If two notes share the same owner, the user is only fetched once per request even if loaded twice:

  userLoader.load('42');   // schedules a fetch
  userLoader.load('42');   // returns the same in-flight promise — no second query

The cache is cleared at the end of the request (because a new DataLoader is created for each request).`,
      quiz: [
        {
          question: 'You query a list of 50 notes and each note\'s owner field triggers a separate database query. How many total database queries run?',
          options: [
            '1 — GraphQL batches all field resolvers into a single query automatically',
            '2 — one for the note list and one for all unique owners',
            '51 — one for the list and one per note, regardless of how many notes share an owner',
            '50 — one per note, the initial list query is cached by the resolver',
          ],
          answer: 2,
        },
        {
          question: 'What does DataLoader do when you call userLoader.load("42") five times in the same event loop tick?',
          options: [
            'It runs five separate queries and deduplicates the results before returning',
            'It runs the first load immediately and queues the remaining four for the next tick',
            'It batches all five calls into one query and returns the same cached result for each — only one database query runs',
            'It throws after the third call — DataLoader has a default batch size of 2',
          ],
          answer: 2,
        },
        {
          question: 'Why must you create a new DataLoader instance for each request rather than reusing one across requests?',
          options: [
            'DataLoader instances are not thread-safe and would corrupt data if shared',
            'DataLoader caches within its lifetime — a shared instance would serve stale cached data to later requests after the underlying data changes',
            'graphql-yoga creates a new context for each request and DataLoader cannot be passed through contexts',
            'DataLoader\'s batch function is called once and cannot be reused after the first batch executes',
          ],
          answer: 1,
        },
        {
          question: 'DataLoader\'s batch function receives an array of keys and must return an array of values. What constraint does it impose on the returned array?',
          options: [
            'The returned array must be sorted alphabetically by key',
            'The returned array must be in the same order as the input keys array — DataLoader maps index-by-index',
            'The returned array must not contain nulls — missing items must throw',
            'The returned array must have fewer items than the input keys to avoid over-fetching',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 6,
        projectStepLabel: 'Add owner relationship and fix N+1 with DataLoader',
        prompt: 'Add an owner field to the Note type. Write a Note.owner resolver that uses a DataLoader (not a direct pool.query) to fetch users by ID. Create dataLoaders.js that exports createUserLoader(pool). Wire the loader into the context function. Query { notes { text owner { email } } } and confirm the server logs show only 2 database queries for any number of notes.',
        starterCode: `// dataLoaders.js
const DataLoader = require('dataloader');

function createUserLoader(pool) {
  return new DataLoader(async (userIds) => {
    // 1. Query: SELECT id, email FROM users WHERE id = ANY($1) with [userIds]
    // 2. Map userIds to rows — preserve order, return null for missing ids
    // DataLoader requires: result[i] corresponds to userIds[i]
  });
}

module.exports = { createUserLoader };

// ─────────────────────────────────────
// schema.js — add to typeDefs:
// type Note { ..., owner: User! }

// Add to Note resolvers:
// Note: {
//   createdAt: (parent) => parent.created_at,
//   owner: (parent, _, { userLoader }) => userLoader.load(String(parent.owner_id)),
// }

// Add to context function:
// const { createUserLoader } = require('./dataLoaders');
// const userLoader = createUserLoader(pool);
// return { pool, currentUser, userLoader };`,
        solution: `// dataLoaders.js
const DataLoader = require('dataloader');

function createUserLoader(pool) {
  return new DataLoader(async (userIds) => {
    const { rows } = await pool.query(
      'SELECT id, email FROM users WHERE id = ANY($1)',
      [userIds]
    );
    return userIds.map(id => rows.find(r => String(r.id) === String(id)) || null);
  });
}

module.exports = { createUserLoader };

// ─────────────────────────────────────
// schema.js — updated Note type and resolvers
// typeDefs: add owner: User! to Note

// Note resolver:
Note: {
  createdAt: (parent) => parent.created_at,
  owner:     (parent, _, { userLoader }) => userLoader.load(String(parent.owner_id)),
},

// context function addition:
const { createUserLoader } = require('./dataLoaders');
// inside context: async ({ request }) => {
//   ...
//   const userLoader = createUserLoader(pool);
//   return { pool, currentUser, userLoader };
// }`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 7 — SUBSCRIPTIONS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'gql-7',
      title: 'Lesson 7: Subscriptions',
      content: `GraphQL subscriptions push data from server to client in real time. The client sends a subscription document and the server delivers events over a persistent connection — implemented as a WebSocket by graphql-yoga.

DEFINING SUBSCRIPTIONS IN THE SCHEMA
  type Subscription {
    noteCreated: Note!
    noteDeleted: NoteDeletedPayload!
  }

  type NoteDeletedPayload {
    id: ID!
  }

SUBSCRIPTION RESOLVERS
Subscription resolvers have a different structure from query and mutation resolvers. They use an async generator function (a function that yields values over time) wrapped with the subscribe property:

  const { createPubSub } = require('graphql-yoga');

  const pubsub = createPubSub();   // graphql-yoga's built-in pub/sub

  const resolvers = {
    Subscription: {
      noteCreated: {
        subscribe: () => pubsub.subscribe('NOTE_CREATED'),
        resolve:   (payload) => payload,
      },
      noteDeleted: {
        subscribe: () => pubsub.subscribe('NOTE_DELETED'),
        resolve:   (payload) => payload,
      },
    },
  };

PUBLISHING EVENTS
Call pubsub.publish() whenever a note is created or deleted. In the createNote mutation resolver:

  Mutation: {
    createNote: async (_, { text }, { pool, currentUser, pubsub }) => {
      if (!currentUser) throw new Error('Not authenticated');
      const { rows } = await pool.query(
        'INSERT INTO notes (owner_id, text) VALUES ($1, $2) RETURNING id, text, created_at, owner_id',
        [currentUser.id, text]
      );
      pubsub.publish('NOTE_CREATED', rows[0]);   // fire the event
      return rows[0];
    },
  },

Add pubsub to the context so resolvers can access it:
  context: async ({ request }) => {
    // ... auth ...
    return { pool, currentUser, userLoader, pubsub };
  },

SUBSCRIBING IN GRAPHIQL
Open a second GraphiQL panel (or a second browser tab) and run:

  subscription {
    noteCreated {
      id
      text
      owner {
        email
      }
    }
  }

The panel shows "Waiting for subscription events…". In another tab, run the createNote mutation. The subscription panel receives the event within milliseconds.

FILTERING SUBSCRIPTIONS
The subscribe function receives (parent, args, context) — you can filter which events a subscriber receives:

  Subscription: {
    noteCreated: {
      subscribe: (_, __, { currentUser }) => {
        if (!currentUser) throw new Error('Not authenticated');
        // Only deliver notes belonging to this user
        return pipe(
          pubsub.subscribe('NOTE_CREATED'),
          filter((note) => String(note.owner_id) === String(currentUser.id))
        );
      },
      resolve: (payload) => payload,
    },
  },

graphql-yoga exports pipe and filter utilities for this pattern.

GRAPHQL-YOGA'S BUILT-IN PUBSUB VS REDIS PUBSUB
createPubSub() from graphql-yoga is in-memory. It works for single-process deployments. For multi-process (PM2 cluster), use a Redis-backed PubSub so events published on one process reach subscribers on another. The Redis pub/sub covered in the Redis module is what powers this.

A Redis-backed PubSub library for graphql-yoga:
  npm install @graphql-yoga/redis-pubsub

  const { createRedisPubSub } = require('@graphql-yoga/redis-pubsub');
  const pubsub = createRedisPubSub({ publisher: redis, subscriber: redis.duplicate() });

The rest of the subscription code is identical — the in-memory pubsub and Redis pubsub have the same API.

SUBSCRIPTION LIFECYCLE
  1. Client opens a WebSocket connection to /graphql
  2. Client sends the subscription document
  3. Server calls subscribe() — returns an async iterable (a stream of events)
  4. Server sends each yielded value to the client via WebSocket
  5. Client calls socket.close() or sends a stop message to unsubscribe
  6. Server cleans up the async iterable`,
      quiz: [
        {
          question: 'What is the difference between a subscription resolver and a query resolver in terms of structure?',
          options: [
            'Subscription resolvers are defined on the client, not the server',
            'Subscription resolvers have a subscribe property (returning an async iterable/event stream) and an optional resolve property; query resolvers are plain async functions that return a value',
            'Subscription resolvers must be synchronous because they run on the WebSocket thread',
            'Subscription resolvers use a different context object that does not include the database pool',
          ],
          answer: 1,
        },
        {
          question: 'You call pubsub.publish("NOTE_CREATED", note) inside the createNote mutation. What happens?',
          options: [
            'The note is stored in a queue and delivered to new subscribers when they connect',
            'All clients currently subscribed to the noteCreated subscription receive the note immediately over their WebSocket connection',
            'The event is logged to the console — no clients receive it until they explicitly poll',
            'The event is stored in Redis and replayed if any subscribers disconnect and reconnect',
          ],
          answer: 1,
        },
        {
          question: 'The in-memory createPubSub() works for one process. Why does it fail in a multi-process deployment?',
          options: [
            'createPubSub() uses shared memory that is not accessible across process boundaries',
            'Published events only reach subscribers in the same process — a subscriber on Process 2 never receives events published on Process 1',
            'createPubSub() has a maximum of 100 concurrent subscribers regardless of process count',
            'Multi-process deployments require gRPC which createPubSub() does not support',
          ],
          answer: 1,
        },
        {
          question: 'A client subscribes to noteCreated but should only receive notes belonging to them, not other users\' notes. How is this enforced?',
          options: [
            'The client sends its user ID in the subscription document and the server uses it to filter',
            'The subscribe function receives context (which includes currentUser) and can filter the event stream — only yield events where note.owner_id matches currentUser.id',
            'The schema enforces this automatically — subscriptions are scoped to the authenticated user by graphql-yoga',
            'Each user gets a unique subscription channel named after their ID, so only their events are published to their channel',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 7,
        projectStepLabel: 'Add a noteCreated subscription',
        prompt: 'Add a Subscription type to the schema with a noteCreated field that returns Note!. Create a pubsub instance with createPubSub() and add it to the context. Update the createNote mutation to publish to "NOTE_CREATED". Write the noteCreated subscription resolver with subscribe and resolve. Test: open a subscription in GraphiQL, then run the createNote mutation in a second tab and confirm the subscription receives the event.',
        starterCode: `// schema.js — add subscriptions
const { createYoga, createPubSub } = require('graphql-yoga');

const pubsub = createPubSub();

const typeDefs = /* GraphQL */ \`
  type Note {
    id:        ID!
    text:      String!
    createdAt: String!
  }
  type Query {
    notes:         [Note!]!
    note(id: ID!): Note
    me:            User
  }
  type Mutation {
    createNote(text: String!): Note!
    deleteNote(id: ID!):       Boolean!
  }
  # Add Subscription type with noteCreated: Note!
\`;

const resolvers = {
  // ... existing Query and Mutation resolvers ...

  Subscription: {
    noteCreated: {
      // subscribe: return pubsub.subscribe('NOTE_CREATED')
      // resolve: (payload) => payload
    },
  },

  // Update createNote to call pubsub.publish('NOTE_CREATED', rows[0])
};

const yoga = createYoga({
  typeDefs,
  resolvers,
  context: async ({ request }) => {
    // ... auth ...
    return { pool, currentUser, userLoader, pubsub };
  },
});`,
        solution: `// schema.js — with subscription
const { createYoga, createPubSub } = require('graphql-yoga');
const pool = require('./db');
const jwt  = require('jsonwebtoken');
const { createUserLoader } = require('./dataLoaders');

const pubsub = createPubSub();

const typeDefs = /* GraphQL */ \`
  type User  { id: ID!  email: String! }
  type Note  { id: ID!  text: String!  createdAt: String!  owner: User! }
  type NoteDeletedPayload { id: ID! }
  type Query    { me: User  notes: [Note!]!  note(id: ID!): Note }
  type Mutation { createNote(text: String!): Note!  deleteNote(id: ID!): Boolean! }
  type Subscription { noteCreated: Note! }
\`;

const resolvers = {
  Query: {
    me:    (_, __, { currentUser }) => currentUser || null,
    notes: async (_, __, { pool, currentUser }) => {
      if (!currentUser) throw new Error('Not authenticated');
      const { rows } = await pool.query(
        'SELECT id, text, created_at, owner_id FROM notes WHERE owner_id = $1 ORDER BY created_at DESC',
        [currentUser.id]
      );
      return rows;
    },
    note: async (_, { id }, { pool, currentUser }) => {
      if (!currentUser) throw new Error('Not authenticated');
      const { rows } = await pool.query(
        'SELECT id, text, created_at, owner_id FROM notes WHERE id = $1 AND owner_id = $2',
        [id, currentUser.id]
      );
      return rows[0] || null;
    },
  },
  Note: {
    createdAt: (p) => p.created_at,
    owner:     (p, _, { userLoader }) => userLoader.load(String(p.owner_id)),
  },
  Mutation: {
    createNote: async (_, { text }, { pool, currentUser, pubsub }) => {
      if (!currentUser) throw new Error('Not authenticated');
      const { rows } = await pool.query(
        'INSERT INTO notes (owner_id, text) VALUES ($1, $2) RETURNING id, text, created_at, owner_id',
        [currentUser.id, text]
      );
      pubsub.publish('NOTE_CREATED', rows[0]);
      return rows[0];
    },
    deleteNote: async (_, { id }, { pool, currentUser }) => {
      if (!currentUser) throw new Error('Not authenticated');
      const { rowCount } = await pool.query(
        'DELETE FROM notes WHERE id = $1 AND owner_id = $2',
        [id, currentUser.id]
      );
      if (!rowCount) throw new Error('Note not found or not yours');
      return true;
    },
  },
  Subscription: {
    noteCreated: {
      subscribe: () => pubsub.subscribe('NOTE_CREATED'),
      resolve:   (payload) => payload,
    },
  },
};

const yoga = createYoga({
  typeDefs,
  resolvers,
  context: async ({ request }) => {
    let currentUser = null;
    const auth = request.headers.get('authorization');
    if (auth?.startsWith('Bearer ')) {
      try {
        const p = jwt.verify(auth.slice(7), process.env.JWT_SECRET);
        currentUser = { id: p.sub, email: p.email };
      } catch {}
    }
    return { pool, currentUser, userLoader: createUserLoader(pool), pubsub };
  },
});

module.exports = yoga;`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 8 — PRODUCTION CONCERNS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'gql-8',
      title: 'Lesson 8: Production Concerns',
      content: `A development GraphQL server exposes introspection and detailed errors that are invaluable locally but dangerous in production. This lesson covers the production settings, security considerations, and performance patterns that make a GraphQL API safe to ship.

INTROSPECTION
Introspection is the ability to query the schema itself — it powers GraphiQL's autocomplete and documentation browser. In development it is essential. In production it tells attackers your complete API surface area.

Disable introspection in production:
  const yoga = createYoga({
    typeDefs,
    resolvers,
    introspection: process.env.NODE_ENV !== 'production',
    // GraphiQL also follows this — it disables itself when introspection is off
  });

If you need introspection in production for internal tooling, restrict it by IP or require authentication rather than disabling it entirely.

ERROR MASKING
By default, graphql-yoga masks non-GraphQLError errors in production — it replaces the message with "Unexpected error." to avoid leaking stack traces. Only GraphQLError instances with envelop plugin safe properties are passed through.

Explicitly throw GraphQLError for expected errors:
  const { GraphQLError } = require('graphql');

  if (!currentUser) throw new GraphQLError('Not authenticated', {
    extensions: { code: 'UNAUTHENTICATED' },
  });

  if (!note) throw new GraphQLError('Note not found', {
    extensions: { code: 'NOT_FOUND' },
  });

For unexpected errors (database failures), let them be caught and masked:
  try {
    // database work
  } catch (err) {
    console.error('createNote DB error:', err);
    throw new GraphQLError('Could not create note — please try again');
  }

QUERY DEPTH LIMITING
A deeply nested query can cause runaway resolver chains. Without limits, an attacker can craft a query that nests objects thousands of levels deep:

  query {
    notes {
      owner {
        notes {
          owner {
            notes { ... }  # keep going indefinitely
          }
        }
      }
    }
  }

Add depth limiting with graphql-depth-limit:
  npm install graphql-depth-limit

  const depthLimit = require('graphql-depth-limit');

  const yoga = createYoga({
    typeDefs,
    resolvers,
    validationRules: [depthLimit(5)],   // reject queries deeper than 5 levels
  });

QUERY COMPLEXITY LIMITING
Similar to depth, a wide query can request thousands of fields. Query complexity assigns a cost to each field and rejects requests that exceed a threshold. The graphql-query-complexity package handles this:

  npm install graphql-query-complexity

  const { createComplexityLimitRule } = require('graphql-query-complexity');

  const yoga = createYoga({
    validationRules: [
      createComplexityLimitRule(1000, {
        onCost: (cost) => console.log('Query cost:', cost),
      }),
    ],
  });

PERSISTED QUERIES
Instead of sending the full query string on every request, clients send a hash. The server looks up the hash in a known-queries map. Only registered queries execute — arbitrary queries are rejected. This eliminates whole categories of injection and introspection abuse.

This is an advanced optimisation most APIs do not need immediately — but it is worth knowing when you reach high traffic.

CORS FOR GRAPHQL
graphql-yoga has its own CORS configuration separate from Express cors():

  const yoga = createYoga({
    cors: {
      origin:  process.env.CLIENT_ORIGIN || 'http://localhost:5173',
      methods: ['GET', 'POST'],
    },
  });

PRODUCTION ENVIRONMENT VARIABLES
  GRAPHQL_INTROSPECTION=false   # or just rely on NODE_ENV
  CLIENT_ORIGIN=https://yournotes.app

PRODUCTION CHECKLIST
  [ ] introspection disabled in production (NODE_ENV=production)
  [ ] GraphQLError used for expected errors, not raw Error
  [ ] Query depth limit configured (depthLimit(5) is a good starting point)
  [ ] CORS origin set via CLIENT_ORIGIN environment variable
  [ ] JWT_SECRET is a long random string in .env, never committed
  [ ] DataLoader used for every relation resolver (no N+1 queries)
  [ ] Subscriptions use Redis PubSub in multi-process deployments
  [ ] /graphql is behind HTTPS in production`,
      quiz: [
        {
          question: 'Why should introspection be disabled in production?',
          options: [
            'Introspection queries are expensive and slow down the server under load',
            'Introspection exposes the complete API schema to anyone who queries /graphql, giving attackers a detailed map of every type, field, and argument',
            'Introspection prevents query caching at the CDN level, increasing latency',
            'Introspection is only valid during schema development — the spec requires disabling it in production',
          ],
          answer: 1,
        },
        {
          question: 'What is a deeply nested query attack and how does depth limiting prevent it?',
          options: [
            'An attacker sends the same query thousands of times to exhaust the rate limit — depth limiting adds a delay between repeated queries',
            'An attacker crafts a query with relationships nested hundreds of levels deep, causing the resolver chain to run exponentially many database queries — depth limiting rejects queries that exceed a configured maximum nesting level',
            'An attacker embeds SQL in nested string arguments — depth limiting sanitises all arguments at a fixed depth',
            'An attacker overwhelms the JSON parser with deeply nested objects — depth limiting truncates JSON at a fixed depth',
          ],
          answer: 1,
        },
        {
          question: 'You throw new Error("pg connection failed") inside a resolver. What do clients receive in production?',
          options: [
            '"pg connection failed" — all thrown errors are passed through to the client',
            '"Unexpected error." — graphql-yoga masks non-GraphQLError instances in production to avoid leaking internal details',
            'HTTP 500 with no GraphQL response body',
            'null in the data field with no error entry — masked errors are silently suppressed',
          ],
          answer: 1,
        },
        {
          question: 'What is the benefit of using persisted queries in a high-traffic production API?',
          options: [
            'Persisted queries compress the query string before transmission, reducing bandwidth',
            'Persisted queries replace the full query string with a hash — the server only executes registered queries, reducing bandwidth and preventing arbitrary query submission',
            'Persisted queries cache resolver results on the server so the database is queried less frequently',
            'Persisted queries allow the client to send mutations without authentication if the mutation hash matches',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 8,
        projectStepLabel: 'Production-harden the GraphQL server',
        prompt: 'Update the yoga configuration to: (1) disable introspection when NODE_ENV=production; (2) add depthLimit(5) to validationRules (npm install graphql-depth-limit); (3) set CORS origin from CLIENT_ORIGIN env var; (4) update at least one resolver to throw GraphQLError with an extensions.code instead of plain Error. Test that a query nested 6 levels deep is rejected.',
        starterCode: `// schema.js — production hardening
const { createYoga, createPubSub } = require('graphql-yoga');
const { GraphQLError }  = require('graphql');
const depthLimit        = require('graphql-depth-limit');

const yoga = createYoga({
  typeDefs,
  resolvers,

  // 1. Disable introspection in production
  introspection: /* ??? */,

  // 2. Add depth limit validation rule
  validationRules: [ /* depthLimit(5) */ ],

  // 3. CORS from environment variable
  cors: {
    origin: /* process.env.CLIENT_ORIGIN || 'http://localhost:5173' */,
  },

  context: async ({ request }) => { /* ... */ },
});

// 4. Update createNote to use GraphQLError instead of plain Error:
createNote: async (_, { text }, { pool, currentUser, pubsub }) => {
  if (!currentUser) throw /* new GraphQLError with code UNAUTHENTICATED */;
  // ...
},`,
        solution: `// schema.js — production hardened
const { createYoga, createPubSub } = require('graphql-yoga');
const { GraphQLError }  = require('graphql');
const depthLimit        = require('graphql-depth-limit');

const yoga = createYoga({
  typeDefs,
  resolvers,
  introspection: process.env.NODE_ENV !== 'production',
  validationRules: [depthLimit(5)],
  cors: {
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  },
  context: async ({ request }) => {
    let currentUser = null;
    const auth = request.headers.get('authorization');
    if (auth?.startsWith('Bearer ')) {
      try {
        const p = jwt.verify(auth.slice(7), process.env.JWT_SECRET);
        currentUser = { id: p.sub, email: p.email };
      } catch {}
    }
    return { pool, currentUser, userLoader: createUserLoader(pool), pubsub };
  },
});

// Updated resolver using GraphQLError:
createNote: async (_, { text }, { pool, currentUser, pubsub }) => {
  if (!currentUser) throw new GraphQLError('Not authenticated', {
    extensions: { code: 'UNAUTHENTICATED' },
  });
  const { rows } = await pool.query(
    'INSERT INTO notes (owner_id, text) VALUES ($1, $2) RETURNING id, text, created_at, owner_id',
    [currentUser.id, text]
  );
  pubsub.publish('NOTE_CREATED', rows[0]);
  return rows[0];
},`,
      },
    },
  ],
};

window.graphqlModule = graphqlModule;
