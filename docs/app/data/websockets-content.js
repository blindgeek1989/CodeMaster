'use strict';

const websocketsModule = {
  id: 'websockets',
  title: 'WebSockets & Real-Time Apps',
  description: 'WebSockets give you a persistent two-way channel between the browser and the server. Where HTTP is a one-shot request-response, a WebSocket connection stays open and both sides can send messages at any time — in under a millisecond. This module covers the WebSocket protocol, Socket.io for Node.js, authenticated connections, broadcasting to rooms, and scaling real-time features across multiple server instances using the Redis adapter built in the previous module.',
  objectives: [
    'Explain the difference between HTTP and WebSocket and choose the right one for a given feature',
    'Set up a Socket.io server on top of an existing Express application',
    'Connect a browser client to a Socket.io server and exchange events in both directions',
    'Organise connections with rooms and namespaces to target messages precisely',
    'Authenticate WebSocket connections using the JWT tokens from the auth module',
    'Use the Socket.io Redis adapter so real-time events work across multiple server processes',
    'Implement a live feature — online presence and instant note updates — in the Secure Notes API',
    'Handle reconnection, dropped connections, and production hardening',
  ],
  goals: [
    'Start a Socket.io server and confirm a browser client connects with the network tab showing a WebSocket upgrade',
    'Emit a custom event from the server and receive it in the browser without polling',
    'Emit an event from the browser and receive it on the server',
    'Join a room on connection and broadcast a message to that room only',
    'Reject a WebSocket connection when the JWT is missing or invalid',
    'Confirm that a message emitted on one PM2 worker process is received by a client connected to a different process',
    'Show a live "X users online" count that updates immediately when users connect or disconnect',
    'Deliver an instant note update to all tabs a user has open when any tab creates or deletes a note',
  ],
  project: {
    name: 'Real-Time Secure Notes API',
    description: 'Extend the Cached Secure Notes API with live presence indicators and instant note-change notifications delivered over WebSockets.',
  },
  lessons: [
    // ─────────────────────────────────────────────────────────────────
    // LESSON 1 — HTTP VS WEBSOCKET
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'ws-1',
      title: 'Lesson 1: HTTP vs WebSocket',
      content: `Before WebSockets, developers used several techniques to push data from the server to the browser. Understanding why those techniques fell short makes the WebSocket design clearer.

THE PROBLEM WITH HTTP FOR REAL-TIME FEATURES
HTTP is a request-response protocol. The browser sends a request; the server sends a response; the connection closes. If the server receives new data between requests, it has no way to tell the browser — the browser must ask again.

Three workarounds existed before WebSockets:

SHORT POLLING
  The browser sends a new request every few seconds:
    setInterval(() => fetch('/api/messages'), 2000);

  Problem: Most requests return nothing. Each request opens and closes a TCP connection. At 500ms intervals with 10,000 users you are sending 20,000 HTTP requests per second for data that only changes occasionally.

LONG POLLING
  The server holds the request open until it has data to send. When it finally responds, the browser immediately sends another request:

    async function longPoll() {
      const res  = await fetch('/api/messages/wait');   // server holds for up to 30s
      const data = await res.json();
      process(data);
      longPoll();   // immediately open the next request
    }

  Better than short polling but still one HTTP round-trip per message. High latency for truly frequent updates and difficult to implement correctly on the server side.

SERVER-SENT EVENTS (SSE)
  The server sends a stream of text/event-stream data down an HTTP connection that never closes. The browser has built-in EventSource support:

    const source = new EventSource('/api/events');
    source.onmessage = e => console.log(e.data);

  SSE is unidirectional — only server→client. Good for notification feeds and live dashboards, but the browser cannot send messages back over the same channel.

THE WEBSOCKET UPGRADE
A WebSocket connection starts as a normal HTTP request, then upgrades:

  Client sends:
    GET /chat HTTP/1.1
    Upgrade: websocket
    Connection: Upgrade
    Sec-WebSocket-Key: <random base64>

  Server responds:
    HTTP/1.1 101 Switching Protocols
    Upgrade: websocket
    Connection: Upgrade
    Sec-WebSocket-Accept: <derived from key>

After the 101 response, the TCP connection switches to the WebSocket framing protocol. Both sides can now send frames at any time — no request-response cycle, no headers on every message, no connection-open/close overhead.

A WebSocket message frame adds only 2 to 14 bytes of overhead compared to hundreds of bytes of HTTP headers per request. For an application sending hundreds of small messages per second, that difference is significant.

WEBSOCKET CHARACTERISTICS
  Bidirectional     — both client and server can send messages at any time
  Persistent        — the TCP connection stays open for the life of the session
  Low overhead      — minimal framing, no HTTP headers on every message
  Low latency       — no connection setup time after the initial handshake
  Not HTTP          — after the upgrade, standard HTTP middleware does not run

WHEN TO USE WHAT
  HTTP REST          — CRUD operations (create, read, update, delete), one-off requests
  Server-Sent Events — server→client only: notifications, progress bars, live feeds
  WebSocket          — bidirectional, real-time: chat, collaborative editing, live games, presence indicators, instant data sync

The Secure Notes API currently uses HTTP REST for all CRUD and Redis pub/sub for cache invalidation between processes. This module adds WebSockets so changes are instantly delivered to every browser tab the user has open — no polling needed.

THE WEBSOCKET API (NATIVE BROWSER)
The browser has a built-in WebSocket constructor:

  const ws = new WebSocket('ws://localhost:3000');

  ws.onopen    = ()    => console.log('connected');
  ws.onmessage = (e)   => console.log('received:', e.data);
  ws.onerror   = (e)   => console.error('error', e);
  ws.onclose   = ()    => console.log('disconnected');

  ws.send(JSON.stringify({ type: 'hello', text: 'world' }));

The raw WebSocket API is low-level — you manage reconnection, rooms, namespaces, and message routing yourself. Socket.io wraps the raw API with rooms, namespaces, automatic reconnection, and fallback transport — which is why it is used in this module.`,
      quiz: [
        {
          question: 'What is the main limitation of Server-Sent Events compared to WebSockets?',
          options: [
            'Server-Sent Events require a special server framework — they cannot be used with Express',
            'Server-Sent Events are unidirectional — only the server can send messages; the browser cannot send messages back over the same channel',
            'Server-Sent Events cannot send binary data, only plain text',
            'Server-Sent Events open a new TCP connection on every message, defeating the purpose of streaming',
          ],
          answer: 1,
        },
        {
          question: 'What HTTP status code does the server return when accepting a WebSocket upgrade?',
          options: [
            '200 OK — the standard success response',
            '204 No Content — indicates the connection is now silent',
            '101 Switching Protocols — signals that both sides have switched to the WebSocket framing protocol',
            '301 Moved Permanently — redirects the client to the WebSocket endpoint',
          ],
          answer: 2,
        },
        {
          question: 'You are building a feature where the server pushes live stock prices to the browser every second. The browser never needs to send anything back. Which transport is most appropriate?',
          options: [
            'Short polling — simple to implement and works in every browser',
            'WebSocket — lowest latency and supports future bidirectional features',
            'Server-Sent Events — unidirectional server push with built-in browser support, perfectly suited for this case',
            'Long polling — holds the connection open until data arrives, reducing unnecessary requests',
          ],
          answer: 2,
        },
        {
          question: 'Why does WebSocket communication have lower overhead than HTTP polling once the connection is established?',
          options: [
            'WebSocket uses UDP instead of TCP, avoiding acknowledgement overhead',
            'Each WebSocket message frame adds only 2–14 bytes of overhead, while each HTTP request carries hundreds of bytes of headers',
            'WebSocket skips TLS encryption when running over a local network',
            'WebSocket messages are automatically compressed by the browser before sending',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 1,
        projectStepLabel: 'Compare polling vs WebSocket in the browser',
        prompt: 'Open your browser\'s DevTools Network tab and explore the difference between the two transports. In comments, record: (1) what a short-poll request looks like — URL, status, response size, frequency; (2) what a WebSocket upgrade request looks like — which headers change the protocol; (3) what individual WebSocket frames look like after the upgrade (check the Messages sub-tab).',
        starterCode: `// network-comparison.js — record your DevTools observations

// SHORT POLLING (simulate in the console)
// Paste this into the browser console on any HTTPS page:
// setInterval(() => fetch('/').then(r => r.text()).then(() => {}), 1000);
// Then observe the Network tab.

// SHORT POLLING OBSERVATIONS
// URL seen:
// HTTP method:
// Status code:
// Approx response size:
// How many requests per second:

// WEBSOCKET UPGRADE OBSERVATIONS
// (Visit a site that uses WebSockets, e.g. any Socket.io demo, and filter by "WS" in the Network tab)
// URL prefix (ws:// or wss://):
// Initial HTTP status code during handshake:
// Key request headers that signal the upgrade:
// Key response headers:

// WEBSOCKET MESSAGE FRAME OBSERVATIONS
// (In the Network tab, select the WS connection and open the Messages sub-tab)
// What does an outgoing (green arrow) frame look like?
// What does an incoming (red arrow) frame look like?
// Approximate size of each frame vs a full HTTP request:`,
        solution: `// network-comparison.js

// SHORT POLLING OBSERVATIONS
// URL seen: /api/messages (or whatever endpoint is polled)
// HTTP method: GET
// Status code: 200 OK
// Approx response size: 200–2000 bytes including full HTTP headers each time
// How many requests per second: 1 per interval (e.g. 1 per second with setInterval 1000)

// WEBSOCKET UPGRADE OBSERVATIONS
// URL prefix: wss:// (secure) or ws:// (plain text)
// Initial HTTP status code during handshake: 101 Switching Protocols
// Key request headers that signal the upgrade:
//   Upgrade: websocket
//   Connection: Upgrade
//   Sec-WebSocket-Key: <random base64 value>
// Key response headers:
//   Upgrade: websocket
//   Connection: Upgrade
//   Sec-WebSocket-Accept: <derived from the key>

// WEBSOCKET MESSAGE FRAME OBSERVATIONS
// Outgoing frame (green arrow): e.g. {"type":"message","text":"hello"} — ~30 bytes of payload
// Incoming frame (red arrow): e.g. {"type":"ack","id":42} — similarly small
// Frame size: 2–14 bytes of framing overhead + payload
//   vs a full HTTP request: 200–800 bytes of headers alone before any payload`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 2 — SOCKET.IO SERVER SETUP
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'ws-2',
      title: 'Lesson 2: Socket.io Server Setup',
      content: `Socket.io wraps WebSockets with rooms, namespaces, automatic reconnection, and an event-based API. It attaches to an existing HTTP server — the same server that handles your Express routes — so no second port is needed.

INSTALLING SOCKET.IO
  npm install socket.io

ATTACHING TO AN EXPRESS APP
Socket.io wraps the Node.js http.Server, not Express directly. Create the HTTP server explicitly, then pass it to Socket.io:

  // server.js
  const express = require('express');
  const { createServer } = require('http');
  const { Server } = require('socket.io');

  const app    = express();
  const server = createServer(app);     // http.Server wrapping Express
  const io     = new Server(server);    // Socket.io wrapping the HTTP server

  // Express routes work exactly as before
  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  // Socket.io connection handler
  io.on('connection', (socket) => {
    console.log('client connected:', socket.id);
  });

  server.listen(3000, () => console.log('server on port 3000'));

The server object — not app — calls listen(). The io instance will intercept the WebSocket upgrade requests that arrive on the same port as Express.

THE SOCKET OBJECT
When a client connects, Socket.io calls your io.on('connection') callback with a socket object. Each connected client gets a unique socket. The socket object is your interface to that one client:

  io.on('connection', (socket) => {
    console.log('connected:', socket.id);         // unique ID, e.g. "bFd3kX9q"

    socket.emit('welcome', { message: 'hello' }); // send to this client only

    socket.on('ping', () => {                      // listen for a custom event
      socket.emit('pong');
    });

    socket.on('disconnect', (reason) => {         // fires when the client leaves
      console.log('disconnected:', socket.id, reason);
    });
  });

EMITTING AND LISTENING
Socket.io uses named events. Both sides name the event and pass arbitrary data:

  // Server → one client
  socket.emit('eventName', data);

  // Server → all connected clients
  io.emit('eventName', data);

  // Server → all clients except the sender
  socket.broadcast.emit('eventName', data);

  // Listen for an event from the client
  socket.on('eventName', (data) => { ... });

Data can be any JSON-serialisable value: string, number, object, array.

ACKNOWLEDGEMENTS
Socket.io supports acknowledgements — the recipient can call a callback to confirm it received the message:

  // Client sends with an ack callback
  socket.emit('createNote', { text: 'hello' }, (response) => {
    console.log('server acknowledged:', response);
  });

  // Server listens and calls ack
  socket.on('createNote', (data, ack) => {
    // process data...
    ack({ status: 'saved', id: 123 });
  });

This is not built into raw WebSockets — Socket.io implements it on top.

NAMESPACES
Namespaces are like separate channels on the same Socket.io server. They share the same HTTP port but have isolated event spaces:

  const notesNsp = io.of('/notes');     // accessible at ws://host/notes
  const chatNsp  = io.of('/chat');      // accessible at ws://host/chat

  notesNsp.on('connection', (socket) => { ... });
  chatNsp.on('connection',  (socket) => { ... });

The default namespace is / — which is what io.on('connection', ...) uses. For the Secure Notes API, the default namespace is sufficient.

EXPORTING IO
To use io in route handlers and other modules, export it. The cleanest pattern is to initialise io in server.js and pass it via a module or attach it to app.locals:

  // server.js
  const io = new Server(server);
  app.set('io', io);   // accessible as req.app.get('io') in route handlers

  // notes.js route handler
  router.post('/', authenticate, async (req, res) => {
    const note = await db.createNote(req.user.id, req.body.text);
    req.app.get('io').emit('noteCreated', note);  // broadcast to all clients
    res.status(201).json(note);
  });`,
      quiz: [
        {
          question: 'Why does Socket.io attach to an http.Server rather than directly to the Express app?',
          options: [
            'Express does not support asynchronous middleware, so Socket.io needs direct server access',
            'Socket.io intercepts the WebSocket upgrade request at the HTTP server level, before Express routing runs — the http.Server is the right attachment point',
            'Socket.io requires a separate port from Express, and http.Server manages the port assignment',
            'The Express app does not emit the connection events that Socket.io needs to listen for',
          ],
          answer: 1,
        },
        {
          question: 'What is socket.id?',
          options: [
            'The user\'s database ID, set by Socket.io from the JWT token',
            'A unique string identifier assigned by Socket.io to each connected client for the lifetime of that connection',
            'The namespace path the client connected to',
            'The room the client was automatically placed in on connection',
          ],
          answer: 1,
        },
        {
          question: 'You call io.emit("update", data) versus socket.emit("update", data). What is the difference?',
          options: [
            'io.emit sends the event immediately; socket.emit queues it and sends it at the next tick',
            'io.emit sends to all connected clients; socket.emit sends to only the one client represented by that socket',
            'io.emit is used for server→client events; socket.emit is used for client→server events',
            'io.emit uses TCP; socket.emit uses UDP for lower latency',
          ],
          answer: 1,
        },
        {
          question: 'What is a Socket.io acknowledgement?',
          options: [
            'A system-level TCP acknowledgement that confirms the WebSocket frame was delivered',
            'An optional callback the event recipient calls to confirm it received and processed the message, implemented by Socket.io on top of the WebSocket protocol',
            'A server-side log entry that records when each event was received',
            'A retry mechanism that resends the event if no response is received within 5 seconds',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 2,
        projectStepLabel: 'Set up a Socket.io server on the existing Express app',
        prompt: 'Update server.js to wrap the Express app with http.createServer and attach Socket.io to it. In io.on("connection"), log the socket ID on connect and the reason on disconnect. Add a "ping" event handler that emits "pong" back to the same socket. Store the io instance with app.set("io", io) for use in route handlers.',
        starterCode: `// server.js (updated for Socket.io)
require('dotenv').config();
const express     = require('express');
const { createServer } = require('http');
const { Server }  = require('socket.io');
const helmet      = require('helmet');
const cors        = require('cors');

const authRouter  = require('./auth');
const notesRouter = require('./notes');
require('./pubsub');

const app    = express();
// 1. Create an http.Server from app
// 2. Create a Socket.io Server from the http.Server
// 3. Store io on app with app.set('io', io)

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health', async (req, res) => { /* ... existing health check ... */ });
app.use('/auth',      authRouter);
app.use('/api/notes', notesRouter);

// 4. Add io.on('connection') handler:
//    - log socket.id on connect
//    - handle 'ping' event → emit 'pong' back
//    - log socket.id and reason on 'disconnect'

// 5. server.listen (not app.listen)
const PORT = process.env.PORT || 3000;
// server.listen(PORT, () => console.log('Server on port', PORT));`,
        solution: `// server.js (updated for Socket.io)
require('dotenv').config();
const express          = require('express');
const { createServer } = require('http');
const { Server }       = require('socket.io');
const helmet           = require('helmet');
const cors             = require('cors');

const authRouter  = require('./auth');
const notesRouter = require('./notes');
require('./pubsub');

const app    = express();
const server = createServer(app);
const io     = new Server(server, { cors: { origin: process.env.CLIENT_ORIGIN || '*' } });

app.set('io', io);

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health', async (req, res) => {
  res.json({ status: 'ok' });
});
app.use('/auth',      authRouter);
app.use('/api/notes', notesRouter);

io.on('connection', (socket) => {
  console.log('socket connected:', socket.id);

  socket.on('ping', () => {
    socket.emit('pong');
  });

  socket.on('disconnect', (reason) => {
    console.log('socket disconnected:', socket.id, reason);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('Server on port', PORT));`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 3 — SOCKET.IO CLIENT
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'ws-3',
      title: 'Lesson 3: Socket.io Client',
      content: `The Socket.io client library runs in the browser and mirrors the server API exactly — same event names, same emit/on pattern, same acknowledgement callbacks. Once connected, sending or receiving a message is a single function call.

LOADING THE CLIENT LIBRARY
Socket.io automatically serves its client bundle at /socket.io/socket.io.js from the same server:

  <script src="/socket.io/socket.io.js"></script>

You can also install it as an npm package for bundled front-end projects:
  npm install socket.io-client

CONNECTING
  const socket = io();             // connects to the same origin
  const socket = io('http://localhost:3000');  // explicit server
  const socket = io('http://localhost:3000', { auth: { token: 'jwt-here' } });

The io() call returns a socket object. The connection happens asynchronously.

CONNECTION LIFECYCLE EVENTS
  socket.on('connect', () => {
    console.log('connected, id:', socket.id);
  });

  socket.on('disconnect', (reason) => {
    console.log('disconnected:', reason);
    // reasons: 'io server disconnect', 'transport close', 'ping timeout'
  });

  socket.on('connect_error', (err) => {
    console.error('connection error:', err.message);
  });

EMITTING AND LISTENING
  // Send an event to the server
  socket.emit('createNote', { text: 'my note' });

  // Send with an acknowledgement callback
  socket.emit('createNote', { text: 'my note' }, (response) => {
    console.log('saved with id:', response.id);
  });

  // Listen for an event from the server
  socket.on('noteUpdated', (note) => {
    renderNote(note);
  });

  // Listen once — handler is removed after first call
  socket.once('welcome', (data) => {
    console.log(data.message);
  });

DISCONNECTING
  socket.disconnect();   // close the connection from the client side

AUTOMATIC RECONNECTION
Socket.io clients reconnect automatically if the connection drops. The default settings retry with exponential backoff. You can observe this in the console when a server restarts — the client will reconnect within a few seconds.

Configure reconnection:
  const socket = io({
    reconnectionDelay:    1000,   // ms before first retry
    reconnectionDelayMax: 5000,   // max ms between retries
    reconnectionAttempts: 10,     // give up after 10 tries (Infinity = never give up)
  });

A COMPLETE BROWSER CLIENT EXAMPLE
  <!DOCTYPE html>
  <html lang="en">
  <head><title>Notes Client</title></head>
  <body>
    <ul id="notes-list"></ul>
    <input id="note-input" type="text" placeholder="New note" aria-label="New note text" />
    <button id="add-btn">Add note</button>

    <script src="/socket.io/socket.io.js"></script>
    <script>
      const socket = io();
      const list   = document.getElementById('notes-list');
      const input  = document.getElementById('note-input');

      socket.on('connect', () => {
        console.log('connected:', socket.id);
        socket.emit('requestNotes');
      });

      socket.on('notes', (notes) => {
        list.innerHTML = '';
        notes.forEach(note => {
          const li = document.createElement('li');
          li.textContent = note.text;
          list.appendChild(li);
        });
      });

      socket.on('noteCreated', (note) => {
        const li = document.createElement('li');
        li.textContent = note.text;
        list.appendChild(li);
      });

      document.getElementById('add-btn').addEventListener('click', () => {
        const text = input.value.trim();
        if (!text) return;
        socket.emit('createNote', { text }, (ack) => {
          console.log('note saved, id:', ack.id);
          input.value = '';
        });
      });
    </script>
  </body>
  </html>

COEXISTING WITH HTTP ROUTES
Socket.io and HTTP routes coexist on the same server. The browser can call fetch('/api/notes') and use socket.emit() on the same server — they just use different transport mechanisms. Use HTTP for CRUD operations (they fit the request-response model) and WebSocket for live events (server-pushed updates, presence).`,
      quiz: [
        {
          question: 'How is the Socket.io client bundle served to the browser when using the default server setup?',
          options: [
            'You must copy the bundle manually to your public folder and serve it as a static file',
            'Socket.io automatically serves the client bundle at /socket.io/socket.io.js from the same server port',
            'The browser downloads it directly from the Socket.io CDN — the server is not involved',
            'The client bundle is embedded in the initial HTML page by Socket.io middleware',
          ],
          answer: 1,
        },
        {
          question: 'What does socket.once("welcome", handler) do differently from socket.on("welcome", handler)?',
          options: [
            'socket.once sends a reply back to the server after the event is received; socket.on does not',
            'socket.once registers the handler for the first event of that name only, then removes it automatically; socket.on keeps listening for every future event',
            'socket.once is used for server-initiated events; socket.on is used for client-initiated events',
            'socket.once queues the handler to run on the next tick; socket.on runs it synchronously',
          ],
          answer: 1,
        },
        {
          question: 'A user\'s laptop goes to sleep, closing the network connection. What does the Socket.io client do when the laptop wakes up?',
          options: [
            'The client detects the closed connection and throws an error that the developer must handle manually',
            'The client remains in a disconnected state until the user refreshes the page',
            'The client automatically retries the connection with exponential backoff until it reconnects or exhausts its reconnectionAttempts',
            'The server pushes a reconnection invitation over the closed connection',
          ],
          answer: 2,
        },
        {
          question: 'You are building a notes app. Which operations should use HTTP REST and which should use WebSocket events?',
          options: [
            'Use WebSocket for everything — it is faster and replaces all need for HTTP',
            'Use HTTP for everything — WebSocket is only needed if you need sub-second latency',
            'Use HTTP REST for CRUD (create, read, update, delete notes) and WebSocket for server-pushed events (live updates when another tab or user changes a note)',
            'Use HTTP for reads and WebSocket for writes — the split maps to GET vs POST/PUT/DELETE',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 3,
        projectStepLabel: 'Build a minimal browser WebSocket client',
        prompt: 'Create public/client.html with a Socket.io client that connects on load, logs the socket ID on connect, sends a "ping" event, listens for "pong" and logs it, and disconnects when a Disconnect button is activated. Load the Socket.io client library from /socket.io/socket.io.js.',
        starterCode: `<!-- public/client.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>WebSocket Test Client</title>
</head>
<body>
  <h1>WebSocket Test</h1>
  <p id="status">Disconnected</p>
  <button id="ping-btn">Send Ping</button>
  <button id="disconnect-btn">Disconnect</button>
  <ul id="log" aria-live="polite" aria-label="Event log"></ul>

  <!-- Load Socket.io client from the server -->
  <script src="/socket.io/socket.io.js"></script>
  <script>
    const statusEl = document.getElementById('status');
    const logEl    = document.getElementById('log');

    function logEvent(text) {
      const li = document.createElement('li');
      li.textContent = text;
      logEl.appendChild(li);
    }

    // 1. Create a socket with io()
    // 2. On 'connect': update statusEl, log the socket.id
    // 3. On 'pong': log "pong received"
    // 4. On 'disconnect': update statusEl, log "disconnected"
    // 5. ping-btn: emit 'ping' event
    // 6. disconnect-btn: call socket.disconnect()
  </script>
</body>
</html>`,
        solution: `<!-- public/client.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>WebSocket Test Client</title>
</head>
<body>
  <h1>WebSocket Test</h1>
  <p id="status">Disconnected</p>
  <button id="ping-btn">Send Ping</button>
  <button id="disconnect-btn">Disconnect</button>
  <ul id="log" aria-live="polite" aria-label="Event log"></ul>

  <script src="/socket.io/socket.io.js"></script>
  <script>
    const statusEl = document.getElementById('status');
    const logEl    = document.getElementById('log');

    function logEvent(text) {
      const li = document.createElement('li');
      li.textContent = text;
      logEl.appendChild(li);
    }

    const socket = io();

    socket.on('connect', () => {
      statusEl.textContent = 'Connected: ' + socket.id;
      logEvent('connected — id: ' + socket.id);
    });

    socket.on('pong', () => {
      logEvent('pong received');
    });

    socket.on('disconnect', (reason) => {
      statusEl.textContent = 'Disconnected';
      logEvent('disconnected: ' + reason);
    });

    document.getElementById('ping-btn').addEventListener('click', () => {
      socket.emit('ping');
      logEvent('ping sent');
    });

    document.getElementById('disconnect-btn').addEventListener('click', () => {
      socket.disconnect();
    });
  </script>
</body>
</html>`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 4 — ROOMS AND BROADCASTING
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'ws-4',
      title: 'Lesson 4: Rooms and Broadcasting',
      content: `Broadcasting sends one message to many clients. Without rooms, you can only broadcast to all clients or to one specific client. Rooms let you group clients so you can target messages to everyone in a specific group — a user, a document, a chat channel.

THE FOUR EMISSION TARGETS
  socket.emit('event', data)              — this socket only
  io.emit('event', data)                  — all connected clients (every namespace)
  socket.broadcast.emit('event', data)    — all clients except this socket
  io.to('roomName').emit('event', data)   — all clients in a specific room

ROOMS
Every socket is automatically placed in its own room whose name equals socket.id. Beyond that, sockets join rooms explicitly:

  socket.join('room-name');    // join a room
  socket.leave('room-name');   // leave a room

  // Send to everyone in a room (including the sender)
  io.to('room-name').emit('event', data);

  // Send to everyone in a room except the sender
  socket.to('room-name').emit('event', data);

Rooms live in memory on the server. They are created when the first socket joins and destroyed when the last socket leaves. There is no setup step.

THE USER ROOM PATTERN FOR SECURE NOTES
Each user gets a room named after their user ID. When a note changes, we broadcast to that user's room — only sockets that belong to that user receive the update. When a user opens two tabs, both sockets join the same room and both receive updates.

  // On connection (after authentication):
  const userId = socket.data.userId;      // set during auth (covered next lesson)
  socket.join('user:' + userId);

  // When a note is created (from a route handler):
  io.to('user:' + ownerId).emit('noteCreated', note);

This is the core pattern that makes instant multi-tab sync work without sending data to the wrong user.

PRESENCE — WHO IS IN A ROOM
  // Count sockets in a room
  const sockets = await io.in('user:42').fetchSockets();
  const count   = sockets.length;

  // Check if any socket is in a room
  const inRoom = io.sockets.adapter.rooms.has('user:42');

BROADCASTING EVENTS FROM REST ROUTE HANDLERS
Route handlers are not socket event handlers — they handle HTTP requests. To broadcast from a route handler, use the io instance stored on app:

  router.post('/', authenticate, async (req, res) => {
    const note = await db.createNote(req.user.id, req.body.text);

    // Send to all of this user's open tabs
    req.app.get('io').to('user:' + req.user.id).emit('noteCreated', note);

    res.status(201).json(note);
  });

Notice that the REST endpoint still returns the note in the HTTP response (for the tab that made the request), and the socket event goes to all other tabs. The sending tab gets the note twice — once via HTTP and once via socket. Handle this in the client by checking if the note ID already exists before adding it to the list.

SENDING TO MULTIPLE ROOMS
  io.to('room1').to('room2').emit('event', data);

  // or
  io.to(['room1', 'room2']).emit('event', data);

ROOM MEMBERSHIP IS PROCESS-LOCAL
In a single-process server, rooms work perfectly. With multiple processes (PM2 cluster), Socket.io rooms only contain sockets connected to that process. A socket on process 1 cannot receive a room-targeted event emitted on process 2 — unless you use the Redis adapter. This is covered in Lesson 6.`,
      quiz: [
        {
          question: 'You want to send an event to all tabs the current user has open, without sending it to other users. What is the correct approach?',
          options: [
            'Call io.emit("event", data) — all clients receive it and filter out events that are not for them',
            'Loop over all connected sockets and call socket.emit() for each one that belongs to this user',
            'Have each of the user\'s sockets join a room named after their user ID, then emit to that room with io.to("user:" + userId)',
            'Store the socket IDs for the user in PostgreSQL and emit to each stored ID',
          ],
          answer: 2,
        },
        {
          question: 'What is the difference between io.to("room").emit() and socket.to("room").emit()?',
          options: [
            'io.to sends to all sockets in the room including the current socket; socket.to sends to all sockets in the room except the current socket',
            'io.to sends the event immediately; socket.to queues it and sends on the next tick',
            'io.to requires the room to have been created in advance; socket.to creates the room on first use',
            'They are identical — the two syntaxes are interchangeable aliases',
          ],
          answer: 0,
        },
        {
          question: 'A user creates a note via POST /api/notes. The route handler broadcasts a "noteCreated" event to the user\'s socket room. The user has two tabs open. What do the tabs receive?',
          options: [
            'Only the tab that sent the POST receives the event — the route handler\'s socket.emit targets the sender',
            'Both tabs receive the "noteCreated" socket event; the tab that made the POST also receives the note in the HTTP response body',
            'Neither tab receives the event — route handlers cannot emit socket events',
            'Both tabs receive the event but only the tab that made the POST receives the HTTP response',
          ],
          answer: 1,
        },
        {
          question: 'What happens to a room when the last socket in it leaves?',
          options: [
            'The room persists empty until the server restarts, in case new sockets rejoin',
            'Socket.io destroys the room automatically — rooms exist only as long as at least one socket is in them',
            'Socket.io emits a "roomEmpty" event to let the application clean up associated data',
            'The room must be manually deleted with io.deleteRoom("roomName") to free memory',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 4,
        projectStepLabel: 'Add user rooms and broadcast note events from routes',
        prompt: 'Update server.js: in the io.on("connection") handler, make each socket join the room "user:<userId>" using socket.data.userId (we will set this during auth in the next lesson — for now hardcode userId = 1 to test). Update the POST /api/notes route handler to emit "noteCreated" to the room "user:<ownerId>" using req.app.get("io").to(...).emit(). Also emit "noteDeleted" with the note ID on DELETE.',
        starterCode: `// server.js — add rooms and route broadcasts

// In io.on('connection'):
io.on('connection', (socket) => {
  // For now, use a hardcoded userId = 1 to test rooms
  // In the next lesson this will come from JWT auth
  const userId = 1;
  socket.data.userId = userId;
  // Join the user's room: 'user:<userId>'
  // Log: 'socket <id> joined room user:<userId>'
});

// In notes.js route handler for POST /:
router.post('/', authenticate, async (req, res) => {
  const note = await db.createNote(req.user.id, req.body.text);
  // Emit 'noteCreated' with the note to room 'user:<req.user.id>'
  res.status(201).json(note);
});

// In notes.js route handler for DELETE /:id:
router.delete('/:id', authenticate, async (req, res) => {
  const count = await db.deleteNote(req.params.id, req.user.id);
  if (!count) return res.status(404).json({ error: 'Not found' });
  // Emit 'noteDeleted' with { id: req.params.id } to room 'user:<req.user.id>'
  res.sendStatus(204);
});`,
        solution: `// server.js — rooms in connection handler
io.on('connection', (socket) => {
  const userId = socket.data.userId || 1;   // from auth middleware (Lesson 5)
  socket.join('user:' + userId);
  console.log('socket', socket.id, 'joined room user:' + userId);

  socket.on('ping', () => socket.emit('pong'));

  socket.on('disconnect', (reason) => {
    console.log('disconnected:', socket.id, reason);
  });
});

// notes.js — broadcast on write
router.post('/', authenticate, async (req, res) => {
  const note = await db.createNote(req.user.id, req.body.text);
  req.app.get('io').to('user:' + req.user.id).emit('noteCreated', note);
  res.status(201).json(note);
});

router.delete('/:id', authenticate, async (req, res) => {
  const count = await db.deleteNote(req.params.id, req.user.id);
  if (!count) return res.status(404).json({ error: 'Not found' });
  req.app.get('io').to('user:' + req.user.id).emit('noteDeleted', { id: req.params.id });
  res.sendStatus(204);
});`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 5 — AUTHENTICATING WEBSOCKET CONNECTIONS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'ws-5',
      title: 'Lesson 5: Authenticating WebSocket Connections',
      content: `The WebSocket upgrade request goes through Socket.io, not through Express middleware. That means authenticate middleware from your routes does not run automatically on WebSocket connections. You need to authenticate the socket separately — before any events are handled.

Socket.io has a middleware system that runs between the upgrade handshake and the connection event. If the middleware calls next(error), the connection is rejected with a 401 error.

SENDING THE TOKEN FROM THE BROWSER CLIENT
The Socket.io client can send data during the connection handshake via the auth option:

  const token = localStorage.getItem('accessToken');  // stored after login

  const socket = io({
    auth: { token }   // sent with the initial connection
  });

This auth object is available on the server as socket.handshake.auth.

THE SERVER-SIDE AUTHENTICATION MIDDLEWARE
  const jwt = require('jsonwebtoken');

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;

    if (!token) {
      return next(new Error('Authentication required'));
    }

    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      socket.data.userId = payload.sub;   // store on socket.data for route/event use
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  });

io.use() runs before any io.on('connection') handler. If next() is called with an error, the client receives a connect_error event and the connection is not established.

MULTIPLE MIDDLEWARE
You can stack multiple io.use() calls:

  io.use(rateLimitMiddleware);
  io.use(authMiddleware);     // runs second

They run in order. All must call next() for the connection to proceed.

ACCESSING THE AUTHENTICATED USER IN EVENT HANDLERS
Once socket.data.userId is set by the middleware, it is available in every event handler for that socket:

  io.on('connection', (socket) => {
    const userId = socket.data.userId;        // set during handshake
    socket.join('user:' + userId);            // join the authenticated user's room

    socket.on('requestNotes', async () => {
      const notes = await db.getNotesByOwner(userId);
      socket.emit('notes', notes);
    });
  });

HANDLING AUTH ERRORS ON THE CLIENT
When the server rejects the connection, the client receives connect_error:

  socket.on('connect_error', (err) => {
    if (err.message === 'Authentication required' ||
        err.message === 'Invalid token') {
      // Token is missing or expired — redirect to login
      window.location.href = '/login.html';
    }
  });

TOKEN REFRESH AND RECONNECTION
Access tokens expire (typically after 15 minutes). If a socket has been connected for longer than the token TTL and the user stays on the page, the token in the auth option is stale. When the socket reconnects (e.g. after a brief network drop), the middleware will reject the expired token.

The clean solution:
  1. Store the token in a variable (not just localStorage) and update it when you call /auth/refresh.
  2. Update the socket auth option before each reconnection:

  socket.on('connect_error', async (err) => {
    if (err.message === 'Invalid token') {
      const newToken = await refreshAccessToken();
      socket.auth.token = newToken;        // update auth for the next attempt
      // Socket.io will retry automatically with the updated token
    }
  });

COMPLETE SECURE SETUP
  // server.js — authentication middleware before connection handler

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error('Authentication required'));
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      socket.data.userId = String(payload.sub);
      next();
    } catch {
      next(new Error('Invalid token'));
    }
  });

  io.on('connection', (socket) => {
    socket.join('user:' + socket.data.userId);

    socket.on('requestNotes', async () => {
      const notes = await db.getNotesByOwner(socket.data.userId);
      socket.emit('notes', notes);
    });

    socket.on('disconnect', () => { /* cleanup if needed */ });
  });`,
      quiz: [
        {
          question: 'Why does Express\'s authenticate middleware not automatically protect WebSocket connections?',
          options: [
            'Socket.io uses a different HTTP method than Express supports',
            'The WebSocket upgrade request is handled by Socket.io before it reaches Express middleware, so Express middleware does not run on WebSocket connections',
            'JWT tokens cannot be transmitted over WebSocket connections',
            'Express middleware only runs once — it cannot be called on every WebSocket event',
          ],
          answer: 1,
        },
        {
          question: 'How does the Socket.io client send the JWT token to the server during the initial connection?',
          options: [
            'In the Authorization header of the WebSocket upgrade request',
            'As a query parameter in the WebSocket URL: ws://host?token=<jwt>',
            'In the auth option of the io() constructor: io({ auth: { token } })',
            'As the first event emitted after the connect event fires',
          ],
          answer: 2,
        },
        {
          question: 'The io.use() middleware calls next(new Error("Invalid token")). What happens to the client?',
          options: [
            'The client remains connected but receives an "error" event with the message',
            'The connection is rejected — the client receives a connect_error event and no connection event fires',
            'The client is disconnected after the first event it emits',
            'Socket.io retries the connection automatically until a valid token is provided',
          ],
          answer: 1,
        },
        {
          question: 'A user has been connected for 20 minutes when the network drops briefly. Their 15-minute access token is now expired. What should the client do when Socket.io tries to reconnect?',
          options: [
            'Nothing — Socket.io transparently refreshes the token using the refresh token stored in socket.data',
            'Redirect to the login page — expired tokens cannot be recovered',
            'Catch the connect_error with message "Invalid token", call the refresh endpoint to get a new access token, update socket.auth.token, and let Socket.io retry',
            'Send the refresh token in socket.auth instead of the access token and let the server handle the exchange',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 5,
        projectStepLabel: 'Add JWT authentication middleware to Socket.io',
        prompt: 'Replace the hardcoded userId = 1 from Lesson 4. Add an io.use() middleware that reads socket.handshake.auth.token, verifies it with jwt.verify(), stores the userId as a string in socket.data.userId, and calls next(new Error("Authentication required")) or next(new Error("Invalid token")) on failure. Update the connection handler to use socket.data.userId for the room join.',
        starterCode: `// server.js — Socket.io authentication middleware
const jwt = require('jsonwebtoken');

// Add io.use() BEFORE io.on('connection')
io.use((socket, next) => {
  // 1. Read token from socket.handshake.auth
  // 2. If no token, next(new Error('Authentication required'))
  // 3. Try jwt.verify with process.env.JWT_SECRET
  // 4. Store String(payload.sub) in socket.data.userId
  // 5. Call next()
  // 6. If jwt.verify throws, next(new Error('Invalid token'))
});

io.on('connection', (socket) => {
  // Use socket.data.userId (now set by the middleware above)
  socket.join('user:' + socket.data.userId);
  console.log('authenticated socket', socket.id, 'userId:', socket.data.userId);

  socket.on('ping', () => socket.emit('pong'));
  socket.on('disconnect', (reason) => console.log('disconnected:', socket.id, reason));
});`,
        solution: `// server.js — Socket.io authentication middleware
const jwt = require('jsonwebtoken');

io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) return next(new Error('Authentication required'));
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    socket.data.userId = String(payload.sub);
    next();
  } catch {
    next(new Error('Invalid token'));
  }
});

io.on('connection', (socket) => {
  socket.join('user:' + socket.data.userId);
  console.log('authenticated socket', socket.id, 'userId:', socket.data.userId);

  socket.on('ping', () => socket.emit('pong'));
  socket.on('disconnect', (reason) => console.log('disconnected:', socket.id, reason));
});`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 6 — THE REDIS ADAPTER
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'ws-6',
      title: 'Lesson 6: Scaling with the Redis Adapter',
      content: `Socket.io stores room memberships and socket state in memory. That memory is local to one process. If you run two server instances (PM2 cluster, two Railway dynos, or two Docker containers), each process only knows about the sockets connected to it.

THE MULTI-PROCESS PROBLEM
  Process 1 receives a POST /api/notes from Alice.
  It calls: io.to('user:42').emit('noteCreated', note)
  But the io on Process 1 only knows about sockets connected to Process 1.
  If Alice's second tab is connected to Process 2, it never receives the event.

THE REDIS ADAPTER
The Redis adapter replaces Socket.io's in-memory room store with Redis pub/sub. When one process emits to a room, it publishes a message to Redis. All processes subscribe to the same Redis channel and re-emit the event locally to any sockets in that room.

The application code does not change — io.to('user:42').emit() works identically whether you have one process or twenty.

INSTALLING THE ADAPTER
  npm install @socket.io/redis-adapter

WIRING IT UP
  // server.js
  const { createAdapter } = require('@socket.io/redis-adapter');
  const redis = require('./redis');

  const pubClient = redis;                   // existing ioredis client
  const subClient = redis.duplicate();       // dedicated subscriber connection

  io.adapter(createAdapter(pubClient, subClient));

That is the entire change. No modifications to connection handlers, event handlers, or route handlers.

HOW IT WORKS UNDER THE HOOD
  1. When io.to('user:42').emit('noteCreated', note) is called on Process 1:
     - The adapter serialises the message and publishes it to a Redis channel (socket.io#/#user:42#)
  2. All processes subscribe to that channel.
  3. Each process's adapter receives the message and emits it locally to any sockets in room user:42.
  4. The browser client connected to Process 2 receives the event as if it had been emitted locally.

STICKY SESSIONS
Stateful transports (the WebSocket upgrade) require that after the initial HTTP handshake, all subsequent requests from the same client reach the same server process. This is called session affinity or sticky sessions.

If you use Socket.io's default configuration (WebSocket as the primary transport with an HTTP long-polling fallback), you need sticky sessions at the load balancer level to ensure the HTTP polling requests hit the same process as the WebSocket connection. Without them, Socket.io falls back to long polling, which breaks when the HTTP polling requests are routed to a different process than the WebSocket.

Configuration options:
  OPTION 1 — Use WebSocket only (disable polling):
    new Server(server, { transports: ['websocket'] })
    // No polling means no routing concern. Clients that cannot do WebSocket fail.

  OPTION 2 — Enable sticky sessions at the load balancer:
    - Railway: not supported on the free tier (use option 1)
    - Nginx: ip_hash directive
    - AWS ALB: use the AWSALB sticky session cookie
    - PM2 cluster + nginx: nginx ip_hash is the simplest path

For most projects, disabling polling (option 1) is the right call — all modern browsers support WebSocket.

DISABLING POLLING IN PRODUCTION
  const io = new Server(server, {
    transports: ['websocket'],
    cors: { origin: process.env.CLIENT_ORIGIN || '*' },
  });

  // Client must also specify transports:
  const socket = io({ transports: ['websocket'] });

CONFIRMING THE ADAPTER WORKS
Add a debug log in the connection handler and start two processes manually (not as PM2 cluster — just two separate terminal windows on different ports) to observe that events emitted on port 3000 arrive at a client connected to port 3001.`,
      quiz: [
        {
          question: 'Without the Redis adapter, what happens when io.to("user:42").emit("noteCreated", note) runs on Process 1 in a two-process cluster?',
          options: [
            'The event is emitted to all sockets in room "user:42" across all processes — Socket.io handles this automatically',
            'The event is emitted only to sockets connected to Process 1; sockets in the same room on Process 2 do not receive it',
            'Socket.io queues the event and delivers it when both processes synchronise their room state',
            'Process 1 forwards the event to Process 2 using Node.js inter-process communication',
          ],
          answer: 1,
        },
        {
          question: 'The Redis adapter uses two ioredis connections — pubClient and subClient. Why are two connections needed?',
          options: [
            'ioredis does not support both reading and writing on the same connection',
            'One connection publishes messages (emitting events); the other subscribes to receive messages — a Redis connection in subscribe mode cannot send regular commands',
            'The adapter uses one connection per process and each process has two connections for redundancy',
            'pubClient handles string keys while subClient handles hash keys — the two data types require separate connections',
          ],
          answer: 1,
        },
        {
          question: 'What is a sticky session (session affinity) and why does Socket.io need it in some configurations?',
          options: [
            'A sticky session stores the JWT token on the server so the client does not need to send it on every request',
            'A sticky session keeps a WebSocket connection open indefinitely without the standard 60-second timeout',
            'A sticky session ensures all HTTP requests from the same client reach the same server process — required when Socket.io uses HTTP long polling as a fallback, since polling requests must reach the same process as the WebSocket',
            'A sticky session replicates socket data between processes so the Redis adapter is not needed',
          ],
          answer: 2,
        },
        {
          question: 'You are deploying to Railway on the free tier which does not support sticky sessions. What is the simplest way to make Socket.io work correctly?',
          options: [
            'Disable the Redis adapter — it is incompatible with Railway\'s free tier',
            'Disable HTTP long-polling transport and use WebSocket-only: new Server(server, { transports: [\'websocket\'] })',
            'Set a very long polling interval so clients rarely switch processes between polls',
            'Store session state in PostgreSQL so any process can reconstruct a session for an incoming poll',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 6,
        projectStepLabel: 'Install and wire the Redis adapter',
        prompt: 'Install @socket.io/redis-adapter. In server.js, import createAdapter, create a subClient by duplicating the existing Redis client, and call io.adapter(createAdapter(pubClient, subClient)). Also configure the io server with transports: ["websocket"] so sticky sessions are not required. Test that the server still starts and accepts connections.',
        starterCode: `// server.js — add Redis adapter
// npm install @socket.io/redis-adapter

const { createAdapter } = require('@socket.io/redis-adapter');
const redis = require('./redis');

// pubClient  — the existing redis instance
// subClient  — a duplicate for subscribing

const app    = express();
const server = createServer(app);
const io     = new Server(server, {
  // 1. Set transports to ['websocket'] only
  cors: { origin: process.env.CLIENT_ORIGIN || '*' },
});

// 2. Create subClient by duplicating redis
// 3. Call io.adapter(createAdapter(pubClient, subClient))

app.set('io', io);`,
        solution: `// server.js — Redis adapter wired up
const { createAdapter } = require('@socket.io/redis-adapter');
const redis = require('./redis');

const app       = express();
const server    = createServer(app);
const io        = new Server(server, {
  transports: ['websocket'],
  cors: { origin: process.env.CLIENT_ORIGIN || '*' },
});

const subClient = redis.duplicate();
io.adapter(createAdapter(redis, subClient));

app.set('io', io);`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 7 — BUILDING A REAL-TIME FEATURE
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'ws-7',
      title: 'Lesson 7: Building a Real-Time Feature',
      content: `The infrastructure is in place. This lesson builds two concrete real-time features on top of it: a live online-user count and instant note synchronisation across multiple browser tabs.

FEATURE 1 — LIVE ONLINE USER COUNT
Show everyone a count of how many users are currently connected.

SERVER:
  // Track unique users (not sockets — one user can have multiple tabs)
  async function getOnlineCount() {
    const rooms = io.sockets.adapter.rooms;
    // Count rooms that match the 'user:' prefix pattern
    let count = 0;
    for (const [name] of rooms) {
      if (name.startsWith('user:')) count++;
    }
    return count;
  }

  io.on('connection', async (socket) => {
    socket.join('user:' + socket.data.userId);

    // Broadcast updated count to everyone when someone connects
    const count = await getOnlineCount();
    io.emit('onlineCount', count);

    socket.on('disconnect', async () => {
      const updatedCount = await getOnlineCount();
      io.emit('onlineCount', updatedCount);
    });
  });

CLIENT:
  socket.on('onlineCount', (count) => {
    document.getElementById('online-count').textContent = count + ' online';
  });

NOTE: With the Redis adapter, io.sockets.adapter.rooms only reflects the rooms on the current process. For a true cross-process count use Redis SCARD or a pub/sub count message.

FEATURE 2 — INSTANT NOTE SYNC ACROSS TABS
When any tab creates or deletes a note, all other tabs update immediately.

SERVER (route handlers — already set up in Lesson 4):
  router.post('/', authenticate, async (req, res) => {
    const note = await db.createNote(req.user.id, req.body.text);
    req.app.get('io').to('user:' + req.user.id).emit('noteCreated', note);
    res.status(201).json(note);
  });

  router.delete('/:id', authenticate, async (req, res) => {
    const count = await db.deleteNote(req.params.id, req.user.id);
    if (!count) return res.status(404).json({ error: 'Not found' });
    req.app.get('io').to('user:' + req.user.id).emit('noteDeleted', { id: req.params.id });
    res.sendStatus(204);
  });

CLIENT — AVOIDING DOUBLE-ADD
The tab that sends the POST request gets the note twice: once in the HTTP response and once in the socket event. Deduplicate with the note ID:

  const renderedIds = new Set();

  function renderNote(note) {
    if (renderedIds.has(note.id)) return;    // already shown
    renderedIds.add(note.id);
    const li = document.createElement('li');
    li.dataset.id = note.id;
    li.textContent = note.text;
    notesList.appendChild(li);
  }

  // On HTTP response from POST:
  const note = await res.json();
  renderNote(note);

  // On socket event (fires for all tabs including the one that created it):
  socket.on('noteCreated', (note) => {
    renderNote(note);  // no-op for the creating tab, real update for other tabs
  });

  socket.on('noteDeleted', ({ id }) => {
    renderedIds.delete(id);
    document.querySelector('[data-id="' + id + '"]')?.remove();
  });

FEATURE 3 — "USER IS TYPING" INDICATOR
Typing indicators show when another user is composing a message in a shared document or chat. They are ephemeral — they should disappear quickly if the user stops typing.

CLIENT:
  let typingTimeout;

  noteInput.addEventListener('input', () => {
    socket.emit('typing', { docId: currentDocId });
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => socket.emit('stopTyping', { docId: currentDocId }), 1500);
  });

  socket.on('userTyping',     ({ userId }) => showTypingIndicator(userId));
  socket.on('userStopTyping', ({ userId }) => hideTypingIndicator(userId));

SERVER:
  socket.on('typing', ({ docId }) => {
    socket.to('doc:' + docId).emit('userTyping',     { userId: socket.data.userId });
  });
  socket.on('stopTyping', ({ docId }) => {
    socket.to('doc:' + docId).emit('userStopTyping', { userId: socket.data.userId });
  });

Note the use of socket.to() — this sends to everyone in the room except the sender. The user does not need to see their own typing indicator.

THE COMPLETE CLIENT FOR REAL-TIME NOTES
  <ul id="notes-list" aria-live="polite" aria-label="Notes — updates live"></ul>
  <span id="online-count" aria-live="polite"></span>

  socket.on('connect', async () => {
    const res   = await fetch('/api/notes', { headers: { Authorization: 'Bearer ' + token } });
    const notes = await res.json();
    notes.forEach(renderNote);
  });

  socket.on('noteCreated', renderNote);
  socket.on('noteDeleted', ({ id }) => {
    renderedIds.delete(id);
    document.querySelector('[data-id="' + id + '"]')?.remove();
  });
  socket.on('onlineCount', (n) => {
    document.getElementById('online-count').textContent = n + ' online';
  });`,
      quiz: [
        {
          question: 'The browser tab that creates a note receives the note twice — once in the HTTP response and once from the socket event. What is the correct way to handle this?',
          options: [
            'Do not emit the socket event for the tab that made the request — only emit to other sockets',
            'Have the client ignore all socket events for the first 500ms after a POST to give HTTP time to respond first',
            'Track rendered note IDs in a Set and check before adding — if the ID is already in the Set, skip the socket event',
            'Return a 204 No Content from the POST so the creating tab never gets the note in the HTTP response',
          ],
          answer: 2,
        },
        {
          question: 'You emit a "userTyping" event with socket.to("doc:5").emit(...) instead of io.to("doc:5").emit(...). What is the effect?',
          options: [
            'No difference — socket.to and io.to are identical when emitting to a room',
            'socket.to sends to everyone in the room except the current socket; io.to sends to everyone including the current socket — the user does not see their own typing indicator',
            'socket.to is faster because it does not go through the Redis adapter',
            'socket.to sends to the room asynchronously; io.to sends synchronously',
          ],
          answer: 1,
        },
        {
          question: 'A user has two browser tabs open. They create a note in Tab 1. Tab 2 should update instantly. Trace the event path: who sends what to where?',
          options: [
            'Tab 1 emits "createNote" over WebSocket; the server saves it and emits "noteCreated" to the user\'s room; both tabs receive it; Tab 1 deduplicates using the note ID',
            'Tab 1 uses HTTP POST to create the note; the server emits "noteCreated" to the user\'s room; both tabs receive it; Tab 1 deduplicates using the note ID',
            'Tab 1 uses HTTP POST; the server saves it and also saves the note to Redis; Tab 2 polls Redis every second to detect new notes',
            'Tab 1 uses HTTP POST; the server uses PostgreSQL NOTIFY to push the update; Tab 2 receives it via a PostgreSQL LISTEN subscription',
          ],
          answer: 1,
        },
        {
          question: 'Why should a typing indicator use a 1–2 second timeout to clear itself rather than relying solely on a "stopTyping" event from the client?',
          options: [
            'The WebSocket protocol does not guarantee delivery of the final event before the connection closes',
            'If the user\'s browser crashes or the connection drops, the "stopTyping" event is never sent — the timeout ensures the indicator disappears even if the final event is lost',
            'Typing indicators must be cleared before the user\'s next keystroke or they overlap visually',
            'The 1–2 second timeout prevents the server from receiving too many typing events per second',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 7,
        projectStepLabel: 'Add the live online-user count and instant note sync',
        prompt: 'In server.js, implement getOnlineCount() that counts user: rooms and broadcasts "onlineCount" to all clients on every connect and disconnect. In the browser client (public/client.html), handle "noteCreated" and "noteDeleted" events using a Set to deduplicate by note ID, and display the online count in a live region.',
        starterCode: `// server.js — live count and note sync

function getOnlineCount() {
  const rooms = io.sockets.adapter.rooms;
  let count = 0;
  // Count rooms whose name starts with 'user:'
  return count;
}

io.on('connection', async (socket) => {
  socket.join('user:' + socket.data.userId);

  // Broadcast updated count to everyone (io.emit)
  const count = getOnlineCount();
  io.emit('onlineCount', count);

  socket.on('disconnect', () => {
    // Broadcast updated count again
  });
});

// ─────────────────────────────────────
// public/client.html — add to the existing script

const renderedIds = new Set();

function renderNote(note) {
  // Skip if already rendered
  // Create li with data-id attribute, textContent = note.text
  // Append to #notes-list
}

// Handle 'noteCreated' socket event
// Handle 'noteDeleted' socket event (remove element, delete from Set)
// Handle 'onlineCount' socket event (update #online-count element)`,
        solution: `// server.js — live count and note sync
function getOnlineCount() {
  const rooms = io.sockets.adapter.rooms;
  let count = 0;
  for (const [name] of rooms) {
    if (name.startsWith('user:')) count++;
  }
  return count;
}

io.on('connection', (socket) => {
  socket.join('user:' + socket.data.userId);
  io.emit('onlineCount', getOnlineCount());

  socket.on('disconnect', () => {
    io.emit('onlineCount', getOnlineCount());
  });
});

// ─────────────────────────────────────
// public/client.html
const renderedIds = new Set();

function renderNote(note) {
  if (renderedIds.has(note.id)) return;
  renderedIds.add(note.id);
  const li = document.createElement('li');
  li.dataset.id = note.id;
  li.textContent = note.text;
  document.getElementById('notes-list').appendChild(li);
}

socket.on('noteCreated', renderNote);

socket.on('noteDeleted', ({ id }) => {
  renderedIds.delete(id);
  document.querySelector('[data-id="' + id + '"]')?.remove();
});

socket.on('onlineCount', (n) => {
  document.getElementById('online-count').textContent = n + ' online';
});`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 8 — PRODUCTION CONCERNS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'ws-8',
      title: 'Lesson 8: Production Concerns',
      content: `A Socket.io server that works in development needs several additional considerations before it is production-ready: CORS, event rate limiting, payload size limits, heartbeat tuning, error handling, and graceful shutdown.

CORS FOR SOCKET.IO
Socket.io has its own CORS configuration separate from the Express cors() middleware. Configure it in the Server constructor:

  const io = new Server(server, {
    transports: ['websocket'],
    cors: {
      origin:  process.env.CLIENT_ORIGIN || 'http://localhost:5173',
      methods: ['GET', 'POST'],
    },
  });

For multiple allowed origins:
  const allowedOrigins = process.env.CLIENT_ORIGIN
    ? process.env.CLIENT_ORIGIN.split(',')
    : ['http://localhost:5173'];

  const io = new Server(server, {
    transports: ['websocket'],
    cors: { origin: allowedOrigins },
  });

RATE LIMITING SOCKET EVENTS
Clients can emit events very rapidly. Without rate limiting, a malicious client can flood the server. Use an in-memory counter per socket (simpler than Redis for per-socket limits):

  io.use((socket, next) => {
    let count = 0;
    const resetInterval = setInterval(() => { count = 0; }, 1000);  // reset per second

    const originalEmit = socket.emit.bind(socket);
    socket.onAny(() => {
      count++;
      if (count > 20) {
        socket.disconnect(true);   // forcibly disconnect the abusive client
        clearInterval(resetInterval);
      }
    });

    socket.on('disconnect', () => clearInterval(resetInterval));
    next();
  });

MAX PAYLOAD SIZE
Limit how large incoming event payloads can be:

  const io = new Server(server, {
    maxHttpBufferSize: 1e6,   // 1 MB per message (default is 1 MB)
  });

Clients sending payloads above this limit are automatically disconnected.

HEARTBEAT CONFIGURATION
Socket.io uses a ping/pong heartbeat to detect dead connections. The defaults work for most cases; tune them if you are on a network with high latency or frequent sleep/wake cycles:

  const io = new Server(server, {
    pingTimeout:  20000,   // ms to wait for pong before disconnecting (default: 20000)
    pingInterval: 25000,   // ms between pings (default: 25000)
  });

Increase pingTimeout on high-latency connections (mobile, slow networks).

ERROR HANDLING IN EVENT HANDLERS
An uncaught error in an io.on('connection') handler crashes the Node.js process. Wrap async event handlers:

  socket.on('requestNotes', async () => {
    try {
      const notes = await db.getNotesByOwner(socket.data.userId);
      socket.emit('notes', notes);
    } catch (err) {
      console.error('requestNotes error:', err);
      socket.emit('error', { message: 'Failed to load notes' });
    }
  });

GRACEFUL SHUTDOWN
Close the Socket.io server cleanly alongside PostgreSQL and Redis:

  process.on('SIGTERM', async () => {
    // 1. Stop accepting new HTTP connections
    server.close();

    // 2. Disconnect all sockets
    io.close(() => {
      console.log('Socket.io closed');
    });

    // 3. Close Redis and database
    redis.disconnect();
    await pool.end();

    process.exit(0);
  });

PRODUCTION CHECKLIST
  [ ] Socket.io CORS origin set via environment variable (not *)
  [ ] transports: ['websocket'] to avoid sticky session requirement
  [ ] io.use() auth middleware rejects unauthenticated connections
  [ ] maxHttpBufferSize set to a sensible limit
  [ ] Async event handlers wrapped in try/catch
  [ ] Error events sent back to the client on failure (never expose stack traces)
  [ ] Graceful shutdown: io.close() before process.exit()
  [ ] Redis adapter installed when running multiple processes
  [ ] CLIENT_ORIGIN environment variable documented in .env.example
  [ ] WebSocket connections visible in /health or a monitoring dashboard

ENVIRONMENT VARIABLES FOR WEBSOCKETS
Add to .env.example:
  # WebSockets
  CLIENT_ORIGIN=http://localhost:5173   # comma-separated for multiple origins

Add to .gitignore: .env (already there) — CLIENT_ORIGIN is not secret, but keeping all configuration in one place is good practice.`,
      quiz: [
        {
          question: 'You set cors: { origin: "*" } in the Socket.io Server constructor. What is the security concern?',
          options: [
            'The wildcard disables TLS, sending all WebSocket data unencrypted',
            'Any website can connect to your Socket.io server and emit events as if it were your front-end, enabling cross-site WebSocket hijacking',
            'The wildcard pattern causes Socket.io to skip JWT authentication for connections from unknown origins',
            'Wildcard CORS prevents the browser from sending cookies with the WebSocket upgrade request',
          ],
          answer: 1,
        },
        {
          question: 'An async event handler throws an uncaught error. What happens to the Node.js process?',
          options: [
            'Socket.io catches the error automatically and emits it back to the client',
            'The error is logged and the socket is silently disconnected',
            'The uncaught promise rejection can crash the Node.js process — async handlers must have try/catch',
            'Node.js quarantines the failing socket and continues serving other connections',
          ],
          answer: 2,
        },
        {
          question: 'What does the pingTimeout setting control?',
          options: [
            'How long the server waits before sending the next ping to a connected client',
            'How long the server waits for a pong response after sending a ping — if pong does not arrive within this time, the connection is considered dead and closed',
            'How long the client waits before reconnecting after a disconnection',
            'The maximum time a WebSocket connection can stay open before being recycled',
          ],
          answer: 1,
        },
        {
          question: 'What is the correct shutdown order when a SIGTERM is received?',
          options: [
            'process.exit(0) first, then close everything — the OS cleans up open connections',
            'Close Redis, then close the database, then close Socket.io, then call server.close()',
            'server.close() to stop accepting connections, then io.close() to disconnect sockets, then disconnect Redis and close the database pool, then process.exit()',
            'Send a "serverShutdown" event to all clients, wait 5 seconds, then process.exit()',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 8,
        projectStepLabel: 'Production-harden the Socket.io server',
        prompt: 'Update server.js with: (1) CLIENT_ORIGIN-based CORS config supporting comma-separated origins; (2) maxHttpBufferSize: 1e6; (3) try/catch around all async socket event handlers with socket.emit("error", ...) on failure; (4) io.close() added to the SIGTERM handler before Redis and pool shutdown. Update .env.example with CLIENT_ORIGIN.',
        starterCode: `// server.js — production hardening

// 1. CORS from environment variable (support comma-separated origins)
const allowedOrigins = process.env.CLIENT_ORIGIN
  ? // split by comma
  : ['http://localhost:5173'];

const io = new Server(server, {
  transports: ['websocket'],
  maxHttpBufferSize: /* 1 MB */,
  cors: { origin: allowedOrigins },
});

// 2. Wrap async socket event handlers
io.on('connection', (socket) => {
  socket.join('user:' + socket.data.userId);

  socket.on('requestNotes', async () => {
    // try/catch: get notes, emit 'notes'; on error emit 'error' with message
  });
});

// 3. Updated SIGTERM handler
process.on('SIGTERM', async () => {
  server.close();
  // io.close() with callback
  redis.disconnect();
  await pool.end();
  process.exit(0);
});`,
        solution: `// server.js — production hardening

const allowedOrigins = process.env.CLIENT_ORIGIN
  ? process.env.CLIENT_ORIGIN.split(',')
  : ['http://localhost:5173'];

const io = new Server(server, {
  transports: ['websocket'],
  maxHttpBufferSize: 1e6,
  cors: { origin: allowedOrigins },
});

io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) return next(new Error('Authentication required'));
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    socket.data.userId = String(payload.sub);
    next();
  } catch {
    next(new Error('Invalid token'));
  }
});

io.on('connection', (socket) => {
  socket.join('user:' + socket.data.userId);
  io.emit('onlineCount', getOnlineCount());

  socket.on('requestNotes', async () => {
    try {
      const notes = await db.getNotesByOwner(socket.data.userId);
      socket.emit('notes', notes);
    } catch (err) {
      console.error('requestNotes error:', err);
      socket.emit('error', { message: 'Failed to load notes' });
    }
  });

  socket.on('disconnect', () => {
    io.emit('onlineCount', getOnlineCount());
  });
});

process.on('SIGTERM', async () => {
  server.close();
  io.close(() => console.log('Socket.io closed'));
  redis.disconnect();
  await pool.end();
  process.exit(0);
});

// .env.example addition:
// CLIENT_ORIGIN=http://localhost:5173`,
      },
    },
  ],
};

window.websocketsModule = websocketsModule;
