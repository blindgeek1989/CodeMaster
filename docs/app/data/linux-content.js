'use strict';

const linuxModule = {
  id: 'linux',
  title: 'Linux & the Command Line',
  description: 'Linux powers most web servers, cloud platforms, Docker containers, and CI/CD pipelines. The command line is the universal interface for all of them. This module teaches the shell skills every backend developer uses every day: navigating the filesystem, working with files, managing permissions and processes, networking tools, SSH, and writing shell scripts that automate repetitive tasks.',
  objectives: [
    'Navigate the Linux filesystem and manage files and directories from the command line',
    'Read and modify file permissions and ownership with chmod and chown',
    'Monitor and control processes using ps, top, kill, and systemd',
    'Install software with apt and manage package sources',
    'Use networking tools — curl, wget, ping, ss — to test and diagnose connections',
    'Connect to a remote server over SSH using key-based authentication',
    'Transfer files between machines with scp and rsync',
    'Write shell scripts with variables, conditionals, loops, and cron jobs',
  ],
  goals: [
    'Navigate to any directory, list hidden files, and create a nested directory tree with one command',
    'Find all .log files modified in the last 24 hours and delete them',
    'Make a script executable and run it without typing bash first',
    'Create a new user, add it to the sudo group, and log in as that user',
    'View which process is using port 3000 and kill it',
    'Generate an SSH key pair and connect to a server without a password',
    'Write a cron job that backs up a directory at midnight every day',
    'Install Node.js on a fresh Ubuntu server and confirm the version',
  ],
  project: {
    name: 'Server Setup from Scratch',
    description: 'Set up a fresh Ubuntu VPS: create a non-root user with SSH key login, install Node.js, deploy the Secure Notes API, and configure a basic firewall.',
  },
  lessons: [
    {
      id: 'linux-1',
      title: 'Lesson 1: Navigating the Filesystem',
      content: `The Linux filesystem is a single tree rooted at /. Everything — files, directories, devices, running processes — is a file somewhere in this tree.

KEY DIRECTORIES
  /           — root of the filesystem
  /home/user  — your home directory (shorthand: ~)
  /etc        — configuration files
  /var/log    — log files
  /tmp        — temporary files (cleared on reboot)
  /usr/bin    — user-installed programs
  /opt        — third-party software

NAVIGATION COMMANDS
  pwd                   — print working directory (where am I?)
  ls                    — list directory contents
  ls -la                — long format, including hidden files (. prefix)
  cd /path/to/dir       — change directory
  cd ~                  — go to home directory
  cd ..                 — go up one level
  cd -                  — go back to previous directory

FILE AND DIRECTORY OPERATIONS
  mkdir notes           — create a directory
  mkdir -p a/b/c        — create nested directories in one step
  touch file.txt        — create an empty file or update its timestamp
  cp src.txt dst.txt    — copy a file
  cp -r src/ dst/       — copy a directory recursively
  mv old.txt new.txt    — rename or move a file
  rm file.txt           — delete a file
  rm -rf dirname/       — delete a directory and all its contents (irreversible!)
  rmdir dirname         — delete an empty directory

VIEWING FILE CONTENTS
  cat file.txt          — print entire file
  less file.txt         — paginated view (navigate with arrows, q to quit)
  head -20 file.txt     — first 20 lines
  tail -50 file.txt     — last 50 lines
  tail -f app.log       — follow a log file as it grows

SEARCHING
  grep "error" app.log             — lines containing "error"
  grep -r "TODO" src/              — recursive search through a directory
  grep -i "ERROR" app.log          — case-insensitive
  find . -name "*.js"              — find files by name
  find . -mtime -1                 — files modified in the last 24 hours
  find . -name "*.log" -delete     — find and delete

WILDCARDS AND GLOBBING
  ls *.js          — all .js files in the current directory
  ls src/**/*.ts   — all .ts files in src/ recursively (bash with globstar enabled)
  rm temp-*        — delete all files starting with "temp-"

PATH TYPES
  Absolute path: starts with / — /home/alice/notes/api/server.js
  Relative path: relative to current directory — ../data/users.json

HISTORY AND SHORTCUTS
  history           — show command history
  Ctrl+R            — search command history
  Tab               — autocomplete path and command names
  Ctrl+C            — cancel running command
  Ctrl+L            — clear screen (same as clear)
  !!                — repeat the last command
  sudo !!           — repeat the last command with sudo`,
      quiz: [
        {
          question: 'You are in /home/alice and want to go to /home/alice/projects/notes. Which command is shortest?',
          options: ['cd /home/alice/projects/notes', 'cd projects/notes', 'cd ~/projects/notes', 'cd ../alice/projects/notes'],
          answer: 1,
        },
        {
          question: 'What does mkdir -p a/b/c do that mkdir a/b/c does not?',
          options: [
            'It creates the directories with write permissions for all users',
            'It creates the full nested path even if a/ and a/b/ do not yet exist',
            'It creates the directory and immediately changes into it',
            'It creates the directories as hidden (dot-prefixed) folders',
          ],
          answer: 1,
        },
        {
          question: 'You run rm -rf dirname/. What happens?',
          options: [
            'The directory is moved to the trash and can be recovered',
            'The command asks for confirmation before deleting each file',
            'The directory and all its contents are permanently deleted with no recovery option',
            'Only empty subdirectories are deleted; files are left in place',
          ],
          answer: 2,
        },
        {
          question: 'What does tail -f app.log do?',
          options: [
            'It shows the last 10 lines of the file and exits',
            'It continuously streams new lines appended to the file — useful for watching a live log',
            'It filters the log to show only lines containing errors',
            'It follows symbolic links and shows the content of the linked file',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 1,
        projectStepLabel: 'Navigate and explore the filesystem',
        prompt: 'Open a terminal (WSL on Windows, or Terminal on Mac/Linux). Complete these tasks and record each command: (1) print your current directory; (2) list all files including hidden ones in your home directory; (3) create a directory called practice/server/logs using one command; (4) find all files ending in .json anywhere under /etc (use sudo if needed); (5) show the last 5 lines of /var/log/syslog or /var/log/kern.log.',
        starterCode: `# terminal-practice.sh — record your commands

# 1. Print current directory
# Command:

# 2. List all files including hidden ones in home directory
# Command:

# 3. Create practice/server/logs with one command
# Command:

# 4. Find .json files under /etc
# Command:

# 5. Show last 5 lines of a system log
# Command:`,
        solution: `# terminal-practice.sh

# 1. Print current directory
pwd

# 2. List all files including hidden ones in home directory
ls -la ~

# 3. Create practice/server/logs with one command
mkdir -p practice/server/logs

# 4. Find .json files under /etc
sudo find /etc -name "*.json"

# 5. Show last 5 lines of a system log
tail -5 /var/log/syslog
# or on systems without syslog:
tail -5 /var/log/kern.log`,
      },
    },
    {
      id: 'linux-2',
      title: 'Lesson 2: Permissions and Ownership',
      content: `Every file in Linux has an owner (a user), a group, and a set of permissions. Understanding permissions is essential for running servers — wrong permissions are one of the most common sources of "permission denied" errors.

READING PERMISSIONS
  ls -la shows:
    -rwxr-xr--  1  alice  dev  4096  Jan 1  server.js

  Character 1   — file type: - = file, d = directory, l = symbolic link
  Characters 2-4 — owner permissions: r (read), w (write), x (execute)
  Characters 5-7 — group permissions
  Characters 8-10 — other (everyone else) permissions

  r = 4,  w = 2,  x = 1  (octal notation)
  rwx = 7,  rw- = 6,  r-x = 5,  r-- = 4

CHMOD — CHANGE PERMISSIONS
  chmod 755 script.sh     — owner: rwx, group: r-x, others: r-x
  chmod 644 config.json   — owner: rw-, group: r--, others: r--
  chmod +x script.sh      — add execute permission for everyone
  chmod -w file.txt       — remove write permission for everyone
  chmod -R 755 dirname/   — recursive (apply to all files inside)

Common permission patterns:
  755 — executables and directories (owner can write, everyone can read/execute)
  644 — regular files (owner can write, everyone can read)
  600 — private files like SSH keys (only owner can read/write)
  700 — private directories

CHOWN — CHANGE OWNER
  chown alice file.txt          — change owner to alice
  chown alice:dev file.txt      — change owner to alice, group to dev
  chown -R alice:dev dirname/   — recursive

SUDO — SUPERUSER DO
  sudo command         — run command as root
  sudo su              — switch to root shell (use sparingly)
  sudo -u alice cmd    — run command as another user

USERS AND GROUPS
  whoami                   — your username
  id                       — your UID, GID, and group memberships
  cat /etc/passwd          — list all users
  sudo adduser alice       — create a new user interactively
  sudo usermod -aG sudo alice  — add alice to the sudo group
  groups alice             — list alice's groups

THE SECURE NOTES API — PERMISSIONS CHECKLIST
  .env file: chmod 600 .env — only the app user should read it
  Logs directory: chmod 755 logs/ — app can write, others can read
  Uploaded files: chmod 644 (after creation by the app)`,
      quiz: [
        {
          question: 'A file has permissions -rw-r--r--. Who can write to it?',
          options: [
            'Everyone — r includes write access',
            'Only the file owner — the owner has rw, group and others only have r',
            'The owner and anyone in the file\'s group',
            'Nobody — write permission requires the x bit',
          ],
          answer: 1,
        },
        {
          question: 'What does chmod 600 .env do and why is it appropriate for a .env file?',
          options: [
            'It makes the file readable and writable by everyone — suitable for shared configuration',
            'It makes the file readable and writable only by the owner — appropriate because .env contains secrets that only the app process should access',
            'It makes the file executable so it can be sourced as a shell script',
            'It removes all permissions — the file becomes completely inaccessible',
          ],
          answer: 1,
        },
        {
          question: 'You need to run a command that requires root privileges but you do not want to stay in a root shell. What is the safest approach?',
          options: [
            'sudo su to switch to root, run the command, then type exit',
            'Log out and log back in as the root user',
            'Prefix the specific command with sudo — it runs as root only for that one command',
            'Use chmod 777 on the resource so your normal user can access it',
          ],
          answer: 2,
        },
        {
          question: 'What does sudo usermod -aG sudo alice accomplish?',
          options: [
            'It creates a new user named alice with sudo as their primary group',
            'It removes alice from the sudo group',
            'It adds alice to the sudo group, granting her the ability to run commands as root with sudo',
            'It permanently sets alice as the system administrator, replacing root',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 2,
        projectStepLabel: 'Set up a deployment user with correct permissions',
        prompt: 'Create a new user called "deploy" with sudo privileges. Create a directory /var/app owned by deploy. Create a fake .env file in /var/app and set its permissions to 600 (owner read/write only). Verify by running ls -la /var/app. Record each command.',
        starterCode: `# permissions-setup.sh

# 1. Create user 'deploy'
# Command:

# 2. Add deploy to sudo group
# Command:

# 3. Create /var/app directory
# Command:

# 4. Change ownership of /var/app to deploy:deploy
# Command:

# 5. Create /var/app/.env and set permissions to 600
# Commands:

# 6. Verify: ls -la /var/app
# Output:`,
        solution: `# permissions-setup.sh

sudo adduser deploy
sudo usermod -aG sudo deploy
sudo mkdir -p /var/app
sudo chown deploy:deploy /var/app
sudo -u deploy touch /var/app/.env
sudo -u deploy chmod 600 /var/app/.env
ls -la /var/app
# Output: -rw------- 1 deploy deploy 0 Jan 1 .env`,
      },
    },
    {
      id: 'linux-3',
      title: 'Lesson 3: Processes and Services',
      content: `A process is a running program. Every Node.js server, every database, every shell is a process. Knowing how to list, monitor, and control processes is essential for server administration.

VIEWING PROCESSES
  ps aux              — list all running processes
  ps aux | grep node  — find processes containing "node"
  top                 — interactive process monitor (q to quit)
  htop                — better interactive monitor (if installed: sudo apt install htop)
  pgrep node          — print PIDs of processes named "node"

KEY COLUMNS IN ps aux
  USER  — owner of the process
  PID   — process ID (unique number)
  %CPU  — CPU usage
  %MEM  — memory usage
  STAT  — status: R=running, S=sleeping, Z=zombie
  COMMAND — the command that started it

KILLING PROCESSES
  kill PID              — send SIGTERM (graceful shutdown request)
  kill -9 PID           — send SIGKILL (immediate termination, no cleanup)
  killall node          — kill all processes named "node"
  pkill -f "server.js"  — kill processes matching the pattern

Always try kill PID first. Use kill -9 only if the process ignores SIGTERM.

WHICH PROCESS IS USING A PORT?
  ss -tlnp | grep :3000     — show process listening on port 3000
  lsof -i :3000             — list of open files for port 3000 (may need sudo)

BACKGROUND JOBS (SHELL)
  node server.js &     — run in background, prints the PID
  jobs                 — list background jobs in this shell session
  fg %1                — bring job 1 to the foreground
  Ctrl+Z               — suspend the foreground job
  bg %1                — resume it in the background
  nohup node server.js &  — run immune to hangups (survives shell exit)

SYSTEMD — MANAGING SERVICES
Most modern Linux distributions use systemd for managing long-running services. It starts services at boot, restarts them on failure, and manages logs.

  sudo systemctl start nginx        — start a service
  sudo systemctl stop nginx         — stop
  sudo systemctl restart nginx      — stop then start
  sudo systemctl reload nginx       — reload config without restarting
  sudo systemctl enable nginx       — start automatically at boot
  sudo systemctl disable nginx      — do not start at boot
  sudo systemctl status nginx       — check status and recent logs

CREATING A SYSTEMD SERVICE
  # /etc/systemd/system/notes-api.service
  [Unit]
  Description=Secure Notes API
  After=network.target

  [Service]
  Type=simple
  User=deploy
  WorkingDirectory=/var/app
  EnvironmentFile=/var/app/.env
  ExecStart=/usr/bin/node server.js
  Restart=always
  RestartSec=10

  [Install]
  WantedBy=multi-user.target

  # Enable and start:
  sudo systemctl daemon-reload
  sudo systemctl enable notes-api
  sudo systemctl start notes-api

JOURNALCTL — VIEWING SERVICE LOGS
  journalctl -u notes-api          — all logs for the service
  journalctl -u notes-api -f       — follow live logs
  journalctl -u notes-api -n 50    — last 50 lines`,
      quiz: [
        {
          question: 'You need to find the process ID of your Node.js server so you can restart it. What command shows only the PID(s)?',
          options: ['ps aux', 'top', 'pgrep node', 'jobs'],
          answer: 2,
        },
        {
          question: 'What is the difference between kill PID and kill -9 PID?',
          options: [
            'kill sends SIGTERM, giving the process time to clean up; kill -9 sends SIGKILL, which the kernel enforces immediately with no cleanup possible',
            'kill stops the process temporarily; kill -9 removes it permanently from the process table',
            'kill works on regular processes; kill -9 is only for system processes owned by root',
            'They are identical — the -9 flag only changes the displayed signal name',
          ],
          answer: 0,
        },
        {
          question: 'What does sudo systemctl enable notes-api do?',
          options: [
            'It starts the service immediately',
            'It creates a symbolic link so the service starts automatically every time the server boots',
            'It grants the deploy user permission to control the service without sudo',
            'It increases the service\'s process priority so it starts before other services',
          ],
          answer: 1,
        },
        {
          question: 'Your Node.js server crashed and port 3000 is still showing as in use. How do you identify and free the port?',
          options: [
            'Reboot the server — the port will be freed automatically',
            'Run ss -tlnp | grep :3000 to find the PID, then kill that PID',
            'Run netstat --free 3000 to release the port without killing the process',
            'Wait 60 seconds — the OS reclaims ports from crashed processes automatically',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 3,
        projectStepLabel: 'Create a systemd service for the Notes API',
        prompt: 'Write a systemd unit file for the Secure Notes API at /etc/systemd/system/notes-api.service. Use User=deploy, WorkingDirectory=/var/app, EnvironmentFile=/var/app/.env, and ExecStart pointing to node server.js. Set Restart=always. Run daemon-reload, enable, and start the service. Verify it is running with systemctl status notes-api and journalctl -u notes-api -n 20.',
        starterCode: `# /etc/systemd/system/notes-api.service
# Fill in the unit file template

[Unit]
Description=
After=

[Service]
Type=simple
User=
WorkingDirectory=
EnvironmentFile=
ExecStart=
Restart=
RestartSec=

[Install]
WantedBy=`,
        solution: `# /etc/systemd/system/notes-api.service

[Unit]
Description=Secure Notes API
After=network.target

[Service]
Type=simple
User=deploy
WorkingDirectory=/var/app
EnvironmentFile=/var/app/.env
ExecStart=/usr/bin/node server.js
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target

# Then run:
# sudo systemctl daemon-reload
# sudo systemctl enable notes-api
# sudo systemctl start notes-api
# sudo systemctl status notes-api`,
      },
    },
    {
      id: 'linux-4',
      title: 'Lesson 4: Package Management and Software Installation',
      content: `Linux distributions use package managers to install, update, and remove software. Ubuntu and Debian use apt. Package managers handle dependencies automatically and keep software up to date.

APT BASICS (UBUNTU / DEBIAN)
  sudo apt update              — refresh the list of available packages
  sudo apt upgrade             — upgrade all installed packages
  sudo apt install nginx       — install a package
  sudo apt remove nginx        — remove a package (keeps config files)
  sudo apt purge nginx         — remove package and config files
  sudo apt autoremove          — remove packages no longer needed
  apt search redis             — search for packages
  apt show nodejs              — show package details and version
  dpkg -l | grep node          — list installed packages matching "node"

ALWAYS run apt update before apt install. Without it, apt works from a stale package list and may install an outdated version.

INSTALLING NODE.JS (THE CORRECT WAY)
The node package in Ubuntu's default repos is usually old. Use NodeSource:

  # Install Node.js 20
  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
  sudo apt install -y nodejs
  node --version    # v20.x.x
  npm --version

Or use nvm (Node Version Manager) for per-project version switching:
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
  source ~/.bashrc
  nvm install 20
  nvm use 20
  nvm alias default 20

INSTALLING OTHER COMMON TOOLS
  sudo apt install -y git curl wget unzip build-essential
  sudo apt install -y postgresql postgresql-contrib
  sudo apt install -y redis-server
  sudo apt install -y nginx

SNAP PACKAGES
Snap is an alternative package format with more up-to-date versions:
  sudo snap install code --classic     # VS Code
  sudo snap install node --classic     # Node.js via snap
  snap list                            # list installed snaps

ENVIRONMENT VARIABLES FOR INSTALLED TOOLS
Some tools are installed outside /usr/bin. Add them to PATH in ~/.bashrc:
  export PATH="$HOME/.local/bin:$PATH"
  export PATH="/usr/local/bin:$PATH"

Apply changes without restarting the shell:
  source ~/.bashrc

UPDATING THE SERVER
  sudo apt update && sudo apt upgrade -y    # update everything
  sudo reboot                               # reboot after kernel updates

For unattended security updates:
  sudo apt install unattended-upgrades
  sudo dpkg-reconfigure --priority=low unattended-upgrades`,
      quiz: [
        {
          question: 'You run sudo apt install nodejs but get Node.js 12 instead of Node.js 20. What went wrong?',
          options: [
            'You needed to run apt upgrade first to get the latest version',
            'Ubuntu\'s default package repos include an old Node.js version; you need to add the NodeSource repository first to get a current version',
            'Node.js 20 requires a paid apt subscription',
            'You need to specify the version explicitly: sudo apt install nodejs=20',
          ],
          answer: 1,
        },
        {
          question: 'Why should you always run sudo apt update before sudo apt install?',
          options: [
            'apt update clears the package cache which prevents conflicts during installation',
            'apt update refreshes the list of available package versions; without it, apt may install an outdated version from a stale cache',
            'apt update checks your licence to use commercial packages',
            'apt update is only needed the first time you install a package, not for subsequent installs',
          ],
          answer: 1,
        },
        {
          question: 'What is the advantage of using nvm over installing Node.js with apt?',
          options: [
            'nvm installs Node.js with root privileges so it is accessible system-wide',
            'nvm lets you install and switch between multiple Node.js versions per project, without sudo',
            'nvm includes npm and yarn pre-installed; apt does not',
            'nvm is faster at running Node.js because it uses a JIT compiler',
          ],
          answer: 1,
        },
        {
          question: 'You install a tool that places its binary in ~/.local/bin, but typing its name gives "command not found". What is the fix?',
          options: [
            'Reinstall the tool with sudo so it goes to /usr/bin instead',
            'Add export PATH="$HOME/.local/bin:$PATH" to ~/.bashrc and run source ~/.bashrc',
            'Create a symbolic link: sudo ln -s ~/.local/bin/tool /usr/bin/tool',
            'Run the tool using its full path: ~/.local/bin/toolname',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 4,
        projectStepLabel: 'Install Node.js on a fresh Ubuntu server',
        prompt: 'On an Ubuntu system (or WSL), install Node.js 20 using the NodeSource method. Verify the version. Then install git, curl, and build-essential in one apt install command. Run npm install -g pm2 and confirm pm2 --version works. Record all commands and their outputs.',
        starterCode: `# install-node.sh

# 1. Add NodeSource repository and install Node.js 20
# Commands:

# 2. Verify Node.js and npm versions
# Commands:

# 3. Install git, curl, build-essential
# Command:

# 4. Install pm2 globally
# Command:

# 5. Verify pm2 version
# Command:`,
        solution: `# install-node.sh

# 1. Add NodeSource and install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# 2. Verify versions
node --version    # v20.x.x
npm --version     # 10.x.x

# 3. Install common tools
sudo apt install -y git curl build-essential

# 4. Install pm2 globally
npm install -g pm2

# 5. Verify pm2
pm2 --version`,
      },
    },
    {
      id: 'linux-5',
      title: 'Lesson 5: Networking Tools',
      content: `Knowing how to test network connectivity, inspect open ports, and make HTTP requests from the command line is an everyday skill for backend developers. These tools help diagnose why a server cannot reach a database, why a port is not responding, or whether an API is returning the right response.

CURL — MAKE HTTP REQUESTS
  curl http://localhost:3000/health           — GET request
  curl -s http://localhost:3000/health | jq  — silent, pipe to jq for pretty JSON
  curl -X POST http://localhost:3000/auth/login \
    -H 'Content-Type: application/json' \
    -d '{"email":"a@b.com","password":"secret"}'

  -s          — silent (no progress bar)
  -i          — include response headers
  -o out.txt  — save response to file
  -L          — follow redirects
  -w "%{http_code}"  — print HTTP status code

WGET — DOWNLOAD FILES
  wget https://example.com/file.zip       — download to current directory
  wget -O output.txt https://url/file     — save with a specific name
  wget -q --spider https://url/health     — check URL without downloading

PING — TEST CONNECTIVITY
  ping google.com          — continuous ping (Ctrl+C to stop)
  ping -c 4 google.com     — ping exactly 4 times
  ping db                  — ping a service by name (works inside Docker network)

SS — SOCKET STATISTICS (REPLACES NETSTAT)
  ss -tlnp              — TCP, listening, numeric, show PID
  ss -tlnp | grep :3000 — find what is using port 3000
  ss -s                 — summary of socket counts

FIREWALL WITH UFW (UNCOMPLICATED FIREWALL)
  sudo ufw status              — show current rules
  sudo ufw enable              — enable firewall
  sudo ufw allow 22/tcp        — allow SSH
  sudo ufw allow 80/tcp        — allow HTTP
  sudo ufw allow 443/tcp       — allow HTTPS
  sudo ufw allow 3000/tcp      — allow Node.js port (dev only)
  sudo ufw deny 5432/tcp       — block PostgreSQL from outside
  sudo ufw delete allow 3000/tcp  — remove a rule

ALWAYS allow port 22 before enabling ufw or you will lock yourself out of SSH.

/ETC/HOSTS — LOCAL DNS OVERRIDES
  127.0.0.1  localhost
  127.0.0.1  notes.local   # add this to test with a domain name locally

  curl http://notes.local:3000/health  # now works

DNS TOOLS
  nslookup google.com          — query DNS for a hostname
  dig google.com               — detailed DNS query
  dig +short google.com        — just the IP address
  cat /etc/resolv.conf         — current DNS server configuration`,
      quiz: [
        {
          question: 'You deployed the Notes API to a server and want to test the /health endpoint from the server itself. Which command sends a GET request and prints the response body?',
          options: [
            'ping localhost:3000/health',
            'curl http://localhost:3000/health',
            'wget --get localhost:3000/health',
            'ss -tlnp http://localhost:3000/health',
          ],
          answer: 1,
        },
        {
          question: 'You enable ufw without first allowing port 22. What happens?',
          options: [
            'ufw opens port 22 automatically to prevent lockouts',
            'You are immediately disconnected from your SSH session and locked out of the server',
            'The firewall is enabled but SSH sessions already in progress are preserved',
            'ufw asks for confirmation before closing port 22',
          ],
          answer: 1,
        },
        {
          question: 'What does ss -tlnp | grep :5432 tell you?',
          options: [
            'Whether port 5432 is blocked by the firewall',
            'Whether any process is listening on port 5432 — if PostgreSQL is running, you will see its PID',
            'The number of active connections to port 5432',
            'The network speed available on port 5432',
          ],
          answer: 1,
        },
        {
          question: 'You want to download the latest version of a file from a URL and save it as config.json. Which curl command is correct?',
          options: [
            'curl https://example.com/config.json',
            'curl -O config.json https://example.com/config.json',
            'curl -o config.json https://example.com/config.json',
            'curl --save config.json https://example.com/config.json',
          ],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 5,
        projectStepLabel: 'Configure the firewall and test the API',
        prompt: 'Enable ufw on your server. Allow SSH (22), HTTP (80), and HTTPS (443). Block direct access to PostgreSQL port 5432 and Redis port 6379. Confirm the rules with ufw status. Use curl to test the /health endpoint of a running API and pipe the output through jq. Record all commands and outputs.',
        starterCode: `# firewall-setup.sh

# 1. Allow SSH before enabling firewall (CRITICAL)
# Command:

# 2. Allow HTTP and HTTPS
# Commands:

# 3. Enable ufw
# Command:

# 4. Block PostgreSQL and Redis from external access
# Commands:

# 5. Check the rules
# Command:

# 6. Test the API health endpoint with curl + jq
# Command:`,
        solution: `# firewall-setup.sh

sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable          # safe because 22 is already allowed
sudo ufw deny 5432/tcp
sudo ufw deny 6379/tcp
sudo ufw status verbose

# Test health endpoint (requires jq: sudo apt install jq)
curl -s http://localhost:3000/health | jq`,
      },
    },
    {
      id: 'linux-6',
      title: 'Lesson 6: SSH — Connecting to Remote Servers',
      content: `SSH (Secure Shell) is the standard way to connect to and administer remote Linux servers. Password authentication is insecure and inconvenient. Key-based authentication is both more secure and more convenient — once set up, you connect without typing a password.

SSH KEY PAIR
An SSH key pair consists of two files:
  ~/.ssh/id_ed25519      — private key (never share this, never copy to a server)
  ~/.ssh/id_ed25519.pub  — public key (safe to share; this is what you put on the server)

GENERATING A KEY PAIR
  ssh-keygen -t ed25519 -C "your@email.com"
  # Accept the default path (~/.ssh/id_ed25519)
  # Set a passphrase (recommended — protects the key if your laptop is stolen)

COPYING YOUR PUBLIC KEY TO A SERVER
  ssh-copy-id -i ~/.ssh/id_ed25519.pub alice@server-ip
  # You will be prompted for the server password this one time

Manual method (if ssh-copy-id is unavailable):
  cat ~/.ssh/id_ed25519.pub | ssh alice@server-ip "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"

CONNECTING
  ssh alice@192.168.1.100           — connect by IP
  ssh alice@server.example.com      — connect by hostname
  ssh -i ~/.ssh/id_ed25519 alice@ip — specify key explicitly
  ssh -p 2222 alice@ip              — connect on a non-standard port

SSH CONFIG FILE — SHORTCUTS
  # ~/.ssh/config
  Host notes-server
    HostName 192.168.1.100
    User alice
    IdentityFile ~/.ssh/id_ed25519
    Port 22

  # Now connect with just:
  ssh notes-server

COPYING FILES — SCP AND RSYNC
  # scp — secure copy (simple, like cp but over SSH)
  scp localfile.txt alice@ip:/remote/path/
  scp alice@ip:/remote/file.txt ./local/

  # rsync — sync directories (skips unchanged files, much faster for large trees)
  rsync -avz ./dist/ alice@ip:/var/www/html/
  rsync -avz --exclude node_modules ./app/ alice@ip:/var/app/

  -a — archive (preserve permissions, timestamps, symlinks)
  -v — verbose
  -z — compress during transfer

DISABLING PASSWORD AUTH (SECURITY HARDENING)
Once key-based auth is working, disable password login:

  # On the server: edit /etc/ssh/sshd_config
  PasswordAuthentication no
  PubkeyAuthentication yes

  sudo systemctl restart sshd

TEST THAT KEY AUTH STILL WORKS IN A NEW TERMINAL BEFORE CLOSING YOUR CURRENT SESSION.

SSH AGENT — AVOID TYPING PASSPHRASE REPEATEDLY
  eval "$(ssh-agent -s)"    — start the agent
  ssh-add ~/.ssh/id_ed25519 — add your key (enter passphrase once)
  # Now SSH connections use the key without asking for the passphrase

SSH TUNNELS — PORT FORWARDING
Access a remote service (like PostgreSQL) locally through SSH:
  ssh -L 5433:localhost:5432 alice@server-ip
  # Now: psql -h localhost -p 5433 -U notes_user notes_db
  # connects to the remote PostgreSQL without exposing its port to the internet`,
      quiz: [
        {
          question: 'What goes in ~/.ssh/authorized_keys on the server to enable key-based SSH authentication?',
          options: [
            'The private key from your laptop',
            'The public key (.pub) from your laptop',
            'The SSH fingerprint of your laptop',
            'The passphrase for your SSH key pair',
          ],
          answer: 1,
        },
        {
          question: 'You have set up key-based authentication and confirmed it works. The next security step is:',
          options: [
            'Generate a new key pair with a longer key length',
            'Set PasswordAuthentication no in /etc/ssh/sshd_config and restart sshd — this prevents brute-force password attacks',
            'Change the SSH port from 22 to a random port above 1024',
            'Install fail2ban to automatically block IPs after failed login attempts',
          ],
          answer: 1,
        },
        {
          question: 'You need to deploy a new build to a server. What advantage does rsync have over scp for this?',
          options: [
            'rsync supports SSH; scp does not',
            'rsync only transfers files that have changed, making repeated deployments much faster than scp which always copies everything',
            'rsync can transfer files to multiple servers simultaneously',
            'rsync automatically runs npm install after transferring Node.js files',
          ],
          answer: 1,
        },
        {
          question: 'What does ssh -L 5433:localhost:5432 alice@server create?',
          options: [
            'A permanent tunnel that survives SSH session termination',
            'A local port forward: connections to localhost:5433 on your laptop are tunnelled through SSH to localhost:5432 on the server',
            'A reverse tunnel that lets the server connect to your laptop on port 5432',
            'A firewall rule on the server that opens port 5433',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 6,
        projectStepLabel: 'Set up SSH key authentication',
        prompt: 'Generate an ED25519 SSH key pair. Add the public key to a server (or use a local test: add it to your own ~/.ssh/authorized_keys). Create an SSH config entry for the server with a shortcut name. Test that you can connect using the shortcut name. Then practice: use scp to copy a file to the server, and rsync to sync a local directory.',
        starterCode: `# ssh-setup.sh — record your commands

# 1. Generate ED25519 key pair
# Command:

# 2. Copy public key to server (or localhost for testing)
# Command:

# 3. Add entry to ~/.ssh/config
# Content:

# 4. Connect using the shortcut
# Command:

# 5. Copy a file with scp
# Command:

# 6. Sync a directory with rsync (excluding node_modules)
# Command:`,
        solution: `# ssh-setup.sh

# 1. Generate key pair
ssh-keygen -t ed25519 -C "you@example.com"

# 2. Copy public key
ssh-copy-id -i ~/.ssh/id_ed25519.pub alice@server-ip
# or for localhost testing:
cat ~/.ssh/id_ed25519.pub >> ~/.ssh/authorized_keys

# 3. ~/.ssh/config entry:
# Host notes-server
#   HostName server-ip
#   User alice
#   IdentityFile ~/.ssh/id_ed25519

# 4. Connect with shortcut
ssh notes-server

# 5. Copy a file with scp
scp ./server.js alice@server-ip:/var/app/

# 6. Sync with rsync (excluding node_modules)
rsync -avz --exclude node_modules ./app/ alice@server-ip:/var/app/`,
      },
    },
    {
      id: 'linux-7',
      title: 'Lesson 7: Text Editing and File Processing',
      content: `Editing configuration files on a server, processing log files, and transforming text data are daily tasks. This lesson covers the essential text tools every server administrator uses.

NANO — BEGINNER-FRIENDLY EDITOR
  nano /etc/nginx/nginx.conf   — open a file
  Ctrl+O, Enter               — save
  Ctrl+X                      — exit
  Ctrl+W                      — search
  Ctrl+K                      — cut a line
  Ctrl+U                      — paste

Nano shows shortcuts at the bottom. The ^ symbol means Ctrl.

VIM — POWERFUL MODAL EDITOR (OPTIONAL BUT WIDESPREAD)
  vim file.txt       — open
  i                  — enter Insert mode (type text)
  Escape             — return to Normal mode
  :w                 — save
  :q                 — quit (fails if unsaved changes)
  :wq                — save and quit
  :q!                — quit without saving
  /pattern           — search forward
  n                  — next match
  dd                 — delete line
  yy                 — copy line
  p                  — paste

If you accidentally open vim and cannot figure out how to exit: press Escape several times, then type :q! and press Enter.

GREP — SEARCHING FILE CONTENTS
  grep "ERROR" app.log                    — lines containing ERROR
  grep -n "ERROR" app.log                 — with line numbers
  grep -c "ERROR" app.log                 — count matching lines
  grep -v "DEBUG" app.log                 — lines NOT matching
  grep -E "ERROR|WARN" app.log            — multiple patterns (extended regex)
  grep -r "JWT_SECRET" . --include="*.js" — recursive, specific file type

AWK — PROCESS COLUMNS
  awk '{print $1}' access.log            — print first column
  awk '{print $1, $7}' access.log        — print columns 1 and 7
  awk '/POST/ {print $7}' access.log     — lines matching POST, print column 7
  awk 'NR>5 && NR<10' file.txt           — print lines 6-9

SED — STREAM EDITOR (FIND AND REPLACE)
  sed 's/localhost/0.0.0.0/g' config.txt       — replace all occurrences
  sed -i 's/localhost/0.0.0.0/g' config.txt    — in-place edit (modifies file!)
  sed -n '5,10p' file.txt                      — print lines 5-10
  sed '/^#/d' config.txt                       — delete comment lines

SORT, UNIQ, WC
  sort file.txt                 — alphabetical sort
  sort -n numbers.txt           — numeric sort
  sort -rn numbers.txt          — reverse numeric sort
  uniq                          — remove consecutive duplicates
  sort file.txt | uniq -c       — count occurrences
  wc -l file.txt                — count lines
  wc -w file.txt                — count words

PIPELINES — COMBINING TOOLS
  cat access.log | grep "POST /auth" | awk '{print $1}' | sort | uniq -c | sort -rn
  # Output: IP addresses that sent POST /auth requests, most frequent first
  # Useful for detecting brute-force login attempts

  journalctl -u notes-api --since "1 hour ago" | grep ERROR | wc -l
  # Count error log lines in the last hour`,
      quiz: [
        {
          question: 'You are editing /etc/nginx/nginx.conf with nano and want to save without exiting. What do you press?',
          options: ['Ctrl+S', 'Ctrl+O then Enter', 'Ctrl+W', 'Ctrl+X'],
          answer: 1,
        },
        {
          question: 'Which grep flag shows line numbers alongside matching lines?',
          options: ['-l (files with matches)', '-n (line numbers)', '-c (count)', '-v (invert match)'],
          answer: 1,
        },
        {
          question: 'You want to count how many times "ERROR" appears in app.log. Which command is most direct?',
          options: [
            'grep "ERROR" app.log | wc -l',
            'grep -c "ERROR" app.log',
            'awk "/ERROR/ {count++} END {print count}" app.log',
            'All three produce the same result — grep -c is most direct',
          ],
          answer: 3,
        },
        {
          question: 'What does sed -i \'s/localhost/0.0.0.0/g\' config.txt do?',
          options: [
            'It prints the modified content to stdout without changing the file',
            'It modifies config.txt in place, replacing every occurrence of "localhost" with "0.0.0.0"',
            'It creates config.txt.bak before modifying — the -i flag means "interactive"',
            'It searches for files named config.txt and replaces their content',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 7,
        projectStepLabel: 'Process log files with command-line tools',
        prompt: 'Create a sample access.log file with 20 lines of fake HTTP log entries in common log format (IP, date, method, path, status, bytes). Use grep to find only POST requests. Use awk to extract IP addresses and status codes. Use sort and uniq -c to count requests per IP. Pipe all stages together in one command.',
        starterCode: `# log-processing.sh

# 1. Create a sample log file (20 lines of fake access logs)
# Use echo or a here-document to create access.log
# Format: IP - - [date] "METHOD /path HTTP/1.1" STATUS bytes

# 2. Find only POST requests
# Command:

# 3. Extract IP addresses from POST requests
# Command (pipe grep into awk):

# 4. Count requests per IP (most frequent first)
# Full pipeline:`,
        solution: `# log-processing.sh

# 1. Create sample log
cat > access.log << 'EOF'
192.168.1.1 - - [01/Jan/2026:10:00:00] "GET /health HTTP/1.1" 200 42
192.168.1.2 - - [01/Jan/2026:10:00:01] "POST /auth/login HTTP/1.1" 401 55
192.168.1.1 - - [01/Jan/2026:10:00:02] "GET /api/notes HTTP/1.1" 200 312
192.168.1.3 - - [01/Jan/2026:10:00:03] "POST /auth/login HTTP/1.1" 401 55
192.168.1.2 - - [01/Jan/2026:10:00:04] "POST /auth/login HTTP/1.1" 200 189
EOF

# 2. Find POST requests
grep "POST" access.log

# 3. Extract IPs from POST requests
grep "POST" access.log | awk '{print $1}'

# 4. Count requests per IP, most frequent first
grep "POST" access.log | awk '{print $1}' | sort | uniq -c | sort -rn`,
      },
    },
    {
      id: 'linux-8',
      title: 'Lesson 8: Shell Scripting and Automation',
      content: `A shell script is a text file containing shell commands that run in sequence. Scripts automate repetitive tasks — deployments, backups, health checks, cleanup jobs — so they run reliably without manual intervention.

CREATING A SCRIPT
  #!/bin/bash
  # The shebang line tells the OS which interpreter to use

  echo "Hello from the script!"

  # Make executable and run:
  chmod +x myscript.sh
  ./myscript.sh

VARIABLES
  NAME="Alice"
  echo "Hello, $NAME"
  echo "Hello, ${NAME}!"  # braces are needed when concatenating

  # Command substitution
  NODE_VERSION=$(node --version)
  echo "Running Node.js $NODE_VERSION"

  # Read from stdin
  read -p "Enter username: " USERNAME

CONDITIONALS
  if [ -f /var/app/.env ]; then
    echo ".env exists"
  else
    echo ".env missing — cannot start"
    exit 1
  fi

  # Common test flags:
  -f FILE   — file exists
  -d DIR    — directory exists
  -z "$VAR" — variable is empty
  -n "$VAR" — variable is not empty
  $? -eq 0  — last command succeeded (exit code 0)

LOOPS
  # For loop
  for FILE in /var/log/*.log; do
    echo "Processing $FILE"
    gzip "$FILE"
  done

  # While loop
  RETRIES=0
  while ! curl -s http://localhost:3000/health > /dev/null; do
    RETRIES=$((RETRIES + 1))
    if [ $RETRIES -ge 10 ]; then
      echo "API did not start after 10 attempts"
      exit 1
    fi
    echo "Waiting for API... ($RETRIES)"
    sleep 2
  done
  echo "API is up!"

FUNCTIONS
  check_port() {
    local PORT=$1
    if ss -tlnp | grep -q ":$PORT "; then
      echo "Port $PORT is in use"
      return 0
    else
      echo "Port $PORT is free"
      return 1
    fi
  }

  check_port 3000
  check_port 5432

A DEPLOY SCRIPT
  #!/bin/bash
  set -e    # exit immediately if any command fails

  APP_DIR="/var/app"
  REPO="git@github.com:yourname/notes-api.git"

  echo "--- Pulling latest code ---"
  cd "$APP_DIR"
  git pull origin main

  echo "--- Installing dependencies ---"
  npm ci --omit=dev

  echo "--- Running migrations ---"
  node migrations/run.js

  echo "--- Restarting service ---"
  sudo systemctl restart notes-api

  echo "--- Waiting for health check ---"
  sleep 3
  curl -sf http://localhost:3000/health | jq
  echo "Deploy complete!"

CRON JOBS — SCHEDULED TASKS
  crontab -e      — edit your cron jobs
  crontab -l      — list current cron jobs

  # Cron syntax: minute hour day-of-month month day-of-week command
  # Fields:        0-59  0-23      1-31       1-12    0-7

  # Examples:
  0 2 * * * /var/app/scripts/backup.sh       # 2 AM every day
  */5 * * * * /var/app/scripts/healthcheck.sh  # every 5 minutes
  0 0 1 * * /var/app/scripts/monthly.sh      # midnight on 1st of each month

  # Redirect output to a log:
  0 2 * * * /var/app/scripts/backup.sh >> /var/log/backup.log 2>&1`,
      quiz: [
        {
          question: 'What does set -e do at the top of a shell script?',
          options: [
            'It enables extended glob patterns for file matching',
            'It causes the script to exit immediately if any command returns a non-zero exit code',
            'It echoes every command to stderr before executing it',
            'It runs the script in strict mode, disabling variable expansion',
          ],
          answer: 1,
        },
        {
          question: 'What does the cron entry "*/5 * * * * /path/to/script.sh" mean?',
          options: [
            'Run the script on the 5th minute of every hour',
            'Run the script every 5 minutes',
            'Run the script every 5 hours',
            'Run the script 5 times per day at equal intervals',
          ],
          answer: 1,
        },
        {
          question: 'You need to check if a file exists before reading it. Which test is correct?',
          options: [
            'if [ -d /var/app/.env ]',
            'if [ -e /var/app/.env ]',
            'if [ -f /var/app/.env ]',
            'if [ -r /var/app/.env ]',
          ],
          answer: 2,
        },
        {
          question: 'What does >> /var/log/backup.log 2>&1 do at the end of a cron command?',
          options: [
            'It runs the command twice and compares the outputs',
            'It appends stdout to the log file and also redirects stderr to the same log file',
            'It limits the log file to 2 GB before rotating',
            'It sends the output to email address 1 as defined in /etc/aliases',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 8,
        projectStepLabel: 'Write a deployment and backup script',
        prompt: 'Write a deploy.sh script that: (1) uses set -e; (2) pulls the latest code from git; (3) runs npm ci --omit=dev; (4) restarts the systemd service; (5) waits for the health check in a loop (max 10 retries, 2 second sleep). Write a backup.sh that creates a timestamped gzip backup of /var/app to /var/backups/. Add a cron job that runs backup.sh at 3 AM daily.',
        starterCode: `#!/bin/bash
# deploy.sh
set -e

APP_DIR="/var/app"

# 1. Pull latest code
# 2. Install prod dependencies
# 3. Restart systemd service
# 4. Wait for health check (loop, max 10 retries)

---

#!/bin/bash
# backup.sh

BACKUP_DIR="/var/backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

# Create timestamped backup of /var/app

---

# cron entry for 3 AM daily backup:`,
        solution: `#!/bin/bash
# deploy.sh
set -e

APP_DIR="/var/app"

cd "$APP_DIR"
git pull origin main
npm ci --omit=dev
sudo systemctl restart notes-api

RETRIES=0
until curl -sf http://localhost:3000/health > /dev/null; do
  RETRIES=$((RETRIES + 1))
  if [ $RETRIES -ge 10 ]; then
    echo "ERROR: API did not start" && exit 1
  fi
  echo "Waiting ($RETRIES/10)..."
  sleep 2
done
echo "Deploy complete!"

---

#!/bin/bash
# backup.sh

BACKUP_DIR="/var/backups"
mkdir -p "$BACKUP_DIR"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
tar -czf "$BACKUP_DIR/app_$TIMESTAMP.tar.gz" /var/app

---

# crontab -e entry:
0 3 * * * /var/app/scripts/backup.sh >> /var/log/backup.log 2>&1`,
      },
    },
  ],
};

window.linuxModule = linuxModule;
