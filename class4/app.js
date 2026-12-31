// //topic
// //Destructuring
// //Destructuring is unpacking values from objects or arrays into a seperate variable.

// //object
// const student= {
//  name:"Anshara",
//  email:"ansharariaz@gmail.com",
//  address:{city:"Karachi", country :"pakistan"}

// }

// // const {name,city,email}=student

// // console.log(name);
// // console.log(city);
// // console.log(email);

// //array

// // const color=["red","blue","pink","yellow"]

// // const[first,,third]=color
// // console.log(first);
// // console.log(third);

// // 2. changing keys name 
// const {name : userName}= student
// console.log(userName);

// // const {email = "abc"} = student
// // console.log(email);

// //  adding properties 
// const {course = "development"} = student
// console.log(course);

// //  nested
// const {address:{city}} = student
// console.log(city);

// // rest
// const {email:userEmail, ...leftover}= student
// console.log(userEmail, leftover);

// // spread
// const defaults = {theme:"light", prices:"fixed", time: 10,
// }
// const userPref ={theme:"dark",
// }
// const {theme, prices, time}= {...defaults, ...userPref}
// console.log(theme,prices,time);

// // reduce

// const numbers = [100,200,400]

// const sum = numbers.reduce((total,num)=>{
//     return total+num ;
// },0)
// console.log(sum)

// //spread array
// let arr1 =[1,2,3]
// let arr2=[...arr1]
// console.log(arr2);

// let array1=[1,2,3]
// let array2=[4,5,6]
// let array3=[...array1,...array2]
// console.log(array3);





// function greet(name = "Guest") {
//   return `Hello, ${name}!`;
// }

// console.log(greet("Alice")); // "Hello, Alice!"
// console.log(greet()); 

// function greeting(){
//     let message = "Hello"
//     function innerFunc(){
//         console.log(message);
//         let innerVariable = "Inner var"      
//     }
//     function innerFun2(){
//         console.log(message);
//         // console.log(innerVariable);

//     }
//     // console.log(innerVariable);
    
//     innerFunc()
//     innerFun2()
// }
// greeting()


function greeting(){
    let message = "Hello"
    
    return function first(){
        return function second(){
           return function third (){
            return function fourth (){
                console.log(message);
                
            }

            }
        }

    }
}
// let instance =greeting()
// instance()
greeting()()()()()