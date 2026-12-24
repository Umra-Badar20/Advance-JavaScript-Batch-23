let students = [
    {name: "ahmed" , marks : 30},
        {name: "sara" , marks : 80},

] 
// map
// var mapLoop = students.map(students=> students.marks)
// var mapLoop = students.map(students=> students.name)
// console.log(mapLoop);

// console.log(students.map(students=> students.marks))


//for each it do something with each item



let fruits =["apple","mango","banana","orange"]
// let forEachLoop= fruits.forEach(fruits=>console.log( fruits));
let forEachLoop= fruits.forEach((fruit)=>{
    console.log("I have "+fruit);
    
});
let mapLoop= fruits.map((fruit)=>"I have "+fruit);
// console.log(forEachLoop);
console.log(mapLoop);

// for(var i =0; i<fruits.length; i++){
//     console.log(fruits[i]);  
// }

const prices = [100, 200, 300, 400, 500]
const saleP = prices.filter((price) => price<=300)
console.log(saleP);

const cities= ["karachi", "lahore", "multan", "muzafferabad"]
const fil = cities.filter((city) => city.startsWith("mul"))

console.log(fil);

const items=[
    {name: "table", finish :"wood" , stock:true},
    {name: "sofa", finish :"plastic" , stock:false},
    {name: "bed", finish :"fiber" , stock:true},
]
const inStock = items.filter((abc) => abc.stock == false)
console.log(inStock);

const countries = ["pakistan", "canada", null, "", undefined, "japan"]
const trueCountry = countries.filter(Boolean)

console.log(trueCountry);


let marks=[70,20,65,85,95,78]
let toppers=marks.some(marks=>marks>=90)
console.log(toppers);

let passed=marks.every(marks=>marks>=33)
console.log(passed);

// find means search 
//array ke andar specific value search karta hai 

let amount = [10,20,30,40,50]
let findLoop = amount.find(amount => amount < 25)
console.log(findLoop);

let student = ["fatima" , "Alisha" , " Ayesha", "Batool"]
let checkLoop = student.find(check=> check.startsWith("A"))
console.log(checkLoop);

//flat:convert nested array into simple array
let number = [1,2,3,4,[5,6],7,8]
let result = number.flat()
console.log(result);

let letters = ["kiwi","blueberry",["mango"]]
let final = letters.flat()
console.log(final

    // 25 december 
);










