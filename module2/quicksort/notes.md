# Quick Sort: Complete Guide & Notes (Module 2)

**Quick Sort** is a high-performance, in-place, comparison-based sorting algorithm built on the **Divide and Conquer** paradigm. Invented by Tony Hoare in 1959, it is widely regarded as the fastest general-purpose in-memory sorting algorithm in practice due to its $\mathcal{O}(1)$ extra array space overhead and superior **CPU cache locality**.

---

## 📌 Master Algorithm Reference Table

| Property | Value / Status | Description |
| :--- | :---: | :--- |
| **Paradigm** | **Divide and Conquer** | Picks a pivot, partitions array around it, and recursively sorts subarrays |
| **Best-Case Time Complexity** | $\mathcal{O}(N \log N)$ | Pivot consistently splits the array into two roughly equal halves |
| **Average-Case Time Complexity** | $\mathcal{O}(N \log N)$ | Random inputs or randomized pivot selection |
| **Worst-Case Time Complexity** | $\mathcal{O}(N^2)$ | Occurs when pivot is always the smallest or largest element (e.g., already sorted array with fixed first/last pivot) |
| **Auxiliary Array Space** | $\mathcal{O}(1)$ | Standard Lomuto / Hoare implementations sort **in-place** |
| **Call Stack Space** | $\mathcal{O}(\log N)$ avg / $\mathcal{O}(N)$ worst | Depth of recursive function calls |
| **Stability** | **No (Unstable)** | Long-distance swaps during partitioning can change relative order of duplicates |
| **In-Place?** | **Yes** | Rearranges elements directly inside the input array |
| **Primary Use Case** | General-purpose array sorting | Fast constant factors, low memory footprint, cache-friendly |

---

## 1. Core Intuition: Pivot & Partition

Quick Sort works in three phases:

```mermaid
flowchart TD
    A["1. PICK PIVOT: Choose an element from the array (e.g., last or random)"] --> B["2. PARTITION: Move elements <= pivot to the left and > pivot to the right"]
    B --> C["3. CONQUER: Pivot is now at its FINAL sorted index; recursively sort Left & Right halves"]
```

1. **Choose a Pivot**: Select one element as the reference point (commonly the last element, first element, middle element, or a random element).
2. **Partition**: Rearrange the array so that:
   - Every element **smaller than or equal to** the pivot sits to its **left**.
   - Every element **greater than** the pivot sits to its **right**.
   - **Key Insight**: After partitioning, the pivot is placed at its **exact final sorted index** and will never move again!
3. **Conquer (Recurse)**: Recursively apply Quick Sort to the subarray strictly to the left of the pivot (`low` to `pivotIndex - 1`) and strictly to the right (`pivotIndex + 1` to `high`).

> [!TIP]
> **Quick Sort vs Merge Sort Mental Model**
> - **Merge Sort**: Trivial divide (just cut at `mid`), all heavy lifting happens while **merging back up**.
> - **Quick Sort**: All heavy lifting happens while **partitioning on the way down**, and **zero work** is needed on the way back up!

---

## 2. Step 1: The Partition Engine (Lomuto Partition Scheme)

The **Lomuto Partition Scheme** is the cleanest and most common approach taught for interviews. It chooses the **last element (`arr[high]`)** as the pivot and uses two pointers:
- **`i`**: Tracks the boundary of elements `<= pivot` (starts at `low - 1`).
- **`j`**: Scans every element from `low` up to `high - 1`.

Whenever `arr[j] <= pivot`, we increment `i` and swap `arr[i]` with `arr[j]`. After the loop ends, we place the pivot into its exact sorted slot by swapping `arr[i + 1]` with `arr[high]`.

### Dry Run Table: Partitioning `[10, 7, 8, 9, 1, 5]`
Here `low = 0`, `high = 5`, **`pivot = arr[5] = 5`**, initial `i = -1`.

