function Student(name, age, grade) {
  this.name = name;
  this.age = age;
  this.grade = grade;
}
const student1 = new Student("Aarav", 18, "A");
const student2 = new Student("Priya", 19, "B");
const student3 = new Student("Rohan", 18, "A+");
const students = [student1, student2, student3];
console.log(students);