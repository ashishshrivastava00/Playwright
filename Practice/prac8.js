module.exports = class person1
{
    //age = 25
    //firstname = 'Tim'
    //get location()
    //{
      //return "canada"

    //}
    //constructor is method which executes by default when you create object of the class
    constructor(Fname, Lname)
    {
        this.Fname = Fname
        this.Lname = Lname
    }
    //method
    fullname()
    {
        console.log(this.Fname + this.Lname)
    }

}
//let person2 = new person1("Tim","Joe")
//let person3 = new person1("chris","perry")
//console.log(person3.fullname())
//console.log("firstname="+person2.firstname,"Age="+person2.age)
//console.log(person2.location)