'use strict';

const goModule = {
  id: 'go',
  title: 'Go (Golang)',
  description: 'Go is a statically typed, compiled programming language designed for simplicity, performance, and concurrent systems programming. It powers tools like Docker, Kubernetes, and many cloud services. Go is opinionated about formatting and style, which makes codebases consistent and easy to read.',
  objectives: [
    'Understand what Go is and where it is used in the industry',
    'Declare variables using var and := and understand Go\'s basic types',
    'Write functions with typed parameters and multiple return values',
    'Use if/else, switch, for, range, and defer to control program flow',
    'Work with arrays, slices, and maps to store and manipulate data',
    'Define structs and attach methods using value and pointer receivers',
    'Understand how interfaces work and why they enable flexible code',
    'Handle errors using the idiomatic Go pattern of returning an error value',
  ],
  goals: [
    'Write a complete main package that compiles and prints output with fmt.Println',
    'Declare variables using both var and := and explain when to use each',
    'Write a function that returns a value and an error, and handle both at the call site',
    'Loop over a slice using range and over a map using range with key and value',
    'Create a map, insert values, look up a key, and check whether a key exists',
    'Define a struct, create an instance, and call a method on it',
    'Explain the difference between a value receiver and a pointer receiver',
    'Implement a simple interface with two struct types',
  ],
  lessons: [
    {
      id: 'go-1',
      title: 'Lesson 1: What Is Go?',
      content: `Go (also called Golang) was created at Google in 2009 by Robert Griesemer, Rob Pike, and Ken Thompson. They wanted a language that compiled as fast as a scripting language feels, ran efficiently on modern multicore machines, and was easy to maintain in large teams. The result is a language with a deliberately small feature set that emphasises clarity over cleverness.

WHAT GO IS USED FOR
  Command-line tools — the Go toolchain itself is written in Go
  Web APIs and microservices — fast startup, low memory, easy deployment
  Cloud infrastructure — Docker, Kubernetes, Terraform, and Prometheus are all Go
  Network programming — Go's concurrency model makes network servers natural to write
  DevOps tools — many CI/CD and cloud-provider CLIs are written in Go

HOW GO COMPARES TO PYTHON AND JAVASCRIPT
  Compiled — go build produces a single binary with no runtime dependency
  Statically typed — type errors are caught at compile time, not at runtime
  Explicit error handling — no exceptions; functions return an error value you must check
  Opinionated formatting — gofmt formats all Go code the same way; arguments about style end
  No classes — Go uses structs and methods instead; interfaces are implicit
  Built-in concurrency — goroutines and channels are first-class language features

YOUR FIRST GO PROGRAM
  Every Go program belongs to a package. The entry point is always:

    package main

    import "fmt"

    func main() {
        fmt.Println("Hello, Go!")
    }

  package main — tells the compiler this is an executable, not a library
  import "fmt" — imports the standard library package for formatted I/O
  func main() — the function Go calls when the program starts
  fmt.Println — prints a line followed by a newline

RUNNING GO CODE
  go run hello.go     — compile and run in one step (great for scripts)
  go build hello.go   — compile to a binary named hello (or hello.exe on Windows)
  go fmt hello.go     — format the file according to Go style
  go vet hello.go     — report suspicious code

INSTALLING GO
  Download the installer from go.dev/dl. After installation, go version should print
  the version number. Your code lives anywhere you like; the go command finds it.`,
      quiz: [
        {
          question: 'Which of the following is NOT a project written in Go?',
          options: ['Docker', 'Kubernetes', 'React', 'Terraform'],
          answer: 2,
        },
        {
          question: 'What does go run hello.go do?',
          options: [
            'Formats hello.go according to Go style rules',
            'Compiles hello.go into a binary and immediately executes it',
            'Uploads hello.go to the Go module proxy',
            'Checks hello.go for syntax errors without running it',
          ],
          answer: 1,
        },
        {
          question: 'How does Go handle errors compared to Python?',
          options: [
            'Go uses try/catch blocks just like Python',
            'Go raises exceptions that bubble up the call stack automatically',
            'Go functions return an error value as a second return value that callers must check explicitly',
            'Go silently ignores errors unless you opt into error checking',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Write a complete Go program in the main package that imports "fmt" and prints the message "Hello, Go!" using fmt.Println.',
        starterCode: `package main

import "fmt"

func main() {
    // Print "Hello, Go!" here
}`,
        solution: `package main

import "fmt"

func main() {
    fmt.Println("Hello, Go!")
}`,
      },
    },
    {
      id: 'go-2',
      title: 'Lesson 2: Variables and Types',
      content: `Go is statically typed, which means every variable has a type that is known at compile time. You cannot accidentally assign a string to an integer variable. This prevents a whole class of runtime bugs.

DECLARING VARIABLES
  Three forms:

  var name string = "Alice"    — explicit type and value
  var age int                  — explicit type, zero value assigned automatically
  score := 42                  — short declaration, type inferred from value

  := is only valid inside a function. Use var for package-level variables.

BASIC TYPES
  int        — integer (size depends on platform: 32 or 64 bits)
  int8, int16, int32, int64  — fixed-size integers
  uint, uint64               — unsigned integers
  float64    — 64-bit floating point (default for decimals)
  float32    — 32-bit floating point
  string     — immutable sequence of UTF-8 bytes, written in double quotes
  bool       — true or false
  byte       — alias for uint8 (one byte)
  rune       — alias for int32 (one Unicode code point)

ZERO VALUES
  When you declare a variable without assigning a value, Go sets it to its zero value.
  int and float64 → 0
  string → "" (empty string)
  bool → false
  pointer, slice, map, interface → nil

  This eliminates the "undefined variable" errors common in other languages.

CONSTANTS
  const Pi = 3.14159
  const AppName = "CodeMaster"
  const MaxItems = 100

  Constants are evaluated at compile time. They cannot be assigned at runtime.

TYPE CONVERSION
  Go never converts types automatically. You must be explicit:

  var x int = 42
  var y float64 = float64(x)   — convert int to float64
  var z int = int(y)            — convert float64 to int (truncates, does not round)
  s := strconv.Itoa(x)          — convert int to string (import "strconv")
  n, err := strconv.Atoi("42")  — convert string to int (can fail, returns error)

MULTIPLE ASSIGNMENT
  a, b := 10, 20     — declare two variables at once
  a, b = b, a        — swap values without a temp variable

PRINTING VARIABLES
  fmt.Println(name, age)        — space-separated, newline at end
  fmt.Printf("Name: %s\n", name) — formatted string (%s string, %d int, %f float, %v any)
  fmt.Sprintf("N=%d", n)        — returns a formatted string without printing`,
      quiz: [
        {
          question: 'What is the zero value of a string variable in Go?',
          options: ['null', 'nil', 'undefined', '""'],
          answer: 3,
        },
        {
          question: 'Which declaration is only valid inside a function (not at package level)?',
          options: ['var x int = 5', 'const x = 5', 'x := 5', 'var x = 5'],
          answer: 2,
        },
        {
          question: 'You have var x int = 10 and want to use it as float64. What must you write?',
          options: ['float64(x)', '(float64)x', 'x.toFloat()', 'Go converts it automatically'],
          answer: 0,
        },
        {
          question: 'Which statement correctly declares two variables in one line?',
          options: ['var a, b int = 1 2', 'a := 1; b := 2', 'a, b := 1, 2', 'int a = 1, b = 2'],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Declare a string variable called name using := assigned to your name, an int variable called age using var, and a float64 constant called Pi equal to 3.14159. Then print all three using fmt.Printf with the format "Name: %s, Age: %d, Pi: %.5f\\n".',
        starterCode: `package main

import "fmt"

func main() {
    // Declare name with :=
    // Declare age with var
    // Declare Pi as a constant
    // Print all three using fmt.Printf
}`,
        solution: `package main

import "fmt"

func main() {
    name := "Alice"
    var age int = 30
    const Pi = 3.14159
    fmt.Printf("Name: %s, Age: %d, Pi: %.5f\n", name, age, Pi)
}`,
      },
    },
    {
      id: 'go-3',
      title: 'Lesson 3: Functions and Multiple Return Values',
      content: `Functions are the primary unit of code organisation in Go. Unlike languages with classes and methods as the main abstraction, Go programs are structured largely around functions and packages.

BASIC FUNCTION SYNTAX
  func add(a int, b int) int {
      return a + b
  }

  func greet(name string) string {
      return "Hello, " + name
  }

  — func keyword starts the declaration
  — parameters are name then type
  — return type comes after the parameter list
  — if two adjacent parameters share a type: func add(a, b int) int

MULTIPLE RETURN VALUES
  Go functions can return more than one value. This is used most commonly to return
  a result and an error at the same time:

  func divide(a, b float64) (float64, error) {
      if b == 0 {
          return 0, errors.New("cannot divide by zero")
      }
      return a / b, nil
  }

  result, err := divide(10, 3)
  if err != nil {
      fmt.Println("Error:", err)
      return
  }
  fmt.Println(result)

  Callers must handle both values. Ignoring the error with _ is possible but discouraged:
  result, _ := divide(10, 3)   — only do this when you are truly certain no error can occur

NAMED RETURN VALUES
  func minMax(nums []int) (min, max int) {
      min, max = nums[0], nums[0]
      for _, n := range nums {
          if n < min { min = n }
          if n > max { max = n }
      }
      return   — "naked return" returns the named variables
  }

  Named returns improve documentation for complex functions but make short functions harder to read.

VARIADIC FUNCTIONS
  func sum(nums ...int) int {
      total := 0
      for _, n := range nums {
          total += n
      }
      return total
  }

  sum(1, 2, 3)        — pass individual values
  nums := []int{1, 2, 3}
  sum(nums...)        — spread a slice with ...

FUNCTIONS AS VALUES
  double := func(n int) int { return n * 2 }
  fmt.Println(double(5))   — 10

  Functions are first-class values in Go. You can pass them to other functions,
  return them, and store them in variables.`,
      quiz: [
        {
          question: 'A Go function returns (string, error). The caller writes result, _ := fn(). What does the _ do?',
          options: [
            'It stores the error in a default error variable',
            'It discards the error return value entirely',
            'It panics if the error is non-nil',
            'It prints the error to stderr automatically',
          ],
          answer: 1,
        },
        {
          question: 'Which function signature correctly accepts two int parameters with shared type notation?',
          options: ['func f(int a, int b) int', 'func f(a int, b int) int', 'func f(a, b int) int', 'func f(a b int) int'],
          answer: 2,
        },
        {
          question: 'What does the ... in func sum(nums ...int) mean?',
          options: [
            'The function accepts exactly three int arguments',
            'The function accepts zero or more int arguments as a slice',
            'The function returns multiple ints',
            'The parameter is optional and defaults to zero',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a function called divide that takes two float64 parameters (a and b) and returns (float64, error). If b is 0, return 0 and an error created with errors.New("cannot divide by zero"). Otherwise return a/b and nil. In main, call divide(10, 2) and print the result.',
        starterCode: `package main

import (
    "errors"
    "fmt"
)

// Write the divide function here

func main() {
    // Call divide(10, 2) and print the result
    // Handle the error
}`,
        solution: `package main

import (
    "errors"
    "fmt"
)

func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("cannot divide by zero")
    }
    return a / b, nil
}

func main() {
    result, err := divide(10, 2)
    if err != nil {
        fmt.Println("Error:", err)
        return
    }
    fmt.Println(result)
}`,
      },
    },
    {
      id: 'go-4',
      title: 'Lesson 4: Control Flow',
      content: `Go has a deliberately small set of control flow statements. There is only one loop keyword (for), no while or do-while. Switch does not fall through by default. These choices reduce the number of ways to write the same thing, making Go code predictable.

IF AND ELSE
  if x > 10 {
      fmt.Println("big")
  } else if x > 5 {
      fmt.Println("medium")
  } else {
      fmt.Println("small")
  }

  — no parentheses around the condition (they are a compile error)
  — braces are required, even for single-line bodies

  if statement with an initialiser:
  if err := doSomething(); err != nil {
      fmt.Println(err)
  }
  — the variable err is scoped to the if block only

SWITCH
  switch day {
  case "Monday", "Tuesday", "Wednesday", "Thursday", "Friday":
      fmt.Println("Weekday")
  case "Saturday", "Sunday":
      fmt.Println("Weekend")
  default:
      fmt.Println("Unknown")
  }

  — no break needed: cases do not fall through by default
  — use fallthrough explicitly if you want fall-through behaviour
  — switch with no expression is a cleaner way to write if/else chains

FOR — THE ONLY LOOP IN GO
  Classic form:
  for i := 0; i < 5; i++ {
      fmt.Println(i)
  }

  While-style (omit init and post):
  for n < 100 {
      n *= 2
  }

  Infinite loop:
  for {
      // runs forever; use break to exit
  }

RANGE
  Range iterates over a slice, array, string, map, or channel:

  nums := []int{10, 20, 30}
  for i, v := range nums {
      fmt.Printf("index %d: %d\n", i, v)
  }

  for k, v := range myMap {
      fmt.Println(k, "→", v)
  }

  Use _ to discard the index or value you do not need:
  for _, v := range nums { fmt.Println(v) }

DEFER
  defer fmt.Println("cleanup")
  fmt.Println("work")
  — Output: work  (then)  cleanup

  Deferred calls run when the surrounding function returns, in LIFO order.
  Classic use: opening a file and deferring its close right away so you never forget.

  f, err := os.Open("file.txt")
  if err != nil { return err }
  defer f.Close()   // runs when the function returns, no matter what`,
      quiz: [
        {
          question: 'You write for i := 0; i < 3; i++ in Go. How many iterations does this loop execute?',
          options: ['2', '3', '4', 'It depends on the platform'],
          answer: 1,
        },
        {
          question: 'In a Go switch statement, what happens after a case block finishes executing?',
          options: [
            'Execution falls through to the next case automatically',
            'The switch restarts from the top',
            'Execution exits the switch without entering any other case',
            'Go requires a break statement to exit the switch',
          ],
          answer: 2,
        },
        {
          question: 'When does a deferred function call execute?',
          options: [
            'Immediately after the defer statement is reached',
            'At the end of the program',
            'When the surrounding function returns',
            'At the start of the next iteration of the nearest loop',
          ],
          answer: 2,
        },
        {
          question: 'Which for loop form acts like a while loop in Go?',
          options: ['for i := 0; i < n; i++', 'for condition { }', 'while condition { }', 'loop condition { }'],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a Go program that uses a for loop with range to iterate over the slice []string{"Go", "Python", "JavaScript"} and prints each language on its own line using fmt.Println. Use _ to discard the index.',
        starterCode: `package main

import "fmt"

func main() {
    languages := []string{"Go", "Python", "JavaScript"}
    // Use for _, v := range to print each language
}`,
        solution: `package main

import "fmt"

func main() {
    languages := []string{"Go", "Python", "JavaScript"}
    for _, v := range languages {
        fmt.Println(v)
    }
}`,
      },
    },
    {
      id: 'go-5',
      title: 'Lesson 5: Arrays, Slices, and Maps',
      content: `Go has three built-in collection types: arrays, slices, and maps. Arrays are fixed in size and rarely used directly. Slices are the workhorse — think of them as a dynamic view over an underlying array. Maps store key-value pairs.

ARRAYS
  var a [3]int             — array of 3 ints, initialised to [0, 0, 0]
  b := [3]string{"a", "b", "c"}
  fmt.Println(b[0])        — "a"
  fmt.Println(len(b))      — 3

  Arrays are value types: assigning one array to another copies all elements.
  The size is part of the type: [3]int and [4]int are different types.

SLICES
  Slices are the most common collection type in Go. They are dynamically sized.

  Creating a slice:
  s := []int{1, 2, 3}       — slice literal
  s := make([]int, 5)        — slice of length 5, all zeros
  s := make([]int, 3, 10)    — length 3, capacity 10

  Appending:
  s = append(s, 4)           — returns a new slice (may allocate new backing array)
  s = append(s, 5, 6, 7)    — append multiple items

  Slicing a slice:
  s[1:3]    — elements at index 1 and 2 (not 3)
  s[:2]     — from start to index 1
  s[2:]     — from index 2 to end

  len(s)    — number of elements
  cap(s)    — capacity of the backing array

MAPS
  A map stores key-value pairs. Keys must be comparable (string, int, etc.).

  Creating a map:
  m := map[string]int{"alice": 30, "bob": 25}
  m := make(map[string]int)

  Setting and getting:
  m["alice"] = 31
  age := m["alice"]          — returns 0 (zero value) if key does not exist

  Checking if a key exists:
  age, ok := m["alice"]
  if ok {
      fmt.Println("Found:", age)
  }

  Deleting a key:
  delete(m, "alice")

  Iterating:
  for k, v := range m {
      fmt.Println(k, v)
  }
  — map iteration order is intentionally random in Go

CHOOSING BETWEEN SLICE AND MAP
  Slice: ordered list, accessed by index, duplicate values allowed
  Map: unordered lookup table, accessed by key, keys must be unique`,
      quiz: [
        {
          question: 'What does append(s, 4) return?',
          options: [
            'Nothing; it modifies s in place',
            'A new slice with 4 added, which may have a new backing array',
            'The index where 4 was inserted',
            'An error if the slice is at capacity',
          ],
          answer: 1,
        },
        {
          question: 'You write age := m["carol"] where "carol" is not in the map. What is age?',
          options: ['nil', 'An error is returned', '0 (the zero value for int)', 'The program panics'],
          answer: 2,
        },
        {
          question: 'What does the two-value map lookup age, ok := m["alice"] let you do?',
          options: [
            'Look up two keys at once',
            'Get both the value and its data type',
            'Distinguish between a missing key and a key whose value is the zero value',
            'Retrieve both the key and the value',
          ],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Create a string slice containing the three items "apple", "banana", and "cherry". Append "date" to the slice. Then use a for loop with range to print each item using fmt.Println. Discard the index with _.',
        starterCode: `package main

import "fmt"

func main() {
    // Create the slice with three items
    // Append "date"
    // Loop over it and print each item
}`,
        solution: `package main

import "fmt"

func main() {
    fruits := []string{"apple", "banana", "cherry"}
    fruits = append(fruits, "date")
    for _, fruit := range fruits {
        fmt.Println(fruit)
    }
}`,
      },
    },
    {
      id: 'go-6',
      title: 'Lesson 6: Structs, Methods, and Interfaces',
      content: `Go does not have classes. Instead it has structs (data) and methods (behaviour attached to a type). Interfaces describe behaviour as a set of method signatures. Any type that implements all the methods in an interface satisfies that interface automatically — no "implements" keyword.

STRUCTS
  A struct groups related fields together:

  type Person struct {
      Name string
      Age  int
      Email string
  }

  Creating instances:
  p := Person{Name: "Alice", Age: 30, Email: "alice@example.com"}
  p2 := Person{"Bob", 25, "bob@example.com"}  — positional (fragile, avoid)
  var p3 Person     — zero value: Name "", Age 0, Email ""

  Accessing fields:
  fmt.Println(p.Name)
  p.Age = 31

METHODS
  A method is a function with a receiver — the type it belongs to.

  Value receiver — works on a copy of the struct:
  func (p Person) Greet() string {
      return "Hi, I'm " + p.Name
  }

  Pointer receiver — can modify the original:
  func (p *Person) Birthday() {
      p.Age++
  }

  Calling methods:
  fmt.Println(p.Greet())
  p.Birthday()   — Go automatically takes the address when needed

  Rule of thumb: if the method modifies the struct, use a pointer receiver.
  For consistency, if any method needs a pointer receiver, use pointer receivers for all.

INTERFACES
  An interface defines a set of method signatures. Any type with those methods
  satisfies the interface automatically.

  type Greeter interface {
      Greet() string
  }

  func PrintGreeting(g Greeter) {
      fmt.Println(g.Greet())
  }

  Since Person has a Greet() method, it satisfies Greeter:
  PrintGreeting(p)   — works

THE ERROR INTERFACE
  The built-in error interface is just:
  type error interface {
      Error() string
  }

  Any type with an Error() string method can be used as an error. This is how
  errors.New and fmt.Errorf work under the hood.

EMBEDDING
  Go achieves code reuse through embedding, not inheritance:

  type Employee struct {
      Person           — embed Person; Employee gains all Person fields and methods
      Company string
  }

  e := Employee{Person: Person{Name: "Carol"}, Company: "Acme"}
  fmt.Println(e.Name)     — promoted field access
  fmt.Println(e.Greet())  — promoted method access`,
      quiz: [
        {
          question: 'You have a method func (p *Person) Birthday() { p.Age++ }. Why does it use a pointer receiver?',
          options: [
            'Pointer receivers are faster for all methods',
            'It needs to modify the original Person value, not a copy',
            'Value receivers cannot access struct fields',
            'Methods with no return value must use pointer receivers',
          ],
          answer: 1,
        },
        {
          question: 'How does a type satisfy an interface in Go?',
          options: [
            'By writing implements InterfaceName after the struct definition',
            'By registering the type with the interface using interface.Register()',
            'Automatically, by having methods that match all signatures in the interface',
            'By inheriting from a base type that already implements the interface',
          ],
          answer: 2,
        },
        {
          question: 'What is Go\'s mechanism for code reuse instead of class inheritance?',
          options: ['Mixins', 'Traits', 'Embedding one struct inside another', 'Multiple interface implementation'],
          answer: 2,
        },
        {
          question: 'You write type Dog struct { Animal }. What does this do?',
          options: [
            'Dog inherits from Animal and can override its methods',
            'Dog embeds Animal, gaining its fields and methods as promoted members',
            'Dog implements the Animal interface',
            'Dog is a type alias for Animal',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Define a struct called Rectangle with two float64 fields: Width and Height. Add a method called Area with a value receiver that returns Width * Height as a float64. In main, create a Rectangle with Width 5 and Height 3, call Area(), and print the result with fmt.Println.',
        starterCode: `package main

import "fmt"

// Define the Rectangle struct here

// Add the Area method here

func main() {
    // Create a Rectangle with Width 5, Height 3
    // Call Area() and print the result
}`,
        solution: `package main

import "fmt"

type Rectangle struct {
    Width  float64
    Height float64
}

func (r Rectangle) Area() float64 {
    return r.Width * r.Height
}

func main() {
    rect := Rectangle{Width: 5, Height: 3}
    fmt.Println(rect.Area())
}`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = goModule;
if (typeof window !== 'undefined') window.goModule = goModule;
