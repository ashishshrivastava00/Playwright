let message1 : string = "Hello";
message1 = "World";
console.log(message1);
message1 = "2";
let age  = 20;
console.log(age);
let isActive : boolean = true;
let numbers : number[] = [1,2,3,4,5];
console.log(isActive);
console.log(numbers);
function add(a: number, b: number): number {
    return a + b;
}
add(5, 10);
let user: { name: string, age: number } = { name: "John", age: 30 };
user.location = "New York"; // Adding a new property to the user object
console.log(user);
export { add, user };