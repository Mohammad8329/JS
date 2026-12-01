let arr = [2, 5, 1, 9, 8, 4, 3, 7, 6];

function makePiv(low, high, arr) {
    let pivot = arr[high];
    let i = low;
    let j = high - 1;

    while (i <= j) {
        if (arr[i] <= pivot) {
            i++;
        } else if (arr[j] > pivot) {
            j--;
        } else {
            // arr[i] > pivot and arr[j] <= pivot: swap both
            [arr[i], arr[j]] = [arr[j], arr[i]];
            i++;
            j--;
        }
    }

    // Place the pivot at index i (between smaller and larger elements)
    [arr[i], arr[high]] = [arr[high], arr[i]];

    return i; // Return the pivot's final index
}

let pivotIdx = makePiv(0, arr.length - 1, arr);
console.log("Array:", arr);
console.log("Pivot 6 is at index:", pivotIdx);
// Output: [ 2, 5, 1, 3, 4, 6, 8, 7, 9 ], Pivot at index: 5


function quicksort(i,j,arr){
    let myp = makePiv(i, j, arr);
    if(i < myp-1){
        quicksort(i,j,arr);
    }
    if(myp < j, arr){
        quicksort(low, high, arr);
    }
    return arr;
}

console.log(quicksort(0,arr.length - 1, arr));