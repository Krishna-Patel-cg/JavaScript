
// const codingGitaStudents = [
//     ["Jenil", [85, 90, 92]],
//     ["Mahir", [78, 80, 75]],
//     ["Yashvi", [88, 92, 89]]
// ];

// for(let i=0; i<= codingGitaStudents.length-1; i++){
//     let studentName = codingGitaStudents[i][0];
//     let studentMarks = codingGitaStudents[i][1];
//     let total=0
//     for(let j=0; j<=studentMarks.length-1 ; j++){
//         // console.log(studentMarks[j])
//         total += studentMarks[j];
//     }
//     // console.log(studentName, total)
//     let avg = total/studentMarks.length;
//     console.log("Name:", studentName );
//     console.log("Marks: ", studentMarks[0], studentMarks[1], studentMarks[2]);
//     console.log("Total: ", total );
//     console.log("Average :", avg );
//     // console.log(studentName, studentMarks)
// }


/*

// const codingGitaStudents = [
//     ["Jenil", [85, 90, 92]],
//     ["Mahir", [78, 80, 75]],
//     ["Yashvi", [88, 92, 89]]
// ];

// for(let i=0; i<= codingGitaStudents.length-1; i++){
//     let studentName = codingGitaStudents[i][0];
//     let studentMarks = codingGitaStudents[i][1];
//     let total=0
//     for(let j=0; j<=studentMarks.length-1 ; j++){
//         // console.log(studentMarks[j])
//         total += studentMarks[j];
//     }
//     // console.log(studentName, total)
//     let avg = total/studentMarks.length;
//     console.log("Name:", studentName );
//     console.log("Marks: ", studentMarks[0], studentMarks[1], studentMarks[2]);
//     console.log("Total: ", total );
//     console.log("Avearge :", avg );
//     // console.log(studentName, studentMarks)
// }


// // Loop through each student
// // Calculate total and average
// // Print:
// //     Name: ______
// //     Marks: __ __ __
// //     Total: __
// //     Average: __

/*
const attendance = [
    ["Jenil", ["P", "P", "A", "P", "P"]],
    ["Mahir", ["P", "A", "P", "P", "A"]],
    ["Yashvi", ["P", "P", "P", "P", "P"]],
    ["Arjun", ["A", "A", "P", "P", "A"]]
];
let highestAttendence = 0;
let topAttendence = ""
for(let i=0; i<=attendance.length-1; i++){
    let stName = attendance[i][0];
    let stAttendence = attendance[i][1];
    let c1=0
    let c2=0;
    for(let j=0; j<=stAttendence.length-1; j++){
        stAttendence[j]=="P" ? c1++ : c2++;
    }
    let attPercentage = (c1/(c1+c2)) * 100;
    if(attPercentage>highestAttendence){
        highestAttendence = attPercentage
        topAttendence = stName;
    }
    let status = attPercentage>=75 ? "Good" : "Low attendence";
    console.log("Name", stName);
    console.log("Present", c1);
    console.log("Absent", c2);
    console.log("Attendance", attPercentage);
    console.log("Status", status);
    console.log("----------------")
}

console.log("Highest Attendence =>", topAttendence)
// Tasks:

// Loop through each student.
// Count total Presents and Absents.
// Calculate attendance percentage.



// Print in this format:
// Name: Jenil
// Present: 4
// Absent: 1
// Attendance: 80%
// Status: Good
// Status rule:
// ≥ 75% → Good
// < 75% → Low Attendance
// Bonus: Print the name of the student with highest attendance.





// -------------------------  Push  ----------------------


let arr = [1, 2, 3, 4, 5];
arr.push(6);
console.log(arr); // Output: [1, 2, 3, 4, 5, 6]
*/
// let arr2=[10,20,30,]
// let updateLenth=arr2.push(40,50);
// console.log(arr2,updateLenth); 


// let name=["krishna","karan","dipak"]
// let lengthname=name.push("dipak","manish","")
// console.log(name,lengthname);


// let arr3=[10,20,30,]
// let updateLenth=arr2.push(,);
// console.log(arr2,updateLenth); 


// ----------------------------------- Pop  ----------------------
// let num=[1,2,3,4,5]
// num.pop();
// g(num);
// num.shift() 
// console.log(num);

// ---------------------------------------- Unshift  ---------------

// let num2=[2,3,4]
// num2.unshift(1);
// console.log(num2.unshift(1));
// console.log(num2);

// let num2=[2,3,4]
// num2.unshift(1,5);
// console.log(num2.unshift());
// console.log(num2);


// ---------------------------------------- Shift  ---------------

// let num2=[2,3,4,5,6,7,8]
// num2.shift(4);                           //first element remove
// // console.log(num2.shift());  
// console.log(num2);


// ------------------------------------ indexOf ----------------------------
// let num3=[10,20,30,40,50]
// let index=num3.indexOf(37);
// console.log(index);
  

