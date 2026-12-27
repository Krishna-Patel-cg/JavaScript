// ---------------------------  setTimeout -----------------------------------------

// settimeout=>built-in function which takes 2 parameters example- callback func & time in millisecond Execute a callback after delay
// setTimeout(Callback,itervalTime)

// setTimeout(()=>{
//     console.log("Hi Good morning")
// },4000)

// ------------------------------- setInterval  --------------------------------

// settimeout=>built-in function which takes 2 parameters example- callback func & time in millisecond Execute a callback every time

// setInterval(()=>{
//     console.log("Hello")
// },2000)
count=0
// let timer=setInterval(()=>{
//     count+=1
//     if(count==10){
//         clearInterval(timer)
//     }
//     console.log(count)
// },1000)
count=10
let timer=setInterval(()=>{
    console.log(count)
    if(count==0){
        clearInterval(timer)
    }
    count-=1
    
},1000)

