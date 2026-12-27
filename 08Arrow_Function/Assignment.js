
// Q1
// const greet = () => {
//     console.log("Hello Students!");
// };
// greet();

// Q2

// let  welcome = () => {
//     console.log("Welcome to JavaScript");
// }
// welcome();

// // Q3

// let a=function(){
//     console.log("Hello")
// }
/*
let a1=()=>{
    console.group("Hello krishna")
}
a1()

// Q4

const sayHello=()=>{
    console.log("Hello student!")
}
sayHello()

// Q5

const introduce=()=>{
    console.log("I am learning arrow functions");
}
introduce()
// ------------------------------------------ section 2 ----------------
// Q1
const add = (a, b) => {
    console.log(a + b);
};
add(15, 25);

// Q2
const greet = (name)=> {
    console.log("Hello " + name);
};
greet("Rahul");

// Q4
let subs=(a,b)=> console.log(a-b);subs(30,20)

// Q5
let sum=(a,b)=> console.log(a+b);sum(30,20)

// -------------------------- Section 3 ------------------------------
// Q1
const square = num => {
    console.log(num * num);
};
square(6);

// Q2
const greet = (name)=> {
    console.log("Hello " + name);
};
greet("Rahul");

// Q3
// Q4
const study=()=>{
    console.log("Learning JavaScript is fun!");
}
study()

// Q5
const cube=c=> console.log(c**3);
cube(3)

// --------------------------------  Section 4  ----------------------------

// Q1
const multiply = (a, b) => {
    return a * b;
};
console.log(multiply(7, 8));
// Q2
const divide = (a, b) => {
    console.log(a / b);
};
divide(20, 5);
// Q3
const divide1 = (a, b) => {
    return(a / b);
};
console.log(divide1(25, 5));
// Q4

const squar=n=>{
    return n*n
}
console.log(squar(9))

// Q5
const pass=marks=>{
    if (marks>40){
        console.log("Pass")
    }else{
        console.log("Fail")
    }
}
pass(86)

// -----------------------------  section 5 ----------------------------
// Q1
const double = num => num * 2;
console.log(double(12));

// Q2
const add = (a, b) => {return a + b};
console.log(add(10, 15));

// Q4
const squa = (num) =>console.log(num * num);squa(4)

// Q5
const avg=(a,c)=>{
    return (a+c)/2
}
console.log(avg(20,40))


// ------------------------------   Section 6  --------------------------

// Q1
// const getStudent = () => ({
//     name: "Rahul",
//     age: 20
// });

// console.log(getStudent());

// Q2
const getStudent = () => ({
    name: "Rahul",
    age: 20
});

console.log(getStudent());

// Q4
const book=(title,author)=>{
    return {title,author}
}
console.log(book("Wings of Fire","APJ Abdul Kalam"))

// Q5
const getUser=()=> {
    return {
        id: 101,
        name: "Krishna"
    };
}
console.log(getUser())

// ------------------------- Section 7  ------------

// Q1
const greet = (name = "Guest") => {
    console.log("Hello " + name);
};

greet();
greet("Arjun");

// Q2
const greet = (name = "Guest")=> {
    console.log("Hello " + name);
};

greet();

// Q4
const wel=(name="Krishna")=>{
    console.log("Welcome "+name)
}
wel()
wel("Student")

// Q5

const sum=(a,b=10)=>{
    return (a+b)
}
console.log(sum(2,3))

// ========================  foreach  ===============
// ---------------------------  section 8  ----------------

// Q1
const numbers = [10, 20, 30, 40];

numbers.forEach(num => {
    console.log(num);
});
// Q2
const numbers1 = [5, 10, 15];

numbers1.forEach(num =>{
    console.log(num * 2);
});
// Q4
const fruits = ["Apple", "Banana", "Mango"];
fruits.forEach(f=>{console.log(f)})

// Q5
let squar=[2, 4, 6, 8]
squar.forEach(n=>{console.log(n*n)})



// Q6
const students = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];
students.forEach((e,i,a)=>{
    console.log((e.name) +" scored " +(e.marks) +" marks")
})

// Q7
const cart = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 5 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 }
    ]
};
cart.items.forEach((e,i,a)=>{
    console.log('Total price =>', (e.quantity)*(e.price))
})


// ----------------------------  Map()  ---------
// Q1
const numbers = [1, 2, 3, 4];
const squares = numbers.map(num => num * num);
console.log(squares);

// Q2

const numbers = [10, 20, 30];
const result = numbers.map(num => num + 5);
console.log(result);

// Q4
const numbers = [10, 15, 20];
const result = numbers.map(num => num + 10);
console.log(result);

// Q5
let names=["rahul", "krishna", "arjun"]
let name=names.map((n)=> n.toUpperCase())
console.log(name)

// Q6

const movies = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];
let tit=movies.map((t)=>t.title.toUpperCase())
console.log(tit)

// Q7
const students = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];
let newResult=students.map(n=> "name "+n.name +" updatedMarks "+ (n.marks+5))
console.log(newResult)

// ------------------ filterArr()  -----------
// Q1
const numbers = [10, 15, 20, 25, 30];
const result = numbers.filter(num => num >= 20);
console.log(result);

// Q2
const numbers = [5, 12, 18, 7, 25];

const result = numbers.filter(num => num > 10);
console.log(result);

// Q4
let arr=[11, 14, 17, 20, 23, 26]
let newArr=arr.filter(n=>n%2==0)
console.log(newArr)

// Q5
const marks = [75, 88, 92, 60, 85, 70];
let gradeA=marks.filter(a=>a>80)
console.log(gradeA)

// Q6

const movies = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];
let ratting=movies.filter(h=>h.rating>=8.5)
console.log(ratting)

// Q7

const cart = {
    id: 101,
    items: [
        { product: "Laptop", price: 110400, quantity: 1 },
        { product: "Mouse", price: 1200, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 },
        { product: "Headphones", price: 2500, quantity: 1 }
    ]
};
let p=cart.items.filter(n=>(n.price)*(n.quantity)>2000)
console.log(p)

// -----------------------  reduce()  --------------------

// Q1

const fruits = ["Apple", "Banana", "Mango", "Apple", "Orange"];
const result = fruits.reduce((acc, fruit) => {
    return acc + fruit + " ";
}, "");
console.log(result);

// Q2
// const numbers = [5, 10, 15, 20];
// const total = numbers.reduce((sum, num) => {
//     return sum + num;
// }, 0);
// console.log(total);


// Q4
const str = "CodingGita"
let result = [...str].reduce((acc, items) =>{
    
    if (acc[items]) {
        acc[items] +=1;
    }
    else {
        acc[items] = 1;
    }
    return acc;
}, {});
console.log(result)
*/
let arr=[2,3,4,5]
let newArr=arr.reduce((acc,item)=>{
    return acc
},[])
console.log(newArr)