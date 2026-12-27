// ====================================     Spread Operator (Expand / Unpack)   =======================
// ============================================= array  ====================================
/*
let subject=["HTML","JS","Python"]
let allSubject=[...subject]
console.log(subject==allSubject)  //false


let a = [1, 2, 3];
let b = [...a];

// ----------------------------   Merge arrays   -------------------

let arr1 = [1, 2, 3];
let arr2=[4,5,6,7]
let mergeArr=[...arr1,...arr2]
console.log(mergeArr)

// ----------------------------------  Add elements  ----------------------

let fruits=["apple","banana","mango"]
fruits=["guvava",...fruits,"orange"]
console.log(fruits)

// --------------------------------------    String → Array     ----------------

let student="Krishkant"
// console.log(student.split(""))
let studentArr=[...student]
console.log(studentArr)

// ========================================  object ===============================
// ---------------------------------     Copy object    --------------------------------

let student={
    name:"krishna",
    age:19,
    isPass:true
}
let profile={...student}
console.log(profile)

// --------------------------------------  Merge objects  -------------------------

let user1={
    name:"krishna",
    age:19
}
let user2={
    name:"anjalee",
    age:21
}
let both={...user2,user1}
console.log(both)


// ----------------------------------  Add or overwrite properties  ------------------------

let student={
    name:"Krishna",
    age:19
}
let editProfile={...student,age:20,city:"Varanasi",pincode:221311}
console.log(editProfile)

// --------------------------------------  In Function Calls  -------------------------------------

// function sum(a, b, c) {
//   return a + b + c;
// }
// let nums = [10, 20, 30];
// console.log(sum(...nums));
// console.log(Math.max(...[85, 92, 78]));
const getResult=(m1,m2,m3)=>{
    console.log(m1+m2+m3)
}
let marks=[90,96,85,76,82]
getResult(...marks)
console.log(Math.min(...marks))


// =========================================================   Rest Operator (Collect / Group)  ================

let student=["Darshit","Daksh","Darsh","Sham","Om"]
let [s1,s2,s3,...other]=student
console.log(s1,s2,s3,other)
*/
// -----------------------------------  In Object Destructuring  ----------------------

let student = {
  name: "Krishna",
  age: 18,
  branch: "CSE",
  city: "Ahmedabad"
};
let { name, ...details } = student;
console.log(name);   
console.log(details);

// --------------------------------    In Function Parameters   ---------------------------------
const studentInfo=(...student)=>{
    console.log(`The student ${student.join("-")} is _ _ _ _`)
}
studentInfo("Krishna","Anjalee")

// -------------------------------------  First value separate, rest grouped  --------------------
const companyInfo=(f1,f2,...employeees)=>{
    console.log(`${f1} and ${f2} are copany founder and ${employeees.join(",")} are employees`)
}
companyInfo("Krishna","Anjalee","Karan","Dipak","Aviral","Manish")

let findMax=(...nums)=>{    //rest 
    console.log(Math.max(...nums))   //spread
}
findMax(90,98,65,78)


let num=6746743563+""
console.log([...num])