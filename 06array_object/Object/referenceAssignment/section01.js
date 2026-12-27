// Section 1: 
// Q=1

// let a = 10;
// let b = a;
// b = 20;
// console.log(a);
// console.log(b);

// Q=2

// let first = "Coding";
// let second = first;
// second = "Gita";

// console.log(first);
// console.log(second);

// Q=3

// let isActive = true;
// let status = isActive;
// status = false;
// console.log(isActive);
// console.log(status);

// Q=4

// let score = 50;
// let copy = score;
// copy = 75;
// console.log(score);
// console.log(copy);

// Section 2

// Q=1

// let student = { name: "Vikram", age: 19 };
// let studentCopy = student;

// console.log(student);
// console.log(studentCopy);

// Q=2

// let student = { name: "Vikram", age: 19, course: "JavaScript" };
// let second = student;
// let third = student;
// third.age = 20;
// console.log(student);

// Q=3

// var student = { name: "Vikram", age: 19 };
// var temp = student;
// console.log(temp)

// Q=4

// let student = { name: "Vikram", age: 19, course: "C" };
// let first = student;
// let second = student;
// let third = student;
// first.name = "Rahul";
// second.age = 20;
// third.course = "JavaScript";
// console.log(student);

// Section 3

// Q=1

// let student = { name: "Amit", marks: 70 };
// let copy = student;
// copy.marks = 85;
// console.log(student);
// console.log(copy);

// Q=2

// let person = { name: "Rahul" };
// let anotherPerson = person;
// anotherPerson.name = "Amit";
// console.log(person);
// console.log(anotherPerson);

// Q=3

// let student = { name: "Amit", marks: 70 };
// let copy = student;
// copy = { name: "Rahul", marks: 90 };
// console.log(student);
// console.log(copy);

// Q=4

// let number1 = 10;
// let number2 = number1;
// number2 = 20;

// let object1 = { value: 10 };
// let object2 = object1;
// object2.value = 20;
// console.log(number1, number2);
// console.log(object1, object2);

// Section 4

// Q=1

// let student = { name: "Arvind", marks: 78 };
// let first = student;
// let second = student;
// first.name = "Rahul";
// second.marks = 88;
// console.log(student);

// Q=2

// let s1 = { name: "Arvind", marks: 78 };
// let s2 = s1;
// s1.name = "Amit";
// s2.marks = 90;
// console.log(s1);
// console.log(s2);


// Q=3

// let student = { name: "Arvind", course: "C", marks: 78 };
// let first = student;
// let second = student;
// let third = student;
// first.name = "Rahul";
// second.course = "JavaScript";
// third.marks = 95;
// console.log(student);

// Q=4

// let student = { name: "Arvind", marks: 78 };
// let second = student;
// second.marks = 90;
// console.log(student);
// second = { name: "Rahul", marks: 100 };
// console.log(student);
// console.log(second);

// Section 5

// Q=1

// let profile = { name: "Prakash", course: "JavaScript", marks: 80 };
// let displayProfile = profile;
// displayProfile.marks = 92;
// console.log(profile);
// console.log(displayProfile);


// Q=2

// let studentProfile = { name: "Prakash", course: "JavaScript", marks: 80 };
// let placeOne = studentProfile;
// let placeTwo = studentProfile;
// placeOne.course = "Full Stack";
// placeTwo.marks = 95;
// console.log(studentProfile);

// Q=3

// let profile = { name: "Prakash", course: "JavaScript", marks: 80 };
// let firstReference = profile;
// let secondReference = profile;
// firstReference.name = "Rahul";
// secondReference.marks = 94;
// console.log(profile);

// Q=4

// let mainProfile = { name: "Prakash", course: "JavaScript", marks: 80 };
// let resultDisplay = mainProfile;
// resultDisplay.marks = 96;
// console.log(mainProfile);

// Section 6

// Q=1

// let numbers = [10, 20, 30];
// let copy = numbers;
// copy.push(40);
// console.log(numbers);
// console.log(copy);

// Q=2

// let numbers = [10, 20, 30];
// let copy = numbers;
// copy[0] = 50;
// console.log(numbers);

// Q=3

// let numbers = [10, 20];
// let copy = numbers;
// copy.push(30);
// numbers.pop();
// console.log(numbers);
// console.log(copy);

// Q=4

// let numbers = [10, 20, 30];
// let copy = numbers;
// copy[0] = 50;
// numbers.push(40);
// console.log(numbers);

// Section 7
// Q=1


// let student = { name: "Amit", marks: 70 };
// let copy = { name: student.name, marks: student.marks };
// copy.marks = 90;
// console.log(student);
// console.log(copy);

// Q=2

// let student = { name: "Amit", marks: 70, course: "JavaScript" };
// let copy = {
//     name: student.name,
//     marks: student.marks,
//     course: student.course
// };
// copy.name = "Rahul";
// copy.marks = 95;
// console.log(student);
// console.log(copy);

// Q=3

// let student = { name: "Amit", marks: 70 };
// let referenceCopy = student;
// referenceCopy.marks = 80;
// console.log(student);
// let independentCopy = { name: student.name, marks: student.marks };
// independentCopy.marks = 90;
// console.log(student);
// console.log(independentCopy);

// Q=4

// function copyObject(original) {
//     return { name: original.name, marks: original.marks };
// }

// let student = { name: "Amit", marks: 70 };
// let copy = copyObject(student);

// copy.marks = 95;

// console.log(student);
// console.log(copy);

// Section 9

// Q=1

// let student = { name: "Amit", marks: 70 };
// let wrongCopy = student;
// wrongCopy.marks = 80;
// console.log(student);
// let student2 = { name: "Amit", marks: 70 };
// let correctCopy = { name: student2.name, marks: student2.marks };
// correctCopy.marks = 90;
// console.log(student2);
// console.log(correctCopy);

// Q=2

// let numbers = [10, 20, 30];
// let wrongCopy = numbers;
// wrongCopy.push(40);
// console.log(numbers);
// let correctCopy = [];
// for (let i = 0; i < numbers.length; i++) {
//     correctCopy.push(numbers[i]);
// }
// correctCopy.push(50);
// console.log(numbers);
// console.log(correctCopy);

// Q=3

// let a = { name: "Amit", marks: 70 };
// let b = { name: "Amit", marks: 70 };
// console.log(a === b);


// Q=4

function updateMarks(student) {
    student.marks = 95;
}
let student = { name: "Amit", marks: 70 };
updateMarks(student);
console.log(student);