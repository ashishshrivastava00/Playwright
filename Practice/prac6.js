const person = require('./prac8.js') 
let day ="monsday"
console.log(day.length)
//let subday= day.slice(0,4)
//console.log(subday)
let splitday = day.split("s")
console.log(splitday[0])    
console.log(splitday[1])


let newq=day+  " is funday"
console.log(newq)
let val = newq.indexOf("day",6)
console.log(val)
 let person2 = new person("chris","Edward")
 console.log(person2.fullname())