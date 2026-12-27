// =================   class =>  Blueprint to creat the object    ========================
// --------------------------------------   syntax  ------------------------------

/*
class classname{
    constructor(){   // Intialasation the object property

    }
    method(){

    }
}



class student{
    constructor(name,age,city){
        this.name=name,
        this.age=age,
        this.city=city;
    };
    introduce(){
        console.log(`Hi I am ${this.name} , my age ${this.age} from ${this.city}`)
    }
}
let s1=new student("Krishna",20,"Varanasi")
let s2=new student("Karan",20,"Varanasi")
let s3=new student("Manish",20,"Varanasi")
let s4=new student("Dipak",20,"Varanasi")
let s5=new student("Aviral",20,"Varanasi")
// console.log(s1,s2,s3,s4)
s1.introduce()
s2.introduce()
s3.introduce()
s4.introduce()
s5.introduce()


class book{
    constructor(title,author,price){
        this.title=title,
        this.author=author,
        this.price=price
    }
    introduce(){
        console.log(`${this.title} written by ${this.author} price ${this.price}₹`)
    }
}
let book1=new book("Ikigai","ABC",200)
let book2=new book("Wings of fire","APJ Abdul kalam",700)
book1.introduce()
book2.introduce()
console.log(book1.title)

class product{
    constructor(name,price){
        this.name=name,
        this.price=price
    }
    displayDetails(){
        console.log(`${this.name} price is ${this.price}`)
    }
}
let product1=new product("Mobile",30000)
let product2=new product("Freeze",20000)
console.log(product1.name,product1.price)
product2.displayDetails()

// ---------------------------------   Inheritance   --------------------------------

class person{
    constructor(name,age){
        this.name=name;
        this.age=age
    }
    greet(){
        console.log(`Name: ${this.name} my age is ${this.age}`)
    }
}
class student extends person{
    study(){
        console.log(`${this.name} is studing`)
    }
}
const s1=new student("krishna",20)
s1.greet()
s1.study()



class bankAccount{
    constructor(accountHolder,balance){
        this.accountHolder=accountHolder
        this.balance=balance
    }
    depositeAmount(amount){
        this.balance+=amount
        console.log(`Total balance ${this.balance}`)
    }
    withDraw(amount){
        if(this.balance>0 && amount<=this.balance){
           this.balance-=amount
        //    console.log(`WithDraw balance ${this.withDraw} + ${this.balance}`)
        }
        else{
            console.log("Insuficient Balance")
        }
        
    }
    checkBalance(){
        return this.balance
    }
}
let cusmer1=new bankAccount("krishna",200000)
console.log(cusmer1.balance)
cusmer1.depositeAmount(580000)
console.log(cusmer1.balance)
cusmer1.withDraw(50000)
cusmer1.checkBalance()
console.log(cusmer1.checkBalance())

// --------------------------------  add method ------------------------------
class vehicle{
    constructor(brand,model){
        this.brand=brand;
        this.model=model
    }
    start(){
        console.log("Vehcile Start")
    }
}
class car extends vehicle{
    drive(){   //add method
        console.log("Driver is driving a car")
    }
}
let car1=new car("Tata","Nexon")
console.log(car1.brand,car1.model)
car1.start()
car1.drive()

// ------------------------------------  add property ---------------------

class person{
    constructor(name,age){
        this.name=name;
        this.age=age
    }
    greet(){
        console.log(`Name: ${this.name} my age is ${this.age}`)
    }
}
class student extends person{
    constructor(name,age,marks){
        super(name,age)
        this.marks=marks
    }
}
const s1=new student("krishna",20,65)
console.log(s1.marks)


class Employee{
    constructor(name,employee,department){
        this.name=name
        this.employeeId=employee
        this.department=department
    }
}
class manager extends Employee{
    constructor(name,employeeId,department,teamsize){
        super(name,employeeId,department)
        this.teamsize=teamsize
    }
}
let m1=new manager("Krishna","E123","IT",4)
console.log(e1.teamsize)

class parant{
    introduce(){
        console.log("Hi i am parent")
    }
}
class child extends parant{
    introduce(){
        console.log("Hi I am child")
    }
}
let p1=new parant()
p1.introduce()
let c1=new child()
c1.introduce()


// --------------------------------   Method Overriding   -----------------------------

class person{
    introduce(){
        console.log("Hi I am parant")
    }
}
class student extends person{
    introduce(){
        console.log("Hi I am student")
    }
}
let s1=new student()
s1.introduce()       // Hi I am student

class person{
    introduce(){
        console.log("Hi I am parant")
    }
}
class student extends person{
    // introduce(){
    //     console.log("Hi I am student")
    // }
}
let s1=new student()
s1.introduce()       // Hi I am parant


class Animal{
    makeSound(){
        console.log("Some animal make sound")
    }
}
class Dog extends Animal{
    makeSound(){
        super.makeSound()
        console.log("Dog barks")
    }
}
class Cat extends Animal{
    makeSound(){
        console.log("Cat sound Meow")
    }
}
let cat=new Cat()
cat.makeSound()
new Dog().makeSound()

class payment{
    processPayment(){
        super.processPayment()
        console.log("Payment method")
    }
}
class UPI extends payment{
      processPayment(){
        
        console.log("Payment method UPI")
      }
}
class creditCard extends payment{
      processPayment(){
        console.log("Payment method CrediteCard")
      }
}
let m1= new UPI()
m1.processPayment()


class Notification{
    send(){
        console.log("Notification processing...")
    }
}
class EmailNotification extends Notification{
    send(){
        super.send()
        console.log("Email notification send")
    }
}
new EmailNotification().send()

class person{
    info(){
      console.log("Hi, I am person")
    }
}
class student extends person{
    details(){
        console.log("Hi I am student")
    }
}
class manager extends student{
    introduce(){
        console.log("Hi I am Manager")
    }
}
new manager().info()


class person{
    constructor(name,age){
        this.name=name
        this.age=age
    }
}
class employee extends person{
    constructor(name,age,Employee,salary){
          super(name,age)
          this.Employee=Employee
          this.salary=salary
    }
}
class manager extends person{
    constructor(name,age,Employee,salary,size){
          super(name,age,Employee,salary)
          this.teamSize=size
    }
}
console.log(new employee("Krishna",21,102,20000000))
console.log(new manager("Anjalee",25,102,122000000,11))
*/
// --------------------------    Hierarchical Inheritance   ----------------------------------

class Animal {
    eat() {
        console.log("Eating...");
    }
}

class Dog extends Animal {}

class Cat extends Animal {}

const d = new Dog();
const c = new Cat();

d.eat();
c.eat();

class shape{
    calculateArea(){
        console.log("Calculate the area")
    }
}
class Circle extends shape{
    calculateArea(r){
        return Math.PI*(r**2)
    }
}
class ractangleArea extends shape{
    calculateArea(l,b){
        return l*b
    }
}
console.log(new Circle().calculateArea(5))
console.log(new ractangleArea().calculateArea(5,4))