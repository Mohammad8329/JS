// let arr1=[10,20,30,40,500,501,700,1000];
// let arr2=[2,3,4,5,6,7,8,9,900,901,1000];

// let i=0;
// let j=0;
// let result=[];

// while(i<arr1.length && j<arr2.length){
//     if(arr1[i]<arr2[j]){
//         result[result.length]=arr1[i];
//         i++;
//     }else{
//         result[result.length]=arr2[j];
//         j++;
//     }
// }
// while(i < arr1.length) {
//     result[result.length] = arr1[i];
//     i++;
// }
// while(j < arr2.length) {
//     result[result.length] = arr2[j];
//     j++;
// }
// console.log(result);


// let arr = [1, 50, 60, 300, 500, 600, 601, 602, 900, 1000, 2000,2, 3, 4, 5, 6, 7, 602, 900, 10000, 20000, 30000];

// let left = [1, 50, 60, 300, 500, 600, 601, 602, 900, 1000, 2000];
// let right = [2, 3, 4, 5, 6, 7, 602, 900, 10000, 20000, 30000];

// function merge(left, right){
//     let result = [];
//     let i = 0;
//     let j = 0;

//     while(i < left.length && j < right.length){
//         if(left[i] < right[j]){
//             result.push(left[i]);
//             i++;
//         }else{
//             result.push(right[j]);
//             j++;
//         }
//     }

//     while(i < left.length){
//         result.push(left[i]);
//         i++;
//     }

//     while(j < right.length){
//         result.push(right[j]);
//         j++;
//     }

//     return result;
// }

// console.log(merge(left,right));


let arr = [10,20,30,40,50,60,70,80,1,2,3,4,5,7,8];

function merge(arr){
    let res =[];
    let i = 0;
    let p = 7;
    let j = p+1;
    let n = arr.length - 1;

    while(i <= p && j <= n){
        if(arr[i] < arr[j]){
            res.push(arr[i]);
            i++;
        }else{
            res.push(arr[j]);
            j++;
        }
    }
    while(i <= p){
        res.push(arr[i]);
        i++;
    }
    while(j <= n){
        res.push(arr[j]);
        j++;
    }
    return res; 
}

console.log(merge(arr));


function mergeSort(i, j, arr){
    let n = arr.length;
    let i = Math.floor(i + n / 2);
}

// every level  has O(n) and the depth is log n  -> n (log n) -> time complexity
// it takes every element from the array -> O(n) -> space complexity. 
