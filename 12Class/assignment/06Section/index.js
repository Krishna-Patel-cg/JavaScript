// Q1
class Camera {
    constructor(megapixels) {
        this.megaPixels = megapixels;
    }
}
const c1 = new Camera(48);
console.log(c1);
console.log(c1.megaPixels);

// Q2

class Pen {
    constructor(color) {
        this.color = color;
    }
}
const p1 = new Pen("Blue");
const p2 = [...p1.color];
p2.color = "Black";
console.log(p1.color);
console.log(p2.color);

// Q4
class Watch{
    constructor(brand,type){
        this.brand=brand
        this.type=type
    }
}
let w1=new Watch("Apple","digital")
let w2=new Watch("Boat","digital")
let w3=new Watch("Rolex","digital")
let w4=new Watch("Sonnata","Non digital")
console.log(w1,w2,w3,w4)