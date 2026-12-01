function backtrack(index, current,arr){
    //condition
    if(index === 2){
        console.log(current);
        return;
    }

    //take - include
    current.push(arr[index]);

    backtrack(index + 1, current,arr);

    // undo
    current.pop();

    // not take - exclude
    backtrack(index + 1, current);
}

let arr = [1,2];

backtrack(0,[],arr);