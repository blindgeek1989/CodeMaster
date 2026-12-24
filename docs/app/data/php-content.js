'use strict';

const phpModule = {
  id: 'php',
  title: 'PHP',
  description: 'PHP is a server-side scripting language that powers over 75% of the web, including WordPress, Laravel, and Facebook. It runs on the server and generates HTML to send to the browser, making it ideal for dynamic websites and content management systems.',
  objectives: [
    'Understand what PHP is and how server-side scripting works',
    'Declare and use variables of every core PHP type',
    'Control program flow with conditionals and loops',
    'Write and call functions, and work with indexed and associative arrays',
    'Mix PHP with HTML to build dynamic pages and handle form data safely',
    'Build classes, create objects, and use inheritance in PHP',
  ],
  goals: [
    'Start a local PHP development server and serve a dynamic HTML page',
    'Declare variables of five different types and inspect them with var_dump()',
    'Iterate over an associative array with foreach and print each key-value pair',
    'Write a function that accepts an array and returns a filtered subset',
    'Build an HTML form that submits via POST and display the data safely with htmlspecialchars()',
    'Define a class with a constructor, add a child class that extends it, and instantiate both',
  ],
  lessons: [
    {
      id: 'php-1',
      title: 'Lesson 1: What Is PHP?',
      content: `PHP (PHP: Hypertext Preprocessor) is a server-side scripting language designed for the web. Unlike HTML and CSS, which run in the browser, PHP runs on the web server before the page is sent to the user. The server processes your PHP code and returns plain HTML.

WHAT PHP IS USED FOR
  - Dynamic websites — pages that change based on who is logged in, what data is in a database, or what a user submitted in a form
  - Content Management Systems — WordPress, Joomla, and Drupal are all written in PHP
  - Web frameworks — Laravel, Symfony, and CodeIgniter
  - E-commerce platforms — WooCommerce, Magento
  - APIs and backend services

THE LAMP AND LEMP STACK
  PHP is commonly paired with:
    Linux   — the operating system
    Apache or Nginx — the web server (A for Apache, N for Nginx)
    MySQL or MariaDB — the database
    PHP     — the scripting language
  Together these are called the LAMP or LEMP stack.

PHP EMBEDDED IN HTML
  PHP code lives inside <?php ... ?> tags and can be placed anywhere in an HTML file.

  Example:
    <!DOCTYPE html>
    <html>
    <body>
      <h1><?php echo "Hello from PHP!"; ?></h1>
    </body>
    </html>

  When this file is requested, the server runs the PHP and sends the browser:
    <!DOCTYPE html>
    <html>
    <body>
      <h1>Hello from PHP!</h1>
    </body>
    </html>

RUNNING PHP LOCALLY
  You do not need Apache or Nginx to experiment. PHP ships with a built-in development server:
    php -S localhost:8000
  Run this in your project folder. Open http://localhost:8000 in your browser.
  Your file must be named index.php (or navigate to the specific file).

OUTPUT — ECHO AND PRINT
  echo "Hello, world!";      — outputs a string; slightly faster, can output multiple values
  print "Hello, world!";     — outputs a string; always returns 1; slower

  echo can output multiple comma-separated values:
    echo "Hello", " ", "world!";

  Semicolons are required at the end of every PHP statement.

COMMENTS
  // Single-line comment
  # Also a single-line comment
  /* Multi-line
     comment */`,
      quiz: [
        {
          question: 'What does a PHP web server do before sending a page to the browser?',
          options: [
            'It compresses the HTML into a smaller file',
            'It executes the PHP code and replaces it with the resulting output',
            'It sends the raw PHP code for the browser to interpret',
            'It converts PHP into JavaScript for client-side execution',
          ],
          answer: 1,
        },
        {
          question: 'What tags are used to embed PHP code inside an HTML file?',
          options: ['<php> ... </php>', '{{ ... }}', '<?php ... ?>', '<script type="php"> ... </script>'],
          answer: 2,
        },
        {
          question: 'Which command starts PHP\'s built-in development server on port 8000?',
          options: ['php run 8000', 'php -S localhost:8000', 'php serve --port 8000', 'php start 8000'],
          answer: 1,
        },
        {
          question: 'What must appear at the end of every PHP statement?',
          options: ['A period (.)', 'A semicolon (;)', 'A closing tag (?>)', 'A newline character'],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a PHP file that outputs a greeting. Use echo to print "Hello from PHP!" inside an <h1> tag. Wrap the PHP code in the correct opening and closing PHP tags.',
        starterCode: `<!DOCTYPE html>
<html>
<body>

<!-- Write your PHP here to output: <h1>Hello from PHP!</h1> -->

</body>
</html>`,
        solution: `<!DOCTYPE html>
<html>
<body>

<?php echo "<h1>Hello from PHP!</h1>"; ?>

</body>
</html>`,
      },
    },
    {
      id: 'php-2',
      title: 'Lesson 2: Variables and Types',
      content: `PHP is a loosely typed language. You do not declare a variable's type — PHP figures it out from the value you assign. All variable names start with a dollar sign ($).

DECLARING VARIABLES
  $name = "Alice";      — string
  $age  = 30;           — integer
  $price = 9.99;        — float (also called double)
  $active = true;       — boolean (true or false)
  $nothing = null;      — NULL (absence of a value)

  Rules:
    - Variable names are case-sensitive: $name and $Name are different
    - Variable names can contain letters, digits, and underscores
    - Variable names cannot start with a digit

THE CORE TYPES
  string    — text: "hello" or 'hello'
  int       — whole numbers: 42, -7, 0
  float     — decimal numbers: 3.14, -0.5
  bool      — true or false
  null      — represents "no value"
  array     — ordered or keyed collections (covered in Lesson 4)
  object    — instances of classes (covered in Lesson 6)

TYPE JUGGLING
  PHP automatically converts types when needed:
    $result = "5" + 3;    // $result is 8 (integer) — PHP converted "5" to 5
    $result = "5" . 3;    // $result is "53" — . is string concatenation, not addition

  This is called type juggling. It is powerful but can cause unexpected bugs.
  Use === (strict equality) instead of == to compare both value AND type.

TYPE CASTING
  $str = "42abc";
  $num = (int) $str;      // $num is 42 (stops at the non-digit)
  $flt = (float) "3.14";
  $str = (string) 100;

INSPECTING TYPES — VAR_DUMP AND GETTYPE
  var_dump($age);         — prints: int(30)
  var_dump($price);       — prints: float(9.99)
  var_dump($active);      — prints: bool(true)
  gettype($name);         — returns the type as a string: "string"

STRING OPERATIONS
  Concatenation with dot (.):
    $greeting = "Hello, " . $name . "!";

  String interpolation inside double quotes:
    $greeting = "Hello, $name!";           — works
    $greeting = "Hello, {$name}!";         — clearer syntax for complex expressions

  Single-quoted strings are literal — no interpolation:
    $greeting = 'Hello, $name!';           — outputs literally: Hello, $name!

HEREDOC AND NOWDOC
  Heredoc — like double-quoted string but spans multiple lines:
    $text = <<<EOT
    Hello, $name!
    Welcome to PHP.
    EOT;

  Nowdoc — like single-quoted string, no interpolation:
    $text = <<<'EOT'
    Hello, $name!
    EOT;

USEFUL STRING FUNCTIONS
  strlen($str)                   — length in characters
  strtolower($str)               — convert to lowercase
  strtoupper($str)               — convert to uppercase
  trim($str)                     — remove leading/trailing whitespace
  str_replace("old", "new", $s)  — find and replace
  substr($str, 0, 5)             — extract a portion`,
      quiz: [
        {
          question: 'What prefix do all PHP variable names require?',
          options: ['@', '#', '$', '&'],
          answer: 2,
        },
        {
          question: 'What is the result of "5" + 3 in PHP?',
          options: ['"53" (string concatenation)', '8 (integer — PHP converts "5" to 5)', 'An error because you cannot add a string and an integer', '"5+3" (the expression as a string)'],
          answer: 1,
        },
        {
          question: 'Which function prints a variable\'s type and value in one call?',
          options: ['gettype()', 'typeof()', 'var_dump()', 'print_r()'],
          answer: 2,
        },
        {
          question: 'What operator concatenates strings in PHP?',
          options: ['+', '&', '.', '||'],
          answer: 2,
        },
      ],
      exercise: {
        prompt: 'Declare a PHP variable for each of the five core types: a string called $name, an integer called $age, a float called $price, a boolean called $active, and a null called $nothing. Then use var_dump() on each one to display its type and value.',
        starterCode: `<?php
// Declare $name as a string
// Declare $age as an integer
// Declare $price as a float
// Declare $active as a boolean
// Declare $nothing as null

// Use var_dump() on each variable
?>`,
        solution: `<?php
$name = "Alice";
$age = 30;
$price = 9.99;
$active = true;
$nothing = null;

var_dump($name);
var_dump($age);
var_dump($price);
var_dump($active);
var_dump($nothing);
?>`,
      },
    },
    {
      id: 'php-3',
      title: 'Lesson 3: Control Flow',
      content: `Control flow determines which parts of your code run and how many times. PHP provides conditionals to branch and loops to repeat.

IF / ELSEIF / ELSE
  if ($age >= 18) {
    echo "Adult";
  } elseif ($age >= 13) {
    echo "Teenager";
  } else {
    echo "Child";
  }

  Note: PHP uses elseif (one word) though else if (two words) also works.

SWITCH
  Use switch when you are comparing one variable against many specific values:

  switch ($day) {
    case "Monday":
      echo "Start of the week";
      break;
    case "Friday":
      echo "End of the week";
      break;
    default:
      echo "Midweek";
  }

  Always include break to prevent fall-through to the next case.

MATCH (PHP 8.0+)
  match is a modern, stricter alternative to switch. It uses strict comparison (===) and requires no break:

  $result = match($status) {
    "active"   => "User is active",
    "inactive" => "User is inactive",
    "banned"   => "User is banned",
    default    => "Unknown status",
  };

FOR LOOP
  for ($i = 0; $i < 5; $i++) {
    echo $i . "\n";
  }
  Outputs: 0 1 2 3 4

FOREACH LOOP
  foreach is designed for arrays and is the most common loop in PHP:

  $fruits = ["apple", "banana", "cherry"];
  foreach ($fruits as $fruit) {
    echo $fruit . "\n";
  }

  With an associative array — accessing both key and value:
  $user = ["name" => "Alice", "age" => 30];
  foreach ($user as $key => $value) {
    echo "$key: $value\n";
  }

WHILE AND DO-WHILE
  while ($count < 3) {
    echo $count;
    $count++;
  }

  do {
    echo $count;
    $count++;
  } while ($count < 3);
  — do-while always runs the body at least once before checking the condition.

BREAK AND CONTINUE
  break     — exit the loop immediately
  continue  — skip the rest of the current iteration and move to the next

TERNARY AND NULL COALESCING
  $label = ($age >= 18) ? "Adult" : "Minor";

  $username = $_GET['user'] ?? 'Guest';   — null coalescing: use right side if left is null or unset`,
      quiz: [
        {
          question: 'What is the difference between match and switch in PHP 8?',
          options: [
            'match uses loose comparison (==); switch uses strict comparison (===)',
            'match uses strict comparison (===) and requires no break; switch uses loose comparison and needs break',
            'They are identical — match is just an alias for switch',
            'match only works with strings; switch works with any type',
          ],
          answer: 1,
        },
        {
          question: 'Which loop is most commonly used to iterate over PHP arrays?',
          options: ['for', 'while', 'do-while', 'foreach'],
          answer: 3,
        },
        {
          question: 'What does the null coalescing operator (??) do?',
          options: [
            'Returns null if either operand is null',
            'Uses the left-hand value if it is set and not null, otherwise uses the right-hand value',
            'Converts a null value to an empty string',
            'Throws an exception if the value is null',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a PHP snippet that loops through an associative array of three items (name, role, and email) and echoes each key and value on its own line in the format "key: value". Use foreach with both $key and $value.',
        starterCode: `<?php
$user = [
    "name"  => "Alice",
    "role"  => "Developer",
    "email" => "alice@example.com",
];

// Loop over $user with foreach and echo each key: value pair
?>`,
        solution: `<?php
$user = [
    "name"  => "Alice",
    "role"  => "Developer",
    "email" => "alice@example.com",
];

foreach ($user as $key => $value) {
    echo "$key: $value\n";
}
?>`,
      },
    },
    {
      id: 'php-4',
      title: 'Lesson 4: Functions and Arrays',
      content: `Functions let you give a block of code a name and reuse it. Arrays let you store multiple values in one variable.

DEFINING AND CALLING FUNCTIONS
  function greet($name) {
    return "Hello, $name!";
  }
  echo greet("Alice");    // Hello, Alice!

  function add($a, $b) {
    return $a + $b;
  }
  echo add(3, 4);         // 7

DEFAULT PARAMETER VALUES
  function greet($name = "World") {
    return "Hello, $name!";
  }
  echo greet();           // Hello, World!
  echo greet("Bob");      // Hello, Bob!

TYPE HINTS (PHP 7.4+)
  function add(int $a, int $b): int {
    return $a + $b;
  }
  — The : int after the ) declares the return type. PHP will throw a TypeError if the wrong type is passed.

INDEXED ARRAYS
  $fruits = ["apple", "banana", "cherry"];
  echo $fruits[0];    // apple
  $fruits[] = "date"; // append an element

ASSOCIATIVE ARRAYS
  $user = [
    "name"  => "Alice",
    "email" => "alice@example.com",
    "age"   => 30,
  ];
  echo $user["name"];    // Alice

ESSENTIAL ARRAY FUNCTIONS
  count($arr)                        — number of elements
  array_push($arr, "new")            — add to end (or use $arr[] = "new")
  array_pop($arr)                    — remove and return last element
  array_shift($arr)                  — remove and return first element
  array_unshift($arr, "first")       — add to beginning
  in_array("banana", $fruits)        — returns true if value exists
  array_key_exists("name", $user)    — returns true if key exists
  array_keys($user)                  — returns all keys as an indexed array
  array_values($user)                — returns all values as an indexed array
  implode(", ", $fruits)             — join array into string with separator
  explode(",", "a,b,c")             — split string into array by separator
  sort($arr)                         — sort indexed array in place
  ksort($arr)                        — sort associative array by key
  array_reverse($arr)                — reverse order
  array_slice($arr, 1, 2)            — extract a portion (start, length)
  array_merge($a, $b)                — combine two arrays

ARRAY_MAP AND ARRAY_FILTER
  array_map applies a function to each element and returns a new array:
    $lengths = array_map("strlen", $fruits);

  array_filter keeps only elements where the callback returns true:
    $evens = array_filter([1,2,3,4], fn($n) => $n % 2 === 0);

  Arrow function syntax (PHP 7.4+):
    fn($param) => expression`,
      quiz: [
        {
          question: 'How do you append a new element to the end of a PHP array called $items?',
          options: ['$items.push("new")', '$items.append("new")', '$items[] = "new"', 'array_append($items, "new")'],
          answer: 2,
        },
        {
          question: 'What does implode(", ", $arr) return?',
          options: [
            'The array sorted alphabetically',
            'A string of all array values joined by ", "',
            'The number of elements in the array',
            'An array of arrays split at each ", "',
          ],
          answer: 1,
        },
        {
          question: 'What does array_filter() do?',
          options: [
            'Removes all duplicate values from an array',
            'Returns a new array containing only elements where the callback returns true',
            'Sorts the array and removes elements that do not match a pattern',
            'Converts all array values to strings',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a PHP function called sumArray that accepts an array of numbers and returns their sum. Then call the function with [10, 20, 30, 40] and echo the result.',
        starterCode: `<?php
// Define function sumArray that takes an array and returns the sum


// Call sumArray with [10, 20, 30, 40] and echo the result
?>`,
        solution: `<?php
function sumArray(array $numbers): int {
    $total = 0;
    foreach ($numbers as $n) {
        $total += $n;
    }
    return $total;
}

echo sumArray([10, 20, 30, 40]);
?>`,
      },
    },
    {
      id: 'php-5',
      title: 'Lesson 5: Working with HTML and Forms',
      content: `One of PHP's greatest strengths is embedding inside HTML to generate dynamic pages and handle user-submitted data from forms.

MIXING PHP AND HTML
  You can open and close PHP tags anywhere in an HTML file:

  <?php $user = "Alice"; ?>
  <!DOCTYPE html>
  <html>
  <body>
    <h1>Welcome, <?php echo htmlspecialchars($user); ?>!</h1>
  </body>
  </html>

GET VS POST
  HTML forms can send data via GET or POST:

  GET — data is added to the URL as query parameters (?name=Alice&age=30).
    Use for: searches, filters, links that can be bookmarked.
    Not suitable for passwords or large data.

  POST — data is sent in the request body, not the URL.
    Use for: login forms, sign-up forms, any data that changes server state.

THE SUPERGLOBALS
  PHP makes form data available through superglobal arrays:
    $_GET["key"]    — value submitted via GET
    $_POST["key"]   — value submitted via POST
    $_REQUEST["key"] — combines GET, POST, and cookie data

ACCESSING FORM DATA
  HTML form:
    <form method="POST" action="process.php">
      <input type="text" name="username" />
      <button type="submit">Submit</button>
    </form>

  In process.php:
    $username = $_POST["username"];
    echo $username;

ALWAYS SANITIZE OUTPUT — HTMLSPECIALCHARS
  NEVER echo user input directly. If a user submits:
    <script>alert('XSS!')</script>
  ...and you echo it, that script runs in every visitor's browser. This is called a Cross-Site Scripting (XSS) attack.

  Always sanitize with htmlspecialchars() before displaying:
    echo htmlspecialchars($_POST["username"]);

  htmlspecialchars() converts dangerous characters to safe HTML entities:
    <  becomes  &lt;
    >  becomes  &gt;
    "  becomes  &quot;
    &  becomes  &amp;

CHECKING IF A FIELD EXISTS
  isset() returns true if the variable is set and not null:
    if (isset($_POST["username"])) {
      $name = $_POST["username"];
    }

HEADER REDIRECTS
  header("Location: dashboard.php");
  exit;   // Always call exit after a redirect

  Note: header() must be called before any output is sent.

SESSIONS — STORING DATA ACROSS REQUESTS
  HTTP is stateless — each request is independent. Sessions let you remember data between requests:

    session_start();             // must be first line before any output
    $_SESSION["user"] = "Alice"; // store data

  On another page:
    session_start();
    echo $_SESSION["user"];     // Alice

    unset($_SESSION["user"]);   // remove one item
    session_destroy();          // end the session`,
      quiz: [
        {
          question: 'Why should you always use htmlspecialchars() before echoing user input?',
          options: [
            'To reduce file size and improve page load speed',
            'To prevent Cross-Site Scripting (XSS) attacks by converting HTML special characters to safe entities',
            'To ensure the input displays in the correct font',
            'To automatically validate that the input is in the correct format',
          ],
          answer: 1,
        },
        {
          question: 'Which superglobal contains data submitted by a POST form?',
          options: ['$_INPUT', '$_FORM', '$_POST', '$_DATA'],
          answer: 2,
        },
        {
          question: 'What must you call before any output on a page that uses PHP sessions?',
          options: ['session_init()', 'session_start()', 'start_session()', 'session_begin()'],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a PHP snippet that safely reads a username from $_POST["username"] and echoes it inside a <p> tag. Use htmlspecialchars() to prevent XSS. Also check with isset() that the field actually exists before reading it.',
        starterCode: `<?php
// Check if $_POST["username"] is set, then echo it safely inside a <p> tag
// Use htmlspecialchars() to prevent XSS
?>`,
        solution: `<?php
if (isset($_POST["username"])) {
    $username = htmlspecialchars($_POST["username"]);
    echo "<p>$username</p>";
}
?>`,
      },
    },
    {
      id: 'php-6',
      title: 'Lesson 6: Classes and Objects',
      content: `Object-Oriented Programming (OOP) organizes code into classes — blueprints for objects that bundle related data and behaviour together.

DEFINING A CLASS
  class User {
    public string $name;
    public string $email;

    public function __construct(string $name, string $email) {
      $this->name  = $name;
      $this->email = $email;
    }

    public function greet(): string {
      return "Hello, I am $this->name.";
    }
  }

  $user = new User("Alice", "alice@example.com");
  echo $user->greet();     // Hello, I am Alice.
  echo $user->name;        // Alice

KEY TERMS
  class      — the blueprint (template)
  object     — a specific instance created from the class
  property   — a variable belonging to the class ($name, $email)
  method     — a function belonging to the class (greet())
  __construct — a special method called automatically when you do new ClassName(...)
  $this      — refers to the current object instance inside the class

VISIBILITY — PUBLIC, PRIVATE, PROTECTED
  public    — accessible from anywhere
  private   — only accessible inside this class
  protected — accessible inside this class and its subclasses

  class BankAccount {
    private float $balance = 0;

    public function deposit(float $amount): void {
      $this->balance += $amount;
    }

    public function getBalance(): float {
      return $this->balance;
    }
  }

INHERITANCE — EXTENDS
  A child class inherits all public and protected properties and methods from a parent:

  class AdminUser extends User {
    public string $role = "admin";

    public function greet(): string {
      return parent::greet() . " I am an admin.";
    }
  }

  $admin = new AdminUser("Bob", "bob@example.com");
  echo $admin->greet();
  // Hello, I am Bob. I am an admin.

  parent::methodName() calls the parent's version of a method.

INTERFACES
  An interface defines a contract — a list of methods a class must implement:

  interface Printable {
    public function printInfo(): void;
  }

  class Product implements Printable {
    public function printInfo(): void {
      echo "Product info here";
    }
  }

STATIC METHODS AND PROPERTIES
  Static members belong to the class itself, not to any instance:

  class Counter {
    public static int $count = 0;

    public static function increment(): void {
      self::$count++;
    }
  }

  Counter::increment();
  echo Counter::$count;    // 1

  Use self:: inside the class and ClassName:: from outside.`,
      quiz: [
        {
          question: 'What is the purpose of the __construct() method in a PHP class?',
          options: [
            'It is called when the object is destroyed to free up memory',
            'It is called automatically when a new object is created with new ClassName()',
            'It defines static properties for the class',
            'It prevents the class from being extended by child classes',
          ],
          answer: 1,
        },
        {
          question: 'Which visibility modifier makes a property accessible only within the class it is defined in?',
          options: ['public', 'protected', 'private', 'static'],
          answer: 2,
        },
        {
          question: 'How do you call a parent class\'s method from inside a child class?',
          options: ['super::methodName()', 'base::methodName()', 'parent::methodName()', 'this->parent->methodName()'],
          answer: 2,
        },
        {
          question: 'What is the difference between $this and self:: in PHP?',
          options: [
            '$this refers to the current instance; self:: refers to the current class (used for static members)',
            'They are identical and can be used interchangeably',
            '$this is for public members; self:: is for private members',
            'self:: is used in parent classes; $this is used in child classes',
          ],
          answer: 0,
        },
      ],
      exercise: {
        prompt: 'Define a PHP class called Product with two public properties: $name (string) and $price (float). Add a constructor that sets both. Add a public method called describe() that returns a string in the format "Name: {name}, Price: {price}". Create an instance and echo the result of describe().',
        starterCode: `<?php
// Define the Product class with $name, $price, __construct(), and describe()


// Create a new Product and echo describe()
?>`,
        solution: `<?php
class Product {
    public string $name;
    public float $price;

    public function __construct(string $name, float $price) {
        $this->name  = $name;
        $this->price = $price;
    }

    public function describe(): string {
        return "Name: {$this->name}, Price: {$this->price}";
    }
}

$p = new Product("Keyboard", 49.99);
echo $p->describe();
?>`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = phpModule;
if (typeof window !== 'undefined') window.phpModule = phpModule;
