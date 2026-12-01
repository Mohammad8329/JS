# 🗂️ JavaScript & Data Structures Journey Tracker

A structured repository tracking hands-on JavaScript programming, Data Structures & Algorithms (DSA), daily coding logs, modular practice, contest problem solving, and comprehensive revision sheets.

---

## 📌 Repository Architecture

```text
JS/
├── readme.md                           # Master Documentation & Learning Index (This file)
├── module1/                            # Module 1: Fundamentals, Core Data Structures & DSA
│   ├── ifelse/                         # Conditional branching & leap year logic
│   ├── ternaryoperator/                # Ternary operators & shorthand conditionals
│   ├── switchcase/                     # Switch-case control flow & patterns
│   ├── unary operator/                 # Increment/decrement & prefix vs postfix
│   ├── Basics/                         # Variables (var/let/const) & primitives
│   ├── loop/                           # for, while, do-while iteration
│   ├── logicaloperator/                # &&, ||, !, short-circuit evaluation
│   ├── arithmeticoperator/             # Mathematical ops & digit manipulation
│   ├── sequenceofexecution/            # GEC, Call Stack, Hoisting & Execution Order
│   ├── Function/                       # Declarations, expressions & arrow functions
│   ├── array/                          # Array methods, indexing, slices & deep copies
│   ├── string/                         # String immutability, methods & algorithms
│   ├── objects/                        # Object literals, methods, destructuring & arrays of objects
│   ├── search/                         # Linear search, min/max & frequency analysis
│   ├── sorting/                        # Built-in comparator, Bubble, Selection & Insertion sort
│   └── revision/                       # Mock interview questions & comprehensive revision
├── module2/                            # Module 2: Advanced Iteration, Nested Data & Matrices
│   ├── nested loops/                   # Subarrays, order aggregation, pairs & pattern printing
│   ├── nestarrayString/                # 2D arrays, matrix diagonals, transposes & column operations
│   ├── binary search/                  # Divide & conquer search, bounds, frequencies & matrices
│   ├── sets/                           # Unique collections, SameValueZero, deduplication & Set ops
│   ├── map/                            # Keyed collections, Map vs Object, frequency counting & caching
│   └── sorting/                        # Bubble sort, Selection sort, Insertion sort & object comparators
├── module3/                            # Module 3: Tooling, Version Control & Ecosystem
│   └── gitAndgithub/                   # Git fundamentals, branching, merging, undoing & GitHub PRs
├── contest/                            # Contests & Timed Problem Solving
│   └── <DD-MM-YYYY>/                   # Contest date folder & solutions
└── quicknotes/                         # High-yield Revision & Quick Reference Sheets
```

---

## 📚 Module 1: Core JavaScript & Data Structures

