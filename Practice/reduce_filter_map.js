var proprice= [20,30,40,50,60]
console.log("Product Prices:", proprice);
let disprice=proprice.map(pp=>(pp-(pp/10)))
console.log("10% Discounted Prices:", disprice);
let affpro = proprice.filter(ppp => (ppp / 5) < 10);
console.log("Affordable Products:", affpro);
let totcost=affpro.reduce((sum,val)=>sum+val,0)
console.log("Total Cost of Affordable Products:", totcost)