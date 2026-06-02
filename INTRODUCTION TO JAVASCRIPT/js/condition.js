// Conditional statement is used to subject a thing to a particular task
// Types of Conditional Statement
// if
// else
// else if
// switch statement

// if
// if statement is a conditional statement use if the condition is true
// if (condition){
        // code 
// }

if (7 < 4){

    alert("Yes! 7 is less than 4");
}
else{
    alert ("No! 7 is not less than 4");
}

let result;
if(7 < 4){
    result = "Yes! 7 is not less than 4"
}
else{
    result = "No! 7 is not less than 4"
}
console.log(result);
document.getElementById("demo").innerHTML = result;

// else if
let hourOfTheDay = 24;
let greet;
if(hourOfTheDay < 11){
    greet = "Good afternoon";
}
else if(hourOfTheDay <24){
    greet = "Good Morning"

}
else if (hourOfTheDay < 16){
    greet = "Good afternoon"
}
else if (hourOfTheDay <24){
    greet = "Good evening"
}
console.log(greet);
document.getElementById("demo2").innerHTML = result;

// Switch Statement: It makes use of alternative block code
// switch (key){
        // case value:
        // break;
// default:
// break
// }

let fruit = 'Banana';
let fav_fruit;
switch (fruit){
    case 'Banana':
        fav_fruit = 'My favourite fruit is Banana';
        break;


case 'Apple':
    fav_fruit = 'My favourite fruit is Apple';
    break;

    case 'Orange':
    fav_fruit = 'My favourite fruit is Orange';
    break;

    case 'kiwi':
    fav_fruit = 'My favourite fruit is Kiwi';
    break;
    default:
        case 'Pineapple':
            fav_fruit = 'My favourite fruit is Pineapple but not listed';
            break;
            console.log(fav_fruit);
            
}