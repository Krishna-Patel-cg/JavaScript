// Q1
/*
class Device {
    constructor(brand) {
        this.brand = brand;
    }
}
class Smartphone extends Device {
    constructor(brand, os) {
        super(brand)
        this.os = os;
    }
    info() {
        console.log(`${this.brand} runs on ${this.os}`);
    }
}
const s = new Smartphone("OnePlus", "Android");
s.info();

// Q2

class Food {
    constructor(name) {
        this.name = name;
    }
}
class Pizza extends Food {
    constructor(name, size) {
        super(name);
        this.size = size;
    }
    order() {
        console.log(`Ordered ${this.size} ${this.name}`);
    }
}
const p = new Pizza("Pizza", "Large");
p.order();

// Q3

// Q4
*/
class course{
    constructor(title,duration){
        this.title=title
        this.duration=duration
    }
}
class OnlineCourse extends course{
    constructor(title,duration,platform){
        super(title,duration)
        this.platform=platform
    }
    showCourseInfo(){
        console.log(`My online platform ${this.platform} today my ${this.title} class and my class duration ${this.duration} minutes`)
    }
}
let p1=new OnlineCourse("JavaScript","53:42","Udemy")
p1.showCourseInfo()

// Q5

class VehiclePart{
    constructor(PartName,cost){
        this.PartName=PartName
        this.cost=cost
    }
}
class Engine extends VehiclePart{
    constructor(PartName,cost,horsePower){
        super(PartName,cost)
        this.horsePower=horsePower
    }
    partInfo(){
        console.log(`Part name ${this.PartName} cost ${this.cost} ₹ and engine power ${this.horsePower}HS`)
    }
}
let part1=new Engine("Rode",2000,12)
part1.partInfo()