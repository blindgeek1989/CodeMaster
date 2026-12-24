'use strict';

const rustModule = {
  id: 'rust',
  title: 'Rust',
  description: 'Rust is a systems programming language focused on safety, speed, and concurrency. It prevents entire classes of bugs at compile time through its ownership system — no garbage collector, no null pointer crashes, no data races.',
  objectives: [
    'Understand what Rust is and where it is used in production systems',
    'Declare variables, understand mutability, and use Rust\'s core data types',
    'Explain ownership, borrowing, and why the borrow checker prevents memory bugs',
    'Write control flow using if/else, loop, while, for, and match',
    'Define and call functions with typed parameters and return values',
    'Build custom data structures using structs, impl blocks, enums, Option, and Result',
  ],
  goals: [
    'Create a new Rust project with cargo new and run it with cargo run',
    'Declare a mutable variable and change its value at runtime',
    'Write a function that borrows a String and returns its length without taking ownership',
    'Use match to handle every variant of an enum without a default catch-all',
    'Wrap a fallible operation in a Result and propagate errors with ?',
    'Define a struct with an impl block that includes a new() constructor',
    'Understand why the borrow checker rejects a use-after-move error',
    'Read a Rust compile error and identify which ownership rule was violated',
  ],
  lessons: [
    {
      id: 'rust-1',
      title: 'Lesson 1: What Is Rust?',
      content: `Rust is a systems programming language created at Mozilla Research and first released in 2015. It competes with C and C++ in the domain of low-level, high-performance code — but unlike those languages, Rust guarantees memory safety without a garbage collector.

WHAT MAKES RUST DIFFERENT
  Most languages choose between performance (C, C++) and safety (Python, Java). Rust gives you both. It enforces safety rules at compile time through its ownership system, so at runtime there is no garbage collector adding pauses and no runtime safety checks slowing things down.

WHERE RUST IS USED
  Systems programming — operating system kernels, device drivers, firmware
  WebAssembly — Rust compiles to Wasm and runs in browsers at near-native speed
  Command-line tools — fast, single-binary CLIs (ripgrep, fd, bat, exa)
  Game engines — Bevy game engine, graphics pipelines
  Web servers — Actix-web and Axum are among the fastest web frameworks in any language
  Embedded systems — microcontrollers, real-time systems
  Security-critical code — cryptography libraries, browsers (Firefox uses Rust in its engine)

ZERO-COST ABSTRACTIONS
  Rust's high-level features — iterators, closures, generics — compile down to the same machine code you would write by hand in C. You pay no runtime cost for the convenience.

CARGO — THE BUILD TOOL AND PACKAGE MANAGER
  cargo new my-project     — create a new project
  cargo build              — compile the project
  cargo run                — compile and run
  cargo test               — run tests
  cargo add serde          — add a dependency from crates.io (the package registry)

A MINIMAL RUST PROGRAM
  fn main() {
      println!("Hello, world!");
  }

  fn main     — the entry point; every Rust binary has exactly one main function
  println!    — a macro (the ! means macro, not function); prints to stdout with a newline
  {}          — the format placeholder, filled by arguments after the format string

COMPILE AND RUN FROM THE COMMAND LINE
  rustc hello.rs    — compile a single file (rarely used directly; prefer cargo)
  ./hello           — run the resulting binary`,
      quiz: [
        {
          question: 'What tool do Rust developers use to create projects, compile code, and manage dependencies?',
          options: ['rustc', 'npm', 'cargo', 'make'],
          answer: 2,
        },
        {
          question: 'What does the ! at the end of println! tell you?',
          options: [
            'The function throws an exception if it fails',
            'The identifier is a macro, not a regular function',
            'The statement is required and cannot be removed',
            'The output is written to stderr instead of stdout',
          ],
          answer: 1,
        },
        {
          question: 'Which of these is NOT a primary reason developers choose Rust?',
          options: [
            'Memory safety without a garbage collector',
            'Zero-cost abstractions',
            'Built-in object-relational mapping for databases',
            'Predictable performance without GC pauses',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a Rust main function that prints "Learning Rust!" to the console using the println! macro.',
        starterCode: `fn main() {
    // Print "Learning Rust!" here
}`,
        solution: `fn main() {
    println!("Learning Rust!");
}`,
      },
    },
    {
      id: 'rust-2',
      title: 'Lesson 2: Variables, Mutability, and Types',
      content: `Rust variables are immutable by default. This is a deliberate design choice: if a value never changes, the compiler and future readers of the code know it never changes. Mutability is opt-in and explicit.

DECLARING VARIABLES
  let x = 5;             — immutable binding; x cannot be reassigned
  let mut y = 10;        — mutable binding; y can be reassigned later
  y = 20;                — valid, y is mut
  x = 6;                 — COMPILE ERROR: cannot assign twice to immutable variable

TYPE INFERENCE AND EXPLICIT TYPES
  Rust infers types from the value, but you can annotate explicitly:
  let age: u32 = 30;
  let temperature: f64 = 98.6;
  let name: &str = "Alice";

NUMERIC TYPES
  i8, i16, i32, i64, i128, isize   — signed integers (can be negative)
  u8, u16, u32, u64, u128, usize   — unsigned integers (non-negative only)
  f32, f64                          — floating-point numbers
  i32 and f64 are the defaults when Rust infers a number type

BOOLEANS AND CHARACTERS
  let is_active: bool = true;
  let grade: char = 'A';    — char is a Unicode scalar value (4 bytes), not a byte

STRINGS: &str VS String
  &str    — a string slice; a reference to UTF-8 text, usually a string literal
  String  — an owned, heap-allocated, growable string

  let greeting: &str = "Hello";           — string literal, stored in binary
  let owned: String = String::from("Hi"); — owned heap string
  let also_owned = "world".to_string();   — another way to get an owned String

CONSTANTS
  const MAX_SCORE: u32 = 100;    — always immutable, must have explicit type, uppercase by convention

SHADOWING
  Shadowing lets you redeclare a variable with the same name. The new binding shadows the old one.
  let spaces = "   ";
  let spaces = spaces.len();    — now spaces is a usize (number), not a &str
  This is different from mut because the type can change.`,
      quiz: [
        {
          question: 'Which declaration allows the variable to be reassigned later?',
          options: ['let count = 0;', 'const COUNT: u32 = 0;', 'let mut count = 0;', 'var count = 0;'],
          answer: 2,
        },
        {
          question: 'What is the difference between &str and String in Rust?',
          options: [
            '&str holds numbers; String holds text',
            '&str is a borrowed string slice; String is an owned, heap-allocated string',
            'String is immutable; &str is mutable',
            'They are identical; &str is just shorthand for String',
          ],
          answer: 1,
        },
        {
          question: 'What does shadowing allow that a mut variable does not?',
          options: [
            'Shadowing allows the value to change inside closures',
            'Shadowing allows the type to change between bindings',
            'Shadowing makes the variable available outside its scope',
            'Shadowing prevents the compiler from checking the value',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Declare an immutable variable called language with the value "Rust", then declare a mutable variable called version with the value 2021. Print both using println!.',
        starterCode: `fn main() {
    // Declare language (immutable) and version (mutable)
    // Print: Learning Rust 2021
}`,
        solution: `fn main() {
    let language = "Rust";
    let mut version = 2021;
    println!("Learning {} {}", language, version);
    version = 2024;
    println!("Latest edition: {}", version);
}`,
      },
    },
    {
      id: 'rust-3',
      title: 'Lesson 3: Ownership and Borrowing',
      content: `Ownership is Rust's most distinctive feature. It is the mechanism that eliminates memory bugs — use-after-free, double-free, dangling pointers — at compile time, with no runtime overhead.

THE THREE OWNERSHIP RULES
  1. Each value in Rust has exactly one owner.
  2. There can only be one owner at a time.
  3. When the owner goes out of scope, the value is dropped (memory freed).

MOVES
  When you assign a heap value to a new variable, ownership moves. The original binding is no longer valid.

  let s1 = String::from("hello");
  let s2 = s1;             — s1 is moved into s2
  println!("{}", s1);      — COMPILE ERROR: value moved, s1 no longer valid

  Stack-only types (integers, booleans, chars, fixed-size arrays of stack types) implement Copy and are copied instead of moved — they are cheap to duplicate.

BORROWING WITH &
  To use a value without taking ownership, borrow it with a reference:
  let s1 = String::from("hello");
  let len = calculate_length(&s1);    — pass a reference
  println!("{} has length {}", s1, len);  — s1 is still valid

  fn calculate_length(s: &String) -> usize {
      s.len()
  }    — s goes out of scope but does not drop the String; it does not own it

MUTABLE REFERENCES
  let mut s = String::from("hello");
  change(&mut s);

  fn change(some_string: &mut String) {
      some_string.push_str(", world");
  }

THE BORROW CHECKER'S RULES FOR REFERENCES
  At any given time, you can have EITHER:
    — Any number of immutable references (&T)
    — OR exactly one mutable reference (&mut T)
  You cannot have both at the same time. This prevents data races at compile time.

WHY THIS MATTERS
  In C, you could free memory and then read from that address — a use-after-free bug.
  In Rust, that is a compile error. The borrow checker tracks every reference and
  refuses to compile code that would access invalid memory.`,
      quiz: [
        {
          question: 'What happens when you assign a String from one variable to another in Rust?',
          options: [
            'Both variables point to the same data',
            'The data is copied so both variables are independent',
            'Ownership moves to the new variable; the original is no longer valid',
            'Rust garbage-collects the original after a short delay',
          ],
          answer: 2,
        },
        {
          question: 'What is a Rust reference (&T)?',
          options: [
            'A pointer that takes ownership of the value',
            'A borrow that lets you use a value without taking ownership',
            'A type alias for another type',
            'A thread-safe wrapper around a value',
          ],
          answer: 1,
        },
        {
          question: 'Which combination of references does Rust\'s borrow checker allow at the same time?',
          options: [
            'Two mutable references to the same value',
            'One mutable reference and one immutable reference to the same value',
            'Any number of immutable references to the same value',
            'No references at all — you must always transfer ownership',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a function called string_length that takes a String by reference (&String) and returns its length as a usize. Call it from main without giving up ownership of the String.',
        starterCode: `fn string_length(s: &String) -> usize {
    // Return the length of s
}

fn main() {
    let my_string = String::from("hello world");
    // Call string_length and print the result
    // Then print my_string again to show ownership was not taken
}`,
        solution: `fn string_length(s: &String) -> usize {
    s.len()
}

fn main() {
    let my_string = String::from("hello world");
    let len = string_length(&my_string);
    println!("Length: {}", len);
    println!("Still have: {}", my_string);
}`,
      },
    },
    {
      id: 'rust-4',
      title: 'Lesson 4: Control Flow',
      content: `Rust's control flow constructs cover familiar ground — if, loops, for — but with Rust-specific features like expressions returning values and the powerful match statement.

IF / ELSE
  Rust conditions do not use parentheses. The blocks are required.
  let number = 7;
  if number < 5 {
      println!("less than five");
  } else if number == 7 {
      println!("seven");
  } else {
      println!("something else");
  }

IF AS AN EXPRESSION
  if can return a value. Both branches must return the same type.
  let condition = true;
  let value = if condition { 5 } else { 6 };    — value is 5

LOOP
  loop runs forever until you explicitly break. It can return a value via break.
  let mut counter = 0;
  let result = loop {
      counter += 1;
      if counter == 10 {
          break counter * 2;    — returns 20
      }
  };

WHILE
  while condition {
      // runs as long as condition is true
  }

FOR AND RANGES
  for i in 0..5 {        — 0, 1, 2, 3, 4  (exclusive end)
      println!("{}", i);
  }
  for i in 0..=5 {       — 0, 1, 2, 3, 4, 5 (inclusive end)
      println!("{}", i);
  }

  Iterating over a collection:
  let fruits = vec!["apple", "banana", "cherry"];
  for fruit in &fruits {
      println!("{}", fruit);
  }

MATCH
  match is like switch but exhaustive — the compiler requires you to handle every possible case.
  let number = 3;
  match number {
      1 => println!("one"),
      2 | 3 => println!("two or three"),
      4..=9 => println!("four through nine"),
      _ => println!("something else"),    — _ is the catch-all
  }

IF LET
  A shorthand for a match that only cares about one pattern:
  let some_value: Option<i32> = Some(42);
  if let Some(n) = some_value {
      println!("Got: {}", n);
  }`,
      quiz: [
        {
          question: 'What is unique about Rust\'s match statement compared to a switch in other languages?',
          options: [
            'match only works with numeric types',
            'match requires a default case in every situation',
            'match is exhaustive — the compiler forces you to handle every possible case',
            'match can only have two branches',
          ],
          answer: 2,
        },
        {
          question: 'What does 0..5 produce in a for loop?',
          options: [
            'The numbers 0 through 5, inclusive',
            'The numbers 1 through 5, inclusive',
            'The numbers 0 through 4, inclusive',
            'An error because ranges need explicit types',
          ],
          answer: 2,
        },
        {
          question: 'You want to loop until a condition is met and return a computed value when done. Which construct is best?',
          options: ['for loop', 'while loop', 'loop with break value', 'if let'],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a function called grade_label that takes a u32 score and uses match to return a &str: "A" for 90–100, "B" for 80–89, "C" for 70–79, and "F" for anything below 70.',
        starterCode: `fn grade_label(score: u32) -> &'static str {
    match score {
        // Fill in the match arms
    }
}

fn main() {
    println!("{}", grade_label(95));  // A
    println!("{}", grade_label(82));  // B
    println!("{}", grade_label(55));  // F
}`,
        solution: `fn grade_label(score: u32) -> &'static str {
    match score {
        90..=100 => "A",
        80..=89  => "B",
        70..=79  => "C",
        _        => "F",
    }
}

fn main() {
    println!("{}", grade_label(95));
    println!("{}", grade_label(82));
    println!("{}", grade_label(55));
}`,
      },
    },
    {
      id: 'rust-5',
      title: 'Lesson 5: Functions and Return Values',
      content: `Functions in Rust are declared with fn. All parameter types and the return type must be explicitly annotated — Rust does not infer these at function boundaries.

BASIC FUNCTION SYNTAX
  fn add(x: i32, y: i32) -> i32 {
      x + y    — no semicolon: this is an expression, the implicit return value
  }

  fn greet(name: &str) {    — no -> means the function returns () (unit, like void)
      println!("Hello, {}!", name);
  }

IMPLICIT RETURN
  The last expression in a function body — without a semicolon — is the return value.
  Adding a semicolon turns an expression into a statement, which returns ().

  fn double(n: i32) -> i32 {
      n * 2         — expression, returned implicitly
  }

  fn broken(n: i32) -> i32 {
      n * 2;        — COMPILE ERROR: semicolon makes this a statement returning ()
  }

EXPLICIT RETURN
  You can use return to exit early:
  fn first_positive(numbers: &[i32]) -> Option<i32> {
      for &n in numbers {
          if n > 0 {
              return Some(n);
          }
      }
      None    — implicit return at end
  }

CLOSURES
  Closures are anonymous functions that capture variables from their environment.
  let double = |x| x * 2;           — inferred types
  let add = |x: i32, y: i32| x + y; — explicit types
  println!("{}", double(5));         — 10

  Closures are commonly passed to iterator methods:
  let numbers = vec![1, 2, 3, 4, 5];
  let doubled: Vec<i32> = numbers.iter().map(|x| x * 2).collect();

MULTIPLE RETURN VALUES (TUPLES)
  Rust functions return one value, but tuples let you bundle multiple values:
  fn min_max(v: &[i32]) -> (i32, i32) {
      let min = *v.iter().min().unwrap();
      let max = *v.iter().max().unwrap();
      (min, max)
  }
  let (lo, hi) = min_max(&[3, 1, 4, 1, 5, 9]);`,
      quiz: [
        {
          question: 'What is the difference between an expression and a statement at the end of a Rust function body?',
          options: [
            'There is no difference; both return the value',
            'An expression (no semicolon) is the implicit return value; a statement (with semicolon) returns ()',
            'Statements return the value; expressions are discarded',
            'Only the return keyword can produce a return value',
          ],
          answer: 1,
        },
        {
          question: 'What is a Rust closure?',
          options: [
            'A way to close a file handle when done',
            'A block that runs when an error occurs',
            'An anonymous function that can capture variables from its surrounding scope',
            'A named function stored in a struct field',
          ],
          answer: 2,
        },
        {
          question: 'How do you return two values from a Rust function?',
          options: [
            'Use the return keyword twice',
            'Rust does not support multiple return values',
            'Declare two separate return types separated by a comma',
            'Return a tuple containing both values',
          ],
          answer: 3,
        },
      ],
      exercise: {
        prompt: 'Write a function called celsius_to_fahrenheit that takes a f64 temperature in Celsius and returns the Fahrenheit equivalent as f64. Formula: (c * 9.0 / 5.0) + 32.0. Call it from main with 100.0 and print the result.',
        starterCode: `fn celsius_to_fahrenheit(c: f64) -> f64 {
    // Convert and return
}

fn main() {
    // Call with 100.0 and print result
}`,
        solution: `fn celsius_to_fahrenheit(c: f64) -> f64 {
    (c * 9.0 / 5.0) + 32.0
}

fn main() {
    let result = celsius_to_fahrenheit(100.0);
    println!("100°C = {}°F", result);
}`,
      },
    },
    {
      id: 'rust-6',
      title: 'Lesson 6: Structs, Enums, Option, and Result',
      content: `Structs and enums are Rust's primary tools for modelling data. Option and Result are built-in enums that replace null and exceptions.

STRUCTS
  A struct groups related fields:
  struct Point {
      x: f64,
      y: f64,
  }

  Creating an instance:
  let p = Point { x: 3.0, y: 4.0 };
  println!("x={}, y={}", p.x, p.y);

IMPL BLOCKS (METHODS)
  Methods are functions attached to a struct via an impl block.
  impl Point {
      fn new(x: f64, y: f64) -> Point {    — associated function (like a constructor)
          Point { x, y }                    — shorthand when field name == variable name
      }

      fn distance_from_origin(&self) -> f64 {    — &self means: borrow this instance
          (self.x * self.x + self.y * self.y).sqrt()
      }
  }

  let p = Point::new(3.0, 4.0);    — call associated function with ::
  println!("{}", p.distance_from_origin());   — call method with .

ENUMS
  Enums define a type with a fixed set of variants:
  enum Direction {
      North,
      South,
      East,
      West,
  }
  let heading = Direction::North;
  match heading {
      Direction::North => println!("heading north"),
      Direction::South => println!("heading south"),
      Direction::East  => println!("heading east"),
      Direction::West  => println!("heading west"),
  }

OPTION<T> — REPLACING NULL
  Option<T> is Rust's way of expressing "a value might not exist". There is no null.
  enum Option<T> {
      Some(T),   — there is a value of type T
      None,      — no value
  }

  fn find_first_even(numbers: &[i32]) -> Option<i32> {
      for &n in numbers {
          if n % 2 == 0 { return Some(n); }
      }
      None
  }

RESULT<T, E> — REPLACING EXCEPTIONS
  Result<T, E> represents success (Ok) or failure (Err):
  fn parse_age(s: &str) -> Result<u32, String> {
      match s.parse::<u32>() {
          Ok(n) if n <= 150 => Ok(n),
          Ok(_)  => Err(String::from("age out of range")),
          Err(_) => Err(String::from("not a number")),
      }
  }

THE ? OPERATOR
  ? propagates errors automatically — if the Result is Err, it returns early:
  fn read_username(path: &str) -> Result<String, std::io::Error> {
      let content = std::fs::read_to_string(path)?;   — returns Err early if it fails
      Ok(content.trim().to_string())
  }`,
      quiz: [
        {
          question: 'What is an impl block used for in Rust?',
          options: [
            'Importing external crates',
            'Defining a trait that other types must implement',
            'Attaching methods and associated functions to a struct or enum',
            'Declaring global variables shared across modules',
          ],
          answer: 2,
        },
        {
          question: 'What does Option<T> represent in Rust?',
          options: [
            'A value that can be mutated at any time',
            'A value that may or may not exist, replacing the concept of null',
            'A type that can hold any value regardless of type',
            'An optional function argument with a default',
          ],
          answer: 1,
        },
        {
          question: 'What does the ? operator do when used on a Result?',
          options: [
            'It prints the Result for debugging',
            'It converts the Result into an Option',
            'If the Result is Ok, it unwraps the value; if Err, it returns the error from the current function',
            'It retries the operation up to three times before returning an error',
          ],
          answer: 2,
        },
        {
          question: 'What is the difference between an associated function (like Point::new) and a method (like p.distance())?',
          options: [
            'Associated functions are public; methods are private',
            'Methods take &self as the first parameter; associated functions do not',
            'Associated functions return Self; methods can return any type',
            'There is no functional difference; they are the same thing with different names',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Define a struct called Point with fields x and y (both f64). Add an impl block with a new() associated function that takes x and y and returns a Point. Add a method describe(&self) that prints "Point at (x, y)". Create a Point in main and call describe on it.',
        starterCode: `struct Point {
    // Add x and y fields (f64)
}

impl Point {
    fn new(x: f64, y: f64) -> Point {
        // Return a Point
    }

    fn describe(&self) {
        // Print: Point at (x, y)
    }
}

fn main() {
    let p = Point::new(3.0, 4.0);
    p.describe();
}`,
        solution: `struct Point {
    x: f64,
    y: f64,
}

impl Point {
    fn new(x: f64, y: f64) -> Point {
        Point { x, y }
    }

    fn describe(&self) {
        println!("Point at ({}, {})", self.x, self.y);
    }
}

fn main() {
    let p = Point::new(3.0, 4.0);
    p.describe();
}`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = rustModule;
if (typeof window !== 'undefined') window.rustModule = rustModule;
