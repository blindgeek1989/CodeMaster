'use strict';

const dockerModule = {
  id: 'docker',
  title: 'Docker & Containers',
  description: 'Docker packages an application and everything it needs to run — the runtime, libraries, configuration — into a container that behaves identically on every machine. No more "works on my laptop." This module builds up from first principles: what containers are, how to write a Dockerfile, how to manage multi-service stacks with Docker Compose, and how to build production-ready images that are small, secure, and deployable anywhere.',
  objectives: [
    'Explain what a container is, how it differs from a virtual machine, and why the difference matters',
    'Write a Dockerfile for a Node.js application following layer-caching best practices',
    'Build an image, run a container with port mapping and environment variables, and inspect logs',
    'Write a docker-compose.yml that runs the Node.js app alongside PostgreSQL and Redis',
    'Use named volumes to persist PostgreSQL data across container restarts',
    'Use a bind mount so code changes are reflected inside a running development container without a rebuild',
    'Write a multi-stage Dockerfile that produces a minimal, secure production image',
    'Push an image to GitHub Container Registry and configure a deployment platform to pull it',
  ],
  goals: [
    'Run docker build and docker run on the Secure Notes API and confirm the app responds on the mapped port',
    'Start the full three-service stack (app, postgres, redis) with one docker compose up command',
    'Stop and restart the stack and confirm notes created before the restart are still in the database',
    'Edit a source file and confirm the change is reflected inside the running development container without rebuilding',
    'Build a multi-stage image and confirm the final image size is under 150 MB',
    'Run docker run as a non-root user and confirm the container starts correctly',
    'Push the image to ghcr.io and pull it back in a fresh terminal to confirm it works',
    'Add a HEALTHCHECK to the Dockerfile and confirm docker ps shows the container status as healthy',
  ],
  project: {
    name: 'Dockerized Secure Notes API',
    description: 'Package the full Secure Notes stack — Node.js API, PostgreSQL, and Redis — into a Docker Compose application that any developer can start with one command.',
  },
  lessons: [
    // ─────────────────────────────────────────────────────────────────
    // LESSON 1 — WHAT IS DOCKER?
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'docker-1',
      title: 'Lesson 1: What Is Docker?',
      content: `Before Docker, shipping software reliably meant either shipping the whole machine (expensive virtual machines) or accepting that "it works on my laptop" was a real and regular problem. Docker solved this by packaging an application together with its environment into a container.

THE PROBLEM DOCKER SOLVES
  Developer's laptop:  Node.js 20, PostgreSQL 15, Redis 7
  Staging server:      Node.js 18, PostgreSQL 14, Redis 6
  Production server:   Node.js 16, PostgreSQL 13, Redis 5

A subtle API difference between Node.js 16 and Node.js 20 causes a bug in production that never appeared locally. Finding it costs hours. Docker prevents this: the container carries its own Node.js version and the app always runs against the same runtime everywhere.

CONTAINERS VS VIRTUAL MACHINES
Virtual machines emulate entire hardware. Each VM runs its own operating system kernel, using gigabytes of RAM and minutes to start.

Containers share the host's operating system kernel. They are isolated processes — each has its own filesystem, networking, and process space — but they start in milliseconds and use megabytes instead of gigabytes.

  Virtual Machine:
    Host OS → Hypervisor → Guest OS → App
    Size: 2–20 GB
    Start time: 30–120 seconds

  Container:
    Host OS → Docker Engine → App
    Size: 10–200 MB
    Start time: under 1 second

Containers are not as isolated as VMs — they share the kernel — but for the vast majority of application workloads, that is an acceptable tradeoff for the speed and size benefit.

IMAGES AND CONTAINERS
An image is a read-only template — a snapshot of a filesystem. A container is a running instance of an image. The relationship is like a class and an object in programming: one image can run as many containers as you need.

  docker pull node:20-alpine       # download an image from Docker Hub
  docker run node:20-alpine        # create and start a container from the image
  docker run node:20-alpine        # start a second container from the same image

Each container is independent — changes in one do not affect the other, and stopping one does not affect the other.

THE LAYER MODEL
Images are built in layers. Each instruction in a Dockerfile adds a layer. Layers are cached: if a layer has not changed, Docker reuses the cached version instead of rebuilding it.

  FROM node:20-alpine      # Layer 1: base image
  WORKDIR /app             # Layer 2: set working directory
  COPY package*.json ./    # Layer 3: copy package files
  RUN npm ci               # Layer 4: install dependencies (SLOW — cached if package*.json unchanged)
  COPY . .                 # Layer 5: copy application code
  CMD ["node", "server.js"] # Layer 6: set start command

If you change server.js, only layers 5 and 6 are invalidated. Layer 4 (npm ci) is reused from cache — your 30-second npm install becomes instant.

If you copy application code before package*.json, any code change invalidates the npm ci cache and runs the full install every time. Layer ordering is the most important Dockerfile optimisation.

DOCKER TERMINOLOGY
  Image         — the read-only template (blueprint)
  Container     — a running instance of an image
  Dockerfile    — the recipe for building an image
  Docker Hub    — the public registry where official images live (hub.docker.com)
  Registry      — any server that stores and serves images
  Tag           — a version label on an image: node:20-alpine, node:latest
  Volume        — persistent storage that outlives containers
  Network       — a virtual network connecting containers
  Docker Compose — a tool for defining and running multi-container applications

INSTALLING DOCKER
Windows (Docker Desktop — requires WSL2):
  1. Navigate to docs.docker.com/desktop/install/windows-install
  2. Download and run the Docker Desktop installer
  3. Restart your computer
  4. Open Docker Desktop and wait for the whale icon in the system tray to show "Docker Desktop is running"

Mac (Docker Desktop):
  1. Navigate to docs.docker.com/desktop/install/mac-install
  2. Choose the chip version (Apple Silicon or Intel)
  3. Run the .dmg installer

Verify the installation:
  docker --version        # Docker version 25.0.0, build abc1234
  docker run hello-world  # downloads a test image and prints a confirmation message`,
      quiz: [
        {
          question: 'What is the key difference between a container and a virtual machine?',
          options: [
            'Containers run on Windows; virtual machines run on Linux',
            'Virtual machines emulate entire hardware and run a full guest OS; containers share the host OS kernel and isolate only the application and its dependencies',
            'Containers are permanent; virtual machines are temporary and deleted when stopped',
            'Virtual machines are open source; containers require a commercial licence',
          ],
          answer: 1,
        },
        {
          question: 'What is a Docker image?',
          options: [
            'A running process managed by the Docker engine',
            'A screenshot of a container\'s filesystem taken for backup purposes',
            'A read-only template that describes the filesystem and configuration; a container is a running instance of an image',
            'A compressed archive of an application\'s source code uploaded to Docker Hub',
          ],
          answer: 2,
        },
        {
          question: 'Your Dockerfile copies all application code before running npm ci. You change one line in server.js and rebuild. What happens?',
          options: [
            'Only the changed layer and all layers after it are invalidated — Docker rebuilds from npm ci onwards, running the full install again',
            'Docker detects only the changed file and rebuilds that single file\'s layer',
            'Docker reuses all layers because the package.json did not change',
            'Docker rebuilds the entire image from scratch every time any file changes',
          ],
          answer: 0,
        },
        {
          question: 'You run docker run node:20-alpine twice. What do you get?',
          options: [
            'An error — a second container cannot start while the first is still running',
            'Two independent containers both based on the same image, with separate filesystems and process spaces',
            'The same container restarted — Docker reuses existing containers rather than creating new ones',
            'One container that is twice as large as a single-instance container',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 1,
        projectStepLabel: 'Run your first containers',
        prompt: 'Install Docker Desktop and confirm it is running. Then run three commands and record each command and its output: (1) docker run hello-world to confirm Docker works; (2) docker run --rm node:20-alpine node --version to run a one-off Node.js command inside a container without installing Node.js locally; (3) docker images to list the images now on your machine.',
        starterCode: `// docker-first-steps.js — record commands and output

// COMMAND 1: docker run hello-world
// Command:
// Output (key line):

// COMMAND 2: run node --version inside a container
// Command: docker run --rm node:20-alpine node --version
// (--rm removes the container automatically after it exits)
// Output:

// COMMAND 3: list local images
// Command:
// Output (how many images, what names and tags):

// QUESTION: The node:20-alpine image was not on your machine before command 2.
// Where did Docker get it from, and how can you tell from the output?`,
        solution: `// docker-first-steps.js

// COMMAND 1: docker run hello-world
// Command: docker run hello-world
// Output: "Hello from Docker! This message shows that your installation appears to be working correctly."

// COMMAND 2: node --version inside a container
// Command: docker run --rm node:20-alpine node --version
// Output: v20.x.x  (whatever the current Node 20 patch version is)

// COMMAND 3: list local images
// Command: docker images
// Output: lists hello-world and node:20-alpine with their sizes, IDs, and creation dates

// QUESTION: Where did Docker get node:20-alpine?
// Docker pulled it from Docker Hub (hub.docker.com) automatically.
// You can tell because the output of command 2 shows "Unable to find image 'node:20-alpine' locally"
// followed by "Pulling from library/node" before the version number appears.`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 2 — WRITING A DOCKERFILE
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'docker-2',
      title: 'Lesson 2: Writing a Dockerfile',
      content: `A Dockerfile is a text file that describes how to build your application image layer by layer. Every line is an instruction. Docker reads the file top to bottom, executes each instruction, and saves the result as a new image layer.

THE INSTRUCTIONS YOU WILL USE MOST
  FROM       — sets the base image (the starting point)
  WORKDIR    — sets the working directory for subsequent instructions
  COPY       — copies files from the build context (your project directory) into the image
  RUN        — runs a shell command and commits the result as a layer
  ENV        — sets an environment variable
  EXPOSE     — documents which port the container listens on (does not publish it)
  CMD        — the default command to run when a container starts
  ENTRYPOINT — like CMD but harder to override — use CMD for most applications

A DOCKERFILE FOR THE SECURE NOTES API
  # Dockerfile
  FROM node:20-alpine

  # Set the working directory inside the container
  WORKDIR /app

  # Copy package files FIRST (before source code)
  # This makes npm ci cacheable — only reruns when package files change
  COPY package.json package-lock.json ./

  # Install production dependencies only
  RUN npm ci --omit=dev

  # Now copy application code
  # This layer is invalidated on every code change, but npm ci above is not
  COPY . .

  # Document the port (does not publish it — that happens at docker run)
  EXPOSE 3000

  # Start the application
  CMD ["node", "server.js"]

THE .dockerignore FILE
Like .gitignore, .dockerignore lists files and directories that the COPY instruction should skip. Without it, COPY . . would copy node_modules (100MB+) into the image before you install them fresh with npm ci.

  # .dockerignore
  node_modules
  .env
  .git
  *.log
  coverage
  .nyc_output

Always ignore:
  node_modules  — reinstalled inside the container by npm ci
  .env          — secrets must come from environment variables at runtime, not baked into the image
  .git          — not needed inside the container

BUILDING THE IMAGE
  docker build -t notes-api:latest .

  -t notes-api:latest  — tag: imagename:version
  .                    — build context: the current directory

The build context is the directory Docker sends to the Docker engine. Keep it small — large contexts slow down every build. .dockerignore reduces context size.

Watch the layer output:
  [1/5] FROM node:20-alpine            — base image (cached after first build)
  [2/5] WORKDIR /app                   — cached
  [3/5] COPY package.json ...          — cached if package files unchanged
  [4/5] RUN npm ci --omit=dev          — cached if package files unchanged (FAST!)
  [5/5] COPY . .                       — invalidated on code change
  exporting to image                   — a few milliseconds

RUNNING THE IMAGE
  # Map port 3000 on the host to port 3000 in the container
  docker run -p 3000:3000 notes-api:latest

  # Pass environment variables
  docker run -p 3000:3000 \
    -e DATABASE_URL=postgres://user:pass@host/db \
    -e JWT_SECRET=mysecret \
    notes-api:latest

  # Read environment from a file (use this locally — never commit .env)
  docker run -p 3000:3000 --env-file .env notes-api:latest

CHOOSING THE RIGHT BASE IMAGE
  node:20          — full Debian, ~1 GB — slow to pull, unnecessary for most apps
  node:20-slim     — Debian without build tools, ~200 MB — good default
  node:20-alpine   — Alpine Linux, ~40 MB — smallest, requires testing (uses musl libc)

Alpine is used throughout this module. Some native Node.js addons (bcrypt, sharp) may require a build step on Alpine. Pure-JS packages (bcryptjs, used in this project) work fine.

USEFUL DOCKER BUILD COMMANDS
  docker build -t name:tag .          # build
  docker images                       # list all local images
  docker rmi name:tag                 # remove an image
  docker image prune                  # remove dangling (untagged) images
  docker history name:tag             # show image layers and sizes`,
      quiz: [
        {
          question: 'Why should COPY package.json package-lock.json come before COPY . . in a Dockerfile?',
          options: [
            'npm ci requires package.json to exist before any other files are present in the working directory',
            'Placing package files first allows Docker to cache the npm ci layer — it only reruns when package files change, not on every code change',
            'Docker cannot process package.json if application code is copied first',
            'The node_modules directory must be created before source files are copied',
          ],
          answer: 1,
        },
        {
          question: 'What does EXPOSE 3000 in a Dockerfile do?',
          options: [
            'It binds port 3000 on the host machine to the container so the app is immediately accessible',
            'It is documentation only — it records which port the container listens on but does not publish the port; publishing happens at docker run -p',
            'It opens a firewall rule on the host to allow traffic on port 3000',
            'It configures the Node.js server to listen on port 3000 as an environment variable',
          ],
          answer: 1,
        },
        {
          question: 'Your .dockerignore is missing node_modules. You run COPY . . What happens?',
          options: [
            'Docker ignores node_modules automatically because it detects the npm ci instruction above',
            'The entire node_modules directory (potentially hundreds of MB) is copied into the image, inflating its size and potentially overwriting the freshly installed modules from npm ci',
            'The build fails because Docker cannot copy node_modules across filesystem boundaries',
            'node_modules is copied but Docker deduplicates it with the version installed by npm ci',
          ],
          answer: 1,
        },
        {
          question: 'What is the difference between CMD and ENTRYPOINT?',
          options: [
            'CMD runs at build time; ENTRYPOINT runs at container start time',
            'CMD sets the default command and can be overridden when running the container; ENTRYPOINT sets a fixed executable that is always run — CMD becomes its arguments',
            'CMD is for shell commands; ENTRYPOINT is for executable binaries',
            'They are identical — CMD and ENTRYPOINT can be used interchangeably',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 2,
        projectStepLabel: 'Write and build a Dockerfile for the Secure Notes API',
        prompt: 'Create a Dockerfile for the Secure Notes API: use node:20-alpine, set WORKDIR /app, copy package files first, run npm ci --omit=dev, copy the rest of the source, expose port 3000, and set CMD to start the server. Create a .dockerignore that excludes node_modules, .env, and .git. Build the image with docker build -t notes-api:dev . and confirm it succeeds.',
        starterCode: `# Dockerfile
# 1. Start FROM node:20-alpine
# 2. Set WORKDIR /app
# 3. COPY package.json and package-lock.json
# 4. RUN npm ci --omit=dev
# 5. COPY the rest of the source (.)
# 6. EXPOSE 3000
# 7. CMD ["node", "server.js"]

# .dockerignore
# List the directories and files to exclude from the build context`,
        solution: `# Dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --omit=dev

COPY . .

EXPOSE 3000

CMD ["node", "server.js"]

# ─────────────────────────────────────
# .dockerignore
node_modules
.env
.git
*.log
coverage`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 3 — RUNNING AND INSPECTING CONTAINERS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'docker-3',
      title: 'Lesson 3: Running and Inspecting Containers',
      content: `Building an image is only half the job. This lesson covers running containers with the right options and inspecting them when something goes wrong.

DOCKER RUN — THE FULL COMMAND
  docker run [options] image [command]

Common options:
  -p host:container       — publish a port (8080:3000 maps host 8080 to container 3000)
  -e KEY=VALUE            — set an environment variable
  --env-file FILE         — load environment variables from a file
  -d                      — detached: run in the background, print the container ID
  --name myapp            — give the container a name instead of a random one
  --rm                    — automatically remove the container when it exits
  -v host:container       — mount a volume or bind mount (covered in Lesson 5)
  --network NAME          — attach to a named Docker network

RUNNING THE NOTES API
  # Foreground (you see logs directly, Ctrl+C stops it)
  docker run -p 3000:3000 --env-file .env notes-api:dev

  # Detached (runs in background)
  docker run -d -p 3000:3000 --env-file .env --name notes notes-api:dev

  # Test it
  curl http://localhost:3000/health

MANAGING RUNNING CONTAINERS
  docker ps                      # list running containers
  docker ps -a                   # list all containers (including stopped)
  docker logs notes              # print log output
  docker logs -f notes           # follow logs (like tail -f)
  docker stop notes              # send SIGTERM, then SIGKILL after 10s
  docker kill notes              # send SIGKILL immediately
  docker rm notes                # remove a stopped container
  docker stop notes && docker rm notes  # stop and remove in one step

RUNNING A COMMAND INSIDE A CONTAINER
  # Open an interactive shell inside a running container
  docker exec -it notes sh

  # Run a one-off command
  docker exec notes node -e "console.log(process.version)"

  # Open a shell in a NEW container (useful for debugging an image)
  docker run --rm -it notes-api:dev sh

The -it flags stand for --interactive --tty — they allocate a pseudo-terminal so the shell is interactive.

INSPECTING CONTAINERS
  docker inspect notes           # JSON: full container config, networking, mounts
  docker stats notes             # live CPU/memory/network usage (like top for containers)
  docker diff notes              # files changed since container started

COPYING FILES TO AND FROM CONTAINERS
  docker cp notes:/app/server.js ./server-from-container.js   # container → host
  docker cp ./newfile.js notes:/app/newfile.js                # host → container

This is useful for one-off debugging. For regular development, use bind mounts (Lesson 5).

CONTAINER LIFECYCLE
  Created → Running → Stopped → Removed

  docker create   — create without starting
  docker start    — start a stopped container
  docker stop     — stop gracefully (SIGTERM)
  docker restart  — stop and start
  docker rm       — remove a stopped container
  docker rm -f    — force-remove a running container

UNDERSTANDING EXIT CODES
  0  — container exited normally (CMD completed)
  1  — application error (Node.js threw an uncaught exception)
  137 — killed by SIGKILL (OOM killer or docker kill)
  143 — killed by SIGTERM (docker stop)

  docker ps -a    # check exit codes in the STATUS column
  docker logs mycontainer  # see the last output before crash`,
      quiz: [
        {
          question: 'You run docker run -d -p 3000:3000 --name api notes-api:dev. How do you see the application logs?',
          options: [
            'They are printed to the terminal because -d streams logs while running detached',
            'docker logs api — the -d flag runs the container in the background; logs are accessed separately with docker logs',
            'docker inspect api --logs — the inspect command retrieves stored log output',
            'Logs are only available inside the container at /var/log/app.log',
          ],
          answer: 1,
        },
        {
          question: 'What does docker exec -it api sh do?',
          options: [
            'It creates a new container named "sh" based on the "api" image',
            'It runs sh inside the already-running container named "api" with an interactive terminal, giving you a shell inside the container',
            'It executes the api container\'s CMD inside a new sh shell on the host',
            'It stops the api container and opens a debugging shell with the container\'s filesystem mounted',
          ],
          answer: 1,
        },
        {
          question: 'A container exits with code 137. What does this indicate?',
          options: [
            'The application ran successfully and exited with 137 as a custom status code',
            'The container was killed with SIGKILL — either by docker kill, by the OOM killer because it used too much memory, or by docker stop after the graceful timeout expired',
            'The container could not start because port 3000 was already in use on the host',
            'The image was corrupt and the container failed to initialise',
          ],
          answer: 1,
        },
        {
          question: 'What is the difference between docker stop and docker kill?',
          options: [
            'docker stop removes the container; docker kill only halts it temporarily',
            'docker stop sends SIGTERM (giving the application time to shut down gracefully) then SIGKILL after 10 seconds; docker kill sends SIGKILL immediately with no grace period',
            'docker stop works on running containers; docker kill works on stopped ones to force-remove them',
            'They are identical — both send SIGTERM and wait for the container to exit',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 3,
        projectStepLabel: 'Run, inspect, and debug the Secure Notes API container',
        prompt: 'Run the notes-api:dev image in detached mode with --name notes, map port 3000:3000, and pass DATABASE_URL and JWT_SECRET via --env-file. Run docker logs notes to see startup output, docker ps to confirm it is running, and docker exec -it notes sh to open a shell inside the container. Navigate to /app and list the files. Record each command and its output.',
        starterCode: `// container-commands.js — record your commands and observations

// STEP 1: Run the container in detached mode
// Command:
// Output (container ID):

// STEP 2: Confirm it is running
// Command: docker ps
// Output (STATUS column):

// STEP 3: See startup logs
// Command: docker logs notes
// Key output lines:

// STEP 4: Open a shell inside the running container
// Command: docker exec -it notes sh
// Inside the container:
//   - What does 'pwd' return?
//   - What does 'ls' return?
//   - What does 'node --version' return?
//   - Type 'exit' to leave the shell

// STEP 5: Stop and remove the container
// Commands:`,
        solution: `// container-commands.js

// STEP 1: Run the container in detached mode
// Command: docker run -d -p 3000:3000 --env-file .env --name notes notes-api:dev
// Output: a64f8e2c1b9a...  (a 64-character container ID)

// STEP 2: Confirm it is running
// Command: docker ps
// Output: CONTAINER ID  IMAGE           STATUS        PORTS                    NAMES
//         a64f8e2c1b9a  notes-api:dev  Up 3 seconds  0.0.0.0:3000->3000/tcp   notes

// STEP 3: See startup logs
// Command: docker logs notes
// Output: Redis connected
//         Server on port 3000

// STEP 4: Open a shell inside the running container
// Command: docker exec -it notes sh
// pwd → /app  (the WORKDIR set in the Dockerfile)
// ls  → Dockerfile  node_modules  package.json  server.js  ...
// node --version → v20.x.x
// exit

// STEP 5: Stop and remove the container
// docker stop notes
// docker rm notes
// (or combined: docker rm -f notes)`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 4 — DOCKER COMPOSE
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'docker-4',
      title: 'Lesson 4: Docker Compose',
      content: `The Secure Notes API needs three things to run: the Node.js application, PostgreSQL, and Redis. Starting them in separate terminals and linking them manually works once. Docker Compose defines the entire stack in a single YAML file so you start everything with one command.

WHAT DOCKER COMPOSE DOES
Docker Compose reads docker-compose.yml, creates a private network for the services, starts them in dependency order, and streams their logs to your terminal. When you press Ctrl+C, it stops all services.

A COMPOSE FILE FOR THE SECURE NOTES STACK
  # docker-compose.yml
  version: '3.9'

  services:
    db:
      image: postgres:16-alpine
      environment:
        POSTGRES_USER:     notes_user
        POSTGRES_PASSWORD: notes_pass
        POSTGRES_DB:       notes_db
      volumes:
        - postgres_data:/var/lib/postgresql/data
      healthcheck:
        test: ["CMD-SHELL", "pg_isready -U notes_user -d notes_db"]
        interval: 5s
        timeout: 5s
        retries: 5

    redis:
      image: redis:7-alpine
      healthcheck:
        test: ["CMD", "redis-cli", "ping"]
        interval: 5s
        timeout: 3s
        retries: 5

    api:
      build: .
      ports:
        - "3000:3000"
      environment:
        NODE_ENV:      development
        DATABASE_URL:  postgres://notes_user:notes_pass@db:5432/notes_db
        REDIS_URL:     redis://redis:6379
        JWT_SECRET:    dev-secret-change-in-production
      depends_on:
        db:
          condition: service_healthy
        redis:
          condition: service_healthy

  volumes:
    postgres_data:

SERVICES
Each service is a container. Services can reference each other by their service name — db, redis, api — as hostnames within the shared network. That is why DATABASE_URL uses @db:5432 instead of @localhost:5432.

DEPENDS_ON WITH HEALTH CHECKS
depends_on: { db: { condition: service_healthy } } tells Compose to wait until the db service passes its healthcheck before starting the api. Without this, the Node.js app may try to connect to PostgreSQL before PostgreSQL is ready to accept connections.

VOLUMES IN COMPOSE
The postgres_data named volume persists the database data directory across container restarts. If you run docker compose down, the volume survives. Only docker compose down -v removes it.

RUNNING COMPOSE
  # Start all services (foreground — logs stream to the terminal)
  docker compose up

  # Start in background
  docker compose up -d

  # Build images before starting (use after a code change)
  docker compose up --build

  # Stop all services and remove containers
  docker compose down

  # Stop and remove containers AND volumes (deletes database data)
  docker compose down -v

  # Restart one service (after a code change, without rebuilding)
  docker compose restart api

VIEWING LOGS
  docker compose logs            # all services
  docker compose logs api        # one service
  docker compose logs -f api     # follow logs

RUNNING ONE-OFF COMMANDS
  # Run migrations inside the api container
  docker compose exec api node migrate.js

  # Open a psql prompt inside the db container
  docker compose exec db psql -U notes_user -d notes_db

ENVIRONMENT FILES IN COMPOSE
Instead of hardcoding secrets in docker-compose.yml, use an .env file at the same level:

  # .env (never commit this)
  POSTGRES_PASSWORD=supersecretpassword
  JWT_SECRET=anothersecretkey

  # docker-compose.yml
  environment:
    POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    JWT_SECRET: ${JWT_SECRET}

Compose automatically reads .env and substitutes variables. The pattern is similar to dotenv in Node.js.`,
      quiz: [
        {
          question: 'The api service sets DATABASE_URL to postgres://notes_user:notes_pass@db:5432/notes_db. Why is the hostname "db" instead of "localhost"?',
          options: [
            'PostgreSQL does not listen on localhost — it always uses a named hostname',
            'Docker Compose creates a private network where each service is reachable by its service name — the api container reaches PostgreSQL at the hostname "db"',
            '"db" is an alias for 127.0.0.1 that Docker sets in the container\'s /etc/hosts file',
            'The DATABASE_URL format requires a service name rather than an IP address for security',
          ],
          answer: 1,
        },
        {
          question: 'You run docker compose down. The database container stops. You run docker compose up again. Are the notes still in the database?',
          options: [
            'No — docker compose down removes all container data including the database',
            'Yes — the postgres_data named volume is not removed by docker compose down; it persists and is reattached when the db container starts again',
            'It depends on whether the api service shut down cleanly before the db container stopped',
            'Only if you ran docker compose stop instead of docker compose down — stop preserves data, down does not',
          ],
          answer: 1,
        },
        {
          question: 'What does depends_on: { db: { condition: service_healthy } } do?',
          options: [
            'It restarts the api service if the db service crashes',
            'It waits until the db service passes its healthcheck before starting the api service, preventing connection errors during startup',
            'It shares environment variables from the db service with the api service automatically',
            'It configures the api to retry the database connection every 5 seconds if it fails',
          ],
          answer: 1,
        },
        {
          question: 'You change a line in server.js and want to run the updated code. Which command rebuilds the api image and restarts only that service?',
          options: [
            'docker compose restart api — this detects file changes and triggers a rebuild',
            'docker compose up --build api — rebuilds the api image and recreates only the api container',
            'docker compose reload api — this command reloads changed files without a container restart',
            'docker compose build api && docker compose start api — the two commands must be run separately',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 4,
        projectStepLabel: 'Write docker-compose.yml for the full Secure Notes stack',
        prompt: 'Create docker-compose.yml with three services: db (postgres:16-alpine with POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB environment variables and a postgres_data volume), redis (redis:7-alpine), and api (built from the current directory, port 3000:3000, DATABASE_URL and REDIS_URL pointing to the other services, depends_on with service_healthy conditions). Run docker compose up and confirm all three services start and the API health check returns ok.',
        starterCode: `# docker-compose.yml
version: '3.9'

services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER:     notes_user
      POSTGRES_PASSWORD: notes_pass
      POSTGRES_DB:       notes_db
    volumes:
      - postgres_data:/var/lib/postgresql/data
    # Add a healthcheck that runs pg_isready

  redis:
    image: redis:7-alpine
    # Add a healthcheck that runs redis-cli ping

  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      NODE_ENV:     development
      DATABASE_URL: # postgres://notes_user:notes_pass@db:5432/notes_db
      REDIS_URL:    # redis://redis:6379
      JWT_SECRET:   dev-secret-change-in-production
    # depends_on with service_healthy conditions for db and redis

volumes:
  postgres_data:`,
        solution: `# docker-compose.yml
version: '3.9'

services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER:     notes_user
      POSTGRES_PASSWORD: notes_pass
      POSTGRES_DB:       notes_db
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U notes_user -d notes_db"]
      interval: 5s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 3s
      retries: 5

  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      NODE_ENV:     development
      DATABASE_URL: postgres://notes_user:notes_pass@db:5432/notes_db
      REDIS_URL:    redis://redis:6379
      JWT_SECRET:   dev-secret-change-in-production
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_healthy

volumes:
  postgres_data:`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 5 — VOLUMES AND BIND MOUNTS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'docker-5',
      title: 'Lesson 5: Volumes and Bind Mounts',
      content: `Containers are ephemeral — their filesystem is temporary and disappears when the container is removed. For data that must outlive the container (database files, uploaded files), Docker provides two persistence mechanisms: named volumes and bind mounts.

NAMED VOLUMES
A named volume is a Docker-managed storage area on the host. Docker creates it, manages its location, and cleans it up when you explicitly delete it.

  # In docker-compose.yml
  services:
    db:
      volumes:
        - postgres_data:/var/lib/postgresql/data

  volumes:
    postgres_data:   # declare the volume at the top level

The first time the db container starts, Docker creates the postgres_data volume and PostgreSQL initialises its data directory there. On every subsequent start, the existing data is reused.

  # List volumes
  docker volume ls

  # Inspect a volume (shows the actual path on the host)
  docker volume inspect postgres_data

  # Remove a volume (DATA IS GONE)
  docker volume rm postgres_data

BIND MOUNTS
A bind mount maps a directory from the host filesystem directly into the container. Changes on either side are immediately visible on the other.

  # Mount the current directory into /app in the container
  docker run -v $(pwd):/app notes-api:dev

  # In docker-compose.yml (development override)
  api:
    volumes:
      - .:/app                      # bind mount — host source changes appear in container instantly
      - /app/node_modules           # anonymous volume — keep the container's node_modules

The second volume entry — /app/node_modules — is a trick: it declares an anonymous volume at that path, which prevents the host bind mount from overwriting the node_modules installed inside the container during the image build.

BIND MOUNTS FOR DEVELOPMENT
Bind mounts enable a development workflow where you edit code on your host and the changes are reflected inside the container immediately — without rebuilding the image. Use this with a process manager like nodemon:

  # Dockerfile.dev (development-only)
  FROM node:20-alpine
  WORKDIR /app
  COPY package.json package-lock.json ./
  RUN npm ci
  COPY . .
  CMD ["npx", "nodemon", "server.js"]

  # docker-compose.dev.yml (development override)
  services:
    api:
      build:
        context: .
        dockerfile: Dockerfile.dev
      volumes:
        - .:/app
        - /app/node_modules
      environment:
        NODE_ENV: development

Run the development stack:
  docker compose -f docker-compose.yml -f docker-compose.dev.yml up

NAMED VOLUME VS BIND MOUNT — CHOOSING
  Named volume:
    - Database data, uploaded files, generated certificates
    - Data that only the container needs to access
    - Works identically on all platforms (Mac, Linux, Windows)

  Bind mount:
    - Source code during development
    - Configuration files you want to edit on the host and test immediately
    - Log files you want to access from the host

VOLUME PITFALLS
  Permissions: Container processes run as a specific user (often root by default).
  If the container writes files to a bind-mounted host directory, those files are owned by the container's UID, which may not match your host user.

  Solution: match UIDs or use a named volume for data that only the container writes.

  Mac performance: Bind mounts on macOS are slower than on Linux because of the macOS filesystem translation layer. For large projects with many files (like node_modules), use a named volume instead of a bind mount.`,
      quiz: [
        {
          question: 'You run docker compose down and then docker compose up again. The postgres_data named volume is still present. What does the database contain?',
          options: [
            'Nothing — docker compose down deletes all container data',
            'The same data as before the restart — named volumes persist across docker compose down and are reattached when the container starts',
            'An empty database — PostgreSQL reinitialises the data directory on every container start',
            'Only data committed in the last transaction before the shutdown',
          ],
          answer: 1,
        },
        {
          question: 'Why do bind mount development setups add - /app/node_modules as a second volume entry?',
          options: [
            'It speeds up npm install by caching the modules on the host',
            'The bind mount would overwrite the container\'s /app directory including its node_modules; the anonymous volume at /app/node_modules masks that path so the container\'s installed modules are preserved',
            'Docker requires all subdirectories to be explicitly listed when using bind mounts',
            'It prevents nodemon from watching node_modules for changes',
          ],
          answer: 1,
        },
        {
          question: 'Which storage type is better for database files that only the container needs to access?',
          options: [
            'Bind mount — it gives you direct access to the files from the host for backup purposes',
            'Named volume — Docker manages it, it works identically on all platforms, and it does not expose data directory internals to the host filesystem',
            'Tmpfs — storing the database in memory makes it faster',
            'No volume — databases should use the container\'s writable layer for maximum performance',
          ],
          answer: 1,
        },
        {
          question: 'You edit server.js on your host machine while a development container is running with a bind mount. What happens inside the container?',
          options: [
            'Nothing — the container took a snapshot of the file at startup and uses that version',
            'The change is visible inside the container immediately because the bind mount maps the host directory directly into the container filesystem',
            'The container detects the change and automatically restarts to load the new code',
            'The file change is queued and applied the next time the container is restarted',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 5,
        projectStepLabel: 'Add a development bind mount and test persistence',
        prompt: 'Create docker-compose.dev.yml that extends docker-compose.yml: override the api service to use a bind mount (. → /app) with a node_modules exclusion volume and use nodemon (CMD ["npx", "nodemon", "server.js"]). Start the dev stack with docker compose -f docker-compose.yml -f docker-compose.dev.yml up. Edit a log message in server.js and confirm the change appears in the running container without a rebuild. Then run docker compose down, run docker compose up again, and confirm previously created notes are still in the database.',
        starterCode: `# docker-compose.dev.yml
version: '3.9'

services:
  api:
    # Override build to use Dockerfile.dev (or add nodemon to CMD inline)
    command: ["npx", "nodemon", "server.js"]
    volumes:
      # 1. Bind mount: map the current directory to /app
      # 2. Anonymous volume: prevent overwriting /app/node_modules
    environment:
      NODE_ENV: development

# No need to redeclare volumes: or other services — they are inherited
# from docker-compose.yml when using -f`,
        solution: `# docker-compose.dev.yml
version: '3.9'

services:
  api:
    command: ["npx", "nodemon", "server.js"]
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      NODE_ENV: development

# Start with:
# docker compose -f docker-compose.yml -f docker-compose.dev.yml up

# To test persistence:
# 1. Create a note via POST /api/notes
# 2. Run: docker compose down
# 3. Run: docker compose up
# 4. GET /api/notes — the note should still be there (postgres_data volume preserved it)`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 6 — MULTI-STAGE BUILDS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'docker-6',
      title: 'Lesson 6: Multi-Stage Builds',
      content: `A development image has devDependencies, build tools, and debugging utilities that do not belong in a production container. Multi-stage builds solve this: use one stage to build the application, then copy only the output into a final minimal stage.

THE SINGLE-STAGE PROBLEM
  FROM node:20-alpine
  WORKDIR /app
  COPY package*.json ./
  RUN npm ci               # installs EVERYTHING including devDependencies
  COPY . .
  CMD ["node", "server.js"]

This image includes jest, nodemon, eslint, and every other devDependency — things you never need at runtime.

MULTI-STAGE DOCKERFILE
  # ── Stage 1: Builder ──────────────────────────────────────────
  FROM node:20-alpine AS builder
  WORKDIR /app
  COPY package.json package-lock.json ./
  RUN npm ci                     # installs all deps (dev + prod) for the build step
  COPY . .
  # If you have a TypeScript compile step or a React build, run it here:
  # RUN npm run build

  # ── Stage 2: Production ───────────────────────────────────────
  FROM node:20-alpine AS production
  WORKDIR /app

  # Copy only production dependencies (re-install lean)
  COPY package.json package-lock.json ./
  RUN npm ci --omit=dev

  # Copy application code from the builder stage (not from the host)
  COPY --from=builder /app/src ./src
  COPY --from=builder /app/server.js .
  COPY --from=builder /app/migrations ./migrations

  EXPOSE 3000
  CMD ["node", "server.js"]

The final image never contains devDependencies or the build toolchain — only the production node_modules and application code.

RUNNING A NON-ROOT USER
Running as root inside a container is a security risk. If the application is compromised, the attacker has root inside the container. Create a dedicated user instead:

  FROM node:20-alpine AS production
  WORKDIR /app

  # Create a non-root user
  RUN addgroup -S appgroup && adduser -S appuser -G appgroup

  COPY package.json package-lock.json ./
  RUN npm ci --omit=dev

  COPY --from=builder /app/src ./src
  COPY --from=builder /app/server.js .

  # Give the user ownership of the app directory
  RUN chown -R appuser:appgroup /app

  # Switch to the non-root user
  USER appuser

  EXPOSE 3000
  CMD ["node", "server.js"]

Confirm the user:
  docker run --rm notes-api:prod sh -c "whoami"
  # appuser

ADDING A HEALTHCHECK TO THE DOCKERFILE
Healthchecks let Docker and orchestrators (Kubernetes, ECS) know whether the container is actually working:

  HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
    CMD wget -qO- http://localhost:3000/health || exit 1

  # or use curl if it is installed in the base image:
  # CMD curl -f http://localhost:3000/health || exit 1

After adding the HEALTHCHECK, docker ps shows (healthy) or (unhealthy) in the STATUS column.

TARGETING A SPECIFIC STAGE
  # Build only the production stage
  docker build --target production -t notes-api:prod .

  # Build the builder stage (useful for running tests in CI)
  docker build --target builder -t notes-api:test .
  docker run --rm notes-api:test npm test

COMPARING IMAGE SIZES
  # Node.js with all deps (no multi-stage)
  notes-api:fat    ~180 MB

  # Production-only deps, multi-stage
  notes-api:prod   ~95 MB

  # Production + non-root user
  notes-api:prod   ~95 MB (the USER instruction adds no size)

The savings become dramatic with TypeScript projects: the TypeScript compiler is ~100 MB, the compiled output is a few hundred KB.`,
      quiz: [
        {
          question: 'What is the main benefit of a multi-stage Docker build for a Node.js application?',
          options: [
            'The build runs faster because Docker parallelises the stages',
            'The final image contains only production dependencies and application code — devDependencies, build tools, and intermediate artifacts never appear in the production image',
            'Multi-stage builds allow you to use a different Node.js version for running than for building',
            'Each stage runs in a separate container so a failure in one stage does not affect others',
          ],
          answer: 1,
        },
        {
          question: 'Why is running a container process as root a security concern?',
          options: [
            'Root processes use more CPU and memory inside the container',
            'If the application is compromised, the attacker has root privileges inside the container, which may allow container escape or access to sensitive host resources',
            'Docker requires a non-root user to access named volumes',
            'Running as root prevents the container from opening ports below 1024',
          ],
          answer: 1,
        },
        {
          question: 'What does COPY --from=builder /app/src ./src do?',
          options: [
            'It copies /app/src from the host machine into the current stage at ./src',
            'It copies /app/src from the stage named "builder" into the current stage at ./src — the builder stage\'s filesystem is accessible by name',
            'It downloads the src directory from a Docker Hub layer named "builder"',
            'It creates a symbolic link from ./src to the builder stage\'s /app/src',
          ],
          answer: 1,
        },
        {
          question: 'You add HEALTHCHECK CMD wget -qO- http://localhost:3000/health || exit 1 to the Dockerfile. The /health route returns 503 (degraded). What does docker ps show?',
          options: [
            'The container is immediately stopped because the health check failed',
            'STATUS: Up 30 seconds (unhealthy) — the container is still running but Docker marks it unhealthy',
            'STATUS: Up 30 seconds (starting) — health checks do not differentiate between degraded and healthy',
            'Nothing changes — HEALTHCHECK only affects Kubernetes, not standalone Docker',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 6,
        projectStepLabel: 'Write a multi-stage production Dockerfile',
        prompt: 'Rewrite the Dockerfile with two stages: "builder" that installs all dependencies, and "production" that uses npm ci --omit=dev, copies only the necessary files from the builder stage, creates a non-root user (appuser), sets USER appuser, and adds a HEALTHCHECK using wget. Build with --target production and compare the image size to the single-stage version.',
        starterCode: `# Dockerfile (multi-stage)

# ── Stage 1: builder ──────────────────────────────────────────
FROM node:20-alpine AS builder
WORKDIR /app
# Copy package files and install all deps (including dev)
# Copy application source

# ── Stage 2: production ───────────────────────────────────────
FROM node:20-alpine AS production
WORKDIR /app

# 1. Create non-root user: addgroup -S appgroup && adduser -S appuser -G appgroup
# 2. Copy package files and run npm ci --omit=dev
# 3. Copy application code from builder stage with COPY --from=builder
# 4. chown -R appuser:appgroup /app
# 5. USER appuser
# 6. EXPOSE 3000
# 7. HEALTHCHECK using wget against /health
# 8. CMD ["node", "server.js"]`,
        solution: `# Dockerfile (multi-stage)

FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .

FROM node:20-alpine AS production
WORKDIR /app

RUN addgroup -S appgroup && adduser -S appuser -G appgroup

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/server.js .
COPY --from=builder /app/src ./src
COPY --from=builder /app/migrations ./migrations

RUN chown -R appuser:appgroup /app
USER appuser

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
  CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "server.js"]`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 7 — REGISTRIES AND CI/CD
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'docker-7',
      title: 'Lesson 7: Registries and CI/CD',
      content: `Building an image on your laptop and running it on a server requires a registry — a service that stores images and lets any authorised machine pull them. GitHub Container Registry (ghcr.io) is free for public repositories and free for private repositories for GitHub users, making it the natural choice when you are already using GitHub.

DOCKER HUB VS GITHUB CONTAINER REGISTRY
  Docker Hub (hub.docker.com):
    - The original public registry
    - Official images (node, postgres, redis) are hosted here
    - Free tier: unlimited public images, 1 private image
    - Anonymous pull rate-limited (100 pulls/6h)

  GitHub Container Registry (ghcr.io):
    - Integrated with GitHub authentication and permissions
    - Free for public repositories; free private images for GitHub accounts
    - Uses GitHub Personal Access Tokens (PATs) or GITHUB_TOKEN in Actions
    - Packages tab on a GitHub repository links directly to associated images

LOGGING IN AND PUSHING AN IMAGE
  # Log in to ghcr.io with a Personal Access Token
  echo $GITHUB_TOKEN | docker login ghcr.io -u YOUR_GITHUB_USERNAME --password-stdin

  # Tag the image with the registry path
  docker tag notes-api:prod ghcr.io/YOUR_GITHUB_USERNAME/notes-api:latest

  # Push
  docker push ghcr.io/YOUR_GITHUB_USERNAME/notes-api:latest

  # Pull on another machine
  docker pull ghcr.io/YOUR_GITHUB_USERNAME/notes-api:latest

GITHUB ACTIONS — BUILD AND PUSH ON EVERY PUSH
  # .github/workflows/docker.yml
  name: Build and Push Docker Image

  on:
    push:
      branches: [main]

  jobs:
    build:
      runs-on: ubuntu-latest
      permissions:
        contents: read
        packages: write     # needed to push to ghcr.io

      steps:
        - uses: actions/checkout@v4

        - name: Log in to GitHub Container Registry
          uses: docker/login-action@v3
          with:
            registry: ghcr.io
            username: ${{ github.actor }}
            password: ${{ secrets.GITHUB_TOKEN }}

        - name: Build and push
          uses: docker/build-push-action@v5
          with:
            context: .
            target:  production
            push:    true
            tags:    ghcr.io/${{ github.repository }}:latest

The GITHUB_TOKEN secret is automatically provided by Actions — no manual secret setup is needed.

IMAGE TAGGING STRATEGY
Tags label image versions. Common strategies:

  :latest              — always the most recent build (fine for development, avoid in production)
  :main                — always the most recent build from the main branch
  :v1.2.3              — semantic version (most explicit, safest in production)
  :sha-abc1234         — git commit SHA (fully traceable, easy to roll back)

A combined strategy used in production:
  tags: |
    ghcr.io/${{ github.repository }}:latest
    ghcr.io/${{ github.repository }}:sha-${{ github.sha }}

DEPLOYING THE PUSHED IMAGE
Deployment platforms can pull and run a ghcr.io image:

  Railway: select "Deploy from Docker image" and enter the ghcr.io image URL
  Render: select "Docker" as the environment, enter the image URL
  VPS with docker compose:
    # docker-compose.prod.yml
    services:
      api:
        image: ghcr.io/YOUR_GITHUB_USERNAME/notes-api:latest
        # no 'build:' section — pulls from registry

RUN MIGRATIONS AS PART OF DEPLOYMENT
Before the new container serves traffic, run migrations:
  # In Railway/Render: set the release command to:
  node migrations/run.js

  # In a VPS deploy script:
  docker pull ghcr.io/yourname/notes-api:latest
  docker compose -f docker-compose.prod.yml run --rm api node migrations/run.js
  docker compose -f docker-compose.prod.yml up -d`,
      quiz: [
        {
          question: 'You push an image tagged :latest to ghcr.io. The next day you discover a critical bug in that build. How do you roll back to the previous version?',
          options: [
            'Delete the :latest tag and re-push the old image — there is no way to roll back a :latest tag',
            'If you also pushed a :sha-abc1234 tag at the same time, pull that specific SHA tag and redeploy — :latest cannot be rolled back but commit-SHA tags are immutable',
            'Navigate to GitHub Packages and restore the previous :latest from the version history',
            'Run docker rollback ghcr.io/yourname/notes-api:latest on the production server',
          ],
          answer: 1,
        },
        {
          question: 'In the GitHub Actions workflow, where does ${{ secrets.GITHUB_TOKEN }} come from?',
          options: [
            'You must create it manually in the repository Settings → Secrets page',
            'It is provided automatically by GitHub Actions for every workflow run — no manual setup is needed',
            'It is generated from your Docker Hub account credentials when the workflow runs',
            'It is a placeholder you replace with your personal access token before committing the workflow file',
          ],
          answer: 1,
        },
        {
          question: 'What advantage does tagging with the git commit SHA (sha-abc1234) provide over tagging with :latest?',
          options: [
            'SHA tags are automatically deleted after 30 days, keeping the registry tidy',
            'SHA tags are immutable and traceable — you can identify exactly which commit produced the image and redeploy any previous version without ambiguity',
            'SHA tags enable Docker to deduplicate layers more effectively than named tags',
            'SHA tags bypass the registry pull rate limit on Docker Hub',
          ],
          answer: 1,
        },
        {
          question: 'Your production docker-compose.prod.yml has image: ghcr.io/yourname/notes-api:latest instead of build: . What must you do before running docker compose up on the server after a new release?',
          options: [
            'Nothing — docker compose up always pulls the latest image automatically',
            'Run docker compose pull first to fetch the new image; then docker compose up recreates the container with the updated image',
            'Run docker compose build to rebuild the image from source on the server',
            'SSH into each container and run git pull to update the code without a container restart',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 7,
        projectStepLabel: 'Push the image to GitHub Container Registry',
        prompt: 'Create a GitHub Personal Access Token with write:packages scope. Log in to ghcr.io with docker login. Tag your production image as ghcr.io/YOUR_USERNAME/notes-api:latest. Push it. Navigate to your GitHub profile → Packages tab and confirm the image is listed. Write a minimal .github/workflows/docker.yml that builds and pushes to ghcr.io on every push to main.',
        starterCode: `# Commands to run in the terminal:
# 1. docker login ghcr.io -u YOUR_GITHUB_USERNAME
# 2. docker tag notes-api:prod ghcr.io/YOUR_GITHUB_USERNAME/notes-api:latest
# 3. docker push ghcr.io/YOUR_GITHUB_USERNAME/notes-api:latest

# .github/workflows/docker.yml
name: Build and Push

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write

    steps:
      - uses: actions/checkout@v4

      # 1. Log in to ghcr.io using docker/login-action@v3
      #    registry: ghcr.io
      #    username: ${{ github.actor }}
      #    password: ${{ secrets.GITHUB_TOKEN }}

      # 2. Build and push using docker/build-push-action@v5
      #    context: .
      #    target: production
      #    push: true
      #    tags: ghcr.io/${{ github.repository }}:latest`,
        solution: `# .github/workflows/docker.yml
name: Build and Push

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      packages: write

    steps:
      - uses: actions/checkout@v4

      - name: Log in to GitHub Container Registry
        uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}

      - name: Build and push
        uses: docker/build-push-action@v5
        with:
          context: .
          target:  production
          push:    true
          tags: |
            ghcr.io/${{ github.repository }}:latest
            ghcr.io/${{ github.repository }}:sha-${{ github.sha }}`,
      },
    },

    // ─────────────────────────────────────────────────────────────────
    // LESSON 8 — PRODUCTION CONCERNS
    // ─────────────────────────────────────────────────────────────────
    {
      id: 'docker-8',
      title: 'Lesson 8: Production Concerns',
      content: `A container that works in development needs several additional hardening steps before it is production-ready. This lesson assembles the complete production checklist.

RESOURCE LIMITS
Without limits, a single container can consume all the host's memory and crash other services. Set limits in docker-compose.yml:

  services:
    api:
      deploy:
        resources:
          limits:
            memory: 512M
            cpus:   '0.5'
          reservations:
            memory: 128M
            cpus:   '0.1'

Or with docker run:
  docker run --memory 512m --cpus 0.5 notes-api:prod

SECRETS MANAGEMENT
Never bake secrets into images or commit them to .env files in version control. For production:

  OPTION 1 — Environment variables from the platform:
    Railway, Render, Heroku, and most platforms have a secrets/environment UI.
    Set JWT_SECRET, DATABASE_URL, REDIS_URL there — the platform injects them at runtime.

  OPTION 2 — Docker secrets (Swarm mode):
    For self-hosted multi-node deployments, Docker Swarm has a secrets system:
    docker secret create jwt_secret ./jwt_secret.txt
    # then reference in compose:
    secrets:
      - jwt_secret

  OPTION 3 — External secret stores:
    HashiCorp Vault, AWS Secrets Manager, GCP Secret Manager — application fetches secrets at startup.

LOGGING
Container logs (stdout/stderr) should be collected and shipped to a centralised service. By default, docker compose logs writes to the console. For production:

  services:
    api:
      logging:
        driver: json-file
        options:
          max-size: "10m"    # rotate at 10 MB
          max-file: "3"      # keep 3 rotated files

For cloud deployments, use the logging driver for your platform:
  - awslogs  — sends to CloudWatch
  - gcplogs  — sends to Google Cloud Logging
  - fluentd  — sends to any Fluentd collector

RESTART POLICIES
  services:
    api:
      restart: unless-stopped

  Policies:
    no             — never restart (default)
    on-failure     — restart only on non-zero exit
    always         — always restart (even on explicit docker stop)
    unless-stopped — restart unless explicitly stopped by the operator

For production, unless-stopped is usually correct — the container survives host reboots.

DOCKER COMPOSE IN PRODUCTION VS KUBERNETES
Docker Compose is excellent for single-server deployments. For multiple servers, Kubernetes (K8s) provides orchestration, automatic failover, and scaling. The learning curve for Kubernetes is steep — most small and medium projects do well with Compose on a single server and a database on a managed service.

FINAL PRODUCTION CHECKLIST
  Dockerfile:
  [ ] node:20-alpine base image (small and regularly patched)
  [ ] Multi-stage build — production stage has no devDependencies
  [ ] Non-root USER before CMD
  [ ] HEALTHCHECK configured
  [ ] .dockerignore excludes node_modules, .env, .git
  [ ] No secrets hardcoded — only ENV placeholders

  docker-compose.yml (production):
  [ ] image: ghcr.io/... (not build: .) — image pulled from registry
  [ ] Named volumes for all persistent data
  [ ] Healthchecks on db and redis
  [ ] depends_on with service_healthy
  [ ] restart: unless-stopped on all services
  [ ] Resource limits set
  [ ] Logging driver configured

  CI/CD:
  [ ] GitHub Actions builds and pushes on every push to main
  [ ] Both :latest and :sha-<commit> tags pushed
  [ ] Migrations run before the new container takes traffic

  Security:
  [ ] Secrets from platform environment variables, not committed files
  [ ] Container runs as non-root
  [ ] No debug ports published in production
  [ ] Image scanned for vulnerabilities (docker scout cves imagename)`,
      quiz: [
        {
          question: 'Your api container consumes all available host memory and crashes the database container. How do you prevent this?',
          options: [
            'Give each container a dedicated server so they cannot interfere with each other',
            'Set memory: 512M under deploy.resources.limits in docker-compose.yml — the OOM killer will kill the api container before it can consume the database\'s memory',
            'Run the database on a named volume — volumes are protected from memory pressure',
            'Set NODE_OPTIONS=--max-old-space-size=512 in the api environment to limit the Node.js heap',
          ],
          answer: 1,
        },
        {
          question: 'Which restart policy is appropriate for a production API container?',
          options: [
            'no — restart policies can mask bugs; let the container stay down and investigate',
            'always — this ensures the container comes back even after docker stop',
            'unless-stopped — restart on crashes and after host reboots, but respect intentional operator stops',
            'on-failure — restart only on application errors, not on host reboots',
          ],
          answer: 2,
        },
        {
          question: 'You need to pass JWT_SECRET to a container in production. Which approach is most secure?',
          options: [
            'Hardcode it in the Dockerfile as ENV JWT_SECRET=the-actual-secret',
            'Commit a production .env file to the repository and mount it into the container',
            'Set it in the deployment platform\'s environment/secrets UI so it is injected at runtime and never stored in the image or repository',
            'Store it in a file called secrets.txt in the Docker build context and COPY it into the image',
          ],
          answer: 2,
        },
        {
          question: 'What does docker scout cves imagename do?',
          options: [
            'It runs the container\'s test suite and reports coverage metrics',
            'It scans the image for known CVE vulnerabilities in its packages and operating system components',
            'It audits the Dockerfile for security misconfigurations like missing non-root USER',
            'It checks whether the image\'s base layer is out of date and needs to be rebuilt',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 8,
        projectStepLabel: 'Production-harden the Compose stack',
        prompt: 'Update docker-compose.yml with: (1) restart: unless-stopped on all services; (2) memory and CPU limits on the api service (512M RAM, 0.5 CPU); (3) json-file logging with max-size 10m and max-file 3 on the api service. Create docker-compose.prod.yml that overrides the api service to use image: ghcr.io/YOUR_USERNAME/notes-api:latest instead of build: . Run docker scout cves notes-api:prod (if Docker Scout is available) and record the output.',
        starterCode: `# docker-compose.yml — add restart, resource limits, and logging to api

services:
  db:
    image: postgres:16-alpine
    restart: unless-stopped
    # ... existing config ...

  redis:
    image: redis:7-alpine
    restart: unless-stopped
    # ... existing config ...

  api:
    build: .
    restart: unless-stopped
    ports:
      - "3000:3000"
    # Add deploy.resources.limits: memory 512M, cpus '0.5'
    # Add logging: driver json-file, options max-size 10m, max-file 3
    # ... existing config ...

# ─────────────────────────────────────
# docker-compose.prod.yml
version: '3.9'

services:
  api:
    image: ghcr.io/YOUR_USERNAME/notes-api:latest
    # Remove 'build:' — in production we pull from the registry`,
        solution: `# docker-compose.yml — production hardened
version: '3.9'

services:
  db:
    image: postgres:16-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER:     notes_user
      POSTGRES_PASSWORD: notes_pass
      POSTGRES_DB:       notes_db
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U notes_user -d notes_db"]
      interval: 5s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 3s
      retries: 5

  api:
    build: .
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      NODE_ENV:     production
      DATABASE_URL: postgres://notes_user:notes_pass@db:5432/notes_db
      REDIS_URL:    redis://redis:6379
      JWT_SECRET:   \${JWT_SECRET}
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_healthy
    deploy:
      resources:
        limits:
          memory: 512M
          cpus:   '0.5'
        reservations:
          memory: 128M
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"

volumes:
  postgres_data:

# ─────────────────────────────────────
# docker-compose.prod.yml
version: '3.9'

services:
  api:
    image: ghcr.io/YOUR_USERNAME/notes-api:latest`,
      },
    },
  ],
};

window.dockerModule = dockerModule;
