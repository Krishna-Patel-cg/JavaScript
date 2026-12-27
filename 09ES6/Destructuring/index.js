// ==============================  . Array Destructuring   =========================
/*
let subjects=["HTML","JS","CSS","Python","Java"]
let [sub1,sub2,sub3]=subjects
console.log(sub1,sub2)


// ===================================   2. Skip values  ====================================

let marks = [90, 85, 78, 92];
let [first,third] = marks;
console.log(first);
console.log(third);

let students=["Arav","Anjalee","Krishna"]
let [,s2,s3]=students
console.log(s2,s3)

// ==========================================  3. Default values   ==================================

let data=[undefined,"123"]
let [role="Anjalee",password]=data
console.log(role,password)

let marks=[90,undefined,87]
let [s1,s3]=marks
console.log(s1,s3)

// ============================================   4. Swap variables (super useful)   ===================

let math =98
let chemistry=87
let arr=[math,chemistry];
[chemistry,math]=arr
console.log(math,chemistry)

// ====================================     5. Rest operator (...)  =============================

const students=["Krishna","Anjalee","Karan","Dipak","Aviral"]
let [s1,s2,...s3]=students
console.log(s1,s2,s3)

// =========================================  Object Destructuring   ===========================

const student={
    name:"Krishna",
    age:19,
    branch:"CS"
}
let {name,branch,age,address}=student
console.log(name,branch,age,address)

let car={
    name:"Tata",
    year:1975,
    model:"Ciara"
}
let {name,year}=car
console.log(name,year)

// ======================================  7. Rename variables  ===================

let car={
    name:"Tata",
    year:1975,
    model:"Ciara"
}
let {name:CompanyName,year:reliaseYear}=car
console.log(CompanyName,reliaseYear)


let user={
    name:"Krishna",
    age:19,
    admin:true
}
let {name:username,admin:isAdmin}=user
console.log(username,isAdmin)

// ===================================  8. Default values in objects  ====================

let user={
    name:"Krishna",
    age:19,
    admin:undefined
}
let {name,branch="IT",admin=true}=user
console.log(name,branch,admin)


// =====================================  9. Nested Object Destructuring    ========================
let user={
    name:"Krishna",
    age:19,
    admin:undefined,
    address:{
        city:"Varanasi",
        pin:221311
    }
}
let {name,age,admin,address:{pin,city}}=user
console.log(pin,city,age)

*/
// ====================================  10. Destructuring in Function Parameters  ===================

function getInform({age,name}){
    console.log("The name",name ,"is having an age ",age)
}

let user={
    name:"Krishna",
    age:19,
    admin:undefined
}
getInform(user)