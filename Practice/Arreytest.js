var exp = Array(5);
var exp = new Array(100,200,300,400,500);
var exp = [100,200,300,400,500]
console.log(exp.length);
var sum= 0;  
for(let i=0;i<exp.length; i++)
{
    sum=sum+exp[i];
}
console.log(sum);

var hig= exp[0];
var low= exp[0];

for (let j=1;j<exp.length;j++)
{
     if(exp[j]>hig)
     {
     hig=exp[j]
     }
     if(exp[j]<low)
     {
     low=exp[j]
     }
}
console.log("Highest "+ hig)
console.log("lowest" + low)