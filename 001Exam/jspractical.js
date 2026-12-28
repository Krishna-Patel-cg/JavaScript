// setTimeout(() => {
//     console.log("Good morning")
// }, 2000);

// const fruits=["Mango","Apple","Kiwi","Banana"]
// console.log(fruits.sort())
// fruits.splice(2,1,"graps")
// console.log(fruits)
// let cap=fruits.map((fruit)=>{
//     console.log(fruit.toUpperCase())
// })
// let long=fruits.filter((fruit)=>{
//     if(fruit.length>4){
//         console.log(fruit)
//     }
// })

// var course="Javascript"
// const score=[40,75,60]
// let sum=0
// let total=()=>{
//     for(let i=0;i<score.length;i++){
//         sum+=score[i]   
//     }
//     return sum
// }
// console.log(total())
// console.log(`${course} has ${score.length} scores`)

// let newMarks=[...score]
// newMarks.push(90)
// console.log(newMarks)
// let [first,...other]=score
// console.log(first)
// console.log(other)
// console.log(course)
// function show(){
//     var course="Python"
//     console.log(course)

// }
// show()
// console.log(course)  // outside function not collect

const student = {
    name: "Isha",
    "home city": "Surat",
    marks: { maths: 80, science: 70, english: 90 }
};
console.log(student.name);
console.log(student["home city"]);
for (let subject in student.marks) {
    console.log(subject + ": " + student.marks[subject]);
}
let key=Object.keys(student.marks)
console.log(key.length)
let value=Object.values(student.marks)
sum=0
for(let i=0;i<value.length;i++){
    sum+=value[i]
}
console.log(sum)

for (const [subject, score] of Object.entries(student.marks)) {
    if(score>=80){
       console.log(`${subject}`);
    }
  
}






