/*
let msg = `Hello World`;
console.log(msg)

// ==================================  1. Insert variables (Interpolation)  =======================

let name="Krishna"
let city="Varanasi"
console.log(`The student ${name} from ${city}`)

let m1=90
let m2=70
let sum=m1+m2
console.log(`The student gets a ${m1} marks in math & ${m2} marks in chemistry  and total ${sum}`)

// ====================================  2. Insert expressions   ============================

let m1=90
let m2=80
console.log(`total marks ${m1+m2} and average ${(m1+m2)/2}`)

// ========================================= 3. Multiline strings (no \n needed)  ======================

console.log("Good morning, \nAnjalee Patel")
console.log(`Good morning,
Anjalee Patel`)

// ==========================================   4. HTML templates (very common)    ===================

let heading=`<h2>Hello <i style="color:red">Anjalee</i></h2>`
document.body.innerHTML=heading

let photo=`<div>
        <img src="https://www.bing.com/th/id/OIP._vFhp4PlmDjOzFomMKxSwgHaE8?w=193&h=135&c=8&rs=1&qlt=90&o=6&pid=ImgAns&rm=2" alt="">
        <h1>Eagle</h1>
    </div>`
// photo.style.margin="20vw"
// document.body.innerHTML=photo


let data=[
    {name:"Nike shoes",price:2000},
    {name:"Columbs",price:1000}
]
data.forEach(product=>{
    let productCart=`<div>
        <img src="data:image/jpeg;base64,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" alt="">
        <h1>${product.name}</h1>
        <h3>${product.price}</h3>
        <button>Add cart</button>
    </div>`
    document.body.innerHTML+=productCart
    
})


// ====================================   5. Ternary operator inside  ==========================
*/
let marks = 92;
console.log(`Status: ${marks >= 90 ? "Topper" : "Regular"}`);

let isAdmin=false
console.log(`The admin panel is ${isAdmin ? "accessible":"not accesseble"} `)

// ======================================  6. Objects & Arrays    ===============================

let student={
    name:"krishna",
    age:20,
    address:{
        city:"varanasi"
    }
}
console.log(`The student ${student.name} from ${student.address["city"]}.`)

let students=["Krishna",[90,85],"Varanasi"]
console.log(`The student ${students[0]} from ${students[2]} get  average marks ${((students[1][0])+(students[1][1])/2)}`)

let colors=["green","orange","pink"]
console.log(`The product is avalable in ${colors.join(",")}`)
console.log(`The product is avalable in ${colors.slice(0,2).join(",")} & ${colors[2]} colors`)