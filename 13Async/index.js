// Sync => execution the code line by line
// Threaded => one task one TimeRanges

// ==================================  Synchronous   ====================================
// console.log("Step 1");
// console.log("Step 2");
// console.log("Step 3");

// console.log("Program started");

// console.log("Start")
// for (let i=0;i<99999999999999;i++){

// }
// console.log(step3)

// let start = Date.now();

// while (Date.now() - start < 3000) {
//   // Waiting for 3 seconds
// }

// console.log("Program ended");

// ===================================  Asynchronous  ==========================

// async=>Asynchronous execution allows JavaScript to start a time-consuming task and continue executing other code without waiting for that task to finish.

// console.log("step1")
// ------------------------------  blocking Behaviour -----------------------
// let start=Date.now()
// while (Date.now()-start<500){
//     console.log("step2")
// }
// -----------------------------------------------------------------------
// console.log("step3")
// setTimeout(()=>{
//     console.log("step 2")
// },5000)
// console.log("Step3")

// for (let i=0;i<999999;i++){
//     console.log(i)
// }
// console.log("Important code")

// console.log("Program start")
// setTimeout(function(){
//     console.log("Task completed")
// },5000)
// console.log("Program ended")


// setTimeout(function(){
//     console.log("Hello student")
// },4000)
// setTimeout(function(){
//     console.log("Welcome to javascript")
// },1000)


// console.log("Program started")
// setTimeout(()=>{
//     console.log("Task complete")
// },3000)
// console.log("Program ended")

// console.log("Start")
// let start=Date.now()
// while (Date.now()-start<500){
//     // console.log("Running time")
// }
// console.log("End")

// console.log("Program started")
// setTimeout(()=>{
//     console.log("Task completed")
// },0)
// console.log("program ended")

console.log("Loading student details...")
setTimeout(() => {
    console.log("student details recieved")
}, 3000);
