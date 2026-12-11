'use strict';

const dsaModule = {
  id: 'dsa',
  title: 'Data Structures & Algorithms',
  description: 'Understanding data structures and algorithms is the foundation of technical interviews at every level and helps you write faster, more efficient code. This module covers Big O analysis, the core data structures (arrays, objects, maps, sets, stacks, queues, linked lists, trees), the most important sorting algorithms, and the problem-solving patterns that appear in the majority of interview questions.',
  objectives: [
    'Analyze time and space complexity using Big O notation',
    'Choose the right data structure for a given problem based on access, insert, and delete costs',
    'Use arrays, objects, Maps, and Sets to solve common coding problems',
    'Implement and use stacks and queues for order-sensitive problems',
    'Understand and traverse linked lists, binary trees, and graphs',
    'Implement and explain bubble, insertion, merge, and quicksort',
    'Recognize and apply the two-pointer, sliding-window, and frequency-counter patterns',
    'Work through problems systematically: clarify, plan, code, test, optimize',
  ],
  goals: [
    'Calculate the Big O time complexity of a function with nested loops',
    'Solve "find the most frequent element" in O(n) using a frequency counter',
    'Implement a stack using an array and use it to check balanced parentheses',
    'Implement a queue using two stacks',
    'Traverse a binary tree using breadth-first and depth-first search',
    'Sort an array using merge sort and explain its time complexity',
    'Find the maximum sum subarray of length k using the sliding window pattern',
    'Solve the two-sum problem in O(n) using a Map',
  ],
  project: {
    name: 'Interview Prep Toolkit',
    description: 'Build a JavaScript file with working implementations of the core data structures and 10 solved interview problems, one per pattern.',
  },
  lessons: [
    {
      id: 'dsa-1',
      title: 'Lesson 1: Big O Notation',
      content: `Big O notation describes how a function's runtime (or memory use) grows as the input size grows. It is the vocabulary for comparing algorithms — the tool that lets you say "this solution is 100x faster when n is 1 million."

WHY BIG O MATTERS
  A correct solution that is too slow is not a valid solution.
  Interviewers always ask "what is the time complexity of your solution?"
  Big O tells you whether an algorithm is fast enough for the expected input size.

THE RULES
  1. Drop constants: O(2n) = O(n). Constants do not affect growth rate.
  2. Drop non-dominant terms: O(n² + n) = O(n²). The dominant term determines the class.
  3. Different inputs → different variables: O(a + b) if iterating array a then array b.

COMMON COMPLEXITY CLASSES (BEST TO WORST)
  O(1)        — Constant. Object property lookup. Array index access.
  O(log n)    — Logarithmic. Binary search. BST lookup.
  O(n)        — Linear. Single loop over n items.
  O(n log n)  — Linearithmic. Merge sort. Heap sort. Best possible comparison sort.
  O(n²)       — Quadratic. Nested loops. Bubble sort on unsorted data.
  O(2^n)      — Exponential. Recursive Fibonacci without memoization.
  O(n!)       — Factorial. Generating all permutations.

EXAMPLES
  // O(1) — no loop, no recursion
  const getFirst = arr => arr[0];

  // O(n) — one loop
  const sum = arr => arr.reduce((acc, n) => acc + n, 0);

  // O(n²) — nested loop
  const hasDuplicate = arr => {
    for (let i = 0; i < arr.length; i++) {
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] === arr[j]) return true;
      }
    }
    return false;
  };

  // O(n) alternative — Set lookup is O(1)
  const hasDuplicate = arr => new Set(arr).size !== arr.length;

SPACE COMPLEXITY
  Space complexity describes memory usage, not time.
  O(1) space: a few extra variables regardless of input size.
  O(n) space: an extra array or Map proportional to input size.

  Creating a copy of an n-element array → O(n) space.
  Using a counter variable → O(1) space.

INTERVIEW APPROACH
  State the complexity of your first solution before coding.
  Say "this is O(n²) with O(1) space — I can do better with a hash map: O(n) time, O(n) space."
  Interviewers reward knowing the trade-off, not just finding the optimal solution immediately.`,
      quiz: [
        {
          question: 'What is the time complexity of a function with two separate for-loops (not nested), each iterating n times?',
          options: ['O(1)', 'O(n)', 'O(n²)', 'O(2n)'],
          answer: 1,
        },
        {
          question: 'What is the time complexity of looking up a value in a JavaScript object by key?',
          options: ['O(n) — the object must scan all keys', 'O(log n) — objects use a binary search tree internally', 'O(1) — objects are implemented as hash maps', 'O(n log n) — depends on the number of keys'],
          answer: 2,
        },
        {
          question: 'You have a function with a nested loop where both loops iterate n times. What is the time complexity?',
          options: ['O(n)', 'O(2n)', 'O(n²)', 'O(n log n)'],
          answer: 2,
        },
        {
          question: 'The Big O of f(n) = 5n³ + 2n² + 100n + 1000 is:',
          options: ['O(5n³)', 'O(n³ + n²)', 'O(n³)', 'O(n)'],
          answer: 2,
        },
      ],
      exercise: {
        projectStep: 1,
        projectStepLabel: 'Analyze the time complexity of five functions',
        prompt: 'For each function below, state its time complexity (Big O) and explain why. Then rewrite the hasDuplicate and twoSum functions to run in O(n) time.',
        starterCode: `// 1. What is the time complexity?
function countDown(n) {
  while (n > 0) n--;
}

// 2. What is the time complexity?
function getMax(arr) {
  let max = arr[0];
  for (const n of arr) if (n > max) max = n;
  return max;
}

// 3. What is the time complexity?
function hasDuplicate(arr) {
  for (let i = 0; i < arr.length; i++)
    for (let j = i + 1; j < arr.length; j++)
      if (arr[i] === arr[j]) return true;
  return false;
}

// 4. Rewrite hasDuplicate in O(n):
function hasDuplicateFast(arr) {
  // your solution
}

// 5. Two sum: return indices of two numbers that add to target. O(n).
function twoSum(nums, target) {
  // your solution — use a Map
}`,
        solution: `// 1. O(n) — one while loop runs n times
// 2. O(n) — one for-of loop
// 3. O(n²) — nested loops

function hasDuplicateFast(arr) {
  const seen = new Set();
  for (const n of arr) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
}
// O(n) time, O(n) space

function twoSum(nums, target) {
  const map = new Map(); // value → index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
  return [];
}
// O(n) time, O(n) space`,
      },
    },
    {
      id: 'dsa-2',
      title: 'Lesson 2: Arrays and Strings',
      content: `Arrays and strings are the most common input types in interview problems. Knowing their cost model and the standard manipulation patterns is essential.

ARRAY COST MODEL
  Access by index: O(1)        — arr[i] is instant
  Push/pop at end: O(1)        — amortized
  Shift/unshift at start: O(n) — all elements must move
  Splice in middle: O(n)       — all elements after insertion move
  Search (indexOf): O(n)       — must scan all elements
  Sort: O(n log n)

COMMON ARRAY METHODS
  arr.push(x)           — add to end
  arr.pop()             — remove from end
  arr.shift()           — remove from start (slow)
  arr.unshift(x)        — add to start (slow)
  arr.slice(a, b)       — returns a copy from index a to b (exclusive)
  arr.splice(i, n, x)   — remove n items at i, insert x
  arr.indexOf(x)        — first index of x, or -1
  arr.includes(x)       — boolean membership check
  arr.reverse()         — in-place reversal
  arr.flat(depth)       — flatten nested arrays
  arr.flatMap(fn)       — map then flatten one level
  arr.findIndex(fn)     — first index where fn is true

STRINGS ARE IMMUTABLE IN JAVASCRIPT
  You cannot modify a string in place. Every string operation creates a new string.
  Concatenation in a loop is O(n²). Use an array and join at the end:

  // SLOW O(n²):
  let result = '';
  for (const char of chars) result += char;

  // FAST O(n):
  const parts = [];
  for (const char of chars) parts.push(char);
  const result = parts.join('');

SPLITTING AND JOINING
  'hello world'.split(' ')   → ['hello', 'world']
  'abc'.split('')            → ['a', 'b', 'c']
  ['a','b','c'].join('')     → 'abc'
  ['a','b','c'].join('-')    → 'a-b-c'

REVERSING A STRING
  const reverse = s => s.split('').reverse().join('');

CHECKING PALINDROME
  const isPalindrome = s => {
    const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
    return clean === clean.split('').reverse().join('');
  };

ANAGRAM CHECK
  const isAnagram = (a, b) => {
    if (a.length !== b.length) return false;
    const count = {};
    for (const c of a) count[c] = (count[c] || 0) + 1;
    for (const c of b) {
      if (!count[c]) return false;
      count[c]--;
    }
    return true;
  };
  // O(n) time, O(n) space

ROTATING AN ARRAY
  // Rotate arr right by k positions
  const rotate = (arr, k) => {
    k = k % arr.length;
    return [...arr.slice(-k), ...arr.slice(0, -k)];
  };`,
      quiz: [
        {
          question: 'Why is arr.unshift(x) O(n) while arr.push(x) is O(1)?',
          options: [
            'unshift allocates a new array; push modifies the existing one',
            'Adding to the front requires every existing element to shift right by one index — an O(n) operation. Push adds to the end, which requires no shifting.',
            'unshift is O(n) because it must sort the array after inserting',
            'JavaScript arrays are linked lists internally, making front insertion O(n)',
          ],
          answer: 1,
        },
        {
          question: 'What is wrong with building a string by concatenating in a loop: result += char for n characters?',
          options: [
            'The + operator does not work with single characters',
            'JavaScript strings are immutable — each += creates a new string and copies the previous content, making n concatenations O(n²) total; use an array and join() instead',
            'The result variable must be declared with let, not const',
            'String concatenation in a loop always causes a stack overflow',
          ],
          answer: 1,
        },
        {
          question: 'What does "hello world".split(" ") return?',
          options: [
            '["hello", " ", "world"]',
            '["hello", "world"]',
            '"helloworld"',
            '["h","e","l","l","o"," ","w","o","r","l","d"]',
          ],
          answer: 1,
        },
        {
          question: 'What is the time complexity of checking if two strings are anagrams using a frequency counter?',
          options: ['O(n log n) — requires sorting both strings', 'O(n) — count characters in first string, decrement for second, one pass each', 'O(n²) — requires comparing every pair of characters', 'O(1) — hash lookup is constant time'],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 2,
        projectStepLabel: 'Solve three array/string problems',
        prompt: 'Solve: (1) Given an array of integers, return the second-largest unique value; (2) Given a string, return the character that appears most frequently; (3) Given two strings, return true if one is a permutation of the other (anagram check). Analyze the Big O of each solution.',
        starterCode: `// 1. Second largest unique value — O(?) time, O(?) space
function secondLargest(nums) {

}

// 2. Most frequent character — O(?) time, O(?) space
function mostFrequent(str) {

}

// 3. Anagram check — O(?) time, O(?) space
function isAnagram(a, b) {

}

// Tests:
console.log(secondLargest([3, 1, 4, 1, 5, 9, 2, 6])); // 6
console.log(mostFrequent("aabbcccdd"));                  // 'c'
console.log(isAnagram("listen", "silent"));              // true`,
        solution: `function secondLargest(nums) {
  const unique = [...new Set(nums)].sort((a, b) => b - a);
  return unique[1] ?? null;
}
// O(n log n) — sorting dominates

function mostFrequent(str) {
  const freq = {};
  for (const c of str) freq[c] = (freq[c] || 0) + 1;
  return Object.entries(freq).reduce((best, [c, n]) =>
    n > best[1] ? [c, n] : best, ['', 0])[0];
}
// O(n) time, O(k) space (k = unique characters)

function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const count = {};
  for (const c of a) count[c] = (count[c] || 0) + 1;
  for (const c of b) {
    if (!count[c]) return false;
    count[c]--;
  }
  return true;
}
// O(n) time, O(n) space`,
      },
    },
    {
      id: 'dsa-3',
      title: 'Lesson 3: Objects, Maps, and Sets',
      content: `Maps and Sets are the go-to tools for solving frequency, membership, and deduplication problems in O(n) instead of O(n²). Understanding when to reach for each is a core interview skill.

OBJECTS AS HASH MAPS
  The simplest way to count frequencies:
  const freq = {};
  for (const item of arr) freq[item] = (freq[item] || 0) + 1;

  Limitations:
  - Keys are coerced to strings: freq[1] and freq['1'] are the same key.
  - Keys are unordered (iteration order is insertion order for strings, numeric first for numeric keys).
  - Prototype pollution risk: freq['hasOwnProperty'] could shadow a method.

MAPS — BETTER HASH MAPS
  const map = new Map();
  map.set('key', 'value');
  map.get('key');           // 'value'
  map.has('key');           // true
  map.delete('key');
  map.size;                 // number of entries
  map.clear();

  for (const [key, value] of map) { ... }
  [...map.entries()]
  [...map.keys()]
  [...map.values()]

  Advantages over objects:
  - Any type as key (objects, numbers, etc.)
  - Guaranteed insertion-order iteration
  - .size property
  - No prototype pollution

SETS — UNIQUE COLLECTIONS
  const set = new Set([1, 2, 3, 2, 1]); // {1, 2, 3}
  set.add(4);
  set.has(3);       // true
  set.delete(2);
  set.size;         // 3

  Deduplication:
  const unique = [...new Set(arr)];

  Set intersection:
  const intersection = new Set([...a].filter(x => b.has(x)));

  Set union:
  const union = new Set([...a, ...b]);

  Set difference (a minus b):
  const diff = new Set([...a].filter(x => !b.has(x)));

MAP-BASED PATTERNS
  // Two sum (most classic interview problem)
  function twoSum(nums, target) {
    const seen = new Map(); // value → index
    for (let i = 0; i < nums.length; i++) {
      const complement = target - nums[i];
      if (seen.has(complement)) return [seen.get(complement), i];
      seen.set(nums[i], i);
    }
    return [];
  }

  // Group anagrams together
  function groupAnagrams(words) {
    const groups = new Map();
    for (const word of words) {
      const key = word.split('').sort().join('');
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(word);
    }
    return [...groups.values()];
  }

  // LRU-style: count unique visitors per page
  const pageVisits = new Map();
  // map[page] = Set of userIds
  const record = (page, userId) => {
    if (!pageVisits.has(page)) pageVisits.set(page, new Set());
    pageVisits.get(page).add(userId);
  };`,
      quiz: [
        {
          question: 'You need to store key-value pairs where keys are objects (not strings). Which should you use?',
          options: [
            'A plain object — all keys are coerced to strings, so any object becomes "[object Object]"',
            'A Map — Maps accept any type as a key without coercion',
            'A Set — Sets store keys without values, which is more memory-efficient',
            'An Array — use the object\'s index as the key',
          ],
          answer: 1,
        },
        {
          question: 'What is the time complexity of checking if a value exists in a Set?',
          options: ['O(n) — the Set must scan all entries', 'O(log n) — Sets use a balanced binary tree', 'O(1) — Sets use a hash table', 'O(n log n) — Sets keep entries sorted'],
          answer: 2,
        },
        {
          question: 'You have arrays a and b and want all elements that appear in both. Which Set operation gives you the intersection?',
          options: [
            'new Set([...a, ...b])',
            'new Set([...a].filter(x => b.has(x))) — but b must be a Set for O(n) lookup',
            'new Set([...a].concat([...b]))',
            'Set.intersect(a, b)',
          ],
          answer: 1,
        },
        {
          question: 'Why does new Set(arr).size !== arr.length tell you there is a duplicate in arr?',
          options: [
            'Sets are always larger than arrays because they store metadata',
            'Sets deduplicate values — if the Set has fewer elements than the array, at least one value appeared more than once',
            'Sets store values as bytes; arrays store them as strings — the size difference reflects encoding',
            'arr.length includes undefined elements that Set filters out',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 3,
        projectStepLabel: 'Solve three Map/Set problems',
        prompt: 'Solve: (1) Given an array of integers, find all pairs that sum to a target value (return all unique pairs); (2) Given a list of words, group them by their sorted-character key (anagram groups); (3) Given a string, find the first non-repeating character. Analyze the Big O of each solution.',
        starterCode: `// 1. Find all pairs that sum to target — O(?) time
function findPairs(nums, target) {
  // return array of [a, b] pairs where a + b === target
  // avoid duplicate pairs: [1,3] and [3,1] count as one
}

// 2. Group anagrams — O(?)
function groupAnagrams(words) {

}

// 3. First non-repeating character — O(?)
function firstUnique(str) {

}

console.log(findPairs([1,2,3,4,5,6], 7));     // [[1,6],[2,5],[3,4]]
console.log(groupAnagrams(['eat','tea','tan','ate','nat','bat']));
console.log(firstUnique('aabccd'));             // 'b'`,
        solution: `function findPairs(nums, target) {
  const seen = new Set();
  const pairs = new Set();
  for (const n of nums) {
    const complement = target - n;
    if (seen.has(complement)) {
      const pair = [Math.min(n, complement), Math.max(n, complement)].join(',');
      pairs.add(pair);
    }
    seen.add(n);
  }
  return [...pairs].map(p => p.split(',').map(Number));
}

function groupAnagrams(words) {
  const map = new Map();
  for (const word of words) {
    const key = [...word].sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(word);
  }
  return [...map.values()];
}

function firstUnique(str) {
  const freq = new Map();
  for (const c of str) freq.set(c, (freq.get(c) || 0) + 1);
  for (const c of str) if (freq.get(c) === 1) return c;
  return null;
}`,
      },
    },
    {
      id: 'dsa-4',
      title: 'Lesson 4: Stacks and Queues',
      content: `Stacks and queues are abstract data types that enforce a specific order of access. They appear constantly in real code (call stacks, undo history, BFS/DFS, event queues) and in interviews.

STACK — LAST IN, FIRST OUT (LIFO)
  Think: a stack of plates. You add and remove from the top.
  Operations: push (add to top), pop (remove from top), peek (view top), isEmpty.

  // JavaScript array as a stack:
  const stack = [];
  stack.push(1);       // [1]
  stack.push(2);       // [1, 2]
  stack.push(3);       // [1, 2, 3]
  stack.pop();         // returns 3, stack = [1, 2]
  stack[stack.length - 1]; // peek at top: 2

  Real uses: undo/redo, call stack (recursion), browser history, balanced parentheses.

QUEUE — FIRST IN, FIRST OUT (FIFO)
  Think: a queue of people. First in, first out.
  Operations: enqueue (add to back), dequeue (remove from front), peek, isEmpty.

  // JavaScript array as a queue (naive — shift is O(n)):
  const queue = [];
  queue.push('a');   // enqueue
  queue.shift();     // dequeue (O(n) — not ideal for large queues)

  // O(1) queue with two stacks:
  class Queue {
    constructor() { this.inbox = []; this.outbox = []; }
    enqueue(val) { this.inbox.push(val); }
    dequeue() {
      if (!this.outbox.length) {
        while (this.inbox.length) this.outbox.push(this.inbox.pop());
      }
      return this.outbox.pop();
    }
    get size() { return this.inbox.length + this.outbox.length; }
  }

  Real uses: BFS (breadth-first search), job queues, rate limiting, keyboard input buffers.

BALANCED PARENTHESES (CLASSIC STACK PROBLEM)
  function isBalanced(s) {
    const stack = [];
    const pairs = { ')': '(', ']': '[', '}': '{' };
    for (const c of s) {
      if ('([{'.includes(c)) {
        stack.push(c);
      } else if (c in pairs) {
        if (stack.pop() !== pairs[c]) return false;
      }
    }
    return stack.length === 0;
  }
  // isBalanced('({[]})') → true
  // isBalanced('({[})') → false

MONOTONIC STACK (NEXT GREATER ELEMENT)
  function nextGreater(arr) {
    const result = new Array(arr.length).fill(-1);
    const stack = []; // stores indices
    for (let i = 0; i < arr.length; i++) {
      while (stack.length && arr[i] > arr[stack[stack.length - 1]]) {
        result[stack.pop()] = arr[i];
      }
      stack.push(i);
    }
    return result;
  }
  // nextGreater([2, 1, 2, 4, 3]) → [4, 2, 4, -1, -1]

BROWSER HISTORY (STACK-BASED)
  class BrowserHistory {
    constructor(homepage) { this.back = [homepage]; this.forward = []; }
    visit(url)   { this.back.push(url); this.forward = []; }
    goBack()     { if (this.back.length > 1) this.forward.push(this.back.pop()); }
    goForward()  { if (this.forward.length) this.back.push(this.forward.pop()); }
    current()    { return this.back[this.back.length - 1]; }
  }`,
      quiz: [
        {
          question: 'You are implementing undo/redo functionality. Which data structure(s) should you use?',
          options: [
            'A single queue — undo pops from the front, redo pushes to the front',
            'Two stacks — one for the undo history (each action pushed on action, popped on undo), one for redo history (each undone action pushed, popped on redo)',
            'An array with a cursor — the cursor moves back for undo and forward for redo',
            'A linked list — undo traverses backward, redo traverses forward',
          ],
          answer: 1,
        },
        {
          question: 'Why is using arr.shift() for a queue\'s dequeue operation not ideal for high-throughput queues?',
          options: [
            'shift() throws an error if the array is empty',
            'shift() removes the first element and shifts every remaining element left by one index — O(n) per dequeue, making n dequeue operations O(n²) total',
            'shift() does not return the removed element in older JavaScript versions',
            'shift() is O(n log n) because it re-sorts the array after removal',
          ],
          answer: 1,
        },
        {
          question: 'What is the time complexity of the two-stack queue\'s dequeue operation (amortized)?',
          options: [
            'O(n) per call — transferring from inbox to outbox is always O(n)',
            'O(1) amortized — each element is pushed and popped at most twice total (once from inbox, once from outbox), so the total work over n dequeues is O(n)',
            'O(log n) — the two-stack structure halves the traversal',
            'O(n²) — the second stack must be rebuilt on every dequeue',
          ],
          answer: 1,
        },
        {
          question: 'The balanced parentheses algorithm processes "({[})" and returns false. At which character does it fail?',
          options: [
            'At \'{\' — opening braces are not supported',
            'At \'}\' — when } is encountered, stack.pop() returns \'[\' (the last pushed), which does not match the expected \'{\' for }',
            'At \')\' — the algorithm always fails on closing parentheses',
            'At the end — the stack is not empty when the string is exhausted',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 4,
        projectStepLabel: 'Implement stack and queue problems',
        prompt: 'Implement: (1) isBalanced(str) — check if all brackets are balanced; (2) The two-stack Queue class with enqueue, dequeue, and size; (3) reverseWords(str) — reverse the order of words in a sentence using a stack (e.g. "hello world" → "world hello"). Write tests for each.',
        starterCode: `// 1. isBalanced
function isBalanced(s) {
  // handle (, ), [, ], {, }
}

// 2. Queue using two stacks
class Queue {
  constructor() {
    this.inbox = [];
    this.outbox = [];
  }
  enqueue(val) { }
  dequeue() { }
  get size() { }
}

// 3. reverseWords using a stack
function reverseWords(str) {
  // split into words, push to stack, pop to build result
}

// Tests:
console.log(isBalanced('({[]})'));     // true
console.log(isBalanced('([)]'));       // false
const q = new Queue();
q.enqueue(1); q.enqueue(2); q.enqueue(3);
console.log(q.dequeue()); // 1
console.log(q.dequeue()); // 2
console.log(reverseWords('hello world foo')); // 'foo world hello'`,
        solution: `function isBalanced(s) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const c of s) {
    if ('([{'.includes(c)) stack.push(c);
    else if (c in pairs) {
      if (stack.pop() !== pairs[c]) return false;
    }
  }
  return stack.length === 0;
}

class Queue {
  constructor() { this.inbox = []; this.outbox = []; }
  enqueue(val) { this.inbox.push(val); }
  dequeue() {
    if (!this.outbox.length) {
      while (this.inbox.length) this.outbox.push(this.inbox.pop());
    }
    return this.outbox.pop();
  }
  get size() { return this.inbox.length + this.outbox.length; }
}

function reverseWords(str) {
  const stack = str.split(' ');
  const result = [];
  while (stack.length) result.push(stack.pop());
  return result.join(' ');
}`,
      },
    },
    {
      id: 'dsa-5',
      title: 'Lesson 5: Linked Lists and Trees',
      content: `Linked lists and binary trees are foundational data structures for interview problems. Even if you rarely implement them in production JavaScript, understanding them is essential for coding interviews and for understanding how more complex structures work.

LINKED LIST
  A linked list is a chain of nodes. Each node stores a value and a pointer to the next node.

  class ListNode {
    constructor(val = 0, next = null) {
      this.val = val;
      this.next = next;
    }
  }

  // Build a list: 1 → 2 → 3 → null
  const head = new ListNode(1, new ListNode(2, new ListNode(3)));

  // Traverse:
  let curr = head;
  while (curr) {
    console.log(curr.val);
    curr = curr.next;
  }

LINKED LIST PATTERNS
  // Reverse a linked list (iterative) — O(n)
  function reverse(head) {
    let prev = null, curr = head;
    while (curr) {
      const next = curr.next;
      curr.next = prev;
      prev = curr;
      curr = next;
    }
    return prev;
  }

  // Detect a cycle (Floyd's tortoise and hare) — O(n), O(1) space
  function hasCycle(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
      if (slow === fast) return true;
    }
    return false;
  }

BINARY TREE
  class TreeNode {
    constructor(val = 0, left = null, right = null) {
      this.val = val;
      this.left = left;
      this.right = right;
    }
  }

  //       4
  //      / \\
  //     2   6
  //    / \\ / \\
  //   1  3 5  7

TREE TRAVERSALS
  // Depth-first: in-order (left, root, right) — O(n)
  function inOrder(node, result = []) {
    if (!node) return result;
    inOrder(node.left, result);
    result.push(node.val);
    inOrder(node.right, result);
    return result;
  }
  // For a BST, in-order traversal gives sorted values.

  // Breadth-first (level-order) using a queue — O(n)
  function levelOrder(root) {
    if (!root) return [];
    const result = [], queue = [root];
    while (queue.length) {
      const level = [];
      const size = queue.length;
      for (let i = 0; i < size; i++) {
        const node = queue.shift();
        level.push(node.val);
        if (node.left)  queue.push(node.left);
        if (node.right) queue.push(node.right);
      }
      result.push(level);
    }
    return result;
  }

BINARY SEARCH TREE (BST)
  A BST maintains the invariant: left < node < right.
  Search, insert, delete: O(log n) average, O(n) worst case (degenerate tree).

  function bstSearch(node, target) {
    if (!node) return false;
    if (node.val === target) return true;
    return target < node.val
      ? bstSearch(node.left, target)
      : bstSearch(node.right, target);
  }`,
      quiz: [
        {
          question: 'You traverse a linked list to find its length. What is the time complexity?',
          options: ['O(1) — length is stored in a property', 'O(log n) — linked lists use a balanced structure', 'O(n) — you must visit every node', 'O(n²) — each step requires a full scan'],
          answer: 2,
        },
        {
          question: 'What does Floyd\'s cycle detection algorithm (tortoise and hare) use to detect a loop without extra memory?',
          options: [
            'It marks visited nodes by setting their val to null',
            'It uses two pointers moving at different speeds — if there is a cycle, the fast pointer will eventually lap the slow pointer and they will meet',
            'It compares every node against a hash of previous nodes',
            'It reverses the list and checks if the head is the same node',
          ],
          answer: 1,
        },
        {
          question: 'What traversal order gives you sorted values when applied to a valid binary search tree?',
          options: ['Pre-order (root, left, right)', 'In-order (left, root, right)', 'Post-order (left, right, root)', 'Level-order (breadth-first)'],
          answer: 1,
        },
        {
          question: 'What data structure does breadth-first tree traversal use to track nodes to process?',
          options: ['A stack — to process deepest nodes first', 'A queue — to process nodes level by level, in insertion order', 'A set — to avoid visiting the same node twice', 'A linked list — to maintain the order of tree edges'],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 5,
        projectStepLabel: 'Implement linked list and tree operations',
        prompt: 'Implement: (1) function reverse(head) — reverse a singly linked list; (2) function hasCycle(head) — detect a cycle using Floyd\'s algorithm; (3) function maxDepth(root) — return the maximum depth of a binary tree (use recursion). Write tests using the ListNode and TreeNode classes.',
        starterCode: `class ListNode {
  constructor(val = 0, next = null) { this.val = val; this.next = next; }
}

class TreeNode {
  constructor(val = 0, left = null, right = null) {
    this.val = val; this.left = left; this.right = right;
  }
}

// 1. Reverse linked list — O(n) time, O(1) space
function reverse(head) {

}

// 2. Detect cycle — O(n) time, O(1) space
function hasCycle(head) {

}

// 3. Maximum depth of binary tree — O(n) time
function maxDepth(root) {

}

// Tests:
const list = new ListNode(1, new ListNode(2, new ListNode(3)));
const rev  = reverse(list);
// print: 3 → 2 → 1

const tree = new TreeNode(1, new TreeNode(2, new TreeNode(4), new TreeNode(5)), new TreeNode(3));
console.log(maxDepth(tree)); // 3`,
        solution: `function reverse(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}

function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
      },
    },
    {
      id: 'dsa-6',
      title: 'Lesson 6: Sorting Algorithms',
      content: `JavaScript's built-in sort uses an optimized comparison sort (Timsort) and is O(n log n). But understanding how sorting algorithms work — and why some are faster than others — is a standard interview topic.

BUBBLE SORT — O(n²)
  Repeatedly swap adjacent elements that are out of order.
  Easiest to understand, rarely used in practice.

  function bubbleSort(arr) {
    const n = arr.length;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        }
      }
    }
    return arr;
  }

INSERTION SORT — O(n²) worst, O(n) best (already sorted)
  Build the sorted portion one element at a time.
  Efficient for small arrays and nearly-sorted data.

  function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i];
      let j = i - 1;
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        j--;
      }
      arr[j + 1] = key;
    }
    return arr;
  }

MERGE SORT — O(n log n), O(n) space (STABLE)
  Divide the array in half recursively until each piece has one element.
  Merge the pieces back together in sorted order.
  Stable: equal elements maintain their original relative order.

  function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const mid = Math.floor(arr.length / 2);
    const left  = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    return merge(left, right);
  }

  function merge(a, b) {
    const result = [];
    let i = 0, j = 0;
    while (i < a.length && j < b.length) {
      result.push(a[i] <= b[j] ? a[i++] : b[j++]);
    }
    return result.concat(a.slice(i)).concat(b.slice(j));
  }

QUICKSORT — O(n log n) average, O(n²) worst, O(log n) space
  Choose a pivot. Partition: smaller elements left, larger right. Recurse.
  Faster than merge sort in practice (better cache performance).

  function quickSort(arr, lo = 0, hi = arr.length - 1) {
    if (lo < hi) {
      const p = partition(arr, lo, hi);
      quickSort(arr, lo, p - 1);
      quickSort(arr, p + 1, hi);
    }
    return arr;
  }

  function partition(arr, lo, hi) {
    const pivot = arr[hi];
    let i = lo - 1;
    for (let j = lo; j < hi; j++) {
      if (arr[j] <= pivot) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; }
    }
    [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]];
    return i + 1;
  }

