// Q1
/*

class Appliance {
    constructor(name) {
        this.name = name;
    }
    turnOn() {
        console.log(`${this.name} is now ON`);
    }
}
class Fan extends Appliance {
    rotate() {
        console.log(`${this.name} is rotating`);
    }
}
const f = new Fan("igjfigjfibgjfibjrguhufg");
f.turnOn();
f.rotate();


// Q2
class Instrument {
    constructor(type) {
        this.type = type;
    }
}
class Guitar extends Instrument {
    play() {
        console.log(`Playing the ${this.type}`);
    }
}
const g = new Guitar("Acoustic");
g.play();
console.log(g.type);

*/

// Q4
class Furniture{
    materialsInfo(){
        console.log("Made of wood")
    }
}
class Chair extends Furniture{
    hasArmrest(){
        console.log("Hello")
    }
}
let c1=new Chair()
c1.hasArmrest()

// Q5

class Account{
    constructor(name,email){
        this.name=name
        this.email=email
    }
}
class PremiumAccount extends Account{
    constructor(name,email,plane){
        super(name,email)
        this.plane=plane
    }
}
let user1=new PremiumAccount("krishna","krishnapatelaaaa@gmail.com",true)
console.log(user1)