| # | Topic | Dates | Core Concepts & Practices | Study Notes | Daily Work / Code Files | Status |
|:---:|---|---|---|:---:|:---:|:---:|
| **01** | **If-Else** | `04-09-2026` | Conditional branching, character comparisons, ASCII values, leap year validation | [`notes.md`](./module1/ifelse/04-09-2026/notes.md) | [`04-09-2026`](./module1/ifelse/04-09-2026/) | ✅ Completed |
| **02** | **Ternary Operator** | `07-09-2026` | Ternary syntax `condition ? expr1 : expr2`, shorthand conditionals, chained ternaries | [`notes.md`](./module1/ternaryoperator/notes.md) | [`07-09-2026`](./module1/ternaryoperator/07-09-2026/) | ✅ Completed |
| **03** | **Switch Case** | `07-09-2026`<br>`08-09-2026` | `switch`, `case`, `break`, `default`, fall-through behavior, `switch(true)` range patterns | [`notes.md`](./module1/switchcase/notes.md) | [`07-09-2026`](./module1/switchcase/07-09-2026/)<br>[`08-09-2026`](./module1/switchcase/08-09-2026/) | ✅ Completed |
| **04** | **Unary Operators** | `08-09-2026` | Increment `++`, decrement `--`, prefix vs postfix evaluation differences, unary `+` coercion | [`notes.md`](./module1/unary%20operator/notes.md) | [`08-09-2026`](./module1/unary%20operator/08-09-2026/) | ✅ Completed |
| **05** | **Basics** | `09-09-2026` | Variables (`var`, `let`, `const`), temporal dead zone, primitive data types, console logging | [`notes.md`](./module1/Basics/notes.md) | [`09-09-2026`](./module1/Basics/09-09-2026/) | ✅ Completed |
| **06** | **Loops** | `08-09-2026`<br>`10-09-2026` | `for`, `while`, `do...while`, iteration control, infinite loop guards, `break` & `continue` | [`notes.md`](./module1/loop/notes.md) | [`08-09-2026`](./module1/loop/08-09-2026/)<br>[`10-09-2026`](./module1/loop/10-09-2026/) | ✅ Completed |
| **07** | **Logical Operators** | `11-09-2026` | `&&`, `\|\|`, `!`, truthy/falsy coercion, short-circuit evaluation rules and default fallback patterns | [`notes.md`](./module1/logicaloperator/notes.md) | [`11-09-2026`](./module1/logicaloperator/11-09-2026/) | ✅ Completed |
| **08** | **Arithmetic Operations** | `11-09-2026` | `+`, `-`, `*`, `/`, `%`, `**`, string concatenation vs arithmetic addition, digit extraction techniques | [`notes.md`](./module1/arithmeticoperator/notes.md) | [`11-09-2026`](./module1/arithmeticoperator/11-09-2026/) | ✅ Completed |
| **09** | **Sequence of Execution & GEC** | `11-09-2026`<br>`04-10-2026` | Line-by-line execution, operator precedence, Global Execution Context (GEC), Call Stack, Hoisting | [`notes.md`](./module1/sequenceofexecution/notes.md)<br>[`GEC.md`](./module1/sequenceofexecution/GEC.md) | [`11-09-2026`](./module1/sequenceofexecution/11-09-2026/)<br>[`04-10-2026`](./module1/sequenceofexecution/04-10-2026/) | ✅ Completed |
| **10** | **Functions** | `15-09-2026`<br>`16-09-2026` | Function declarations, expressions, arrow functions, parameters/arguments, return statements, lexical scope | [`notes.md`](./module1/Function/notes.md)<br>[`shortnotes.md`](./module1/Function/shortnotes.md) | [`15-09-2026`](./module1/Function/15-09-2026/)<br>[`16-09-2026`](./module1/Function/16-09-2026/) | ✅ Completed |
| **11** | **Arrays** | `21-09-2026`<br>`22-09-2026`<br>`23-09-2026`<br>`24-09-2026` | Array creation, indexing, mutating methods (`push`/`pop`/`shift`/`unshift`/`splice`), non-mutating `slice`, pass-by-reference, shallow vs deep copying (`structuredClone`, spread `[...]`) | [`notes.md`](./module1/array/notes.md) | [`21-09-2026`](./module1/array/21-09-2026/)<br>[`22-09-2026`](./module1/array/22-09-2026/)<br>[`23-09-2026`](./module1/array/23-09-2026/)<br>[`24-09-2026`](./module1/array/24-09-2026/) | ✅ Completed |
| **12** | **Strings** | `24-09-2026`<br>`25-09-2026`<br>`28-09-2026` | String literals, immutability, methods (`charAt`, `slice`, `substring`, `indexOf`, `includes`, `split`, `trim`, `replace`), anagrams & Kth largest number logic | [`notes.md`](./module1/string/notes.md)<br>[`shortnotes.md`](./module1/string/shortnotes.md) | [`24-09-2026`](./module1/string/24-09-2026/)<br>[`25-09-2026`](./module1/string/25-09-2026/)<br>[`28-09-2026`](./module1/string/28-09-2026/) | ✅ Completed |
| **13** | **Objects** | `29-06-2026`<br>`30-09-2026` | Object literals, dot vs bracket notation, `for...in`, `Object.keys/values/entries`, methods, `this` context, object destructuring, arrays of objects | [`notes.md`](./module1/objects/notes.md) | [`29-06-2026`](./module1/objects/29-06-2026/)<br>[`30-09-2026`](./module1/objects/30-09-2026/) | ✅ Completed |
| **14** | **Searching** | `01-10-2026` | Linear search, step-by-step dry runs, time complexity $\mathcal{O}(N)$, finding max/min values, frequency counting | [`notes.md`](./module1/search/notes.md) | [`01-10-2026`](./module1/search/01-10-2026/) | ✅ Completed |
| **15** | **Sorting** | `01-10-2026` | Default `.sort()` string comparison trap, numeric comparator `(a, b) => a - b`, Bubble Sort, Selection Sort, Insertion Sort, sorting arrays of objects | [`notes.md`](./module1/sorting/notes.md) | [`01-10-2026`](./module1/sorting/01-10-2026/) | ✅ Completed |
| **16** | **Revision & Mock Interviews** | `18-10-2026` | Interview mock practice: reversing arrays in-place, searching arrays of objects, vowel counter, custom object comparator sorting, `this` method bindings | — | [`revision/`](./module1/revision/) | ✅ Completed |

