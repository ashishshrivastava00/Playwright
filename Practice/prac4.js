var marks = Array(6) //Array of 6 elements
var marks = new Array (1,2,3,4,5,6) //assigning values to array

 var marks = [1,2,3,4,5,6] //
console.log(marks[2])//display 3rd element of array
marks[3] = 14 //assigning new value to 4th element of array
console.log(marks) 
console.log(marks.length)
marks.push(65)//push method is used to add new element at the end of array
console.log(marks)
console.log(marks.length)
marks.pop(65) //pop method is used to remove last element of array
console.log(marks)
marks.unshift(10) //unshift method is used to add new element at the start of array
console.log(marks)
console.log(marks.length)
console.log(marks.indexOf(3))
console.log(marks.includes(100))
submarks= marks.slice(2,5)
console.log(submarks)
var sum=0
for(let i=0;i<marks.length;i++)
{
    //console.log(marks[i]); //to show list of elements from arrey
    sum=sum+marks[i] //Sum of all numbers in arrey
}
console.log(sum);
// reduce filter map
let total = marks.reduce((sum,mark)=>sum+mark,0)  // its a alternate of for loop
console.log(total)

var scores =[12,13,14,15,16,18]  //need to create a new arrey with all even numbers
var evennum = []
for (i=0;i<scores.length;i++)
{
    if(scores[i]%2==0)
    {
    evennum.push(scores[i])
    }
} 
console.log(evennum)

let newevennum = scores.filter(score=>score%2==0)
console.log(newevennum)
//To create a new arrey in which we are modifing values from existing arrey we will use MAP()

let maparrey = scores.map(score=>score*3)
console.log(maparrey)

let maptoatl= maparrey.reduce((sum,val)=>sum+val,0)
console.log(maptoatl)
//Create a chain of all (reduce/map/filter)
var score1=[12,13,1,4,15,16]

let sumvalue=score1.filter(score=>score%2==0).map(score=>score*3).reduce((sum,val)=>sum+val,0)
console.log(sumvalue)
//sorting 
