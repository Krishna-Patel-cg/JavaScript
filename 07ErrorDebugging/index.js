// console.log("Hello"   //Syntax error

// console.log("Hello')    //Syntax error

// functio TextDecoderStream(){        //Syntax error

// }


// --------------------------------------  Run time error  -------------------------
/*
// RunTime error => A Runtime Error happens when the code is written correctly but fails while the program is running.

// 1. ReferenceError (variable or function does not exist)

console.log(b);                 // b is not defined
sayHello();                     // sayHello is not defined

if(true){
    let name="Krishna";    //  name is not define
}
console.log(name)


// 2. TypeError (wrong data type or invalid action)

let student=null;
console.log(student.name)


let name="Krishna";
name.reverse()            //TypeError

const year=2028
year=2030                //TypeError



// 3. RangeError (number is out of allowed range)

let num = 1;
console.log(num.toFixed(200));  // Too many digits

function recurse() {
  recurse();                    // Infinite recursion
}
recurse();                      // Maximum call stack size exceeded


console.log(5.25.toFixed(3))    //not error this   (range 1 to 100)

// ---------------------------------------  // Logical Error  -------------------

// A Logical Error happens when the code runs without any error message, but gives the wrong result because of a mistake in logic.

// Example 1: Wrong average calculation
let a = 10;
let b = 20;
let average = a + b / 2;        // Gives 20 (wrong)
// Correct: (a + b) / 2 → 15

// Example 2: Wrong loop condition
let marks = [80, 90, 70];
let total = 0;
for (let i = 1; i <= marks.length; i++) {  // Starts from 1 → skips first item     
  total += marks[i];                          //right => marks.lenght-1
}
console.log(total);             // Wrong total



// ----------------------------------------  4. try…catch (Basic)     --------------------

console.log("Start")
try {
  console.log(studentName)
} catch (error) {
    console.log("Some went wrong")
    console.log(error.name)
    console.log(error.message);
}
console.log("End")


try{
    let profile=null
   console.log(profile.username)
}catch(err){
    console.log("Error name",err.name)
    console.log("Error name",err.message)
}



// -----------------      throw – Creating Your Own Errors  ------------------------
//  Use throw to create and stop with your own error message.


let a=10
let b=0
// try{
//   if(b==0){
//     throw"Cant divide any number by zero"
//   }
//   console.log(a/b)
// }catch(err){
//   console.log(err)
// }
try{
  if(b==0){
    throw{message:"Cant divide any number by zero",code:402}
  }
  console.log(a/b)
}catch(err){
  console.log(err.message)
  console.log(err.code)
}


const prompt = require("prompt-sync")();
const num = Number(prompt("Enter a number: "));
// const num=23
console.log(typeof num)

try{
  if(isNaN(num)){
    throw {err_code:"Taake a valid number"}
  }
  console.log("User took a valid number",num)
}catch(error){
     console.log(error.err_code)
     console.log(error.masage)
}



let a=10
let b="30"
try{
  if(typeof a!="number"|| typeof b!="number"){
    throw {message:"Both operaters should be a number",code:"errror 111"}
  }
  console.log(a+b)
}catch(err){
  console.log(err.message)
  console.log(err.code)
}



console.log("start")
function test(){
  try{

  // let username="krishna"
  return  (username)
}catch(error){
  console.log(error.message)
}finally{
  console.log("Task completed")
}
console.log("End")
}
console.log(test())


// ------------------------   When catch re-throws an error  -----------------


const num = 10;
const a = 0;

try {
  if (a === 0) {
    throw "Cannot divide numerator by zero";
  }
  console.log(num / a);
} catch (err) {
  console.error(err); // error dikhayega, par program rokega nahi
} finally {
  console.log("Task completed"); // hamesha chalega
}

console.log("End");

*/
let num=20
let a=0
try{
  try{
  if(a==0){
    throw "Can not divide a numenetor by zero"
  }
  console.log(a/b)
}catch(err){
  throw err
}finally{
  console.log("Task completed")       // Task completed after show erroe
}
console.log("End")
}catch(err){
  console.log(err)
}



let marks=[90,876,94]
let sum=0
for (let i=0;i<marks.length;i++){
  console.log(marks[i])
  sum+=marks[i]
}
console.log(sum)
debugger;
let avg=sum/3
console.log(avg)


function cal(a,b){
  sum=a+b
}