| Step | Scanner `j` | `arr[j]` | Condition `arr[j] <= 5` | Action Taken | Boundary `i` | Array State After Step |
| :---: | :---: | :---: | :---: | :--- | :---: | :--- |
| **Start** | — | — | — | Initialize `i = -1`, `pivot = 5` | `-1` | `[10, 7, 8, 9, 1, 5]` |
| **1** | `0` | `10` | `10 <= 5` (False) | Skip | `-1` | `[10, 7, 8, 9, 1, 5]` |
| **2** | `1` | `7` | `7 <= 5` (False) | Skip | `-1` | `[10, 7, 8, 9, 1, 5]` |
| **3** | `2` | `8` | `8 <= 5` (False) | Skip | `-1` | `[10, 7, 8, 9, 1, 5]` |
| **4** | `3` | `9` | `9 <= 5` (False) | Skip | `-1` | `[10, 7, 8, 9, 1, 5]` |
| **5** | `4` | `1` | `1 <= 5` (True) | `i++` (`0`), swap `arr[0]` & `arr[4]` | `0` | `[1, 7, 8, 9, 10, 5]` |
| **Final** | Loop End | — | Place pivot at `i + 1` | Swap `arr[1]` & `arr[5]` (pivot) | `0` | `[1, 5, 8, 9, 10, 7]` |

**Result**: Pivot `5` is locked at index `1`!
- Left subarray: `[1]` (indices `0..0`)
- Right subarray: `[8, 9, 10, 7]` (indices `2..5`)

---

## 3. Visual Recursion Tree

Tracing `[10, 7, 8, 9, 1, 5]` using the last element as pivot at every step:

```mermaid
graph TD
    A["[10, 7, 8, 9, 1, 5] | Pivot = 5"] --> B["Left: [1] (Base Case)"]
    A --> P1["Pivot Locked: 5"]
    A --> C["Right: [8, 9, 10, 7] | Pivot = 7"]

    C --> D["Left: [] (Base Case)"]
    C --> P2["Pivot Locked: 7"]
    C --> E["Right: [9, 10, 8] | Pivot = 8"]

    E --> F["Left: [] (Base Case)"]
    E --> P3["Pivot Locked: 8"]
    E --> G["Right: [10, 9] | Pivot = 9"]

    G --> H["Left: [] (Base Case)"]
    G --> P4["Pivot Locked: 9"]
    G --> I["Right: [10] (Base Case)"]
```

Reading all locked pivots and base cases left-to-right gives the final sorted array:
**`[1, 5, 7, 8, 9, 10]`**

---

## 4. Implementation 1: Standard In-Place Quick Sort (Lomuto)

