//   ======================================  Property shorthand    ============================
/*
const name = "Krishna";
const age = 19;
const city="varanasi"

// const student = {
//   name: name,
//   age: age,
//   city:city
// };

// or 

// const student = {
//   name,
//   age,
//   city,
// };

// or  

let student={name,age,city}
console.log(student)

let username="anjalee"
let age=21
let address="Rajatalab,Varanasi"
let user={
    name:username,
    age,     //prop shorthand
    city:address.split(",")[0]
}
console.log(user)

function creatCars(brand,model,type){
    return {brand,model,type}
}
let car1=creatCars("Toyato","fortunar","Petrol")
let car2=creatCars("Tata","Nexon","Diesel")
console.log(car1,car2)
// ======================================   Method Shorthand  ============================

const user={
    name:"Krishna",
    userInfo:function(){
        return `Hi I am ${this.name}`
    }
}

console.log(user.userInfo())
// or
const user1={
    name:"Krishna",
    userInfo(){
        return `Hi I am ${this.name}`
    }
}
console.log(user.userInfo())


// =================================   Combining the Features    =============================

// ------------------------------  using variable ----------------------------

let key="age"
const student={
    name:"Krishna",
    [key]:21,
    city:"Varanasi"
}
console.log(student)

// -------------------------  using expression ------------------------------------

let num=1
let cafe={
    ["manu"+num]:"Burger",
    ["manu"+(num+1)]:"Pasta",
    ["manu"+(num+2)]:"Momos"
}
console.log(cafe)


let giveKey=()=>{
    return "age"
}
let user={
    name:"Anjalee",
    [giveKey()]:19,
    city:"Varanasi"
}
console.log(user)


// ==========================   Dynamic Form Fields  ==================================

let name="Anjalee"
let age=21
let input1="username"
let input2="email"
let getInputName=()=>{
    let input3="password"
    return input3
}
const formData={
    name,
    age,
    [input1]:"Anjalee patel",
    [input2]:"ap375057@gmail.com",
    [getInputName()]:"a87657593",
    Submitted(){
       return "Form submit"
    }
}
console.log(formData,formData.Submit())

*/
// function generateResult(){
//     let name="krishna"
//     let python=87
//     let js=85
//     let result={name,python,js}
//     return result
// }
console.log(generateResult())
function generateResult(name,python,js){
    let result={name,python,js}
    return result
}
let s1=generateResult("Anjalee",87,85)
console.log(s1)

// ============================    API Response Formatting    ==============================

function sendRes(data,status,statusCode){
    return {
        data,
        status,
        statusCode,
        timeTamp:new Date()
    }
}
let s2=sendRes("Krishna",true,1311811)
console.log(s2)