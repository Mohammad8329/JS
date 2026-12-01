// let arr = ['cat','bat','ball','tac','act','tab'];

// let str3 = 'cat';

// function checkAnagram(str1, str2){
//     let s1 = str1.split('').sort().join('');
//     let s2 = str2.split('').sort().join('');

//     if(s1 === s2) return str1;
//     return false;
// }

// function checkAllAnagram(str3, arr){
//     let isCheck = true
//     for(let i = 0; i < arr.length; i++){
//         let func = checkAnagram(arr[i],str3);
//         if(func){
//             console.log(arr[i]);
//             isCheck = false;
//         }
//     }
//     if(isCheck){
//         console.log(-1);
//     }

// }

// function solve()


let map = new Map();

for(let i = 0; i < arr.length; i++){
    // key -> string & value -> array of string
    let key = arr[i].split('').sort().join('');
    if(map.has(key)){
        map.get(key).push(arr[i]);
    }else{
        map.set(key,[arr[i]]);
    }
}

let q = ['cat','bat'];
for(let x of q){
    // x -> sort x -> check if sorted x exists as key in map -> if yes print the value corresponding to that key otherwise print -1.
    let sx = x.split('').sort().join('');
    if(map.has(sx)){
        let res = map.get(xs);
    }else{
        
    }
}