// let fruit=["Mango","Banana","Orange","Apple","Grapes"]
// console.log(fruit.indexOf("Apple"));

// ------------------------------------ lastIndexOf ----------------------------
// let num=[1,2,3,4,5,6,3,7]
// num.lastIndexOf(3);
// console.log(num.lastIndexOf(3));


// ------------------------------------ includes ----------------------------
// let fruit=["Mango","Banana","Orange","Apple","Grapes"]
// console.log(fruit.includes("Apple"));     //true
// console.log(fruit.includes("apple"))      //false
/*
let friends=["Kara","Dipak","Manish","Aviral"]
console.log(friends.includes("Manish"))          //true

const email="krishnapatelaaaa@gmail.com";
let isPresent=email.includes("z");
console.log(isPresent);               //false
*/
// ------------------------------- reverse ----------------------------

// const arr=[1,2,3,4,5]
// console.log(arr)
// arr.reverse();
// console.log(arr)

// ------------------------------- sort() ----------------------------

// var students = ["Arjun", "Jenil", "Mahir", "Krishna"];
// students.sort();
// console.log(students);


// var nums = [10, 2, 5];
// nums.sort(); 
// console.log(nums); 

// const arr = [1,2,12,3,4,5]
// arr.sort(function(a,b){return a-b})    // second method arr.sort((a,b)=>a>b?:-1)
// console.log(arr)   //Assending Order

// const arr = [1,2,12,3,4,5]
// arr.sort(function(a,b){return b-a})    // second method arr.sort((a,b)=>a>b?-1:1)
// console.log(arr)   //Dissending Order
// ------------------------------- join() ----------------------------
/*
var subjects = ["HTML", "CSS", "JavaScript"];
var s = subjects.join(" - ");
console.log(s); // HTML - CSS - JavaScript

var subjects = ["HTML", "CSS", "JavaScript"];
var s = subjects.join();
console.log(s); // HTML,CSS,JavaScript

var subjects = ["HTML", "CSS", "JavaScript"];
var s = subjects.join(" | ");
console.log(s); // HTML | CSS | JavaScript

var subjects = ["HTML", "CSS", "JavaScript"];
var s = subjects.join("");
console.log(s); // HTMLCSSJavaScript
*/
// ------------------------------- concat ----------------------------
/*
var arr1 = [1, 2];
var arr2 = [3, 4];
var result = arr1.concat(arr2);
console.log(result);

var arr1 = [10, 20];
var arr2 = [30, 40];
var arr3 = [50, 60];
var result = arr2.concat(arr1,arr3);
console.log(result);

// -------------------------------slice()---------------------------
// let nums = [10,20,30,40,50]
// let changeArr=nums.slice(1,4)
// console.log(changeArr)

// -------------------------------splice()---------------------------
// add and remove element
// array.splice(startIndex, deleteCount, item1, item2, ...)

// let arr=[10,20,30,40,50,60]
// arr.splice(1,3)
// console.log(arr)

// let arr=[10,20,30,40,50,60]
// arr.splice(1,3)
// console.log(arr)

/*
let nums = [2,3,5,7,9,11,13,15,17]
// nums.splice(3,4,19,21,23)
nums.splice()
console.log(nums)


let arr = [1,4,25,23]
arr.splice(2,0,9,16)
console.log(arr)
*/

// -------------------------------fill()---------------------------
// var arr = [1, 2, 3, 4];
// arr.fill(0);
// console.log(arr);             // [0, 0, 0, 0]


// var arr = [1, 2, 3, 4];
// arr.fill(0,1,3);
// console.log(arr);             // [ 1, 0, 0, 4 ]
// console.log()





// let orders = [
//   {
//     or1: [
//       { name: "Laptop", price: 50000, qnt: 1 },
//       { name: "Mouse", price: 500, qnt: 2 }
//     ]
//   },
//   {
//     or2: [
//       { name: "Mobile", price: 20000, qnt: 2 },
//       { name: "Headphone", price: 2000, qnt: 1 }
//     ]
//   },
// ];

// let total = 0;

// for (let i = 0; i < orders.length; i++) {
//   const items = Object.values(orders[i])[0]
// //   console.log(orders[i])
//   console.log(items)
//   for (let j = 0; j < items.length; j++) {
//     total += items[j].price * items[j].qnt
//   }
// }
// console.log(total);



const em=[
    {name:"Karan",department:"IT"},
    {name:"Karan",department:"IT"},
    {name:"Karan",department:"CC"},
    {name:"Karan",department:"IT"},
    {name:"Karan",department:"CC"},
    {name:"Karan",department:"IT"},
    {name:"Karan",department:"IT"},
]
count=0
for (let i=0;i<=em.length-1;i++){
    let dd=em[i]
    if (undefined==em.department[0]){

    }
    else{
        count+=1
    }
}
console.log(count)