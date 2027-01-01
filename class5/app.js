// // behind the scene
// behind the scene is just a smart organizer that read a code and store our data 
//  1 v8 engine
//v8 engine is the brain of JS
// V8 engine human readable code ko machine code main covert krta hai

// queue
// two types of queue
// microstack queue: for promises asyn/await
// callstack queue: for line by line code 

// CALL STACK

// function first(){
//     console.log("first");
//     second();
//     console.log("second")

// }
// function second(){
//     console.log("Second one")
//     third();
//     console.log("third");

// }
// first()

// // stack overflow

// function hello(){
//     console.log("Hello");
//     hello()

// }
// hello()

// CLOSURE

// function helloworld(){
//     let msg="Hello Ali"
//     function hellokitty(){
//         console.log(msg);

//     }
//     return hellokitty
// }

// // let world = helloworld()
// helloworld()()


// // CALL BACK
// // Aik function ko dusre function me bhej dena taky wo usko baad me chalaye

// function inner(){
//     console.log("outer chalao");

// }

// function outer(){
//     console.log("Hello Ali");
//     inner()
// }
// outer()


// // Higher order vs first class function

// // In JavaScript, first-class functions describe a language capability (functions are treated like any other variable), while higher-order functions describe a specific type of function (one that takes another function as an argument or returns a function).


// // Call back hell

// function step1(callBack){
//     console.log("pani daloo ");
//     callBack()
// }

// function step2(callBack){
//     console.log("doodh daloo ");
//     callBack()
// }

// function step3(){
//     console.log("patti daloo ");
// }
// step1(function(){
//     step2(function(){
// step3();
//     })
// })

//setTimeOut with callback function

// setTimeout(() => {
//     console.log("This callback function would execute after a one seconds delay");

// }, 1000);

// setTimeout(() => {
//     console.log("This callback function would execute after a two seconds delay");

// }, 2000);

// setTimeout(() => {
//     console.log("CB 1");

// }, 2000);
// setTimeout(() => {
//     console.log("CB 2");

// }, 1000);
// setTimeout(() => {
//     console.log("CB 3");

// }, 4000);
// setTimeout(() => {
//     console.log("CB 4");

// }, 3000);

//setTimeOut with callback hell function

setTimeout(() => {
    console.log("Step 1: Fetching user data...");
    setTimeout(() => {
        console.log("Step 2: Validating user...");
        setTimeout(() => {
            console.log("Step 3: Loading dashboard...")
            setTimeout(() => {
                console.log("Step 4: Done!");
            }, 500);

        }, 500);

    }, 1000);

}, 2000);



