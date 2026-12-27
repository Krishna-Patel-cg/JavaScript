// Spread with Arrays


// Q=1

// let arr=[10,20,30]
// let add=[...arr,40]
// console.log(add)


// Q=2

// let frontend = ["HTML", "CSS"]
// let backend = ["Node", "MongoDB"]

// let add=[...frontend,...backend]
// console.log(add)

// Q=3

// let scores = [45, 67, 89, 32, 90];
// let add=[0,...scores,100,"javascript"]
// console.log(add)

// Spread with Objects

// Q=1

// let student = { name: "Arjun", age: 19 }
// let add={...student}
// console.log(add)

// Q=2

// let personal = { name: "Krishna", city: "Ahmedabad" }
// let academic = { branch: "CSE", year: 2 }

// let merge={...personal,...academic}
// console.log(merge)


// Q=3

// let user = { name: "Jenil", age: 20, city: "Surat" }
// let add={...user,age:21,college:"codinggita"}
// console.log(add)


// Spread in Function Calls

// Q=1

// function multiply(a, b, c){
//     return a,b,c
// }
// let num=[2,4,5]
// console.log(...num)

// Q=2

// const scores = [78, 92, 65, 88, 95];
// const highest = Math.max(...scores);
// console.log(highest); 

// Q=3
// function introduce(name, age, city) {
//     console.log(`My name is ${name}, I am ${age} years old and I live in ${city}.`);
// }
// let arr = ["Ashok", 18, "Ahmedabad"];
// introduce(...arr);

// Rest in Function Parameters


// Q=1


// function sumAll(...nums) {
//   let sum = 0;
//   for (let n of nums) sum += n;
//   return sum;
// }
// console.log(sumAll(10, 20, 30, 40));

// Q=2

// function showDetails(firstName, ...otherInfo){
//     console.log(firstName,otherInfo)
// }
// showDetails("ashok",85,"nagaur")

// Q=3

// function calculateAverage(...marks) {
//     if (marks.length === 0) {
//         return 0;
//     }
//     let total = 0;
//     for (let mark of marks) {
//         total += mark;
//     }
//     return total / marks.length;
// }
// console.log(calculateAverage(80, 90, 70)); 


// Rest in Array Destructuring

// Q=1

// let arr=["HTML", "CSS", "JavaScript", "React"]
// let[a,...arrs]=arr
// console.log(a)
// console.log(arrs)

// Q=2

// let colors = ["Red", "Green", "Blue", "Yellow", "Purple"]

// let[a,b,...rest]=colors
// console.log(rest)
// console.log(a,b)


// Q=3


// let names = ["Arjun", "Mahir", "Krishna", "Jenil", "Aryan", "Dev"];
// let [monitor, viceMonitor, ...students] = names;
// console.log("Monitor:", monitor);
// console.log("Vice Monitor:", viceMonitor);
// function addStudents(...extraNames) {
//     students.push(...extraNames);
// }
// addStudents("Rahul", "Mohit", "Rohit");
// console.log("Updated Students:", students);



// Rest in Object Destructuring

// Q=1

// let student = { name: "Arjun", age: 19, branch: "CSE" }

// let {name,...details}=student

// console.log(name,details)

// Q=2

// let product = { id: 101, title: "Laptop", price: 45000, brand: "Dell", rating: 4.5 }

// let{title,price,...details}=product;
// console.log(title,price)
// console.log(details)

// Q=3

// let user = { name: "Krishna", age: 20, city: "Ahmedabad", skills: ["HTML", "CSS", "JS"], college: "CodingGita" }
// let { name, skills, ...profile } = user;
// console.log(name);
// console.log(skills);
// console.log(profile);
// function addSkills(...newSkills) {
//     return [...skills, ...newSkills];
// }
// let updatedSkills = addSkills("Python", "React", "Node.js");
// console.log(updatedSkills);