---

## 🚀 Module 2: Advanced Iteration, Nested Data & Matrices

| # | Topic | Dates | Core Concepts & Practices | Study Notes | Daily Work / Code Files | Status |
|:---:|---|---|---|:---:|:---:|:---:|
| **01** | **Nested Loops** | `13-10-2026`<br>`14-10-2026` | Clock analogy, dependent vs independent loops, inner vs labeled `break`/`continue`, generating all subarrays (`structuredClone`), Maximum Subarray Sum (Kadane's / brute-force), unique pair generation, nested iteration over Arrays of Objects (order item calculations, line-item pricing `price * quantity`, order totals & customer billing summaries), pattern printing (stars, triangles, pyramids, Floyd's triangle) | [`notes.md`](./module2/nested%20loops/notes.md) | [`13-10-2026`](./module2/nested%20loops/13-10-2026/)<br>[`14-10-2026`](./module2/nested%20loops/14-10-2026/) | ✅ Completed |
| **02** | **Nested Arrays & Matrices** | `16-10-2026` | 2D Arrays & Grid representation ($N \times M$), Row-wise & Column-wise traversals, Primary diagonal ($i === j$) & Secondary anti-diagonal ($i + j === n - 1$), Matrix Transpose ($mat[i][j] \to res[j][i]$), in-place column swapping (first & last column swap) | [`notes.md`](./module2/nestarrayString/notes.md) | [`16-10-2026`](./module2/nestarrayString/16-10-2026/) | ✅ Completed |
| **03** | **Binary Search** | `22-10-2026` | Divide and conquer searching, $\mathcal{O}(\log N)$, overflow-safe mid, first/last occurrences, search insert position, floor/ceil, 2D matrix binary search | [`note.md`](./module2/binary%20search/note.md) | [`22-10-2026`](./module2/binary%20search/22-10-2026/) | 🔄 In Progress |
| **04** | **Sets** | `23-10-2026` | Unique collections, SameValueZero equality, reference vs primitive equality, `.size` property, `.add`, `.has`, `.delete`, `.clear`, iteration (`for...of`, `.forEach`), array deduplication, set operations (union, intersection, difference) | [`notes.md`](./module2/sets/notes.md) | [`23-10-2026`](./module2/sets/23-10-2026/) | ✅ Completed |
| **05** | **Map** | `26-10-2026` | Key-value collections, arbitrary key types, SameValueZero, `.set`/`.get`/`.has`/`.delete`, `for...of` entries, frequency mapping, Two Sum & caching | [`notes.md`](./module2/map/notes.md) | [`26-10-2026`](./module2/map/26-10-2026/) | 🔄 In Progress |
| **06** | **Sorting Algorithms** | `30-10-2026` | Bubble Sort (adjacent swaps), Selection Sort (min index & minimal writes), Insertion Sort (shifting & card analogy), custom object comparators `(a, b) => a.a - b.a` | [`notes.md`](./module2/sorting/notes.md) | [`sorting/`](./module2/sorting/) | ✅ Completed |

---

## 🛠️ Module 3: Tooling, Version Control & Collaboration

| # | Topic | Dates | Core Concepts & Practices | Study Notes | Daily Work / Code Files | Status |
|:---:|---|---|---|:---:|:---:|:---:|
| **01** | **Git & GitHub** | `01-12-2026` | Three-state architecture, `init`/`clone`/`add`/`commit`, branching & merging, conflict resolution, `restore`/`reset`/`revert`/`stash`, `.gitignore`, remotes & Pull Requests | [`notes.md`](./module3/gitAndgithub/notes.md) | [`gitAndgithub/`](./module3/gitAndgithub/) | ✅ Completed |

---

## 🏆 Contests & Problem Solving

