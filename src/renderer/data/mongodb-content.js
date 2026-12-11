'use strict';

const mongodbModule = {
  id: 'mongodb',
  title: 'MongoDB',
  description: 'MongoDB is a document database that stores data as JSON-like objects instead of rows and columns. It is a natural fit for data that is hierarchical, variable-shaped, or that needs to be read back as a single object without expensive joins. This module teaches MongoDB through Mongoose: defining schemas, performing CRUD operations, modeling relationships, adding indexes, and deploying to MongoDB Atlas.',
  objectives: [
    'Explain when MongoDB is a better fit than a relational database and when it is not',
    'Connect a Node.js application to MongoDB using Mongoose',
    'Define Mongoose schemas and models with types, validation, and defaults',
    'Perform all CRUD operations using Mongoose query methods',
    'Filter, sort, paginate, and project query results',
    'Model one-to-many and many-to-many relationships using references and embedding',
    'Create single-field and compound indexes to improve query performance',
    'Deploy and connect to a free-tier MongoDB Atlas cluster',
  ],
  goals: [
    'Connect to a local MongoDB instance and create a database with one document from the shell',
    'Create a Mongoose schema with required fields, default values, and a unique index',
    'Insert a document and immediately retrieve it by its _id',
    'Find all documents where a field matches a value and sort by createdAt descending',
    'Update a nested field in an embedded subdocument using $set',
    'Delete all documents older than 30 days using deleteMany with a date comparison',
    'Model a one-to-many relationship with ObjectId references and use populate() to resolve them',
    'Create a free Atlas cluster and connect your app using the connection string',
  ],
  project: {
    name: 'Notes API — MongoDB Edition',
    description: 'Rebuild the Secure Notes API\'s database layer using MongoDB and Mongoose instead of PostgreSQL, then compare the two approaches.',
  },
  lessons: [
    {
      id: 'mongodb-1',
      title: 'Lesson 1: SQL vs NoSQL — When to Use MongoDB',
      content: `MongoDB and PostgreSQL solve the same problem — persistent data storage — but they make different tradeoffs. Knowing which to choose is more valuable than knowing both deeply.

RELATIONAL DATABASES (POSTGRESQL, MYSQL)
  Data is stored in tables (rows and columns).
  Relationships are enforced by foreign keys and joins.
  Schema is strict and defined up front — changing it requires migrations.
  ACID transactions guarantee consistency even under concurrent writes.
  Best for: financial transactions, inventory, anything where data integrity matters most.

DOCUMENT DATABASES (MONGODB)
  Data is stored as documents (JSON-like objects) in collections.
  Each document can have different fields.
  Schema is flexible — add fields without migrations.
  Relationships are either embedded (nested) or referenced (by ID).
  Best for: user profiles, product catalogs, content management, event logs, mobile app data.

MONGODB STRENGTHS
  1. Schema flexibility — evolve data models without stopping the app
  2. Performance — a single document read returns the full object; no JOINs
  3. Developer ergonomics — work with objects in JS, store objects in MongoDB
  4. Horizontal scaling — MongoDB is designed to shard across servers
  5. Rich query language — geospatial, text search, aggregation pipelines

MONGODB WEAKNESSES
  1. No multi-document transactions by default (since 4.0, they exist but add overhead)
  2. No foreign key constraints — referential integrity must be enforced in app code
  3. Can waste storage with duplicated data in embedded documents
  4. JOIN equivalent (lookup / populate) is slower and less powerful than SQL JOINs

THE FUNDAMENTAL CHOICE
  "Will I always read this data as one unit?" → Embed it in a document.
  "Will I need to query this data independently?" → Use a reference (separate collection).
  "Are there complex relationships and strict consistency requirements?" → Use PostgreSQL.
  "Is the data variable-shaped and read-heavy?" → MongoDB is a great fit.

NOTES API COMPARISON
  PostgreSQL:
    users table (id, email, password_hash)
    notes table (id, user_id FK, title, body, created_at)
    JOIN to get notes with user info

  MongoDB:
    users collection: { _id, email, passwordHash }
    notes collection: { _id, userId: ObjectId(ref: users), title, body, createdAt }
    populate() to resolve userId to a user object`,
      quiz: [
        {
          question: 'You are building a banking app that transfers money between accounts. Each transfer must debit one account and credit another atomically. Which database is a better fit?',
          options: [
            'MongoDB — it handles high-volume financial transactions better',
            'PostgreSQL — ACID guarantees are essential when both sides of a transfer must succeed or fail together, and PostgreSQL transactions enforce this reliably',
            'Either works identically for financial data',
            'MongoDB since version 4.0 is always better for financial applications',
          ],
          answer: 1,
        },
        {
          question: 'You are building a product catalog where each product can have wildly different attributes (a shirt has sizes and colors; a book has ISBN, pages, and author). Which database characteristic makes MongoDB a good fit?',
          options: [
            'MongoDB supports full-text search out of the box, which is essential for catalogs',
            'MongoDB\'s flexible document schema allows each document to have different fields without requiring a migration or NULL columns for missing attributes',
            'MongoDB replicates automatically to multiple regions, which is required by e-commerce regulations',
            'MongoDB is cheaper than PostgreSQL for this use case',
          ],
          answer: 1,
        },
        {
          question: 'What is the main practical drawback of enforcing relationships through references in MongoDB instead of foreign keys?',
          options: [
            'Referenced documents are stored in a separate process and are slower to access',
            'MongoDB has no foreign key constraints, so your application code must enforce referential integrity — there is no database-level guarantee preventing orphaned references',
            'References can only be used for one-to-many relationships; many-to-many requires embedding',
            'Referenced documents cannot be indexed, making lookups slow',
          ],
          answer: 1,
        },
        {
          question: 'What is the guideline for choosing between embedding and referencing in MongoDB?',
          options: [
            'Always embed for performance; use references only when documents exceed 16MB',
            'Embed data you always read together as a unit; use references for data that is read independently or would be duplicated excessively if embedded',
            'References are for one-to-one relationships; embedding is for one-to-many',
            'Embed everything below three levels deep; reference everything deeper',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 1,
        projectStepLabel: 'Compare data models for the Notes API',
        prompt: 'Design both a PostgreSQL schema (tables with columns) and a MongoDB schema (collections with document shapes) for the Notes API. The app needs: users (email, password), notes (title, body, owner, tags, timestamps), and the ability to list all notes for a user. Write out both schemas as comments or pseudo-code. Which fields would you embed vs reference in MongoDB and why?',
        starterCode: `// PostgreSQL schema design
// Table: users
//   id SERIAL PRIMARY KEY
//   ...

// Table: notes
//   id SERIAL PRIMARY KEY
//   ...

// ---

// MongoDB schema design
// Collection: users
// Document shape:
// {
//   ...
// }

// Collection: notes
// Document shape:
// {
//   ...
// }

// Which fields did you embed vs reference in MongoDB, and why?`,
        solution: `// PostgreSQL schema
// users(id, email, password_hash, created_at)
// notes(id, user_id FK→users.id, title, body, tags TEXT[], created_at, updated_at)
// INDEX notes(user_id), INDEX notes(created_at DESC)

// MongoDB schema
// Collection: users
// { _id: ObjectId, email: String (unique), passwordHash: String, createdAt: Date }

// Collection: notes
// {
//   _id: ObjectId,
//   userId: ObjectId (ref: 'User'),  ← reference, not embed
//   title: String,
//   body: String,
//   tags: [String],                  ← embed: always read with the note
//   createdAt: Date,
//   updatedAt: Date
// }

// Decisions:
// - userId is a reference because User objects are queried independently (login, profile)
// - tags are embedded because they are always read with the note and never queried in isolation
// - body is NOT embedded in a separate collection — it is always read with the note`,
      },
    },
    {
      id: 'mongodb-2',
      title: 'Lesson 2: Connecting with Mongoose',
      content: `Mongoose is the most popular ODM (Object Document Mapper) for MongoDB in Node.js. It adds schemas, validation, middleware, and a rich query API on top of the native MongoDB driver.

INSTALL
  npm install mongoose

CONNECTING
  // db.js
  const mongoose = require('mongoose');

  const connect = async () => {
    await mongoose.connect(process.env.MONGODB_URI, {
      // Connection string options are in the URI; no extra options needed in Mongoose 7+
    });
    console.log('MongoDB connected');
  };

  connect().catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

  module.exports = mongoose.connection;

CONNECTION STRING FORMAT
  mongodb://localhost:27017/notes_db          — local MongoDB
  mongodb+srv://user:pass@cluster.mongodb.net/notes_db  — Atlas (SRV format)

ENVIRONMENT VARIABLE
  # .env
  MONGODB_URI=mongodb://localhost:27017/notes_db

HANDLING CONNECTION EVENTS
  mongoose.connection.on('connected',    () => console.log('Mongoose connected'));
  mongoose.connection.on('disconnected', () => console.log('Mongoose disconnected'));
  mongoose.connection.on('error',        (err) => console.error('Mongoose error:', err));

GRACEFUL SHUTDOWN
  process.on('SIGTERM', async () => {
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
    process.exit(0);
  });

USING THE CONNECTION IN AN EXPRESS APP
  // server.js
  require('dotenv').config();
  const express = require('express');
  const mongoose = require('mongoose');

  const app = express();
  app.use(express.json());

  mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
      app.listen(3000, () => console.log('Server on port 3000'));
    })
    .catch(err => {
      console.error('Failed to connect to MongoDB:', err);
      process.exit(1);
    });

MONGOOSE CONNECTION POOLING
Mongoose maintains a connection pool internally. The default pool size is 5 connections. This is usually fine for Node.js since requests are handled asynchronously.

For high-traffic applications:
  mongoose.connect(MONGODB_URI, { maxPoolSize: 20 });`,
      quiz: [
        {
          question: 'You call mongoose.connect() with the MONGODB_URI from your .env file. What happens if the connection fails at startup?',
          options: [
            'Mongoose retries automatically every 5 seconds until it connects',
            'The returned Promise rejects with an error — if you do not catch it, Node will throw an UnhandledPromiseRejection; you should catch it and call process.exit(1)',
            'The connection failure is ignored and MongoDB operations queue up until the connection is established',
            'Mongoose falls back to an in-memory SQLite database automatically',
          ],
          answer: 1,
        },
        {
          question: 'What is the difference between a local connection string (mongodb://localhost:27017/db) and an Atlas SRV string (mongodb+srv://...)?',
          options: [
            'The SRV format enables SSL; the localhost format does not',
            'The SRV format uses DNS service discovery to find the cluster\'s hosts automatically — it is what Atlas provides; the standard format requires you to specify host:port directly',
            'The SRV format only works with Mongoose; the standard format works with any driver',
            'They are functionally identical — the difference is only cosmetic',
          ],
          answer: 1,
        },
        {
          question: 'Why should you start the Express server inside the .then() callback of mongoose.connect()?',
          options: [
            'Express requires the database to be available before it can listen for requests',
            'Starting the server only after the database connects ensures the app never accepts HTTP requests it cannot serve — if Mongoose fails, the server never starts',
            'mongoose.connect() is synchronous and blocks the event loop until it completes',
            'Express .listen() must be the last function called in server.js',
          ],
          answer: 1,
        },
        {
          question: 'What does maxPoolSize in the mongoose.connect() options control?',
          options: [
            'The maximum document size that MongoDB will accept',
            'The maximum number of simultaneous MongoDB connections Mongoose will maintain in its connection pool',
            'The maximum number of concurrent Mongoose models in the application',
            'The maximum time in milliseconds before a query times out',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 2,
        projectStepLabel: 'Connect the Notes API to MongoDB',
        prompt: 'Create db.js that connects to MongoDB using the MONGODB_URI env variable. Add connection event listeners for connected, disconnected, and error. Add graceful shutdown on SIGTERM. Update server.js to use db.js — start the Express server only after the database connects. Test that the server starts successfully with a local or Atlas connection string.',
        starterCode: `// db.js
const mongoose = require('mongoose');

const connect = async () => {
  // connect to process.env.MONGODB_URI
  // log "MongoDB connected" on success
};

// Add event listeners here

// Add SIGTERM handler here

module.exports = connect;

// server.js
require('dotenv').config();
const express = require('express');
const connect = require('./db');

const app = express();
app.use(express.json());

// Connect, then start server
// Handle connection failure`,
        solution: `// db.js
const mongoose = require('mongoose');

const connect = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected');
};

mongoose.connection.on('disconnected', () => console.log('MongoDB disconnected'));
mongoose.connection.on('error', (err) => console.error('MongoDB error:', err));

process.on('SIGTERM', async () => {
  await mongoose.connection.close();
  console.log('MongoDB connection closed');
  process.exit(0);
});

module.exports = connect;

// server.js
require('dotenv').config();
const express = require('express');
const connect = require('./db');

const app = express();
app.use(express.json());

connect()
  .then(() => app.listen(3000, () => console.log('Server on port 3000')))
  .catch(err => { console.error(err); process.exit(1); });`,
      },
    },
    {
      id: 'mongodb-3',
      title: 'Lesson 3: Schemas and Models',
      content: `A Mongoose schema defines the shape of documents in a collection: field names, types, validation, defaults, and indexes. A model is a class built from a schema that provides the query API.

DEFINING A SCHEMA
  const mongoose = require('mongoose');
  const { Schema } = mongoose;

  const noteSchema = new Schema(
    {
      title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: [200, 'Title must be 200 characters or fewer'],
      },
      body: {
        type: String,
        default: '',
      },
      tags: {
        type: [String],   // array of strings
        default: [],
      },
      userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true,      // index for fast queries by user
      },
      isPublic: {
        type: Boolean,
        default: false,
      },
    },
    {
      timestamps: true,  // adds createdAt and updatedAt automatically
    }
  );

FIELD TYPES
  String, Number, Boolean, Date, Buffer
  Schema.Types.ObjectId   — MongoDB document ID (for references)
  [String]                — array of strings
  { type: Map, of: String } — a Map with string values
  Schema.Types.Mixed      — any value (use sparingly — loses type safety)

VALIDATION
  required: true                       — field must be present
  required: [true, 'Error message']    — custom error message
  min: 0                               — minimum number value
  max: 100                             — maximum number value
  minlength: 3                         — minimum string length
  maxlength: 200                       — maximum string length
  enum: ['draft', 'published']         — allowed values
  match: /^[a-z]+$/                    — regex pattern
  validate: { validator: fn, message } — custom validator function

CREATING A MODEL
  const Note = mongoose.model('Note', noteSchema);
  module.exports = Note;

  // Mongoose derives the collection name from the model name:
  // 'Note' → 'notes' (lowercase, plural)

USER SCHEMA EXAMPLE
  const userSchema = new Schema({
    email: {
      type: String,
      required: true,
      unique: true,       // creates a unique index
      lowercase: true,    // stores email in lowercase
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
  }, { timestamps: true });

  // Never return passwordHash in API responses:
  userSchema.methods.toJSON = function () {
    const obj = this.toObject();
    delete obj.passwordHash;
    return obj;
  };

INSTANCE AND STATIC METHODS
  // Instance method (available on a document)
  noteSchema.methods.summarize = function () {
    return this.title + ': ' + this.body.slice(0, 100);
  };

  // Static method (available on the model)
  noteSchema.statics.findByUser = function (userId) {
    return this.find({ userId }).sort({ createdAt: -1 });
  };

  // Usage:
  const notes = await Note.findByUser(userId);`,
      quiz: [
        {
          question: 'What does the timestamps: true option in a schema do?',
          options: [
            'It adds a timestamp to each console.log produced by Mongoose',
            'It automatically adds createdAt and updatedAt fields that Mongoose manages — createdAt is set on insert, updatedAt on every save',
            'It logs the timestamp of every database operation for performance profiling',
            'It enables time-to-live (TTL) expiry for documents in the collection',
          ],
          answer: 1,
        },
        {
          question: 'You define email: { type: String, unique: true } in a schema. What does this create in MongoDB?',
          options: [
            'An application-level check that rejects duplicate emails before writing to the database',
            'A unique index in the MongoDB collection, enforced by the database — inserting a duplicate email throws a duplicate key error (code 11000)',
            'A constraint in the Mongoose schema that is checked on save() calls only, not on direct MongoDB operations',
            'A unique constraint that is enforced per-user, not globally across all documents',
          ],
          answer: 1,
        },
        {
          question: 'What does overriding toJSON on a schema do?',
          options: [
            'It changes how JSON.stringify serializes the full response object',
            'It controls what is included when Mongoose serializes a document to JSON — overriding it allows you to remove sensitive fields like passwordHash from API responses',
            'It replaces Mongoose\'s default JSON parser with a custom one for incoming requests',
            'It is used to format Date fields as ISO strings instead of timestamps',
          ],
          answer: 1,
        },
        {
          question: 'What is the difference between an instance method and a static method on a Mongoose model?',
          options: [
            'Instance methods run on the server; static methods run in the browser',
            'Instance methods are called on a document (a specific note); static methods are called on the model class itself (operates on the whole collection)',
            'Static methods are defined before the model; instance methods are added after',
            'Instance methods cannot be async; static methods can',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 3,
        projectStepLabel: 'Define Note and User Mongoose schemas',
        prompt: 'Create models/User.js with a User schema: email (required, unique, lowercase, trim), passwordHash (required). Override toJSON to remove passwordHash. Add timestamps. Create models/Note.js with a Note schema: title (required, maxlength 200), body (default ""), tags (array of strings), userId (ObjectId ref User, required, index), isPublic (Boolean, default false). Add timestamps. Export both models.',
        starterCode: `// models/User.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema(
  {
    // define email and passwordHash fields
  },
  { timestamps: true }
);

// Override toJSON to remove passwordHash

const User = mongoose.model('User', userSchema);
module.exports = User;

// models/Note.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const noteSchema = new Schema(
  {
    // define title, body, tags, userId, isPublic
  },
  { timestamps: true }
);

const Note = mongoose.model('Note', noteSchema);
module.exports = Note;`,
        solution: `// models/User.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
  email:        { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
}, { timestamps: true });

userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.passwordHash;
  return obj;
};

module.exports = mongoose.model('User', userSchema);

// models/Note.js
const mongoose = require('mongoose');
const { Schema } = mongoose;

const noteSchema = new Schema({
  title:    { type: String, required: [true, 'Title is required'], maxlength: 200, trim: true },
  body:     { type: String, default: '' },
  tags:     { type: [String], default: [] },
  userId:   { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  isPublic: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Note', noteSchema);`,
      },
    },
    {
      id: 'mongodb-4',
      title: 'Lesson 4: CRUD Operations',
      content: `Mongoose provides a rich query API that mirrors SQL CRUD but operates on documents. All operations are asynchronous and return Promises.

CREATE
  // Create and save immediately
  const note = await Note.create({
    title: 'My First Note',
    body: 'Hello MongoDB',
    userId: req.user._id,
  });

  // Or: instantiate, then save
  const note = new Note({ title: 'Draft', userId: req.user._id });
  note.body = 'Some content';
  await note.save();

READ
  // Find by ID
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ error: 'Note not found' });

  // Find multiple documents
  const notes = await Note.find({ userId: req.user._id });

  // Find one document
  const user = await User.findOne({ email: req.body.email });

  // Find by ID and update in one operation
  const updated = await Note.findByIdAndUpdate(
    req.params.id,
    { title: req.body.title, body: req.body.body },
    { new: true, runValidators: true }  // return updated doc; run schema validation
  );

UPDATE
  // Update one document
  await Note.updateOne(
    { _id: req.params.id, userId: req.user._id },  // filter
    { $set: { title: 'New title', updatedAt: new Date() } }
  );

  // Update many
  await Note.updateMany(
    { userId: req.user._id },
    { $set: { isPublic: false } }
  );

  // Update operators:
  $set:   { field: value }         — set a field
  $unset: { field: '' }            — remove a field
  $inc:   { views: 1 }             — increment
  $push:  { tags: 'javascript' }   — append to array
  $pull:  { tags: 'javascript' }   — remove from array
  $addToSet: { tags: 'js' }        — append only if not already present

DELETE
  // Delete by ID (check ownership first)
  const note = await Note.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });
  if (!note) return res.status(404).json({ error: 'Not found' });

  // Delete many
  await Note.deleteMany({ userId: req.user._id });

OWNERSHIP CHECKS
Always include the userId in your filter when performing updates and deletes. This prevents one user from modifying another user's data:

  // BAD — anyone with the ID can delete this note
  await Note.findByIdAndDelete(req.params.id);

  // GOOD — only the owner can delete
  const note = await Note.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });`,
      quiz: [
        {
          question: 'What does { new: true } do in findByIdAndUpdate?',
          options: [
            'It creates the document if it does not exist (upsert behavior)',
            'It returns the updated document instead of the original pre-update document',
            'It triggers the post-save middleware hooks',
            'It creates a new revision of the document and keeps the old one',
          ],
          answer: 1,
        },
        {
          question: 'You need to add a tag "javascript" to a note\'s tags array, but only if it is not already there. Which update operator is correct?',
          options: [
            '$push: { tags: "javascript" }',
            '$addToSet: { tags: "javascript" }',
            '$append: { tags: "javascript" }',
            '$set: { "tags.0": "javascript" }',
          ],
          answer: 1,
        },
        {
          question: 'Why should you include userId in the filter when deleting a note?',
          options: [
            'MongoDB requires a unique index field in every delete filter',
            'Without it, any authenticated user who knows the note\'s _id can delete notes that do not belong to them — the userId filter enforces ownership at the database level',
            'The userId is required to look up the index on the notes collection',
            'findOneAndDelete requires at least two filter fields to execute',
          ],
          answer: 1,
        },
        {
          question: 'Note.create() vs new Note() + note.save() — when would you prefer new + save?',
          options: [
            'new + save is always faster because it avoids the create() factory overhead',
            'new + save allows you to modify the document instance after construction but before persisting — useful when pre-save middleware needs access to the instance, or when you need to do work between construction and persist',
            'Note.create() does not trigger Mongoose validation; new + save does',
            'Note.create() can only create one document; new + save can create multiple',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 4,
        projectStepLabel: 'Build CRUD routes for the Notes API',
        prompt: 'Build the four core Note CRUD routes using Mongoose. POST /notes creates a note. GET /notes returns all notes for the authenticated user. PUT /notes/:id updates a note (check ownership). DELETE /notes/:id deletes a note (check ownership). Each route should handle the case where the note is not found or does not belong to the user.',
        starterCode: `const express = require('express');
const Note = require('../models/Note');
const auth = require('../middleware/auth');

const router = express.Router();

// POST /notes — create
router.post('/', auth, async (req, res) => {
  // create with req.user._id as userId
});

// GET /notes — list all for user
router.get('/', auth, async (req, res) => {
  // find by userId
});

// PUT /notes/:id — update (check ownership)
router.put('/:id', auth, async (req, res) => {
  // update only if userId matches req.user._id
});

// DELETE /notes/:id — delete (check ownership)
router.delete('/:id', auth, async (req, res) => {
  // delete only if userId matches req.user._id
});

module.exports = router;`,
        solution: `const express = require('express');
const Note = require('../models/Note');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const note = await Note.create({
      title: req.body.title,
      body:  req.body.body,
      tags:  req.body.tags,
      userId: req.user._id,
    });
    res.status(201).json(note);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/', auth, async (req, res) => {
  const notes = await Note.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json(notes);
});

router.put('/:id', auth, async (req, res) => {
  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { $set: { title: req.body.title, body: req.body.body, tags: req.body.tags } },
    { new: true, runValidators: true }
  );
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.json(note);
});

router.delete('/:id', auth, async (req, res) => {
  const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.status(204).end();
});

module.exports = router;`,
      },
    },
    {
      id: 'mongodb-5',
      title: 'Lesson 5: Querying — Filter, Sort, Paginate, Project',
      content: `MongoDB's query language is expressive. Beyond simple equality matching, you can filter by range, regex, array membership, and logical operators, then sort, paginate, and shape the results.

COMPARISON OPERATORS
  { views: { $gt: 100 } }     — greater than
  { views: { $gte: 100 } }    — greater than or equal
  { views: { $lt: 10 } }      — less than
  { views: { $lte: 10 } }     — less than or equal
  { status: { $ne: 'draft' } } — not equal
  { tags: { $in: ['js', 'node'] } }    — matches any value in array
  { tags: { $nin: ['deprecated'] } }   — matches none of these values
  { deletedAt: { $exists: false } }    — field does not exist

LOGICAL OPERATORS
  $and: [{ title: /notes/ }, { isPublic: true }]
  $or:  [{ isPublic: true }, { userId: myId }]
  $not: { title: /test/ }

STRING QUERIES
  { title: /meeting/i }         — case-insensitive regex
  { title: { $regex: '^Q4', $options: 'i' } }

DATE QUERIES
  { createdAt: { $gte: new Date('2026-01-01') } }
  // Notes from the last 7 days:
  const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  Note.find({ userId, createdAt: { $gte: since } })

SORTING
  .sort({ createdAt: -1 })          — newest first
  .sort({ title: 1 })               — A→Z
  .sort({ createdAt: -1, title: 1 }) — multiple fields

PAGINATION (SKIP + LIMIT)
  const page  = parseInt(req.query.page)  || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip  = (page - 1) * limit;

  const [notes, total] = await Promise.all([
    Note.find({ userId }).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Note.countDocuments({ userId }),
  ]);

  res.json({
    data:       notes,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  });

PROJECTION (SELECT SPECIFIC FIELDS)
  // Return only title and createdAt (exclude body)
  Note.find({ userId }).select('title createdAt');
  Note.find({ userId }).select('-body -__v');   // exclude body and __v

  // findById with projection
  Note.findById(id).select('title body tags');

LEAN QUERIES (PERFORMANCE)
  .lean() returns plain JavaScript objects instead of Mongoose documents.
  Skip it when you need Mongoose methods; use it when you only need raw data.

  const notes = await Note.find({ userId }).lean();
  // notes is a plain array of objects, not Mongoose Documents — faster, less memory

COUNT AND AGGREGATION
  await Note.countDocuments({ userId });
  await Note.aggregate([
    { $match: { userId: mongoose.Types.ObjectId(userId) } },
    { $group: { _id: '$isPublic', count: { $sum: 1 } } },
  ]);`,
      quiz: [
        {
          question: 'You want notes created in the last 30 days for a specific user. Which query is correct?',
          options: [
            'Note.find({ userId, createdAt: "last30days" })',
            'Note.find({ userId, createdAt: { $gte: new Date(Date.now() - 30 * 86400000) } })',
            'Note.find({ userId }).where("createdAt").gt(30).days()',
            'Note.find({ userId, days: { $lt: 30 } })',
          ],
          answer: 1,
        },
        {
          question: 'What does .select("-body -__v") do in a query?',
          options: [
            'It filters out documents where body is null and removes the __v version key from the query filter',
            'It excludes the body and __v fields from the returned documents — the minus prefix means "exclude"',
            'It selects only the body and __v fields from the returned documents',
            'It sorts by body descending and version descending',
          ],
          answer: 1,
        },
        {
          question: 'What is the purpose of .lean() on a Mongoose query?',
          options: [
            'It compresses the returned documents to reduce network transfer size',
            'It returns plain JavaScript objects instead of Mongoose document instances — faster and lighter when you only need the data, not Mongoose methods',
            'It enables lazy loading of referenced documents',
            'It strips all undefined and null fields from the result',
          ],
          answer: 1,
        },
        {
          question: 'You implement pagination with skip: (page - 1) * limit and limit: 20. What is the main performance concern at large page numbers?',
          options: [
            'Skip is unreliable because MongoDB documents are unordered',
            'MongoDB must scan and discard all documents before the skip offset — at page 500 with limit 20, MongoDB scans 10,000 documents before returning 20; cursor-based pagination avoids this',
            'The limit of 20 must be a multiple of the page number for consistent results',
            'Skip and limit cannot be used together on indexed fields',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 5,
        projectStepLabel: 'Add search, sort, and pagination to GET /notes',
        prompt: 'Update GET /notes to support: ?search=term (case-insensitive search on title), ?tags=js,node (filter notes that have all requested tags), ?sort=newest|oldest (default newest), ?page=1&limit=20 pagination. Return { data, total, page, totalPages } in the response.',
        starterCode: `router.get('/', auth, async (req, res) => {
  const { search, tags, sort, page = 1, limit = 20 } = req.query;

  // Build the filter object
  const filter = { userId: req.user._id };

  // Add search filter if provided (case-insensitive title regex)

  // Add tags filter if provided (all requested tags must be present)

  // Determine sort order

  // Apply skip + limit

  // Count total matching documents and fetch the page in parallel

  // Return paginated response
});`,
        solution: `router.get('/', auth, async (req, res) => {
  const { search, tags, sort, page = 1, limit = 20 } = req.query;
  const filter = { userId: req.user._id };

  if (search) {
    filter.title = { $regex: search, $options: 'i' };
  }
  if (tags) {
    filter.tags = { $all: tags.split(',').map(t => t.trim()) };
  }

  const sortOrder = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };
  const skip = (parseInt(page) - 1) * parseInt(limit);

  const [data, total] = await Promise.all([
    Note.find(filter).sort(sortOrder).skip(skip).limit(parseInt(limit)).lean(),
    Note.countDocuments(filter),
  ]);

  res.json({
    data,
    total,
    page: parseInt(page),
    totalPages: Math.ceil(total / parseInt(limit)),
  });
});`,
      },
    },
    {
      id: 'mongodb-6',
      title: 'Lesson 6: Relationships — Embedding vs References',
      content: `MongoDB has no foreign keys or joins, but it supports two patterns for modeling relationships: embedding (nesting documents inside a document) and referencing (storing an ID and resolving it separately).

EMBEDDING — NESTED SUBDOCUMENTS
  Best when: data is always read together, the embedded data is bounded in size, and you do not need to query the embedded data independently.

  // A note with comments embedded
  const commentSchema = new Schema({
    text: { type: String, required: true },
    authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  }, { timestamps: true });

  const noteSchema = new Schema({
    title: String,
    body:  String,
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    comments: [commentSchema],   // array of subdocuments
  }, { timestamps: true });

  // Adding a comment:
  note.comments.push({ text: 'Great note!', authorId: req.user._id });
  await note.save();

REFERENCING — POPULATE
  Best when: the referenced data is shared across many documents, the linked data is queried independently, or the relationship is many-to-many.

  // Note with a userId reference
  const note = await Note.findById(id).populate('userId', 'email');
  // note.userId is now the full User object (only email field), not just an ObjectId

  // Chained populate
  await Note.findById(id)
    .populate('userId', 'email')
    .populate('comments.authorId', 'email');

  // Deep populate (Mongoose 6+)
  await Note.find({ isPublic: true }).populate({
    path: 'userId',
    select: 'email',
  });

MANY-TO-MANY WITH REFERENCES
  // User has many tags; tags have many users
  // Option 1: Array of ObjectIds on the User document
  tags: [{ type: Schema.Types.ObjectId, ref: 'Tag' }]

  // Option 2: Join collection (like SQL junction table)
  const userTagSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    tagId:  { type: Schema.Types.ObjectId, ref: 'Tag',  required: true },
  });
  userTagSchema.index({ userId: 1, tagId: 1 }, { unique: true });

CHOOSING A PATTERN
  Embed when:
    - the sub-data is always read with the parent (e.g., note tags)
    - the sub-data has a small, bounded number of items (< ~100)
    - the sub-data is not queried independently

  Reference when:
    - the data is shared across many documents (users, categories)
    - the data is updated frequently (duplicated embedded data becomes stale)
    - you need to query the referenced data independently
    - the referenced list could grow unboundedly

VIRTUAL FIELDS
  // A virtual computes a value without storing it in the database
  noteSchema.virtual('excerpt').get(function () {
    return this.body.slice(0, 160);
  });

  // Virtuals are not included in .toJSON() by default:
  noteSchema.set('toJSON', { virtuals: true });`,
      quiz: [
        {
          question: 'You are building a blog where each post has an author. The author\'s profile (name, bio, avatar) rarely changes but is shown on every post. Which pattern is better?',
          options: [
            'Embed the full author profile in each post — no extra query needed to display posts',
            'Reference the author by ObjectId and populate — the profile is shared across many posts; embedding would duplicate data and require updates to every post when the author changes their bio',
            'Store a copy of the author\'s name in the post but reference the full profile separately',
            'Use a virtual field to compute the author from the post\'s content',
          ],
          answer: 1,
        },
        {
          question: 'What does .populate("userId", "email") do in a query?',
          options: [
            'It filters notes to only return those where userId matches "email"',
            'It replaces the userId ObjectId in the returned document with the matching User document, selecting only the email field',
            'It joins the users collection to the notes collection using userId as the join key',
            'It creates an index on userId using the email field as the sort key',
          ],
          answer: 1,
        },
        {
          question: 'A note can have many comments and you embed them. What risk exists if comments can be added indefinitely?',
          options: [
            'Each additional embedded comment increases the depth of nesting, eventually causing stack overflows',
            'MongoDB documents have a 16MB size limit — a note with thousands of comments could approach or exceed it, causing writes to fail',
            'Embedded arrays cannot be indexed, making comment queries slow',
            'populate() cannot resolve references inside embedded subdocuments',
          ],
          answer: 1,
        },
        {
          question: 'You define a virtual field "excerpt" that returns body.slice(0, 160). The client receives null for excerpt even though body has content. What is likely missing?',
          options: [
            'The virtual must be defined after model creation, not before',
            'noteSchema.set("toJSON", { virtuals: true }) is missing — virtuals are excluded from JSON output by default',
            'Virtuals cannot read from String fields — only from Number and Date fields',
            'Virtual fields require a getter and setter; only getter is defined',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 6,
        projectStepLabel: 'Add populate to GET /notes/:id',
        prompt: 'Update the GET /notes/:id route to populate the userId field, returning only the email of the note\'s owner. Add a virtual field "excerpt" to the noteSchema that returns the first 200 characters of body. Enable virtuals in toJSON. Test that the response includes both the owner\'s email and the excerpt.',
        starterCode: `// In Note schema (models/Note.js)

// 1. Add a virtual "excerpt" that returns body.slice(0, 200)

// 2. Enable virtuals in toJSON

// In routes/notes.js

// GET /notes/:id — populate userId (email only), return excerpt
router.get('/:id', auth, async (req, res) => {
  // find by id and userId, populate owner email, return 404 if not found
});`,
        solution: `// models/Note.js additions:
noteSchema.virtual('excerpt').get(function () {
  return this.body.slice(0, 200);
});
noteSchema.set('toJSON', { virtuals: true });

// routes/notes.js:
router.get('/:id', auth, async (req, res) => {
  const note = await Note.findOne({
    _id: req.params.id,
    $or: [{ userId: req.user._id }, { isPublic: true }],
  }).populate('userId', 'email');

  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.json(note);
});`,
      },
    },
    {
      id: 'mongodb-7',
      title: 'Lesson 7: Indexes and Performance',
      content: `Indexes are the single most impactful performance optimization in MongoDB. Without an index, MongoDB does a collection scan — reading every document to find matches. With the right index, MongoDB jumps directly to the matching documents.

HOW INDEXES WORK
  Every collection has a default _id index.
  An index is a sorted data structure that maps field values to document locations.
  With an index on { userId: 1 }, MongoDB finds all notes for a user in O(log n) instead of O(n).

CREATING INDEXES IN MONGOOSE
  // Single field index — in the schema
  userId: { type: Schema.Types.ObjectId, ref: 'User', index: true }
  email:  { type: String, unique: true }  // unique creates a unique index

  // Compound index — on the schema object
  noteSchema.index({ userId: 1, createdAt: -1 });
  noteSchema.index({ title: 'text', body: 'text' });  // text search index

  // Sparse index (only indexes documents where the field exists)
  noteSchema.index({ deletedAt: 1 }, { sparse: true });

  // TTL index (auto-delete documents after N seconds)
  noteSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

COMPOUND INDEX GUIDELINES
  ESR rule: Equality fields first, Sort fields second, Range fields last.
  { userId: 1, createdAt: -1 } — equality (userId) then sort (createdAt)
  This index serves: Note.find({ userId }).sort({ createdAt: -1 })

EXPLAIN — UNDERSTANDING QUERY PLANS
  const result = await Note.find({ userId }).sort({ createdAt: -1 }).explain('executionStats');
  console.log(result.executionStats.executionStages);

  Look for:
    "IXSCAN" — using an index (good)
    "COLLSCAN" — full collection scan (add an index!)
    "totalDocsExamined" — should equal "nReturned" for an efficient query

TEXT SEARCH
  // Create a text index on title and body
  noteSchema.index({ title: 'text', body: 'text' });

  // Query
  Note.find(
    { $text: { $search: 'mongodb tutorial' } },
    { score: { $meta: 'textScore' } }
  ).sort({ score: { $meta: 'textScore' } });

WHAT NOT TO INDEX
  - Fields with very few distinct values (Boolean, status with 2-3 values) — not selective enough
  - Fields that are never queried in isolation
  - Every field — over-indexing slows writes and wastes storage

INDEX MANAGEMENT
  // In MongoDB shell / Atlas:
  db.notes.getIndexes()
  db.notes.createIndex({ userId: 1, createdAt: -1 })
  db.notes.dropIndex("userId_1_createdAt_-1")

  // Mongoose rebuilds indexes on startup if syncIndexes is called:
  Note.syncIndexes()`,
      quiz: [
        {
          question: 'Your GET /notes query finds 10,000 documents but returns only 20. The explain plan shows COLLSCAN with totalDocsExamined: 10000. What is the fix?',
          options: [
            'Increase the limit from 20 to 10000 so all documents are returned in one request',
            'Add an index on userId (and createdAt if you sort by it) — MongoDB will then use an IXSCAN and examine only the matching documents',
            'Set maxPoolSize: 100 to allow more simultaneous queries',
            'Use .lean() — it skips the index check and returns documents faster',
          ],
          answer: 1,
        },
        {
          question: 'What does the ESR rule (Equality, Sort, Range) tell you about compound index field order?',
          options: [
            'Sort your query results in ESR order: equals first, then sorted, then ranges',
            'Equality filters should come first in the index, sort fields second, range filters last — this order produces the most efficient query plan',
            'ESR is only relevant for text indexes; compound indexes on numeric fields have no ordering requirement',
            'ESR means every compound index needs exactly one Equality, one Sort, and one Range field',
          ],
          answer: 1,
        },
        {
          question: 'What happens when a TTL index has { expireAfterSeconds: 0 } and a document\'s indexed field has a future Date value?',
          options: [
            'The document expires immediately because expireAfterSeconds: 0 means no delay',
            'The document expires at the Date value in the indexed field — MongoDB deletes it when the current time passes that date',
            'expireAfterSeconds: 0 disables TTL expiry entirely',
            'The document expires 1 second after insertion regardless of the Date field value',
          ],
          answer: 1,
        },
        {
          question: 'You add indexes on every field in the Notes collection to maximize read speed. What is the downside?',
          options: [
            'Too many indexes make the collection read-only',
            'Each index must be updated on every write (insert, update, delete), increasing write latency and storage usage — over-indexing hurts write performance significantly',
            'MongoDB has a maximum of 10 indexes per collection',
            'Indexes larger than 100 MB are automatically dropped by MongoDB',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 7,
        projectStepLabel: 'Add and analyze indexes for the Notes API',
        prompt: 'Review all queries in your routes and add appropriate indexes to noteSchema. At minimum: a compound index on userId + createdAt for the list query, and a text index on title + body for search. Add a TTL index to auto-delete notes marked as deleted (add a deletedAt field to the schema). Call Note.syncIndexes() on startup and log the index list. Explain one query and confirm it uses IXSCAN.',
        starterCode: `// models/Note.js — add indexes
const noteSchema = new Schema({ /* ... */ }, { timestamps: true });

// 1. Compound index for list query (userId + createdAt)

// 2. Text index for search (title + body)

// 3. Add deletedAt field: { type: Date, default: null }
//    Add TTL index: expire 30 days after deletedAt

// 4. Add virtual excerpt, enable in toJSON

// server.js — after connecting:
// Call Note.syncIndexes() and log "Indexes synced"`,
        solution: `// models/Note.js
noteSchema.index({ userId: 1, createdAt: -1 });
noteSchema.index({ title: 'text', body: 'text' });
noteSchema.index({ deletedAt: 1 }, { expireAfterSeconds: 30 * 24 * 60 * 60, sparse: true });

// In the schema definition add:
// deletedAt: { type: Date, default: null }

// server.js
mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    await Note.syncIndexes();
    console.log('MongoDB connected and indexes synced');
    app.listen(3000, () => console.log('Server on port 3000'));
  })
  .catch(err => { console.error(err); process.exit(1); });

// Explain a query in a route (dev only):
// const plan = await Note.find({ userId }).sort({ createdAt: -1 }).explain('executionStats');
// console.log(plan.executionStats.executionStages.stage); // should be IXSCAN`,
      },
    },
    {
      id: 'mongodb-8',
      title: 'Lesson 8: MongoDB Atlas and Production',
      content: `MongoDB Atlas is the official managed cloud service. It provides free-tier clusters for development, automatic backups, monitoring, and global distribution. This lesson covers creating an Atlas cluster, connecting securely, and production best practices.

SETTING UP ATLAS
  1. Create a free account at mongodb.com/atlas
  2. Create a free M0 cluster (512 MB storage, shared)
  3. Create a database user (not the Atlas login — a MongoDB user)
  4. Add your IP address to the Network Access list (or 0.0.0.0/0 for temporary testing)
  5. Click "Connect" → "Connect your application" → copy the SRV connection string

CONNECTION STRING FORMAT
  mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/DBNAME?retryWrites=true&w=majority

  Replace USERNAME, PASSWORD, DBNAME. Store in .env:
  MONGODB_URI=mongodb+srv://notes_user:secret@cluster0.xxxxx.mongodb.net/notes_db?retryWrites=true&w=majority

PRODUCTION BEST PRACTICES

  1. ENVIRONMENT VARIABLES
     Never hardcode the connection string. Always use an environment variable.

  2. NETWORK SECURITY
     Production: add only your server's IP to the Network Access list.
     Avoid 0.0.0.0/0 in production — it allows connections from anywhere.

  3. DATABASE USER PERMISSIONS
     Give your app user the minimum required role:
     - readWrite on a specific database (not admin or atlasAdmin)

  4. CONNECTION STRING PARAMETERS
     retryWrites=true — retry failed writes automatically (default in Atlas strings)
     w=majority       — wait for majority of replicas to confirm write before returning

  5. MONGOOSE OPTIONS
     mongoose.connect(URI, {
       serverSelectionTimeoutMS: 5000,  // fail fast if Atlas is unreachable
       maxPoolSize: 10,                 // sufficient for most Node.js apps
     });

  6. INDEXES
     Create indexes before launch. Never rely on a production collection scan.
     Run Note.syncIndexes() once at startup, or manage indexes through Atlas UI.

  7. BACKUPS
     Atlas M0 (free): no automatic backups — manually export with mongodump.
     Atlas M2+: continuous backups are built in.

  8. MONITORING
     Atlas provides query performance insights, collection-level stats, and alerting.
     Set up an alert for high query execution time (> 100ms) and slow operations.

MIGRATING FROM DEVELOPMENT TO PRODUCTION
  Development: mongodb://localhost:27017/notes_dev
  Production:  mongodb+srv://...atlas.../notes_prod

  Keep separate databases for dev and prod.
  Test schema changes and new indexes on dev before applying to prod.

MONGOEXPORT / MONGOIMPORT
  # Export a collection to JSON
  mongoexport --uri="$MONGODB_URI" --collection=notes --out=notes.json

  # Import from JSON
  mongoimport --uri="$MONGODB_URI" --collection=notes --file=notes.json`,
      quiz: [
        {
          question: 'You set Network Access to 0.0.0.0/0 during development for convenience. What should you change before going to production?',
          options: [
            'Change it to 127.0.0.1 to allow only localhost connections',
            'Replace 0.0.0.0/0 with your production server\'s specific IP address — allowing connections from anywhere exposes the cluster to brute-force attacks',
            'Delete the Network Access rule entirely — Atlas blocks all external connections by default',
            'Change it to the Atlas cluster\'s own IP range so self-replication still works',
          ],
          answer: 1,
        },
        {
          question: 'What does w=majority in the connection string mean?',
          options: [
            'The database user must have write access to a majority of collections',
            'MongoDB waits until a majority of replica set members have acknowledged the write before returning success — this ensures the write survives a primary failure',
            'Only 50% + 1 of your insert operations will be persisted for performance',
            'The write concern applies only to the majority of fields in the document',
          ],
          answer: 1,
        },
        {
          question: 'What is the minimum database role you should grant your Notes API\'s database user?',
          options: [
            'atlasAdmin — the app needs admin access to create indexes',
            'readWrite on the notes_db database only — the app only needs to read and write its own data; admin privileges are unnecessary and dangerous',
            'dbOwner — required to run syncIndexes() on startup',
            'read on all databases so it can reference users from other collections',
          ],
          answer: 1,
        },
        {
          question: 'Your app works in development with a local MongoDB but fails to connect to Atlas in production. The error is "Server selection timed out." What is most likely wrong?',
          options: [
            'The Mongoose version is incompatible with Atlas',
            'The production server\'s IP is not in the Atlas Network Access list, or the connection string credentials are wrong',
            'Atlas M0 clusters do not support SRV connection strings',
            'The serverSelectionTimeoutMS is too high — lower it to 100ms',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 8,
        projectStepLabel: 'Deploy the Notes API to Atlas',
        prompt: 'Create a free MongoDB Atlas cluster. Create a database user with readWrite on notes_db only. Add your IP to the Network Access list. Copy the SRV connection string to your .env as MONGODB_URI. Update mongoose.connect() to add serverSelectionTimeoutMS: 5000. Run the app and confirm it connects. Create one note via POST /notes and retrieve it via GET /notes to confirm round-trip persistence.',
        starterCode: `// .env
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/notes_db?retryWrites=true&w=majority

// Update mongoose.connect() call in server.js
mongoose.connect(process.env.MONGODB_URI, {
  // add timeout option
})
.then(() => { /* start server */ })
.catch(err => { /* handle error */ });

// Test commands (after server starts):
// curl -X POST http://localhost:3000/auth/register -H 'Content-Type: application/json' -d '{"email":"test@test.com","password":"secret"}'
// curl -X POST http://localhost:3000/notes -H 'Authorization: Bearer TOKEN' -H 'Content-Type: application/json' -d '{"title":"Hello Atlas","body":"Stored in the cloud!"}'
// curl http://localhost:3000/notes -H 'Authorization: Bearer TOKEN'`,
        solution: `// .env
MONGODB_URI=mongodb+srv://notes_user:YourPassword@cluster0.xxxxx.mongodb.net/notes_db?retryWrites=true&w=majority

// server.js
mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
  maxPoolSize: 10,
})
.then(() => {
  console.log('Connected to MongoDB Atlas');
  return Note.syncIndexes();
})
.then(() => app.listen(3000, () => console.log('Server on port 3000')))
.catch(err => {
  console.error('Failed to connect:', err.message);
  process.exit(1);
});`,
      },
    },
  ],
};

window.mongodbModule = mongodbModule;
