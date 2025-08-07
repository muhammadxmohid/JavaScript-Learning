// Task 1 : Greeting Builder

let userName = "Mohid";
let greeting = "Hello";

greeting = `${greeting} ${userName}`;

console.log(greeting);

// Task 2: Age Checker

// let age = Number(prompt("Enter Your Age :").trim());

// if (isNaN(age)) {
//   console.log("Please enter a valid number");
// } else if (age >= 18) {
//   console.log("You are an adult");
// } else {
//   console.log("You are a minor");
// }

// Task 3: Marks & Percentage

let obtainedMarks = 470;
const totalMarks = 570;

let percentage;
percentage = ((obtainedMarks / totalMarks) * 100).toFixed(3);

console.log(percentage);
