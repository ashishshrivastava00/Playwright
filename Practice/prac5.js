//Sorting 
/*let fruits=["Banana","Mango","Apple","Oreng"]
fruits.sort()
console.log(fruits)
console.log(fruits.reverse())*/

//block of code can be execute if we have wrap in one function
const greet = "afternoon"
 //greet = "night"
function add(a,b)
{
   var greet = "morning"
    return  a+b
}
let sum = add(2,3)
console.log(sum)
console.log(greet)
//Ananymous function
let sumofint= function(c,d)
{
    return c+d
}
let sumofnum =(c,d)=> c+d
console.log(sumofnum(2,3))