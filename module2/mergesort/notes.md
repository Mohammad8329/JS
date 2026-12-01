# Merge Sort: Complete Guide & Notes (Module 2)

**Merge Sort** is an efficient, general-purpose, comparison-based sorting algorithm based on the **Divide and Conquer** algorithmic paradigm. Invented by John von Neumann in 1945, it is one of the most respected algorithms in Computer Science due to its guaranteed $\mathcal{O}(N \log N)$ worst-case time complexity and its **stability**.

---

## 📌 Master Algorithm Reference Table

| Property | Value / Status | Description |
| :--- | :---: | :--- |
| **Paradigm** | **Divide and Conquer** | Divides problem into subproblems, solves recursively, and combines results |
| **Best-Case Time Complexity** | $\mathcal{O}(N \log N)$ | Occurs even when the array is already sorted |
| **Average-Case Time Complexity** | $\mathcal{O}(N \log N)$ | Typical random array permutation |
| **Worst-Case Time Complexity** | $\mathcal{O}(N \log N)$ | Reverse sorted or pathological input |
| **Auxiliary Space Complexity** | $\mathcal{O}(N)$ | Extra temporary storage required during the merge step |
| **Call Stack Space** | $\mathcal{O}(\log N)$ | Maximum depth of the recursion tree |
| **Stability** | **Yes (Stable)** | Maintains relative order of equal elements (when `left[i] <= right[j]`) |
| **In-Place?** | **No** | Standard implementation requires $\mathcal{O}(N)$ auxiliary memory |
| **Primary Use Case** | Large datasets, Linked Lists, External Sorting | Predictable performance; ideal where memory overhead is acceptable |

---

## 1. Core Intuition: The Divide & Conquer Paradigm

Merge Sort operates on three fundamental stages:

```mermaid
flowchart TD
    A["1. DIVIDE: Split array into two halves at mid"] --> B["2. CONQUER: Recursively sort each half until size <= 1"]
    B --> C["3. COMBINE: Merge the two sorted halves into a single sorted array"]
```

1. **Divide**: Find the midpoint of the current array segment and slice it into two halves: Left and Right.
2. **Conquer**: Recursively call `mergeSort` on the Left half and the Right half until reaching the **Base Case** (an array of 0 or 1 element is inherently sorted).
3. **Combine (Merge)**: Take the two individually sorted halves and stitch them together into one unified sorted array using a **Two-Pointer** technique.

---

## 2. Step 1: The Merge Subroutine (Two-Pointer Technique)

The engine driving Merge Sort is the **Merge function**. Given two already-sorted arrays, it combines them in linear time $\mathcal{O}(N)$.

### How the Two Pointers Work
- Pointer `i` tracks the current element in the `left` array.
- Pointer `j` tracks the current element in the `right` array.
- In each step, compare `left[i]` with `right[j]`. Push the smaller value into `result` and increment that pointer.
- Once one array is exhausted, flush all remaining elements of the other array into `result`.

### Dry Run Table: Merging `[3, 8]` and `[4, 5]`

| Step | Pointer `i` | Pointer `j` | Comparison (`left[i]` vs `right[j]`) | Action Taken | Result Array |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **Start** | `0` (`3`) | `0` (`4`) | `3 <= 4` (True) | Push `left[0]`, `i++` | `[3]` |
| **1** | `1` (`8`) | `0` (`4`) | `8 <= 4` (False) | Push `right[0]`, `j++` | `[3, 4]` |
| **2** | `1` (`8`) | `1` (`5`) | `8 <= 5` (False) | Push `right[1]`, `j++` | `[3, 4, 5]` |
| **Exhaust**| `1` (`8`) | `2` (End) | `right` finished | Flush remaining `left[1]` | `[3, 4, 5, 8]` |

---

## 3. Visual Recursion & Merge Tree

For an input array `[38, 27, 43, 3, 9, 82, 10]`:

```mermaid
graph TD
    subgraph DIVIDE_PHASE ["Divide Phase (Splitting Down)"]
        L0["[38, 27, 43, 3, 9, 82, 10]"]
        L1A["[38, 27, 43, 3]"]
        L1B["[9, 82, 10]"]
        L2A["[38, 27]"]
        L2B["[43, 3]"]
        L2C["[9, 82]"]
        L2D["[10]"]
        L3A["[38]"]
        L3B["[27]"]
        L3C["[43]"]
        L3D["[3]"]
        L3E["[9]"]
        L3F["[82]"]

        L0 --> L1A
        L0 --> L1B
        L1A --> L2A
        L1A --> L2B
        L1B --> L2C
        L1B --> L2D
        L2A --> L3A
        L2A --> L3B
        L2B --> L3C
        L2B --> L3D
        L2C --> L3E
        L2C --> L3F
    end

    subgraph MERGE_PHASE ["Merge Phase (Combining Back Up)"]
        M2A["[27, 38]"]
        M2B["[3, 43]"]
        M2C["[9, 82]"]
        M1A["[3, 27, 38, 43]"]
        M1B["[9, 10, 82]"]
        M0["[3, 9, 10, 27, 38, 43, 82]"]

        L3A & L3B --> M2A
        L3C & L3D --> M2B
        L3E & L3F --> M2C
        M2A & M2B --> M1A
        M2C & L2D --> M1B
        M1A & M1B --> M0
    end
```

