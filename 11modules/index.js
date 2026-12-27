// ====================================     Named Export     ===================================
/*
// import {pi,add,div,multip,sub} from "./data.js";
// console.log(pi)
// console.log(add(10,20))
// console.log(div(10,20))
// console.log(sub(10,20))
// console.log(multip(10,20))

import {add as a,div as d,multip as m,sub as s} from "./data.js";
// console.log(p)
// console.log(p(10,20))
console.log(a(10,20))
console.log(d(10,20))
console.log(m(10,20))
console.log(s(10,20))


// ==================================    . Default Export   =======================================


// import greet from "./data.js"  // any name creat function 
import welcome from "./data.js"
console.log(welcome())



import welcom,{num,sayHi,sayHello} from "./data.js"
console.log(num)
console.log(sayHi())
console.log(sayHello())
console.log(welcom())



import {x,y} from "./data.js"
import add,{sayHello,welcome} from "./function.js"
import student from "./class.js"
console.log(x,y)
console.log(add)
console.log(sayHello(),welcome())
// let s1 =new student()


import pi,{greet,add} from "./data.js"
console.log(pi)
greet()
add(10,21)
// or

// ======================================     Import Everything  ==============================

import * as tool from "./data.js"
// console.log(tool)
console.log(tool.default) 
tool.greet(),tool.add(30,40)

*/

export * from "./data.js"


// =========================================     How Modules Work in Browsers    ========================

