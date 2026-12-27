// ===================================  section 1 ===========================

/*
// Q2
let employee = ["Riya", 25, "Developer"];
let [name, age, role] = employee;
console.log(name);
console.log(age);
console.log(role);

// Q3
let colors = ["Red", "Green", "Blue"];
let [first, second, third] = colors;
console.log(first, second, third);

// Q4
let product=["Asus-TUF","16GB","512GB"];
let [name,Ram,Storage]=product
console.log(name,Ram,Storage)

// Q5
let program=["python",'html','js','css','Java']
let [p,h,j]=program
console.log(p,h,j)

// Q6

let employee = ["Karan", "IT", 25000, "Ahmedabad"];
let [name,sector,,city]=employee
console.log(name,sector,city)

let book=["Wings of fire","APJ Abdul Kalam","No price",2012]
let [bookName,authorName,price,year]=book
console.log(bookName,authorName,price,year)

// =================================== Section 2  =================
// Q2
let numbers = [10, 20, 30, 40, 50];
let [first, , third, , fifth] = numbers;
console.log(first);
console.log(third);
console.log(fifth);

// Q3

let fruits = ["Apple", "Mango", "Orange"];
let [first, ,third] = fruits;
console.log(first);
console.log(third);

// Q4

let subjects = ["Maths", "Science", "English", "Computer", "Physics"];
let [first,,,fourth]=subjects
console.log(first,fourth)

// Q5

let person=["krishna",19,"Male","varanasi","student"]
let [name,age,gender,city,profession]=person
console.log(name,age,gender,city,profession)

// Q6

let details = ["Laptop", 45000, "Dell", 2, "Electronics"];
let [name,,brand,,category]=details
console.log(name,brand,category)

// Q7

let days=['mon','tue','wed','thu','fri','sat','sun']
let [d1,,d3,,d5,,d7]=days
console.log(d1,d3,d5,d7)

// =================== section 3  =========

// Q2

let employee = ["Amit"];
let [name, department = "IT"] = employee;
console.log(name);
console.log(department);

// Q3

let product = ["Mobile"];
let [name, price = 15000] = product;
console.log(name);
console.log(price);

// Q4
let person=["krishna"]
let [name,age=19,city="varanasi"]=person
console.log(name,age,city)

// Q5

let laptop = ["HP", 55000];
let [name,price,ram="8GB",storage="512GB"]=laptop
console.log(name,price,ram,storage)

// Q6

let data = ["JavaScript", undefined, null];
let [language, version = "ES6", category = "Programming"] = data;
console.log(language);
console.log(version);
console.log(category);

// Q7
let student=["Krishna",19,]
let [name,marks,grade="Not Assignment"]=student
console.log(name,marks,grade)

// =========================================  secton 4   =====================

// Q2

let x = 50;
let y = 100;
[x, y] = [y, x];
console.log(x);
console.log(y);

// Q3

let a = 15;
let b = 25;
[a, b] = [b, a];
console.log(a, b);

// Q4
let fistName="Krishna"
let lastName="Patel";
[fistName,lastName]=[lastName,fistName]
console.log(fistName,lastName)

// Q5
let a = 10;
let b = 20;
let c = 30;
[a,b,c]=[c,a,b]
console.log(a,b,c)

// Q6
let x = 5;
let y = 10;
let z = 15;
[x,y,z]=[z,y,x]
console.log(x,y,z)

// Q7

let player1=3
let player2=1
let player3=2;
[player1,player2,player3]=[player3,player2,player1]
console.log(player1,player2,player3)


// ======================== secton 5  Rest Operator (...) in Array Destructuring  =================

// Q2
let numbers = [5, 10, 15, 20, 25];
let [first, second, ...remaining] = numbers;
console.log(first);
console.log(second);
console.log(remaining);


// Q3

let subjects = ["Maths", "English", "Science", "Computer"];
let [first,...remaining] = subjects;
console.log(first);
console.log(remaining);

// Q4

let city=["Varanasi","GhandhiNagar","Kalol","Mirjapur","Patna","Ayodhya"]
let [first,second,...other]=city
console.log(first,second,other)

// Q5

let marks = [85, 90, 78, 92, 88, 95];
let [js,...others]=marks
console.log(js,others)

// Q6

let student=["Krishna","Anjalee","Karan","Dipak","Manish","Aviral","Ashok","Shivam"]
let [k,a,...friends]=student
console.log(k,a,friends)

// Q7

let products = ["Laptop", "Mobile", "Tablet", "Keyboard", "Mouse", "Monitor"];
let [mainProducts,secondaryProducts,...otherProducts]=products
console.log(mainProducts,secondaryProducts,otherProducts)

// ================================== section 6 Object Destructuring  ====================

// Q2

let car = {
    brand: "Toyota",
    model: "Fortuner",
    year: 2024
};
let { brand, model, year } = car;
console.log(brand);
console.log(model);
console.log(year);

// Q3

let employee = {
    name: "Rohan",
    salary: 35000,
    department: "Sales"
};
let {name, salary, department } = employee;
console.log(name, salary, department);

// Q4

let mobile={
    brand:"Samsung",
    model:"Galaxy f15 5G",
    price:20000,
    color:"Navy-blue"
};
let {brand,model,price,color}=mobile
console.log(brand,model,price,color)

// Q5

let person = {
    name: "Neha",
    age: 22,
    city: "Vadodara",
    profession: "Designer",
    country: "India"
};
let {name,city}=person
console.log(name,city)

// Q6

let course = {
    courseName: "Full Stack Development",
    duration: "6 Months",
    fees: 30000,
    mode: "Online"
};
let {fees,courseName,mode}=course
console.log(fees,courseName,mode)

// Q7

let movies={
    name:"Rocketory",
    director:"R Madhavan",
    rating:4.9,
    releaseYear:2007
}
let {name,director,rating,releaseYear}=movies
console.log(`${name} movies director ${director} rating ${rating} and release year ${releaseYear}`)

// =============   secton 7  Rename Variables in Object Destructuring  ======================

// Q2

let user = {
    name: "Dhruv",
    age: 24
};

let { name: userName, age: userAge } = user;

console.log(userName);
console.log(userAge);

// Q3

let product = {
    name: "Keyboard",
    price: 1200
};
let { name, price } = product;
console.log(name);
console.log(price);

// Q4

let customer = {
    name: "Priya",
    city: "Rajkot",
    age: 25
};
let {name:customerName,city:customerCity,age}=customer
console.log(customerName,customerCity,age)

// Q5

let teacher={
    name:"Gaurav",
    subject:"English",
    experience:12,

}
let {name:teacherName,subject:subjectName,experience:yearOfExperience}=teacher
console.log(teacherName,subjectName,yearOfExperience)


// Q6
let laptop = {
    brand: "Lenovo",
    price: 65000,
    processor: "Intel i7",
    ram: "16GB"
};
let {brand:laptopBrand,price:leptopPrice,processor:cpu,ram:memory}=laptop
console.log(laptopBrand,leptopPrice,cpu,memory)

// Q7

let student = {
    name: "Krishna",
    age: 22,
    city: "Vadodara",
    country: "India"
};

let teacher={
    name:"Gaurav",
    subject:"English",
    experience:12,
}
let {name:studentName}=student
let {name:teacherName}=teacher
console.log(studentName,teacherName)

// ==============================  section 8  ================================

// Q2

let employee = {
    name: "Kunal"
};
let { name, salary = 25000 } = employee;
console.log(name);
console.log(salary);

// Q3

let user = {
    username: "User"
};
let { username, role ="Admin"  } = user;
console.log(username);
console.log(role);

// Q4

let student = {
    name: "Krishna",
    branch:"CSE"
};
let {name,branch,semester=3}=student
console.log(name,branch,semester)

// Q5

let order = {
    product: "Headphones",
    quantity: 2
};
let {product,quantity,deliveryStatus = "Pending"}=order
console.log(product,quantity,deliveryStatus)

// Q6
*/
let user = {
    name: "Aarav",
    city:undefined
};

let { name, city = "Ahmedabad", country = "India" } = user;
console.log(name);
console.log(city);
console.log(country);