---

## 4. Implementation 1: Clean Functional Approach (`.slice()`)

This version matches the curriculum in [`merge.js`](file:///d:/Acciojobs/JS/module2/mergesort/13-11-2026/merge.js). It is clean, readable, and intuitive for interviews and concept mastery.

```javascript
/**
 * Merges two sorted arrays into one sorted array.
 * @param {number[]} left 
 * @param {number[]} right 
 * @returns {number[]}
 */
function merge(left, right) {
    let result = [];
    let i = 0;
    let j = 0;

    // Compare elements from left and right arrays
    while (i < left.length && j < right.length) {
        // Use <= to ensure algorithm stability
        if (left[i] <= right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    // Flush any leftover elements from the left array
    while (i < left.length) {
        result.push(left[i]);
        i++;
    }

    // Flush any leftover elements from the right array
    while (j < right.length) {
        result.push(right[j]);
        j++;
    }

    return result;
}

/**
 * Recursive Merge Sort using array slicing.
 * @param {number[]} arr 
 * @returns {number[]}
 */
function mergeSort(arr) {
    // Base Case: Arrays with 0 or 1 element are already sorted
    if (arr.length <= 1) {
        return arr;
    }

    // Divide: Find mid and split array
    const mid = Math.floor(arr.length / 2);
    const leftHalf = arr.slice(0, mid);
    const rightHalf = arr.slice(mid);

    // Conquer & Combine: Sort both halves and merge
    return merge(mergeSort(leftHalf), mergeSort(rightHalf));
}

// Example Execution
const input = [38, 27, 43, 3, 9, 82, 10];
console.log(mergeSort(input)); 
// Output: [3, 9, 10, 27, 38, 43, 82]
```

---

## 5. Implementation 2: In-Place Index-Based Approach

For performance-critical code or competitive programming, allocating multiple `.slice()` copies creates Garbage Collection overhead. Tracking indices (`start`, `mid`, `end`) mutates the original array in place using a single shared helper array:

```javascript
/**
 * Merges two sorted subarrays arr[start...mid] and arr[mid+1...end]
 */
function mergeSubarrays(arr, start, mid, end) {
    let temp = [];
    let i = start;
    let j = mid + 1;

    // Merge both halves into temp array
    while (i <= mid && j <= end) {
        if (arr[i] <= arr[j]) {
            temp.push(arr[i]);
            i++;
        } else {
            temp.push(arr[j]);
            j++;
        }
    }

    while (i <= mid) {
        temp.push(arr[i]);
        i++;
    }

    while (j <= end) {
        temp.push(arr[j]);
        j++;
    }

    // Copy sorted elements back into original array
    for (let k = 0; k < temp.length; k++) {
        arr[start + k] = temp[k];
    }
}

/**
 * In-place index tracking Merge Sort
 */
function mergeSortRange(arr, start = 0, end = arr.length - 1) {
    // Base case: 1 or fewer elements
    if (start >= end) return;

    // Prevents potential 32-bit integer overflow
    const mid = start + Math.floor((end - start) / 2);

    mergeSortRange(arr, start, mid);        // Sort left half
    mergeSortRange(arr, mid + 1, end);      // Sort right half
    mergeSubarrays(arr, start, mid, end);   // Merge both halves
}

// Example Execution
let numbers = [10, 20, 30, 40, 50, 60, 70, 80, 1, 2, 3, 4, 5, 7, 8];
mergeSortRange(numbers);
console.log(numbers);
```

---

## 6. Mathematical Complexity Analysis

### Time Complexity: Why is it always $\mathcal{O}(N \log N)$?

1. **Tree Depth ($\log_2 N$)**:
   Each recursive step cuts the array size in half ($N \rightarrow N/2 \rightarrow N/4 \rightarrow \dots \rightarrow 1$).
   The height of the recursion tree is:
   $$\text{Height} = \log_2 N + 1$$

2. **Work Per Level ($\mathcal{O}(N)$)**:
   At level $k$, there are $2^k$ subproblems, each of size $N / 2^k$.
   Merging each subproblem takes linear time proportional to its size:
   $$\text{Work at Level } k = 2^k \times \mathcal{O}\left(\frac{N}{2^k}\right) = \mathcal{O}(N)$$

3. **Total Work**:
   $$\text{Total Time} = (\text{Work per Level}) \times (\text{Number of Levels}) = N \times (\log_2 N + 1) = \mathcal{O}(N \log N)$$

### Recurrence Relation (Master Theorem)
The mathematical recurrence is:
$$T(N) = 2T\left(\frac{N}{2}\right) + \mathcal{O}(N)$$
Using the Master Theorem ($a = 2$, $b = 2$, $f(N) = N^1$):
$$\log_b a = \log_2 2 = 1$$
Since $f(N) = \Theta(N^{\log_b a})$, by Case 2 of the Master Theorem:
$$T(N) = \Theta(N \log N)$$

| Case | Time Complexity | Why? |
| :--- | :---: | :--- |
| **Best Case** | $\mathcal{O}(N \log N)$ | Must still split array to single elements and merge back |
| **Average Case** | $\mathcal{O}(N \log N)$ | Standard permutation division and comparisons |
| **Worst Case** | $\mathcal{O}(N \log N)$ | Guaranteed upper bound; no worst-case pivot degradation |

### Space Complexity Breakdown
- **Auxiliary Array Space**: $\mathcal{O}(N)$ elements are stored in temporary arrays during merging.
- **Call Stack Memory**: Maximum recursion depth is equal to tree height: $\mathcal{O}(\log N)$.
- **Total Space Complexity**: $\mathcal{O}(N) + \mathcal{O}(\log N) = \mathcal{O}(N)$.

---

## 7. Deep Dive: Algorithm Stability

An algorithm is **stable** if elements with identical keys appear in the sorted output in the exact same relative order as they were in the input.

### Why Merge Sort is Stable
In the comparison step:
```javascript
if (left[i] <= right[j]) {
    result.push(left[i]);
    i++;
}
```
When `left[i] === right[j]`, choosing `left[i]` first ensures that elements from earlier in the original array stay ahead of duplicate elements from later in the array.

> [!CAUTION]
> If you write `if (left[i] < right[j])` instead of `<=`, when two values are identical, the right-hand element is pushed first. This destroys stability!

---

## 8. Merge Sort vs Other Sorting Algorithms

| Feature | Merge Sort | Quick Sort | Insertion Sort | Bubble / Selection Sort |
| :--- | :---: | :---: | :---: | :---: |
| **Best Time** | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N)$ | $\mathcal{O}(N)$ / $\mathcal{O}(N^2)$ |
| **Average Time** | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N \log N)$ | $\mathcal{O}(N^2)$ | $\mathcal{O}(N^2)$ |
| **Worst Time** | $\mathcal{O}(N \log N)$ *(Guaranteed)* | $\mathcal{O}(N^2)$ *(Bad pivot)* | $\mathcal{O}(N^2)$ | $\mathcal{O}(N^2)$ |
| **Space Complexity** | $\mathcal{O}(N)$ | $\mathcal{O}(\log N)$ | $\mathcal{O}(1)$ | $\mathcal{O}(1)$ |
| **Stable?** | **Yes** | **No** | **Yes** | Bubble: Yes, Selection: No |
| **Best Scenario** | Large arrays, Linked Lists, Stability needed | General-purpose in-memory sorting | Small arrays ($N \le 20$), nearly-sorted data | Academic learning |