WHICH SORT TO USE?
  Built-in Array.sort()    — 99% of real-world cases; Timsort (O(n log n))
  Merge sort               — when stability matters or sorting linked lists
  Quicksort                — in-place, cache-friendly; faster in practice
  Insertion sort           — < 10 elements or nearly-sorted arrays

SORTING CUSTOM OBJECTS
  const users = [{ name: 'Bob', age: 25 }, { name: 'Alice', age: 30 }];
  users.sort((a, b) => a.name.localeCompare(b.name));  // by name
  users.sort((a, b) => a.age - b.age);                 // by age ascending`,
      quiz: [
        {
          question: 'What is the time complexity of merge sort in all cases (best, average, worst)?',
          options: ['O(n) best, O(n log n) average, O(n²) worst', 'O(n log n) in all cases — the divide-and-merge structure guarantees this', 'O(log n) best, O(n log n) average, O(n²) worst', 'O(n²) in all cases — it must compare every pair'],
          answer: 1,
        },
        {
          question: 'What makes merge sort "stable" and why does it matter?',
          options: [
            'Stable means it always produces the same output for a given input — not all sort algorithms guarantee this',
            'Stable means equal elements maintain their original relative order — important when sorting by one key where the existing order by another key should be preserved',
            'Stable refers to constant memory usage — merge sort uses O(1) extra space',
            'Stable means the algorithm does not modify the original array',
          ],
          answer: 1,
        },
        {
          question: 'Quicksort\'s worst case is O(n²). When does this occur?',
          options: [
            'When the array contains duplicate elements',
            'When the pivot is always the minimum or maximum element — this happens on already-sorted arrays with a naive "last element as pivot" strategy',
            'When the array has an odd number of elements',
            'When the recursion depth exceeds the call stack size',
          ],
          answer: 1,
        },
        {
          question: 'You need to sort an array of 1 million user objects by signup date. What is the best tool in JavaScript?',
          options: [
            'Implement quicksort manually for maximum performance',
            'Use Array.sort() with a comparator (a, b) => a.signupDate - b.signupDate — it uses Timsort, which is O(n log n) and highly optimized',
            'Use merge sort for stability, since user objects might have duplicate dates',
            'Convert to a linked list first, then sort — linked list sort avoids O(n) space for merge',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 6,
        projectStepLabel: 'Implement merge sort and use Array.sort',
        prompt: 'Implement mergeSort(arr) and verify it handles edge cases (empty array, single element, duplicates, negative numbers). Then use Array.sort to: (1) sort an array of objects by a "priority" field (ascending), then by "createdAt" (descending) as a tiebreaker; (2) sort an array of version strings like "1.2.10" correctly (not lexicographically, which would put "1.2.9" after "1.2.10").',
        starterCode: `// 1. Implement merge sort
function mergeSort(arr) {

}

function merge(a, b) {

}

// 2. Sort tasks by priority asc, then createdAt desc
const tasks = [
  { id: 1, priority: 2, createdAt: new Date('2026-01-01') },
  { id: 2, priority: 1, createdAt: new Date('2026-01-02') },
  { id: 3, priority: 2, createdAt: new Date('2026-01-03') },
];
// tasks.sort(...)

// 3. Sort semantic version strings correctly
const versions = ['1.2.10', '1.2.9', '2.0.0', '1.10.0', '1.2.1'];
// versions.sort(...)`,
        solution: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));
}

