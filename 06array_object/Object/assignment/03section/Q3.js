// 3
/*
function Car(brand, model) {
  this.brand = brand;
  this.model = model;
}
const car1 = new Car("Toyota", "Corolla");
const car2 = new Car("Honda", "Civic");
console.log(car1); 
console.log(car2);

// 4

function emp(name,salary){
    this.name=name;
    this.salary=salary
}
const emp1=new emp("Krishna",100000)
const emp2=new emp("Anjalee",1200000)
console.log(emp1)
console.log(emp2)


// 5

function Student(name, rollNo, marks) {
  this.name = name;
  this.rollNo = rollNo;
  this.marks = marks;
}
const students = [
  new Student("Aarav", 101, 88),
  new Student("Diya", 102, 94),
  new Student("Rohan", 103, 79)
];
console.log(students);

// ------------------------------------------  section 4  -----------------

  const student = { name: "Krishna", age: 19 };
  console.log("S4.1:", student.name, student.age);

 
  const user = { "full name": "Krishna Patel", role: "student" };
  console.log("S4.2:", user["full name"]);

  // 3.
  console.log("S4.3:", student[propName]);

  // 4. 
  const laptop = {
    brand: "Lenovo",
    ram: "16GB",
    storage: "512GB SSD",
    os: "Windows 11",
    price: 62000
  };
  console.log("S4.4 (dot):", laptop.brand, laptop.ram, laptop.storage, laptop.os, laptop.price);
  console.log(
    "S4.4 (bracket):",
    laptop["brand"],
    laptop["ram"],
    laptop["storage"],
    laptop["os"],
    laptop["price"]
  );

  
  const key = "brand";
  console.log("S4.5 (correct):", laptop[key]); 
  console.log("S4.5 (incorrect):", laptop.key); 

  const book = { title: "Eloquent JavaScript", author: "Marijn Haverbeke" };
  book.pages = 472;
  console.log("S5.1:", book);

  // 2.
  book["publication year"] = 2024;
  console.log("S5.2:", book);

  // 3.
  const profile = {};
  profile.username = "krishna_dev";
  profile.level = 1;
  profile.active = true;
  profile.track = "Backend JS";
  console.log("S5.3:", profile);

  // 4
  const student = { name: "Krishna" };
  student.branch = "Computer Science";
  student["roll number"] = "CS101";
  console.log("S5.4:", student);

  // 5.
  const course = {};
  course.code = "CS-101";
  course.credits = 4;
  course["course title"] = "JavaScript for Backend";
  course["is core"] = true;
  console.log("S5.5:", course);


// ------------------------------------------
// Section 6:

  // 1. Update age of a student object and print
  const student = { name: "Krishna", age: 19 };
  student.age = 20;
  console.log("S6.1:", student);

  // 2. 
  const item = { title: "Notebook", price: 120, stock: 50 };
  item.price = 150;
  item["stock"] = 35;
  console.log("S6.2:", item);

  // 3.
  const car = { brand: "Toyota", year: 2021, color: "White" };
  console.log("S6.3 (before):", car);
  car.year = 2024;
  car.color = "Blue";
  console.log("S6.3 (after):", car);

  // 4.
  const scoreCard = { points: 95 };
  console.log("S6.4 (before):", scoreCard.points, typeof scoreCard.points);
  scoreCard.points = "95 (Distinction)";
  console.log("S6.4 (after):", scoreCard.points, typeof scoreCard.points);

  // 5.
  function updateUserProfile(userObj, newName, newCity) {
    userObj.name = newName;
    userObj.city = newCity;
  }
  const user = { name: "Aarav", city: "Ahmedabad" };
  updateUserProfile(user, "Rohan", "Pune");
  console.log("S6.5:", user);


// ------------------------------------------
// Section 7:

  // 1. 
  const student = { name: "Krishna", age: 19, tempNote: "Verify ID" };
  delete student.tempNote;
  console.log("S7.1:", student);

  // 2.
  const deletedMissing = delete student.nonExistentKey;
  console.log("S7.2 (delete returns):", deletedMissing, student); // Returns true, does nothing

  // 3.
  const config = { host: "localhost", port: 3000, debug: true, legacyMode: false };
  delete config.debug;
  delete config.legacyMode;
  console.log("S7.3:", config);

  // 4.
  const session = { token: "abc123", expiresIn: 3600 };
  if ("expiresIn" in session) {
    delete session.expiresIn;
  }
  console.log("S7.4:", session);

  // 5
  const person = { name: "Diya", city: "Mumbai" };
  delete person.city;
  console.log("S7.5 (accessing deleted prop):", person.city);
  
//  ------------------------------   Section 8  -------------------------

  // 1.
    name: "Coding Focus",
    tracks: ["Lo-Fi Beats", "Synthwave", "Ambient Piano"]

  console.log("S8.1:", playlist);

  // 2
  const order = {
    orderId: "ORD-501",
    customer: { name: "Ananya", email: "ananya@example.com" }
  };
  console.log("S8.2:", order);

  // 3.
  const product = {
    name: "Wireless Headphones",
    colors: ["Matte Black", "Silver", "Navy"],
    manufacturer: { company: "SoundWorks", country: "India" }
  };
  console.log("S8.3:", product);

  // 4.
  const rectangle = {
    width: 10,
    height: 5,
    getSummary() {
      return `Rectangle (${this.width}x${this.height}) has area ${this.width * this.height}`;
    }
  };
  console.log("S8.4:", rectangle.getSummary());

  // 5.
  const project = {
    title: "Shelter Finder",
    teamSize: 4,
    tags: ["HTML", "CSS", "Emergency"],
    lead: { name: "Aman", role: "Intro Lead" },
    describe() {
      return `${this.title} (${this.teamSize} members) led by ${this.lead.name}`;
    }
  };
  console.log("S8.5 (method):", project.describe());
  console.log("S8.5 (selected values):", project.title, project.tags[0], project.lead.role);



// ---------------------------------------------  Section 9   -------------------------   

  const greeter = {
    sayHello() {
      console.log("S9.1: Hello from JavaScript objects!");
    }
  };
  greeter.sayHello();

  // 2.
    name: "Bruno",
    announce() {
      console.log("S9.2: My pet's name is", this.name);
    }

  pet.announce();

  // 3.
    name: "Krishna",
    marks: 92,
    getDetails() {
      return `Name: ${this.name}, Marks: ${this.marks}`;
    }
    console.log("S9.3:", student.getDetails());

  // 4.
  student.hasPassed = function () {
    return this.marks >= 40;
  };
  console.log("S9.4:", student.hasPassed());

  // 5.
  const member = {
    firstName: "Krishna",
    lastName: "Patel",
    age: 19,
    getFullName() {
      return `${this.firstName} ${this.lastName}`;
    },
    isAdult() {
      return this.age >= 18;
    }
  };
  console.log("S9.5:", member.getFullName(), "| Adult:", member.isAdult());


// ----------------------------------  section 10  -----------------------
{
  const stats = { wins: 12, losses: 3, draws: 1, region: "West", rank: 2 };

  
  const keys = [];
  for (const key in stats) {
    keys.push(key);
  }
  console.log("S10.1 (keys):", keys.join(", "));

  // 2. Print all values using for...in
  const values = [];
  for (const key in stats) {
    values.push(stats[key]);
  }
  console.log("S10.2 (values):", values.join(", "));

  // 3.
  console.log("S10.3:");
  for (const key in stats) {
    console.log(`  ${key}: ${stats[key]}`);
  }

  // 4.
  let propCount = 0;
  for (const key in stats) {
    propCount++;
  }
  console.log("S10.4 (total properties):", propCount);

  // 5.
  console.log("S10.5 (numeric properties):");
  for (const key in stats) {
    if (typeof stats[key] === "number") {
      console.log(`  ${key}: ${stats[key]}`);
    }
  }
}

//  ------------------------------------ section 11  -------------------------------

  const student = {
    name: "Krishna",
    address: {
      city: "Pimpri-Chinchwad",
      pincode: "411018"
    }
  };

  // 2.
  console.log("S11.2:", student.address.city);

  // 3.
  const company = {
    name: "CodeCraft Labs",
    address: { city: "Pune", pincode: "411001" },
    employees: [
      { name: "Aarav", role: "Frontend Dev" },
      { name: "Meera", role: "Backend Dev" }
    ]
  };
  console.log("S11.3:", company);

  // 4.
  console.log("S11.4 (nested address properties):");
  for (const key in student.address) {
    console.log(`  ${key}: ${student.address[key]}`);
  }

  // 5.
  const university = {
    faculty: {
      department: {
        courseLead: {
          name: "Dr. Sharma"
        }
      }
    }
  };
  console.log("S11.5:", university.faculty.department.courseLead.name);


// ------------------------------------  section 12   -----------------------
{
  // 1. Array of three student objects and print name of first student
  const students = [
    { name: "Aarav", marks: 85 },
    { name: "Diya", marks: 94 },
    { name: "Rohan", marks: 78 }
  ];
  console.log("S12.1:", students[0].name);

  // 2.
  console.log("S12.2:");
  for (const s of students) {
    console.log(`  ${s.name} - ${s.marks}`);
  }

  // 3.
  const products = [
    { name: "Mechanical Keyboard", price: 3200 },
    { name: "USB-C Hub", price: 1400 },
    { name: "Desk Mat", price: 650 }
  ];
  console.log("S12.3:", products.map((p) => p.name).join(", "));

  // 4. 
  let topper = students[0];
  for (const s of students) {
    if (s.marks > topper.marks) {
      topper = s;
    }
  }
  console.log("S12.4 (highest marks):", topper.name, topper.marks);

  // 5.
  const fiveStudents = [
    { name: "Aarav", marks: 85 },
    { name: "Diya", marks: 94 },
    { name: "Rohan", marks: 78 },
    { name: "Kavya", marks: 88 },
    { name: "Kabir", marks: 90 }
  ];
  const totalMarks = fiveStudents.reduce((sum, s) => sum + s.marks, 0);
  const avgMarks = totalMarks / fiveStudents.length;
  console.log("S12.5 (average marks):", avgMarks);
}

// section 13
{
  // 1.
  const singleMovie = { title: "Interstellar", director: "Christopher Nolan", year: 2014 };

  // 2.
  const watchlist = ["Interstellar", "Arrival", "Blade Runner 2049"];

  // 3.
  const book = { title: "Clean Code", author: "Robert C. Martin", pages: 464 };
  const bookshelf = [
    { title: "Clean Code", author: "Robert C. Martin" },
    { title: "You Don't Know JS", author: "Kyle Simpson" },
    { title: "Refactoring", author: "Martin Fowler" }
  ];

  // 4.
  const differenceExplanation =
    "Objects group named key-value pairs describing one entity (e.g., a single `book`), while arrays store ordered, index-based lists of items (e.g., `bookshelf` of three books).";

  // 5.
  const employee = { id: 101, name: "Krishna Patel", role: "Frontend Intern" }; 
  const employeeList = [employee, { id: 102, name: "MD Aman", role: "Intro Lead" }]; 

  console.log("S13:", { singleMovie, watchlist, book, bookshelf, differenceExplanation, employeeList });
}

// /section 14
  const person = { name: "Krishna", age: 19, city: "Pimpri-Chinchwad" };

  // 1.
  console.log("S14.1 ('age' in person):", "age" in person);

  // 2.
  console.log("S14.2 (Object.keys):", Object.keys(person));

  // 3. 
  console.log("S14.3 (Object.values):", Object.values(person));
  console.log("S14.3 (Object.entries):", Object.entries(person));

  // 4.
  function getPropOrNotFound(obj, prop) {
    return prop in obj ? obj[prop] : "Not found";
  }
  console.log("S14.4 (existing):", getPropOrNotFound(person, "city"));
  console.log("S14.4 (missing):", getPropOrNotFound(person, "country"));

  // 5.
  console.log("S14.5 (property count):", Object.keys(person).length);

// section 15
  // 1-5.
  const student = {
    name: "Krishna",
    scores: [82, 91, 78, 88, 96],
    getTotal() {
      return this.scores.reduce((sum, score) => sum + score, 0);
    },
    getAverage() {
      if (this.scores.length === 0) return 0;
      return this.getTotal() / this.scores.length;
    },
    getTotalAndAverage() {
      const total = this.getTotal();
      const average = this.getAverage();
      return { total, average };
    },
    getHighestScore() {
      return Math.max(...this.scores);
    },
    getGrade() {
      const avg = this.getAverage();
      if (avg >= 85) return "A";
      if (avg >= 70) return "B";
      return "C";
    }
  };

  console.log("S15.1 (total):", student.getTotal());
  console.log("S15.2 (average):", student.getAverage());
  console.log("S15.3 (total & average):", student.getTotalAndAverage());
  console.log("S15.4 (highest score):", student.getHighestScore());
  console.log("S15.5 (grade):", student.name, "-> Avg:", student.getAverage(), "| Grade:", student.getGrade());

// section 16
  // 1. Wrong vs. correct way to access a property stored in a variable
  const settings = { theme: "dark", fontSize: 18 };
  const targetKey = "fontSize";
  console.log("S16.1 (wrong - dot with variable):", settings.targetKey); // undefined
  console.log("S16.1 (correct - bracket with variable):", settings[targetKey]); // 18

  // 2. 
  const task = { "due date": "2026-12-10", priority: "High" };
  console.log("S16.2:", task["due date"]);

  // 3
  const orderedMap = { "2": "second", "1": "first" };
  console.log("S16.3 (keys reordered numerically):", Object.keys(orderedMap)); // ["1", "2"]

  // 4.
  const brokenCounter = {
    count: 10,
    
    getCountWrong: () => this.count,
   
    getCountRight() {
      return this.count;
    }
  };
  console.log("S16.4 (wrong this):", brokenCounter.getCountWrong());
  console.log("S16.4 (right this):", brokenCounter.getCountRight());


*/
  const fixedUser = { name: "Aarav", "home city": "Delhi" };
  const k = "name";
  console.log("S16.5 (fix 1 - bracket notation):", fixedUser["home city"]);
  console.log("S16.5 (fix 2 - variable key):", fixedUser[k]);
  if ("home city" in fixedUser) {
    console.log("S16.5 (fix 3 - guarded check):", "Property 'home city' exists");
  }
