'use strict';

const csharpModule = {
  id: 'csharp',
  title: 'C# (.NET)',
  description: 'C# is a modern, strongly typed, object-oriented programming language from Microsoft. It runs on .NET, which is cross-platform and free. C# is used for Windows desktop apps, game development with Unity, web APIs with ASP.NET Core, mobile apps with .NET MAUI, and large enterprise systems.',
  objectives: [
    'Understand what C# and .NET are and where they are used',
    'Declare variables using built-in types and understand type conversion',
    'Control program flow with if/else, switch, for, foreach, and while loops',
    'Write methods with typed parameters, return types, and overloads',
    'Define classes with fields, properties, constructors, and access modifiers',
    'Work with List<T> and Dictionary<K,V> for dynamic data storage',
    'Use LINQ to query and transform collections in a readable, declarative style',
    'Understand value types vs reference types and how they behave in assignment',
  ],
  goals: [
    'Create a new console project with dotnet new console and run it with dotnet run',
    'Declare variables of at least four different types in a single program',
    'Write a method that takes parameters, returns a value, and is called from main',
    'Use foreach to iterate over a List<string> and print each item',
    'Create a class with at least two auto-properties and a constructor',
    'Instantiate that class with new and read its properties',
    'Add items to a Dictionary<string, int> and look them up safely with TryGetValue',
    'Use LINQ to filter a List<int> to only the even numbers',
  ],
  lessons: [
    {
      id: 'csharp-1',
      title: 'Lesson 1: What Is C#?',
      content: `C# (pronounced "C sharp") was created by Anders Hejlsberg at Microsoft and first released in 2002 as part of the .NET Framework. Modern C# runs on .NET 8+, which is free, open-source, and cross-platform — your code runs the same on Windows, macOS, and Linux.

THE .NET ECOSYSTEM
  C# is the primary language of .NET. The ecosystem includes:
  ASP.NET Core — web APIs and server-rendered web apps
  Blazor — interactive web UIs in C# (runs in the browser or on the server)
  .NET MAUI — cross-platform mobile and desktop apps
  Unity — the most widely used game engine in the world
  WPF and WinForms — classic Windows desktop apps

HOW C# COMPARES TO OTHER LANGUAGES
  Strongly typed — every variable has a type known at compile time
  Object-oriented — built around classes, inheritance, and polymorphism
  Garbage-collected — memory is managed automatically, like Java or Python
  Verbose but readable — more explicit than Python, but modern C# has reduced boilerplate
  Rich tooling — Visual Studio and VS Code with the C# extension provide excellent support

YOUR FIRST C# PROGRAM
  The classic console app:

    // Program.cs
    Console.WriteLine("Hello, C#!");

  With .NET 6+, the boilerplate is gone — that single line is a complete program.
  The traditional form (which you will see in older code) is:

    using System;

    namespace HelloWorld
    {
        class Program
        {
            static void Main(string[] args)
            {
                Console.WriteLine("Hello, C#!");
            }
        }
    }

RUNNING C# CODE
  dotnet new console -n MyApp   — create a new console project
  cd MyApp
  dotnet run                     — build and run
  dotnet build                   — build without running
  dotnet test                    — run tests

THE DOTNET CLI
  The dotnet command is your main tool. It manages projects, dependencies (NuGet packages),
  builds, tests, and publishing. Install it from dot.net.`,
      quiz: [
        {
          question: 'Which of the following is NOT built on C# and .NET?',
          options: ['ASP.NET Core web APIs', 'Unity games', 'React web apps', 'Blazor interactive UIs'],
          answer: 2,
        },
        {
          question: 'What command creates a new C# console project?',
          options: ['csharp new console', 'dotnet new console', 'dotnet create app', 'msbuild new console'],
          answer: 1,
        },
        {
          question: 'How is C# memory management handled?',
          options: [
            'You must manually allocate and free every object',
            'Memory is managed by a garbage collector that runs automatically',
            'All objects live on the stack and are freed when they go out of scope',
            'You manage memory with smart pointers, like in Rust',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a minimal C# console program that prints "Hello, C#!" using Console.WriteLine.',
        starterCode: `// Write a one-line C# top-level program
// that prints: Hello, C#!
`,
        solution: `Console.WriteLine("Hello, C#!");`,
      },
    },
    {
      id: 'csharp-2',
      title: 'Lesson 2: Variables and Data Types',
      content: `C# is a statically typed language. Every variable has a type that is fixed at compile time. The compiler catches type mismatches before your program runs. C# also supports type inference with var and modern features like string interpolation.

BUILT-IN VALUE TYPES
  int       — 32-bit integer: -2,147,483,648 to 2,147,483,647
  long      — 64-bit integer: much larger range
  double    — 64-bit floating point (default for decimals in most code)
  decimal   — 128-bit precise decimal (use for money; suffix: 9.99m)
  float     — 32-bit floating point (suffix: 3.14f)
  bool      — true or false
  char      — a single Unicode character, written in single quotes: 'A'
  byte      — 0 to 255 (unsigned 8-bit)

REFERENCE TYPES
  string    — an immutable sequence of Unicode characters
  object    — the base type of everything in C#

DECLARING VARIABLES
  int age = 30;
  double price = 9.99;
  bool isActive = true;
  string name = "Alice";

TYPE INFERENCE WITH VAR
  var score = 100;         — compiler infers int
  var greeting = "Hi";    — compiler infers string
  var pi = 3.14;           — compiler infers double

  var does not make C# dynamic — the type is still fixed at compile time.
  Use var when the type is obvious from the right side. Prefer explicit types
  when it aids readability.

NULLABLE TYPES
  By default, value types cannot be null. Add ? to allow null:
  int? count = null;
  if (count.HasValue) Console.WriteLine(count.Value);
  Console.WriteLine(count ?? 0);   — null-coalescing: use 0 if count is null

CONSTANTS
  const double Pi = 3.14159265358979;
  const string AppName = "CodeMaster";

STRING FEATURES
  string interpolation:
  string msg = $"Hello, {name}! You are {age} years old.";

  verbatim strings (disable escape sequences):
  string path = @"C:\Users\Alice\Documents";

  multiline interpolated (C# 11+):
  string html = $"""
      <h1>{name}</h1>
      """;

TYPE CONVERSION
  Implicit (safe, no data loss):
  int x = 10;
  long y = x;    — int fits in long automatically

  Explicit cast (may lose data):
  double d = 9.99;
  int i = (int)d;    — truncates to 9

  Parse methods:
  int n = int.Parse("42");
  bool ok = int.TryParse("abc", out int result);  — safe, returns false if invalid
  string s = 42.ToString();`,
      quiz: [
        {
          question: 'Which type should you use to store a currency value like $19.99 to avoid floating-point rounding errors?',
          options: ['double', 'float', 'decimal', 'long'],
          answer: 2,
        },
        {
          question: 'What does var score = 100; do in C#?',
          options: [
            'Creates a dynamic variable that can hold any type',
            'Declares a variable of type object initialized to 100',
            'Infers the type as int at compile time; score is still strongly typed',
            'Requires a cast every time score is used',
          ],
          answer: 2,
        },
        {
          question: 'You write int? count = null; and then Console.WriteLine(count ?? 0);. What is printed?',
          options: ['null', 'Nothing — it throws NullReferenceException', '0', 'count'],
          answer: 2,
        },
        {
          question: 'Which of the following correctly uses string interpolation in C#?',
          options: [
            '"Hello " + name + "!"',
            '$"Hello {name}!"',
            '"Hello #{name}!"',
            'String.Format("Hello %s!", name)',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Declare a string variable called name, an int variable called age, and a decimal variable called price (assign it 29.99m). Then use string interpolation to print a message like: "Name: Alice, Age: 30, Price: $29.99". Use Console.WriteLine.',
        starterCode: `// Declare name, age, and price
// Use string interpolation to print the message
`,
        solution: `string name = "Alice";
int age = 30;
decimal price = 29.99m;
Console.WriteLine($"Name: {name}, Age: {age}, Price: ${price}");`,
      },
    },
    {
      id: 'csharp-3',
      title: 'Lesson 3: Control Flow',
      content: `C# control flow is similar to Java and C++. It has if/else, switch, and three loop forms. Modern C# (8+) adds switch expressions for more concise pattern matching.

IF AND ELSE
  if (score >= 90)
  {
      Console.WriteLine("A");
  }
  else if (score >= 80)
  {
      Console.WriteLine("B");
  }
  else
  {
      Console.WriteLine("C or below");
  }

  Ternary operator:
  string result = score >= 60 ? "Pass" : "Fail";

SWITCH STATEMENT
  switch (day)
  {
      case "Monday":
      case "Tuesday":
      case "Wednesday":
      case "Thursday":
      case "Friday":
          Console.WriteLine("Weekday");
          break;
      case "Saturday":
      case "Sunday":
          Console.WriteLine("Weekend");
          break;
      default:
          Console.WriteLine("Unknown");
          break;
  }

  Unlike Go, C# switch requires break to prevent fall-through.

SWITCH EXPRESSION (C# 8+)
  string category = day switch
  {
      "Saturday" or "Sunday" => "Weekend",
      _ => "Weekday"
  };

FOR LOOP
  for (int i = 0; i < 5; i++)
  {
      Console.WriteLine(i);
  }

FOREACH LOOP
  string[] names = { "Alice", "Bob", "Carol" };
  foreach (string name in names)
  {
      Console.WriteLine(name);
  }

  foreach is the preferred way to iterate over any collection in C#.

WHILE AND DO-WHILE
  while (n < 100)
  {
      n *= 2;
  }

  do
  {
      input = Console.ReadLine();
  } while (input != "quit");   — executes at least once

BREAK AND CONTINUE
  break     — exit the loop immediately
  continue  — skip the rest of the current iteration`,
      quiz: [
        {
          question: 'What must you write at the end of each case in a C# switch statement to prevent fall-through?',
          options: ['return', 'end', 'break', 'exit'],
          answer: 2,
        },
        {
          question: 'Which loop in C# is best for iterating over every item in a collection when you do not need the index?',
          options: ['for', 'foreach', 'while', 'do-while'],
          answer: 1,
        },
        {
          question: 'The ternary expression string s = x > 0 ? "positive" : "non-positive"; — what does it do?',
          options: [
            'Assigns "positive" to s if x > 0, otherwise assigns "non-positive"',
            'Throws an exception if x is zero',
            'Assigns a random value based on x',
            'Returns true or false into s',
          ],
          answer: 0,
        },
        {
          question: 'A do-while loop differs from a while loop in that:',
          options: [
            'It runs faster',
            'It always executes the body at least once before checking the condition',
            'It checks the condition before the first iteration',
            'It can only iterate over arrays',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a C# program that uses a foreach loop to iterate over the array string[] languages = { "C#", "Go", "Python" }; and prints each language using Console.WriteLine.',
        starterCode: `string[] languages = { "C#", "Go", "Python" };
// Use foreach to print each language
`,
        solution: `string[] languages = { "C#", "Go", "Python" };
foreach (string language in languages)
{
    Console.WriteLine(language);
}`,
      },
    },
    {
      id: 'csharp-4',
      title: 'Lesson 4: Methods',
      content: `A method in C# is a named block of code that performs a task. Methods can receive input (parameters), return output (return type), and be called from other methods. Methods belong to a class — in top-level programs, the compiler wraps everything in a generated class automatically.

BASIC METHOD SYNTAX
  static int Add(int a, int b)
  {
      return a + b;
  }

  — static means you call it on the class, not an instance
  — int before the method name is the return type
  — void means the method returns nothing
  — parameters are type then name, comma-separated

CALLING A METHOD
  int result = Add(3, 4);
  Console.WriteLine(result);   // 7

OPTIONAL PARAMETERS
  static void Greet(string name, string greeting = "Hello")
  {
      Console.WriteLine($"{greeting}, {name}!");
  }

  Greet("Alice");             // Hello, Alice!
  Greet("Bob", "Hi");         // Hi, Bob!

  Default values must be compile-time constants. Optional parameters come last.

NAMED ARGUMENTS
  Greet(greeting: "Hey", name: "Carol");   — order does not matter with named args

OUT PARAMETERS
  bool success = int.TryParse("42", out int number);
  — out parameters let a method return extra values without a tuple

REF PARAMETERS
  static void Double(ref int x) { x *= 2; }
  int n = 5;
  Double(ref n);   // n is now 10

METHOD OVERLOADING
  Two methods can have the same name if their parameter lists differ:

  static int Multiply(int a, int b) { return a * b; }
  static double Multiply(double a, double b) { return a * b; }

  The compiler chooses the right version based on the argument types.

EXPRESSION-BODIED METHODS (C# 6+)
  static int Square(int x) => x * x;
  static void PrintLine(string s) => Console.WriteLine(s);

  Use => for single-expression methods to reduce boilerplate.

LOCAL FUNCTIONS
  You can define a method inside another method:

  static int Factorial(int n)
  {
      return n <= 1 ? 1 : n * Calculate(n - 1);

      int Calculate(int x) => x * Factorial(x - 1);
  }`,
      quiz: [
        {
          question: 'What does static mean on a C# method?',
          options: [
            'The method cannot be called more than once',
            'The method belongs to the class itself, not to a specific instance',
            'The method\'s return value never changes',
            'The method is hidden from other classes',
          ],
          answer: 1,
        },
        {
          question: 'You call Greet("Alice") where Greet is defined as static void Greet(string name, string greeting = "Hello"). What is printed?',
          options: ['Alice', 'Hello, Alice!', 'Hello', 'Nothing — it needs both arguments'],
          answer: 1,
        },
        {
          question: 'Which of the following is a valid expression-bodied method?',
          options: [
            'static int Double(int x) { => x * 2; }',
            'static int Double(int x) => x * 2;',
            'static int Double => (int x) x * 2;',
            'static (int x) Double => x * 2;',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a static method called Multiply that takes two int parameters and returns their product using an expression-bodied method (=>). In the main program, call Multiply(6, 7) and print the result with Console.WriteLine.',
        starterCode: `// Write the Multiply method here

// In top-level code, call Multiply(6, 7) and print the result
`,
        solution: `static int Multiply(int a, int b) => a * b;

Console.WriteLine(Multiply(6, 7));`,
      },
    },
    {
      id: 'csharp-5',
      title: 'Lesson 5: Classes and Objects',
      content: `A class is a blueprint for creating objects. It defines the data (fields and properties) and behaviour (methods) that every instance of that class will have. C# is fundamentally object-oriented — almost everything in .NET is a class.

DEFINING A CLASS
  class Person
  {
      // Auto-implemented properties
      public string Name { get; set; }
      public int Age { get; set; }

      // Constructor
      public Person(string name, int age)
      {
          Name = name;
          Age = age;
      }

      // Method
      public string Greet()
      {
          return $"Hi, I'm {Name} and I'm {Age} years old.";
      }
  }

CREATING INSTANCES
  Person alice = new Person("Alice", 30);
  Console.WriteLine(alice.Name);    // Alice
  Console.WriteLine(alice.Greet()); // Hi, I'm Alice and I'm 30 years old.

  Using var:
  var bob = new Person("Bob", 25);

  Target-typed new (C# 9+):
  Person carol = new("Carol", 28);

PROPERTIES vs FIELDS
  Fields:    public int age;    — directly accessible, no logic
  Properties: public int Age { get; set; }  — getter and setter, can add logic

  Read-only property:
  public string Name { get; private set; }   — only the class can set it

  Computed property:
  public bool IsAdult => Age >= 18;

ACCESS MODIFIERS
  public     — accessible from anywhere
  private    — only accessible within the same class (default for fields)
  protected  — accessible within the class and derived classes
  internal   — accessible within the same assembly (project)

CONSTRUCTORS
  A constructor runs when you create an instance with new.
  If you define no constructor, C# provides a default one (no parameters, no logic).
  You can have multiple constructors (overloading):

  public Person() { Name = "Unknown"; Age = 0; }
  public Person(string name) { Name = name; Age = 0; }
  public Person(string name, int age) { Name = name; Age = age; }

OBJECT INITIALIZER SYNTAX
  If properties have public setters, you can skip the constructor:
  var p = new Person { Name = "Dave", Age = 40 };`,
      quiz: [
        {
          question: 'What is the difference between a field and a property in C#?',
          options: [
            'Fields are for strings; properties are for numbers',
            'Properties provide get/set accessors where you can add validation logic; fields are plain variables',
            'Fields are public; properties are private',
            'Properties exist on static classes; fields exist on instance classes',
          ],
          answer: 1,
        },
        {
          question: 'Which access modifier makes a member accessible only within its own class?',
          options: ['public', 'internal', 'protected', 'private'],
          answer: 3,
        },
        {
          question: 'You write public bool IsAdult => Age >= 18; inside a class. What kind of member is this?',
          options: [
            'A method that returns void',
            'A read-only computed property',
            'A field with a default value',
            'A constructor',
          ],
          answer: 1,
        },
        {
          question: 'What does new Person { Name = "Eve", Age = 22 } do?',
          options: [
            'Calls a constructor named Person with two parameters',
            'Creates a Person using the default constructor and then sets properties via object initializer syntax',
            'Creates a static instance shared by all callers',
            'This is invalid syntax in C#',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Define a class called Book with two auto-implemented public properties: Title (string) and Year (int). Add a constructor that sets both. Add a method called Summary that returns a string like "Title (Year)". In the main program, create a Book with title "Clean Code" and year 2008, then print its Summary.',
        starterCode: `// Define the Book class with Title, Year, constructor, and Summary method

// In top-level code, create a Book and print its Summary
`,
        solution: `class Book
{
    public string Title { get; set; }
    public int Year { get; set; }

    public Book(string title, int year)
    {
        Title = title;
        Year = year;
    }

    public string Summary()
    {
        return $"{Title} ({Year})";
    }
}

var book = new Book("Clean Code", 2008);
Console.WriteLine(book.Summary());`,
      },
    },
    {
      id: 'csharp-6',
      title: 'Lesson 6: Collections and LINQ',
      content: `C# provides generic collections that are type-safe and efficient. The two you will use most often are List<T> (dynamic array) and Dictionary<K,V> (hash map). LINQ (Language Integrated Query) lets you query and transform collections with readable, declarative code.

LIST<T>
  A dynamically sized list of items of type T:

  var names = new List<string>();
  names.Add("Alice");
  names.Add("Bob");
  names.Add("Carol");

  names.Count             // 3
  names[0]                // "Alice"
  names.Contains("Bob")   // true
  names.Remove("Bob")     // removes first occurrence of "Bob"
  names.RemoveAt(0)       // removes item at index 0
  names.Clear()           // removes all items

  Initialize with values:
  var scores = new List<int> { 95, 82, 71, 88 };

  Iterate:
  foreach (string name in names)
  {
      Console.WriteLine(name);
  }

DICTIONARY<K,V>
  A hash map from keys of type K to values of type V:

  var ages = new Dictionary<string, int>();
  ages["Alice"] = 30;
  ages["Bob"] = 25;

  ages.Count                // 2
  ages.ContainsKey("Alice") // true

  Safe lookup (never throws KeyNotFoundException):
  if (ages.TryGetValue("Alice", out int age))
  {
      Console.WriteLine($"Alice is {age}");
  }

  Iterate:
  foreach (var pair in ages)
  {
      Console.WriteLine($"{pair.Key}: {pair.Value}");
  }

LINQ BASICS
  LINQ lets you query any IEnumerable<T> (List, array, etc.) with extension methods:

  var scores = new List<int> { 95, 82, 71, 88, 60, 90 };

  Where — filter:
  var passing = scores.Where(s => s >= 70);

  Select — transform (like map):
  var doubled = scores.Select(s => s * 2);

  OrderBy / OrderByDescending:
  var sorted = scores.OrderBy(s => s);

  First / FirstOrDefault:
  int top = scores.OrderByDescending(s => s).First();

  Count / Sum / Average / Max / Min:
  double avg = scores.Average();
  int total = scores.Sum();

  ToList — materialise a query back into a List:
  var passingList = scores.Where(s => s >= 70).ToList();

  LINQ queries are lazy — they execute only when iterated or when you call ToList(), ToArray(), First(), etc.`,
      quiz: [
        {
          question: 'You call names.Remove("Bob") on a List<string>. What does this do?',
          options: [
            'Removes all occurrences of "Bob"',
            'Removes the item at the index named "Bob"',
            'Removes the first occurrence of "Bob" and returns true if it was found',
            'Throws an exception if "Bob" is not in the list',
          ],
          answer: 2,
        },
        {
          question: 'Why should you use TryGetValue instead of ages["Alice"] for Dictionary lookups?',
          options: [
            'TryGetValue is faster for large dictionaries',
            'TryGetValue returns null instead of throwing KeyNotFoundException if the key is missing',
            'The index syntax does not work on Dictionary',
            'TryGetValue returns a tuple instead of just the value',
          ],
          answer: 1,
        },
        {
          question: 'What does scores.Where(s => s >= 70).ToList() return?',
          options: [
            'The index of the first score that is 70 or above',
            'A new List<int> containing only the scores that are 70 or above',
            'true if any score is 70 or above',
            'The count of scores that are 70 or above',
          ],
          answer: 1,
        },
        {
          question: 'A LINQ query is described as "lazy." What does this mean?',
          options: [
            'It runs in a background thread',
            'It executes incorrectly on large data sets',
            'It does not execute until you iterate the result or call a method like ToList()',
            'It caches results and never re-queries the source',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Create a List<int> called scores containing the values 85, 92, 60, 78, 95, 55. Use LINQ\'s Where method to filter out scores below 70, chain ToList() to materialise the result, then use foreach to print each passing score with Console.WriteLine.',
        starterCode: `using System.Collections.Generic;
using System.Linq;

var scores = new List<int> { 85, 92, 60, 78, 95, 55 };
// Use Where to keep only scores >= 70, then ToList()
// Use foreach to print each passing score
`,
        solution: `using System.Collections.Generic;
using System.Linq;

var scores = new List<int> { 85, 92, 60, 78, 95, 55 };
var passing = scores.Where(s => s >= 70).ToList();
foreach (int score in passing)
{
    Console.WriteLine(score);
}`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = csharpModule;
if (typeof window !== 'undefined') window.csharpModule = csharpModule;