This is the standard interview implementation (ready for [`quicksort.js`](file:///d:/Acciojobs/JS/module2/quicksort/18-11-2026/quicksort.js)):

```javascript
/**
 * Lomuto Partition Scheme:
 * Places the last element (pivot) in its exact sorted position,
 * with all smaller/equal elements to its left and larger elements to its right.
 * @param {number[]} arr
 * @param {number} low
 * @param {number} high
 * @returns {number} Final index of the pivot
 */
function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1; // Boundary index for elements <= pivot

    for (let j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            // Swap arr[i] and arr[j]
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }

    // Place pivot right after the last smaller/equal element
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}

/**
 * In-Place Quick Sort
 * @param {number[]} arr
 * @param {number} low
 * @param {number} high
 */
function quickSort(arr, low = 0, high = arr.length - 1) {
    // Base Case: 0 or 1 element in current range
    if (low >= high) {
        return;
    }

    // Partition array and get pivot's final sorted index
    const pivotIndex = partition(arr, low, high);

    // Recursively sort left and right halves (excluding pivotIndex!)
    quickSort(arr, low, pivotIndex - 1);
    quickSort(arr, pivotIndex + 1, high);
}

// Example Execution
let nums = [10, 7, 8, 9, 1, 5];
quickSort(nums);
console.log(nums);
// Output: [1, 5, 7, 8, 9, 10]
```

---

## 5. Implementation 2: Randomized Quick Sort (Preventing $\mathcal{O}(N^2)$)

If an input array is already sorted (`[1, 2, 3, 4, 5, 6]`) and we always pick `arr[high]` as the pivot, every partition splits off only 1 element, degrading time complexity to $\mathcal{O}(N^2)$.

**The Fix**: Pick a **random index** between `low` and `high`, swap it to `arr[high]`, and then run the exact same `partition()` function!

```javascript
function randomizedPartition(arr, low, high) {
    // Pick a random index in [low, high]
    const randomIdx = low + Math.floor(Math.random() * (high - low + 1));

    // Move random pivot to the end so Lomuto partition can use it
    [arr[randomIdx], arr[high]] = [arr[high], arr[randomIdx]];

    return partition(arr, low, high);
}

function randomizedQuickSort(arr, low = 0, high = arr.length - 1) {
    if (low >= high) return;

    const pivotIndex = randomizedPartition(arr, low, high);
    randomizedQuickSort(arr, low, pivotIndex - 1);
    randomizedQuickSort(arr, pivotIndex + 1, high);
}
```

---

## 6. Implementation 3: Simple Functional Approach (Out-of-Place)

Easy to memorize for quick understanding, though it uses $\mathcal{O}(N)$ auxiliary memory instead of sorting in-place:

```javascript
function quickSortSimple(arr) {
    if (arr.length <= 1) return arr;

    const pivot = arr[arr.length - 1];
    const left = [];
    const right = [];

    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] <= pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }

    return [...quickSortSimple(left), pivot, ...quickSortSimple(right)];
}

console.log(quickSortSimple([10, 7, 8, 9, 1, 5]));
// Output: [1, 5, 7, 8, 9, 10]
```

---

## 7. Mathematical Complexity Analysis

### Best & Average Case: $\mathcal{O}(N \log N)$
When the pivot splits the array into two roughly balanced halves:
$$T(N) = 2T\left(\frac{N}{2}\right) + \mathcal{O}(N)$$
- **Tree Height**: $\log_2 N$ levels.
- **Work per Level**: $\mathcal{O}(N)$ comparisons across all partitions at that level.
- **Total Time**: $\mathcal{O}(N \log N)$.

### Worst Case: $\mathcal{O}(N^2)$
When the pivot is consistently the smallest or largest element (e.g., sorted/reverse-sorted array using fixed first/last pivot):
$$T(N) = T(N - 1) + \mathcal{O}(N)$$
Expanding the recurrence:
$$T(N) = N + (N - 1) + (N - 2) + \dots + 1 = \frac{N(N + 1)}{2} = \mathcal{O}(N^2)$$

```mermaid
flowchart LR
    subgraph BALANCED ["Best / Avg Case: O(N log N)"]
        B1["N"] --> B2["N/2"]
        B1 --> B3["N/2"]
        B2 --> B4["N/4"]
        B2 --> B5["N/4"]
    end

    subgraph SKEWED ["Worst Case: O(N^2)"]
        S1["N"] --> S2["0"]
        S1 --> S3["N - 1"]
        S3 --> S4["0"]
        S3 --> S5["N - 2"]
    end
```

### Pivot Selection Strategies

| Strategy | Pros | Cons |
| :--- | :--- | :--- |
| **First / Last Element** | Simplest code | Hits $\mathcal{O}(N^2)$ on already sorted or reverse-sorted arrays |
| **Middle Element** | Avoids worst case on sorted arrays | Can still be tricked by adversarial inputs |
| **Random Pivot** | Expected $\mathcal{O}(N \log N)$ on **any** input | Slight overhead of random number generation |
| **Median-of-Three** (`low`, `mid`, `high`) | Excellent real-world partitions; prevents sorted worst case | Slightly more comparison logic |

### Space Complexity Breakdown
- **Auxiliary Array Space**: $\mathcal{O}(1)$ (in-place swaps only).
- **Recursion Call Stack**:
  - Best / Average Case: $\mathcal{O}(\log N)$ stack frames.
  - Worst Case: $\mathcal{O}(N)$ stack frames (deep skewed recursion tree).

---

## 8. Why Is In-Place Quick Sort Unstable?

Quick Sort swaps elements across large distances without checking intermediate duplicates, which can flip their original relative order.

### Concrete Counterexample
Suppose we sort `[5a, 5b, 2]` (where `5a` came before `5b`) using `pivot = 2`:
1. `j = 0`: `5a <= 2` (False)
2. `j = 1`: `5b <= 2` (False)
3. Final pivot swap: swap `arr[0]` (`5a`) with `arr[2]` (`2`) $\rightarrow$ **`[2, 5b, 5a]`**!

Notice that `5a` is now **after** `5b`, violating stability.

---

## 9. Quick Sort vs Merge Sort (Head-to-Head)

| Feature | Quick Sort | Merge Sort |
| :--- | :--- | :--- |
| **Average Time** | $\mathcal{O}(N \log N)$ *(faster in practice)* | $\mathcal{O}(N \log N)$ |
| **Worst Time** | $\mathcal{O}(N^2)$ *(rare with randomization)* | $\mathcal{O}(N \log N)$ *(strictly guaranteed)* |
| **Extra Array Space** | $\mathcal{O}(1)$ *(In-Place)* | $\mathcal{O}(N)$ *(Needs temp arrays)* |
| **Cache Locality** | **Excellent** (scans contiguous memory in-place) | Moderate (copies back and forth to auxiliary memory) |
| **Stability** | **No** | **Yes** |
| **Best Data Structure** | **Arrays** (requires fast random index access) | **Linked Lists** & External Disk Sorting |

### When to Choose Which?
- Choose **Quick Sort** when sorting **in-memory arrays**, memory is tight, and stability is not required.
- Choose **Merge Sort** when **stability** is required (e.g., multi-key sorting), guaranteed $\mathcal{O}(N \log N)$ worst-case is mandatory, or you are sorting **Linked Lists**.

---

## 10. Common Pitfalls & Debugging Checklist

- [ ] **Infinite Recursion on Pivot Index**: In Lomuto partition, always recurse on `(low, pivotIndex - 1)` and `(pivotIndex + 1, high)`. Including `pivotIndex` again causes infinite recursion (`RangeError: Maximum call stack size exceeded`).
- [ ] **Missing Base Case**: Always guard with `if (low >= high) return;` (not just `low === high`, because `pivotIndex - 1` can be less than `low`).
- [ ] **Forgetting the Final Pivot Swap**: After the `for` loop in `partition()`, you must swap `arr[i + 1]` and `arr[high]` before returning `i + 1`.
- [ ] **All-Duplicate Arrays (`[5, 5, 5, 5, 5]`)**: Standard Lomuto partition degrades to $\mathcal{O}(N^2)$ on arrays full of identical values. Fix this using **3-Way Partitioning (Dutch National Flag)** or **Hoare Partition**.
- [ ] **Sorted Input Degradation**: Use `randomizedPartition` if inputs might already be sorted or nearly sorted.

---

## 11. Classic DSA & Interview Applications

1. **QuickSelect — $K$-th Largest / Smallest Element (LeetCode #215)**:
   Uses Quick Sort's `partition()` function, but only recurses into **one side** (the side containing index $k$). Finds the $k$-th element in **$\mathcal{O}(N)$ average time** without sorting the whole array!
2. **Sort Colors / 3-Way Quick Sort (LeetCode #75)**:
   The **Dutch National Flag** algorithm partitions an array into three regions (`< pivot`, `=== pivot`, `> pivot`) in a single $\mathcal{O}(N)$ pass—solving Quick Sort's duplicate-element slowdown.
3. **Introsort (C++ `std::sort`)**:
   Production libraries combine **Quick Sort** (for speed), **Heap Sort** (fallback if recursion depth exceeds $2 \log N$ to guarantee $\mathcal{O}(N \log N)$ worst-case), and **Insertion Sort** (for small subarrays $N \le 16$).