function merge(a, b) {
  const result = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length)
    result.push(a[i] <= b[j] ? a[i++] : b[j++]);
  return result.concat(a.slice(i)).concat(b.slice(j));
}

tasks.sort((a, b) => {
  if (a.priority !== b.priority) return a.priority - b.priority;
  return b.createdAt - a.createdAt;
});

versions.sort((a, b) => {
  const [aMaj, aMin, aPat] = a.split('.').map(Number);
  const [bMaj, bMin, bPat] = b.split('.').map(Number);
  return aMaj - bMaj || aMin - bMin || aPat - bPat;
});`,
      },
    },
    {
      id: 'dsa-7',
      title: 'Lesson 7: Problem-Solving Patterns',
      content: `Most interview problems reduce to a small set of recognizable patterns. Learning these patterns lets you categorize problems quickly and reach an O(n) solution instead of an O(n²) brute-force attempt.

FREQUENCY COUNTER
  Use an object or Map to count occurrences and avoid nested loops.
  When to use: "find duplicates", "check anagram", "count elements".

  // Does arr1² (squared values) match arr2?
  function sameSquared(arr1, arr2) {
    if (arr1.length !== arr2.length) return false;
    const freq = {};
    for (const n of arr2) freq[n] = (freq[n] || 0) + 1;
    for (const n of arr1) {
      const sq = n * n;
      if (!freq[sq]) return false;
      freq[sq]--;
    }
    return true;
  }
  // O(n) instead of O(n²)

