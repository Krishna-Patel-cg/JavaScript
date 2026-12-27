class X {
    showX() { console.log("X"); }
}
class Y extends X {
    showY() { console.log("Y"); }
}
class Z extends X{
    showZ() { console.log("Z"); }
}
const obj = new Z();
obj.showX();

// Q2


class Machine {
    power() { console.log("Power ON") }
}
class Computer extends Machine {
    boot() { console.log("Booting OS"); }
}
class Laptop extends Computer {
    fold() { console.log("Laptop folded"); }
}
const l = new Laptop();
l.power();
l.boot();
l.fold();

// Q4

class Gadget{
  constructor(brand) {
    this.brand = brand;
  }
  powerInfo() {
    console.log(`${this.brand} is a battery-powered gadget.`);
  }
}
class phone extends Gadget{
    constructor(brand,year){
       super(brand)
       this.year=year
    }
    price(){
        console.log(`${this.brand} price ${this.year}`)
    }
}
class SmartPhone extends phone{
    constructor(brand,year,Net){
        super(brand,year)
        this.Net=Net
    }
    InterNet(){
        console.log(`${this.brand} price ${this.year} network catagery ${this.Net}`)
    }
}
let g1=new SmartPhone("Sumsang","30000","5G")
g1.powerInfo()
g1.InterNet()
g1.price()


// Q5

class document{
    open(){
        console.log("Document main file open")
    }
}
class PDF extends document{
    tool1(){
        console.log("Pdf open in MS office pdf reader")
    }
}
class Word extends PDF{
    inPdfWords(){
        console.log(`in Pdf word size 200`)
    }
}
let reader1=new Word()
reader1.tool1()
reader1.inPdfWords()
reader1.open()