| Date | Challenge / Problem | Problem Description | Solution File | Status |
|:---:|---|---|---|:---:|
| `11-09-2026` | **Convert Days to Years, Months, and Days** | Convert an integer day count `d` into standard calendar units (365 days/year, 30 days/month, remainder days) | [`Convert Days...js`](./contest/11-09-2026/Convert%20Days%20to%20Years,%20Months,%20and%20Days.js) | ✅ Solved |

---

## ⚡ Quick Notes & Revision Cheat Sheets

| Title / Topic | Domain | Key Takeaways & Content | Link |
|---|---|---|:---:|
| **Arithmetic, Logical Operators & Conditionals** | Core Logic | One-shot reference sheet covering operator precedence, coercion rules, truthy/falsy evaluation, and short-circuit branching | [`arithmetic_and_conditionals_revision.md`](./quicknotes/arithmetic_and_conditionals_revision.md) |
| **String Production Shortnotes** | Strings | Production-grade high-frequency string methods, immutability rules, regex replacements, and extraction patterns | [`shortnotes.md`](./module1/string/shortnotes.md) |
| **Function Shortnotes** | Functions | Function declarations vs arrow functions, lexical `this`, parameter defaults, rest parameters, and scope rules | [`shortnotes.md`](./module1/Function/shortnotes.md) |

---

## 🧭 Topic Directory & Quick Navigation

### Module 1: Fundamentals & Data Structures
- [01. If-Else Control Flow](./module1/ifelse/04-09-2026/notes.md)
- [02. Ternary Operator](./module1/ternaryoperator/notes.md)
- [03. Switch Case Control Flow](./module1/switchcase/notes.md)
- [04. Unary Operators](./module1/unary%20operator/notes.md)
- [05. JavaScript Basics & Data Types](./module1/Basics/notes.md)
- [06. Loops & Iterations](./module1/loop/notes.md)
- [07. Logical Operators & Short-Circuiting](./module1/logicaloperator/notes.md)
- [08. Arithmetic Operations](./module1/arithmeticoperator/notes.md)
- [09. Sequence of Execution, GEC & Call Stack](./module1/sequenceofexecution/notes.md)
- [10. Functions & Arrow Functions](./module1/Function/notes.md)
- [11. Arrays & Deep Copying](./module1/array/notes.md)
- [12. Strings & Text Processing](./module1/string/notes.md)
- [13. Objects & Object Methods](./module1/objects/notes.md)
- [14. Linear Searching Algorithms](./module1/search/notes.md)
- [15. Sorting Algorithms & Comparators](./module1/sorting/notes.md)
- [16. Mock Interview Practice & Revision](./module1/revision/)

### Module 2: Advanced Iteration, Nested Data & Matrices
- [01. Nested Loops & Subarray Patterns](./module2/nested%20loops/notes.md)
- [02. 2D Arrays & Matrix Manipulations](./module2/nestarrayString/notes.md)
- [03. Binary Search Algorithms](./module2/binary%20search/note.md)
- [04. JavaScript Sets & Deduplication](./module2/sets/notes.md)
- [05. JavaScript Map & Frequency Patterns](./module2/map/notes.md)
- [06. Sorting Algorithms & Object Comparators](./module2/sorting/notes.md)

### Module 3: Tooling, Version Control & Collaboration
- [01. Git & GitHub Workflow](./module3/gitAndgithub/notes.md)

### Contests & Quick Reference
- [🏆 Contest: Convert Days to Years, Months, and Days](./contest/11-09-2026/Convert%20Days%20to%20Years,%20Months,%20and%20Days.js)
- [⚡ Quick Revision: Arithmetic & Conditionals](./quicknotes/arithmetic_and_conditionals_revision.md)
- [⚡ Quick Revision: String Production Patterns](./module1/string/shortnotes.md)
- [⚡ Quick Revision: Functions Cheat Sheet](./module1/Function/shortnotes.md)

---

## 💻 How to Run Code Locally

All code files are standard Node.js scripts and can be executed directly from your terminal:

```bash
# Example 1: Run Nested Loops exercises (Customer order calculation)
node "module2/nested loops/13-10-2026/loops.js"

# Example 2: Run Matrix Traversal & Column Swap
node "module2/nestarrayString/16-10-2026/arrayString.js"

# Example 3: Run Mock Interview Revision
node "module1/revision/mock1.js"
```
