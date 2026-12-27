// ===================================  practice module ==================================
// Q1

// let marks=[93,32,74,87,34,56,81]
// total=0
// for (let i=0;i<marks.length-1;i++){
//     total+=marks[i]
//     if(marks[i]>35){
//         console.log("Pass")
//     }
//     else{
//         console.log("Fail")
//     }
// }
// console.log("Total marks:",total)
// console.log("Average marks",total/marks.length)
// let avg=total/marks.length
// let AboveMarks=[]

// // Q3

// let fizz=0
// let buzz=0
// let fizzBuzz=0
// let n=1
// while (n<=100){
//     if(n%3==0 && n%5==0){
//         fizzBuzz++
//         console.log(n,"FizzBuzz")
//     }else if(n%5==0){
//         buzz++
//         console.log(n,"Buzz")
//     }
//     else if(n%3==0){
//         fizz++
//         console.log(n,"Fizz")
//     }
//     n++
// }
// console.log(fizz,buzz,fizzBuzz)

// let num=[45, 90, 72, 95, 61]
// let secondHighest=[]
// for (let i=0;i<num.length;i++){
//     if(num[i]>secondHighest){
//         secondHighest=num[i]
//     }
// }
// console.log(secondHighest)


// let num = [45, 90, 72, 95, 61];
// let highest = [];
// let secondHighest = [];

// for (let i = 0; i < num.length; i++) {
//   if (num[i] > highest) {
//     secondHighest = highest; 
//     highest = num[i];
//   } else if (num[i] > secondHighest && num[i] < highest) {
//     secondHighest = num[i];
//   }
// }

// console.log(secondHighest);

// const codingGitaStudents = [
//     ["Jenil", [85, 90, 92]],
//     ["Mahir", [78, 80, 75]],
//     ["Yashvi", [88, 92, 89]]
// ];
// total=0
// for(let i=0;codingGitaStudents.length-1;i++){
//   for(let j=0;j<codingGitaStudents.length;j++){
//       total+=console.log(codingGitaStudents[i][1][j])
//   }
//   console.log(total)
// }
// console.log(codingGitaStudents[0][1])


// for(let i=0; i<= codingGitaStudents.length-1; i++){
//     let studentName = codingGitaStudents[i][0];
//     let studentMarks = codingGitaStudents[i][1];
//     let total=0
//     for(let j=0; j<=studentMarks.length-1 ; j++){
//         total += studentMarks[j];
//     }
//     let avg = total/studentMarks.length;
//     console.log("Name:", studentName );
//     console.log("Marks: ", studentMarks[0], studentMarks[1], studentMarks[2]);
//     console.log("Total: ", total );
//     console.log("Avearge :", avg );
// }

// function secondLargest(nums) {
//   let first =0;
//   let second =0;
//   for (const n of nums){
//     if (n > first) {
//       second = first;
//       first = n;
//     } else if (n < first && n > second) {
//       second = n;
//     }
//   }
//   return second ===0 ? null : second;
// }
// console.log(secondLargest([10, 5, 60, 20, 8]));
// console.log(secondLargest([7]));                // null

// const movies = ["Dangal", "Inception", "3 Idiots"];
// const result = movies.reduce((acc, movie, index, arr) => {
//     return  acc + index + " - " + movie + "\n";
// }, "");
// console.log(result);
// const arr=[2,4,6,9]
// const square=arr.reduce((acc,value,index,arr)=>{
//     acc.push(value*value)
//     return acc
// },[])
// const sumOfSquares = arr.reduce((acc, value) => acc + value * value, 0);
// console.log(sumOfSquares);
// console.log(square)


// let a = [1, 2, 3];
// let b = [...a]; 
// console.log(b)

// const productPrices = [450, 780, 320, 900, 550, 670];
// let arr=productPrices.slice(1,4)
// let sum=0
// console.log(arr)
// for (const n of arr){
//     sum+=n
// }
// console.log(sum)
// let arr=[75,88,93,60,85]
// for (let i=0;i<arr.length;i++){
//     let arr1=[...arr]
//     if(arr1[i]>80){
//         console.log(arr1)
//     }
// }
// let arr=[75,88,93,60,85]
// function hhh(){
//     for(const n of arr){
//        if(n>80){
//         console.log(n)
//        }
//     }
// }
// hhh(...arr)

// function getHighScores(...scores) {
//   return scores.filter((score) => score > 80);
// }
// console.log(getHighScores(75, 88, 92, 60, 85));


// const productPrices = [450, 780, 320, 900, 550, 670];
// let total=0
// let newPrice=productPrices.forEach(n=>total+=n)
// console.log("Max ",Math.max(...productPrices))
// console.log("Total",total)

// const productPrices = [450, 780, 320, 900, 550, 670];
// let newArr=productPrices.filter(num=>{
//     if (num<600) return num
// })
// console.log(newArr)

// const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
// cities.push("Gandhinagar")
// cities.sort()
// cities.reverse()
// console.log(cities)
// let list=cities.join("-")
// console.log(list)
// console.log("Proccessing...")
// setTimeout(()=>{
//     console.log("Proccessing...")
// },1000)
// setTimeout(()=>{
//     console.log("Proccessing...")
// },2000)
// setTimeout(()=>{
//     console.log("Proccessing...")
// },3000)
// setTimeout(() => {
    
// });
// const nums = [1, 2, 3];

// setTimeout(() => {
//   const sum = nums.reduce((a, b) => a + b, 0);
//   console.log(sum)
// }, 1000);

