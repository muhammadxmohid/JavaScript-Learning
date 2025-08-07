// variables are like a box where we store our data that we need to use or modify later on in our work

// let is used instead of var because var has a greater scope that causes bugs and errors

// This is how we declare a variable :-

let message;

// Declaration means that i have made a box called "message" to store my data in that box

// now initialization means to add data to the box and it is done like this

message = "Hi!";

// here "=" is the assignment operator used to assign values to the variables i.e to add the data to the box
// the data Hi! is written in double quotes as it is a string [in js words are strings (not actual definition its just for understanding)]

// using let variable can be declared and assigned at different times as shown above and also at the time of declaration

let firstName = "Ali";

// we can also add data to the data previously stored in a let variable

// message = `${message} Ahmed`;

// console.log(message); // Hi! Ahmed

// we can also add 2 variables too

message = `${message} ${firstName}`;

// console.log(message);// Hi! Ali

//now a thing that i observed here is this that if i console.log a variable and then manipulate it later on then the variable before its manipulation gets logged

// a variable is initialized and has a value of X
// we console.log that vaiable
// then i change the value from x to a
// now without doing console log again if i run the file the value X gets logged

// variables declared using let have the ability to be reassigned later on

// there is another way of declaring variables that is const
// variables declared with const cannot be reassigned later on and if tried results in an error

const totalMarks = 570;

console.log(totalMarks); // 570

// totalMarks = 550;

// console.log(totalMarks);//TypeError: Assignment to constant variable.
