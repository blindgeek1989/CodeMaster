'use strict';

const bashModule = {
  id: 'bash',
  title: 'Bash Scripting',
  description: 'Bash is the default shell on most Linux systems and macOS. Beyond running commands interactively, Bash is a full scripting language for automating tasks, writing deployment scripts, managing files, and chaining tools together.',
  objectives: [
    'Understand what Bash is and how it relates to the shell, terminal, and operating system',
    'Declare and use variables, perform string manipulation, and use command substitution',
    'Write conditional logic using if, elif, else, and test expressions',
    'Automate repetitive work using for and while loops',
    'Define reusable functions and pass arguments to them',
    'Work with files, pipelines, and standard Unix text-processing tools',
  ],
  goals: [
    'Write a Bash script from scratch with a shebang line and make it executable',
    'Store a command\'s output in a variable using $() substitution',
    'Use file tests (-f, -d, -e) to check whether a path exists before acting on it',
    'Loop over all .log files in a directory and move them to an archive folder',
    'Write a function that accepts two arguments and prints a formatted message',
    'Chain three commands with pipes so each command\'s output feeds the next',
    'Redirect stderr to /dev/null to silence error messages from a command',
    'Write a script that reads a file line by line and processes each line',
  ],
  lessons: [
    {
      id: 'bash-1',
      title: 'Lesson 1: What Is Bash?',
      content: `Bash stands for Bourne Again SHell. It is the command interpreter that most Linux systems and macOS use by default. When you open a terminal and type a command, Bash is what reads and executes it.

THE RELATIONSHIP BETWEEN TERMINAL, SHELL, AND OS
  Terminal (emulator) — the program you open (GNOME Terminal, iTerm2, Windows Terminal)
    It displays text and captures keystrokes. It is just a window.
  Shell — the program running inside the terminal (bash, zsh, fish, sh)
    It interprets your commands and talks to the operating system.
  Operating system — the kernel (Linux, macOS, Windows WSL)
    It actually runs programs and manages hardware.

  When you type ls, Bash asks the OS to run /bin/ls and displays the result.

BASH VS SH VS ZSH
  sh      — the original Bourne Shell; minimal, available on every Unix system
  bash    — the Bourne Again Shell; extends sh with arrays, [[ ]], process substitution
  zsh     — Z Shell; extends bash with better autocomplete and theming (default on macOS since 2019)
  Scripts that start with #!/bin/bash use Bash features; #!/bin/sh must stay POSIX-compatible.

THE SHEBANG LINE
  The first line of a script tells the OS which interpreter to use:
  #!/bin/bash
  This line is called a shebang (or hashbang). Without it, the OS uses the current shell,
  which may not be Bash on all systems.

MAKING A SCRIPT EXECUTABLE
  By default, text files are not executable. You need to grant execute permission:
  chmod +x myscript.sh     — give execute permission
  ./myscript.sh            — run it
  bash myscript.sh         — alternatively, run it with bash directly (no chmod needed)

COMMENTS
  Anything after # on a line is a comment and is ignored by Bash:
  #!/bin/bash
  # This script backs up the notes directory
  cp -r ~/notes ~/notes-backup   # copy the folder`,
      quiz: [
        {
          question: 'What is the purpose of the shebang line (#!/bin/bash) at the top of a script?',
          options: [
            'It is a comment that documents the script author',
            'It tells the OS which interpreter to use to run the script',
            'It sets the working directory when the script runs',
            'It makes the script executable without chmod',
          ],
          answer: 1,
        },
        {
          question: 'What is the difference between the terminal and the shell?',
          options: [
            'They are the same thing with different names',
            'The terminal is the OS; the shell is the window',
            'The terminal is the window that displays text; the shell is the program inside it that interprets commands',
            'The shell runs graphical apps; the terminal runs command-line tools',
          ],
          answer: 2,
        },
        {
          question: 'You have a script called deploy.sh. After running chmod +x deploy.sh, how do you execute it from the same directory?',
          options: ['run deploy.sh', './deploy.sh', 'exec deploy.sh', 'start deploy.sh'],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write the beginning of a Bash script: add the correct shebang line, then a comment describing what the script does, then a command that prints "Script started" to the terminal.',
        starterCode: `# Add shebang line here

# Add a comment: "This script prints a greeting"

# Print "Script started"
`,
        solution: `#!/bin/bash
# This script prints a greeting

echo "Script started"
`,
      },
    },
    {
      id: 'bash-2',
      title: 'Lesson 2: Variables and Strings',
      content: `Variables in Bash store text, numbers, or the output of commands. Variable assignment has strict syntax: no spaces around the equals sign.

VARIABLE ASSIGNMENT
  NAME="Alice"          — correct: no spaces around =
  NAME = "Alice"        — WRONG: Bash tries to run a command called NAME
  AGE=30                — numbers are stored as strings; Bash has no types

ACCESSING VARIABLES
  echo $NAME            — prints Alice
  echo "Hello, $NAME"   — double quotes allow variable expansion
  echo 'Hello, $NAME'   — single quotes suppress expansion; prints literally $NAME
  echo ${NAME}          — braces are useful when concatenating: ${NAME}s prints Alices

COMMAND SUBSTITUTION
  Capture the output of a command and store it in a variable:
  TODAY=$(date +%Y-%m-%d)       — runs date, stores result
  FILES=$(ls ~/documents)       — stores list of files
  LINES=$(wc -l < report.txt)   — counts lines in a file

ARITHMETIC
  Bash does integer arithmetic inside $(( )):
  RESULT=$((5 + 3))      — 8
  DOUBLE=$((AGE * 2))    — works if AGE contains a number
  echo $((10 / 3))       — 3  (integer division, no fractions)

  For floating-point math, pipe to bc:
  echo "scale=2; 10 / 3" | bc   — 3.33

SPECIAL VARIABLES
  $0        — name of the script itself
  $1, $2    — first, second argument passed to the script
  $@        — all arguments as separate words
  $#        — number of arguments
  $?        — exit code of the last command (0 = success, non-zero = error)
  $$        — PID of the current shell process

QUOTING RULES
  "double quotes"   — allow variable expansion and command substitution
  'single quotes'   — treat everything literally; no expansion
  Unquoted          — word splitting and glob expansion happen (usually not what you want)

  Always quote variables that might contain spaces:
  FILE="my document.txt"
  cat "$FILE"    — correct; treats the name as one argument
  cat $FILE      — WRONG: cat my document.txt runs cat with two arguments`,
      quiz: [
        {
          question: 'Which assignment is correct Bash syntax?',
          options: ['NAME = "Alice"', 'set NAME="Alice"', 'NAME="Alice"', 'var NAME="Alice"'],
          answer: 2,
        },
        {
          question: 'What does $(date) do when it appears in a Bash script?',
          options: [
            'It prints the literal text "date" to the terminal',
            'It runs the date command and substitutes the output in place',
            'It converts a variable to a date format',
            'It imports the date function from the shell library',
          ],
          answer: 1,
        },
        {
          question: 'What does $? contain after a command runs?',
          options: [
            'The output text of the command',
            'The PID of the command\'s process',
            'The exit code of the last command (0 = success)',
            'The name of the command that was run',
          ],
          answer: 2,
        },
        {
          question: 'What is the difference between "double" and \'single\' quotes in Bash?',
          options: [
            'Double quotes are for numbers; single quotes are for strings',
            'Double quotes allow variable/command expansion; single quotes treat everything literally',
            'Single quotes allow expansion; double quotes do not',
            'There is no difference in Bash',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a Bash script that assigns your name to a variable called MY_NAME and the current year (using command substitution with the date command) to a variable called YEAR. Then echo a greeting like: "Hello, Alice! The year is 2026."',
        starterCode: `#!/bin/bash
MY_NAME="Alice"
YEAR=$(date +%Y)

# Echo the greeting using the two variables
`,
        solution: `#!/bin/bash
MY_NAME="Alice"
YEAR=$(date +%Y)

echo "Hello, ${MY_NAME}! The year is ${YEAR}."
`,
      },
    },
    {
      id: 'bash-3',
      title: 'Lesson 3: Conditionals',
      content: `Bash conditionals test a condition and execute different code based on the result. The [[ ]] construct is the modern, preferred way to write tests.

IF / ELIF / ELSE SYNTAX
  if [[ condition ]]; then
      # commands if true
  elif [[ other_condition ]]; then
      # commands if elif is true
  else
      # commands if none were true
  fi

  The spaces inside [[ ]] are required. Forgetting them causes a syntax error.

STRING TESTS
  [[ "$A" == "$B" ]]     — equal
  [[ "$A" != "$B" ]]     — not equal
  [[ -z "$A" ]]          — true if A is empty (zero length)
  [[ -n "$A" ]]          — true if A is not empty (non-zero length)
  [[ "$A" < "$B" ]]      — alphabetically less than (lexicographic)

NUMERIC TESTS
  [[ $N -eq 10 ]]    — equal
  [[ $N -ne 10 ]]    — not equal
  [[ $N -lt 10 ]]    — less than
  [[ $N -gt 10 ]]    — greater than
  [[ $N -le 10 ]]    — less than or equal
  [[ $N -ge 10 ]]    — greater than or equal

FILE TESTS
  [[ -f "$PATH" ]]   — true if PATH is a regular file
  [[ -d "$PATH" ]]   — true if PATH is a directory
  [[ -e "$PATH" ]]   — true if PATH exists (file or directory)
  [[ -r "$PATH" ]]   — true if PATH is readable
  [[ -w "$PATH" ]]   — true if PATH is writable
  [[ -x "$PATH" ]]   — true if PATH is executable

COMPOUND CONDITIONS
  [[ $A && $B ]]     — both A and B must be true
  [[ $A || $B ]]     — either A or B must be true
  [[ ! $A ]]         — negation: true if A is false

THE EXIT CODE SHORTCUT
  Commands have exit codes: 0 is success (true), non-zero is failure (false).
  You can use them directly:
  if grep -q "error" app.log; then
      echo "errors found"
  fi`,
      quiz: [
        {
          question: 'Which test checks whether a variable is an empty string?',
          options: ['[[ $VAR == "" ]]', '[[ -z "$VAR" ]]', '[[ -n "$VAR" ]]', '[[ $VAR -eq 0 ]]'],
          answer: 1,
        },
        {
          question: 'You want to check if a file called config.json exists before reading it. Which test is correct?',
          options: ['[[ -d "config.json" ]]', '[[ -f "config.json" ]]', '[[ -x "config.json" ]]', '[[ -n "config.json" ]]'],
          answer: 1,
        },
        {
          question: 'What does the -gt operator test in a numeric comparison?',
          options: ['Greater than or equal', 'Greater than', 'Is a positive number', 'Has no leading zeros'],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a Bash script that checks if a variable SCORE (set to 85) is greater than or equal to 90 (print "Grade: A"), greater than or equal to 70 (print "Grade: B"), or else (print "Grade: F"). Use if/elif/else.',
        starterCode: `#!/bin/bash
SCORE=85

# Write if/elif/else to print the grade
`,
        solution: `#!/bin/bash
SCORE=85

if [[ $SCORE -ge 90 ]]; then
    echo "Grade: A"
elif [[ $SCORE -ge 70 ]]; then
    echo "Grade: B"
else
    echo "Grade: F"
fi
`,
      },
    },
    {
      id: 'bash-4',
      title: 'Lesson 4: Loops',
      content: `Loops let you repeat commands for a list of items or while a condition holds. Bash has three loop types: for, while, and until.

FOR LOOP OVER A LIST
  for item in one two three; do
      echo "$item"
  done

FOR LOOP OVER FILES
  for file in *.log; do
      echo "Processing $file"
      gzip "$file"
  done

FOR LOOP OVER A RANGE
  for i in {1..5}; do
      echo "Step $i"
  done

C-STYLE FOR LOOP
  for (( i=0; i<10; i++ )); do
      echo $i
  done

WHILE LOOP
  COUNT=1
  while [[ $COUNT -le 5 ]]; do
      echo "Count: $COUNT"
      COUNT=$((COUNT + 1))
  done

READ A FILE LINE BY LINE
  while IFS= read -r line; do
      echo "Line: $line"
  done < input.txt

  IFS=     — prevents stripping of leading/trailing whitespace
  -r        — prevents backslash interpretation

UNTIL LOOP
  until [[ condition ]]; do   — runs until condition becomes true (opposite of while)
      # commands
  done

BREAK AND CONTINUE
  break     — exit the loop immediately
  continue  — skip the rest of the current iteration and go to the next

  for i in {1..10}; do
      [[ $i -eq 5 ]] && break      — stop at 5
      [[ $((i % 2)) -eq 0 ]] && continue   — skip even numbers
      echo $i
  done

LOOPING OVER COMMAND OUTPUT
  for dir in $(find . -maxdepth 1 -type d); do
      echo "Directory: $dir"
  done
  Note: this breaks on filenames with spaces. Use while read instead for safety:
  find . -maxdepth 1 -type d | while IFS= read -r dir; do
      echo "Directory: $dir"
  done`,
      quiz: [
        {
          question: 'Which for loop iterates over the numbers 1 through 5?',
          options: ['for i in (1..5)', 'for i in {1..5}', 'for i = 1 to 5', 'for (i=1; i<=5; i++)'],
          answer: 1,
        },
        {
          question: 'You want to process every .csv file in the current directory. Which loop header is correct?',
          options: ['for file in "*.csv"', 'for *.csv in file', 'for file in *.csv', 'foreach file (*.csv)'],
          answer: 2,
        },
        {
          question: 'What does the break statement do inside a loop?',
          options: [
            'Pauses the loop for one second then continues',
            'Skips the current iteration and moves to the next',
            'Exits the loop immediately',
            'Terminates the entire script',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a Bash script using a for loop that iterates over a list of three fruits: apple, banana, cherry. Print each fruit name on its own line.',
        starterCode: `#!/bin/bash

for fruit in apple banana cherry; do
    # Print the fruit name
done
`,
        solution: `#!/bin/bash

for fruit in apple banana cherry; do
    echo "$fruit"
done
`,
      },
    },
    {
      id: 'bash-5',
      title: 'Lesson 5: Functions and Arguments',
      content: `Functions let you group commands into reusable, named blocks. Arguments let you pass data into scripts and functions.

DEFINING A FUNCTION
  Two equivalent syntaxes:
  greet() {
      echo "Hello, $1!"
  }

  function greet {
      echo "Hello, $1!"
  }

  Functions must be defined before they are called.

CALLING A FUNCTION
  greet "Alice"       — prints: Hello, Alice!
  greet "Bob"         — prints: Hello, Bob!

FUNCTION ARGUMENTS
  Inside a function, arguments are $1, $2, $3, etc. — just like script arguments.
  $@ inside a function refers to the function's arguments (not the script's).

  add() {
      local result=$(( $1 + $2 ))
      echo $result
  }
  SUM=$(add 10 20)    — captures the echo output: 30

LOCAL VARIABLES
  Variables in Bash are global by default. Use local to restrict them to the function:
  greet() {
      local name="$1"    — local is only visible inside greet
      echo "Hello, $name"
  }

RETURNING VALUES
  Bash functions return an exit code (0–255), not a value.
  To "return" a string, echo it and capture it with $():
  get_hostname() {
      echo "$(hostname)"
  }
  HOST=$(get_hostname)

SCRIPT ARGUMENTS
  When you run ./deploy.sh production 3000:
  $1 = "production"
  $2 = "3000"
  $# = 2
  $@ = "production 3000"

  Checking for required arguments:
  if [[ $# -lt 2 ]]; then
      echo "Usage: $0 <environment> <port>"
      exit 1
  fi

SOURCING A FILE
  source ./helpers.sh     — load functions from another file into the current shell
  . ./helpers.sh          — shorthand (POSIX-compatible)
  Sourced files run in the current shell, so their variables and functions become available.`,
      quiz: [
        {
          question: 'Inside a Bash function, what does $1 refer to?',
          options: [
            'The first argument to the script, not the function',
            'The first argument passed to the function',
            'The function\'s name',
            'The exit code of the previous command',
          ],
          answer: 1,
        },
        {
          question: 'How do you make a variable local to a function so it does not leak into the global scope?',
          options: ['Prefix it with private', 'Declare it with local', 'Use -- before the name', 'Put it in parentheses'],
          answer: 1,
        },
        {
          question: 'What is the standard way to return a string value from a Bash function?',
          options: [
            'Use the return keyword followed by the string',
            'Write the value to a global variable',
            'echo the value inside the function and capture it with $()',
            'Use the yield keyword',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a Bash function called greet_user that accepts a name as its first argument ($1) and prints "Welcome, <name>!" Echo "No name provided" if no argument is given. Call the function twice from the same script: once with "Alice" and once with no argument.',
        starterCode: `#!/bin/bash

greet_user() {
    # Check if $1 is empty; if so echo "No name provided"
    # Otherwise echo "Welcome, $1!"
}

greet_user "Alice"
greet_user
`,
        solution: `#!/bin/bash

greet_user() {
    if [[ -z "$1" ]]; then
        echo "No name provided"
    else
        echo "Welcome, $1!"
    fi
}

greet_user "Alice"
greet_user
`,
      },
    },
    {
      id: 'bash-6',
      title: 'Lesson 6: Files, Pipelines, and Text Processing',
      content: `Bash shines when you combine commands with pipes and redirects. The Unix philosophy is: each tool does one thing well, and you chain them together.

READING AND WRITING FILES
  cat file.txt                  — print entire file
  echo "text" > file.txt        — overwrite file (creates if not exists)
  echo "text" >> file.txt       — append to file
  while IFS= read -r line; do echo "$line"; done < file.txt  — read line by line

REDIRECTING OUTPUT
  command > output.txt          — redirect stdout to file (overwrite)
  command >> output.txt         — append stdout to file
  command 2> errors.txt         — redirect stderr to file
  command > output.txt 2>&1     — redirect both stdout and stderr to the same file
  command > /dev/null           — discard stdout (suppress output)
  command 2>/dev/null           — suppress error messages

PIPES
  command1 | command2           — stdout of command1 becomes stdin of command2
  ls -la | grep "\.log"         — list files, filter to .log files
  cat access.log | grep "404" | wc -l  — count 404 errors

COMMON TEXT-PROCESSING TOOLS
  grep "pattern" file       — print lines matching pattern
  grep -v "pattern" file    — print lines NOT matching pattern
  grep -c "pattern" file    — count matching lines

  sed 's/old/new/g' file    — substitute text (g = all occurrences per line)
  sed '/pattern/d' file     — delete lines matching pattern

  awk '{print $1}' file     — print first whitespace-delimited field of each line
  awk -F, '{print $2}' file — use comma as delimiter, print second field (CSV)

  sort file                 — sort lines alphabetically
  sort -n file              — sort numerically
  sort -r file              — reverse sort
  uniq                      — remove consecutive duplicate lines (usually after sort)
  sort file | uniq          — sort then deduplicate

  wc -l file                — count lines
  wc -w file                — count words
  cut -d: -f1 /etc/passwd   — cut field 1 using : as delimiter

  xargs                     — convert stdin into arguments for a command
  find . -name "*.tmp" | xargs rm    — delete all .tmp files found by find

HERE-DOCUMENTS
  Feed multi-line input directly to a command:
  cat <<EOF
  This is line one.
  This is line two.
  EOF

  mysql -u root -p mydb <<EOF
  SELECT * FROM users LIMIT 10;
  EOF`,
      quiz: [
        {
          question: 'What does command 2>/dev/null do?',
          options: [
            'Runs command in the background silently',
            'Redirects stderr to /dev/null, suppressing error messages',
            'Redirects stdout and stderr to /dev/null',
            'Sends command output to the null device for storage',
          ],
          answer: 1,
        },
        {
          question: 'What does the pipe operator (|) do?',
          options: [
            'Runs two commands at the same time in parallel',
            'Sends the stdout of the left command as stdin to the right command',
            'Separates multiple commands that run regardless of each other\'s success',
            'Writes output to two files simultaneously',
          ],
          answer: 1,
        },
        {
          question: 'You want to count how many lines in access.log contain the word "ERROR". Which pipeline is correct?',
          options: [
            'count "ERROR" access.log',
            'grep "ERROR" access.log | wc -l',
            'wc -l access.log | grep "ERROR"',
            'grep -c access.log "ERROR"',
          ],
          answer: 1,
        },
        {
          question: 'What does sed \'s/old/new/g\' do?',
          options: [
            'Searches for lines starting with "old" and deletes them',
            'Replaces the first occurrence of "old" with "new" on each line',
            'Replaces all occurrences of "old" with "new" on every line',
            'Globally deletes lines containing "old"',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a Bash one-liner (a single pipeline) that: lists all files in the current directory with ls, pipes through grep to keep only files ending in .js, and pipes through wc -l to count them. Store the result in a variable COUNT and echo "JS files: <count>".',
        starterCode: `#!/bin/bash

# Build the pipeline and store in COUNT
COUNT=$(ls | grep "\.js$" | wc -l)

# Echo the result
`,
        solution: `#!/bin/bash

COUNT=$(ls | grep "\.js$" | wc -l)

echo "JS files: $COUNT"
`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = bashModule;
if (typeof window !== 'undefined') window.bashModule = bashModule;