---

## 9. Common Pitfalls & Debugging Checklist

- [ ] **Typo in `.length`**: Watch out for spelling mistakes like `right.lenght`. In JavaScript, `right.lenght` evaluates to `undefined`, which silently causes comparisons like `j < undefined` to return `false` and skips loops entirely!
- [ ] **Base Case Check**: Always ensure `if (arr.length <= 1) return arr;` or `if (start >= end) return;`. Omitting this leads to `RangeError: Maximum call stack size exceeded`.
- [ ] **Index Mid Calculation**: In environments where array size could exceed $2^{31} - 1$, avoid `(start + end) / 2`. Prefer `start + Math.floor((end - start) / 2)`.
- [ ] **Forgetting Leftover Elements**: Always include the two cleanup `while` loops after comparing both arrays (`while (i < left.length)` and `while (j < right.length)`).
- [ ] **Stability Maintenance**: Always use `<=` rather than `<` when comparing `left[i]` and `right[j]`.

---

## 10. Classic DSA & Interview Applications

1. **Count Inversions in an Array**:
   An inversion occurs when $i < j$ but $arr[i] > arr[j]$. Modified Merge Sort solves this in $\mathcal{O}(N \log N)$ time instead of brute-force $\mathcal{O}(N^2)$ by counting how many elements jump over during the merge step.
2. **Sort a Linked List (LeetCode #148)**:
   Merge Sort is the preferred algorithm for sorting Linked Lists because finding the mid takes $\mathcal{O}(N)$ with slow/fast pointers, and merging nodes can be done in-place with $\mathcal{O}(1)$ extra memory by adjusting pointer links.
3. **Merge Two Sorted Arrays in $\mathcal{O}(1)$ Space (LeetCode #88)**:
   Three-pointer technique iterating backwards from end of allocated buffer.
4. **External Sorting**:
   When data exceeds RAM capacity (e.g., sorting 50 GB file on 4 GB RAM machine), chunks are sorted in memory, written to disk, and combined using a multi-way external merge sort.
