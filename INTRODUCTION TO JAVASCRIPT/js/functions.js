const honda = {
    name: "Accord",
    Year: 2021,
    New: false,
    
}

// Global scope is a variable that is declared outside the block
// let name = "Paul";
// function myFun(){
//     console.log(name);
// }
// myFun();
// console.log(name);

// Hoisting
let myName = myFun();
let name = "Paul";
function myFun(){
}
console.log(name);

// Anonymous function: This is a function that doesn't have name.
// function multiply(a,b){
//     return a*b;
// }
// console.log(multiply(5,3));

// let multiply = function(a,b){
//     return a*b;
// }
// console.log(multiply(5,3));

let multiply = function(a,b){
    // return a*b;
    console.log(a*b);

};
(multiply(5,3));

// Arrow Function
// let add =(x,y)=>{
// console.log(x+y);
// };
// add (4, 5);
// let add = (x,y)=>
//     console.log+(x+y);
// add(4,5)

let add = (x, y)=> x +y;
console.log(add(4, 5));



