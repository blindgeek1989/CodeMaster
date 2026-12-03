'use strict';

const progLangsModule = {
  id: 'prog-langs',
  title: 'Programming Language Fundamentals',
  description: 'Every programming language shares the same core building blocks. Learn the universal concepts — variables, control flow, functions, data structures — and see how they look in Python, JavaScript, Java, C, C++, Ruby, Go, Rust, and more. Master these ideas once; read any language forever.',
  objectives: [
    'Understand what a programming language is and how it turns ideas into instructions',
    'Identify the difference between compiled and interpreted languages',
    'Recognize variables, data types, and operators across multiple languages',
    'Read and write conditional logic (if/else) in several languages',
    'Understand loops and how every language repeats work',
    'Grasp how functions are defined and called across languages',
    'Compare arrays, lists, and dictionaries across languages',
    'Understand the basics of object-oriented programming',
    'Handle errors and exceptions across different languages and paradigms',
  ],
  goals: [
    'Read a code snippet in an unfamiliar language and identify its key parts',
    'Translate a simple algorithm from one language to another',
    'Explain the difference between compiled and interpreted languages',
    'Write a function in Python that uses variables, a loop, and a conditional',
  ],
  project: {
    name: 'Language Rosetta Stone',
    description: 'Write the same small program — a number guessing game — in both Python and JavaScript, demonstrating that the same logic can be expressed in any language.',
  },
  lessons: [
    {
      id: 'prog-langs-1',
      title: 'Lesson 1: What Is a Programming Language?',
      content: `A programming language is a formal system of rules that lets you give instructions to a computer. Computers only understand binary — a stream of ones and zeros — but no human wants to write in binary. Programming languages bridge that gap.

WHAT A PROGRAM ACTUALLY IS
A program is a list of instructions that a computer executes one at a time. When you write a program, you are writing a recipe. The computer follows that recipe exactly. It does not guess, improvise, or understand intent. It only does precisely what you say.

This is why learning to think clearly and precisely is the most important skill in programming — not memorizing syntax.

TWO FAMILIES: COMPILED AND INTERPRETED
Every programming language falls into one of two broad families, based on how the computer turns your instructions into action.

COMPILED LANGUAGES
A compiler is a program that reads your entire source code and translates it into machine code before the program ever runs. The result is a standalone executable file. When you run it, the computer executes the machine code directly.

Examples of compiled languages:
  - C         (1972) — the foundation of modern computing
  - C++       (1985) — C with object-oriented features; used in games, operating systems
  - Rust       (2010) — modern systems language with memory safety guarantees
  - Go         (2009) — Google's language for fast, concurrent server programs
  - Swift      (2014) — Apple's language for iOS and macOS apps
  - Java       (1995) — compiles to bytecode that runs on the Java Virtual Machine

Advantages of compiled languages:
  - Very fast at runtime because translation already happened
  - Errors are caught before the program runs
  - Single file is easy to distribute

INTERPRETED LANGUAGES
An interpreter reads your source code line by line and executes each instruction immediately, at runtime. There is no separate compilation step.

Examples of interpreted languages:
  - Python     (1991) — widely used for data science, automation, and web backends
  - JavaScript (1995) — the only language that runs natively in every web browser
  - Ruby       (1995) — elegant, expressive; popular for web development (Ruby on Rails)
  - PHP        (1994) — still powers about 75% of the web (including WordPress)
  - Bash       (1989) — the scripting language of Unix/Linux shells

Advantages of interpreted languages:
  - Faster to write and test — no compile step
  - Code is portable across machines without recompilation
  - Easier to experiment interactively

THE IN-BETWEEN: JUST-IN-TIME COMPILATION
Modern JavaScript engines (like V8 in Chrome) and Java's JVM use Just-In-Time (JIT) compilation. They interpret code at first but then compile the most-used parts to machine code on the fly. This gives them nearly the speed of compiled languages with the flexibility of interpreted ones.

WHAT ALL LANGUAGES HAVE IN COMMON
Despite their differences, every general-purpose programming language has the same core toolkit:

  1. Variables       — a named place to store data
  2. Data types      — the kind of data being stored (number, text, true/false)
  3. Operators       — symbols that perform operations on data (+, -, *, ==, &&)
  4. Conditionals    — instructions that run only when a condition is true (if/else)
  5. Loops           — instructions that repeat (for, while)
  6. Functions       — reusable named blocks of instructions
  7. Data structures — ways to organize collections of data (arrays, objects)
  8. Input/Output    — reading from the user; writing to the screen or a file

Master these eight concepts and you can read and write in virtually any language. The syntax — the specific spelling and punctuation rules — changes. The ideas do not.

A NOTE ON PARADIGMS
Languages also differ in their programming paradigm — the style of thinking they encourage.

  - Imperative / Procedural: You tell the computer exactly how to do something, step by step. (C, Python, JavaScript)
  - Object-Oriented (OOP): You model the problem as a collection of objects that have data and behavior. (Java, C++, Python, Ruby)
  - Functional: You express programs as mathematical functions with no side effects. (Haskell, Clojure; elements in Python, JavaScript, Rust)
  - Declarative: You describe what you want, not how to get it. (SQL, HTML)

Most modern languages are multi-paradigm — they support several styles and let you choose the right tool for each problem.`,
      quiz: [
        {
          question: 'What is the main difference between a compiled and an interpreted language?',
          options: [
            'Compiled languages are always faster than interpreted languages',
            'A compiler translates the entire program before it runs; an interpreter executes it line by line at runtime',
            'Interpreted languages cannot use functions',
            'Compiled languages can only run on Windows',
          ],
          answer: 'A compiler translates the entire program before it runs; an interpreter executes it line by line at runtime',
        },
        {
          question: 'Which of the following is a compiled language?',
          options: ['Python', 'Ruby', 'PHP', 'Go'],
          answer: 'Go',
        },
        {
          question: 'What do ALL general-purpose programming languages have in common?',
          options: [
            'They all use curly braces for code blocks',
            'They all share the same core concepts: variables, operators, conditionals, loops, and functions',
            'They all compile to machine code',
            'They all require a runtime environment',
          ],
          answer: 'They all share the same core concepts: variables, operators, conditionals, loops, and functions',
        },
      ],
      exercise: {
        prompt: 'Write a Python program that prints the name of one compiled language and one interpreted language, then prints "They both have variables and functions." on a third line.',
        starterCode: `# Replace the placeholders with real language names
compiled_language = "???"
interpreted_language = "???"

print(compiled_language)
print(interpreted_language)
print("They both have variables and functions.")`,
        solution: `compiled_language = "Go"
interpreted_language = "Python"

print(compiled_language)
print(interpreted_language)
print("They both have variables and functions.")`,
      },
    },

    {
      id: 'prog-langs-2',
      title: 'Lesson 2: Variables and Data Types',
      content: `A variable is a named container that holds a value. The name lets you refer to that value throughout your program. The value can change as the program runs — that is why they are called variables.

HOW TO THINK ABOUT VARIABLES
Imagine a labeled box. The label is the variable name. Whatever you put in the box is the value. You can look inside the box, replace its contents, or use its contents in a calculation.

DECLARING VARIABLES ACROSS LANGUAGES
Every language lets you create variables, but the syntax differs.

Python (no keyword needed — just assign):
  name = "Alice"
  age = 30
  is_active = True

JavaScript (use let or const):
  let name = "Alice";
  const age = 30;
  let isActive = true;

Java (must declare the type explicitly):
  String name = "Alice";
  int age = 30;
  boolean isActive = true;

C (same as Java — explicit type required):
  char name[] = "Alice";
  int age = 30;
  int isActive = 1;   // C has no boolean; use 0 and 1

Go (short declaration with :=):
  name := "Alice"
  age := 30
  isActive := true

Rust (use let; variables are immutable by default):
  let name = "Alice";
  let age = 30;
  let is_active = true;

Ruby (no keyword — just assign, like Python):
  name = "Alice"
  age = 30
  is_active = true

Notice the pattern: every language lets you give a name to a value. The keyword and punctuation vary.

THE CORE DATA TYPES
Every language has a set of built-in data types. These are the building blocks of all data.

INTEGER — whole numbers
  Python:      x = 42
  JavaScript:  let x = 42;
  Java:        int x = 42;
  Go:          x := 42
  Rust:        let x: i32 = 42;

FLOATING-POINT — numbers with decimal points
  Python:      pi = 3.14159
  JavaScript:  let pi = 3.14159;
  Java:        double pi = 3.14159;
  C:           float pi = 3.14159f;
  Go:          pi := 3.14159

STRING — text (a sequence of characters)
  Python:      greeting = "Hello, world"
  JavaScript:  let greeting = "Hello, world";
  Java:        String greeting = "Hello, world";
  Ruby:        greeting = "Hello, world"

BOOLEAN — true or false
  Python:      is_logged_in = True          # Capital T and F in Python
  JavaScript:  let isLoggedIn = true;        # lowercase in JavaScript
  Java:        boolean isLoggedIn = true;
  Go:          isLoggedIn := true

NULL / NONE / NIL — the intentional absence of a value
  Python:      result = None
  JavaScript:  let result = null;
  Java:        String result = null;
  Go:          var result *string = nil      // only for pointer types
  Ruby:        result = nil

STATIC vs DYNAMIC TYPING
This is one of the biggest dividing lines between languages.

DYNAMICALLY TYPED languages (Python, JavaScript, Ruby) figure out the type of a variable at runtime. You do not need to declare the type — the language infers it from the value.

  Python:
    x = 10        # x is an integer
    x = "hello"   # now x is a string — this is allowed

STATICALLY TYPED languages (Java, C, Go, Rust) require you to declare the type at compile time. You cannot change a variable's type later.

  Java:
    int x = 10;
    x = "hello";   // ERROR — cannot assign a String to an int

ADVANTAGES OF STATIC TYPING:
  - Errors are caught before the program runs
  - Code is often faster because the compiler can optimize
  - Easier to understand large codebases because types are explicit

ADVANTAGES OF DYNAMIC TYPING:
  - Faster to write; no need to think about types for every variable
  - More flexible for quick scripts and experiments

TYPE INFERENCE
Some statically typed languages (Go, Rust, Kotlin, TypeScript) can figure out the type automatically from the assigned value. This gives you the safety of static typing without the verbosity.

  Go:
    age := 30       // Go infers this is an int — you did not have to write "int age"

NAMING CONVENTIONS
Languages differ in how they expect variable names to be formatted.

  camelCase        — JavaScript, Java       (myVariableName)
  snake_case       — Python, Rust, Ruby     (my_variable_name)
  PascalCase       — C#, exported Go names  (MyVariableName)
  SCREAMING_SNAKE  — constants in many langs (MAX_RETRIES)

The underlying idea is the same: a readable, descriptive name that tells you what the variable holds.`,
      quiz: [
        {
          question: 'Which of the following correctly declares a string variable in Python?',
          options: [
            'String name = "Alice";',
            'let name = "Alice";',
            'name = "Alice"',
            'var name string = "Alice"',
          ],
          answer: 'name = "Alice"',
        },
        {
          question: 'What is the difference between a dynamically typed language and a statically typed language?',
          options: [
            'Dynamically typed languages run faster',
            'In statically typed languages, variable types are declared and checked at compile time; in dynamically typed languages, types are determined at runtime',
            'Statically typed languages do not support strings',
            'Dynamically typed languages cannot use integers',
          ],
          answer: 'In statically typed languages, variable types are declared and checked at compile time; in dynamically typed languages, types are determined at runtime',
        },
        {
          question: 'What naming convention does Python use for variables?',
          options: ['camelCase', 'PascalCase', 'snake_case', 'SCREAMING_SNAKE'],
          answer: 'snake_case',
        },
      ],
      exercise: {
        prompt: 'Create four variables in Python: an integer representing your age, a float representing your height in meters, a string with your first name, and a boolean set to True if you like coding. Then print all four.',
        starterCode: `# Create your four variables here
age =
height =
name =
likes_coding =

# Print them
print(age)
print(height)
print(name)
print(likes_coding)`,
        solution: `age = 25
height = 1.75
name = "Alex"
likes_coding = True

print(age)
print(height)
print(name)
print(likes_coding)`,
      },
    },

    {
      id: 'prog-langs-3',
      title: 'Lesson 3: Operators — The Math and Logic of Code',
      content: `Operators are symbols that perform operations on values. Every language has them. The symbols are almost always identical. This is one area where switching languages costs almost nothing.

ARITHMETIC OPERATORS
Used to perform math on numbers.

Operation      Symbol    Example          Result
Addition         +       5 + 3            8
Subtraction      -       10 - 4           6
Multiplication   *       3 * 7            21
Division         /       15 / 4           3.75
Integer Division //      15 // 4          3        (Python; drops decimal)
Integer Division /       15 / 4           3        (C, Java, Go — integer math)
Modulo           %       17 % 5           2        (the remainder after division)
Exponentiation   **      2 ** 8           256      (Python)
Exponentiation  Math.pow Math.pow(2, 8)   256      (JavaScript)

Python:
  result = 10 + 3    # 13
  quotient = 10 / 3  # 3.3333...
  whole = 10 // 3    # 3
  remainder = 10 % 3 # 1
  power = 2 ** 10    # 1024

JavaScript (no integer division operator):
  let result = 10 + 3;         // 13
  let quotient = 10 / 3;       // 3.3333...
  let remainder = 10 % 3;      // 1
  let power = Math.pow(2, 10); // 1024

The modulo operator (%) is incredibly useful: it tells you if a number is even or odd, helps with cycling through indexes, and powers many algorithms.

COMPARISON OPERATORS
Used to compare two values. They always return a boolean (true or false).

Operation             Symbol    Python    JavaScript    Java / C
Equal to              ==        5 == 5    5 == 5        5 == 5
Not equal             !=        5 != 3    5 != 3        5 != 3
Greater than          >         5 > 3     5 > 3         5 > 3
Less than             <         3 < 5     3 < 5         3 < 5
Greater or equal      >=        5 >= 5    5 >= 5        5 >= 5
Less or equal         <=        3 <= 5    3 <= 5        3 <= 5
Strict equal (JS)     ===       N/A       5 === 5       N/A

THE JAVASCRIPT GOTCHA: == vs ===
JavaScript has two equality operators. This trips up almost every beginner.

  5 == "5"   → true    (== converts types before comparing — "loose equality")
  5 === "5"  → false   (=== checks type AND value — "strict equality")

Always use === in JavaScript. The == operator produces surprising results and is a common source of bugs.

LOGICAL OPERATORS
Used to combine boolean conditions.

Operation    Python    JavaScript    Java / C    Meaning
AND          and       &&            &&          True only if BOTH sides are true
OR           or        ||            ||          True if EITHER side is true
NOT          not       !             !           Inverts the boolean

Python:
  age = 20
  has_id = True
  can_enter = age >= 18 and has_id    # True
  is_minor = not (age >= 18)          # False

JavaScript:
  let age = 20;
  let hasId = true;
  let canEnter = age >= 18 && hasId;  // true
  let isMinor = !(age >= 18);         // false

ASSIGNMENT OPERATORS
Used to store a value in a variable. The basic one is = (single equals sign). Most languages also have shorthand combined operators.

Operator    Meaning             Example        Equivalent
=           Assign              x = 5          x = 5
+=          Add and assign      x += 3         x = x + 3
-=          Subtract and assign x -= 2         x = x - 2
*=          Multiply and assign x *= 4         x = x * 4
/=          Divide and assign   x /= 2         x = x / 2
%=          Modulo and assign   x %= 3         x = x % 3

Python and JavaScript both support all of these. Java, C, C++, Go, and Rust support them too.

STRING OPERATORS
In most languages, + concatenates (joins) strings.

Python:
  first = "Hello"
  second = "World"
  greeting = first + " " + second    # "Hello World"

JavaScript:
  let first = "Hello";
  let second = "World";
  let greeting = first + " " + second;  // "Hello World"

Python also supports string repetition with *:
  line = "-" * 40    # forty dashes

OPERATOR PRECEDENCE
When an expression has multiple operators, the language follows an order of operations — just like math class. Multiplication and division happen before addition and subtraction. Use parentheses to be explicit.

  2 + 3 * 4    →  14   (multiply first)
  (2 + 3) * 4  →  20   (parentheses first)

This rule is virtually identical across all languages.`,
      quiz: [
        {
          question: 'What does the modulo operator (%) return?',
          options: [
            'The result of integer division',
            'The remainder after division',
            'The percentage of the first number',
            'The absolute difference between two numbers',
          ],
          answer: 'The remainder after division',
        },
        {
          question: 'Why should you always use === instead of == in JavaScript?',
          options: [
            '=== is faster than ==',
            '== does not work with numbers',
            '=== checks both value and type, while == can produce surprising results by converting types first',
            '=== is the Python standard and JavaScript borrowed it',
          ],
          answer: '=== checks both value and type, while == can produce surprising results by converting types first',
        },
        {
          question: 'What is the value of x after: x = 10; x += 5; x *= 2?',
          options: ['15', '25', '30', '20'],
          answer: '30',
        },
      ],
      exercise: {
        prompt: 'Write a Python program that takes two numbers, 17 and 5, and prints: their sum, their difference, their product, the result of dividing the first by the second (as a float), the integer quotient, the remainder, and whether 17 is greater than 5.',
        starterCode: `a = 17
b = 5

# Print the sum
print(a + b)

# Print the difference, product, float division, integer division, remainder, and comparison
# Add those lines here:`,
        solution: `a = 17
b = 5

print(a + b)      # 22
print(a - b)      # 12
print(a * b)      # 85
print(a / b)      # 3.4
print(a // b)     # 3
print(a % b)      # 2
print(a > b)      # True`,
      },
    },

    {
      id: 'prog-langs-4',
      title: 'Lesson 4: Control Flow — Making Decisions',
      content: `Control flow is what allows a program to make decisions. Without it, every program would run the same way every time, ignoring any input or changing conditions. The if statement is the universal decision-making tool of programming.

THE IF STATEMENT
Every language has some form of "if this condition is true, do this."

Python (uses indentation to define blocks):
  age = 20

  if age >= 18:
      print("You are an adult.")
  elif age >= 13:
      print("You are a teenager.")
  else:
      print("You are a child.")

JavaScript (uses curly braces):
  let age = 20;

  if (age >= 18) {
      console.log("You are an adult.");
  } else if (age >= 13) {
      console.log("You are a teenager.");
  } else {
      console.log("You are a child.");
  }

Java (identical structure to JavaScript):
  int age = 20;

  if (age >= 18) {
      System.out.println("You are an adult.");
  } else if (age >= 13) {
      System.out.println("You are a teenager.");
  } else {
      System.out.println("You are a child.");
  }

Go:
  age := 20

  if age >= 18 {
      fmt.Println("You are an adult.")
  } else if age >= 13 {
      fmt.Println("You are a teenager.")
  } else {
      fmt.Println("You are a child.")
  }

Ruby:
  age = 20

  if age >= 18
    puts "You are an adult."
  elsif age >= 13
    puts "You are a teenager."
  else
    puts "You are a child."
  end

Rust:
  let age = 20;

  if age >= 18 {
      println!("You are an adult.");
  } else if age >= 13 {
      println!("You are a teenager.");
  } else {
      println!("You are a child.");
  }

THE PATTERN
Regardless of language:
  1. The keyword if introduces the condition
  2. The condition is a boolean expression (something that evaluates to true or false)
  3. A block of code runs if the condition is true
  4. else if / elif / elsif handles additional conditions
  5. else handles everything else

The only differences are:
  - Python uses a colon (:) and indentation instead of curly braces
  - Ruby uses elsif (not else if) and ends blocks with end
  - Languages like JavaScript, Java, C, and Go require parentheses around the condition

NESTED CONDITIONALS
You can put if statements inside if statements:

Python:
  is_member = True
  age = 17

  if is_member:
      if age >= 18:
          print("Welcome, adult member.")
      else:
          print("Welcome, junior member.")
  else:
      print("Please sign up for membership.")

This works the same way in every language — the logic is identical, only the punctuation changes.

THE SWITCH / MATCH STATEMENT
When you need to compare one variable against many possible values, switch (or its modern equivalent match) is cleaner than a long chain of if/else if.

JavaScript:
  let day = "Monday";

  switch (day) {
      case "Monday":
          console.log("Start of the work week.");
          break;
      case "Friday":
          console.log("End of the work week.");
          break;
      case "Saturday":
      case "Sunday":
          console.log("Weekend!");
          break;
      default:
          console.log("A regular weekday.");
  }

Python 3.10+ (uses match):
  day = "Monday"

  match day:
      case "Monday":
          print("Start of the work week.")
      case "Friday":
          print("End of the work week.")
      case "Saturday" | "Sunday":
          print("Weekend!")
      case _:
          print("A regular weekday.")

Java uses switch. Go, Rust, and C also have switch/match statements with varying syntax, but the concept is universal.

TERNARY EXPRESSIONS
Many languages offer a shorthand for simple if/else in a single line.

Python (called a conditional expression):
  status = "adult" if age >= 18 else "minor"

JavaScript:
  let status = age >= 18 ? "adult" : "minor";

Java:
  String status = age >= 18 ? "adult" : "minor";

Ruby:
  status = age >= 18 ? "adult" : "minor"

Go does not have a ternary operator — Go requires the full if/else block. This is a deliberate design choice for readability.

TRUTHINESS
A subtle but important concept: in many languages, non-boolean values can be used in a boolean context.

Python treats these as false (called "falsy"):
  0, 0.0, "", [], {}, None

Python treats everything else as true (called "truthy"):
  1, -5, "hello", [1, 2, 3]

JavaScript has similar rules but with some surprises:
  Falsy in JS: 0, "", null, undefined, NaN, false
  Truthy in JS: everything else, including "0" and []

Go and Java are stricter: only actual boolean true/false values can be used in conditions. This prevents a whole class of subtle bugs.`,
      quiz: [
        {
          question: 'How does Python define code blocks in an if statement instead of using curly braces?',
          options: [
            'Using BEGIN and END keywords',
            'Using parentheses around the block',
            'Using a colon after the condition and consistent indentation',
            'Using square brackets',
          ],
          answer: 'Using a colon after the condition and consistent indentation',
        },
        {
          question: 'What is a "falsy" value?',
          options: [
            'A variable that has not been assigned a type',
            'A value that evaluates to false when used in a boolean context',
            'A negative number',
            'A variable that cannot be changed',
          ],
          answer: 'A value that evaluates to false when used in a boolean context',
        },
        {
          question: 'Which language does NOT have a ternary operator?',
          options: ['Python', 'JavaScript', 'Go', 'Java'],
          answer: 'Go',
        },
      ],
      exercise: {
        prompt: 'Write a Python program that stores a score (use 75). Print "Excellent" if the score is 90 or above, "Good" if 70 to 89, "Needs improvement" if 50 to 69, or "Try again" if below 50.',
        starterCode: `score = 75

# Write your if/elif/else chain here:`,
        solution: `score = 75

if score >= 90:
    print("Excellent")
elif score >= 70:
    print("Good")
elif score >= 50:
    print("Needs improvement")
else:
    print("Try again")`,
      },
    },

    {
      id: 'prog-langs-5',
      title: 'Lesson 5: Loops — Repeating Work',
      content: `A loop is an instruction that runs the same block of code multiple times. Loops are what make computers useful: a human might check 10 emails in 10 minutes; a program can process 10 million records in seconds because loops let it repeat work at machine speed.

THE FOR LOOP
A for loop repeats a block of code for each item in a collection, or a fixed number of times.

Python — iterate over a range:
  for i in range(5):
      print(i)
  # Prints: 0 1 2 3 4

Python — iterate over a list:
  fruits = ["apple", "banana", "cherry"]
  for fruit in fruits:
      print(fruit)

JavaScript — classic C-style for loop:
  for (let i = 0; i < 5; i++) {
      console.log(i);
  }
  // Prints: 0 1 2 3 4

JavaScript — for...of loop (iterate over an array):
  const fruits = ["apple", "banana", "cherry"];
  for (const fruit of fruits) {
      console.log(fruit);
  }

Java — C-style for loop:
  for (int i = 0; i < 5; i++) {
      System.out.println(i);
  }

Java — enhanced for loop:
  String[] fruits = {"apple", "banana", "cherry"};
  for (String fruit : fruits) {
      System.out.println(fruit);
  }

Go:
  for i := 0; i < 5; i++ {
      fmt.Println(i)
  }

Rust:
  for i in 0..5 {
      println!("{}", i);
  }

Ruby:
  5.times do |i|
      puts i
  end

  fruits = ["apple", "banana", "cherry"]
  fruits.each do |fruit|
      puts fruit
  end

THE WHILE LOOP
A while loop repeats as long as a condition is true. Use it when you do not know in advance how many iterations you need.

Python:
  count = 0
  while count < 5:
      print(count)
      count += 1

JavaScript:
  let count = 0;
  while (count < 5) {
      console.log(count);
      count++;
  }

Java:
  int count = 0;
  while (count < 5) {
      System.out.println(count);
      count++;
  }

Go:
  count := 0
  for count < 5 {        // Go uses "for" for while loops too
      fmt.Println(count)
      count++
  }

Note: Go only has a for keyword; it serves the purpose of both for and while.

THE DO-WHILE LOOP
A do-while loop runs the block at least once before checking the condition. Not all languages have it.

JavaScript:
  let count = 0;
  do {
      console.log(count);
      count++;
  } while (count < 5);

Java and C/C++ also have do-while. Python, Go, and Rust do not — they use a while True loop with a break instead.

LOOP CONTROL: BREAK AND CONTINUE
Both keywords exist in nearly every language with identical behavior.

break — immediately exits the loop:
  Python:
    for i in range(10):
        if i == 5:
            break           # stop when i is 5
        print(i)
  # Prints: 0 1 2 3 4

continue — skips the rest of this iteration and moves to the next:
  Python:
    for i in range(10):
        if i % 2 == 0:
            continue        # skip even numbers
        print(i)
  # Prints: 1 3 5 7 9

These work identically in JavaScript, Java, C, Go, Ruby, and Rust.

NESTED LOOPS
You can place a loop inside another loop. The inner loop runs completely for every single iteration of the outer loop.

Python:
  for row in range(3):
      for col in range(3):
          print(f"({row},{col})", end=" ")
      print()   # newline after each row
  # (0,0) (0,1) (0,2)
  # (1,0) (1,1) (1,2)
  # (2,0) (2,1) (2,2)

This concept is used constantly: processing every cell in a table, checking every combination of two lists, drawing pixel grids.

CHOOSING THE RIGHT LOOP
  - Use for when you know how many times to repeat (or you are iterating over a collection)
  - Use while when you repeat until some condition changes
  - Use do-while (where available) when the block must run at least once
  - Prefer for-each style loops (Python for...in, JS for...of) when iterating over collections — they are cleaner and less error-prone

INFINITE LOOPS
An infinite loop runs forever because its condition never becomes false. This is usually a bug, but intentional infinite loops are used in servers and games that need to keep running until stopped.

Python intentional loop:
  while True:
      command = input("Enter command: ")
      if command == "quit":
          break
      process(command)

A common bug:
  i = 0
  while i < 10:
      print(i)
      # Forgot to increment i — this runs forever!`,
      quiz: [
        {
          question: 'What does the break statement do inside a loop?',
          options: [
            'Skips the current iteration and moves to the next one',
            'Pauses the loop for one second',
            'Immediately exits the loop entirely',
            'Resets the loop counter to zero',
          ],
          answer: 'Immediately exits the loop entirely',
        },
        {
          question: 'Which language uses "for" as the keyword for both for loops AND while loops?',
          options: ['Python', 'Java', 'Go', 'Ruby'],
          answer: 'Go',
        },
        {
          question: 'What is the output of this Python code?\n\nfor i in range(5):\n    if i % 2 == 0:\n        continue\n    print(i)',
          options: ['0 1 2 3 4', '1 3', '0 2 4', '1 2 3 4'],
          answer: '1 3',
        },
      ],
      exercise: {
        prompt: 'Write a Python program using a for loop and range() that prints only the even numbers from 2 to 20 (inclusive). Use the modulo operator to check if a number is even.',
        starterCode: `for i in range(2, 21):
    # Check if i is even and print it
    pass`,
        solution: `for i in range(2, 21):
    if i % 2 == 0:
        print(i)`,
      },
    },

    {
      id: 'prog-langs-6',
      title: 'Lesson 6: Functions — Reusable Code',
      content: `A function is a named, reusable block of code that performs a specific task. Functions are the most important tool for writing clean, maintainable programs. Without them, every program would be an unreadable wall of repeated logic.

WHY FUNCTIONS MATTER
Imagine you need to greet 50 different users. Without functions, you would copy the same greeting code 50 times. With a function, you write the logic once and call it 50 times. When the greeting needs to change, you change it in one place, not 50.

This principle is called DRY — Don't Repeat Yourself. Functions are the primary tool for following it.

DEFINING AND CALLING FUNCTIONS
Every language lets you name a block of code and call it later.

Python:
  def greet(name):
      print("Hello, " + name + "!")

  greet("Alice")    # Hello, Alice!
  greet("Bob")      # Hello, Bob!

JavaScript:
  function greet(name) {
      console.log("Hello, " + name + "!");
  }

  greet("Alice");
  greet("Bob");

Java (must be inside a class; return type required):
  public static void greet(String name) {
      System.out.println("Hello, " + name + "!");
  }

  greet("Alice");

Go:
  func greet(name string) {
      fmt.Println("Hello, " + name + "!")
  }

  greet("Alice")

Rust:
  fn greet(name: &str) {
      println!("Hello, {}!", name);
  }

  greet("Alice");

Ruby:
  def greet(name)
    puts "Hello, #{name}!"
  end

  greet("Alice")

RETURN VALUES
Functions become much more powerful when they return a result that you can use.

Python:
  def add(a, b):
      return a + b

  result = add(3, 7)
  print(result)      # 10

JavaScript:
  function add(a, b) {
      return a + b;
  }

  let result = add(3, 7);
  console.log(result);    // 10

Java (must declare the return type — int here):
  public static int add(int a, int b) {
      return a + b;
  }

Go (declare the return type after the parameter list):
  func add(a int, b int) int {
      return a + b
  }

Rust:
  fn add(a: i32, b: i32) -> i32 {
      a + b   // No semicolon on last expression = implicit return in Rust
  }

MULTIPLE RETURN VALUES
Some languages support returning more than one value.

Python (uses a tuple):
  def min_max(numbers):
      return min(numbers), max(numbers)

  low, high = min_max([3, 1, 7, 4])
  print(low, high)    # 1 7

Go (natively supports multiple returns):
  func minMax(numbers []int) (int, int) {
      return slices.Min(numbers), slices.Max(numbers)
  }

  low, high := minMax([]int{3, 1, 7, 4})

JavaScript and Java do not support multiple return values directly — they return a single object or array instead.

PARAMETERS AND ARGUMENTS
A parameter is the variable listed in the function definition. An argument is the actual value passed when calling the function.

  def greet(name):   # name is a PARAMETER
      print("Hello, " + name)

  greet("Alice")     # "Alice" is the ARGUMENT

DEFAULT PARAMETER VALUES
Most modern languages support default values for parameters.

Python:
  def greet(name, greeting="Hello"):
      print(greeting + ", " + name + "!")

  greet("Alice")                # Hello, Alice!
  greet("Bob", "Good morning")  # Good morning, Bob!

JavaScript:
  function greet(name, greeting = "Hello") {
      console.log(greeting + ", " + name + "!");
  }

Go and Java do not support default parameters — Go uses multiple function signatures; Java uses method overloading.

ARROW FUNCTIONS / LAMBDA FUNCTIONS
Modern languages support short anonymous function syntax.

JavaScript (arrow function):
  const double = (x) => x * 2;
  console.log(double(5));    // 10

Python (lambda):
  double = lambda x: x * 2
  print(double(5))           # 10

Go (function literal):
  double := func(x int) int { return x * 2 }
  fmt.Println(double(5))

Rust (closure):
  let double = |x| x * 2;
  println!("{}", double(5));

SCOPE
A variable defined inside a function exists only inside that function. This is called local scope.

Python:
  def calculate():
      result = 42         # local variable
      print(result)

  calculate()
  print(result)           # ERROR — result does not exist here

Variables defined outside all functions have global scope and can be read from inside functions — but modifying global variables from inside functions is usually considered bad practice.

PURE FUNCTIONS
A function is pure if it always returns the same output for the same input, and has no side effects (does not modify anything outside itself). Pure functions are easy to test, understand, and reuse — they are the gold standard of function design.

Impure (has side effects):
  total = 0
  def add_to_total(x):
      global total
      total += x       # modifies a variable outside the function

Pure:
  def add(a, b):
      return a + b     # only depends on its inputs; changes nothing outside itself`,
      quiz: [
        {
          question: 'What is the difference between a parameter and an argument?',
          options: [
            'Parameters are for loops; arguments are for functions',
            'A parameter is the variable in the function definition; an argument is the actual value passed when calling the function',
            'Arguments are optional; parameters are required',
            'They are two words for the same thing',
          ],
          answer: 'A parameter is the variable in the function definition; an argument is the actual value passed when calling the function',
        },
        {
          question: 'What does it mean for a variable to have "local scope"?',
          options: [
            'The variable can only store small numbers',
            'The variable exists only inside the function where it was defined',
            'The variable is shared across all functions',
            'The variable is stored on the user\'s local hard drive',
          ],
          answer: 'The variable exists only inside the function where it was defined',
        },
        {
          question: 'What language does NOT support default parameter values in function definitions?',
          options: ['Python', 'JavaScript', 'Go', 'Ruby'],
          answer: 'Go',
        },
      ],
      exercise: {
        prompt: 'Write a Python function called calculate_area that takes two parameters — width and height — and returns their product (the area of a rectangle). Then call it with width=8 and height=5 and print the result.',
        starterCode: `def calculate_area(width, height):
    # Return the area here
    pass

# Call the function and print the result
`,
        solution: `def calculate_area(width, height):
    return width * height

result = calculate_area(8, 5)
print(result)   # 40`,
      },
    },

    {
      id: 'prog-langs-7',
      title: 'Lesson 7: Data Structures — Organizing Collections',
      content: `A data structure is a way of organizing multiple pieces of data so they can be stored and accessed efficiently. Every programming language provides built-in data structures. The same fundamental types appear everywhere, with slightly different names and syntax.

ARRAYS AND LISTS
An array (or list) stores an ordered sequence of values. You access each value by its index — a number starting from zero.

ZERO-BASED INDEXING
Almost every programming language numbers array positions starting from 0, not 1.

  fruits = ["apple", "banana", "cherry"]
  #           [0]       [1]       [2]

  fruits[0]   →  "apple"
  fruits[1]   →  "banana"
  fruits[2]   →  "cherry"
  fruits[-1]  →  "cherry"  (Python negative index: counts from the end)

ARRAYS AND LISTS ACROSS LANGUAGES

Python (lists — dynamic, can hold mixed types):
  fruits = ["apple", "banana", "cherry"]
  fruits.append("date")          # add to end
  fruits.remove("banana")        # remove by value
  fruits[0] = "apricot"          # change a value
  print(len(fruits))             # 3 — length

JavaScript (arrays):
  let fruits = ["apple", "banana", "cherry"];
  fruits.push("date");           // add to end
  fruits.splice(1, 1);           // remove 1 item at index 1
  fruits[0] = "apricot";
  console.log(fruits.length);    // 3

Java (arrays have fixed size; use ArrayList for dynamic):
  String[] fruits = {"apple", "banana", "cherry"};

  import java.util.ArrayList;
  ArrayList<String> fruitList = new ArrayList<>();
  fruitList.add("apple");
  fruitList.get(0);              // "apple"

Go (slices — dynamic arrays):
  fruits := []string{"apple", "banana", "cherry"}
  fruits = append(fruits, "date")
  fmt.Println(len(fruits))       // 4

Rust (Vec — growable array):
  let mut fruits = vec!["apple", "banana", "cherry"];
  fruits.push("date");
  println!("{}", fruits.len());  // 4

Ruby (arrays — like Python):
  fruits = ["apple", "banana", "cherry"]
  fruits << "date"               # push shorthand
  fruits.push("elderberry")

KEY ARRAY OPERATIONS (mostly universal):
  - Access: array[index]
  - Length/size: len(array) in Python/Go; array.length in JS; array.length in Java
  - Add to end: append() / push()
  - Iterate: for item in array / for...of / for each

DICTIONARIES, MAPS, AND OBJECTS
A dictionary (also called a map, hash map, or associative array) stores key-value pairs. Instead of an integer index, you access values by a meaningful key.

Python (dict):
  person = {
      "name": "Alice",
      "age": 30,
      "city": "Boston"
  }

  print(person["name"])     # Alice
  person["age"] = 31        # update
  person["email"] = "..."   # add new key
  del person["city"]        # delete a key

  "name" in person          # True — check if key exists

JavaScript (objects used as maps; also Map):
  const person = {
      name: "Alice",
      age: 30,
      city: "Boston"
  };

  console.log(person.name);      // Alice  (dot notation)
  console.log(person["name"]);   // Alice  (bracket notation)
  person.age = 31;
  delete person.city;

Java (HashMap):
  import java.util.HashMap;
  HashMap<String, String> person = new HashMap<>();
  person.put("name", "Alice");
  person.get("name");            // "Alice"
  person.containsKey("age");     // false

Go (map):
  person := map[string]string{
      "name": "Alice",
      "city": "Boston",
  }
  person["age"] = "30"
  delete(person, "city")

Rust (HashMap):
  use std::collections::HashMap;
  let mut person = HashMap::new();
  person.insert("name", "Alice");
  person.get("name");            // Some("Alice")

Python:
  person = {"name": "Alice", "age": 30}
  for key, value in person.items():
      print(key, ":", value)

SETS
A set stores unique values with no duplicates and no guaranteed order.

Python:
  colors = {"red", "green", "blue"}
  colors.add("red")       # already exists — no duplicate added
  print(len(colors))      # 3

  "red" in colors         # True — fast membership test

JavaScript (Set):
  let colors = new Set(["red", "green", "blue"]);
  colors.add("red");
  console.log(colors.size);    // 3

Java:
  import java.util.HashSet;
  HashSet<String> colors = new HashSet<>();
  colors.add("red");

Sets are useful for: removing duplicates from a list, fast membership testing, finding unique values in data.

TUPLES (IMMUTABLE SEQUENCES)
A tuple is like a list but cannot be changed after creation.

Python:
  point = (3, 7)         # x=3, y=7
  x, y = point           # unpacking
  point[0] = 5           # ERROR — tuples are immutable

JavaScript has no built-in tuple; you use an array and avoid modifying it.
Go uses structs or multiple return values where other languages use tuples.
Rust has tuples:  let point = (3, 7);

CHOOSING THE RIGHT DATA STRUCTURE
  - Ordered sequence, may have duplicates  → array / list
  - Key-value lookup                       → dictionary / map / object
  - Unique values, fast membership check   → set
  - Fixed-size, immutable record           → tuple (Python/Rust) or struct
  - Mixed, named fields                    → struct / class / object`,
      quiz: [
        {
          question: 'What index do you use to access the first item in an array in most programming languages?',
          options: ['1', '0', '-1', 'first'],
          answer: '0',
        },
        {
          question: 'What is the key difference between a list and a set?',
          options: [
            'Lists are faster than sets',
            'Sets can only hold numbers',
            'A set stores only unique values and has no guaranteed order; a list allows duplicates and maintains order',
            'Lists are immutable; sets can be changed',
          ],
          answer: 'A set stores only unique values and has no guaranteed order; a list allows duplicates and maintains order',
        },
        {
          question: 'In Python, how do you access the value "Alice" from this dictionary: person = {"name": "Alice", "age": 30}?',
          options: ['person.name', 'person[0]', 'person["name"]', 'person.get(0)'],
          answer: 'person["name"]',
        },
      ],
      exercise: {
        prompt: 'Create a Python dictionary representing a book with keys: "title", "author", "year", and "pages". Print each key-value pair using a for loop.',
        starterCode: `book = {
    "title": "???",
    "author": "???",
    "year": 0,
    "pages": 0
}

for key, value in book.items():
    # Print the key and value
    pass`,
        solution: `book = {
    "title": "The Pragmatic Programmer",
    "author": "David Thomas",
    "year": 1999,
    "pages": 352
}

for key, value in book.items():
    print(key + ": " + str(value))`,
      },
    },

    {
      id: 'prog-langs-8',
      title: 'Lesson 8: Object-Oriented Programming Basics',
      content: `Object-Oriented Programming (OOP) is a paradigm that organizes code around objects — things that combine data and behavior into a single unit. OOP is the dominant paradigm in languages like Java, C++, Python, C#, and Ruby.

THE CORE IDEA
In procedural programming, data and the functions that work on it are separate. OOP combines them.

Procedural style (Python):
  name = "Alice"
  age = 30
  def greet_person(name):
      print("Hello, " + name)

Object-Oriented style (Python):
  class Person:
      def __init__(self, name, age):
          self.name = name
          self.age = age

      def greet(self):
          print("Hello, I am " + self.name)

  alice = Person("Alice", 30)
  alice.greet()    # Hello, I am Alice

THE FOUR PILLARS OF OOP

1. ENCAPSULATION
Bundling data (attributes) and the functions that work on it (methods) inside a single class. The class hides internal details from the outside world.

  class BankAccount:
      def __init__(self, balance):
          self._balance = balance    # _prefix = "private by convention" in Python

      def deposit(self, amount):
          if amount > 0:
              self._balance += amount

      def get_balance(self):
          return self._balance

  account = BankAccount(100)
  account.deposit(50)
  print(account.get_balance())    # 150
  # Cannot directly access account._balance from outside — that is encapsulation

2. INHERITANCE
A class can inherit the attributes and methods of another class, then add or override behavior.

Python:
  class Animal:
      def __init__(self, name):
          self.name = name

      def speak(self):
          print(self.name + " makes a sound.")

  class Dog(Animal):
      def speak(self):
          print(self.name + " barks.")

  class Cat(Animal):
      def speak(self):
          print(self.name + " meows.")

  dog = Dog("Rex")
  dog.speak()      # Rex barks.

  cat = Cat("Luna")
  cat.speak()      # Luna meows.

The Dog class inherits from Animal (gets its __init__), but overrides the speak() method.

3. POLYMORPHISM
Different classes can share the same method name, but each class implements it differently. Code that calls speak() works on any Animal — it does not need to know if it is a Dog or Cat.

  animals = [Dog("Rex"), Cat("Luna"), Dog("Buddy")]
  for animal in animals:
      animal.speak()      # each animal speaks in its own way

4. ABSTRACTION
Hiding complex implementation details and showing only the essential interface. Users of a class do not need to know how it works internally — only what it does.

CLASSES ACROSS LANGUAGES

Python:
  class Car:
      def __init__(self, make, model):
          self.make = make
          self.model = model

      def describe(self):
          return self.make + " " + self.model

  my_car = Car("Toyota", "Camry")
  print(my_car.describe())

JavaScript:
  class Car {
      constructor(make, model) {
          this.make = make;
          this.model = model;
      }

      describe() {
          return this.make + " " + this.model;
      }
  }

  const myCar = new Car("Toyota", "Camry");
  console.log(myCar.describe());

Java:
  public class Car {
      String make;
      String model;

      public Car(String make, String model) {
          this.make = make;
          this.model = model;
      }

      public String describe() {
          return make + " " + model;
      }
  }

  Car myCar = new Car("Toyota", "Camry");
  System.out.println(myCar.describe());

Go (uses structs with methods instead of classes):
  type Car struct {
      Make  string
      Model string
  }

  func (c Car) Describe() string {
      return c.Make + " " + c.Model
  }

  myCar := Car{Make: "Toyota", Model: "Camry"}
  fmt.Println(myCar.Describe())

Rust (uses structs with impl blocks):
  struct Car {
      make: String,
      model: String,
  }

  impl Car {
      fn describe(&self) -> String {
          format!("{} {}", self.make, self.model)
      }
  }

NOT ALL LANGUAGES USE CLASSES
Go and Rust deliberately avoid traditional class-based inheritance. They use composition — building complex types by combining simpler ones — instead of inheritance. This avoids the "tight coupling" problem that makes deeply inherited class hierarchies hard to change.

Functional languages like Haskell avoid objects entirely, using functions and mathematical structures instead.

WHEN TO USE OOP
OOP shines when modeling real-world entities that have both state (data) and behavior (methods), and when you have many objects of the same kind with shared and varying behavior. It is a poor fit when the problem is better expressed as pure data transformations (use functional style) or simple scripts.

INSTANCE vs CLASS ATTRIBUTES
An instance attribute belongs to a specific object. A class attribute is shared across all instances of the class.

  class Dog:
      species = "Canis lupus"  # class attribute — shared

      def __init__(self, name):
          self.name = name     # instance attribute — unique per dog

  d1 = Dog("Rex")
  d2 = Dog("Spot")
  print(d1.species)   # Canis lupus
  print(d2.species)   # Canis lupus — same shared value
  print(d1.name)      # Rex
  print(d2.name)      # Spot`,
      quiz: [
        {
          question: 'What is encapsulation in object-oriented programming?',
          options: [
            'Wrapping code in a loop',
            'Bundling data and the methods that operate on it into a single class, hiding internal details',
            'Converting one data type to another',
            'Inheriting methods from a parent class',
          ],
          answer: 'Bundling data and the methods that operate on it into a single class, hiding internal details',
        },
        {
          question: 'What is the purpose of the __init__ method in a Python class?',
          options: [
            'It runs when the program starts',
            'It is called to initialize a new instance of the class with its starting data',
            'It deletes the object when it is no longer needed',
            'It is a private method that cannot be called from outside the class',
          ],
          answer: 'It is called to initialize a new instance of the class with its starting data',
        },
        {
          question: 'Which of the following languages does NOT use traditional class-based inheritance?',
          options: ['Python', 'Java', 'Go', 'Ruby'],
          answer: 'Go',
        },
      ],
      exercise: {
        prompt: 'Define a Python class called Rectangle with an __init__ method that takes width and height, an area() method that returns width * height, and a perimeter() method that returns 2 * (width + height). Create an instance with width=6 and height=4 and print both the area and perimeter.',
        starterCode: `class Rectangle:
    def __init__(self, width, height):
        pass   # store width and height

    def area(self):
        pass   # return width * height

    def perimeter(self):
        pass   # return 2 * (width + height)

rect = Rectangle(6, 4)
print(rect.area())
print(rect.perimeter())`,
        solution: `class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def perimeter(self):
        return 2 * (self.width + self.height)

rect = Rectangle(6, 4)
print(rect.area())       # 24
print(rect.perimeter())  # 20`,
      },
    },

    {
      id: 'prog-langs-9',
      title: 'Lesson 9: Error Handling Across Languages',
      content: `Every program will encounter unexpected situations: a file that does not exist, a network request that times out, a user who types a word where a number was expected. Error handling is the discipline of writing code that responds to these problems gracefully instead of crashing.

WHAT IS AN ERROR?
When a program encounters a problem it cannot handle on its own, it raises (or throws) an error. If your code does not catch that error, the program terminates immediately and prints an error message. This is called an unhandled exception.

Good error handling means:
  - Catching errors that you can recover from
  - Giving the user a clear, helpful message
  - Logging the problem so you can fix it later
  - Letting truly unexpected errors propagate so they are not silently swallowed

THE TRY / CATCH PATTERN
Almost every modern language uses the same fundamental pattern: try the risky code, and catch the error if one occurs.

Python (uses try / except):
  try:
      number = int(input("Enter a number: "))
      result = 100 / number
      print("Result:", result)
  except ValueError:
      print("That was not a valid number.")
  except ZeroDivisionError:
      print("Cannot divide by zero.")

JavaScript (uses try / catch):
  try {
      const number = parseInt(prompt("Enter a number:"));
      const result = 100 / number;
      console.log("Result:", result);
  } catch (error) {
      console.log("Something went wrong:", error.message);
  }

Java:
  try {
      int number = Integer.parseInt(input);
      int result = 100 / number;
      System.out.println("Result: " + result);
  } catch (NumberFormatException e) {
      System.out.println("That was not a valid number.");
  } catch (ArithmeticException e) {
      System.out.println("Cannot divide by zero.");
  }

Go (no try/catch — uses multiple return values):
  result, err := strconv.Atoi(input)
  if err != nil {
      fmt.Println("That was not a valid number:", err)
      return
  }
  fmt.Println("Result:", 100 / result)

Rust (no try/catch — uses Result<T, E> type):
  let number: Result<i32, _> = input.trim().parse();
  match number {
      Ok(n) => println!("Result: {}", 100 / n),
      Err(e) => println!("That was not a valid number: {}", e),
  }

Ruby:
  begin
      number = Integer(gets.chomp)
      puts "Result: #{100 / number}"
  rescue ArgumentError
      puts "That was not a valid number."
  rescue ZeroDivisionError
      puts "Cannot divide by zero."
  end

THE FINALLY / ENSURE BLOCK
Most languages provide a block that always runs whether an error occurred or not. This is used to clean up resources — closing a file, releasing a database connection, or freeing memory.

Python (finally):
  file = None
  try:
      file = open("data.txt", "r")
      content = file.read()
  except FileNotFoundError:
      print("File not found.")
  finally:
      if file:
          file.close()    # always runs — file is always closed

JavaScript (finally):
  try {
      const data = JSON.parse(rawInput);
      processData(data);
  } catch (error) {
      console.error("Invalid JSON:", error.message);
  } finally {
      hideLoadingSpinner();    // always runs
  }

Java (finally):
  Connection conn = null;
  try {
      conn = getConnection();
      runQuery(conn);
  } catch (SQLException e) {
      System.out.println("Database error: " + e.getMessage());
  } finally {
      if (conn != null) conn.close();    // always closes the connection
  }

Ruby (ensure):
  begin
      file = File.open("data.txt")
      process(file)
  rescue Errno::ENOENT
      puts "File not found."
  ensure
      file.close if file    # always runs
  end

TWO PHILOSOPHIES: EXCEPTIONS vs ERROR VALUES
The languages above split into two distinct camps for how errors are communicated.

EXCEPTION-BASED (Python, JavaScript, Java, Ruby, C++):
  Errors are thrown as special exception objects that interrupt normal program flow. The caller does not need to check for errors after every call — they set up a catch block at whatever level makes sense.

  Advantage: clean "happy path" code — you only think about errors in one place.
  Risk: errors can be silently swallowed if you catch too broadly.

ERROR-VALUE-BASED (Go, Rust, C):
  Functions signal errors by returning them alongside the result. The caller must explicitly check for and handle the error before proceeding.

  Go convention — every function that can fail returns (result, error):
    data, err := readFile("config.json")
    if err != nil {
        log.Fatal("Could not read config:", err)
    }
    // only reaches here if err is nil (no error)

  Rust convention — every fallible function returns Result<T, E>:
    let contents = fs::read_to_string("config.json");
    match contents {
        Ok(text) => println!("{}", text),
        Err(e)   => eprintln!("Error: {}", e),
    }

  Advantage: errors are impossible to accidentally ignore — the compiler forces you to handle them.
  Risk: code can become verbose with error checks after every call.

THE ? OPERATOR (RUST) AND ERR PROPAGATION
Rust's ? operator is a shorthand for "if this is an error, return it immediately from this function":

  fn read_config() -> Result<String, io::Error> {
      let contents = fs::read_to_string("config.json")?;  // return error if any
      Ok(contents)
  }

This makes error propagation concise without hiding it.

TYPES OF ERRORS
Understanding what kind of error you have helps you decide how to handle it.

  Syntax errors    — the code is not valid; caught at compile/parse time before the program runs.
                     Example: missing a closing parenthesis.

  Runtime errors   — the code is valid but something goes wrong during execution.
                     Example: dividing by zero, accessing an index that does not exist.

  Logic errors     — the code runs without crashing but produces the wrong result.
                     Example: using + instead of * in a calculation. No error is thrown — this is the hardest type to find.

CUSTOM EXCEPTIONS / ERRORS
Most languages let you define your own error types for domain-specific problems.

Python:
  class InsufficientFundsError(Exception):
      def __init__(self, balance, amount):
          self.balance = balance
          self.amount = amount
          super().__init__(f"Cannot withdraw {amount}. Balance is only {balance}.")

  def withdraw(balance, amount):
      if amount > balance:
          raise InsufficientFundsError(balance, amount)
      return balance - amount

  try:
      withdraw(50, 100)
  except InsufficientFundsError as e:
      print(e)   # Cannot withdraw 100. Balance is only 50.

JavaScript:
  class InsufficientFundsError extends Error {
      constructor(balance, amount) {
          super(\`Cannot withdraw \${amount}. Balance is only \${balance}.\`);
          this.name = "InsufficientFundsError";
      }
  }

  function withdraw(balance, amount) {
      if (amount > balance) throw new InsufficientFundsError(balance, amount);
      return balance - amount;
  }

BEST PRACTICES FOR ERROR HANDLING
  1. Catch specific errors, not all errors. Catching a broad Exception or Error can hide bugs you should know about.
  2. Never silently swallow errors. At minimum, log them.
  3. Use finally / ensure to release resources — always, even if no error occurred.
  4. Fail fast and loudly in development; fail gracefully in production.
  5. Write error messages for humans. "File not found: config.json" is better than "Error code 2".
  6. Validate input before processing it — prevent errors rather than catch them.

WHAT LANGUAGES DO NOT HAVE
C is the most significant language with no built-in error handling mechanism. C functions signal errors by returning a special value (usually -1 or NULL) or by setting a global errno variable. The caller must check these return values manually — the language enforces nothing.

  FILE *file = fopen("data.txt", "r");
  if (file == NULL) {
      perror("Could not open file");   // prints system error message
      return 1;
  }

This is powerful but dangerous — forgetting to check a return value is a common source of bugs and security vulnerabilities in C programs.`,
      quiz: [
        {
          question: 'What does the "finally" block do in a try/catch/finally structure?',
          options: [
            'It runs only when an error occurs',
            'It runs only when no error occurs',
            'It always runs, whether an error occurred or not',
            'It re-throws the caught error',
          ],
          answer: 'It always runs, whether an error occurred or not',
        },
        {
          question: 'Which of the following languages does NOT use try/catch for error handling?',
          options: ['Python', 'Java', 'Go', 'Ruby'],
          answer: 'Go',
        },
        {
          question: 'What is a logic error?',
          options: [
            'An error caught by the compiler before the program runs',
            'An error that crashes the program at runtime',
            'A mistake where the code runs without crashing but produces the wrong result',
            'An error caused by a missing semicolon',
          ],
          answer: 'A mistake where the code runs without crashing but produces the wrong result',
        },
      ],
      exercise: {
        prompt: 'Write a Python function called safe_divide(a, b) that returns a divided by b. Use try/except to catch a ZeroDivisionError and return the string "Cannot divide by zero" instead of crashing. Test it by calling it with (10, 2) and (5, 0) and printing both results.',
        starterCode: `def safe_divide(a, b):
    # Use try/except here
    pass

print(safe_divide(10, 2))
print(safe_divide(5, 0))`,
        solution: `def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "Cannot divide by zero"

print(safe_divide(10, 2))   # 5.0
print(safe_divide(5, 0))    # Cannot divide by zero`,
      },
    },
  ],
};

window.progLangsModule = progLangsModule;
