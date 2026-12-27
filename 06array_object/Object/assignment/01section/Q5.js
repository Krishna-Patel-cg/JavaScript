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
        console.log(student.name)
        return "Welcome"
    }
}
console.log(student.name)
console.log(student.address)
console.log(student.greet())