TWO POINTERS
  Use two indices that move toward each other (or in the same direction).
  When to use: "find pair in sorted array", "palindrome check", "remove duplicates".

  // Find if any two numbers in a SORTED array sum to target
  function twoSumSorted(arr, target) {
    let lo = 0, hi = arr.length - 1;
    while (lo < hi) {
      const sum = arr[lo] + arr[hi];
      if (sum === target) return [lo, hi];
      if (sum < target) lo++;
      else hi--;
    }
    return [];
  }
  // O(n) instead of O(n²)

SLIDING WINDOW
  Maintain a window of size k (or variable) as you slide through the array.
  When to use: "maximum/minimum in window", "longest substring without repeating chars", "find subarray with sum k".

  // Maximum sum of subarray of length k
  function maxSumSubarray(arr, k) {
    let windowSum = arr.slice(0, k).reduce((a, b) => a + b, 0);
    let maxSum = windowSum;
    for (let i = k; i < arr.length; i++) {
      windowSum += arr[i] - arr[i - k];  // slide: add new, remove old
      maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum;
  }
  // O(n) instead of O(n²)

  // Longest substring without repeating characters (variable window)
  function lengthOfLongestSubstring(s) {
    const seen = new Set();
    let lo = 0, max = 0;
    for (let hi = 0; hi < s.length; hi++) {
      while (seen.has(s[hi])) { seen.delete(s[lo++]); }
      seen.add(s[hi]);
      max = Math.max(max, hi - lo + 1);
    }
    return max;
  }

FAST AND SLOW POINTERS
  One pointer moves 1 step, another 2 steps per iteration.
  When to use: detect cycles, find the middle of a linked list.

  // Find middle of linked list
  function findMiddle(head) {
    let slow = head, fast = head;
    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
    }
    return slow;
  }

