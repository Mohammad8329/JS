// function calculate(a, b, callback) {
//     let result = a + b;
//     callback(result); // passes the result to whatever callback was provided
// }

// function display(value) {
//     console.log(value);
// }

// function displayAlert(value) {
//     alert(value);
// }

// // You choose how to handle the result by passing the function name:
// calculate(10, 20, display);      // logs to console
// calculate(10, 20, displayAlert); // shows in alert popup


// write a function greeting, using callback function

function greetUser(userName, callback){
    let greeting = userName;
    callback(greeting);
}
function greet(userName){
    console.log(`Hello ${userName}!`);
}

greetUser("mohammad",greet);



//write a call back function to mulitple two numbers

function mulitple(a,b,callback){
    let result = a * b;
    callback(result);
}

function display(num){
    console.log(num);
}

mulitple(7,8,display);