// const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
// let newCities=[...cities]
// let news=newCities.splice("Surat",2)
// console.log(newCities.unshift("Ahmedabad","Mehsana"))
// console.log(newCities)

// let day = 3;

// switch (day) {
//   case 1:
//     console.log("Monday");
//     break;
//   case 2:
//     console.log("Tuesday");
//     break;
//   case 3:
//     console.log("Wednesday");
//     break;
//   default:
//     console.log("Invalid day");
// }
// let name="KKK"
// let greet=(()=>{
//   let name="Krishna"
//   console.log(name)
// })
// // greet()
// for (let i=1;i<=4;i++){
//   let row=""
//   for (let j=1;j<=i;j++){
//     row=row+j+" "
//   }
//   console.log(row)
// }
// for (let i=0;i<=5;i++){
//   let bag=""
//   for (let j=0;j<=5-i;j++){
//     bag+="*"+" "
//   }
//   console.log(bag)
// }
// for (let i=0;i<=5;i++){
//   let bag=""
//   for (let j=0;j<=i;j++){
//     bag+="*"+" "
//   }
//   console.log(bag)
// }
// let total = 80 + 90 + 70;
// console.log("Total is:", total);
// console.error("Failed to load user data!");  
// console.warn("Age is missing, using default value");
// const movies = ["Dangal", "Inception", "3 Idiots"];

// const result = movies.reduce((acc, movie, index, arr) => {
//   return acc+index + " - " + movie + "\n";
// }, "");

// console.log(result);
// const productPrices = [450, 780, 320, 900, 550, 670];
// let newArr =productPrices
// newArr.splice(0,3)
// console.log(newArr.concat([1100,1300]))
// for (let i=10;i>=1;i--){
//   if (i===3) continue
//   else console.log(i)
// }
// const cities = ["Surat", "Rajkot", "Vadodara", "Bhavnagar", "Jamnagar"];
// let newArr=[]
// cities.filter(city=>{
//   if(city.length>7){
//     newArr.push(city)
//   }
// })
// console.log(newArr.join(" | "))

// const laptop = { brand: "Dell", price: 55000, model: "Inspiron" };
// console.log(laptop.price-(laptop.price*20)/100)

// class person{
//   constructor(name){
//     this.name=name
//   }
// }
// class employee extends person{
//   constructor(name,salary){
//     super(name)
//     this.salary=salary
//   }
//   Info(){
//     console.log("Name:" ,this.name ,"Salary:",this.salary)
//   }
// }
// let ep1=new employee("Anjalee",1200000)
// ep1.Info()
// let city=["surat", "rajkot", "vadodara", "bhavnagar", "jamnagar"]
// let newCity=city.map(cityName=>cityName.toUpperCase()+" City")
// console.log(newCity)

// const laptop = { brand: "Dell", price: 55000, model: "Inspiron" };
// console.log(`${laptop.brand} Inspiron is priced at ${laptop.price}`)
// let num=1
// while (num<=4){
//   console.log(num**3)
//   num++
// }
// const laptop = { brand: "Dell", price: 55000, model: "Inspiron" };
// let updateLaptop={...laptop}
// updateLaptop.color="black"
// updateLaptop.ram="16GB"
// console.log(updateLaptop)

// const product = {
//   name: "Keyboard",
//   "product brand": "Logitech",
//   prices: { base: 1299, sale: 999, bulk: 850 }
// };
// console.log(`${product.name},${product["product brand"]}`)

// let arr=(first,...n)=>{
//   console.log(first)
//   return n.reduce((product,num)=>product*num)
// }
// console.log(arr(2,4,5,3))

// const numbers = [12, 25, 8, 40, 15, 30];
// numbers.shift()
// numbers.pop()
// numbers.unshift(5)
// numbers.push(50)
// console.log(numbers)
// const prices = { base: 1299, sale: 999, bulk: 850 };
// let newKey=Object.keys(prices)
// console.log(newKey.join(" - "))
// const numbers = [12, 25, 8, 40, 15, 30];
// console.log(numbers.includes(15))
// let num=[5,10,15,20]
// let i=0
// do{
//   console.log(num[i])
//   i++
// }while(num){
  
// }
// let name="Krishna"
// console.log([...name])
// let data={
//   employee:[
//     {name:"A",dept:"X"},
//     {name:"A",dept:"Z"},
//     {name:"B",dept:"Y"},
//     {name:"A",dept:"X"}
//   ]
// }
// let ans=data.employee.reduce((a,c)=>{
//   if(!a[c.dept]){
//     a[c.dept]=[]

//   }
//   a[c.dept].push(c.name)
//   return a

// },{})
// console.log(ans)
// for (let k in ans){
//   console.log(k+":",ans[k].join(","))
// }

// let name="kkkkkkkkkKrishna"
// let count=name.split("").reduce((a,c)=>{
//   if(!a[c]){
//     a[c]=1
//   }else{
//     a[c]++
//   }
//   return a
// },{})
// console.log(count)


// for (let i=0;i<name.lenght();i++){
//   let ch=name[i]
//   if(count[ch]==undefined){
//     count[ch]=1
//   }else{
//     count[ch]++
//   }
// }
// console.log(count)

const orders = [
{ id: 1, total: 120, status: "paid" },
{ id: 2, total: 45, status: "refunded" },
{ id: 3, total: 80, status: "paid" }
];
const revenue = orders
.filter(o => o.status === "paid")
.reduce((sum, o) => sum + o.total, 0);
const snapshot = structuredClone(orders);
console.log({ revenue, count: snapshot.length });