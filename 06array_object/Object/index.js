// const marks = [98,94,82];
/*

const marks = {
    Python :98,
    JavaScript:94,
    HTML:82
}
console.log(marks)

const student = {
    name:"Krishna Patel",
    Age:19,
    isStudent:true,
    marks:[94,82,85],
    address:{
        city: "Varanasi",
        pincode:221311,
    },
    greet:function(){
        return "Hello everyone"
    }
}
console.log(student.name)
console.log(student.address)
console.log(student.greet)






const car = {
    name:"Tesla",
    model:"Roadster",
    year:2026
}
console.log(car)


const emp = {
    name:"Krishna",
    id:111,
    isPresent:true,
    skills:["HTML","CSS","Js","Python"],
    address:{
        city:"Delhi",
        pincode:352745,
    },
    details : function(){
        return this.name + "is working from 2026"
    }
}
console.log(emp.details())
console.log(emp)


const std={
    name:"Krishna Patel",
    age:19,
    city:"Varanasi"
}
console.log(std)


const product = {
    name:"Laptop",
    price:103000,
    inStock:True
}
console.log(product)


// Creating Objects

-------------------------------------------------------------------
// 1. Object Literal

const product = {
    name:"Laptop",
    price:103000,
    isStock:True,
}
console.log(product)
-------------------------------------------------------------------
// 2. Using new object

const student = new Object();
student.name = "krishna";
student.age=19;
student.marks=84;
console.log(student)
devfest


// ------------------------------------------------------------------
// 3.Constructor function

function student(name,age,course){
    this.name = name;
    this.age = age;
    this.course =course
}
let student1 = new student("Krishna",19,"Btech")
let student2 = new student("Karan",20,"Bsc")
let student3 = new student("Anjalee",22,"MBBS")
console.log(student1,student2,student3)


let book1 = {
    name:"Pysics",
    year:2026
}
console.log(book1)

// 1.  Dot Notation

let book2 = {
    name:"Math",
    year:2026
}
console.log(book2.name)
console.log(book2)


// 2. Bracket notation 

// let book2 = {
//     name:"Math",
//     year:2026
// }
// console.log(book2["name"],(book2["year"]));






const student = {
    name:"Krishna Patel",
    "last name":"Patel",
    email:"krishnapatelaaaa@gmail.com"
}
console.log(student.email)




function car(brand,year){
    this.brand = brand,
    this.year = year
}

let car1 = new car("Tata",2000)
console.log(car1)


//push


const student = {
    name : "Krishna",
    age : 19
}
student.course="CSE"
student["total percentage"] = 78
let key="behaviour"
student[key]="Good"
student["email"]="krishnapatelaaaa@gmail.com"
console.log(student)



let student = {
    name:"Krishna",
    age:19,
    city:"varanasi"
};
console.log(student)
student.age=20;
student["name"]="Anjalee";
console.log(student.name)

//Deleting


const student = {
    name: "Sneha",
    age: 18,
    course: "CSE"
};

delete student.age;
console.log(student);

// Objects Can Store Anything

const course = {
    title: "JavaScript",
    duration: 30,
    topics: ["Basics", "Functions", "Scope", "Arrays"],
    instructor: {
        name: "Vikram",
        experience: 12
    },
    getInfo: function() {
        return this.title + " by " + this.instructor.name + "cover topics => " +this.topics;
    }
};

console.log(course.getInfo());




const person = {
  firstName: "Aarav",
  lastName: "Sharma",
  getFullName: function () {
    return this.firstName + " " + this.lastName;
  },
};

console.log(person.getFullName());


const person = {
  firstName: "Krishna",
  lastName: "Patel",
  age: 19,
  getFullName: function () {
    return this.firstName + " " + this.lastName;
  },
  isAdult: function () {
    if (this.age >= 18) {
      return true;
    }else{
        return false;
    }
  },
};

console.log(person.getFullName());
console.log(person.isAdult());
// person.age = 16;
// console.log(person.isAdult());
// // person.age = 18;
// console.log(person.isAdult());     



// for loop

let data={
    name:"krishna",
    age:19,
    city:"varanasi"
}
for (let key in data){
    console.log(key," => data[key")
}


const student = {
    name:"krishna",
    age:19,
    course:"B-tech",
    college:"SU"
}
let count =0;
for (let i in student){
    console.log(i," <=> ",student[i])
    count++
}
console.log(count)




const product = {
    name:"Samsung galaxy f15 5g",
    color:[
        "red",
        "Orange",
        "black"
    ],
    manufacturer:{
        name:"Samsung private limited",
        country:"South Korea"
    },
    details(){
        return this.name + " is manufactured by " +this.manufacturer.name
    }
}
console.log(product.manufacturer.country)
console.log(product.details())


let person = {
    name:"Krishna Patel",
    address:{
        city:"Varanasi",
        pincode:221311
    },
    email:["krishnapatelaaaa@gmail.com","krishna.p.ptel.cg@mail.com"]
}
console.log(person.address.city)

for (let i in person.address){
    console.log(i," => ",person.address[i])
    console.log(person.email[0])
}
    

const cart = [
    {name:"Samsang",price:13999},
    {name:"Apple iPhone",price:79999},
    {name:"Google Pixel",price:49999}
]
for (let i=0;i<cart.length;i++){
    console.log(cart[i].name,"=>",cart[i].price)
}

const students = [
    { name: "Krishna Patel", Marks: 98 },
    { name: "Anjalee Patel", Marks: 97 },
    { name: "Karan Kumar", Marks: 86 },
    { name: "Dipak", Marks: 81 }
];

let highest = 0;
let topper = "";

for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
    let studentData = students[i];

    if (studentData.Marks > highest) {
        topper = studentData.name;
        highest = studentData.Marks;
    }
}

console.log(topper, highest); 

const profile={
    username:"Krishna",
    age:19,
    city:"Varanasi"
}
console.log("Password" in profile)
console.log("age" in profile)
console.log(profile.hasOwnProperty("email"))

let keys = Object.keys(profile)
let value = Object.values(profile)
let entries=Object.entries(profile)
console.log(entries)
console.log(keys)
console.log(value)


const teacher={
    name:"Gaurav",
    subject:"English",
    college:"SAPS",
    salary:40000
}
let key = Object.keys(teacher)
let value = Object.values(teacher)
let entrie = Object.entries(teacher)
console.log(key)
console.log()
console.log(value)
console.log()
console.log(entrie)




const model={
    name:"Samasung galaxy 25 ultra",
    price:150000,
    discount:10,
    caluculatePrice : function(){
    let finalPrice=this.price-(this.price*(this.discount/100))
    return finalPrice
}
}
caluculatePrice()
console.log(finalPrice)



let a=10;
let b=a;
b=15
console.log(a)

let a={
    name:"Krishna"
}

let b=a;
b.name="Anjalee"
console.log(b.name)



let a=[1,2,3,]
let b=a;
b[1]=20
console.log(b)


let student1={
    name:"Krishna",
    age:19
}
let student2=student1
student2.name="Anjalee"
student2["Mobile-Number"]=7398924004
student2.city="Varanasi"
console.log(student1)



let arr=["India","USA","UK","UAE"]
let arr1=arr
arr1[1]="Japan"
console.log(arr)

let s1={
    name:"Krishna",
    age:19
}
let s2={}
s2.name="Anjalee"
console.log(s1)
console.log(s2)

let s1={
    name:"Krishna",
    age:19
}
let s2={...s1}
s2.name="Anjalee"
console.log(s1)
// console.log(s2)

// -------------------------------------Premitive -----------------

let a=87
let b=a
b=20
console.log(b)

// ------------------------------------------ Non premitive -----------------------

const a={
    name:"Krishna"
}
let b=a;
b.name="Anjalee"
console.log(a)

const a = ["Krishna","Karan","Dipak"]
let b=a;
b[2]="Aviral"
console.log(a)
b.sort()
console.log(a)


// ---------------------------------- . Call by Value   -----------

function greet(name){
    name:"Krishna"
}
let user="Anjalee"
greet(user)
console.log(user)

function test(b){
    b=20
}
let a=10
test(a)
console.log(a)

// ------------------------------------------- Call by Reference (Call by Sharing)---------------------



function greet(student){
    student.name="Krishna"  //change refrence in user
}
let user={
    name:"Karan"
}
greet(user)
console.log(user)


function test(arr){  //call by sharing / call by reference
    arr[2]=99
    arr.push(60)
}
let nums=[10,20,30]
test(nums)
console.log(nums)



// ---------------------------------------------  Immutability in JavaScript          --------------------

let greet= "Hello"
// greet[0]="h";
let newS ="h"+greet.slice(1,5)
console.log(greet,newS)  //can not be change

let pet ="cat"
let cp=pet.toUpperCase()
console.log(cp)


// ---------------------------------------------  Mutability in JavaScript          --------------------

let arr=[1,2,3,4,5]
Object.freeze(arr)
arr[2]=20
console.log(arr)

let a={
    name:"Krishna"
}
Object.freeze(a)
a.name="Karan"
console.log(a)



// -------------------------------  Object.assign()  --------------------------

var s1 = { name: "Chirag", marks: 82 ,age:20};
var s2 = {age:21}
// const s12=Object.assign(s1,s2)
Object.assign(s1,s2)
console.log(s1); 


// ---------------------------------- Object.hasOwn()  ------------------------------

const student={
    name:"Krishna",
    age:19
}
console.log(Object.hasOwn(student,"age"))
console.log(Object.hasOwn(student,"address"))

// --------------------------------------  Copying Objects & Arrays  ----------------

let s1={
    name:"Krishna",
    age:19
}
let s2=Object.assign({},s1)
s2.name="Anjalee"
console.log(s2,s1)


// ------------------------------------    Using Spread Operator  -----------------

let s1={
    name:"Krishna",
    age:19
}
let s2={...s1}
s2.name="Anjalee"
console.log(s2,s1)

let s1={
    name:"Krishna",
    age:19
}
let s2={}
s1.age=s2.age
s2.age=23

console.log(s2,s1)


// ---------------------------------------------   Coping array ------------------------

let arr1 = [10, 20, 30];
// var arr2 = [40, 50, 60];
// let arr2=arr1.slice()
let arr2=[...arr1]     
arr2[1]=98
console.log(arr1, arr2)

let arr3 = [10, 20, 30];
let arr4=[]
for(let i of arr3){
    arr4.push(i)
}
arr3[1]=50
console.log(arr3,arr4)



// ------------------------------------  (JSON)  JavaScript Object Notation.  ---------------------

const user={
    name:"krishna",
    age:19,
    email:"krishna.p.patel.cg@gmail.com",
    address:{
        city:"Varanasi",
        pincode:21311
    },
    greeting:function(){
        console.log("Hello")
    },
    isAdult:undefined
}
let JSNOd=JSON.stringify(user)  //{"name":"krishna","age":19,"email":"krishna.p.patel.cg@gmail.com","address":{"city":"Varanasi","pincode":21311}}
console.log(JSNOd)
const userJSONstr=`{
    "name":"krishna",
    "age":19,
    "email":"krishna.p.patel.cg@gmail.com",
    "address":{
        "city":"Varanasi",
        "pincode":21311
    },
    "isAdult":null
}`
// -------------------------------------------- JSON.stringify()  ---------------------
let profile = {
    name:"krishna",
    age:16,
    isStudent:true
}
let JSNOdata=JSON.stringify(profile)
console.log(JSNOdata)



let user=`{"name":"krishna","age":19,"email":"krishna.p.patel.cg@gmail.com","address":{"city":"Varanasi","pincode":21311}}`
let userJs=JSON.parse(user)
console.log(userJs)

// output  

// {
//   name: 'krishna',
//   age: 19,
//   email: 'krishna.p.patel.cg@gmail.com',
//   address: { city: 'Varanasi', pincode: 21311 }
// }



const s1={
    name:"Krishna",
    address:{
        city:"Varanasi"
    }
}
// let s2={...s1}       //shallow copy   { name: 'Krishna', address: { city: 'Ahmdabad' } } { name: 'Anjalee', address: { city: 'Ahmdabad' } }
let s2=JSON.parse(JSON.stringify(s1))   //{ name: 'Krishna', address: { city: 'Varanasi' } } { name: 'Anjalee', address: { city: 'Ahmdabad' } }
s2.name="Anjalee"
s2.address.city="Ahmdabad"
console.log(s1,s2)

*/
var students = [
    { name: "Meera", marks: 88 },
    { name: "Kabir", marks: 76 },
    { name: "Ananya", marks: 92 }
];

// let searchStd="Kabir"
// let requirdata=[]
// for (let i=0;i<students.length;i++){
//     // if(students[i].name==searchStd){     //need according data
//     //     requirdata=students[i]
//     // }
//     if(students[i].marks>=85){
//         requirdata.push(students[i])
//     }
// }
// console.log(requirdata)

// let sortedArray=students.sort(function(a, b) {      //sorting  accendig
//     return a.marks - b.marks;
// });
// console.log(sortedArray)

let sortedArray=students.sort(function(a, b) {      //sorting  desending
    // return b.marks - a.marks;
    return a.name>b.name ? 1:-1;    //alphabetical orders

});
console.log(sortedArray)