BINARY SEARCH (ON ANSWER)
  Use binary search not just on sorted arrays but to search a range of possible answers.
  When to use: "find the minimum k such that some condition is met".

  // Classic binary search
  function binarySearch(arr, target) {
    let lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (arr[mid] === target) return mid;
      arr[mid] < target ? (lo = mid + 1) : (hi = mid - 1);
    }
    return -1;
  }`,
      quiz: [
        {
          question: 'You need to find the maximum sum of any contiguous subarray of length k. Which pattern solves this in O(n)?',
          options: [
            'Frequency counter — count how often each sum appears',
            'Sliding window — maintain a running sum, slide by adding one element and removing one per step',
            'Two pointers — start both pointers k apart and move in parallel',
            'Divide and conquer — split the array in half and find the maximum in each half',
          ],
          answer: 1,
        },
        {
          question: 'The two-pointer pattern for finding a pair that sums to a target requires the array to be:',
          options: [
            'Unsorted — two pointers require a full scan from both ends',
            'Sorted — two pointers converge based on whether the current sum is too large or too small',
            'Free of duplicates — duplicates prevent the pointers from converging',
            'At least 10 elements — two pointers do not help on small arrays',
          ],
          answer: 1,
        },
        {
          question: 'How does the sliding window technique reduce O(n²) to O(n) in the maximum subarray sum problem?',
          options: [
            'It uses a cache to avoid recomputing sums from scratch',
            'Instead of computing the sum of a new window from scratch each step (O(k) per step), it adjusts the existing sum by adding one element and removing one — O(1) per step',
            'It sorts the array first, reducing the number of windows to check',
            'It runs two passes simultaneously to halve the number of iterations',
          ],
          answer: 1,
        },
        {
          question: 'What determines whether to use a frequency counter vs a two-pointer approach?',
          options: [
            'Array size: frequency counters for large arrays; two pointers for small arrays',
            'Frequency counters suit unordered data with count-based problems; two pointers suit sorted arrays where you need pairs or boundaries — the problem structure determines the pattern',
            'Frequency counters use O(n) space; two pointers use O(1) — always prefer two pointers',
            'Two pointers require exactly two inputs; frequency counters work with any number',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 7,
        projectStepLabel: 'Apply three patterns to real problems',
        prompt: 'Solve: (1) Using the sliding window pattern, find the minimum length contiguous subarray whose sum is >= target. Return 0 if none exists; (2) Using two pointers, write a function that takes a sorted array with duplicates and returns the array with duplicates removed in-place (modify the array, return the new length); (3) Using a frequency counter, determine if a string is a permutation of a palindrome ("aab" → true because "aba" is a palindrome; "abc" → false).',
        starterCode: `// 1. Minimum size subarray sum >= target — O(n) sliding window
