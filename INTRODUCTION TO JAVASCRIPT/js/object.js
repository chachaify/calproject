// Object
// How to make changes to an object
// How to access the object
// Object definition


// const person = {
//     firstName: 'Paul', 
//     lastName: 'James', 
//     age: 23, 
//     course: 'Computer Science',
//  };
//  document.getElementById("demo").innerHTML = "My name is " + person.firstName + " , " + "I studied " + person.course + ". ";

//  How to make changes to an Object
// Using dot notation
// Using bracket notation

// const cars = { brand: 'Ford', model: 'Mustang', year: 1969};
// // making changes using dot notations
// cars.year = 2025;
// console.log(cars);
// document.getElementById("demo2").innerHTML = cars.brand + " " +  cars.model + " " + cars.year; 

// // making changes using bracket notation
// cars["brand"] = "Toyota"

// How to access the object
// In order to access the object, we make use of the object name and the property.

// const person2 = {
//     firstName: 'Paul', 
//     lastName: 'James', 
//     age: 23, 
//     course: 'Computer Science',
//  };

//  document.getElementById("demo3").innerHTML = 
//  "My name is " +  person2["firstName"] + " " + person2.lastName + " " + " a graduate of " + 
//  person2["course"];

//  const person = {
//     firstName: "Gabriel",
//     lastName: "Chibuike",
//     age: 20,
//     height: 1.75,
//  };
//  document.getElementById("demo1").innerHTML = 
//  "My name is " + 
//  person.firstName + 
//  " " +
//  "and my age remains " +
//  person.age +
//  " years old.";

//  passing empty object to a variable
// const cars = {};
// cars.brand = "Mitsubishi";
// cars.color = "red";
// cars.model = "Mustang";
// cars.year = 2023;
// cars.numberplate = "Abc-123";
// document.getElementById("demo3").innerHTML = 
// cars.brand + " " + "with" + " " + "color", + " " + cars.year + " " + "add number plate is"
// +  cars.numberplate;

// // Object Definition using the "new" Keyword

// const person3 = new Object();
// person3.firstName = "Daniel";
// person3.lastName = "Paul";
// person3.age = 22;
// person3.address = "Umuahia";
// document.getElementById("demo4").innerHTML = "My name is " + person3.firstName + " " +
// person3.lastName + " " + "and my age is " + person3.age + "years old"; 

// // Object Method
// const cars2 = {
//    brand: "Toyota",
//    model: "Corola",
//    color: "Red",
//    year: 2007,

// Brand: function () {
//    return cars2.brand + " " + cars2.color + " " + cars2.year
// }
// };

// const person5 ={
//    firstName: "Daniel",
//    lastName: "Paul",
//    age: 22,
//    address: "Umuahia",

// }

// const person ={
//    firstName: "James",
//    age: 70,
//    address: Enugu,
// };

// const x = person;
// x.age =13;
// document.getElementById("demo13").innerHTML=person.age

// alert(person.firstName);

// const details1 ={
//    firstName: "Charity",
//    lastName: "Chintuwa",
//    age: 28,
//    details2: { 
//    gender: "Female",
//    denomination: "Christianity"
//    }
// }
// document.getElementById("demo10").innerHTML= details1.details2.gender;

// const person = {
//    firstName: "John",
//    lastName: "Doe",
//    id: 5566,

//    fullname: function() {
//       return (this.firstName + " " + this.lastName).toUpperCase();
//    },
// };

// How to Display JavaScript Object
// const person2 = { firstName: "Jerry", lastName: "Mike", age: 35};
// document.getElementById("demo13").innerHTML= person2
// // Various ways to Display javaScript Objects

// // Displaying the Object Properties by name

// const person3 = { firstName: "Ifunanya", lastName: "Sylvanus", age: 30};

// document.getElementById("demo14").innerHTML = 
// "My name is " + 
// person3.firstName +
//  " ," + 
//  person3.lastName +
//   " , " +
// person3.age;

// Displaying javaScript object using loop

// const person3 = {firstName: "James", lastName: "Kenneth", age: 24};
// let text1 = " ";
// for (let x in person3) {
//    text1 += person3[x] + " ";
// }
// document.getElementById("demo15").innerHTML = text1;


// // Using Object.values
// const person3 = {
//    firstName: "James", 
//    lastName: "Kenneth",
//     age: 24
// };

// const myArray = Object.values(person3)
// document.getElementById('democ').innerHTML = myArray

// // Object.entries() method
// const fruits = {
//    banana: 200,
//    pawpaw: 300,
//    orange: 400,
//    apple: 500
// }

// let text = "";
// for( let [fruits, amount] of Object.entries(fruits)) {
//    text += fruit + " ," + amount + " <br> "
// }

// // using JSON.stringify
// const person = {
//    Name: "John",
//    lastName: "Doe",
//    age: 40,
//    city: Abuja,
// };
// document.getElementById('demod').innerHTML = JSON.stringify (fruits);

const name = {
   firstName: "Chinyere",
   otherName: "Jennifer",
   lastName: "Okorie",
   age: 38,
   number: "08127901749",
}

let text = " ";
for (let x in name){
   text += name[x] + " ";
}
document.getElementById("demof").innerHTML = text;

// Git
// git is a version-controlled system. ie It can track changes made to your file.
// git hub is an online hosting platform that stores repository online
