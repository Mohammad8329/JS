// function countNum(n){
//     if(n === 0){
//         return;
//     }
//     countNum(n - 1);
//     console.log(n);
// }

// countNum(5);


// function sumNum(n){
//     if(n === 0){
//         return 0;
//     }
//     console.log(n)
//     return n + sumNum(n - 1);

// }
// console.log(sumNum(4));

// function revString(str) {
//     // Base case
//     if (str.length ===0  ) {
//         return "";
//     }

//     // Recursive case
//     return str[str.length-1] + revString(str.slice(0,-1));
// }

// console.log(revString("hello"));

// function binarySearch(arr, target) {
//     // Write your code here
//     let low = 0;
//     let high = arr.length - 1;

//     while(low <= high){
//         let mid = Math.floor((low + high) / 2);
//         if(arr[mid] === target){
//             return mid;
//         }else if(arr[mid] < target){
//             low = mid + 1;
//         }else{
//             high = mid -1;
//         }
//     }
//     return - 1;
// }

// console.log(binarySearch([2, 5, 8, 12, 16, 23, 38], 16));
// // Expected output: 4


let n = 5;
for(let i = n -1; 0 < i; i--){
    str = "";
    for(let j = i; j < n; j++){
        if(i <= j){
            str += "*";
        }else{
            str += " ";
        }
    }
    console.log(str);
}