function minSubarrayLen(nums, target) {

}

// 2. Remove duplicates from sorted array in-place — O(n) two pointers
// Return the length of the deduplicated portion
function removeDuplicates(nums) {
  // Use a slow pointer for the write position
}

// 3. Can form a palindrome — O(n) frequency counter
// A string can be rearranged into a palindrome if at most one character has an odd frequency
function canFormPalindrome(str) {

}

console.log(minSubarrayLen([2,3,1,2,4,3], 7));  // 2  (subarray [4,3])
const arr = [1,1,2,3,3,4];
console.log(removeDuplicates(arr)); // 4; arr = [1,2,3,4,...]
console.log(canFormPalindrome('aab'));   // true
console.log(canFormPalindrome('abc'));   // false`,
        solution: `function minSubarrayLen(nums, target) {
  let min = Infinity, sum = 0, lo = 0;
  for (let hi = 0; hi < nums.length; hi++) {
    sum += nums[hi];
    while (sum >= target) {
      min = Math.min(min, hi - lo + 1);
      sum -= nums[lo++];
    }
  }
  return min === Infinity ? 0 : min;
}

function removeDuplicates(nums) {
  if (!nums.length) return 0;
  let slow = 0;
  for (let fast = 1; fast < nums.length; fast++) {
    if (nums[fast] !== nums[slow]) nums[++slow] = nums[fast];
  }
  return slow + 1;
}

function canFormPalindrome(str) {
  const freq = {};
  for (const c of str) freq[c] = (freq[c] || 0) + 1;
  const odds = Object.values(freq).filter(n => n % 2 !== 0).length;
  return odds <= 1;
}`,
      },
    },
    {
      id: 'dsa-8',
      title: 'Lesson 8: Interview Approach and Dynamic Programming',
      content: `Knowing the data structures and patterns is necessary but not sufficient. Interviewers evaluate how you think, communicate, and handle unknowns as much as whether you get the right answer.

THE INTERVIEW PROCESS — 5 STEPS
  1. CLARIFY
     Ask questions before writing any code.
     "What is the expected size of the input?"
     "Can the array contain negative numbers?"
     "What should I return if the input is empty?"
     "Is the array sorted? Can I modify it?"

  2. PLAN
     State your approach aloud before coding.
     "I'll use a frequency counter. First I'll count frequencies in a Map, then I'll iterate again to find the first character with count 1."
     State the Big O: "This will be O(n) time and O(n) space."

  3. CODE
     Write clean code. Name variables clearly.
     Avoid "clever" one-liners if they hurt readability.
     Talk through each step as you write it.

  4. TEST
     Trace through your solution with the given example.
     Then test edge cases: empty input, single element, all duplicates, negative numbers.

  5. OPTIMIZE
     "My solution is O(n²). I can improve it to O(n) by using a Map instead of indexOf."
     State the trade-off (time vs space) explicitly.

DYNAMIC PROGRAMMING
  DP solves problems by breaking them into subproblems and caching results (memoization or tabulation).
  When to use: "count the number of ways", "find the minimum/maximum cost", "is it possible to reach X?"

  // Fibonacci — naive recursion: O(2^n)
  const fib = n => n <= 1 ? n : fib(n-1) + fib(n-2);

  // Memoization (top-down DP): O(n)
  const memo = {};
  const fib = n => {
    if (n <= 1) return n;
    if (n in memo) return memo[n];
    return memo[n] = fib(n-1) + fib(n-2);
  };

  // Tabulation (bottom-up DP): O(n) time, O(1) space
  const fib = n => {
    if (n <= 1) return n;
    let prev = 0, curr = 1;
    for (let i = 2; i <= n; i++) [prev, curr] = [curr, prev + curr];
    return curr;
  };

COIN CHANGE — CLASSIC DP PROBLEM
  // Fewest coins to make amount. Each coin denomination can be used unlimited times.
  function coinChange(coins, amount) {
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;
    for (let i = 1; i <= amount; i++) {
      for (const coin of coins) {
        if (coin <= i) dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
    return dp[amount] === Infinity ? -1 : dp[amount];
  }
  // coinChange([1, 5, 10, 25], 36) → 3 (25 + 10 + 1)

GREEDY VS DYNAMIC PROGRAMMING
  Greedy: always pick the locally optimal choice.
    Works when the global optimum can be built from local optima (e.g., coin change with standard denominations).
  DP: explore all possibilities, cache results.
    Required when greedy fails (e.g., coin change with arbitrary denominations).

RECOGNIZING DP PROBLEMS
  "Find the minimum/maximum number of steps/coins/operations."
  "Count the number of ways to do X."
  "Can you reach this state?" (yes/no)
  Optimal substructure: the optimal solution to the whole problem uses optimal solutions to its subproblems.`,
      quiz: [
        {
          question: 'During a coding interview, you have a working O(n²) solution. The interviewer asks "can you do better?" What is the right next step?',
          options: [
            'Immediately start rewriting the solution from scratch',
            'Identify what causes the O(n²) complexity (usually a nested loop or repeated search), then ask which pattern eliminates it — a hash map for membership testing, or sliding window for subarray problems',
            'Ask the interviewer for a hint since you need more information',
            'Explain that O(n²) is acceptable if the input is small',
          ],
          answer: 1,
        },
        {
          question: 'What is memoization?',
          options: [
            'Memorizing algorithm implementations before an interview',
            'Caching the results of function calls so if the same arguments are passed again, the cached result is returned immediately instead of recomputing',
            'Using a memo (notes) array to track visited nodes in a graph',
            'A technique for reducing space complexity by storing only necessary intermediate values',
          ],
          answer: 1,
        },
        {
          question: 'The naive recursive Fibonacci has O(2^n) time complexity. Why?',
          options: [
            'Each call doubles the array size',
            'fib(n) calls fib(n-1) and fib(n-2), and each of those calls branches again — the call tree has ~2^n nodes since the same subproblems (fib(2), fib(3), etc.) are recomputed many times',
            'Each Fibonacci number requires comparing two sorted lists',
            'The recursion causes quadratic stack growth',
          ],
          answer: 1,
        },
        {
          question: 'Coin change with standard denominations [1, 5, 10, 25] can be solved greedily (always pick the largest). Why does greedy fail with arbitrary denominations like [1, 3, 4]?',
          options: [
            'Greedy requires denominations to be prime numbers',
            'Greedy picks 4 then 1+1 for amount=6 (3 coins); but 3+3 uses only 2 coins — the locally optimal choice (4) leads to a suboptimal global result',
            'Arbitrary denominations are not integers, breaking the greedy assumption',
            'Greedy only works when all denominations are powers of 2',
          ],
          answer: 1,
        },
      ],
      exercise: {
        projectStep: 8,
        projectStepLabel: 'Solve a DP problem and practice the interview approach',
        prompt: 'Solve the climbing stairs problem: you can climb 1 or 2 steps at a time. How many distinct ways can you climb n stairs? (n=1→1, n=2→2, n=3→3, n=4→5) Write the solution three ways: (1) naive recursion; (2) memoization; (3) O(1) space tabulation. Explain the Big O of each. Then, as if in an interview, write out the 5 clarifying questions you would ask before coding it.',
        starterCode: `// Climbing stairs — n stairs, can take 1 or 2 steps

// 1. Naive recursion — what is the time complexity?
function climbNaive(n) {

}

// 2. With memoization — what is the time complexity?
function climbMemo(n, memo = {}) {

}

// 3. Bottom-up tabulation, O(n) space
// Then optimize to O(1) space
function climbDP(n) {

}

// 5 clarifying questions you would ask in an interview:
// 1.
// 2.
// 3.
// 4.
// 5.`,
        solution: `// 1. Naive recursion — O(2^n) time
function climbNaive(n) {
  if (n <= 1) return 1;
  return climbNaive(n - 1) + climbNaive(n - 2);
}

// 2. Memoization — O(n) time, O(n) space
function climbMemo(n, memo = {}) {
  if (n <= 1) return 1;
  if (n in memo) return memo[n];
  return memo[n] = climbMemo(n - 1, memo) + climbMemo(n - 2, memo);
}

// 3. Bottom-up, O(1) space (Fibonacci-style)
function climbDP(n) {
  if (n <= 1) return 1;
  let prev = 1, curr = 1;
  for (let i = 2; i <= n; i++) [prev, curr] = [curr, prev + curr];
  return curr;
}

// Clarifying questions:
// 1. Is n always a positive integer? Can it be 0?
// 2. Is there an upper bound on n? (affects whether O(n) space is acceptable)
// 3. Are there only 1 and 2 step options, or could it be generalized?
// 4. Should I return the count or an enumeration of all paths?
// 5. Is there a time or space constraint I should optimize for?`,
      },
    },
  ],
};

window.dsaModule = dsaModule;
