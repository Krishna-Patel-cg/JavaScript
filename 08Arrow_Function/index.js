// ================================== function expresson  --------
/*
function greet() {
    console.log("Hello Students!");
}

greet();

// ================================== function declaration  --------
const greet = function(){
    console.log("Hello Students!");
}
greet();

// ======================================== Arrow function ===================

// ------------------------ syntax   --------------------------------
const functionName = (parameters) => {
    // Function body
};

const greet = () => {
    console.log("Hello Students!");
}
greet();
 

const say=(name)=>{
    console.log("Hi",name)
}
say("Krishna")

// ---------------------------  without parameter ---------------------

const delta=()=>{
    console.log("Hello anjalee")
}
delta()

// ---------------------------------- One parameter ----------------------

const num=(n)=>{
    console.log(n*n)
}
num(9)

const num=n=>{
    console.log(n*n)
}
num(9)

// ---------------------------------- multiple parameter ----------------------
const add = (a, b) => {
    console.log(a + b);
};
add(10, 20);

// -----------------------   Arrow Function with Return  ------------------

const add=(a,b)=>{
    return a+b
}
let result=add(23,59)
console.log(result)

// ---------------------  Implicit Return (Short Arrow Function) ---------

const add=()=>"Good morning ";console.log(add())
const num=n=>n*n;console.log(num(3))
const addtion=(a,b)=>a+b;console.log(addtion(34,46))

const avg=(a,b,c)=> sum=a+b+c;average=sum/3; m  //wrong 
console.log(average)

const avg=(a,b,c)=>(a+b+c)/3;
console.log(avg(10,20,30))

// ---------------------------------  Returning an Object  ---------------------

const getStudent = () => (
    {name: "Rahul",age: 20}
);

console.log(getStudent());

const getStudent=()=>({name:"Krishna",age:19});
console.log(getStudent())

// --------------------------------------  Arrow Functions with Default Parameters  ---
function greet(name="Anjalee"){
    return "Hello "+name
}
console.log(greet())

const add=(a=0,b=0)=>a+b;
console.log(add())


// ============================  Arrow Functions with Array Methods  ==============

// ---------------------------  A. forEach()  -----------------
// forEach() is used to execute a function for every element of an array.
//syntax
// // array.forEach((element, index, array) => {
// //     // Code to execute
// // });


let arr=[1,2,33,45,5,6,7]
arr.forEach(b=>{console.log(b)})

let nums=[1,2,3,4,5]
nums.forEach(c=>{
    console.log(c**3)
})

let arr2=[1,4,9,16,25]
arr2.forEach((s)=>{
    console.log(s**0.5)
})

let arr3=[1,4,9,16,25]
arr3.forEach((s,idx,arr)=>{
    console.log("The number " +(idx+1)+" is having a square root => " + s**0.5)
})

let prices=[100,200,300,400]
prices.forEach((e,i,a)=>{
    a[i]=e-e*0.10
})
console.log("Discount ",prices)

let colors=["Red","Orange","Green"]
colors.forEach(color=>console.log(color))



// =================================  B. map()  ===========================

    // |-----------------------------  syntax  ----------------------------
    // |          const newArray = array.map((element, index, array) => {  |
    // |               return value;                                       |
    // |            });                                                    |
    // --------------------------------------------------------------------|

//Method 1
const nums1=[1,4,9,16,25]
const newArr1=nums1.map(e=>Math.sqrt(e))
console.log(newArr1)

//Method 2
const nums=[1,4,9,16,25]
const newArr=nums.map((e,i,a)=>{
    return Math.sqrt(e)
})
console.log(newArr)

let students=["Krishna","Anjalee","Karan","Dipak"]
let data=students.map((student)=>student.toUpperCase())
console.log(data)


let cart={
    products:[
        {name:"samsung",price:20000,rating:9.6},
        {name:"Realme",price:20000,rating:9.2},
        {name:"Oppo",price:20000,rating:8.6},
        {name:"samsung",price:30000,rating:9.7},
        {name:"AI",price:20000,rating:8.3},
        {name:"Vivo",price:20000,rating:9.1},
    ]
}
cart.products.forEach((e,i,a)=>{
    console.log("The product",i+1, "has a price ",e.price,"Rs")
})
let productName=cart.products.map(ele=>ele.name);
console.log(productName)



//   --------------------------------   C. filter()  ----------------------------------
// filter() is used to create a new array containing only those elements that satisfy a given condition.
//syntax
// const newArray = array.filter((element, index, array) => {
//     return condition;
// });

const numbers = [10, 15, 20, 25, 30];
const result = numbers.filter(num => num >= 20);
console.log(result);

let arr=[1,2,3,4,5,67,7,9,10]
let filterArr=arr.filter(num=>{
    if (num%2==0){
        return num
    }
})
console.log(filterArr)

let arr1=[1,2,3,4,5,67,7,9,10]
let filterArr1=arr1.filter(num=> num%2!=0)
console.log(filterArr1)

const cities=["Ahmedabad","Varanasi","Kalol","Kanpur","Delhi"]
let smallCityName=cities.filter(city=> city.length>5)
console.log(smallCityName)


let cart1={
    products:[
        {name:"samsung",price:80000,rating:9.6},
        {name:"Realme",price:20000,rating:9.2},
        {name:"Oppo",price:40000,rating:8.6},
        {name:"samsung",price:30000,rating:9.7},
        {name:"AI",price:35000,rating:8.3},
        {name:"Vivo",price:20000,rating:9.1},
    ]
}
let highPrice=cart1.products.filter(name=> name.price >=30000)
console.log(highPrice)

// ===========================  input in array  ===================

let prompt=required("prompt-sync")()
let input=prompt("Enter a number")
let arr4=input.split(" ")
console.log(arr4)


// ===========================  reduce()  ===========================
// syntax
// const result = array.reduce((accumulator, element, index, array) => {
//     return updatedAccumulator;
// }, initialValue);

let arr=[20,40,50]
let sum=arr.reduce((acc,curr)=>{
    return acc+curr
},0)
console.log(sum)

let num=[77,66,98,86]
let max=num.reduce((acc,curr)=>{
    console.log(curr)
    return curr>acc ? curr : acc;
},0)
console.log(max)


let cart1={
    products:[
        {name:"samsung",price:80000,rating:9.6},
        {name:"Realme",price:20000,rating:9.2},
        {name:"Oppo",price:40000,rating:8.6},
        {name:"samsung",price:30000,rating:9.7},
        {name:"AI",price:35000,rating:8.3},
        {name:"Vivo",price:20000,rating:9.1},
    ]
}
let productName=cart1.products.reduce((acc,curr)=>{
    acc.push(curr.name)
    return acc
},[])
console.log(productName)

let student="Krissdsdfcdfgvcxfhna"
let studentArr=student.split("")
console.log(studentArr)
let perWords=studentArr.reduce((acc,curr,index,arr)=>{
    if (acc[curr]==undefined){
        acc[curr]=1
    }else{
        acc[curr]++
    }
    return acc
},{})
console.log(perWords)


let emData={
    empoyees:[
        {name:"Krishna",dep:"IT"},
        {name:"Anjalee",dep:"MS"},
        {name:"Dipak",dep:"HR"},
        {name:"Kp",dep:"HR"},
        {name:"Shivam",dep:"HR"},
    ]
}
let sss=emData.empoyees.reduce((a,c)=>{
    console.log(c)
    if(!a[c.dep]){
        a[c.dep]=[]
    }
    a[c.dep].push(c.name)
    return a
},{})
console.log(sss)


// =======================   Implicite return ===============================
*/
const greet=()=>"Good morning"
console.log(greet())

const avg=(a,b,c)=>(a+b+c)/3
console.log(avg(3,8,9))


// =========================================================================================
// =========================================================================================
// =========================================================================================

