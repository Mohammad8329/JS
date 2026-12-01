arr = [3,6,8,1,0,9];

function maxcandy(i, arr){
    let n = arr.length;
    if(i >= n) return 0;

    // take
    let myCandy1 = arr[i];
    let myBrotherCandy1 = maxcandy(i+2, arr);
    let res1 = myCandy1 + myBrotherCandy1;

    // didn't take
    let myCandy = 0;
    let myBrotherCandy2 = maxcandy(i+1, arr);
    let res2 = myCandy + myBrotherCandy2;

    return Math.max(res1,res2);
}

let result = maxcandy(0, arr);
console.log(result);