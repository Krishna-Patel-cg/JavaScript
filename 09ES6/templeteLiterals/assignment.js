// 1. Insert Variables (Interpolation)

// Q=1

// ${} is used in JavaScript template literals to insert variables, expressions, or calculations directly inside a string.
// let name = "Ashok";
// let age = 18;
// console.log(`My name is $DIL1 and I am $DIL2 years old.`);


// Q=2

// let firstName = "Rahul";
// let city = "Ahmedabad";

// console.log(`My name is ${firstName} and I live in ${city}.`);   My name is Rahul and I live in Ahmedabad.


// Q=3

// let product = "Laptop";
// let price = 45000;
// let message = `The ${product} costs Rs. ${price}`;
// console.log(message);


// Q=4

// let stnname="ashok"
// let cname="cg"
// let sem=1
// let msg=`my name is ${stnname}.I study at ${cname} college in sem ${sem}`
// console.log(msg)


// Q=5

// let mn="yavdu"
// let act="ak"
// let releaseYear=2026
// let msg=`movie name ${mn} and actor ${act} year ${releaseYear}`
// console.log(msg)

// Q=6

// let name = "Amit";

// console.log(`Hello ${name}`);
// console.log(`Hello name`);

// 1 st in name in array in put in CSSMathValue

// Q=7

// let itemName = "notebooks";
// let quantity = 3;
// let price = 50;

// let total = quantity * price;

// console.log(`You purchased ${quantity} ${itemName} at Rs. ${price} each. Total amount: Rs. ${total}.`);


// 2. Insert Expressions

// Q=1

// You can put any calculation inside ${ }


// Q=2

// let x = 15;
// let y = 5;

// console.log(`Addition: ${x + y}`);
// console.log(`Division: ${x / y}`);
// console.log(`Remainder: ${x % y}`);   20,3,0


// Q=3

// let a = 12;
// let b = 8;

// console.log(`Result: ${a + b * 2}`);
// console.log(`Result: ${(a + b) * 2}`);  28,40


// Q=4

// let l=15
// let w=20
// console.log(`result ${l*w}`)

// Q=5

// let principal=500
// let rate=2
// let time=18
// let si=`${(principal*rate*time)/100}`
// console.log(si)

// Q=6

// let num1 = 20;
// let num2 = 10;

// console.log(`Average: ${(num1 + num2) / 2}`);


// Q=7

// let totalmarks=500
// let totalsubject=5
// console.log(`${(totalmarks*totalsubject)/100}`)


// 3. Multiline Strings

// Q=1

// string in multiline in string in because in string in `` coma in sep and next line in next line . 

// Q=2

// let message = `
// JavaScript
// Python
// Java
// `;
                                                   // JavaScript
                                                    // Python
                                                            // Java
// console.log(message);


// Q=3

// let details = `Name: Riya
// Age: 20
// Course: B.Tech`;

// console.log(details);


// Q=4

// let Employee =
// `Name: Karan
// Department: Development
// Salary: 30000`;

// console.log(Employee)


// Q=5

// let menu = `
// Restaurant Menu
// ---------------
// Pizza       - Rs. 150
// Burger      - Rs. 100
// Pasta       - Rs. 120
// Sandwich    - Rs. 80
// `;

// console.log(menu);


// Q=6

// let notice = `
// IMPORTANT NOTICE
// ----------------
// Examination starts from 15 January.
// Students must carry their ID cards.
// Report 30 minutes before the exam.
// `;

// console.log(notice);


// Q=7

// let customerName = "Ashok";
// let customerAddress = "Ahmedabad";
// let productName = "Notebook";
// let quantity = 3;
// let price = 50;
// let total = quantity * price;
// let invoice = `
// INVOICE
// ----------------
// Customer Name: ${customerName}
// Address: ${customerAddress}
// Product: ${productName}
// Quantity: ${quantity}
// Price: Rs. ${price}
// Total Amount: Rs. ${total}
// ----------------
// `;
// console.log(invoice);


// 4. HTML Templates

// Q=1

// HTML templates in JavaScript are strings containing HTML code that can be created and modified dynamically using JavaScript.

// Q=2

// let product = "Smartphone";
// let price = 25000;

// let html = `
// <div>
//     <h2>${product}</h2>
//     <p>Price: Rs. ${price}</p>
// </div>
// `;

// console.log(html);


// Q=3

// let course = "Full Stack Development";
// let duration = "6 Months";

// let card = `
// <div>
//     <h2>${course}</h2>
//     <p>${duration}</p>
// </div>
// `;

// console.log(card);

// Q=4

// let bookName = "JavaScript Basics";
// let author = "Rahul Sharma";
// let price = 450;

// let book = `
// <div>
//     <h2>${bookName}</h2>
//     <p>Author: ${author}</p>
//     <p>Price: Rs. ${price}</p>
// </div>
// `;

// console.log(book);

// Q=5

// let dishName = "Paneer Pizza";
// let category = "Italian";
// let price = 250;

