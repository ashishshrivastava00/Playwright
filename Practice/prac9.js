//Inheretance is the main concept of OOP which allows us to create new class based on existing class.
//  The new class is called derived class and the existing class is called base class.
//  The derived class inherits all the properties and methods of the base class.
//  In JS we use extends keyword to create derived class.
//One class can inherit the properties and methods and another class 
//the class which inheretes the properties of other calss is knowen as subclass(drived class) 
// and the class which is inherited is known as superclass(base class)
const Person = require('./prac8.js')

class Pet extends Person {
  get location(){
      return "redcross"
   }
  constructor(Fname, Lname) {
    super(Fname, Lname) // super is used to call the constructor of the base class
  }
}
let pet = new Pet("Tim", "Joe")
console.log(pet.fullname())
console.log(pet.location) // accessing the location property of the base class
module.exports = Pet