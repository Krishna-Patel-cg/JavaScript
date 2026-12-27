/*
// Q1
class Laptop {
    constructor(brand, ram) {
        this.brand = brand;
        this.ram = ram;
    }
    showSpecs() {
        console.log(`Brand: ${this.brand}, RAM: ${this.ram}GB`);
    }
}
const l1 = new Laptop("HP", 16);
l1.showSpecs();

*/
// Q2
class Temperature {
    constructor(celsius) {
        this.celsius = celsius;
    }
    toFahrenheit (){
        return (this.celsius * 9/5) + 32;
    }
}
const t = new Temperature(25);
console.log(t.toFahrenheit());

// Q3

// Q4

class MovieTicket{
    constructor(moviesName,seatNumber,price){
        this.moviesName=moviesName
        this.seatNumber=seatNumber
        this.price=price
    }
    introduce(){
        console.log(`Today I am going to seen ${this.moviesName} movies my seat number ${this.seatNumber} and ticket ${this.price} ₹`)

    }
}
let m1=new MovieTicket("Rocketary",111,1200)
m1.introduce()

// Q5

class waterBottle{
    constructor(brand,capacityInLitres){
        this.brand=brand
        this.capacityInLitres=capacityInLitres
    }
    isReusable(capacity){
        if(capacity>=1){
            return true
        }
        else{
            return false
        }
    }
}
let b1=new waterBottle("Mark","2L")
console.log(b1.isReusable(3))