// let menu = `
// <div>
//     <h2>${dishName}</h2>
//     <p>Category: ${category}</p>
//     <p>Price: Rs. ${price}</p>
// </div>
// `;

// console.log(menu);

// Q=6

// let employeeName = "Ashok";
// let designation = "Developer";
// let department = "IT";
// let experience = 2;

// let profile = `
// <div>
//     <h2>${employeeName}</h2>
//     <p>Designation: <span>${designation}</span></p>
//     <p>Department: <span>${department}</span></p>
//     <p>Experience: <span>${experience} years</span></p>
// </div>
// `;

// console.log(profile);

// Q=7

// let productName = "Smartphone";
// let price = 20000;
// let discount = 10;
// let stockStatus = "Available";

// let product = `
// <div>
//     <h2>${productName}</h2>
//     <p>Original Price: Rs. ${price}</p>
//     <p>Discount: ${discount}%</p>
//     <p>Discounted Price: Rs. ${price - (price * discount / 100)}</p>
//     <p>Stock: ${stockStatus}</p>
// </div>
// `;

// console.log(product);


// 5. Ternary Operator Inside Template Literals

// Q=1

// A ternary operator inside ${} is used to perform conditional checks and display different values dynamically inside a template literal.

// Q=2

// let age = 17;

// console.log(`Entry: ${age >= 18 ? "Allowed" : "Not Allowed"}`);

// Q=3

// let temperature = 38;

// let message = `Weather: ${
//     temperature > 40 ? "Very Hot" :
//     temperature >= 30 ? "Hot" : "Pleasant"
// }`;

// console.log(message);

// Q=4

// let balance = 700;
// console.log(`Status: ${balance >= 500 ? "Sufficient Balance" : "Low Balance"}`);

// Q=5

// let attendance = 80;
// console.log(`Result: ${attendance >= 75 ? "Eligible for Exam" : "Not Eligible"}`);


// Q=6

// let number = -5;

// console.log(`Number is ${
//     number > 0 ? "Positive" :
//     number < 0 ? "Negative" : "Zero"
// }`);

// Q=6

// let number = -5;

// console.log(`Number is ${
//     number > 0 ? "Positive" :
//     number < 0 ? "Negative" : "Zero"
// }`);

// // Q=7
// let marks = 85;
// let studentName = "Ashok";

// console.log(`${studentName}: ${
//     marks >= 90 ? "Excellent" :
//     marks >= 75 ? "Very Good" :
//     marks >= 50 ? "Pass" : "Fail"
// }`);


// 6. Objects & Arrays Inside Template Literals

// Q=1

// We can access object properties using dot notation (object.property) and array elements using index notation (array[index]) inside ${} in template literals.

// Q=2

// let employee = {
//     name: "Meera",
//     department: "HR"
// };

// console.log(`Employee: ${employee.name}`);
// console.log(`Department: ${employee.department}`);

// Q=3

// let colors = ["Red", "Blue", "Green"];

// console.log(`First Color: ${colors[0]}`);
// console.log(`Last Color: ${colors[colors.length - 1]}`);

// Q=4

// let car = {
//     brand: "Toyota",
//     model: "Fortuner",
//     year: 2025
// };

// console.log(`My car is ${car.brand} ${car.model}, manufactured in ${car.year}.`);

// q=5

// let cities = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur"];

// console.log(`My favourite cities are ${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}.`);

// Q=6

// let order = {
//     customerName: "Ashok",
//     product: "Notebook",
//     quantity: 3
// };

// let price = 50;
// let total = price * order.quantity;

// console.log(`
// Customer: ${order.customerName}
// Product: ${order.product}
// Quantity: ${order.quantity}
// Price: Rs. ${price}
// Total Price: Rs. ${total}
// `);

// Q=7

// let students = [
//     {
//         name: "Rahul",
//         branch: "CS",
//         marks: 85
//     },
//     {
//         name: "Ananya",
//         branch: "IT",
//         marks: 88
//     },
//     {
//         name: "Priya",
//         branch: "EC",
//         marks: 92
//     }
// ];

// console.log(`Student Name: ${students[1].name}
// Branch: ${students[1].branch}
// Marks: ${students[1].marks}`);

// 7. Common Mistakes in Template Literals

// Q=1

// Backticks (   )

// Q=2

// let name = "Rohit";

// console.log(`Hello name`);
// console.log(`Hello ${name}`);


// Q=3

// let price = 500;

// console.log("The price is ${price}");

// Q=4

// `${courseName}`

// export. let courseName = "JavaScript";

// console.log(`My course is ${courseName}`);

// Q=5

// let name = "Sneha";
// let age = 21;

// let message = "My name is ${name}
// I am ${age} years old.";

// console.log(message);

// Q=6

// let a = 40;
// let b = 60;

// console.log(`Total: a + b`);


// Q=7

// let product = "Headphones";
// let quantity = 2;
// let price = 1500;
// let total = quantity * price;

// console.log(`Product: ${product}
// Quantity: ${quantity}
// Price per item: Rs. ${price}
// Total Amount: Rs. ${total}`);
