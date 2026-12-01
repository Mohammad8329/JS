# 🎓 Module 2: Complete Exam-Ready Study Guide (Pen & Paper + Viva)

> **Scope:** Covers **every topic** in `module2/` — Nested Loops & Patterns, 2D Matrices, Binary Search, Sets, Maps, Recursion, Backtracking, Elementary Sorting (Bubble, Selection, Insertion, Comparator), Merge Sort, Quick Sort, and Callbacks / `reduce`.  
> **Designed for:** **Pen-and-Paper Coding/Dry-Run Tests** & **Oral Viva Examinations**.

---

## 📑 Quick Navigation Index

1. [Master Complexity & Properties Cheat Sheet (Memorize This!)](#-1-master-complexity--properties-cheat-sheet)
2. [Nested Loops & Pattern Printing](#-2-nested-loops--pattern-printing)
3. [2D Arrays & Matrix Operations](#-3-2d-arrays--matrix-operations)
4. [Binary Search & Variations](#-4-binary-search--variations)
5. [Sets (`Set`)](#-5-sets-set)
6. [Maps (`Map`) & Hashing Patterns](#-6-maps-map--hashing-patterns)
7. [Recursion](#-7-recursion)
8. [Backtracking](#-8-backtracking)
9. [Elementary Sorting Algorithms & Comparators](#-9-elementary-sorting-algorithms--comparators)
10. [Merge Sort](#-10-merge-sort)
11. [Quick Sort](#-11-quick-sort)
12. [Callbacks & `Array.prototype.reduce()`](#-12-callbacks--arrayprototypereduce)
13. [Top Pen-and-Paper "Spot the Bug / Output" Traps](#-13-top-pen-and-paper-spot-the-bug--output-traps)
14. [Rapid-Fire Viva Q&A Bank](#-14-rapid-fire-viva-qa-bank)

---

## 📊 1. Master Complexity & Properties Cheat Sheet

### A. Searching & Data Structures

| Algorithm / Data Structure | Lookup / Search | Insert | Delete | Space | Key Prerequisite / Note |
|---|---|---|---|---|---|
| **Linear Search** | $\mathcal{O}(N)$ | — | — | $\mathcal{O}(1)$ | Works on unsorted arrays |
| **Binary Search (Iterative)** | $\mathcal{O}(\log N)$ | — | — | $\mathcal{O}(1)$ | Array **must be sorted** |
| **Binary Search (Recursive)** | $\mathcal{O}(\log N)$ | — | — | $\mathcal{O}(\log N)$ | Call stack frames |
| **`Set`** | `.has()` $\rightarrow \mathcal{O}(1)$ | `.add()` $\rightarrow \mathcal{O}(1)$ | `.delete()` $\rightarrow \mathcal{O}(1)$ | $\mathcal{O}(N)$ | Unique values only, preserves insertion order |
| **`Map`** | `.get()` / `.has()` $\rightarrow \mathcal{O}(1)$ | `.set()` $\rightarrow \mathcal{O}(1)$ | `.delete()` $\rightarrow \mathcal{O}(1)$ | $\mathcal{O}(N)$ | Any type as key, preserves insertion order |

### B. Sorting Algorithms Comparison

| Algorithm | Best Time | Average Time | Worst Time | Auxiliary Space | In-Place? | Stable? | When to Use / Exam Key Point |
|---|---|---|---|---|---|---|---|
| **Bubble Sort** | $\mathcal{O}(N)$ *(with `swapped` flag)* | $\mathcal{O}(N^2)$ | $\mathcal{O}(N^2)$ | $\mathcal{O}(1)$ | **Yes** | **Yes** | Adjacent swaps; largest element bubbles to end each pass |
| **Selection Sort** | $\mathcal{O}(N^2)$ | $\mathcal{O}(N^2)$ | $\mathcal{O}(N^2)$ | $\mathcal{O}(1)$ | **Yes** | **No** | Minimum swaps ($\le N - 1$ swaps total) |
| **Insertion Sort** | $\mathcal{O}(N)$ | $\mathcal{O}(N^2)$ | $\mathcal{O}(N^2)$ | $\mathcal{O}(1)$ | **Yes** | **Yes** | Best for **nearly sorted** or **small** arrays |
| **Merge Sort** | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N)$ | **No** | **Yes** | Guaranteed $\mathcal{O}(N \log N)$; heavy work on **merge (way up)** |
| **Quick Sort** | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N^2)$ | $\mathcal{O}(\log N)$ avg / $\mathcal{O}(N)$ worst *(stack)* | **Yes** | **No** | Fastest in practice; heavy work on **partition (way down)** |
| **JS `arr.sort(cmp)`** | $\mathcal{O}(N)$ | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N)$ | **Yes** *(mutates)* | **Yes** | Uses TimSort; **must** pass `(a, b) => a - b` for numbers! |

> **Exam Tip — Stability Meaning:** A sorting algorithm is **stable** if two elements with **equal keys** keep their original relative order after sorting (e.g., `[{name:"A", score:90}, {name:"B", score:90}]`).

---

## 🔁 2. Nested Loops & Pattern Printing

### Core Concepts
- **Clock Analogy:** Outer loop = Hour hand; Inner loop = Minute hand. For **every 1 step** of the outer loop, the inner loop runs **its entire cycle**.
- **Total Iterations:**
  - Independent loops ($N$ and $M$): $N \times M \implies \mathcal{O}(N \cdot M)$ or $\mathcal{O}(N^2)$.
  - Dependent triangle loop (`j <= i`): $1 + 2 + \dots + N = \frac{N(N+1)}{2} \implies \mathcal{O}(N^2)$.
- **`break` vs Labeled `break`:**
  - Normal `break` exits **only the innermost loop**.
  - `outer: for(...) { for(...) { break outer; } }` exits **both loops** immediately.

### Pen-and-Paper Pattern Formulas (Rows `i = 1` to `n`)

| Pattern | Outer Loop | Inner Logic | Output ($n=4$) |
|---|---|---|---|
| **Solid Square** | `i = 1..n` | `j = 1..n` print `*` | `****` (4 rows) |
| **Right Triangle** | `i = 1..n` | `j = 1..i` print `*` | `*`, `**`, `***`, `****` |
| **Inverted Triangle** | `i = n..1` | `j = 1..i` print `*` | `****`, `***`, `**`, `*` |
| **Floyd's Triangle** | `i = 1..n` | `j = 1..i` print `count++` | `1` / `2 3` / `4 5 6` / `7 8 9 10` |
| **Centered Pyramid** | `i = 1..n` | `n - i` spaces + `2*i - 1` stars | `   *`, `  ***`, ` *****`, `*******` |

### Unique Pairs & Subarrays Pattern
```javascript
// Generate all unique pairs (no self-pairs, no duplicates) -> O(N^2)
for (let i = 0; i < n; i++) {
  for (let j = i + 1; j < n; j++) {
    // pair: (arr[i], arr[j])
  }
}
```

### Dry Run Check (`revision.js` Star Pattern)
What does this print?
```javascript
let n = 5;
for (let i = n - 1; 0 < i; i--) {
  let str = "";
  for (let j = i; j < n; j++) {
    if (i <= j) str += "*";
    else str += " ";
  }
  console.log(str);
}
```
- `i = 4`: `j = 4` $\rightarrow$ `*`
- `i = 3`: `j = 3, 4` $\rightarrow$ `**`
- `i = 2`: `j = 2, 3, 4` $\rightarrow$ `***`
- `i = 1`: `j = 1, 2, 3, 4` $\rightarrow$ `****`

---

## 🟦 3. 2D Arrays & Matrix Operations

### Core Formulas
Let `rows = mat.length` ($N$) and `cols = mat[0].length` ($M$).
*(Note: For **jagged arrays** like `[[10,20,30], [5,15], [100,200]]`, always use `mat[i].length` inside the inner loop, NOT `mat[0].length`!)*

1. **Row-Wise Traversal:** Outer `i = 0..rows-1`, Inner `j = 0..mat[i].length-1`, access `mat[i][j]`.
2. **Column-Wise Traversal:** Outer `j = 0..cols-1`, Inner `i = 0..rows-1`, access `mat[i][j]`.
3. **Diagonals (Square Matrix $N \times N$):**
   - **Primary Diagonal (Top-Left $\to$ Bottom-Right):** `i === j` $\rightarrow$ `mat[i][i]` in $\mathcal{O}(N)$.
   - **Secondary / Anti-Diagonal (Top-Right $\to$ Bottom-Left):** `i + j === n - 1` $\rightarrow$ `mat[i][n - 1 - i]` in $\mathcal{O}(N)$.
   - *Trap:* If $N$ is **odd**, the center element `mat[Math.floor(n/2)][Math.floor(n/2)]` belongs to **both** diagonals! Subtract it once if asked for the combined unique diagonal sum.
4. **Matrix Transpose ($N \times M \to M \times N$):**
   - Rule: `res[j][i] = mat[i][j]`
   ```javascript
   function transpose(mat) {
     let rows = mat.length, cols = mat[0].length;
     let res = Array.from({ length: cols }, () => new Array(rows));
     for (let i = 0; i < rows; i++) {
       for (let j = 0; j < cols; j++) {
         res[j][i] = mat[i][j];
       }
     }
     return res;
   }
   ```
5. **Swap Two Columns In-Place (`c1` and `c2`):**
   ```javascript
   for (let i = 0; i < mat.length; i++) {
     [mat[i][c1], mat[i][c2]] = [mat[i][c2], mat[i][c1]];
   }
   ```

---

## 🔎 4. Binary Search & Variations

**Prerequisite:** Array **MUST be sorted**.

### 1. Standard Iterative Binary Search ($\mathcal{O}(\log N)$ time, $\mathcal{O}(1)$ space)
```javascript
function binarySearch(arr, target) {
  let start = 0, end = arr.length - 1;
  while (start <= end) {
    let mid = Math.floor(start + (end - start) / 2); // prevents integer overflow
    if (arr[mid] === target) return mid;
    else if (arr[mid] < target) start = mid + 1;
    else end = mid - 1;
  }
  return -1;
}
```
> **Why `start + (end - start) / 2`?** In languages with 32-bit fixed integers, `(start + end)` can overflow if both are large; `start + (end - start) / 2` never overflows.

### 2. Essential Exam Variations

| Variation | Key Change When `arr[mid] === target` (or condition) | Return Value |
|---|---|---|
| **First Occurrence** | `ans = mid; end = mid - 1;` (keep looking left) | `ans` (init `-1`) |
| **Last Occurrence** | `ans = mid; start = mid + 1;` (keep looking right) | `ans` (init `-1`) |
| **Count Occurrences** | `last - first + 1` (if `first !== -1`, else `0`) | `number` |
| **Search Insert Position** | Standard loop; if not found, `start` crosses `end` | `start` |
| **Floor (largest $\le$ target)** | If `arr[mid] <= target`: `ans = arr[mid]; start = mid + 1;` else `end = mid - 1;` | `ans` |
| **Ceil (smallest $\ge$ target)** | If `arr[mid] >= target`: `ans = arr[mid]; end = mid - 1;` else `start = mid + 1;` | `ans` |
| **Order-Agnostic BS** | Check `isAsc = arr[0] < arr[arr.length - 1]`; flip `<` / `>` logic if descending | index or `-1` |
| **Integer $\lfloor \sqrt{N} \rfloor$** | Search `[1, n]`: if `mid * mid <= n`, `ans = mid; start = mid + 1;` else `end = mid - 1;` | `ans` |
| **2D Matrix BS ($N \times M$)** | Search `0` to `N*M - 1`: `row = Math.floor(mid / M)`, `col = mid % M` | `true/false` or `[row, col]` |

### Dry Run Template (Write This on Paper!)
`arr = [2, 5, 8, 12, 16, 23, 38]`, `target = 16`:
1. `start=0, end=6` $\rightarrow$ `mid=3`, `arr[3]=12 < 16` $\rightarrow$ `start = 4`
2. `start=4, end=6` $\rightarrow$ `mid=5`, `arr[5]=23 > 16` $\rightarrow$ `end = 4`
3. `start=4, end=4` $\rightarrow$ `mid=4`, `arr[4]=16 === 16` $\rightarrow$ **return `4`**.

---

## 🟣 5. Sets (`Set`)

A `Set` stores **unique values** of any type in **insertion order**.

### Core API

| Feature | Syntax | Returns | Note |
|---|---|---|---|
| Create | `new Set([1, 2, 2])` | `Set(2) {1, 2}` | Accepts any iterable (Array, String) |
| Size | `set.size` | `number` | **Property, NOT a method!** (`set.size()` is TypeError) |
| Add | `set.add(val)` | The `Set` (chainable) | Ignores duplicates |
| Check | `set.has(val)` | `boolean` | $\mathcal{O}(1)$ average lookup |
| Delete | `set.delete(val)` | `boolean` | `true` if existed & removed |
| Clear | `set.clear()` | `undefined` | Empties set |
| Iterate | `for (let x of set)` | — | Insertion order |

### Crucial Exam Rules
1. **SameValueZero Equality:**
   - `20` and `'20'` are **different** (strict type check).
   - `NaN` equals `NaN` inside a Set (only one `NaN` stored).
   - `+0` equals `-0`.
2. **Reference Equality for Non-Primitives:**
   ```javascript
   let s = new Set();
   let arr = [1, 2];
   s.add(arr);
   s.add([1, 2]); // DIFFERENT memory reference! Both are stored!
   console.log(s.size); // 2
   console.log(s.has([1, 2])); // false (new reference!)
   console.log(s.has(arr));    // true  (same reference)
   ```
3. **Array Deduplication & Duplicate Count:**
   ```javascript
   let unique = [...new Set(arr)];
   let duplicatesCount = arr.length - new Set(arr).size;
   ```
4. **Set Math Operations (ES6):**
   - **Union:** `new Set([...A, ...B])`
   - **Intersection:** `new Set([...A].filter(x => B.has(x)))`
   - **Difference ($A - B$):** `new Set([...A].filter(x => !B.has(x)))`

---

## 🗺️ 6. Maps (`Map`) & Hashing Patterns

A `Map` stores **key-value pairs** in **insertion order** where **any type** (objects, numbers, arrays, functions) can be a key.

### `Map` vs Plain Object `{}`
- **`Map`:** Any key type; guaranteed insertion order; `.size` is $\mathcal{O}(1)$; no prototype pollution (`toString`); directly iterable with `for...of`.
- **Object (`{}`):** Keys coerced to Strings/Symbols; `Object.keys(obj).length` is $\mathcal{O}(N)$; native `JSON.stringify()`.

### Core API
- `map.set(k, v)` (chainable), `map.get(k)` (`undefined` if missing), `map.has(k)` (`boolean`), `map.delete(k)`, `map.clear()`, `map.size`.
- Iteration: `for (let [key, val] of map)` or `map.forEach((val, key) => ...)`.

### 6 Must-Know `Map` / `Set` Patterns from `module2/map/`

1. **Frequency Counter ($\mathcal{O}(N)$):**
   ```javascript
   let freq = new Map();
   for (let item of arr) {
     freq.set(item, (freq.get(item) || 0) + 1);
   }
   ```
2. **First Non-Repeating Character:**
   Build `freq` Map (preserves insertion order!), then loop `for (let [k, v] of freq)` and return first `k` where `v === 1`.
3. **Two Sum ($\mathcal{O}(N)$):**
   ```javascript
   let map = new Map(); // value -> index
   for (let i = 0; i < arr.length; i++) {
     let comp = target - arr[i];
     if (map.has(comp)) return [map.get(comp), i];
     map.set(arr[i], i);
   }
   ```
4. **Group Anagrams:**
   Key = `str.split('').sort().join('')`, Value = array of original strings. Return `Array.from(map.values())`.
5. **Subarray Sum Equals `K` (Prefix Sum + Map):**
   ```javascript
   let map = new Map([[0, 1]]); // prefixSum -> frequency
   let prefix = 0, count = 0;
   for (let num of arr) {
     prefix += num;
     if (map.has(prefix - k)) count += map.get(prefix - k);
     map.set(prefix, (map.get(prefix) || 0) + 1);
   }
   ```
6. **Longest Consecutive Sequence (`Set`, $\mathcal{O}(N)$):**
   Put elements in `Set`. Only start counting a streak at `num` if `!set.has(num - 1)` (start of sequence), then `while (set.has(curr + 1))`.

---

## 🔄 7. Recursion

**Recursion** is when a function calls itself directly or indirectly until a **Base Case** is reached.

### Anatomy of Every Recursive Function
1. **Base Case:** Stopping condition (`if (n === 0) return ...;`). Without it $\rightarrow$ **Infinite Recursion $\rightarrow$ Stack Overflow**.
2. **Recursive Case:** Solves a smaller subproblem and moves closer to the base case (`n - 1` or `i + 1`).

### Head vs Tail Execution Order (Classic Exam Output Question!)
```javascript
function test(n) {
  if (n === 0) return;
  console.log(n);              // Runs GOING DOWN (before recursive call)
  test(n - 1);
  console.log("returning", n); // Runs COMING BACK UP (Call Stack unwinding!)
}
test(3);
// Output:
// 3
// 2
// 1
// returning 1
// returning 2
// returning 3
```

### Canonical Examples from `module2/recursion/` & `revision.js`

1. **Sum `1..n` (or Factorial with `total = 1`):**
   ```javascript
   function sumNum(n) {
     if (n === 0) return 0;      // Base case
     return n + sumNum(n - 1);   // Recursive case
   }
   ```
2. **Reverse a String:**
   ```javascript
   function revString(str) {
     if (str.length === 0) return "";
     return str[str.length - 1] + revString(str.slice(0, -1));
   }
   ```
3. **House Robber / Max Non-Adjacent Candy (`recursion1.js` — Take / Skip Choice):**
   Cannot pick two adjacent elements (`i` and `i + 1`):
   ```javascript
   function maxCandy(i, arr) {
     if (i >= arr.length) return 0;
     let take = arr[i] + maxCandy(i + 2, arr); // skip next
     let skip = 0 + maxCandy(i + 1, arr);      // move to next
     return Math.max(take, skip);
   }
   ```

---

## 🌳 8. Backtracking

**Backtracking** is a systematic way of exploring all possible configurations (subsets, permutations, paths) by **making a choice, recursing, and undoing the choice** before trying the next branch.

### The 3-Step Template: Choose $\rightarrow$ Explore $\rightarrow$ Undo (Unchoose)
```javascript
function subsets(index, current, arr) {
  if (index === arr.length) {
    console.log([...current]); // clone or print before mutating later!
    return;
  }

  // 1. TAKE (Include arr[index])
  current.push(arr[index]);
  subsets(index + 1, current, arr);

  // 2. UNDO (Backtrack!)
  current.pop();

  // 3. NOT TAKE (Exclude arr[index])
  subsets(index + 1, current, arr);
}

subsets(0, [], [1, 2]);
// Output: [1, 2], [1], [2], []
```

### Why `current.pop()` is Mandatory (Viva Favorite!)
In JavaScript, arrays are **passed by reference**. All recursive calls share the **same** `current` array in heap memory. If you don't `pop()` after exploring the "Take" branch, `arr[index]` remains inside `current` when you explore the "Not Take" branch, corrupting the results!

*(Also note: if pushing `current` into a `results` array, push `[...current]` — a shallow copy — otherwise `results` will hold references to the same empty array at the end!)*

---

## 📶 9. Elementary Sorting Algorithms & Comparators

### 1. Bubble Sort (Adjacent Swaps)
```javascript
function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n; i++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break; // Early exit -> O(N) best case
  }
  return arr;
}
```
- **Dry Run `[5, 3, 8, 4]`:** Pass 1 $\to$ `[3, 5, 4, 8]`; Pass 2 $\to$ `[3, 4, 5, 8]`; Pass 3 $\to$ no swaps (`break`).

### 2. Selection Sort (Find Minimum, Swap Once per Pass)
```javascript
function selectionSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[min]) min = j;
    }
    if (min !== i) [arr[i], arr[min]] = [arr[min], arr[i]];
  }
  return arr;
}
```
- **Why Unstable?** Swapping `arr[i]` with `arr[min]` across a long distance can jump `arr[i]` past an equal element.

### 3. Insertion Sort (Shift Right & Insert)
```javascript
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let current = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j]; // shift right
      j--;
    }
    arr[j + 1] = current; // insert in hole
  }
  return arr;
}
```

### 4. Built-in `arr.sort(comparator)`
- **Without comparator:** `[10, 2, 1].sort()` $\rightarrow$ `[1, 10, 2]` (converts to UTF-16 strings!).
- **Ascending numbers:** `arr.sort((a, b) => a - b)`
- **Descending numbers:** `arr.sort((a, b) => b - a)`
- **Objects by property:** `users.sort((a, b) => a.age - b.age)`

---

## 🧩 10. Merge Sort

**Paradigm:** Divide & Conquer.  
**Mental Model:** Trivial split at `mid`; **all sorting happens while merging back up**.

```javascript
function merge(left, right) {
  let result = [], i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) { // '<=' preserves stability!
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }
  while (i < left.length) result.push(left[i++]);
  while (j < right.length) result.push(right[j++]);
  return result;
}

function mergeSort(arr) {
  if (arr.length <= 1) return arr; // Base case
  let mid = Math.floor(arr.length / 2);
  let left = mergeSort(arr.slice(0, mid));
  let right = mergeSort(arr.slice(mid));
  return merge(left, right);
}
```
- **Complexity Proof for Viva:** Recursion tree has height $\log_2 N$. At each level, merging all subarrays touches $N$ elements ($\mathcal{O}(N)$ work per level). Total = $\mathcal{O}(N \log N)$. Auxiliary Space = $\mathcal{O}(N)$.

---

## ⚡ 11. Quick Sort

**Paradigm:** Divide & Conquer.  
**Mental Model:** Pick a **pivot**, **partition** elements ($\le$ pivot on left, $>$ pivot on right), lock pivot at its final index, then recurse on left and right. **Zero work on the way back up.**

### Lomuto Partition Implementation (Cleanest for Pen & Paper)
```javascript
function partition(arr, low, high) {
  let pivot = arr[high];
  let i = low - 1; // boundary of elements <= pivot

  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1; // pivot's final sorted index
}

function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    let pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}
```
- **Worst Case $\mathcal{O}(N^2)$:** Happens when the array is **already sorted** (or reverse sorted) and you always pick the first/last element as pivot $\rightarrow$ unbalanced partitions of size $0$ and $N - 1$.
- **Fix for Worst Case:** Pick a **random pivot** or **median-of-three**.

---

## 📞 12. Callbacks & `Array.prototype.reduce()`

### 1. Callback Functions
A **callback** is a function passed as an **argument** into another function (a Higher-Order Function), to be executed later.

```javascript
function greetUser(userName, callback) {
  callback(userName);
}
function greet(name) {
  console.log(`Hello ${name}!`);
}

greetUser("Mohammad", greet);   // ✅ Pass function reference (no parentheses)
// greetUser("Mohammad", greet()); // ❌ Calls greet() immediately & passes undefined!
```

### 2. `Array.prototype.reduce()`
Reduces an array to a **single value** (number, object, array, etc.) using an accumulator.

```javascript
let result = arr.reduce((acc, curr) => {
  return acc + curr;
}, 0); // initialValue = 0
```
- **Empty Array Rule (`reduce.js`):**
  - `[].reduce((sum, num) => sum + num, 0)` $\rightarrow$ returns `0` (`typeof` is `"number"`).
  - `[].reduce((sum, num) => sum + num)` *(no initialValue)* $\rightarrow$ **throws `TypeError: Reduce of empty array with no initial value`!**

---

## 🚨 13. Top Pen-and-Paper "Spot the Bug / Output" Traps

1. **`arr.sort()` without comparator:** `[10, 2, 5].sort()` $\rightarrow$ `[10, 2, 5]` (lexicographical string sort: `"10" < "2"`).
2. **`set.size()`:** Throws `TypeError` — `.size` is a **property**, not a method.
3. **`Set` with `[1, 2]`:** `new Set([[1, 2]]).has([1, 2])` $\rightarrow$ `false` (two distinct array references).
4. **Missing `return` in Recursion:**
   `function sum(n) { if (n===0) return 0; n + sum(n-1); }` $\rightarrow$ returns `undefined` (`NaN` if added).
5. **Backtracking missing `pop()` or missing `[...current]`:** Produces duplicate/corrupted subsets or an array of identical empty arrays `[[], [], [], []]`.
6. **Jagged 2D Array Trap:** Using `mat[0].length` instead of `mat[i].length` causes `undefined` / `NaN` when rows have different lengths.
7. **Diagonal Double Counting:** For a $3 \times 3$ matrix, `mat[1][1]` is on **both** primary and secondary diagonals.
8. **Callback with `()`:** Passing `fn()` instead of `fn` executes immediately and passes `undefined` as the callback.
9. **`quicksort(i, j, arr)` wrong bounds:** Calling `quicksort(i, j, arr)` instead of `quicksort(i, pi - 1, arr)` and `quicksort(pi + 1, j, arr)` causes infinite recursion!
10. **Binary Search missing `Math.floor`:** `mid = (start + end) / 2` gives `2.5`, and `arr[2.5]` is `undefined` in JS!

---

## 🎤 14. Rapid-Fire Viva Q&A Bank

| # | Examiner Question | Crisp "Say This" Answer |
|---|---|---|
| 1 | **Why is Binary Search $\mathcal{O}(\log N)$?** | Because at every step we compare with `mid` and discard half the search space. $N$ halves $k$ times until $N / 2^k = 1$, so $k = \log_2 N$. |
| 2 | **What is the prerequisite for Binary Search?** | The collection must be sorted (ascending or descending). |
| 3 | **Difference between `Set` and `Array`?** | Arrays allow duplicates and access by index ($\mathcal{O}(1)$), while search is $\mathcal{O}(N)$. Sets store only unique values in insertion order, have no index access, and offer $\mathcal{O}(1)$ `.has()` lookup. |
| 4 | **Why does `new Set().add([1,2]).add([1,2])` have size 2?** | Sets compare objects and arrays by **memory reference**, not content. Two array literals create two different references in memory. |
| 5 | **Difference between `Map` and `{}` Object?** | `Map` allows **any data type** as a key (not just strings/symbols), tracks size in $\mathcal{O}(1)$ via `.size`, has no inherited prototype keys, and preserves strict insertion order. |
| 6 | **What happens if a recursive function has no base case?** | It calls itself indefinitely until the JavaScript Call Stack exceeds its limit, throwing a `RangeError: Maximum call stack size exceeded` (Stack Overflow). |
| 7 | **Difference between Recursion and Backtracking?** | Recursion is a general technique where a function calls itself. Backtracking builds on recursion to explore all possible choices by **making a choice, recursing, and undoing (`pop`)** that choice to try alternatives. |
| 8 | **Which sorting algorithms are Stable vs Unstable?** | **Stable:** Bubble, Insertion, Merge Sort, JS `.sort()`. **Unstable:** Selection Sort, Quick Sort (due to long-distance swaps). |
| 9 | **Compare Merge Sort and Quick Sort.** | Both are $\mathcal{O}(N \log N)$ Divide & Conquer. **Merge Sort** is guaranteed $\mathcal{O}(N \log N)$ and stable, but uses $\mathcal{O}(N)$ extra space. **Quick Sort** is in-place ($\mathcal{O}(1)$ extra array space) and faster in practice, but is unstable and has an $\mathcal{O}(N^2)$ worst case on bad pivots. |
| 10 | **How do you make Bubble Sort $\mathcal{O}(N)$ in best case?** | Maintain a `swapped` boolean flag per pass. If a full pass finishes with `swapped === false`, the array is already sorted, so `break` early. |
| 11 | **What is a Callback function?** | A function passed as an argument to another function so it can be invoked after an operation finishes (e.g., comparator in `.sort()` or callback in `.reduce()`). |
| 12 | **What happens if you call `.reduce()` on `[]` without an initial value?** | JavaScript throws a `TypeError`. Passing an initial value like `0` makes `[].reduce(..., 0)` safely return `0`. |
