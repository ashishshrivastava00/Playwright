let person={

    firstname:'Tim',
    lastname :'Joe',
    age:'24',
    fullname :function()
    {
       console.log(this.firstname + this.lastname)
    }
}
console.log(person.fullname())
console.log(person.lastname)
console.log(person['lastname'])
person.firstname = 'Tim Din'
console.log(person.firstname)
person.gender = 'male'
console.log(person)
delete person.gender
console.log(person)
console.log('gender' in person)
for (let key in person)
{
    console.log(person[key])
}