// var myMap = new Map()
// myMap.set("name", "Umra")
// myMap.set(1, "Umra")// any data type in keys are allowed
// myMap.set("any",false).set(1, 'num1').set(true, 'bool1')
// // console.log(myMap.get("name"));
// // console.log(myMap.has("any"));
// // myMap.delete(1)
// // myMap.clear()
// // console.log(myMap.size);
// // console.log(myMap);
// // console.log(myMap.keys());
// // console.log(myMap.values());


// // for(let keyNames of myMap.keys()){
// //     console.log(keyNames);    
// // }
// // for(let valueNames of myMap.values()){
// //     console.log(valueNames);    
// // }
// for(let entries of myMap){
//     console.log(entries);    
// }

// // let recipeMap = new Map([
// //   ['cucumber', 500],
// //   ['tomatoes', 350],
// //   ['onion',    50]
// // ]);
// // console.log(recipeMap.entries());
// // let obj={
// //     name:"Umra",
// //     age:100
// // }
// // console.log(Object.entries(obj));


// // set
// const num = [1,2,3,4,5,6,6]
// // const unique = [...new Set(num)]
// const unique =new Set(num)
// console.log(num);


// console.log(unique.has(8));
// console.log(unique.add(8));
// // console.log(unique.add(2));
// console.log(unique.delete(2));
// console.log(unique);

// const arr1 = [1,2,3,4,5,6]
// const arr2 =[1,4,7,8,9,0]

// const set1 = new Set(arr1)
// const set2 = new Set(arr2)
// console.log(set1.intersection(set2));
// console.log(set1.difference(set2));
// console.log(set2.difference(set1));


//Call, Apply, Bind


// let miss = {name: "shayma"}

// function mic(){
//     console.log("Mera naam " + this.name + "he");
    
// }
// mic.call(miss)

// // APPLy
// // let missApply = {name: "shayma"}

// function mic(city,age){
//     // console.log("Mera naam " + this.name +  " he , or men " + city +age + "me rehti hon");
    
// }
// mic.apply(  miss, ["karachi" , 20] )




// bind
let missbind = {name: "shayma"}

function mic(city,age){
    console.log("Mera naam " + this.name +  " he , or men " + city +age + "me rehti hon");
    
}
let missMic = mic.bind(missbind, "karachi", 20 )

missMic()